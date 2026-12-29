# State lists of AI and decision systems

Table `state-ai-lists` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state whose law or governor orders a list of AI or decision systems in its agencies.

Note: Each state counts by its own rule. Never rank them.

- Rows: 9
- CSV: [state-ai-lists.csv](state-ai-lists.csv)
- Key: `state`
- Shown on the site at: `#/analysis/state-ai-that-decides-about-people`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| state | string | Name of the state that keeps the list. |
| found | string | List: the systems can be read by name. Totals only: numbers without names. Not found: no copy was found. |
| list_day | string | Day or month of the list, or the day it was read. |
| list_day_words | string | The same in words. |
| entries | integer | Entries on the list, or systems reported. |
| entries_before | integer | Entries on the list before. Blank where there is none or it was not found. |
| before_day_words | string | Day or month of that list. |
| agencies_asked | integer | Agencies asked, where the state says so. |
| agencies_answered | integer | Agencies that answered, where the state says so. |
| who_counts | string | What the list counts, in this site’s words. |
| says_if_it_decides | string | Whether the list says if a system makes or helps a decision. |
| order_words | string | Words of the law, order or paper that asks for the list. |
| order_url | url | Where those words stand. |
| list_url | url | The list. Where none was found, the law. |

## Rows

All 9 rows.

| state | found | list_day | list_day_words | entries | entries_before | before_day_words | agencies_asked | agencies_answered | who_counts | says_if_it_decides | order_words | order_url | list_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| California | List | 2026-06 | June 2026 | 8 | 0 | January 2025 | 182 | 175 | High-risk systems that assist or replace human decisions with a legal or similar effect | Yes, for each system | conduct a comprehensive inventory of all high-risk ADS | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| Connecticut | List | 2025-12-08 | Dec. 8, 2025 | 28 | 19 | December 2024 |  |  | Every system that uses AI | Yes or no for each system | conduct an annual inventory of all systems that employ artificial intelligence and are used by any state agency | https://cga.ct.gov/2026/rpt/pdf/2026-R-0146.pdf | https://data.ct.gov/d/8kut-uzcx |
| Maryland | List | 2026-12-26 | Read Dec. 26, 2026 | 132 |  |  |  |  | AI uses of all kinds; the law asks for high-risk AI | No | conduct an inventory of systems that employ high-risk artificial intelligence | https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gsf&enactments=false&section=3.5-803 | https://ai.maryland.gov/ai-inventory/maryland-ai-use-cases |
| New Hampshire | List | 2026-07-01 | July 1, 2026 | 23 | 7 | July 1, 2025 |  |  | AI systems that agencies identified | No | a report summarizing AI systems identified by state agencies | https://gc.nh.gov/rsa/html/I/5-D/5-D-mrg.htm | https://mm.nh.gov/files/uploads/doit/documents/annual-ai-systems-report-2026.pdf |
| New York | List | 2025-12-30 | Dec. 30, 2025 | 19 |  |  |  |  | AI that directly affects the public | No, but it gives the use | shall maintain an inventory of state agency artificial intelligence systems | https://legislation.nysenate.gov/pdf/bills/2025/S822 | https://data.ny.gov/d/fgvt-qr4i |
| Vermont | List | 2026-01-20 | Jan. 20, 2026 | 26 | 16 | Jan. 28, 2025 |  |  | Systems that make or support government decisions | Yes, for each system | make an inventory of all automated decision systems that are being developed, employed, or procured by State government | https://legislature.vermont.gov/statutes/section/03/056/03305 | https://legislature.vermont.gov/Documents/2026/Workgroups/House%20Energy%20and%20Digital/Reports%20and%20Resources/W~Agency%20of%20Digital%20Services~2026%20Annual%20Report%20Final~1-21-2026.pdf |
| Washington | List | 2023-12 | December 2023 | 129 | 31 | 2022 |  |  | Programs that use personal data and decide about people, with or without AI | All do, by the agencies’ answers | I am directing Consolidated Technology Services to … conduct a preliminary inventory of these systems currently in use | https://lawfilesext.leg.wa.gov/biennium/2021-22/Htm/Bills/Session%20Laws/Senate/5693-S.SL.htm | https://watech.wa.gov/sites/default/files/2023-12/ADS%20Inventory%20Dec%202023%20Final.pdf |
| Texas | Totals only | 2024-11 | November 2024 | 747 |  |  | 145 | 142 | Systems that make or support government decisions | As a total | must submit an inventory to the council | https://dir.texas.gov/sites/default/files/2024-11/AI%20in%20Texas%20(DIR).pdf | https://dir.texas.gov/sites/default/files/2024-11/AI%20in%20Texas%20(DIR).pdf |
| Kentucky | Not found |  |  |  |  |  |  |  | Generative AI and high-risk AI |  | The artificial intelligence registry, which shall include the current inventory and use case of artificial intelligence utilized in state government | https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=55895 | https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=55895 |
