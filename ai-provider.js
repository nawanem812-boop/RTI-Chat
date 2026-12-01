// Moteur IA automatique : cloud gratuit -> clés gratuites facultatives -> IA locale WebGPU si disponible.
(function(){
const LS='major_ai',cfg=()=>Object.assign({mode:'auto',gemini:'',pollkey:''},JSON.parse(localStorage.getItem(LS)||'{}'));
const setCfg=o=>localStorage.setItem(LS,JSON.stringify(Object.assign(cfg(),o)));
const st=t=>{const e=document.getElementById('localAIStatus');if(e)e.textContent=t};
async function post(url,body,headers,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||110000);
 try{const r=await fetch(url,{method:'POST',signal:c.signal,headers:Object.assign({'Content-Type':'application/json'},headers||{}),body:JSON.stringify(body)});if(!r.ok)throw new Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(t)}}
const P={
 async pollinations(req){const j=await post('https://text.pollinations.ai/openai',{model:'openai',messages:req.messages,temperature:req.temperature});return j.choices[0].message.content},
 async pollkey(req){const c=cfg();if(!c.pollkey)throw new Error('pas de clé');const j=await post('https://gen.pollinations.ai/v1/chat/completions',{model:'openai',messages:req.messages,temperature:req.temperature},{Authorization:'Bearer '+c.pollkey});return j.choices[0].message.content},
 async gemini(req){const c=cfg();if(!c.gemini)throw new Error('pas de clé');const sys=req.messages.filter(m=>m.role=='system').map(m=>m.content).join('\n');
  const j=await post('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key='+encodeURIComponent(c.gemini),{systemInstruction:{parts:[{text:sys}]},contents:req.messages.filter(m=>m.role!='system').map(m=>({role:m.role=='assistant'?'model':'user',parts:[{text:m.content}]})),generationConfig:{temperature:req.temperature,responseMimeType:'application/json'}});return j.candidates[0].content.parts.map(p=>p.text).join('')},
 async local(req){if(!navigator.gpu)throw new Error('WebGPU absent');if(!P._e){st('Chargement de l’IA locale…');const m=await import('https://esm.run/@mlc-ai/web-llm');P._e=await m.CreateMLCEngine('Qwen2.5-1.5B-Instruct-q4f16_1-MLC',{initProgressCallback:p=>st(p.text||'Chargement…')})}
  const j=await P._e.chat.completions.create({messages:req.messages,temperature:req.temperature,max_tokens:2400});return j.choices[0].message.content}
};
async function run(req){const c=cfg(),order=c.mode=='local'?['local']:c.mode=='cloud'?['pollinations','pollkey','gemini']:['pollinations','pollkey','gemini','local'],errs=[];
 for(const k of order){try{st('Génération via '+k+'…');const out=await P[k](req);if(out&&out.trim()){st('IA prête · dernier moteur : '+k);return out}}catch(e){errs.push(k+' : '+e.message)}}
 throw new Error('Aucun moteur IA disponible ('+errs.join(' ; ')+'). Ajoute une clé gratuite Gemini (aistudio.google.com) dans l’atelier IA, ou utilise Chrome/Edge avec WebGPU.')}
window.localAIEngine={chat:{completions:{create:async req=>({choices:[{message:{content:await run({messages:req.messages,temperature:req.temperature??0.2})}}]})}}};
window.addEventListener('DOMContentLoaded',()=>{const c=cfg(),m=document.getElementById('aiMode'),g=document.getElementById('aiGemini'),b=document.getElementById('testAI');if(!m)return;
 m.value=c.mode;g.value=c.gemini;m.onchange=()=>setCfg({mode:m.value});g.onchange=()=>setCfg({gemini:g.value.trim()});
 b.onclick=async()=>{b.disabled=true;try{const r=await window.localAIEngine.chat.completions.create({messages:[{role:'user',content:'Réponds uniquement : prêt'}]});st('Connexion OK : '+r.choices[0].message.content.slice(0,40))}catch(e){st('Échec : '+e.message)}b.disabled=false};
 st('IA automatique activée : aucun chargement à faire.')});
})();
