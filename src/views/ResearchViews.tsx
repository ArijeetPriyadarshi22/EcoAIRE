import { dataset, guide, research, findEvidence } from '../model/evidence'
import { SourceLink } from '../components/SourceLink'

export function PaperTitle({ paper }: { paper: (typeof dataset.papers)[number] }) {
  return (
    <>
      <a href={'#paper-' + paper.id}>{paper.title}</a>{' '}
      <SourceLink
        className="publication-arrow"
        href={paper.url}
        plain
        label={'Open original publication by ' + paper.citation}
      >
        ↗
      </SourceLink>
    </>
  )
}

/** Compare the papers with links to the PDF pages behind each summary. */
export function StudyOverview() {
  const papers = research.branches
  const questions = research.overviewQuestions
  const rows = Object.keys(questions) as (keyof typeof questions)[]
  return (
    <section className="study-overview" aria-labelledby="studies-title">
      <h2 id="studies-title">{guide.overviewTitle}</h2>
      <p>{guide.purpose}</p>
      <p className="table-hint" id="table-hint">
        {guide.tableHint}
      </p>
      <div
        className="matrix"
        aria-describedby="table-hint"
        role="region"
        aria-label="Study comparison table"
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th scope="col">Research paper</th>
              {papers.map(({ id }) => {
                const { paper } = findEvidence(id).study
                return (
                  <th scope="col" key={id}>
                    <PaperTitle paper={paper} />
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((key) => (
              <tr key={key} className={guide.overviewBreaks.includes(key) ? 'group-start' : undefined}>
                <th scope="row">{questions[key]}</th>
                {papers.map((paper) => {
                  const { text, highlight, pages } = paper[key]
                  const { pdf, citation } = findEvidence(paper.id).study.paper
                  const start = text.indexOf(highlight)
                  return (
                    <td key={paper.id}>
                      {start < 0 ? (
                        text
                      ) : (
                        <>
                          {text.slice(0, start)}
                          <strong>{highlight}</strong>
                          {text.slice(start + highlight.length)}
                        </>
                      )}{' '}
                      <span className="page-links">
                        {pages.map((page) => {
                          const label = citation + ', PDF page ' + page
                          return (
                            <SourceLink
                              key={page}
                              href={pdf + '#page=' + page}
                              plain
                              label={label}
                              topic={key}
                            >
                              {page}
                            </SourceLink>
                          )
                        })}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

type Reference = { id: string; label: string; page?: number }

// An explicit page can point to the methods or discussion behind a plotted result.
function Citations({ refs }: { refs: Reference[] }) {
  return (
    <div className="synthesis-refs">
      {refs.map((ref) => {
        const { study, finding } = findEvidence(ref.id)
        const page = ref.page ?? finding.source.pdfPage
        return (
          <SourceLink
            key={ref.label}
            plain
            href={study.paper.pdf + '#page=' + page}
            finding={ref.page ? undefined : ref.id}
            label={study.paper.citation + ', ' + ref.label + ', PDF page ' + page}
          >
            {ref.label}
          </SourceLink>
        )
      })}
    </div>
  )
}

export function Synthesis() {
  const { intro, root, groups, heading, distinctions, closing, takeaway, conclusion } = research.synthesis
  return (
    <section id="synthesis">
      <h2>{guide.navigation.synthesis}</h2>
      <p className="synthesis-intro">{intro}</p>
      <figure className="study-paths">
        <figcaption>
          <small>{dataset.hypothesis.name}</small>
          {root}
        </figcaption>
        <div className="traits">
          {groups.map((group) => (
            <div key={group.name}>
              <h3>{group.name}</h3>
              <ul>
                {group.predictions.map((item) => (
                  <li key={item.title}>
                    <h4>{item.title}</h4>
                    <small>{findEvidence(item.refs[0]!.id).study.paper.citation}</small>
                    <strong>{item.measure}</strong>
                    <p>{item.text}</p>
                    <Citations refs={item.refs} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </figure>
      <div className="synthesis-close">
        <h3>{heading}</h3>
        {distinctions.map((item) => (
          <article key={item.title}>
            <h4>
              <small>{item.category}</small>
              {item.title}
            </h4>
            <figure>
              <figcaption>{item.caption}</figcaption>
              {item.rows.map((row, i) => (
                <div key={row.label}>
                  <div className="measure-values">
                    <span>{row.label}</span>
                    <b>{row.value}</b>
                  </div>
                  {item.cells && (
                    <div className="occupancy" aria-hidden="true">
                      {Array.from({ length: 10 }, (_, n) => (
                        <span key={n} className={n < item.cells![i]! ? 'type-a' : 'type-b'} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {item.example && <em>{item.legend}</em>}
            </figure>
            <div>
              <p>{item.text}</p>
              <p>{item.meaning}</p>
              <Citations refs={item.refs} />
            </div>
          </article>
        ))}
      </div>
      <div className="summary-result">
        <h3>{closing}</h3>
        <p>{takeaway}</p>
        <p>{conclusion}</p>
      </div>
      <a href="#overview">Back to overview ↑</a>
    </section>
  )
}
