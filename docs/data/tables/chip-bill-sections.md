# Sections of the defense bill beside S. 6088

Table `chip-bill-sections` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One section of the House defense bill H.R. 11244, with the words that also stand in S. 6088.

Note: Sections 10301 to 10324 only. The short titles share no run of words because S. 6088 has one short title of its own.

- Rows: 16
- CSV: [chip-bill-sections.csv](chip-bill-sections.csv)
- Key: `section`
- Shown on the site at: `#/analysis/how-the-chip-bill-passed`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| section | id | Section number in H.R. 11244. |
| heading | string | Heading of the section. |
| part | string | Subject the section is grouped under. This site’s grouping. |
| words | integer | Words in the section. |
| words_in_s6088 | integer | Words that stand in a run of eight or more equal words in S. 6088. |
| share_in_s6088 | number | Those words as a share of the section. |
| s6088_section | string | Section of S. 6088 that shares the most words. |
| s6088_heading | string | Heading of that section. |

## Rows

All 16 rows.

| section | heading | part | words | words_in_s6088 | share_in_s6088 | s6088_section | s6088_heading |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 10301 | Short title | Location checks on chips | 13 | 0 | 0.0000 |  |  |
| 10302 | Sense of Congress | Location checks on chips | 260 | 259 | 0.9962 | 4 | Chip Security |
| 10303 | Definitions | Location checks on chips | 526 | 519 | 0.9867 | 4 | Chip Security |
| 10304 | Rules of construction | Location checks on chips | 202 | 192 | 0.9505 | 4 | Chip Security |
| 10305 | Initial report to Congress on chip security mechanisms | Location checks on chips | 464 | 423 | 0.9116 | 4 | Chip Security |
| 10306 | Requirements for chip security mechanisms for export, re-export, or in-country transfer of covered integrated circuit products | Location checks on chips | 1932 | 1804 | 0.9337 | 4 | Chip Security |
| 10311 | Short title | Copying of AI models | 19 | 0 | 0.0000 |  |  |
| 10312 | Sense of Congress | Copying of AI models | 244 | 242 | 0.9918 | 6 | Blocking Large-Scale Adversarial Distillation Efforts |
| 10313 | Assessment of model extraction attacks and fraudulent account network providers | Copying of AI models | 1483 | 1314 | 0.8860 | 6 | Blocking Large-Scale Adversarial Distillation Efforts |
| 10314 | Export control action against model extraction attackers and fraudulent account network providers | Copying of AI models | 144 | 125 | 0.8681 | 6 | Blocking Large-Scale Adversarial Distillation Efforts |
| 10315 | Authorization of the imposition of sanctions with respect to model extraction attacks and fraudulent account network providers | Copying of AI models | 568 | 503 | 0.8856 | 6 | Blocking Large-Scale Adversarial Distillation Efforts |
| 10316 | Definitions | Copying of AI models | 1078 | 1072 | 0.9944 | 6 | Blocking Large-Scale Adversarial Distillation Efforts |
| 10321 | License requirement for exports of covered integrated circuits to countries of concern | Licenses for AI chips | 1975 | 1959 | 0.9919 | 2 | License requirement for exports of covered integrated circuits to countries of concern |
| 10322 | Strengthening enforcement, license processing, and impact assessments under the Export Control Reform Act of 2018 | Enforcement | 2124 | 2123 | 0.9995 | 5 | Strengthening enforcement, license processing, and impact assessments under the Export Control Reform Act of 2018 |
| 10323 | Multilateral alignment of controls on semiconductor manufacturing equipment | Chipmaking equipment | 3038 | 3037 | 0.9997 | 3 | Multilateral alignment of controls on semiconductor manufacturing equipment |
| 10324 | Extension of Fentanyl Sanctions Act | Other | 42 | 41 | 0.9762 | 7 | Extension of Fentanyl Sanctions Act |
