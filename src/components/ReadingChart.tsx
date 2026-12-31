import { explorer, guide, readingChart } from '../model/evidence'
import type { View } from '../model/evidence'

/** Scale each row against the largest value in this comparison. */
function ValueBars({ rows, suffix = '' }: { suffix?: string; rows: { label: string; value: number }[] }) {
  const max = Math.max(...rows.map((r) => r.value)) || 1
  return (
    <div className="bars">
      {rows.map(({ label, value }) => (
        <div key={label}>
          <span>{label}</span>
          <span className="track" aria-hidden="true">
            <i style={{ width: (100 * value) / max + '%' }} />
          </span>
          <b>
            {value}
            {suffix}
          </b>
        </div>
      ))}
    </div>
  )
}

/** Show how the within-lake correlations split across three outcomes. */
function LakeCounts({ values }: Extract<View, { kind: 'counts' }>) {
  const keys = ['significantNegative', 'nonSignificant', 'significantPositive'] as const
  return (
    <>
      <div className="stack" aria-hidden="true">
        {keys.map((k) => (
          <span key={k} className={k} style={{ width: (100 * values[k]) / values.lakes + '%' }} />
        ))}
      </div>
      {keys.map((k) => (
        <div key={k} className="reading">
          <span>
            <i className={'key ' + k} />
            {guide.metrics[k]}
          </span>
          <b>
            {values[k]} / {values.lakes}
          </b>
        </div>
      ))}
    </>
  )
}

// Patches are grouped by richness. Their order does not imply stream pairings.
function PatchCounts({ view }: { view: Extract<View, { kind: 'richness' }> }) {
  const groups = explorer.groups
  return (
    <>
      <small>{groups[0]}</small>
      <div className="patches">
        {view.dominated.map((n, i) => (
          <b key={i}>{n}</b>
        ))}
      </div>
      <div className="reading">
        {groups[1]}
        <b>{view.range.join('–')}</b>
      </div>
    </>
  )
}

/** A fixed summary of the paper, independent of the comparison selection. */
export function ReadingChart({ id }: { id: string }) {
  const view = readingChart(id)
  if (view.kind === 'counts') return <LakeCounts {...view} />
  if (view.kind === 'richness') return <PatchCounts view={view} />
  if (view.kind === 'growth') {
    const { nativeSpecies, meanRelativeGrowth } = view.values
    return (
      <ValueBars
        suffix="%"
        rows={nativeSpecies.map((n, i) => ({
          label: n === 0 ? 'Tilapia only' : n + ' native species',
          value: Math.round(100 * meanRelativeGrowth[i]!),
        }))}
      />
    )
  }
  throw Error('Unsupported reading chart ' + id)
}
