import { SourceLink } from '../components/SourceLink'
import { findEvidence, research } from '../model/evidence'

const data = research.capAnalysis
const pdf = findEvidence(data.groups[0]!.id).study.paper.pdf

function statisticLink(page: number, label: string, detail: string, locator?: string) {
  return (
    <SourceLink plain className="stat-info" href={pdf + '#page=' + page} detail={detail} locator={locator}>
      {label}
    </SourceLink>
  )
}

export function CapersMethods() {
  return (
    <div className="cap-methods">
      <ol className="cap-flow">
        {data.scales.map(([name, text]) => (
          <li key={name}>
            <strong>{name}</strong>
            {text}
          </li>
        ))}
      </ol>
      <div className="sample-strip">
        {data.samples.map(([count, label]) => (
          <span key={count}>
            <b>{count}</b>
            {label}
          </span>
        ))}
        <SourceLink
          plain
          href={pdf + '#page=3'}
          detail="The first Results paragraph distinguishes plot detections from three further lakes found during wider surveys."
        >
          Lake counts
        </SourceLink>
      </div>
      <div className="cap-measures">
        <div>
          <strong>{statisticLink(3, data.formula, data.formulaHint)} · Species turnover</strong>
          <p>{data.formulaText}</p>
        </div>
        <div>
          <strong>{data.presence}</strong>
          <p>{data.density}</p>
          <ol className="rank-scale">
            {data.ranks.map((rank, i) => (
              <li key={rank}>
                <b>{i + 1}</b>
                {rank}
              </li>
            ))}
          </ol>
          <SourceLink plain href={pdf + '#page=2'}>
            Density ranks
          </SourceLink>
        </div>
      </div>
      <p>
        {data.areaMethod}{' '}
        <SourceLink plain href={pdf + '#page=3'}>
          Analysis
        </SourceLink>
      </p>
    </div>
  )
}

// Use the Figure 2 caption for panels B and E and show the conflicting text below.
export function ScaleResults() {
  return (
    <figure className="cap-scales">
      <figcaption>
        <strong>Native and invasive plants across scales</strong>
      </figcaption>
      {data.correlations.map((row) => {
        const values = row.id ? findEvidence(row.id).finding.values : row
        if (!('r' in values) || values.r == null || !values.p)
          throw Error('Missing correlation for ' + row.label)
        const page = row.page ?? 5
        const interpretation = page === 3 ? data.clear : data.unclear
        const locator = page === 3 ? 'Results · final paragraph' : 'Figure 2' + row.label[0]
        return (
          <div className="cap-line" key={row.label}>
            <span>{row.label}</span>
            {statisticLink(
              page,
              'r = ' + values.r.toFixed(2).replace('-', '−'),
              data.rHint + ' ' + interpretation,
              locator,
            )}
            {statisticLink(page, 'p ' + values.p, data.pHint + ' ' + interpretation, locator)}
          </div>
        )
      })}
      <p className="note">
        {data.discrepancy}{' '}
        <SourceLink plain href={pdf + '#page=4'}>
          Results text
        </SourceLink>
      </p>
    </figure>
  )
}

export function AreaResult() {
  return (
    <p>
      <strong>Lake area</strong>
      {data.areaResult} {statisticLink(5, data.areaTest, data.areaHint)}{' '}
      <SourceLink plain href={pdf + '#page=8'}>
        Fig. 4
      </SourceLink>
    </p>
  )
}

// Each coefficient is a change in log odds per density rank. Zero sits at 50% of the track.
export function DensityResults() {
  return (
    <figure className="cap-density">
      <figcaption>
        <strong>{data.densityTitle}</strong>
      </figcaption>
      <div className="cap-measures">
        {data.groups.map(({ id, label }) => {
          const { values } = findEvidence(id).finding
          if (!('slopes' in values) || !values.slopes) throw Error('Missing density results for ' + id)
          return (
            <div key={id}>
              <strong>{label}</strong>
              {Object.entries(values.slopes).map(([species, { estimate, p }]) => (
                <div className="cap-line" key={species}>
                  <span>
                    <i>{species}</i>
                    <span className="slope-range" aria-hidden="true">
                      <span
                        style={{
                          left: 50 + Math.min(0, estimate) * 100 + '%',
                          width: Math.abs(estimate) * 100 + '%',
                        }}
                      />
                    </span>
                  </span>
                  {statisticLink(
                    6,
                    'Slope ' + estimate.toFixed(4).replace('-', '−'),
                    data.densityHint + ' ' + label + '.',
                    'Table 1B · ' + species,
                  )}
                  {statisticLink(6, 'p ' + p, data.densityHint + ' ' + label + '.', 'Table 1B · ' + species)}
                </div>
              ))}
            </div>
          )
        })}
      </div>
      <p className="note">
        {data.densityNote}{' '}
        <SourceLink plain href={pdf + '#page=6'}>
          Table 1B
        </SourceLink>
      </p>
    </figure>
  )
}
