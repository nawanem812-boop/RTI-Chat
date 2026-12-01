// JSON tolérant : retire les virgules en trop, recolle les objets, et sauve la partie valide si la réponse est tronquée ou cassée.
(function(){
const closers=s=>{const st=[];let q=false,e=false;for(const ch of s){if(q){if(e)e=false;else if(ch=='\\')e=true;else if(ch=='"')q=false;continue}if(ch=='"')q=true;else if(ch=='{'||ch=='[')st.push(ch);else if(ch=='}'||ch==']')st.pop()}return(q?'"':'')+st.reverse().map(c=>c=='{'?'}':']').join('')};
const tidy=s=>s.replace(/,\s*([}\]])/g,'$1').replace(/}\s*{/g,'},{').replace(/]\s*\[/g,'],[').replace(/"\s*\n\s*"/g,'","');
const fin=o=>{if(o&&o.course){o.flashcards=Array.isArray(o.flashcards)?o.flashcards:[];o.quizzes=Array.isArray(o.quizzes)?o.quizzes:[]}return o};
window.extractJsonFromAI=function(raw){let t=String(raw||'').replace(/```(?:json)?/gi,'').trim();const a=t.indexOf('{');if(a<0)throw new Error('La réponse IA ne contient pas de JSON. Réessaie.');t=t.slice(a);
 for(const v of [t,tidy(t)]){try{return fin(JSON.parse(v))}catch(e){}}
 const x=tidy(t);try{return fin(JSON.parse(x+closers(x)))}catch(e){}
 let i=x.length,n=0;while((i=x.lastIndexOf('}',i-1))>0&&n++<80){const c=x.slice(0,i+1);try{return fin(JSON.parse(c+closers(c)))}catch(e){}}
 throw new Error('Réponse IA illisible. Relance la génération (le texte source est conservé).')};
})();
// Génération IA pour les onglets Quizz et Flashcards, avec repli sur le mode simple.
(function(){
const SYS='Assistant pédagogique IFSI (référentiel 2026). Source factuelle uniquement, rien d’inventé. Réponds en français, JSON STRICT sans markdown.';
const ask=async p=>extractJsonFromAI((await window.localAIEngine.chat.completions.create({messages:[{role:'system',content:SYS},{role:'user',content:p}],temperature:.2})).choices[0].message.content);
const $=s=>document.querySelector(s);
const oc=$('#generateCards').onclick,oq=$('#generateQuizDraft').onclick;
$('#generateCards').onclick=async()=>{const st=$('#cardGenStatus');try{const src=await sourceText('cardPdf','cardGenNotes','cardGenStatus');if(src.length<100)return oc();st.textContent='Génération IA des flashcards…';
 const o=await ask(`Schéma : {"flashcards":[{"front":"question courte","back":"réponse concise"}]}. Crée 12 flashcards fidèles à la source. SOURCE:\n${src.slice(0,10000)}`);
 const L=(o.flashcards||[]).filter(c=>c.front&&c.back);if(!L.length)throw new Error('vide');
 L.forEach(c=>state.cards.push({id:uid(),front:c.front,back:c.back,cat:'Généré IA · à relire',created:Date.now(),due:dateISO(new Date()),interval:0,streak:0,mastery:0,attempts:0,generated:true}));save();st.textContent=L.length+' flashcards créées par l’IA. Relis-les avant de réviser.'}catch(e){st.textContent='IA indisponible ('+e.message+'), mode simple…';oc()}};
$('#generateQuizDraft').onclick=async()=>{const st=$('#quizGenStatus');try{const src=await sourceText('quizPdf','quizGenNotes','quizGenStatus');if(src.length<100)return oq();const ue=$('#quizGenUE').value.trim();st.textContent='Génération IA des QCM…';
 const o=await ask(`Schéma : {"quizzes":[{"question":"","type":"QCM (plusieurs réponses possibles)","answers":[{"text":"","correct":true,"justification":"justifie TOUTES les propositions, vraies et fausses"}],"explanation":""}]}. Crée 8 QCM de 3 à 4 propositions, au moins une juste, fidèles à la source. SOURCE:\n${src.slice(0,10000)}`);
 let n=0;(o.quizzes||[]).forEach(q=>{const z=aiQToQuiz(q,ue);if(z.answers.length>=2&&z.answers.some(a=>a.correct)&&z.answers.every(a=>a.why.trim())){state.quizzes.push(z);n++}});if(!n)throw new Error('aucune question valide');save();st.textContent=n+' QCM justifiés créés par l’IA. Vérifie-les avant usage.'}catch(e){st.textContent='IA indisponible ('+e.message+'), mode simple…';oq()}};
})();

// Réviser directement depuis le site : flashcards, quiz enchaîné, série aléatoire.
(function(){
const $=s=>document.querySelector(s);let sess=null;
const goTo=(tab,el)=>{try{renderAll()}catch(e){}switchTab(tab);setTimeout(()=>{const t=$(el);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})},60)};
const basePlay=window.playQuiz;
window.playQuiz=function(id){basePlay(id);if(!sess)return;const box=$('#quizPlayer'),i=sess.ids.indexOf(id);if(i<0)return;
 box.insertAdjacentHTML('afterbegin',`<p class="muted"><b>Série : question ${i+1} / ${sess.ids.length}</b></p>`);
 const n=document.createElement('div');n.className='quick';n.style.marginTop='12px';
 n.innerHTML=i+1<sess.ids.length?'<button type="button" id="nextQ">Question suivante →</button><button type="button" class="secondary" id="stopQ">Arrêter la série</button>':'<button type="button" class="secondary" id="stopQ">Terminer la série</button>';
 box.append(n);const nx=$('#nextQ');if(nx)nx.onclick=()=>window.playQuiz(sess.ids[i+1]);$('#stopQ').onclick=()=>{sess=null;goTo('progress','#anchorBars')}};
window.startSeries=ids=>{ids=ids.filter(Boolean);if(!ids.length)return alert('Aucune question disponible.');sess={ids};goTo('quiz','#quizPlayer');window.playQuiz(ids[0])};
new MutationObserver(()=>{if(!$('#saveAIAll')||$('#reviseNow'))return;
 const d=document.createElement('div');d.id='reviseNow';d.className='quick';d.style.marginTop='10px';
 d.innerHTML='<button type="button" id="addRevCards">Tout ajouter + réviser les flashcards</button><button type="button" id="addRevQuiz">Tout ajouter + lancer le quiz</button>';
 $('#saveAIAll').parentElement.append(d);
 $('#addRevCards').onclick=()=>{$('#saveAIAll').click();goTo('cards','#cardReview')};
 $('#addRevQuiz').onclick=()=>{const before=state.quizzes.length;$('#saveAIAll').click();window.startSeries(state.quizzes.slice(before).map(q=>q.id))}}).observe(document.body,{childList:true,subtree:true});
const h=$('#quiz .section-head');if(h){const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent='Série de 10 questions';b.onclick=()=>{const L=state.quizzes.map(q=>({id:q.id,m:(state.reviews.find(r=>r.key==='q:'+q.id)||{}).mastery||0,r:Math.random()})).sort((x,y)=>x.m-y.m||x.r-y.r).slice(0,10).map(x=>x.id);window.startSeries(L)};h.append(b)}
})();
