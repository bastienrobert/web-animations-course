# Exercice 05 · Accordéon animé

Ouvrir et refermer les réponses en douceur, même si on clique pendant l’animation.

## Point de départ

`script.js` fonctionne déjà : un clic ajoute ou retire `.is-open` sur `.faq-item` et met à jour `aria-expanded`.

## À faire

Dans `style.css` :

- remplacer la règle `display: none` du panneau fermé, qui empêche toute transition ;
- animer l’ouverture du panneau (`.faq-panel`) et l’apparition de son texte ;
- transformer le « + » en « − » (`.faq-icon::after`) en douceur.

Préférez des transitions aux `@keyframes` : elles repartent de l’état en cours si on clique pendant l’animation.

## Notions

Transition d’état, `visibility`, `aria-expanded`.

## Bonus

- Animer la hauteur réelle du contenu avec `grid-template-rows`, de `0fr` à `1fr`.
