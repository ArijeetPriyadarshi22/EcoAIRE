import dataset from '../../evidence-extraction/evidence.json'
import guideData from '../../evidence-extraction/guide.json'
import chartData from '../../evidence-extraction/explorer.json'
import researchData from '../../evidence-extraction/research.json'

export { dataset }

// Imported JSON has literal keys. The UI looks them up by paper or topic ID.
function byId<T>(records: Record<string, T>): Record<string, T> {
  return records
}

type ComparisonRow = {
  label: string
  chart?: boolean
  cells: Record<string, { title: string; text: string; pages: number[]; ids?: string[] }>
}

type StudyPages = {
  pageGuide: Record<number, { where: string; note: string; targets?: Record<string, string> }>
  alternatives?: { label: string; path: string }[]
  caveat?: string
}

export const guide = { ...guideData, paperLinks: byId(guideData.paperLinks) }
export const explorer = { ...chartData, studies: byId<StudyPages>(chartData.studies) }
export const research = {
  ...researchData,
  comparisonRows: byId<ComparisonRow[]>(researchData.comparisonRows),
  readings: byId(researchData.readings),
}

// Keep each finding attached to its original test and paper for source links.
export const studies = dataset.papers.map((paper) => ({ paper }))
const entries = studies.flatMap((study) =>
  study.paper.tests.flatMap((test) => test.evidence.map((finding) => ({ study, test, finding }))),
)
const findings = new Map(entries.map((entry) => [entry.finding.id, entry]))
if (findings.size !== entries.length) throw Error('Duplicate finding ID')

export function findEvidence(id: string) {
  const match = findings.get(id)
  if (!match) throw Error('Unknown finding: ' + id)
  return match
}

/** Only the three summary charts are shared by the readings and comparison. */
export function readingChart(id: string) {
  const { values } = findEvidence(id).finding
  if ('nativeSpecies' in values && values.nativeSpecies) {
    if (values.nativeSpecies.length !== values.meanRelativeGrowth.length)
      throw Error('Missing growth mean for ' + id)
    return { kind: 'growth' as const, values }
  }
  if ('lakes' in values && values.lakes) {
    const { significantNegative, nonSignificant, significantPositive } = values
    if (significantNegative + nonSignificant + significantPositive !== values.lakes)
      throw Error('Lake counts do not add up for ' + id)
    return { kind: 'counts' as const, values }
  }
  if (id === 'fern-f3a') return { kind: 'richness' as const, ...explorer.patches }
  throw Error('Unsupported reading chart ' + id)
}

export type View = ReturnType<typeof readingChart>
