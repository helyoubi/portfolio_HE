# Agent : Contact

**À consulter pour :** section contact, lien e-mail, copie de l'adresse.

| Élément | Implémentation |
|---|---|
| Markup | `scripts/dataLoader.js` (section `#contact`) |
| Copie de l'adresse | `scripts/contact.js` |
| Adresse et CV | `personalInfo` dans `data/portfolioData.json` |

## Règles invariantes

1. **Pas de formulaire ni de service tiers** : contact direct par e-mail ou LinkedIn.
2. **Adresse toujours visible et sélectionnable**, même si la copie échoue.
3. **Retour visible** après la copie via `role="status"`, jamais d'`alert()`.
4. **FR et EN** pour chaque libellé ; cibles tactiles d'au moins 44px.

Voir [accessibility.md](accessibility.md), [i18n.md](i18n.md) et [theming.md](theming.md).
