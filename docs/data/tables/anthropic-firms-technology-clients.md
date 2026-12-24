# Technology companies at Anthropic’s firms

Table `anthropic-firms-technology-clients` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One technology company and one lobbying firm that also works for Anthropic, or a company that shares neither.

Note: Federal lobbying reports, 2025 Q1 to 2026 Q3, posted by Dec. 23, 2026. A client counts when the same firm’s report for the same quarter names the same person. Sharing a lobbyist is usual and shows no conflict. The list of companies was chosen by hand. A stake is one recorded in lab-shareholders.

- Rows: 33
- CSV: [anthropic-firms-technology-clients.csv](anthropic-firms-technology-clients.csv)
- Key: `tie_key`
- Shown on the site at: `#/analysis/anthropics-lobbyists-other-clients`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| tie_key | id | Company and register number of the firm. |
| company | string | Technology company. |
| kind | string | What the company makes or sells. |
| firm | string | Lobbying firm. Blank if none is shared. |
| tie | string | Same lobbyist, Same firm only or Neither. |
| lobbyists_shared | integer | People named for both. |
| lobbyists | string | Names of the people named for both. |
| quarters_same_lobbyist | integer | Quarters in which one person was named for both. |
| quarters_same_firm | integer | Quarters in which the firm reported for both. |
| first_quarter | string | First quarter counted. |
| last_quarter | string | Last quarter counted. |
| owns_anthropic_stake | string | Yes if the site’s shareholder table has a record. |
| stake_recorded | string | Date of that record, not of the lobbying. |
| stake_source | url | Source of that record. |
| report_url | url | Latest report for the company. |

## Rows

All 33 rows.

