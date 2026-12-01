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
