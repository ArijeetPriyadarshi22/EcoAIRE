# How I compared evidence for biotic resistance

## Choosing the hypothesis and papers

I explored the Hi Knowledge Invasion Biology Hypothesis Network and compared the measures recorded in its expert-annotated Excel workbooks. I wanted a hypothesis that researchers could test in several ways. Biotic resistance stood out because “resistance” might mean slower growth after arrival, less dominance or fewer invasive species.

I selected three freshwater papers from the **Relevant papers** sheet to vary the organisms, study designs, measurements and reported outcomes. Gu combined river surveys with a tank experiment. Fernandes compared nearby stream patches. Capers examined aquatic plants across spatial scales and analysed native plant density separately. I chose these contrasts to explore the hypothesis. Three selected papers cannot establish how often it holds across the literature.

## Extracting and reviewing evidence

I organised the material into five tests and 14 selected findings. For each test I recorded the hypothesis, how the researchers measured it, the ecological or experimental context and the reported evidence (H–O–C–E). I read all three papers, manually checked the extraction against the methods, results, figures and tables, then completed the assessments. I kept reported findings, my interpretations and the workbook’s publication-level labels separate.

I used each paper’s statistical tests to assess the direction of the evidence. A significant association in the predicted direction supported that pattern. An opposite association counted against it. I treated incomplete or non-significant tests as inconclusive and retained mixed results. I considered causal direction separately and did not combine analyses of shared samples into a vote.

## Interpreting the measurements

- **Gu.** I used the methods formula for relative growth, a ratio, although the results describe the values in grams. I multiplied the ratios by 100 for the chart. I excluded tilapia from tank richness to count native species and retained the published river counts.
- **Fernandes.** I kept missing Shannon scores separate from zero richness. I compared native and total biomass to show how including the grass changes the result.
- **Capers.** I separated plots, lakes and counties, and distinguished native presence from density. I used the Figure 2 caption values and flagged discrepancies with the results text for panels B and E.

## Designing the application

I followed the four tasks in order. The overview introduces the hypothesis. The readings explain each paper. The comparison aligns two or three studies by claim, measurement, context or finding. The final section shows when a different measure changes the ecological prediction. I used React and TypeScript for the interface, JSON for the evidence and Vite to build a static site for GitHub Pages.
