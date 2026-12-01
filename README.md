# Major Révisions — V5 IA automatique (prototype)

Compagnon statique de révision IFSI, DA Programme Major, conçu pour GitHub Pages.

## IA locale et sécurité
- L'inférence IA utilise WebLLM/WebGPU dans le navigateur, sans clé API et sans API cloud.
- Le modèle choisi est téléchargé au premier chargement et peut être mis en cache par le navigateur. Les poids téléchargés peuvent représenter plusieurs centaines de Mo à quelques Go selon le modèle.
- Modèles proposés (IDs WebLLM catalogue): `Qwen2.5-1.5B-Instruct-q4f16_1-MLC` (conseillé), `Llama-3.2-1B-Instruct-q4f16_1-MLC`, `Qwen2.5-3B-Instruct-q4f16_1-MLC`.
- Nécessite navigateur compatible WebGPU, mémoire/graphique adéquats. La génération peut être lente et le JSON produit par un petit modèle peut être incomplet : vérifie tous les contenus médicaux avant usage.
- Le moteur WebLLM est chargé depuis esm.run et PDF.js depuis CDN. Le Service Worker cache l'app-shell, mais le mode hors ligne intégral n'est pas garanti tant que les modules CDN et le modèle ne sont pas téléchargés/cachés. La première installation nécessite Internet. GitHub Pages est un site distant : il faut encore Internet pour le visiter, sauf si l'app-shell est déjà cache ou téléchargé localement.
- Aucun cours n'est envoyé à l'API cloud par le code de génération IA. Le modèle local traite les textes dans le navigateur. L'accès CDN pour télécharger les bibliothèques et modèles constitue toutefois une connexion externe initiale.

## Import GitHub Pages
Déposer les fichiers du dossier à la racine du dépôt. Garder `index.html`, `app.js`, `local-ai.js`, `style.css`, `service-worker.js`, `manifest.webmanifest`, `README.md`. Commit et attendre GitHub Pages.

## PDF
Extraction textuelle via PDF.js chargé depuis CDN; les PDF scannés/image nécessitent OCR (non inclus). Une extraction PDF peut manquer des tableaux ou mises en page.

## Données
Les données de révision sont conservées dans localStorage du navigateur; export JSON recommandé. Le pont Programme Major est export/import manuel; pas de sync multi-domaines automatique.

## V5
L’IA est automatique (ai-provider.js) : Pollinations gratuit, Gemini gratuit (clé facultative), puis WebLLM si WebGPU. Quizz et Flashcards utilisent aussi l’IA (ai-boost.js), avec repli sur la génération simple.
