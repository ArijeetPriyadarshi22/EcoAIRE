import { chanceText } from './statistics'
import { SourceLink } from '../components/SourceLink'
import { findEvidence, research } from '../model/evidence'

const analysis = research.guAnalysis

// Trend and treatment tests use different null hypotheses.
function probability(p: string, hypothesis: string) {
  return analysis.probability.replace('{null}', hypothesis).replace('{chance}', chanceText(p))
}

export function GuStatistics({ result, pdf }: { result: number; pdf: string }) {
  const statistic = (label: string, detail: string, locator: string) => (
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
  return analysis.rows
    .filter((row) => row.result === result)
    .map(({ id, label, response, locator }) => {
      const { values, source } = findEvidence(id).finding
      if (!('f' in values)) throw Error('Missing regression for ' + id)
      const describe = (text: string) => text.replace('{response}', response)
      const fit = describe(analysis.fit).replace('{percent}', (values.rSquared * 100).toFixed(1))
      const anova = 'anova' in values && values.anova
      return (
        <span className="test-group" key={id}>
          {anova && (
            <span className="test-row">
              <b>ANOVA</b>
              {statistic(
                'F(' + anova.df.join(', ') + ') = ' + anova.f,
                analysis.anova,
                'Experiment 2 · one-way ANOVA',
              )}
              {statistic(
                'p ' + anova.p,
                probability(anova.p, analysis.groupNull),
                'Experiment 2 · one-way ANOVA',
              )}
            </span>
          )}
          <span className="test-row">
            <b>{label}</b>
            {statistic('F = ' + values.f, describe(analysis.test), locator)}
            {statistic('R² = ' + values.rSquared, fit, locator)}
            {statistic('p ' + values.p, probability(values.p, describe(analysis.trendNull)), locator)}
            {id === 'gu-f4' && (
              <SourceLink
                plain
                href={pdf + '#page=' + source.pdfPage}
                detail={source.locator + '. The upper plot shows catch share across the 16 surveys.'}
              >
                Fig. 4
              </SourceLink>
            )}
          </span>
        </span>
      )
    })
}
