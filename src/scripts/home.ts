// Behaviour for the home page. Every part of the page is readable without this
// script; it only adds the motion, the Dhaka clock, the active nav link, the
// copy-email button and the back-to-top button.

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel)) as T[]

// Dhaka clock, in the header, the facts strip and the footer.
const timeEls = $$('[data-time]')
const tick = () => {
  let t = 'UTC+6'
  try {
    t = new Date()
      .toLocaleTimeString('en-US', { timeZone: 'Asia/Dhaka', hour: 'numeric', minute: '2-digit' })
      .toLowerCase()
  } catch {}
  timeEls.forEach((el) => {
    if (el.textContent !== t) el.textContent = t
  })
}
tick()
setInterval(tick, 30000)

// The opening title sequence plays as soon as the page is shown.
setTimeout(() => document.querySelector('.me')?.classList.add('play', 'in', 'vis'), 60)

// Numbers count up when their part comes into view.
const count = (el: HTMLElement) => {
  const to = parseFloat(el.dataset.count || '0')
  const dec = Number(el.dataset.dec || 0)
  if (!(to > 0)) return
  const t0 = performance.now()
  const D = 1800
  const f = (now: number) => {
    const p = Math.min(1, (now - t0) / D)
    el.textContent = (to * (1 - Math.pow(1 - p, 4))).toFixed(dec)
    if (p < 1) requestAnimationFrame(f)
  }
  el.textContent = (0).toFixed(dec)
  requestAnimationFrame(f)
}

const showAll = () => $$('[data-in]').forEach((el) => el.classList.add('in', 'on', 'vis'))

// Each part builds the first time it is seen, and its looping parts only run
// while it is on screen.
const watch = () => {
  const els = $$('[data-in]')
  if (typeof IntersectionObserver === 'undefined') return showAll()
  const counted = new WeakSet<Element>()
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const el = e.target as HTMLElement
        if (e.isIntersecting) {
          el.classList.add('vis')
          if (!el.classList.contains('in')) {
            el.classList.add('in', 'on')
            const row = el.parentElement
            if (row && (row.classList.contains('quotes') || row.classList.contains('offers'))) {
              Array.from(row.children).forEach((c) => c.classList.add('in', 'on'))
            }
            $$('[data-count]', el).forEach((c) => {
              if (!counted.has(c)) {
                counted.add(c)
                count(c)
              }
            })
          }
        } else if (el.classList.contains('vis')) {
          el.classList.remove('vis')
        }
      })
    },
    { threshold: 0.12 },
  )
  els.forEach((el) => io.observe(el))

  // Story drawings replay on a loop while on screen. Case study drawings stay
  // drawn (their lines keep flowing), so a card is never caught half empty.
  type Loop = HTMLElement & { __shown?: number }
  const loops = els.filter(
    (el) => !el.closest('.case') && el.querySelector('svg.bp, .needle, .plane'),
  ) as Loop[]
  let turn = 0
  setInterval(() => {
    if (document.hidden) return
    const now = Date.now()
    const live = loops.filter(
      (el) =>
        el.classList.contains('vis') &&
        el.classList.contains('on') &&
        now - (el.__shown || (el.__shown = now)) > 9000,
    )
    if (!live.length) return
    const el = live[turn++ % live.length]
    el.__shown = now + 450
    el.classList.add('rpl')
    setTimeout(() => {
      el.classList.remove('on', 'rpl')
      void el.offsetWidth
      el.classList.add('on')
    }, 450)
  }, 2600)
}

// The nav link of the section you are reading is highlighted.
const spy = () => {
  if (typeof IntersectionObserver === 'undefined') return
  const links = $$<HTMLAnchorElement>('[data-nav]')
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        const id = (e.target as HTMLElement).dataset.spy
        links.forEach((a) => a.classList.toggle('on', a.dataset.nav === id))
      })
    },
    { rootMargin: '-40% 0px -55% 0px' },
  )
  $$('[data-spy]').forEach((el) => io.observe(el))
}

// Back to top shows once you have scrolled down.
const totop = document.querySelector<HTMLAnchorElement>('[data-totop]')
const onScroll = () => {
  const doc = document.scrollingElement || document.documentElement
  const fits = doc.scrollHeight <= window.innerHeight + 120
  totop?.classList.toggle('show', fits || window.scrollY > 700)
}
window.addEventListener('scroll', onScroll, { passive: true })
onScroll()
totop?.addEventListener('click', (e) => {
  e.preventDefault()
  window.scrollTo({ top: 0, behavior: 'smooth' })
  history.replaceState(null, '', location.pathname + location.search)
})

// Copy email.
$$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  let timer = 0
  const set = (label: string) => {
    btn.textContent = label
    clearTimeout(timer)
    timer = window.setTimeout(() => (btn.textContent = 'Copy email'), 2200)
  }
  btn.addEventListener('click', () => {
    try {
      navigator.clipboard
        .writeText(btn.dataset.copy || '')
        .then(() => set('Copied'), () => set('Select the address to copy it'))
    } catch {
      set('Select the address to copy it')
    }
  })
})

// Start once the fonts have loaded, so nothing jumps while it builds.
let begun = false
const begin = () => {
  if (begun) return
  begun = true
  try {
    watch()
  } catch {
    showAll()
  }
  spy()
}
document.fonts?.ready.then(() => setTimeout(begin, 40))
setTimeout(begin, 900)

export {}
