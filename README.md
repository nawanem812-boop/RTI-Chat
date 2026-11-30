# Major Révisions — compagnon Programme Major

Prototype autonome et local (ouvrir `index.html`). Données enregistrées dans le navigateur (`localStorage`, clé `majorRevision_v1`).

## Fonctions
- QCM avec justification obligatoire de chaque proposition vraie **et fausse**.
- Génération assistée de brouillons de quiz à partir de notes collées ou d'un PDF (extraction PDF via PDF.js CDN; connexion nécessaire au chargement du lecteur). Génération actuellement heuristique, non-IA : relire/valider chaque item.
- Flashcards : création, répétition espacée, maîtrise estimée, export CSV.
- Génération de flashcards brouillons depuis notes/PDF; définition détectée si texte en forme `terme : définition`, sinon carte générique basée sur extrait de source.
- Fiches par domaines/UE, pathologies, actes techniques, anatomie, physiopathologie, pharmacologie, situations cliniques et autres.
- Évaluations blanches configurables par UE, durée, nombre de questions et format. QRU sélection à réponse unique. Génération depuis la banque de quiz.
- Modalités spécifiques d'évaluation configurables et sauvegardées (UE, format, consignes/barème); choix d'une modalité préremplit UE et format de partiel.
- Barre d'ancrage, rappels adaptatifs (J+1, 3, 7, 15, 30) et notions faibles.
- Sauvegarde JSON, import/fusion et export pont Programme Major.

## Limites importantes
- Génération automatique : sans IA embarquée ou service API, elle est fondée sur des règles d'extraction simples et produit des brouillons à vérifier. Elle ne remplace pas un cours ni une validation pédagogique/scientifique.
- PDF : lecteur PDF.js chargé depuis CDN; notes collées restent utilisables hors connexion.
- Les formats Mischool/plateforme sont des étiquettes de configuration : le prototype ne reproduit pas l'interface ni le moteur de la plateforme externe. L'épreuve est générée depuis la banque de questions du site.
- Les modalités locales Bichat doivent être saisies/confirmées par l'utilisateur depuis les MCC/consignes officielles. Des formats d'exemple ne sont pas préconfigurés comme faits.
- Synchronisation multi-domaines : import/export seulement; une API ou intégration same-origin est nécessaire pour synchronisation automatique.

## Référentiel 2026
Conçu pour être configurable selon les cinq domaines A-E, UE et compétences du référentiel entrant en vigueur pour les étudiants entrant à partir de septembre 2026. Vérifier les contenus et modalités avec les documents officiels et la maquette locale IFSI.
Référence de contexte fournie : https://www.fiches-ide.fr/reforme-ifsi-2026/
