# Agent : Thèmes & CSS

**À consulter pour :** couleurs, variables CSS, mode dark/light, design tokens, ajout de composant CSS.

## Architecture

| Fichier | Rôle |
|---|---|
| `styles/themes.css` | Variables CSS, sélecteurs `:root` (dark, par défaut) et `[data-theme="light"]` |
| `styles/main.css` | Composants de base, utilise les variables |
| `styles/layout.css` | Grid, flex, breakpoints responsifs |

## Règles invariantes

1. **Aucune nouvelle couleur hardcodée** hors de `themes.css`. Toujours passer par `var(--token)`. `main.css` en contient encore quelques-unes, à remplacer à l'occasion.
2. **Toute variable de couleur ou d'ombre existe dans les deux thèmes.** Radius et transitions sont communs, dans `:root`.
3. **Le défaut est `dark`** (cf. `themeToggle.js`).
4. **Le toggle persiste** dans `localStorage` clé `'theme'`.

## Convention de nommage des tokens

```
--bg-color                            /* fond global */
--section-bg                          /* fond de section */
--card-bg / --secondary-bg            /* cartes, modales */
--nav-bg                              /* barre du haut */
--text-color / --text-secondary       /* texte principal / meta, captions */
--primary-color / --primary-hover     /* couleur d'action */
--accent-color / --accent-color-hover
--border-color / --border-hover       /* séparateurs */
--shadow-sm / --shadow-md / --shadow-lg
--hero-* / --career-* / --ai-* / --project-*   /* propres à une section */
```

## Ajouter un nouveau token

1. Définir dans `:root` (valeurs dark par défaut)
2. Override dans `[data-theme="light"] { ... }`
3. Utiliser via `var(--mon-token)` partout
4. Tester le switch des deux modes

## Ajouter un composant CSS

1. Mobile-first (sans media query)
2. Media queries en `min-width` pour tout nouveau code (l'existant mélange `min-width` et `max-width`)
3. Préférer Grid/Flexbox aux floats
4. Transitions sur `color`, `background`, `border-color`, `transform`, `opacity` uniquement (perf)

## Cache busting CSS

Après modification : `npm run update-cache`. Voir [pwa-cache.md](pwa-cache.md).

## Référence croisée

- Design tokens visuels (radius, shadows, spacing) : [ui-design.md](ui-design.md)
- Contraste & a11y : [accessibility.md](accessibility.md)
