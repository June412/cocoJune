import type { KeyboardEvent } from 'react'

type Props = {
  id: string; label: string; labels: string[]; index: number; onSelect: (index: number) => void
  colors?: string[]; numbered?: boolean
}

export default function Tabs({ id, label, labels, index, onSelect, colors, numbered }: Props) {
  function navigate(event: KeyboardEvent<HTMLButtonElement>, from: number) {
    const last = labels.length - 1
    const next = { ArrowRight: (from + 1) % labels.length, ArrowLeft: (from + last) % labels.length, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    onSelect(next)
    event.currentTarget.parentElement?.querySelector<HTMLButtonElement>('#' + id + '-tab-' + next)?.focus()
  }
  return <div role="tablist" className="oh-tabs" aria-label={label}>
    {labels.map((text, n) => <button key={n} type="button" role="tab" id={id + '-tab-' + n}
      aria-controls={id + '-panel'} aria-selected={n === index} tabIndex={n === index ? 0 : -1}
      onClick={() => onSelect(n)} onKeyDown={event => navigate(event, n)}>
      {colors && <i style={{ backgroundColor: colors[n] }} aria-hidden="true" />}
      {numbered && <small>{String(n + 1).padStart(2, '0')}</small>}{text}
    </button>)}
  </div>
}
