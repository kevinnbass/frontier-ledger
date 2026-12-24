# Chris McGuire’s chip claims

Table `mcguire-checks` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of Kevin Bass’s published checks of a statement by Chris McGuire.

Note: Dates refer to linked posts in U.S. Central time. Count distinct post_url values for posts. Two checks concern the same post. Bass selected the statements and assigned the verdicts. This selection cannot give a rate for other statements.

- Rows: 8
- CSV: [mcguire-checks.csv](mcguire-checks.csv)
- Key: `entry_id`
- Shown on the site at: `#/analysis/mcguire-checks`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| person_id | people | person_id | 8 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| entry_id | id | Two-digit identifier in the publisher’s index, including leading zeroes. |
| post_date | date | Date of the linked post in U.S. Central time as listed in the check. |
| post_time | string | Local time and CST or CDT label as listed by the publisher. |
| post_url | url | Post linked by the check to identify the statement. Two entries link the same post. |
| speaker | string | Author of the statement that the publisher checked. |
| person_id | id | People directory key for the author of the statement. |
| topic | string | Subject of the selected check. Follow entry_url for the full context. |
| venue | string | Source of the statement, either a post or a Council on Foreign Relations publication. |
| claim_summary | string | Paraphrase of the particular statement as identified in the published entry. |
| publisher | string | Author credited for the published checks and their selection. |
| verdict | string | The publisher’s own verdict, transcribed from the linked entry. |
| comparison | string | What the author compared with that statement, in brief. |
| qualification | string | Limit on the inference the comparison supports. |
| entry_url | url | Published check with its quotations, verdict and public source list at the cited revision. |
| record_labels | list | Labels of the documents, reports or calculation separated by a spaced semicolon in record_urls order. |
| record_urls | list | Links to the documents or reports in record_labels order, separated by a spaced semicolon. The arithmetic row links the published calculation. |
| context_url | url | Additional earlier post linked as context in the inquiry entry. Excluded from the count of posts checked. |
| card_day | string | The linked post’s Central date in a shorter form for the picture. |
| card_line | string | Short description of the comparison shown in the accompanying picture. |

## Rows

All 8 rows.

