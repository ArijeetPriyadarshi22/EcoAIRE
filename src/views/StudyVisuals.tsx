import { SourceLink } from '../components/SourceLink'
import { findEvidence, research } from '../model/evidence'

export function Treatments({ pdf }: { pdf: string }) {
  const data = research.guAnalysis.treatments
  const { values } = findEvidence('gu-f6').finding
  if (!('nativeSpecies' in values) || !values.nativeSpecies) throw Error('Missing native fish counts')
  return (
    <figure className="treatment-strip">
      <figcaption>{data.title}</figcaption>
      <ol>
        {values.nativeSpecies.map((count, i) => (
          <li key={count}>
            <b>{count}</b>
            {data.labels[i]}
          </li>
        ))}
      </ol>
      <p>
        {data.note}{' '}
        <SourceLink plain href={pdf + '#page=' + data.page} detail={data.detail}>
          Tank treatments
        </SourceLink>
      </p>
    </figure>
  )
}

export function Biomass({ pdf }: { pdf: string }) {
  const data = research.fernAnalysis.mass
  const { values } = findEvidence('fern-total').finding
  if (!('dominatedMean' in values) || !values.dominatedMean) throw Error('Missing biomass means')
  const means = [values.dominatedMean, values.nonDominatedMean!]
  return (
    <div className="biomass">
      <strong>{data.title}</strong>
      <div>
        {data.native} <b>↓ {data.lower}</b>{' '}
        <SourceLink plain href={pdf + '#page=5'}>
          Fig. 3B
        </SourceLink>
      </div>
      <div>
        {data.total} <b>↑ {data.higher}</b>
      </div>
      <p>
        {data.caption}{' '}
        <SourceLink plain href={pdf + '#page=4'} detail={research.fernAnalysis.rows[2]!.locator}>
          Results
        </SourceLink>
      </p>
      <div className="bars">
        {means.map((value, i) => (
          <div key={data.groups[i]}>
            <span>{data.groups[i]}</span>
            <span className="track" aria-hidden="true">
              <i style={{ width: (100 * value) / Math.max(...means) + '%' }} />
            </span>
            <b>{value}</b>
          </div>
        ))}
      </div>
    </div>
  )
}
