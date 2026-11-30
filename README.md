# Major Révisions — compagnon Programme Major

Site statique compatible GitHub Pages, conçu dans la DA de Programme Major. Il fonctionne en local avec `index.html` et sauvegarde les données dans le navigateur (`localStorage`, clé `majorRevision_v1`).

## Fonctions
- QCM à réponses multiples, QRU et vrai/faux, avec justification requise de chaque proposition vraie et fausse.
- Flashcards, révision espacée, maîtrise estimée et export CSV.
- Fiches par domaines/UE, pathologies, actes techniques, anatomie, physiopathologie, pharmacologie, situations cliniques et autres.
- Partiels blancs paramétrables par UE, durée, nombre de questions et format; modalités spécifiques configurables (QRU, Mischool, etc.).
- Barre d'ancrage, rappels adaptatifs J+1/J+3/J+7/J+15/J+30, notions faibles.
- Sauvegarde JSON, import/fusion et export pont Programme Major.
- **Atelier IA** : PDF (PDF.js) ou notes, génération d'une fiche, flashcards, QCM justifiés, notions clés et schéma textuel via API OpenAI. Aperçu avant ajout à la bibliothèque.

## Atelier IA / confidentialité
- Le site ne contient aucune clé API. L'utilisateur entre sa clé manuellement; elle reste dans la mémoire de la page et n'est pas enregistrée dans `localStorage` ni dans les fichiers du dépôt.
- Les contenus de cours envoyés à l'API sont transmis au fournisseur IA. Ne pas importer de données patient/personnelles/identifiantes.
- API par défaut `https://api.openai.com/v1/chat/completions`; modèle par défaut `gpt-4.1-mini`, modifiable dans l'interface.
- Les ressources générées sont des **brouillons pédagogiques**. Vérifier les réponses, justifications, recommandations, protocoles et éléments sensibles avant usage.
- La génération nécessite internet et une clé API valide. Les autres fonctionnalités locales restent utilisables sans API.

## Installation GitHub Pages
1. Dézipper l'archive.
2. Copier les fichiers `index.html`, `style.css`, `app.js`, `README.md` dans la racine du dépôt `RTI-Chat` (remplacer les fichiers existants après sauvegarde de l'ancien état).
3. Commit / push; GitHub Pages republie le site.
4. Recharger la page (au besoin Ctrl+F5).

## Limites / référentiel 2026
La structure est adaptable aux domaines A-E et aux UE. La maquette et les modalités spécifiques IFSI Bichat doivent être renseignées et confirmées par l'étudiante à partir des documents officiels. Les épreuves générées sont des entraînements configurables, pas des reproductions certifiées des examens.

## Synchronisation
Les domaines différents empêchent le site de lire automatiquement le localStorage de Programme Major. Utiliser export/import ou le pont JSON. Une synchronisation automatique exige une API ou un stockage commun.
