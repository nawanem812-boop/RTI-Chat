# Major Révisions — V4 IA locale

Site statique compatible GitHub Pages. Fonctionnalités :
- Quiz avec propositions et justifications
- Flashcards avec répétition espacée et export CSV
- Fiches par catégories
- Évaluations finales et modalités personnalisables
- Suivi de maîtrise, rappels, sauvegarde/import JSON et pont Programme Major
- Atelier IA local : génération fiche + flashcards + QCM justifiés depuis PDF ou notes
- Génération IA locale dans les fonctions quiz et flashcards

## Déploiement GitHub Pages

Décompresser l'archive et copier les fichiers du dossier `major_revision_site/` à la racine du dépôt RTI-Chat. Conserver `index.html`, `app.js`, `local-ai.js`, `style.css`, `README.md`. Commit/push, puis ouvrir le site HTTPS publié.

## IA locale : gratuit et sans clé API

1. Utiliser Chrome ou Edge récent, avec WebGPU disponible.
2. Ouvrir le site HTTPS.
3. Dans Vue générale > Atelier intelligent, choisir le modèle léger (Llama 3.2 1B) puis cliquer « Charger l’IA sur cet appareil ».
4. Le moteur WebLLM et les poids du modèle sont téléchargés au premier chargement. Cela nécessite Internet, du stockage/cache et de la mémoire GPU/ordinateur; le modèle peut être volumineux et le téléchargement prendre du temps.
5. Une fois le modèle prêt, importer un PDF ou coller le texte. Les PDF/notes ne sont pas envoyés à un service d'IA : l'inférence se fait localement dans le navigateur. Les ressources générées sont stockées dans le localStorage du navigateur.

Modèle alternatif : Qwen 2.5 1.5B (plus lourd). Si WebGPU n'est pas disponible ou si le navigateur manque de mémoire, utiliser les fonctions d'extraction sans IA, ou essayer un ordinateur plus puissant.

## Confidentialité / sécurité

- Aucun secret API n'est utilisé ou inclus dans ce dépôt.
- Les sources de cours sont lues localement et transmises au moteur local uniquement.
- Le navigateur doit toutefois télécharger WebLLM et les poids du modèle depuis un CDN/serveur de modèles lors de la première utilisation; les requêtes de téléchargement révèlent au fournisseur le fait de télécharger les fichiers, pas le contenu du cours.
- Les contenus de révision sauvegardés dans le navigateur (localStorage) sont locaux à ce navigateur/appareil. Ils ne sont pas automatiquement synchronisés entre appareils. Exporter une sauvegarde JSON régulièrement.
- Les ressources produites par le modèle restent des brouillons : vérification nécessaire, surtout pour les soins, traitements, protocoles, doses et surveillances.

## Limites

La génération automatique de partiels dépend des QCM enregistrés et des modalités que l'étudiante a renseignées. Les modalités propres à l'IFSI Bichat doivent être saisies/confirmées à partir des consignes officielles. L'outil ne remplace ni les enseignements, ni les référentiels, ni les évaluations officielles.
