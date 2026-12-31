import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

// Render with the same TSX and JSON transforms as the app, without opening a network port.
const server = await createServer({
  server: { middlewareMode: true, ws: false, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { studies, guide, research, findEvidence } = await server.ssrLoadModule('/src/model/evidence.ts')
  const { ComparisonTable } = await server.ssrLoadModule('/src/views/Comparison.tsx')
  const { Synthesis } = await server.ssrLoadModule('/src/views/ResearchViews.tsx')
  const { App } = await server.ssrLoadModule('/src/views/App.tsx')
  const render = (component, props) =>
    renderToStaticMarkup(createElement(component, props)).replaceAll('&amp;', '&')
  assert.equal(guide.comparisonGroups.length, 4)
  assert.deepEqual(
    guide.comparisonFields.map((t) => t.id),
    ['claim', 'measures', 'context', 'result'],
  )
  for (const { papers } of guide.comparisonGroups) {
    for (const topic of guide.comparisonFields) {
      const html = render(ComparisonTable, { papers, topic })
      assert.equal(html.match(/<td>/g).length, papers.length * research.comparisonRows[topic.id].length)
      assert.equal(
        html.match(/class="comparison-chart"/g)?.length ?? 0,
        topic.id === 'result' ? papers.length : 0,
      )
      for (const { paper } of studies) {
        assert.equal(html.includes(paper.title), papers.includes(paper.id))
        assert.equal(html.includes('#paper-' + paper.id), papers.includes(paper.id))
        assert.equal(html.includes(paper.pdf + '#page='), papers.includes(paper.id))
      }
      assert.doesNotMatch(html, /<details|NaN|undefined|Hi Knowledge|Our assessment/)
    }
  }
  const synthesis = render(Synthesis)
  assert.doesNotMatch(synthesis, /<button|<select|<details|aria-pressed/)
  const { groups, distinctions, takeaway } = research.synthesis
  assert.deepEqual(
    groups.map((group) => group.predictions.length),
    [3, 1],
  )
  assert.equal(distinctions.length, 7)
  assert.equal(synthesis.match(/class="type-a"/g).length, 14)
  for (const item of distinctions) {
    assert.ok(item.category && synthesis.includes('<small>' + item.category + '</small>' + item.title))
    assert.ok(synthesis.includes(item.meaning))
    for (const row of item.rows) assert.ok(synthesis.includes(row.value))
  }
  assert.ok(synthesis.includes(research.synthesis.intro))
  assert.ok(synthesis.includes(takeaway) && takeaway.includes('three of six invaders'))
  assert.ok(synthesis.includes(research.synthesis.conclusion))
  for (const item of [...groups.flatMap((g) => g.predictions), ...distinctions]) {
    assert.ok(synthesis.includes(item.title) && synthesis.includes(item.text))
    assert.ok(item.refs.length)
    for (const ref of item.refs) {
      const { study, finding } = findEvidence(ref.id)
      assert.ok(synthesis.includes(study.paper.pdf + '#page=' + (ref.page ?? finding.source.pdfPage)))
      assert.ok(synthesis.includes(ref.label))
    }
  }
  // Check every finding, including results referenced only by the detailed readings.
  const ids = studies.flatMap(({ paper }) =>
    paper.tests.flatMap((test) => test.evidence.map((item) => item.id)),
  )
  assert.equal(new Set(ids).size, 14)
  for (const id of ids) {
    const { finding, study } = findEvidence(id)
    assert.ok(finding.source.locator && finding.source.pdfPage > 0)
    assert.equal(new URL(study.paper.pdf).protocol, 'https:')
  }
  const html = render(App)
  assert.ok(html.includes('<strong>slower growth after establishment</strong>'))
  assert.ok(html.includes(guide.comparisonIntro))
  assert.ok(html.includes('aria-label="Claims"'))
  assert.ok(!html.includes('class="comparison-chart"'))
  for (const [topic, terms] of Object.entries({
    claim: ['Research question', 'Individual invaders'],
    context: ['Organisms', 'Location'],
    measures: ['Sampling units', 'ANOVA', 'Paired t-tests', 'logistic regression', 'β ='],
    result: ['R² = 0.798', '449 g/m²', 'r = 0.51', 'Native density'],
  })) {
    const table = render(ComparisonTable, {
      papers: studies.map((s) => s.paper.id),
      topic: guide.comparisonFields.find((t) => t.id === topic),
    })
    for (const term of terms) assert.ok(table.includes(term), term)
  }
  for (const { scope } of research.branches) assert.ok(scope.text.includes(scope.highlight))
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(html.includes('id="' + target + '"'), target)
  for (const id of Object.keys(guide.navigation)) assert.ok(html.includes('id="' + id + '"'))
  assert.doesNotMatch(html, /Save pair|Reset comparison|Methods and terminology|undefined|NaN/)
  console.log('Passed 16 comparison views, four predictions, seven explanations and page navigation')
} finally {
  await server.close()
}
