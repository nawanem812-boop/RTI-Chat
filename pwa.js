// Installation, fiabilité (P0), priorités et filtres (P2).
(function(){
const $=s=>document.querySelector(s),LS='major_lastExport',DAY=864e5;
let tt;const toast=(m,err)=>{let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.append(t)}t.textContent=m;t.className=err?'err':'';t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,err?9000:4500)};window.toast=toast;
// installation
let dp;const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;$('#installBtn').hidden=false});
addEventListener('appinstalled',()=>{$('#installBtn').hidden=true;toast('Appli installée.')});
$('#installBtn').onclick=async()=>{if(dp){dp.prompt();await dp.userChoice;dp=null;$('#installBtn').hidden=true}};
if(!standalone&&/iPad|iPhone|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document&&!localStorage.getItem('major_ios_tip')){localStorage.setItem('major_ios_tip',1);setTimeout(()=>toast('Pour installer : bouton Partager, puis « Sur l’écran d’accueil ».'),2500)}
// P0 : données persistantes + erreurs lisibles
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
addEventListener('error',e=>toast('Erreur : '+(e.message||'inconnue'),1));
addEventListener('unhandledrejection',e=>toast('Erreur : '+((e.reason&&e.reason.message)||e.reason||'inconnue'),1));
const ex=$('#exportAll');if(ex)ex.addEventListener('click',()=>localStorage.setItem(LS,Date.now()));
const n=(state.quizzes.length+state.cards.length+state.courses.length);
if(n&&Date.now()-(+localStorage.getItem(LS)||0)>7*DAY)setTimeout(()=>toast('Pense à exporter une sauvegarde JSON (Données / Sync).'),4000);
// P0 : PDF volumineux sans blocage
window.readPdf=async function(file){if(!file)return'';
 if(!window.pdfjsLib)await new Promise((ok,ko)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';s.onload=ok;s.onerror=()=>ko(new Error('Lecteur PDF indisponible (connexion ?). Colle le texte dans le champ Notes.'));document.head.append(s)});
 pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
 const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer()),disableFontFace:true}).promise,MAXP=120,MAXC=90000;let t='';const np=Math.min(pdf.numPages,MAXP);
 for(let i=1;i<=np&&t.length<MAXC;i++){toast('Lecture du PDF : page '+i+'/'+np+'…');const c=await(await pdf.getPage(i)).getTextContent();t+=c.items.map(x=>x.str+(x.hasEOL?'\n':' ')).join('')+'\n';await new Promise(r=>setTimeout(r))}
 if(t.trim().length<50)throw new Error('Aucun texte dans ce PDF (probablement un scan). Colle le texte dans le champ Notes.');
 if(pdf.numPages>np||t.length>=MAXC)toast('PDF long : seules les '+np+' premières pages (≈90 000 caractères) sont lues. Découpe le PDF pour le reste.',1);
 return t.slice(0,MAXC)};
// P0 : import/export fusionnés, sans doublons
const nm=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim(),KEYS={quizzes:q=>nm(q.q||q.text||q.question),cards:c=>nm(c.front)+'|'+nm(c.back),courses:c=>nm(c.title)+'|'+nm(c.ue)};
function merge(src){let add=0,dup=0;for(const k in KEYS){const seen=new Set(state[k].map(KEYS[k]));state[k]=state[k].filter((x,i,a)=>{const s=KEYS[k](x);return seen.delete(s)||true});
  const have=new Set(state[k].map(KEYS[k]));for(const x of src[k]||[]){const s=KEYS[k](x);if(have.has(s)||state[k].some(y=>y.id&&y.id===x.id)){dup++;continue}have.add(s);state[k].push(x);add++}}
 const rk=new Set(state.reviews.map(r=>r.key));(src.reviews||[]).forEach(r=>{if(!rk.has(r.key)){state.reviews.push(r);add++}else dup++});
 const ak=new Set(state.attempts.map(a=>a.id));(src.attempts||[]).forEach(a=>{if(a.id&&!ak.has(a.id)){state.attempts.push(a);add++}});return{add,dup}}
const old=$('#importAll');if(old){const nw=old.cloneNode(true);old.replaceWith(nw);nw.addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(!j||typeof j!=='object'||!(j.quizzes||j.cards||j.courses))throw new Error('Ce fichier n’est pas une sauvegarde Major Révisions.');
 localStorage.setItem('major_backup_before_import',JSON.stringify(state));const r=merge(j);save();toast(`Import terminé : ${r.add} éléments ajoutés, ${r.dup} doublons ignorés. Rien n’a été supprimé.`)}catch(x){toast('Import impossible : '+x.message,1)}e.target.value=''})}
// P2 : priorité de révision + lacunes par UE
const today=()=>new Date().toISOString().slice(0,10);
function prio(){const p=$('#progress');if(!p)return;let box=$('#prio');if(!box){box=document.createElement('article');box.className='panel';box.id='prio';const a=p.querySelectorAll('.panel')[1];a?a.after(box):p.append(box)}
 const L=state.reviews.map(r=>{const late=r.due&&r.due<today()?Math.min(30,Math.round((new Date(today())-new Date(r.due))/DAY)):0;return{r,s:(100-(r.mastery||0))+late*3+((r.attempts||0)<2?10:0),late}}).sort((a,b)=>b.s-a.s);
 const U={};L.forEach(x=>{const u=x.r.ue||'Sans UE';(U[u]=U[u]||[]).push(x.r.mastery||0)});
 box.innerHTML='<h3>Priorité de révision</h3>'+(L.length?'<p class="muted">Score = faible maîtrise + retard + peu d’essais. Les erreurs remontent en tête automatiquement.</p>'+L.slice(0,8).map(x=>`<div class="prio-item"><span>${esc(x.r.title.slice(0,70))}<br><span class="muted">${esc(x.r.ue||'Sans UE')}${x.late?' · en retard de '+x.late+' j':''}</span></span><b>${x.r.mastery||0}%</b></div>`).join('')+'<h3 style="margin-top:16px">Lacunes par UE</h3>'+Object.entries(U).sort((a,b)=>avg(a[1])-avg(b[1])).map(([u,v])=>`<div class="barrow"><div>${esc(u.slice(0,26))}</div><div class="bar"><span style="width:${avg(v)}%"></span></div><strong>${avg(v)}%</strong></div>`).join(''):'<div class="empty">Fais quelques quiz ou révisions : les priorités apparaîtront ici.</div>')}
const avg=a=>Math.round(a.reduce((s,x)=>s+x,0)/a.length);
// P2 : filtres
function bars(){[['quizList','Filtrer par UE, mot-clé ou type (QCM, Vrai, unique)'],['cardList','Filtrer par UE ou mot-clé'],['courseList','Filtrer par UE ou mot-clé']].forEach(([id,ph])=>{const l=$('#'+id);if(!l||$('#f_'+id))return;const d=document.createElement('div');d.className='filterbar';d.innerHTML=`<input id="f_${id}" placeholder="${ph}" type="search">`;l.before(d);d.firstChild.oninput=()=>filt(id)})}
function filt(id){const q=nm($('#f_'+id).value);document.querySelectorAll('#'+id+' .list-item').forEach(e=>e.style.display=!q||nm(e.textContent).includes(q)?'':'none')}
const ra=window.renderAll;window.renderAll=function(){ra();prio();bars();['quizList','cardList','courseList'].forEach(i=>$('#f_'+i)&&filt(i))};
window.renderAll();
})();
