# EcoAIRE | Biotic resistance in freshwater ecosystems

[**Open EcoAIRE on GitHub Pages**](https://arijeetpriyadarshi22.github.io/EcoAIRE/) · [Run locally](#run-locally) or [view the screenshots](#explore-the-application).

Can native communities slow the growth of an invader while the number of invasive species stays the same? This application explores biotic resistance across three freshwater studies of fish and aquatic plants.

## Methodology

I selected three papers that tested different predictions about invasion. I organised five tests and 14 findings by hypothesis, operationalization, context and evidence (H–O–C–E). I checked the extracted information against the papers before assessing each prediction. Expert annotations apply to the publication as a whole.

[Read the one-page methodology](METHODOLOGY.md) · [Inspect the extracted evidence](evidence-extraction/evidence.json) · [Find the publications](#publications-and-annotations)

## Explore the application

### Overview

The [Hi Knowledge Invasion Biology Hypothesis Network](https://v2020.hi-knowledge.org/invasion-biology/) describes **biotic resistance** as the idea that ecosystems with greater biodiversity are more resistant to non-native species. The overview distinguishes evidence for slower tilapia growth after establishment from the unresolved question of whether competition caused it.

On narrow screens, swipe or scroll sideways within the table to see all three papers. Select a paper title to jump to its reading. The adjacent arrow opens the publication. Hover over a reference or focus it with the keyboard to preview the figure, table or passage. On a touchscreen, tap a reference and choose **Open source**. Numbered links target individual PDF pages. If the reader ignores page links, use the figure, table or printed page listed with the finding.

![Biotic resistance definition and an eight-question overview comparing organisms, claims, designs, measures, settings and evidence across three papers](demo-screenshots/overview.jpg)

### Freshwater studies

The navigation highlights the current section and paper as you scroll. Each introduction links the study’s approach to the original paper.

- **Tilapia growth** — Gu directly tested whether diversity limits the performance of established tilapia.
- **Grass dominance** — Fernandes considered resistance as one possible explanation for the pattern in paired patches.
- **Spatial scale** — Capers compared species counts across scales and tested native plant density separately.

Each reading follows **Methods**, **Results** and **Discussion**. Charts show the reported patterns. Hover over a statistic marked ⓘ, focus it with the keyboard or tap it to see its meaning and source.

![Gu study showing river surveys, tank treatments, growth means and the authors’ conclusions](demo-screenshots/freshwater-studies.jpg)

### Compare studies

Choose **all three studies** or a pair. Start with **Claims** to compare research questions and predictions. **Measurements** covers sampling units, formulas and statistical tests. **Context** identifies the organisms, settings and designs. **Findings** separates the analyses and links statistical values to their sources. Each column links to the study reading. Page links open the source and show a location hint on hover or focus.

The findings show weight gain, plant counts and within-lake associations in their own units. Each chart has its own scale.

![Three studies with their charts and linked results](demo-screenshots/comparison.jpg)

### What the studies tell us

The static tree starts with two characteristics of native communities, species richness and vegetation density. Each branch pairs a prediction about growth, dominance, invasive richness or occurrence with the observations that bear on it. Fernandes provides an indirect comparison because the direction of cause remains unresolved.

![Biotic resistance and four ecological predictions with linked findings](demo-screenshots/meaning.jpg)

Seven labelled questions distinguish changes in measurement and outcome definition from changes in ecological meaning, spatial scale and sampling. Gu’s growth and catch measures distinguish fish performance from presence. Fernandes’s examples separate richness, Shannon diversity and biomass. Two hypothetical ten-cell patches illustrate evenness. Capers’s comparisons separate a change of spatial scale from a change in which plots enter the analysis, then distinguish native plant density from species counts.

![Growth, catch share, plant diversity and biomass](demo-screenshots/synthesis.jpg)

The conclusion connects Gu’s growth experiment and Fernandes’s unresolved causal direction with a key distinction in Capers. Species counts showed no consistent relationship, yet three of six invaders were less common in denser native vegetation.

![Spatial scale, sampling decisions, native density and the closing synthesis](demo-screenshots/scale-and-density.jpg)

## Run locally

The app uses React, TypeScript and Vite. It runs in the browser without a backend, API keys or a separate dataset. The local build was checked with Node.js 20.15.0 and npm 10.7.0.

From the directory containing [package.json](package.json) and [package-lock.json](package-lock.json), run

```sh
npm ci
npm run dev
```

Open the URL Vite prints, normally [http://localhost:5173/](http://localhost:5173/). To build and preview the static application, run

```sh
npm test
npm run build
npm run preview
```

The [regression suite](tests/comparison.mjs) renders all 16 combinations of study group and topic. It also checks the four predictions, seven explanations, evidence links and internal navigation. The build checks TypeScript, chart inputs and page mappings, then writes the site to `dist/`. The relative asset paths support hosting under a GitHub Pages project path. Previewing a build runs it locally.

## Project structure

| File or folder | Purpose |
| --- | --- |
| [index.html](index.html), [src/main.tsx](src/main.tsx) | Browser entry point, React mount and stylesheet imports |
| [src/views/App.tsx](src/views/App.tsx), [Navigation.tsx](src/views/Navigation.tsx) | Section order, hypothesis introduction and active navigation links |
| [ResearchViews.tsx](src/views/ResearchViews.tsx) | Overview table, publication titles, prediction tree and synthesis |
| [PaperReadings.tsx](src/views/PaperReadings.tsx), [StudyVisuals.tsx](src/views/StudyVisuals.tsx) | Shared paper layout, tank treatments and biomass chart |
| [GuStatistics.tsx](src/views/GuStatistics.tsx), [Fernandes.tsx](src/views/Fernandes.tsx), [Capers.tsx](src/views/Capers.tsx) | Paper-specific tests, diagrams and explanatory notes |
| [Comparison.tsx](src/views/Comparison.tsx), [statistics.ts](src/views/statistics.ts) | Study selection and comparison table, plus a shared probability formatter |
| [src/components/ReadingChart.tsx](src/components/ReadingChart.tsx), [SourceLink.tsx](src/components/SourceLink.tsx) | Shared chart rendering and accessible source previews |
| [src/model/evidence.ts](src/model/evidence.ts) | Connects findings to papers by ID and validates chart data |
| [src/styles/](src/styles/) | `base.css` sets typography and colours, `charts.css` styles charts and `research.css` handles layout and responsive views |
| [package.json](package.json), [package-lock.json](package-lock.json) | Scripts, dependencies and locked versions |
| [tsconfig.json](tsconfig.json), [vite.config.ts](vite.config.ts) | Type checking, evidence checks and static build settings |
| [tests/](tests/), [demo-screenshots/](demo-screenshots/) | Regression checks and the six interface images above |

### Extracted and processed material

The four files in [evidence-extraction/](evidence-extraction/) contain the material used by the app. No separate dataset or extraction step is needed.

| File | Contents |
| --- | --- |
| [evidence.json](evidence-extraction/evidence.json) | Publication metadata, workbook annotations, tests, reported values, source locations and finding-level interpretations |
| [guide.json](evidence-extraction/guide.json) | Hypothesis definition, navigation, comparison groups, topic names and chart labels |
| [explorer.json](evidence-extraction/explorer.json) | PDF page previews, paired-patch chart inputs and alternative causal explanations |
| [research.json](evidence-extraction/research.json) | Study readings, formulas, statistics, overview cells, comparison rows and final synthesis |

To trace a result, search for `gu-f6` in `evidence.json`. Its source points to the formula on PDF page 4, the growth means on page 6 and Figure 6 on page 8. The chart converts the reported ratio of 1.98 to a 198% gain relative to starting weight. Search for the same ID in `research.json` to see where it appears.

The ten-cell illustration in the synthesis uses hypothetical counts. The Capers chart derives 37 non-significant results from 60 lakes minus 16 negative and seven positive results. The density slopes use the first P column of Table 1B. The readings flag differences between the Figure 2 caption and the results text.

## Publications and annotations

The [Hi Knowledge biotic resistance workbook](https://v2020.hi-knowledge.org/invasion-biology/excel/Hi-K_Biotic_resistance.xlsx) records the following assessments in column E of the **Relevant papers** sheet. These are expert annotations at publication level.

| Publication | Main evidence | Workbook |
| --- | --- | --- |
| Gu et al. (2014). [Species diversity defends against the invasion of Nile tilapia (Oreochromis niloticus)](https://doi.org/10.1051/kmae/2014018) | Figures 3–6, river surveys and tank growth | E71 · Supported |
| Fernandes et al. (2013). [Diversity and biomass of native macrophytes are negatively related to dominance of an invasive Poaceae in Brazilian sub-tropical streams](https://doi.org/10.1590/S2179-975X2013000200011) | Results p. 205 and Figure 3, paired stream patches | E63 · Undecided |
| Capers et al. (2007). [Aquatic plant community invasibility and scale-dependent patterns in native and invasive species richness](https://portal.ct.gov/-/media/CAES/OAIS/Publications/Community-Structure/CapersEcologypdf.pdf) | Figure 2, Table 1B and Figure 3, spatial scale and plant density | E28 · Questioned |

Gu’s publisher may restrict automated access. [FAO AGRIS](https://agris.fao.org/search/en/providers/122436/records/67599e1bc7a957febdfe9068) provides the abstract and citation. The workbook spells the first author of row 63 “Fernandez”. The application follows the published spelling, Fernandes.

## AI assistance

I used ChatGPT to understand the hypothesis and papers and to help organise the initial evidence extraction. I read all three papers, manually reviewed the extracted claims and figures, and completed the assessments. I used OpenAI Codex (implementation model `gpt-6.3-astra`) to assist with extraction checks, drafting interpretations, coding, tests, screenshots and documentation. The application runs without an AI service.
