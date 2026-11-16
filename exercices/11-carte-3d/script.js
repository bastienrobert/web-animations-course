const scene = document.querySelector('.scene')
const card = document.querySelector('.pass')
const readout = document.querySelector('.pointer-readout')

// Position du pointeur dans la scène : de -0.5 (gauche, haut) à 0.5 (droite, bas)
function onPointerMove(event) {
  const rect = scene.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5

  readout.textContent = `x ${x.toFixed(2)} · y ${y.toFixed(2)}`
  // À vous : incliner la carte avec x et y (card.style.transform ou des variables CSS)
}

function onPointerLeave() {
  readout.textContent = 'x 0.00 · y 0.00'
  // À vous : remettre la carte à plat
}

scene.addEventListener('pointermove', onPointerMove)
scene.addEventListener('pointerleave', onPointerLeave)
