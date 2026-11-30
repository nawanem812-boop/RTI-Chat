// Major Révisions — IA locale via WebLLM (WebGPU). Aucun appel à une API payante.
const models = {
  'Llama-3.2-1B-Instruct-q4f16_1-MLC': 'Llama-3.2-1B-Instruct-q4f16_1-MLC',
  'Qwen2.5-1.5B-Instruct-q4f16_1-MLC': 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC',
  'Qwen2.5-3B-Instruct-q4f16_1-MLC': 'Qwen2.5-3B-Instruct-q4f16_1-MLC'
};
let engine = null, activeModel = null, loading = false;
const statusEl = () => document.getElementById('localAIStatus');
function status(text){ if(statusEl()) statusEl().textContent=text; }
function parseJson(text){
  const cleaned=String(text||'').trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');
  try{return JSON.parse(cleaned)}catch{}
  const a=cleaned.indexOf('{'), b=cleaned.lastIndexOf('}');
  if(a>=0&&b>a) return JSON.parse(cleaned.slice(a,b+1));
  const c=cleaned.indexOf('['),d=cleaned.lastIndexOf(']');
  if(c>=0&&d>c) return JSON.parse(cleaned.slice(c,d+1));
  throw new Error('Le modèle n’a pas produit un JSON exploitable. Réduis le cours ou relance.');
}
async function load(modelId){
  if(loading) throw new Error('Le chargement est déjà en cours.');
  if(!('gpu' in navigator)) throw new Error('WebGPU non disponible dans ce navigateur. Essaie Edge ou Chrome récent, ou utilise le mode sans IA.');
  if(engine&&activeModel===modelId) return engine;
  loading=true; engine=null; activeModel=null;
  try{
    status('Import du moteur IA…');
    const webllm=await import('https://esm.run/@mlc-ai/web-llm');
    status('Téléchargement / préparation du modèle… garde cette page ouverte.');
    engine=await webllm.CreateMLCEngine(modelId,{initProgressCallback:(p)=>{
      const msg=p?.progress!=null?`${p.text||'Chargement du modèle'} ${Math.round((p.progress||0)*100)}%`: (p?.text||'Préparation du modèle…');
      status(msg);
    }});
    activeModel=modelId;
    status('IA locale prête · génération sur cet appareil');
    return engine;
  }catch(e){engine=null;activeModel=null;status('Erreur de chargement : '+(e.message||e));throw e}
  finally{loading=false}
}
async function generateJSON({system,prompt,temperature=0.25,maxTokens=4000}){
  if(!engine) throw new Error('Charge d’abord le modèle IA local.');
  const res=await engine.chat.completions.create({messages:[{role:'system',content:system||'Tu es un assistant pédagogique. Réponds uniquement en JSON valide.'},{role:'user',content:prompt}],temperature,max_tokens:maxTokens});
  return parseJson(res.choices?.[0]?.message?.content||'');
}
window.majorLocalAI={load,generateJSON,get ready(){return !!engine},get model(){return activeModel}};
document.addEventListener('DOMContentLoaded',()=>{
  const btn=document.getElementById('loadLocalAI');
  if(btn) btn.addEventListener('click',async()=>{
    btn.disabled=true;const model=document.getElementById('localModel')?.value||models['Llama-3.2-1B-Instruct-q4f16_1-MLC'];
    try{await load(model);btn.textContent='IA locale chargée';}
    catch(e){btn.textContent='Réessayer le chargement';alert(e.message)}
    finally{btn.disabled=false}
  });
});
