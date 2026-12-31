import { useLayoutEffect, useRef, useState } from 'react'
import { guide, studies } from '../model/evidence'

const sections = Object.entries(guide.navigation)
const papers = studies.map(({ paper }) => ({
  id: 'paper-' + paper.id,
  citation: paper.citation,
  label: guide.paperLinks[paper.id]!,
}))

/** Track actual header heights as labels wrap, fonts load or the viewport changes. */
function useCurrentLink(kind: 'sections' | 'papers') {
  const bar = useRef<HTMLElement>(null)
  const [active, setActive] = useState('')
  useLayoutEffect(() => {
    const element = bar.current!
    const root = document.documentElement
    const header = document.querySelector<HTMLElement>('.site-header')!
    const ids = kind === 'sections' ? sections.map(([id]) => id) : papers.map((p) => p.id)
    const targets = ids.map((id) => document.getElementById(id)!)
    const variable = kind === 'sections' ? '--header-height' : '--paper-nav-height'
    let frame = 0

    function update() {
      frame = 0
      const top = header.offsetHeight + (kind === 'papers' ? element.offsetHeight : 0) + 10
      let current = targets[0]!
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= top) current = target
      }
      // A short final section may never reach the top edge.
      if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) current = targets[targets.length - 1]!
      setActive(current.id)
    }
    // Coalesce scroll and resize events into one layout read per frame.
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function measure() {
      root.style.setProperty(variable, element.offsetHeight + 'px')
      schedule()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    observer.observe(document.getElementById('root')!)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    measure()
    update()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      root.style.removeProperty(variable)
    }
  }, [kind])
  return { bar, active }
}

export function Navigation() {
  const { bar, active } = useCurrentLink('sections')
  return (
    <header className="site-header" ref={bar}>
      <b>≋ {guide.discipline}</b>
      <nav aria-label="Sections">
        {sections.map(([id, name]) => (
          <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>
            {name}
          </a>
        ))}
      </nav>
    </header>
  )
}

export function PaperNavigation() {
  const { bar, active } = useCurrentLink('papers')
  return (
    <nav ref={bar} className="paper-nav" aria-label="Freshwater papers">
      {papers.map(({ id, citation, label }) => (
        <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>
          <span>{citation}</span>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