| entry_id | post_date | post_time | post_url | speaker | person_id | topic | venue | claim_summary | publisher | verdict | comparison | qualification | entry_url | record_labels | record_urls | context_url | card_day | card_line |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 05 | 2025-12-15 | 10:02 CST | https://x.com/ChrisRMcGuire/status/2000597433093345632 | Chris McGuire | chris-mcguire | Huawei output | Council on Foreign Relations report | His report assumed 800,000 Huawei AI chips in 2025 and called that double the highest public estimates. | Kevin Bass | Contradicted by the record. | SemiAnalysis had put the year’s Ascend figure at 805,000 on Sept. 8, 2025. | The comparison uses an estimate. It cannot establish actual production or the highest forecast. | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/claims_checked/05_double_the_highest_estimates/README.md | CFR report ; SemiAnalysis | https://www.cfr.org/articles/chinas-ai-chip-deficit-why-huawei-cant-catch-nvidia-and-us-export-controls-should-remain ; https://newsletter.semianalysis.com/p/huawei-ascend-production-ramp |  | Dec. 15, 2025 | An earlier estimate of 805,000 Ascend chips |
| 08 | 2026-01-14 | 09:11 CST | https://x.com/ChrisRMcGuire/status/2011456086679712097 | Chris McGuire | chris-mcguire | H200 thresholds | Council on Foreign Relations review | His review used “or” between the limits for processing performance and memory bandwidth. | Kevin Bass | Contradicted by the record. | The Jan. 15, 2026 rule uses “and” between the limits. Total processing performance must be below 21,000 and total DRAM bandwidth below 6,500 GB/s. | Case-by-case review for China or Macau has further conditions. Meeting both limits cannot guarantee approval. | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/claims_checked/08_or_not_and/README.md | CFR review ; Federal Register | https://www.cfr.org/articles/new-ai-chip-export-policy-china-strategically-incoherent-and-unenforceable ; https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00789.htm |  | Jan. 14, 2026 | Two thresholds in the export rule |
| 09 | 2026-03-27 | 15:53 CDT | https://x.com/ChrisRMcGuire/status/2037634090522804571 | Chris McGuire | chris-mcguire | Compute shares | Post | He put Huawei at 1.3% of Nvidia’s compute for all GB300s and 0.83% for a split with Rubin. | Kevin Bass | Contradicted by the record. | Assume 750,000 Huawei 950PRs equal 150,000 GB300s. Against 7.5 million GB300s that gives 2.0%. At two GB300s per Rubin, an even split gives 1.33% and all Rubin gives 1.0%. | This tests arithmetic alone. Production and relative performance remain assumptions. | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/claims_checked/09_his_own_arithmetic/README.md | Published calculation | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/claims_checked/09_his_own_arithmetic/claims.tsv |  | March 27, 2026 | Huawei’s share of Nvidia compute under different assumptions |
| 04 | 2026-07-23 | 10:41 CDT | https://x.com/ChrisRMcGuire/status/2080317511027868003 | Chris McGuire | chris-mcguire | Chip teardowns | Post | He said nobody had taken apart a Huawei Ascend AI chip. | Kevin Bass | Contradicted by the record. | Reuters reported a TechInsights 910B teardown in October 2024. The Business Times reported the firm’s analysis of multiple 910C samples in October 2025. | A teardown alone does not establish performance. | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/claims_checked/04_nobody_torn_down/README.md | Reuters ; The Business Times | https://tech.yahoo.com/business/articles/tsmc-suspended-shipments-china-firm-150219938.html ; https://www.businesstimes.com.sg/companies-markets/huawei-used-tsmc-samsung-sk-hynix-components-top-ai-chips-techinsights/ |  | July 23, 2026 | Reports on Ascend 910B and 910C components |
| 06 | 2026-11-18 | 22:02 CST | https://x.com/ChrisRMcGuire/status/2123265652245082219 | Chris McGuire | chris-mcguire | License votes | Post | He said three of Commerce, State, War and Energy must agree to approve a license. | Kevin Bass | Contradicted by the record. | Under 15 CFR § 750.4, no supported recommendation within 30 days counts as no objection. The Operating Committee chair decides disputes. | That decision is final unless escalated within five days. The Advisory Committee on Export Policy votes by majority on appeal. | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/claims_checked/06_three_of_four_agencies/README.md | Export rules, § 750.4 | https://www.bis.gov/regulations/ear/750 |  | Nov. 18, 2026 | When licensing disputes reach a majority vote |
| 01 | 2026-12-03 | 22:56 CST | https://x.com/ChrisRMcGuire/status/2128715022826078522 | Chris McGuire | chris-mcguire | Physical tests | Post | To his knowledge, no public report showed physical test results for the Huawei chips. | Kevin Bass | Contradicted by the record. | Huawei and SiliconFlow published a test on one Ascend 910 die in June 2025. Table 9 reports 77.4% to 82.7% compute utilization. | This manufacturer benchmark covers a specific calculation. It cannot establish full-system speed. Epoch AI cites an earlier version. | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/claims_checked/01_no_physical_testing/README.md | Research paper ; Epoch AI | https://arxiv.org/pdf/2506.12708 ; https://epoch.ai/publications/huawei-horinger-china-compute-gap |  | Dec. 3, 2026 | A published test on a single Ascend die |
| 02 | 2026-12-08 | 11:28 CST | https://x.com/ChrisRMcGuire/status/2130353826028769559 | Chris McGuire | chris-mcguire | Megaspeed inquiry | Post | He said Commerce took no action against the alleged smuggling until November 2026. | Kevin Bass | Contradicted by the record. | Commerce and Justice reported an investigation starting in 2024, a request for Nvidia records in May 2025 and a June 2025 site check. | These actions do not establish enforcement of the particular controls discussed. | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/claims_checked/02_took_no_action/README.md | Joint statement | https://www.justice.gov/opa/pr/joint-statement-department-commerce-and-department-justice-megaspeed-investigation | https://x.com/ChrisRMcGuire/status/2122548270316589166 | Dec. 8, 2026 | A request for records and an on-site check |
| 11 | 2026-12-08 | 11:28 CST | https://x.com/ChrisRMcGuire/status/2130353826028769559 | Chris McGuire | chris-mcguire | Megaspeed charges | Post | He said the indictment explicitly blamed a Commerce decision against enforcement for the scheme continuing in May 2025. | Kevin Bass | Contradicted by the record. | Printed page 7, paragraph 12(a), describes an April message anticipating May restrictions. Bass found no explicit attribution of that kind. | The check concerns wording alone. These allegations cannot settle what enforcement might have changed. | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/claims_checked/11_explicitly_states/README.md | Indictment ; Justice release | https://www.justice.gov/sites/default/files/2026-12/shao_indictment.pdf ; https://www.justice.gov/opa/pr/three-defendants-charged-superseding-indictment-conspiring-divert-us-technology-china |  | Dec. 8, 2026 | What the indictment says about the expected May limits |
