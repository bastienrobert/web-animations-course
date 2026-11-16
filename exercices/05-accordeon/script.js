// Un clic sur une question bascule la classe .is-open et met à jour aria-expanded pour les lecteurs d’écran.
for (const item of document.querySelectorAll('.faq-item')) {
  const button = item.querySelector('.faq-trigger')

  button.addEventListener('click', () => {
    const isOpen = item.classList.toggle('is-open')
    button.setAttribute('aria-expanded', String(isOpen))
  })
}
