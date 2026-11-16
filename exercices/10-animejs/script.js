// Anime.js 4 : https://animejs.com/documentation
import { animate, createTimeline, stagger } from 'animejs'

// Éléments de la composition
const title = document.querySelector('.hero-title')
const description = document.querySelector('.hero-description')
const cta = document.querySelector('.hero-cta')
const visual = document.querySelector('.hero-visual')
const image = document.querySelector('.hero-image')
const rings = document.querySelectorAll('.ring')
const labels = document.querySelectorAll('.hero-label')

// Votre chorégraphie : un élément principal attire l’œil en premier, les autres suivent avec stagger() et se chevauchent.
function play() {}

play()

document.querySelector('.replay').addEventListener('click', play)
