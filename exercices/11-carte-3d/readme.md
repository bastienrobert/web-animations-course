# Exercice 11 · Carte en CSS 3D

Une carte qui s’incline sous le pointeur, avec de la profondeur.

## Point de départ

`script.js` calcule la position du pointeur sur la scène : `x` et `y` vont de −0,5 à 0,5 et s’affichent sous la carte.

## À faire

- Dans `style.css` : ajouter une perspective sur `.scene` et `transform-style: preserve-3d` sur `.pass`.
- Dans `script.js` : incliner `.pass` avec `rotateX` et `rotateY` selon `x` et `y`, puis la remettre à plat quand le pointeur sort.
- Décoller les calques avec `translateZ` : `.pass-bg` (fond), `.pass-visual` (objet), `.pass-content` (texte), `.pass-badge` et `.pass-shine` (reflet, invisible au départ).

Le suivi du pointeur reste décoratif : la carte et son bouton doivent fonctionner sans.

## Notions

`perspective`, `transform-style: preserve-3d`, `rotateX`, `rotateY`, `translateZ`, évènements `pointermove` et `pointerleave`.

## Bonus

- Désactiver l’effet avec `prefers-reduced-motion`.
- Amortir le mouvement et comparer avec une réponse immédiate.
