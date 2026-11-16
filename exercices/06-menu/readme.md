# Exercice 06 · Menu de navigation

Un menu plein écran utilisable à la souris, au clavier et au toucher.

## Point de départ

`script.js` ouvre et ferme déjà le menu : il ajoute `.is-menu-open` sur `<body>` et met à jour `aria-expanded`.

## À faire

- Dans `style.css` : animer l’ouverture et la fermeture du panneau (`.menu`), l’arrivée des liens (`.menu-item`) et l’icône du bouton (`.menu-icon-line`).
- Dans `script.js` : fermer le menu avec la touche Échap, placer le focus sur le premier lien à l’ouverture et le rendre au bouton à la fermeture.

## Notions

`addEventListener`, `classList`, `transition`, `visibility`, `focus()`, `aria-expanded`.

## Bonus

- Un léger décalage entre l’arrivée des liens.
- Des clics rapides sur « Menu » sans saut d’animation.
