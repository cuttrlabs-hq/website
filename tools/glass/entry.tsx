// Puts Liquid Glass UI (MIT, ./liquid-glass, files unchanged) on the site's own markup.
// The site stays plain HTML: each piece of glass is a small React island rendered into
// the element it decorates (a portal), so the site's own scripts keep working as before.
//   travel  GlassLens   on every tab bar (.seg) and scene switcher (.jump)
//   press   GlassLayer  (tinted) on the round controls over the scenes and demos (.mpause, .lp-roll, .lv-p, .vp)
//   frost   GlassLayer  (clear, frosted) on the "Singapore to the World" pill over the hero art
//   slide   RangeSlider on the usage calculator's sliders (pricing)
//   roll    GlassCounter on the calculator's results
//   merge   GlassActionButton on the "Ask away" question button (pricing, Cugents)
// Without WebGL2, or with reduced motion, the components keep the CSS look by themselves.
import { createPortal } from 'react-dom'
import { createRoot, type Root } from 'react-dom/client'
import type { ReactNode } from 'react'

import { GlassLens } from './liquid-glass/glass-lens'
import { GlassLayer, type GlassLayerProps } from './liquid-glass/glass-layer'
import { RangeSlider } from './liquid-glass/controls/RangeSlider'
import { GlassCounter } from './liquid-glass/glass-counter'
import { GlassActionButton } from './liquid-glass/glass-action-button'
import './glass.css'

const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)]

/** One island: a root on a detached node that portals `node` into `host`. */
function island(host: Element, node: () => ReactNode) {
  const root: Root = createRoot(document.createElement('div'))
  const render = () => root.render(createPortal(node(), host))
  render()
  return render
}

/* ---------- travel: the selection of a tab bar moves as a lens ---------- */
function lens(bar: HTMLElement) {
  const thumb = bar.querySelector<HTMLElement>('.seg-thumb')
  const opts = () => $$<HTMLElement>(':scope > button', bar).filter((b) => !b.classList.contains('seg-pause'))
  if (!thumb || opts().length < 2) return
  // A bar that scrolls sideways (narrow screens) keeps its plain thumb: the lens would be clipped.
  if (bar.scrollWidth > bar.clientWidth + 1) return
  const hl = document.createElement('span')
  hl.className = 'lg-hl'
  hl.setAttribute('aria-hidden', 'true')
  hl.setAttribute('data-glass-highlight', '')
  const selected = () => {
    const list = opts()
    const i = list.findIndex((b) => b.getAttribute('aria-selected') === 'true' || b.classList.contains('on'))
    return { list, i }
  }
  let value = -1
  const place = () => {
    const { list, i } = selected()
    if (i < 0) return false
    hl.style.background = getComputedStyle(thumb).backgroundColor
    if (hl.parentElement !== list[i]) list[i].prepend(hl)
    if (i === value) return false
    value = i
    return true
  }
  place()
  bar.classList.add('lg-on')
  const render = island(bar, () => <GlassLens value={value} />)
  new MutationObserver(() => {
    if (place()) render()
  }).observe(bar, { subtree: true, attributes: true, attributeFilter: ['aria-selected', 'class'] })
}

/* ---------- press: buttons and round controls become glass ---------- */
function layer(host: HTMLElement, props: GlassLayerProps) {
  if (host.hasAttribute('data-glass-host')) return
  host.setAttribute('data-glass-host', '')
  host.classList.add('lg-btn')
  island(host, () => <GlassLayer {...props} />)
}

/* ---------- slide: the calculator's sliders get the glass thumb; the native input stays the source of truth ---------- */
function slider(input: HTMLInputElement) {
  const label = input.closest('label')
  if (!label || label.classList.contains('lg-slid')) return
  const name = label.querySelector('span')?.firstChild?.textContent?.trim() || input.name
  const holder = document.createElement('div')
  holder.className = 'lg-slider'
  label.after(holder)
  label.classList.add('lg-slid')
  const color = getComputedStyle(document.documentElement).getPropertyValue('--learn').trim() || '#2457D6'
  let v = +input.value
  const root = createRoot(holder)
  const render = () =>
    root.render(
      <RangeSlider
        label={name}
        value={v}
        min={+input.min}
        max={+input.max}
        step={+input.step || 1}
        startIcon="none"
        endIcon="none"
        color={color}
        onChange={(n) => {
          v = n
          input.value = String(n)
          input.dispatchEvent(new Event('input', { bubbles: true }))
          render()
        }}
      />,
    )
  render()
}

