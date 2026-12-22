# Agent : Contenu & Données

**À consulter pour :** toute modification de `data/portfolioData.json` (projets, formations, veille, expériences, sections).

## Règles invariantes

1. **Bilingue obligatoire** : chaque entrée existe dans `en` ET `fr`. Longueurs des tableaux identiques, même ordre.
2. **Source unique** : ne jamais hardcoder du contenu dans le HTML — passer par le JSON et le rendu dynamique (`scripts/dataLoader.js`).
3. **Format des dates** :
   - EN : `"July 04, 2025"`
   - FR : `"Juillet 04, 2025"`
4. **Tri** : formations/certifications triées par date décroissante (plus récent en premier).

## Schémas

### Projet
```json
{
  "title": "...",
  "description": "...",
  "technologies": ["..."],
  "AIAssistant": ["..."],
  "image": "data/projects/<slug>/cover.jpg",
  "link": "https://...",
  "gallery": ["data/projects/<slug>/01.jpg", "..."]
}
```
Images dans `data/projects/<slug>/`. Le rendu modal est automatique via [modal-gallery.md](modal-gallery.md).

### Formation
```json
{
  "institution": "...",
  "title": "...",
  "date": "Juillet 04, 2025",
  "badgeUrl": "https://...",
  "badgeImg": "assets/e-learning/<badge>.png"
}
```
`badgeImg` ET `badgeUrl` requis ensemble.

### Expérience
- `stack` : tableau de tags, séparé de `achievements` (ne plus écrire de ligne « Stack : … »).
- `client` : projet et client, affichés sous le poste et dans « Poste actuel ».
- `experienceHighlights` : faits marquants affichés en tête du bloc de l'entreprise `company`.
- `education[].main: true` : diplôme visible ; les autres sont repliés.
- Les postes consécutifs d'une même `company` sont regroupés ; la première entrée alimente « Poste actuel ».

### Compétences
- `technicalExpertise.groups[]` : `{ label: { en, fr }, items: [] }`.
- `technicalExpertise.core` : stack mise en avant ; chaque valeur doit exister à l'identique dans un groupe.

## Checklist avant commit

- [ ] Entrées ajoutées dans `en` et `fr` (même ordre, même longueur)
- [ ] Dates au bon format selon langue
- [ ] Images placées dans le bon dossier et nommées en kebab-case
- [ ] Test manuel : basculer FR ↔ EN, vérifier qu'aucune entrée ne disparaît
- [ ] Si nouvelle section : voir [navigation.md](navigation.md) et [i18n.md](i18n.md)

## CV

- `personalInfo.resume.fr` et `.en` pointent vers les deux PDF.
- Leur contenu se modifie dans `tools/cv/build-cv.mjs`, puis `node tools/cv/build-cv.mjs` régénère les PDF (Chrome requis, une page chacun).
