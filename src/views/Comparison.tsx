import { useState } from 'react'
import { guide, research, findEvidence } from '../model/evidence'
import { PaperTitle } from './ResearchViews'
import { ReadingChart } from '../components/ReadingChart'
import { SourceLink } from '../components/SourceLink'

const topics = guide.comparisonFields
type Topic = (typeof topics)[number]

// Regression and paired-test statistics can appear on a different page from the figure.
function Statistic({ id }: { id: string }) {
  const { finding, study } = findEvidence(id)
  const values = finding.values
  const gu = research.guAnalysis.rows.find((row) => row.id === id)
  const fern = research.fernAnalysis.rows.find((row) => row.id === id)
  const page = gu ? research.guAnalysis.page : fern ? research.fernAnalysis.page : finding.source.pdfPage
  const label = gu?.label ?? fern?.label ?? ('n' in values ? 'n = ' + values.n : '')
  const test =
    'rSquared' in values
      ? 'R² = ' + values.rSquared
      : 't' in values
        ? 't(' + values.df + ') = ' + values.t
        : 'r' in values
          ? 'r = ' + values.r
          : ''
  if (!test || !('p' in values)) throw Error('Missing test for ' + id)
  return (
    <div className="comparison-stat">
      <SourceLink
        plain
        finding={id}
        locator={gu?.locator ?? fern?.locator}
        href={study.paper.pdf + '#page=' + page}
      >
        {label} · {test} · p {values.p}
      </SourceLink>
      {'anova' in values && values.anova && (
        <SourceLink plain finding={id} href={study.paper.pdf + '#page=' + page}>
          ANOVA · F({values.anova.df.join(', ')}) = {values.anova.f} · p {values.anova.p}
        </SourceLink>
      )}
    </div>
  )
}

export function ComparisonTable({ papers, topic }: { papers: string[]; topic: Topic }) {
  const columns = research.branches
    .map((branch) => ({
      paper: findEvidence(branch.id).study.paper,
    }))
    .filter(({ paper }) => papers.includes(paper.id))
  return (
    <table className="aligned" aria-label={topic.label}>
      <thead>
        <tr>
          <th scope="col">{topic.label}</th>
          {columns.map(({ paper }) => (
            <th key={paper.id} scope="col">
              <span>
                <PaperTitle paper={paper} />
              </span>
              <small>{paper.citation}</small>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {research.comparisonRows[topic.id]!.map(({ label, cells, chart }) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {columns.map(({ paper }) => {
              const cell = cells[paper.id]!
              return (
                <td key={paper.id}>
                  <small>
                    <a href={'#paper-' + paper.id} aria-label={paper.citation + ' · ' + paper.title}>
                      {paper.citation} · {guide.paperLinks[paper.id]}
                    </a>
                    <SourceLink
                      href={paper.url}
                      plain
                      label={'Open original publication by ' + paper.citation}
                    >
                      ↗
                    </SourceLink>
                  </small>
                  {cell.title && <strong className="cell-title">{cell.title}</strong>}
                  {cell.text}{' '}
                  {cell.pages.map((page) => (
                    <SourceLink
                      key={page}
                      plain
                      href={paper.pdf + '#page=' + page}
                      label={paper.citation + ', PDF page ' + page}
                    >
                      p. {page}
                    </SourceLink>
                  ))}
                  {cell.ids?.map((id) => <Statistic key={id} id={id} />)}
                  {chart && (
                    <div className="comparison-chart">
                      <ReadingChart id={research.readings[paper.id]!.chart.id} />
                    </div>
                  )}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function Comparison() {
  const [groupIndex, setGroupIndex] = useState(0)
  const [topic, setTopic] = useState(topics[0]!)
  const selected = guide.comparisonGroups[groupIndex]!
  return (
    <section id="comparison">
      <h2>{guide.navigation.comparison}</h2>
      <p className="comparison-intro">{guide.comparisonIntro}</p>
      <div className="compare-controls">
        <select
          aria-label="Studies to compare"
          value={groupIndex}
          onChange={(e) => setGroupIndex(Number(e.target.value))}
        >
          {guide.comparisonGroups.map(({ label }, i) => (
            <option value={i} key={label}>
              {label}
            </option>
          ))}
        </select>
        <div role="group" aria-label="Compare by">
          {topics.map((item) => (
            <button key={item.id} aria-pressed={topic === item} onClick={() => setTopic(item)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <ComparisonTable papers={selected.papers} topic={topic} />
      </div>
    </section>
  )
}
