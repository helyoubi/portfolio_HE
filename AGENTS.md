# AGENTS.md

Instructions communes à tous les assistants de code (Claude Code, Codex, GitHub Copilot…). `CLAUDE.md` importe ce fichier et `.github/copilot-instructions.md` y renvoie : **ne modifier que celui-ci**.

Portfolio statique bilingue (FR/EN) en HTML, CSS et JavaScript vanilla (modules ES), publié sur GitHub Pages à chaque push sur `main`. Pas de framework ni de bundler.

## ⚠️ Règle d'or — Consulter un agent d'instruction AVANT de coder

Avant **toute génération ou modification de code**, lire l'agent d'instruction le plus pertinent dans le dossier [`docs/`](docs/) (index ci-dessous). Si plusieurs agents s'appliquent, lire chacun et combiner. En cas de conflit, ce fichier (`AGENTS.md`) fait foi.

### Index des agents (`docs/`)

| Agent | À consulter quand on touche à… |
|---|---|
| [docs/content-data.md](docs/content-data.md) | `data/portfolioData.json`, contenu multilingue, projets, formations, veille, CV |
| [docs/ui-design.md](docs/ui-design.md) | Tout changement visuel, nouveau composant, refonte, animations |
| [docs/theming.md](docs/theming.md) | Couleurs, variables CSS, mode dark/light, design tokens |
| [docs/i18n.md](docs/i18n.md) | Traductions, switch FR/EN, libellés statiques ou dynamiques |
| [docs/navigation.md](docs/navigation.md) | Barre du haut, menu hamburger, sous-menus, ancres, nouvelle page |
| [docs/modal-gallery.md](docs/modal-gallery.md) | Modal projet, galerie d'images, lightbox, focus trap |
| [docs/contact.md](docs/contact.md) | Section contact, e-mail, copie de l’adresse |
| [docs/pwa-cache.md](docs/pwa-cache.md) | Service worker, manifest, cache busting `?v=...`, déploiement |
| [docs/accessibility.md](docs/accessibility.md) | ARIA, navigation clavier, contraste, lecteurs d'écran |
| [docs/testing.md](docs/testing.md) | Tests Jest `.mjs`, schéma JSON, CI |
| [docs/performance.md](docs/performance.md) | Images, lazy load, Lighthouse, perf perçue |

## 🎨 Philosophie produit — User-friendly & moderne

Cette application doit **toujours** être pensée comme un produit grand public :

- **Inspiration directe** : Instagram, Facebook, Reddit, TikTok, X, LinkedIn. Le visiteur doit reconnaître des patterns familiers (cartes "post", feeds verticaux, dots de galerie, micro-interactions snappy, header sticky compact).
- **Moderne et propre** : typographie généreuse, espacement maîtrisé, micro-animations subtiles (≤300 ms), états hover/focus/active visibles, mobile-first.
- **User-friendly avant tout** : aucune friction inutile, feedback immédiat sur chaque action, jamais d'`alert()`, jamais de jargon technique côté UI.
- **Éviter le "design AI générique"** : pas de dégradés violet/bleu standards partout, pas de glassmorphism gratuit, pas d'emojis décoratifs en pagaille.

## Règles transverses

- **Source unique du contenu** : `data/portfolioData.json`, toujours en `fr` ET `en`, même ordre et même longueur. Français par défaut.
- **Après toute modification de CSS, JS ou JSON** : `npm run update-cache`, puis `npm test`. Le script change les versions `?v=`, le nom du cache du service worker et régénère du HTML statique.
- **Ne pas éditer à la main le HTML généré** : les blocs entre `portfolio-preview:start/end` (`index.html`) et `projects-preview:start/end` (`projects.html`), ainsi que `<nav class="quick-nav">` dans chaque page. Modifier le JSON ou les fonctions de rendu dans `scripts/`.
- **Pas de framework, de formulaire de contact ni de service tiers** ajoutés au site.
- **Liens externes** : `target="_blank" rel="noopener noreferrer"`.
- **Ton et positionnement** : lire [README.md](README.md) avant de rédiger du contenu visiteur. N'avancer que des faits et des chiffres vérifiés.
