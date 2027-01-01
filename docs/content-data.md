# Agent : Contenu & Données

**À consulter pour :** toute modification de `data/portfolioData.json` (projets, formations, veille, expériences, sections).

## Règles invariantes

1. **Bilingue obligatoire** : chaque entrée existe dans `en` ET `fr`. Longueurs des tableaux identiques, même ordre.
2. **Source unique** : ne jamais hardcoder du contenu dans le HTML — passer par le JSON et le rendu dynamique (`scripts/dataLoader.js`).
3. **Format des dates** :
   - EN : `"July 04, 2025"`
   - FR : `"4 juillet 2025"`
   - Jour inconnu : `"May 2022"` / `"Mai 2022"`
4. **Tri** : formations rangées à la main par date décroissante. Le rendu suit l'ordre du JSON, sans trier.

## Schémas

### Projet
```json
{
  "title": "...",
  "category": "Application mobile",
  "summary": "Une phrase : à quoi ça sert.",
  "featured": true,
  "live": true,
  "availability": "En ligne",
  "period": "Décembre 2026",
  "role": "...",
  "problem": "Le besoin",
  "description": "La réponse",
  "facts": [{ "value": "33", "label": "niveaux" }],
  "challenges": [{ "title": "...", "text": "..." }],
  "technologies": ["..."],
  "AIAssistant": ["..."],
  "avatar": "data/projects/<slug>/avatar.webp",
  "image": "data/projects/<slug>/cover.webp",
  "layout": "wide",
  "link": "https://...",
  "linkLabel": "Ouvrir le site",
  "extraLinks": [{ "label": "...", "url": "https://..." }],
  "gallery": [{ "src": "data/projects/<slug>/home.webp", "caption": "...", "width": 1440, "height": 900 }]
}
```
- `layout` : `wide` (une capture) ou `phone` (les trois premières images de la galerie).
- `avatar` : facultatif, photo de profil ronde affichée à côté du titre (chaîne, compte public).
- `featured: true` : grande carte ; les autres vont dans « Autres projets ».
- `facts` : uniquement des chiffres vérifiés dans le dépôt du projet.
- Après modification : `npm run update-cache`, qui régénère aussi le HTML de `projects.html`.
- Rendu : cartes dans `scripts/projectView.js`, étude de cas dans [modal-gallery.md](modal-gallery.md).

### Formation
```json
{
  "institution": "...",
  "title": "...",
  "date": "4 juillet 2025",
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
