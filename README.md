# Major Révisions — companion for Programme Major

Offline-first browser prototype. Open `index.html` in a browser; no build/install required. Data stored in localStorage key `majorRevision_v1`.

## Features
- Quiz authoring with answer-level explanations required for every correct **and incorrect** option; multi-answer correction.
- Flashcard creation, review, spacing, mastery estimate, CSV export.
- Course notes grouped by Domains/UE, Pathologies, Technical acts, Anatomy, Pathophysiology, Pharmacology, Clinical cases and Other; search/filter/edit.
- UE mock exams generated from the saved question bank, correction and indicative score.
- Mastery anchoring, due review queue, weaker-notions list; adaptive intervals (1, 3, 7, 15, 30 days).
- JSON backup/merge import and Programme Major bridge export.

## Synchronization caveat
A website cannot directly read another site's localStorage across domains. The bridge exports revision/course/question activity as JSON for a compatible importer. For true automatic sync, add a shared backend/API or make both apps share same-origin storage and define a stable data schema.

## 2026 framework note
The mock-exam feature uses flexible formats (QCM, open reasoning, clinical situation) rather than asserting Bichat-specific local MCC. Confirm your actual UE/semester mapping and evaluation formats with the IFSI Bichat/Université Paris Cité course documents. Framework 2026 regulation: Arrêté 20 Feb 2026, Légifrance.
