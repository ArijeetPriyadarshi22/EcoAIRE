import { defineConfig } from 'vite'
import { guide, explorer, findEvidence, research, studies, readingChart } from './src/model/evidence'

/** Catch broken links between the static files before publishing a build. */
function checkEvidenceLinks() {
  for (const { paper } of studies) {
    for (const test of paper.tests) {
      for (const finding of test.evidence) {
        if (!finding.source.locator || !finding.source.pdfPage)
          throw Error('Missing source for ' + finding.id)
      }
    }
  }

  // Every comparison cell and study passage must resolve to a page preview.
  for (const { id, ...cells } of research.branches) {
    const { paper } = findEvidence(id).study
    const config = explorer.studies[paper.id]!
    const reading = research.readings[paper.id]!
    if (findEvidence(reading.chart.id).study.paper.id !== paper.id) throw Error('Wrong chart for ' + paper.id)
    readingChart(reading.chart.id)
    const comparisonPages = guide.comparisonFields.flatMap((topic) =>
      research.comparisonRows[topic.id]!.flatMap((row) => {
        const cell = row.cells[paper.id]
        if (
          !cell?.text ||
          !cell.pages.length ||
          cell.ids?.some((key) => findEvidence(key).study.paper.id !== paper.id)
        )
          throw Error('Check ' + paper.id + ' in ' + row.label)
        return cell.pages
      }),
    )
    const pages = [
      ...comparisonPages,
      ...Object.values(cells).flatMap((cell) => cell.pages),
      reading.page,
      reading.chart.page,
      reading.takeaway.page,
      reading.resistancePage,
      ...[...reading.methods, ...reading.results, ...reading.discussion].map((step) => step.page),
      ...paper.tests.flatMap((test) => test.evidence.map((item) => item.source.pdfPage)),
    ]
    for (const page of pages) {
      const guide = config.pageGuide[page]
      if (!guide?.where || !guide.note) throw Error('Missing source preview for ' + paper.id + ' p. ' + page)
    }
  }
  const { groups, distinctions } = research.synthesis
  const predictions = groups.flatMap((group) => group.predictions)
  const represented = new Set(predictions.map((item) => findEvidence(item.refs[0]!.id).study.paper.id))
  for (const item of [...predictions, ...distinctions]) {
    for (const ref of item.refs) {
      const { study, finding } = findEvidence(ref.id)
      const page = ('page' in ref ? ref.page : undefined) ?? finding.source.pdfPage
      if (!explorer.studies[study.paper.id]!.pageGuide[page]) throw Error('Missing source for ' + item.title)
    }
  }
  if (represented.size !== studies.length) throw Error('Missing synthesis study')
  if (!guide.comparisonGroups.some((group) => studies.every((s) => group.papers.includes(s.paper.id))))
    throw Error('Missing comparison group for all studies')
  for (const group of guide.comparisonGroups) {
    const matches = studies.filter((s) => group.papers.includes(s.paper.id))
    if (matches.length !== group.papers.length || matches.length < 2)
      throw Error('Check study group ' + group.label)
  }
}

checkEvidenceLinks()
export default defineConfig({ base: './', publicDir: false })
