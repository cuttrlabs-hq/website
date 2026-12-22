// Puts Liquid Glass UI (MIT, ./liquid-glass, files unchanged) on the site's own markup.
// The site stays plain HTML: each piece of glass is a small React island rendered into
// the element it decorates (a portal), so the site's own scripts keep working as before.
//   travel  GlassLens   on every tab bar (.seg) and scene switcher (.jump)
//   press   GlassLayer  (tinted) on buttons (.btn), pause buttons (.mpause), round controls
//   flow    GlassBadge  on the stage tags (.tag)
// Without WebGL2, or with reduced motion, the components keep the CSS look by themselves.
import { createPortal } from 'react-dom'
import { createRoot, type Root } from 'react-dom/client'
import type { ReactNode } from 'react'

import { GlassLens } from './liquid-glass/glass-lens'
import { GlassLayer, type GlassLayerProps } from './liquid-glass/glass-layer'
import { GlassBadge } from './liquid-glass/glass-badge'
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

/* ---------- flow: a short tag whose word runs through the lens ---------- */
function badge(tag: HTMLElement) {
  const word = tag.textContent?.trim() ?? ''
  if (!word || word.length > 14 || tag.dataset.lgBadge) return
  tag.dataset.lgBadge = ''
  const st = getComputedStyle(tag)
  const holder = document.createElement('span')
  holder.className = 'lg-badge'
  tag.after(holder)
  tag.classList.add('lg-badge-src')
  const root = createRoot(holder)
  root.render(<GlassBadge speed={0.35} tint={0.86} dotColor={st.color} className="lg-badge-pill">{word}</GlassBadge>)
  // The badge takes the tag's own colours.
  holder.style.setProperty('--lg-bg', st.backgroundColor)
  holder.style.setProperty('--lg-fg', st.color)
}

function start() {
  // Test hook only: a test may set window.__lgSkip = ['lens', 'tinted', 'clear', 'badge'] to measure each part.
  const skip: string[] = (window as unknown as { __lgSkip?: string[] }).__lgSkip ?? []
  if (!skip.includes('lens')) $$('.seg, .jump').forEach(lens)
  $$('.btn').forEach((b) => {
    const ghost = b.classList.contains('btn-ghost') || b.classList.contains('btn-outline-light')
    // Outline buttons take white tinted glass (lg-ghost gives them the colour to tint with): clear
    // glass would picture the page again on every scroll, for a button that sits on plain white.
    if (ghost) b.classList.add('lg-ghost')
    if (!skip.includes('tinted')) layer(b, { material: 'tinted' })
  })
  // Round controls keep their own white: clear glass over the dark scenes turned them dark and hid their labels.
  if (!skip.includes('tinted')) $$('.mpause, .seg-pause, .lp-roll').forEach((b) => layer(b, { material: 'tinted' }))
  if (!skip.includes('badge')) $$('.stage .tag').forEach(badge)
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
else start()
