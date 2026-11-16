# Exercice 09 · Web Animations API

Piloter l’apparition de la notification depuis JavaScript.

## À faire

Dans `script.js` :

- dans `show()`, créer l’animation avec `notification.animate()` et la garder dans la variable `animation`, une seule fois ;
- compléter `hide()`, `pause()`, `resume()` et `reverse()` en réutilisant cet objet ;
- vérifier l’état affiché sous les boutons (`playState`, `currentTime`).

## Notions

`animate()`, `play()`, `pause()`, `reverse()`, `cancel()`, `finished`, option `fill`.

## Bonus

- Lier la progression au curseur dans `scrub()`, via `currentTime`.
- Inverser une animation en cours sans saut.
