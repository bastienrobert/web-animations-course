# Exercice 07 · Modale animée

Ouvrir une modale qui garde le contexte et le focus.

## Point de départ

`script.js` ouvre la modale avec `showModal()` et la ferme avec `close()`. Échap la ferme aussi, et « Inviter » la ferme une fois le formulaire valide.

## À faire

- Animer l’entrée de la boîte (`.modal`) et du fond (`.modal::backdrop`).
- Animer la sortie : `close()` retire la modale tout de suite, il faut donc attendre la fin de l’animation avant de l’appeler, ou utiliser `@starting-style` avec `transition-behavior: allow-discrete`.

## Notions

`<dialog>`, `showModal()`, `close()`, `::backdrop`, `@starting-style`.

## Bonus

- Fermer la modale au clic sur le fond.
- Inverser une fermeture en cours.
