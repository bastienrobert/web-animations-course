// Ouverture et fermeture natives du <dialog>.
// Échap ferme la modale, « Inviter » la ferme aussi (form method="dialog").
const dialog = document.querySelector('.modal')
const openButton = document.querySelector('.share-button')

openButton.addEventListener('click', () => {
  dialog.showModal()
})

for (const button of dialog.querySelectorAll('[data-close]')) {
  button.addEventListener('click', () => {
    // close() retire la modale tout de suite : pour animer la sortie, lancez l’animation puis appelez close() quand elle est terminée.
    dialog.close()
  })
}
