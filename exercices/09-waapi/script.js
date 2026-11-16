const notification = document.querySelector('.notification')
const showButton = document.querySelector('[data-action="show"]')
const hideButton = document.querySelector('[data-action="hide"]')
const pauseButton = document.querySelector('[data-action="pause"]')
const resumeButton = document.querySelector('[data-action="resume"]')
const reverseButton = document.querySelector('[data-action="reverse"]')
const progressInput = document.querySelector('.scrub-input')

// L’objet Animation renvoyé par notification.animate(...)
let animation = null

// Crée l’animation avec notification.animate(), une seule fois, puis la joue
function show() {}

// Rejoue l’animation dans l’autre sens pour cacher la notification
function hide() {}

function pause() {}

function resume() {}

function reverse() {}

// Bonus : progressInput.value va de 0 à 1, à convertir en currentTime
function scrub() {}

showButton.addEventListener('click', show)
hideButton.addEventListener('click', hide)
pauseButton.addEventListener('click', pause)
resumeButton.addEventListener('click', resume)
reverseButton.addEventListener('click', reverse)
progressInput.addEventListener('input', scrub)

// Affiche en continu l’état de `animation` sous les boutons
const stateOutput = document.querySelector('.readout-state')
const timeOutput = document.querySelector('.readout-time')

function renderReadout() {
  stateOutput.textContent = animation ? animation.playState : '—'
  timeOutput.textContent = animation
    ? `${Math.round(animation.currentTime ?? 0)} ms`
    : '—'
  requestAnimationFrame(renderReadout)
}

renderReadout()
