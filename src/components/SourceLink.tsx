import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { dataset, explorer, findEvidence } from '../model/evidence'

type Props = {
  href: string
  children: ReactNode
  plain?: boolean
  className?: string
  label?: string
  topic?: string
  finding?: string
  locator?: string
  detail?: string
}

// Prefer a specific statistic or figure over a general page note.
function describeSource({ href, topic, finding, detail, locator, children }: Props) {
  const { papers, hypothesis } = dataset
  if (href === hypothesis.network)
    return {
      title: 'Hi Knowledge',
      where: hypothesis.name,
      note: 'Find the biotic resistance hypothesis in the invasion biology network to read its definition.',
    }
  const [base, number] = href.split('#page=')
  const paper = papers.find((p) => p.pdf === base || p.url === base || p.alternate?.url === base)!
  if (!number)
    return {
      title: paper.citation,
      where: paper.title,
      note:
        paper.alternate?.url === href
          ? 'FAO AGRIS provides the abstract and citation.'
          : 'Open the original publication in a new tab.',
    }
  const page = explorer.studies[paper.id]!.pageGuide[Number(number)]
  const caption = typeof children === 'string' ? children : undefined
  const result = finding ? findEvidence(finding).finding : undefined
  return {
    title: paper.citation + ' · PDF p. ' + number,
    where:
      locator ??
      result?.source.locator ??
      (detail && caption) ??
      page?.targets?.[topic ?? ''] ??
      page?.where ??
      caption,
    note: detail ?? result?.reported ?? page?.note,
  }
}

/** Pointer and keyboard links remain direct. Touch opens the guide before leaving the app. */
export function SourceLink(props: Props) {
  const { href, children, plain, label, className } = props
  const [mode, show] = useState<'hover' | 'touch' | null>(null)
  const link = useRef<HTMLAnchorElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const touch = useRef(false)
  const id = useId()
  const guide = mode && describeSource(props)

  useLayoutEffect(() => {
    if (!mode) return
    const box = card.current!
    const anchor = link.current!
    const rect = anchor.getBoundingClientRect()
    const margin = 10
    const left = Math.min(
      innerWidth - box.offsetWidth - margin,
      Math.max(margin, rect.left + (rect.width - box.offsetWidth) / 2),
    )
    // Keep the preview on screen even when the link is near the viewport edge.
    const above = rect.top - box.offsetHeight - 6
    box.style.left = left + 'px'
    box.style.top =
      (above >= margin ? above : Math.min(innerHeight - box.offsetHeight - margin, rect.bottom + 6)) + 'px'
    const close = () => show(null)
    function closeOutsidePreview(event: Event) {
      if (!box.contains(event.target as Node) && !anchor.contains(event.target as Node)) close()
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('pointerdown', closeOutsidePreview)
    window.addEventListener('scroll', closeOutsidePreview, true)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('pointerdown', closeOutsidePreview)
      window.removeEventListener('scroll', closeOutsidePreview, true)
      window.removeEventListener('resize', close)
    }
  }, [mode, href])

  return (
    <>
      <a
        ref={link}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={label}
        aria-describedby={mode ? id : undefined}
        onPointerEnter={(event) => {
          touch.current = event.pointerType === 'touch'
          if (!touch.current) show('hover')
        }}
        onPointerDown={(event) => {
          touch.current = event.pointerType === 'touch'
        }}
        onPointerLeave={() => {
          if (!touch.current) show(null)
        }}
        onFocus={() => {
          if (!touch.current) show('hover')
        }}
        onBlur={(event) => {
          if (!card.current?.contains(event.relatedTarget)) show(null)
        }}
        onClick={(event) => {
          if (touch.current && event.detail !== 0 && mode !== 'touch') {
            event.preventDefault()
            show('touch')
          } else show(null)
        }}
      >
        {children}
        {!plain && ' ↗'}
      </a>
      {guide &&
        createPortal(
          <div
            ref={card}
            id={id}
            className={'source-guide ' + mode}
            role={mode === 'touch' ? 'dialog' : 'tooltip'}
            aria-label={guide.title}
          >
            <small>{guide.title}</small>
            <b>{guide.where}</b>
            <p>{guide.note}</p>
            {mode === 'touch' && (
              <div>
                <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => show(null)}>
                  Open source ↗
                </a>
                <button onClick={() => show(null)}>Close</button>
              </div>
            )}
          </div>,
          document.body,
        )}
    </>
  )
}
