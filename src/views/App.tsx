import { Navigation } from './Navigation'
import { PaperReadings } from './PaperReadings'
import { StudyOverview, Synthesis } from './ResearchViews'
import { Comparison } from './Comparison'
import { SourceLink } from '../components/SourceLink'
import { dataset, guide } from '../model/evidence'

/** Separate the published definition from the freshwater interpretation and study selection. */
function HypothesisOverview() {
  const { network } = dataset.hypothesis
  return (
    <>
      <Navigation />
      <section id="overview" className="hero introduction">
        <small>{guide.navigation.overview}</small>
        <h1>{guide.title}</h1>
        <blockquote cite={network}>
          “{guide.definition}” <SourceLink href={network}>Hi Knowledge</SourceLink>
        </blockquote>
        <p>{guide.interpretation}</p>
      </section>
    </>
  )
}

export function App() {
  return (
    <>
      <HypothesisOverview />
      <StudyOverview />
      <PaperReadings />
      <Comparison />
      <Synthesis />
    </>
  )
}
