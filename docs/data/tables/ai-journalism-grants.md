# Money for AI journalism

Table `ai-journalism-grants` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One grant, payment, pledge or gift for journalism about AI.

Note: Do not add kinds: a payment can be the payment of a listed award. Grants for other journalism, and general grants to outlets that also cover AI, are outside the table. A stated policy is not proof of practice.

- Rows: 26
- CSV: [ai-journalism-grants.csv](ai-journalism-grants.csv)
- Key: `grant_no`
- Shown on the site at: `#/analysis/ai-journalism-money`
- All tables: [llms.txt](../../llms.txt). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 18 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| grant_no | id | Row number in this table. |
| funder | string | Who gave, recommended or passed on the money. |
| recipient | string | Outlet, center or reporter. |
| organization_id | id | The site’s key for the organization. Blank where the site has no page for it. |
| kind | string | Kind of record: awarded, recommended, pledged, paid, regranted or given. One gift can appear as a recommendation and again as a payment, so kinds are never added. |
| amount_usd | usd | Amount in U.S. dollars as recorded. |
| year | year | Year of the record. For a tax return, the year it covers. |
| date_shown | string | Date or period as recorded. |
| purpose | string | What the money is for, from the record. Left out: $2.8 million for the magazine Asterisk, which also covers AI, in three awards from Coefficient Giving. |
| note | string | Remark on the record. Blank where none is needed. |
| source_url | url | Address of the record. For an award from Coefficient Giving, a saved copy of its page or the funder’s page of its funds. |
| says_funders_have_no_control | string | What the recipient’s own site says. yes: it says that funders have no say over its journalism, or that it is editorially independent. about advertisers: it says so of advertisers and sponsors. none found: no such statement on the pages read. |
| words | string | The recipient’s own words on funders, exact. Blank where none were found. |
| words_url | url | Page with those words, or the page that was read. |

## Rows

All 26 rows.

