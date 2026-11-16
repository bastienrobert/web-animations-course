# Exercice 03 · Apparition de texte

Faire apparaître le titre ligne par ligne au chargement, de façon lisible et rythmée.

## À faire

Dans `style.css`, section « Vos animations » :

- créer des `@keyframes` qui font glisser chaque ligne du titre (`.line-inner`) dans son cadre (`.line`), qui sert de masque avec `overflow: hidden` ;
- décaler les lignes avec `animation-delay`, puis faire apparaître le texte, le bouton et l’image ;
- recharger l’aperçu pour rejouer l’animation.

Le texte doit rester lisible si les animations sont désactivées.

## Notions

`@keyframes`, `animation-delay`, `animation-fill-mode`, `overflow: hidden`, `transform`, `opacity`.

## Bonus

- Découper le titre par mots plutôt que par lignes.
