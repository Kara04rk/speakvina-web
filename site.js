const nav = document.querySelector('#nav')
const toggle = document.querySelector('.toggle')
function menu(open) {
  nav.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', String(open))
}
toggle.onclick = () => menu(!nav.classList.contains('open'))
document.addEventListener('click', e => { if (!toggle.contains(e.target)) menu(false) })
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    menu(false)
    toggle.focus()
  }
})

const demo = document.querySelector('#demo')
if (demo) {
  const video = demo.querySelector('video')
  document.querySelector('#watch').onclick = () => {
    demo.showModal()
    video.play().catch(() => { /* Native playback controls remain available. */ })
  }
  demo.querySelector('.close').onclick = () => demo.close()
  demo.onclick = e => { if (e.target === demo) demo.close() }
  demo.onclose = () => {
    video.pause()
    video.currentTime = 0
  }
  window.addEventListener('pagehide', () => { if (demo.open) demo.close() })
}
