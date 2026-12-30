# Agent : Navigation & Menu

**À consulter pour :** lien de menu, hamburger mobile, sous-menus, ancre, smooth scroll, header sticky.

## Architecture

| Élément | Fichier |
|---|---|
| Menu hamburger mobile | `scripts/hamburgerMenu.js` |
| Smooth scroll & scroll-to-top | `scripts/main.js` |
| Traduction du menu | `hamburgerMenu.js → updateNavigationLanguage()` |
| Barre du haut (toutes pages) | `hamburgerMenu.js → renderQuickNav()`, recopiée dans les HTML par `npm run update-cache` |
| Markup menu hamburger | `index.html` (et autres pages), affiché sous 1024px |

## Règles invariantes

1. **Auto-close du menu mobile** : sur clic d'un lien (délai 100ms), clic extérieur, ou touche `Escape`.
2. **Body scroll lock** quand le menu est ouvert (éviter le double-scroll iOS).
3. **Sous-menus inline** dans le panneau hamburger (cf. commit `2b8ddc5`) — ne pas tenter de flyout absolu sur mobile.
4. **Touch targets ≥ 44 px** sur les liens.
5. **`aria-expanded`** mis à jour sur le bouton hamburger à chaque toggle.

## Ajouter un lien de navigation

1. Menu hamburger : ajouter `<a data-section="...">` dans la nav de chaque page (`index`, `projects`, `ai`, `trainings`, `howto`, `veille`)
2. Ajouter la même clé dans `updateNavigationLanguage()` (FR + EN) — voir [i18n.md](i18n.md)
3. Barre du haut : modifier `renderQuickNav()`, puis `npm run update-cache`
4. Si lien d'ancre (`#section`) : le smooth scroll est automatique via `main.js`
5. Si nouvelle page : suivre aussi la liste de [pwa-cache.md](pwa-cache.md), puis vérifier le header sticky

## Ajouter une nouvelle section avec ancre

1. Section `<section id="ma-section">` dans le rendu (`dataLoader.js` ou `homeHighlights.js`), pas dans le HTML généré
2. Lien `<a href="#ma-section">` dans la nav
3. Le scroll smooth + le scroll-to-top fonctionnent automatiquement
4. Si la section doit déclencher l'animation reveal au scroll : classe `section`, à laquelle `main.js` ajoute `visible`

## Mobile

- Le hamburger n'existe que sous 1024px ; le menu se ferme au passage à cette largeur
- Sous 768px, le bouton thème n'apparaît que menu ouvert
- Hauteur viewport calculée dynamiquement (`--vh` custom property) pour iOS Safari
- Tester en mode paysage et portrait

## Anti-patterns

- Liens menu sans traduction
- Sous-menus en `position: absolute` qui débordent du panneau hamburger
- Oublier de fermer le menu après navigation interne (page reste avec menu ouvert)

## Référence croisée

- A11y du menu (focus trap, ARIA) : [accessibility.md](accessibility.md)
- Traductions : [i18n.md](i18n.md)