| tie_key | company | kind | firm | tie | lobbyists_shared | lobbyists | quarters_same_lobbyist | quarters_same_firm | first_quarter | last_quarter | owns_anthropic_stake | stake_recorded | stake_source | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amazon 401104982 | Amazon | AI developer | Aquia Group | Same lobbyist | 4 | AUSTIN AGRELLA; RYAN DATTILO; SARAH BURKE; STONEY BURKE | 7 | 7 | 2025 Q1 | 2026 Q3 | Yes | Sept. 2023 | https://www.aboutamazon.com/news/company-news/amazon-anthropic-ai-investment | https://lda.gov/filings/public/filing/f8764a1d-5b86-4a37-b21a-1e201a611271/print/ |
| Imbue 401104982 | Imbue | AI developer | Aquia Group | Same lobbyist | 3 | AUSTIN AGRELLA; RYAN DATTILO; STONEY BURKE | 7 | 7 | 2025 Q1 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/af3f89fc-52d9-46df-8815-b2d783e9b134/print/ |
| Applied Materials 401106285 | Applied Materials | Chip-making machines | Continental Strategy | Same lobbyist | 2 | ALBERTO MARTINEZ; CAROLINE FARR | 6 | 6 | 2025 Q2 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/d8491a63-3a33-4a6e-9053-076d70fabdf5/print/ |
| Samsung Electronics 401106285 | Samsung Electronics | Chips and devices | Continental Strategy | Same lobbyist | 1 | ALBERTO MARTINEZ | 6 | 6 | 2025 Q2 | 2026 Q3 | Yes | By May 28, 2026 | https://www.anthropic.com/news/series-h | https://lda.gov/filings/public/filing/4c3fb9e4-44ee-4750-9a98-b1386e1dfab5/print/ |
| Apple 401103500 | Apple | Devices and software | Fierce Government Relations | Same lobbyist | 7 | JACOBUS VREEBURG; JAMES WILLIAMS; KATE HULL; KIRSTEN CHADWICK; MICHAEL CHAPPELL; PATRICK CLIFTON; WILLIAM BLALOCK | 4 | 4 | 2025 Q4 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/1c009a6b-7af7-4140-b297-5fa8f5c74ce0/print/ |
| Cisco 401103500 | Cisco | Network equipment | Fierce Government Relations | Same lobbyist | 7 | JACOBUS VREEBURG; JAMES WILLIAMS; KATE HULL; KIRSTEN CHADWICK; MICHAEL CHAPPELL; PATRICK CLIFTON; WILLIAM BLALOCK | 4 | 4 | 2025 Q4 | 2026 Q3 | Yes | By March 3, 2025 | https://www.anthropic.com/news/anthropic-raises-series-e-at-usd61-5b-post-money-valuation | https://lda.gov/filings/public/filing/71860a1b-b1fe-41ca-a9fc-419470770187/print/ |
| Google 320918 | Google | AI developer | Kountoupes Denham Carr & Reid | Same lobbyist | 2 | DAVID PELUSO; LISA KOUNTOUPES | 4 | 4 | 2025 Q4 | 2026 Q3 | Yes | By May 23, 2023 | https://www.anthropic.com/news/anthropic-series-c | https://lda.gov/filings/public/filing/0ad58556-9497-4476-8c91-175267c1cc84/print/ |
| Tesla 401106285 | Tesla | Electric cars | Continental Strategy | Same lobbyist | 1 | PAUL CALKINS | 4 | 4 | 2025 Q4 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/7c204a98-df5b-48a5-8f85-5152d5409551/print/ |
| Cisco 401104288 | Cisco | Network equipment | Ballard Partners | Same lobbyist | 3 | AMARYLLIS FOX KENNEDY; BRIAN BALLARD; MICAH KETCHEL | 3 | 3 | 2026 Q1 | 2026 Q3 | Yes | By March 3, 2025 | https://www.anthropic.com/news/anthropic-raises-series-e-at-usd61-5b-post-money-valuation | https://lda.gov/filings/public/filing/074602e0-b8c9-40af-8972-778aa710c6d5/print/ |
| Amazon 401104288 | Amazon | AI developer | Ballard Partners | Same lobbyist | 2 | BRIAN BALLARD; MICAH KETCHEL | 3 | 3 | 2026 Q1 | 2026 Q3 | Yes | Sept. 2023 | https://www.aboutamazon.com/news/company-news/amazon-anthropic-ai-investment | https://lda.gov/filings/public/filing/039a6b6f-a949-49ad-8bcc-37a3d0e6d9fa/print/ |
| Google 401106285 | Google | AI developer | Continental Strategy | Same lobbyist | 2 | ALBERTO MARTINEZ; PAUL CALKINS | 3 | 6 | 2025 Q2 | 2026 Q3 | Yes | By May 23, 2023 | https://www.anthropic.com/news/anthropic-series-c | https://lda.gov/filings/public/filing/7510ec08-d770-4cd7-8516-55b40d4d304f/print/ |
| Oracle 72111 | Oracle | Software and cloud | Avenue Solutions | Same lobbyist | 2 | JORDAN LACROSSE; TRACY SPICER | 3 | 3 | 2026 Q1 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/0f4918cd-37bc-41f1-b5b9-716f06efd298/print/ |
| Equinix 401104288 | Equinix | Data centers | Ballard Partners | Same lobbyist | 1 | BRIAN BALLARD | 3 | 3 | 2026 Q1 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/5e1215c8-f115-4e5a-980f-dc67dec13adf/print/ |
| Palantir 401104288 | Palantir | Software | Ballard Partners | Same lobbyist | 1 | BRIAN BALLARD | 3 | 3 | 2026 Q1 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/6866108b-0737-4ea8-a07e-72f3f08878b4/print/ |
| Supermicro 401104288 | Supermicro | Servers | Ballard Partners | Same lobbyist | 4 | BRIAN BALLARD; MICAH KETCHEL; RICHARD HASELWOOD; SYLVESTER LUKIS | 2 | 2 | 2026 Q2 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/c6a62989-1863-4131-86ed-6bc320526b1b/print/ |
| AMD 401104288 | AMD | Chips | Ballard Partners | Same lobbyist | 1 | BRIAN BALLARD | 2 | 2 | 2026 Q1 | 2026 Q2 | Yes | Nov. 20, 2026 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm | https://lda.gov/filings/public/filing/9dfb2425-774d-47d8-95a2-b18e69a1b1b7/print/ |
| TP-Link Systems 401104288 | TP-Link Systems | Network equipment | Ballard Partners | Same lobbyist | 1 | BRIAN BALLARD | 2 | 2 | 2026 Q2 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/9575ff7f-a319-4e55-86e6-3e0c8e75b685/print/ |
| TikTok 401104288 | TikTok | Social media | Ballard Partners | Same lobbyist | 1 | BRIAN BALLARD | 2 | 2 | 2026 Q1 | 2026 Q2 | No record here |  |  | https://lda.gov/filings/public/filing/59026010-7ac8-4ab3-a051-7de6518fb2e8/print/ |
| Solidigm 401104288 | Solidigm | Memory chips | Ballard Partners | Same lobbyist | 3 | AMARYLLIS FOX KENNEDY; BRIAN BALLARD; MICAH KETCHEL | 1 | 1 | 2026 Q3 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/97b94ef9-acd2-40d2-bb04-ee73d2e90bef/print/ |
| Lenovo 401104288 | Lenovo | Computers and servers | Ballard Partners | Same lobbyist | 1 | BRIAN BALLARD | 1 | 1 | 2026 Q3 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/1272b613-e395-4804-b5c4-8e15b238ce6c/print/ |
| SK Americas 401104288 | SK Americas | Chips, energy and other | Ballard Partners | Same lobbyist | 1 | BRIAN BALLARD | 1 | 1 | 2026 Q3 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/51bfc218-a279-483f-94ec-f8f15b22a936/print/ |
| Anduril 400534596 | Anduril | Weapons and drones | Thorn Run Partners | Same firm only | 0 |  | 0 | 4 | 2025 Q4 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/70986c38-3e3e-4fdc-ba17-3b6a1e2fa421/print/ |
| Applied Materials 400534596 | Applied Materials | Chip-making machines | Thorn Run Partners | Same firm only | 0 |  | 0 | 4 | 2025 Q4 | 2026 Q3 | No record here |  |  | https://lda.gov/filings/public/filing/dce915ab-1c4d-49f5-8c72-e05522dc4d2b/print/ |
| Broadcom none | Broadcom | Chips |  | Neither | 0 |  | 0 | 0 |  |  | Yes | Nov. 20, 2026 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm |  |
| Intel none | Intel | Chips |  | Neither | 0 |  | 0 | 0 |  |  | No record here |  |  |  |
| Meta none | Meta | AI developer |  | Neither | 0 |  | 0 | 0 |  |  | No record here |  |  |  |
| Micron none | Micron | Chips |  | Neither | 0 |  | 0 | 0 |  |  | Yes | Nov. 20, 2026 | https://www.anthropic.com/news/ipo-close |  |
| Microsoft none | Microsoft | AI developer |  | Neither | 0 |  | 0 | 0 |  |  | Yes | By Feb. 12, 2026 | https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation |  |
| Nvidia none | Nvidia | Chips |  | Neither | 0 |  | 0 | 0 |  |  | Yes | By Feb. 12, 2026 | https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation |  |
| OpenAI none | OpenAI | AI developer |  | Neither | 0 |  | 0 | 0 |  |  | No record here |  |  |  |
| Qualcomm none | Qualcomm | Chips |  | Neither | 0 |  | 0 | 0 |  |  | No record here |  |  |  |
| TSMC none | TSMC | Chips |  | Neither | 0 |  | 0 | 0 |  |  | Yes | Nov. 20, 2026 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm |  |
| xAI none | xAI | AI developer |  | Neither | 0 |  | 0 | 0 |  |  | No record here |  |  |  |