/* ---------- roll: a number the page writes turns over on drums ---------- */
function counter(el: HTMLElement) {
  if (el.classList.contains('lg-count-src')) return
  const holder = document.createElement('strong')
  holder.className = 'lg-count'
  holder.setAttribute('aria-hidden', 'true')
  el.after(holder)
  el.classList.add('lg-count-src')
  const root = createRoot(holder)
  const num = () => +(el.textContent || '0').replace(/[^0-9.]/g, '') || 0
  const render = () => root.render(<GlassCounter value={num()} follow locales="en-US" />)
  render()
  let t = 0
  new MutationObserver(() => {
    clearTimeout(t)
    t = window.setTimeout(render, 180)
  }).observe(el, { childList: true, characterData: true, subtree: true })
}

/* ---------- merge: the question button presses into one body while the answer comes ---------- */
function ask(form: HTMLFormElement) {
  const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')
  const out = form.querySelector('output')
  if (!btn || btn.classList.contains('lg-act-src')) return
  const label = btn.textContent?.trim() || 'Ask away'
  const holder = document.createElement('span')
  holder.className = 'lg-act-holder'
  btn.after(holder)
  btn.classList.add('lg-act-src')
  const run = () =>
    new Promise<void>((done, fail) => {
      if (!form.checkValidity()) {
        form.reportValidity()
        fail(new Error('empty'))
        return
      }
      let t = 0
      const mo = new MutationObserver(() => {
        if (out?.textContent?.trim()) {
          mo.disconnect()
          clearTimeout(t)
          done()
        }
      })
      if (out) mo.observe(out, { childList: true, subtree: true, characterData: true })
      t = window.setTimeout(() => {
        mo.disconnect()
        done()
      }, 10000)
      form.requestSubmit(btn)
    })
  createRoot(holder).render(
    <GlassActionButton material="tinted" size="lg" className="lg-act" pendingLabel="Asking" successLabel="Asked" resetAfter={2600} onAction={run} onActionError={() => {}}>
      {label}
    </GlassActionButton>,
  )
}

/* Each piece starts only when it comes near the screen, one per idle moment: started all at once,
   they kept the page busy for a second or two after load, and a drag or tap then lagged. */
const queue: Array<() => void> = []
let pumping = false
const idle = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 400 }) : setTimeout(fn, 16))
function pump() {
  if (pumping) return
  pumping = true
  idle(function step() {
    const t = performance.now()
    while (queue.length && performance.now() - t < 8) queue.shift()!()
    if (queue.length) idle(step)
    else pumping = false
  })
}
const wait = new Map<Element, () => void>()
const near = new IntersectionObserver(
  (es) => {
    for (const e of es) {
      if (!e.isIntersecting) continue
      near.unobserve(e.target)
      const fn = wait.get(e.target)
      wait.delete(e.target)
      if (fn) queue.push(fn)
    }
    pump()
  },
  { rootMargin: '600px 0px' },
)
function later<T extends Element>(el: T, fn: (el: T) => void) {
  wait.set(el, () => fn(el))
  near.observe(el)
}

function start() {
  // Test hook only: a test may set window.__lgSkip = ['lens', 'tinted', 'clear', 'controls'] to measure each part.
  const skip: string[] = (window as unknown as { __lgSkip?: string[] }).__lgSkip ?? []
  if (!skip.includes('lens')) $$('.seg, .jump').forEach((bar) => later(bar, lens))
  // Glass only on what is touched over a picture (Fable's review, 22 Dec): ordinary buttons and labels keep their flat look.
  if (!skip.includes('tinted')) $$('.mpause, .seg-pause, .lp-roll, .lv-p, .vp').forEach((b) => later(b, (b) => layer(b, { material: 'tinted' })))
  // A quiet, even rim: no mirrored colour and no light chasing the cursor, so it reads as frosted glass.
  if (!skip.includes('clear'))
    $$('.stw').forEach((p) =>
      later(p, (p) => layer(p, { material: 'clear', blur: 8, tint: 0.72, swell: false, pull: false, optics: { tintColor: '#ffffff', rim: 0.45, reflection: 0.5, mirror: 0, cursorLight: false } })),
    )
  if (!skip.includes('controls')) {
    $$<HTMLInputElement>('#calc input[type=range]').forEach((i) => later(i, slider))
    $$('#o-hours, #o-cred').forEach((c) => later(c, counter))
    $$<HTMLFormElement>('form.askaway').forEach((f) => later(f, ask))
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
else start()
