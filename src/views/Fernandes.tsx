import { SourceLink } from '../components/SourceLink'
import { explorer, findEvidence, research } from '../model/evidence'
import { chanceText } from './statistics'

const analysis = research.fernAnalysis
const config = explorer.studies.fernandes!

export function FernMethods({ pdf }: { pdf: string }) {
  const href = pdf + '#page=' + analysis.page
  return (
    <div className="test-note">
      <p>
        {analysis.method}{' '}
        <SourceLink plain href={href}>
          Methods
        </SourceLink>
      </p>
      <span className="formula">
        <SourceLink plain className="stat-info" href={href} detail={analysis.ratio}>
          {analysis.formula}
        </SourceLink>
      </span>
    </div>
  )
}

export function FernStatistics({ pdf, result }: { pdf: string; result: number }) {
  const statistic = (label: string, detail: string, locator = 'Results · Shannon diversity paragraph') => (
    <SourceLink
      plain
      className="stat-info"
      href={pdf + '#page=' + analysis.page}
      detail={detail}
      locator={locator}
    >
      {label}
    </SourceLink>
  )
  // Only one dominated patch had a Shannon score, so no paired test was possible.
  if (result === 1) {
    const { values } = findEvidence('fern-shannon').finding
    if (!('nonDominatedRange' in values) || !values.nonDominatedRange) throw Error('Missing Shannon range')
    return (
      <span className="test-row">
        {statistic('Dominated (1 patch)  ' + values.estimableValue, analysis.shannon)}
        {statistic('Non-dominated  ' + values.nonDominatedRange.join('–'), analysis.shannon)}
      </span>
    )
  }
  return analysis.rows
    .filter((row) => row.result === result)
    .map(({ id, label, direction, response, locator }) => {
      const { values } = findEvidence(id).finding
      if (!('t' in values) || values.t == null || !values.p) throw Error('Missing paired test for ' + id)
      return (
        <span className="test-row" key={id}>
          <b>{label}</b>
          {statistic(
            't(' + values.df + ') = ' + String(values.t).replace('-', '−'),
            analysis.test.replace('{direction}', direction),
            locator,
          )}
          {statistic(
            'p ' + values.p,
            analysis.probability.replace('{response}', response).replace('{chance}', chanceText(values.p)),
            locator,
          )}
        </span>
      )
    })
}

export function CausalPaths({ pdf }: { pdf: string }) {
  return (
    <figure className="causal-paths">
      <figcaption>{analysis.diagram}</figcaption>
      {config.alternatives?.map(({ label, path }) => {
        const [before, after] = path.split(' → ')
        return (
          <div key={label}>
            <strong>{label}</strong>
            <span>{before}</span>
            <b aria-label="could lead to">→</b>
            <span>{after}</span>
          </div>
        )
      })}
      <p>
        {config.caveat}{' '}
        <SourceLink plain href={pdf + '#page=5'} detail={analysis.locator}>
          Discussion
        </SourceLink>
      </p>
    </figure>
  )
}
