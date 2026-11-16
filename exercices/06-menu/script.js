const button = document.querySelector('.menu-button')
const menu = document.querySelector('#menu')
const links = menu.querySelectorAll('.menu-link')

function openMenu() {
  document.body.classList.add('is-menu-open')
  button.setAttribute('aria-expanded', 'true')
  // À compléter : placer le focus sur le premier lien
}

function closeMenu() {
  document.body.classList.remove('is-menu-open')
  button.setAttribute('aria-expanded', 'false')
  // À compléter : rendre le focus au bouton
}

button.addEventListener('click', () => {
  const isOpen = button.getAttribute('aria-expanded') === 'true'
  if (isOpen) closeMenu()
  else openMenu()
})

// À compléter : fermer le menu avec la touche Échap (évènement keydown)
