# Agent : PWA, Service Worker & Cache busting

**À consulter pour :** service worker, manifest, stratégie de cache, version `?v=...`, déploiement.

## Architecture

| Élément | Fichier |
|---|---|
| Service worker | `sw.js` |
| Manifest PWA | `manifest.json` |
| Versions et HTML statique | `update-cache-version.js` (`npm run update-cache`) |

## Ce que fait `npm run update-cache`

1. Remplace chaque `?v=...` dans les fichiers de `filesToUpdate` (format `YYYYMMDDTHHMM`, UTC) et le nom du cache dans `sw.js`.
2. Régénère le HTML statique depuis `portfolioData.json` : aperçu de `index.html` et cartes de `projects.html`.
3. Recopie la barre du haut (`renderQuickNav()`) dans toutes les pages.

`npm run deploy` lance seulement ce script : **il ne publie rien**. La publication se fait par un push sur `main`.

## Règles invariantes

1. **Lancer `npm run update-cache` après chaque modification de CSS, JS ou JSON**, jamais de bump à la main.
2. **Nouvelle page HTML** : l'ajouter à `filesToUpdate`, à `ASSETS_TO_CACHE` (`sw.js`), à `sitemap.xml` et à la liste de `.github/workflows/test.yml`.
3. **Nouveau script** : l'ajouter à `ASSETS_TO_CACHE`, et à `filesToUpdate` s'il contient des imports `?v=...`.
4. **Ne pas cacher de réponse redirigée** : le navigateur la refuse. `cachePut()` la reconstruit à l'installation, le `fetch` l'ignore.

## Stratégie de cache

| Ressource | Stratégie |
|---|---|
| Pages, CSS, JS et `portfolioData.json` | Réseau d'abord, cache en secours |
| Images et autres ressources | Cache d'abord pour celles de `ASSETS_TO_CACHE`, réseau pour les autres |

- Le JSON passe par le réseau parce que son URL contient `.js`. Attention à ce test (`url.includes('.js')`) en modifiant le `fetch`.
- Hors ligne, `file.js?v=…` retombe sur `file.js` grâce à `ignoreSearch`.
- Une image de `ASSETS_TO_CACHE` remplacée sous le même nom reste en cache jusqu'au changement de nom du cache, donc jusqu'au prochain `update-cache`.

## Déploiement

```bash
npm run update-cache
npm test
# relire le diff, committer, puis pousser sur main
```

## Tests locaux

```powershell
.\start-server.bat
```

Puis ouvrir <http://localhost:8000> en navigation privée, pour partir d'un cache vierge. Le service worker ne s'active pas en `file://`.
