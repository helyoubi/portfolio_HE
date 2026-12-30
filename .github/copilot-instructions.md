# Instructions Copilot

Les instructions du projet sont dans [`AGENTS.md`](../AGENTS.md), à la racine : les lire avant toute modification, puis lire le guide de [`docs/`](../docs/) correspondant.

L'essentiel :

- Site statique bilingue (FR/EN) en HTML, CSS et JavaScript vanilla, sans framework ni bundler.
- Le contenu vit dans `data/portfolioData.json`, en `fr` et `en`, même ordre et même longueur.
- Après une modification de CSS, JS ou JSON : `npm run update-cache`, puis `npm test`.
- Ne pas éditer à la main le HTML généré (blocs `*-preview:start/end` et `<nav class="quick-nav">`).
