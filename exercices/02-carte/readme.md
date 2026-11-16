# Exercice 02 · Carte interactive

Rendre les cartes vivantes au survol et au focus, sans gêner la lecture.

## À faire

Dans `style.css`, section « Vos animations » :

- faire réagir chaque carte au survol (`.card:hover`) et au focus clavier (`.card:focus-visible`) ;
- animer l’image (`.card-image`) à l’intérieur de son cadre (`.card-media`), sans qu’elle déborde ;
- décaler le texte (`.card-body`) ou la flèche de « Voir l’objet » (`.card-arrow`) avec un léger délai.

## Notions

`transform` (`scale`, `translate`), `opacity`, `overflow`, `transform-origin`, `transition-delay`.

## Bonus

- Une version adaptée à `prefers-reduced-motion`.
