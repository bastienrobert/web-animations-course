const app = document.querySelector('.app')
const collapseButton = document.querySelector('.collapse-button')
const sortButton = document.querySelector('.sort-button')
const sortMenu = document.querySelector('.sort-menu')
const sortCurrent = document.querySelector('.sort-current')
const tbody = document.querySelector('.task-table tbody')
const newTaskButton = document.querySelector('.new-task')
const toast = document.querySelector('.toast')

// ⚑ Animation : barre latérale réduite ou dépliée (transition dans style.css)
collapseButton.addEventListener('click', () => {
  const collapsed = app.classList.toggle('is-collapsed')
  collapseButton.setAttribute(
    'aria-label',
    collapsed ? 'Déplier le menu' : 'Réduire le menu',
  )
})

// ⚑ Animation : compteurs qui défilent de 0 jusqu’à leur valeur
for (const element of document.querySelectorAll('.kpi-value')) {
  const target = Number(element.dataset.value)
  const start = performance.now()

  function tick(now) {
    const progress = Math.min((now - start) / 2000, 1)
    element.textContent = Math.round(target * progress)
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

// ⚑ Animation : menu de tri
let isAnimating = false

function toggleSortMenu() {
  if (isAnimating) return
  isAnimating = true

  const opening = sortButton.getAttribute('aria-expanded') === 'false'
  sortButton.setAttribute('aria-expanded', String(opening))
  sortMenu.classList.remove('is-opening', 'is-closing')
  sortMenu.classList.add(opening ? 'is-opening' : 'is-closing')

  sortMenu.addEventListener(
    'animationend',
    () => {
      isAnimating = false
      if (!opening) sortMenu.classList.remove('is-closing')
    },
    { once: true },
  )
}

sortButton.addEventListener('click', toggleSortMenu)

for (const option of sortMenu.querySelectorAll('button')) {
  option.addEventListener('click', () => {
    const key = option.dataset.sort
    const rows = [...tbody.rows].sort((a, b) =>
      a.dataset[key].localeCompare(b.dataset[key]),
    )
    tbody.append(...rows)
    sortCurrent.textContent = option.textContent
    toggleSortMenu()
  })
}

// ⚑ Animation : notification « Nouvelle tâche »
let toastTimer

newTaskButton.addEventListener('click', () => {
  toast.classList.add('is-visible')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3000)
})