| grant_no | funder | recipient | organization_id | kind | amount_usd | year | date_shown | purpose | note | source_url | says_funders_have_no_control | words | words_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Coefficient Giving (formerly Open Philanthropy) | Tarbell Center for AI Journalism | tarbell | awarded | 16810000 | 2026 | Feb. 11, 2026 | General Support |  | https://coefficientgiving.org/funds/ | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 2 | Coefficient Giving (formerly Open Philanthropy) | ChinaTalk | chinatalk | awarded | 3000000 | 2026 | July 9, 2026 | Podcast, Newsletter, and Related Content |  | https://coefficientgiving.org/funds/navigating-transformative-ai/ | none found | We’ve received grants in the past from Coefficient Giving | https://www.chinatalk.media/about |
| 3 | Coefficient Giving (formerly Open Philanthropy) | Tarbell Center for AI Journalism | tarbell | awarded | 2888000 | 2025 | March 6, 2025 | Operating Costs |  | https://coefficientgiving.org/funds/navigating-transformative-ai/ | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 4 | Coefficient Giving (formerly Open Philanthropy) | Tarbell Center for AI Journalism | tarbell | awarded | 1587930 | 2025 | July 15, 2025 | General Support |  | https://coefficientgiving.org/funds/ | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 5 | Coefficient Giving (formerly Open Philanthropy) | Tarbell Center for AI Journalism | tarbell | awarded | 816000 | 2024 | Nov. 17, 2024 | General Support |  | https://coefficientgiving.org/funds/navigating-transformative-ai/ | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 6 | Coefficient Giving (formerly Open Philanthropy) | Mordechai Rorvig |  | awarded | 110000 | 2022 | Nov. 9, 2022 | Independent AI Journalism |  | https://web.archive.org/web/20230128223338/https://www.openphilanthropy.org/grants/mordechai-rorvig-independent-ai-journalism/ | none found | From November 2022 to November 2023, my work was supported by a grant from Open Philanthropy, a grantmaking organization. | https://mordechairorvig.com/ |
| 7 | Founders Pledge GCR Fund | Tarbell Center for AI Journalism | tarbell | awarded | 100000 | 2025 | 2025 | AI journalism |  | https://www.founderspledge.com/downloads/founders-pledge-gcr-fund-impact-report-2025 | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 8 | ACX Grants | Tarbell Center for AI Journalism | tarbell | awarded | 32000 | 2024 | 2024 | Tarbell Voices |  | https://www.astralcodexten.com/p/acx-grants-results-2024 | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 9 | Survival and Flourishing Fund (Jaan Tallinn) | Tarbell Center for AI Journalism | tarbell | recommended | 807000 | 2026 | 2026 | General support |  | https://survivalandflourishing.fund/2026/recommendations | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 10 | Survival and Flourishing Fund (Jaan Tallinn) | Tarbell Center for AI Journalism | tarbell | recommended | 583000 | 2025 | 2025 | General support |  | https://survivalandflourishing.fund/2025/recommendations | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 11 | Survival and Flourishing Fund (Jaan Tallinn) | Tarbell Center for AI Journalism | tarbell | recommended | 520000 | 2024 | 2024 | General support | Recommended for the Tarbell Fellowship, through Players Philanthropy Fund. | https://survivalandflourishing.fund/2024/recommendations | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 12 | Future of Life Institute | Bureau of Investigative Journalism |  | recommended | 487000 | 2025 | 2025 | Unmasking AI |  | https://futureoflife.org/grant/bureau-of-investigative-journalism/ | yes | TBIJ’s Editor’s decision is final and independent of any influence from our funders. | https://www.thebureauinvestigates.com/about-us/our-funding/ |
| 13 | Future of Life Institute | CalMatters |  | recommended | 350000 | 2025 | 2025 | Reporting by CalMatters and The Markup |  | https://futureoflife.org/grant/calmatters-the-markup/ | about advertisers | They also understand that they do not influence our journalism. | https://calmatters.org/about/funding/ |
| 14 | Future of Life Institute | Bulletin of the Atomic Scientists |  | recommended | 315975 | 2025 | 2025 | Work on AI |  | https://futureoflife.org/grant/bulletin-of-the-atomic-scientists/ | yes | We will cede no right of review or influence of editorial content, nor of unauthorized distribution of editorial content. | https://thebulletin.org/about-us/editorial-independence/ |
| 15 | Future of Life Institute | Tarbell Center for AI Journalism | tarbell | recommended | 150000 | 2024 | 2024 | Tarbell Grants for reporting on harms from AI |  | https://futureoflife.org/grant/tarbell/ | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 16 | Long-Term Future Fund (EA Funds) | Mordechai Rorvig |  | recommended | 50000 | 2025 | first quarter of 2025 | Six months of part-time work on a science news outlet about AI |  | https://funds.effectivealtruism.org/grants | none found | From November 2022 to November 2023, my work was supported by a grant from Open Philanthropy, a grantmaking organization. | https://mordechairorvig.com/ |
| 17 | Survival and Flourishing Fund (Jaan Tallinn) | Tarbell Center for AI Journalism | tarbell | pledged | 200000 | 2025 | 2025 | Matching pledge, open until June 30, 2026 | Conditional on other gifts. | https://survivalandflourishing.fund/2025/recommendations | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 18 | Founders Pledge Inc | Tarbell Center for AI Journalism | tarbell | paid | 663000 | 2025 | 2025 | Charitable activities |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623179349307632_public.xml | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 19 | Jaan Tallinn | Tarbell Center for AI Journalism | tarbell | paid | 510000 | 2024 | Nov. 21, 2024 | Tarbell Fellowship, through Players Philanthropy Fund | May be the payment of the 2024 recommendation. | https://jaan.info/philanthropy/donations.html#2024 | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 20 | Manifold for Charity (Manifund) | Tarbell Center for AI Journalism | tarbell | paid | 32000 | 2024 | 2024 | Tarbell Center | May be the payment of the ACX grant. | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533209349300258_public.xml | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 21 | Jaan Tallinn | Tarbell Center for AI Journalism | tarbell | paid | 10000 | 2024 | July 23, 2024 | Tarbell Fellowship, through Players Philanthropy Fund | May be the payment of the 2024 recommendation. | https://jaan.info/philanthropy/donations.html#2024 | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 22 | Manifund, two regrantors | Asterisk |  | regranted | 70000 | 2025 | 2025 | AI Blogging Fellowship |  | https://manifund.org/about/regranting | yes | We enjoy full editorial independence and disclose our relationship with funders in any stories that may mention them. | https://asteriskmag.com/about |
| 23 | Manifund, one regrantor | AI news videos (Manifund project) |  | regranted | 2000 | 2026 | 2026 | Videos on AI news and politics |  | https://manifund.org/about/regranting | none found |  | https://manifund.org/projects/videos-covering-ai-news-and-politics-with-a-focus-on-the-extinction-threat |
| 24 | Donors through Manifund | ChinaTalk | chinatalk | given | 37567 | 2023 | 2023 and 2024 | Coverage of China and AI |  | https://manifund.org/projects/support-for-deep-coverage-of-china-and-ai | none found | We’ve received grants in the past from Coefficient Giving | https://www.chinatalk.media/about |
| 25 | Donors through Manifund | Tarbell Center for AI Journalism | tarbell | given | 28650 | 2026 | 2026 | General support | Tarbell says that it returned these gifts, on Sept. 24, 2026. | https://manifund.org/projects/tarbell-center-for-ai-journalism | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |
| 26 | Donors through Manifund | AI news videos (Manifund project) |  | given | 2100 | 2026 | 2026 | Videos on AI news and politics |  | https://manifund.org/projects/videos-covering-ai-news-and-politics-with-a-focus-on-the-extinction-threat | none found |  | https://manifund.org/projects/videos-covering-ai-news-and-politics-with-a-focus-on-the-extinction-threat |
