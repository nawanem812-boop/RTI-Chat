// WebLLM local browser inference. No cloud API and no user API key.
import { CreateMLCEngine } from 'https://esm.run/@mlc-ai/web-llm';
const statusEl = document.getElementById('localAIStatus');
const loadBtn = document.getElementById('loadLocalAI');
let engine = null;
loadBtn.addEventListener('click', async () => {
  loadBtn.disabled = true;
  const modelId = document.getElementById('aiModel').value;
  try {
    if (!navigator.gpu) throw new Error('WebGPU non disponible dans ce navigateur/appareil. Essaie Edge ou Chrome récent et vérifie l’accélération graphique.');
    statusEl.textContent = 'Initialisation WebGPU…';
    engine = await CreateMLCEngine(modelId, { initProgressCallback: (p) => { statusEl.textContent = p.text || `Chargement ${Math.round((p.progress || 0) * 100)} %`; } });
    window.localAIEngine = engine;
    statusEl.textContent = 'IA prête sur cet appareil. Tu peux générer les ressources.';
  } catch (err) {
    engine = null; window.localAIEngine = null;
    statusEl.textContent = 'Impossible de charger le modèle : ' + (err?.message || String(err));
  } finally { loadBtn.disabled = false; }
});
