// Moteur IA : clé gratuite (Groq, OpenRouter, Mistral, Pollinations, Gemini) -> Pollinations sans clé -> IA locale WebGPU.
(function(){
const LS='major_ai',D={mode:'auto',kp:'groq',key:'',model:''};
const cfg=()=>{const c=Object.assign({},D,JSON.parse(localStorage.getItem(LS)||'{}'));if(c.gemini&&!c.key){c.kp='gemini';c.key=c.gemini}return c};
const setCfg=o=>localStorage.setItem(LS,JSON.stringify(Object.assign(cfg(),o)));
const st=t=>{const e=document.getElementById('localAIStatus');if(e)e.textContent=t};
const KP={
 groq:{url:'https://api.groq.com/openai/v1/chat/completions',model:'llama-3.3-70b-versatile'},
 openrouter:{url:'https://openrouter.ai/api/v1/chat/completions',model:'meta-llama/llama-3.3-70b-instruct:free'},
 mistral:{url:'https://api.mistral.ai/v1/chat/completions',model:'mistral-small-latest'},
 pollinations:{url:'https://gen.pollinations.ai/v1/chat/completions',model:'openai'}};
async function post(url,body,headers){const c=new AbortController(),t=setTimeout(()=>c.abort(),110000);
 try{const r=await fetch(url,{method:'POST',signal:c.signal,headers:Object.assign({'Content-Type':'application/json'},headers||{}),body:JSON.stringify(body)});
 if(!r.ok){let d='';try{d=(await r.text()).slice(0,140)}catch(e){}throw new Error('HTTP '+r.status+(r.status==401||r.status==403?' (clé refusée)':r.status==429?' (limite atteinte, réessaie dans une minute)':'')+' '+d)}return await r.json()}finally{clearTimeout(t)}}
const P={
 async keyed(req){const c=cfg();if(!c.key)throw new Error('pas de clé');
  if(c.kp=='gemini'){const sys=req.messages.filter(m=>m.role=='system').map(m=>m.content).join('\n');
   const j=await post('https://generativelanguage.googleapis.com/v1beta/models/'+(c.model||'gemini-2.5-flash')+':generateContent?key='+encodeURIComponent(c.key),{systemInstruction:{parts:[{text:sys}]},contents:req.messages.filter(m=>m.role!='system').map(m=>({role:m.role=='assistant'?'model':'user',parts:[{text:m.content}]})),generationConfig:{temperature:req.temperature,responseMimeType:'application/json'}});
   return j.candidates[0].content.parts.map(p=>p.text).join('')}
  const k=KP[c.kp],body={model:c.model||k.model,messages:req.messages,temperature:req.temperature,max_tokens:4000},h={Authorization:'Bearer '+c.key};let j;try{j=await post(k.url,Object.assign({response_format:{type:'json_object'}},body),h)}catch(e){if(!/HTTP 400/.test(e.message))throw e;j=await post(k.url,body,h)}return j.choices[0].message.content},
 async open(req){const j=await post('https://text.pollinations.ai/openai',{model:'openai',messages:req.messages,temperature:req.temperature});return j.choices[0].message.content},
 async local(req){if(!navigator.gpu)throw new Error('WebGPU absent');if(!P._e){st('Chargement de l’IA locale…');const m=await import('https://esm.run/@mlc-ai/web-llm');P._e=await m.CreateMLCEngine('Qwen2.5-1.5B-Instruct-q4f16_1-MLC',{initProgressCallback:p=>st(p.text||'Chargement…')})}
  const j=await P._e.chat.completions.create({messages:req.messages,temperature:req.temperature,max_tokens:2400});return j.choices[0].message.content}};
async function run(req){const c=cfg(),order=c.mode=='local'?['local']:c.mode=='cloud'?['keyed','open']:['keyed','open','local'],errs=[];
 for(const k of order){try{st('Génération en cours ('+k+')…');const out=await P[k](req);if(out&&out.trim()){st('IA prête · moteur : '+k);return out}}catch(e){if(e.message!='pas de clé')errs.push(k+' : '+e.message)}}
 throw new Error(errs.length?errs.join(' ; '):'Aucune clé enregistrée et aucun moteur gratuit sans clé disponible. Ajoute une clé Groq gratuite (console.groq.com) dans l’atelier IA.')}
window.localAIEngine={chat:{completions:{create:async req=>({choices:[{message:{content:await run({messages:req.messages,temperature:req.temperature??0.2})}}]})}}};
window.addEventListener('DOMContentLoaded',()=>{const c=cfg(),$=i=>document.getElementById(i),m=$('aiMode');if(!m)return;
 m.value=c.mode;$('aiProv').value=c.kp;$('aiKey').value=c.key;
 m.onchange=()=>setCfg({mode:m.value});$('aiProv').onchange=()=>setCfg({kp:$('aiProv').value,gemini:''});$('aiKey').onchange=()=>setCfg({key:$('aiKey').value.trim(),gemini:''});
 $('testAI').onclick=async()=>{const b=$('testAI');b.disabled=true;try{const r=await window.localAIEngine.chat.completions.create({messages:[{role:'user',content:'Réponds uniquement : prêt'}]});st('Connexion OK : '+r.choices[0].message.content.slice(0,40))}catch(e){st('Échec : '+e.message)}b.disabled=false};
 st('IA automatique : colle une clé gratuite (voir liste) puis clique sur Tester.')});
})();
