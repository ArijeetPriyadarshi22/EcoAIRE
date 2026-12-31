import { Treatments, Biomass } from './StudyVisuals'
import { CapersMethods, ScaleResults, AreaResult, DensityResults } from './Capers'
import { FernMethods, FernStatistics, CausalPaths } from './Fernandes'
import { GuStatistics } from './GuStatistics'
import { PaperNavigation } from './Navigation'
import { ReadingChart } from '../components/ReadingChart'
import { PaperTitle } from './ResearchViews'
import { SourceLink } from '../components/SourceLink'
import { guide, research, studies } from '../model/evidence'

export function PaperReadings() {
  return (
    <section id="papers" aria-labelledby="papers-title">
      <h2 id="papers-title">{guide.navigation.papers}</h2>
      <PaperNavigation />
      {studies.map((study) => {
        const { paper } = study
        const reading = research.readings[paper.id]!
        const { chart, methods, results, discussion } = reading
        const source = (page: number, label: string) => (
          <SourceLink href={paper.pdf + '#page=' + page} plain>
            {label}
          </SourceLink>
        )
        const capers = paper.id === 'capers'
        const questions = research.capAnalysis.questions
        const fern = paper.id === 'fernandes'
        const analysis = paper.id === 'gu' ? research.guAnalysis : undefined
        // Result indices link each paragraph to its statistics in the paper’s original order.
        const renderPassage = (item: (typeof methods)[number], index: number) => (
          <p key={item.text}>
            {item.title && <strong>{item.title} </strong>}
            {item.text} {source(item.page, item.source)}
            {capers && item === methods[1] && (
              <>
                {' '}
                <SourceLink plain href={paper.pdf + '#page=4'} detail={research.capAnalysis.speciesNote}>
                  Six species
                </SourceLink>
              </>
            )}
            {analysis && methods.includes(item) && (
              <span className="formula">
                {analysis.formulas[index]} {source(4, 'Formula')}
              </span>
            )}
            {fern && results.includes(item) && <FernStatistics pdf={paper.pdf} result={index} />}
            {analysis && results.includes(item) && <GuStatistics result={index} pdf={paper.pdf} />}
          </p>
        )
        return (
          <article className="paper-reading" id={'paper-' + paper.id} key={paper.id}>
            <small>{paper.citation}</small>
            <div className="study-title">
              <PaperTitle paper={paper} />
              {paper.alternate && (
                <div>
                  <SourceLink href={paper.alternate.url}>{paper.alternate.label}</SourceLink>
                </div>
              )}
            </div>
            <h3>{reading.title}</h3>
            <p className="paper-intro">
              {reading.intro} {source(reading.page, 'Introduction')}
            </p>
            <p className="resistance-link">
              <strong>{reading.resistance}</strong>{' '}
              {source(reading.resistancePage, 'PDF p. ' + reading.resistancePage)}
            </p>
            <h4>{guide.paperGroups.methods}</h4>
            <div className="study-steps">{methods.map(renderPassage)}</div>
            {analysis && <Treatments pdf={paper.pdf} />}
            {capers && <CapersMethods />}
            {fern && <FernMethods pdf={paper.pdf} />}
            {analysis && (
              <p className="test-note">
                {analysis.tests} {source(4, 'River tests')} · {source(5, 'Tank tests')}
              </p>
            )}
            <h4>{guide.paperGroups.results}</h4>
            {capers && <h5>{questions[0]}</h5>}
            <div className="reading-layout">
              <div>{capers ? results.slice(0, 2).map(renderPassage) : results.map(renderPassage)}</div>
              <figure>
                <figcaption>
                  <strong>{chart.title}</strong>
                  <p>
                    {chart.text} {source(chart.page, chart.source)}
                  </p>
                </figcaption>
                <ReadingChart id={chart.id} />
                {fern && <Biomass pdf={paper.pdf} />}
              </figure>
            </div>
            {capers && (
              <>
                <h5>{questions[1]}</h5>
                <div className="reading-layout">
                  <ScaleResults />
                  <div>
                    {results.slice(2, 3).map(renderPassage)}
                    <AreaResult />
                  </div>
                </div>
                <h5>{questions[2]}</h5>
                <div className="study-steps">{results.slice(3).map(renderPassage)}</div>
                <DensityResults />
              </>
            )}
            <h4>{guide.paperGroups.discussion}</h4>
            <div className="paper-discussion">
              {discussion.slice(0, 1).map(renderPassage)}
              {fern && <CausalPaths pdf={paper.pdf} />}
              {discussion.slice(1).map(renderPassage)}
            </div>
            <div className="paper-conclusion">
              <small>{guide.paperGroups.takeaway}</small>
              <p>
                {reading.takeaway.text} {source(reading.takeaway.page, 'Discussion')}
              </p>
            </div>
          </article>
        )
      })}
    </section>
  )
}
