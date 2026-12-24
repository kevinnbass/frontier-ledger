# Hearings with a witness from Anthropic

Table `anthropic-testimony` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One hearing with a witness from Anthropic.

Note: Compiled for this site from official pages; hearings only (no roundtables or briefings). A hearing the searches missed is not here.

- Rows: 6
- CSV: [anthropic-testimony.csv](anthropic-testimony.csv)
- Key: `key`
- Shown on the site at: `#/analysis/anthropic-testimony`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| date | hearings | date | 6 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Row key, AT1 to AT6 in date order. |
| date | date | Day of the hearing as the official page prints it. |
| chamber | string | Senate or House. |
| committee | string | Committee and subcommittees as the official page prints them, each name separated by a comma. |
| committee_short | string | The committee in at most three words, for the card and narrow tables; a short form written for this site, not printed on the official page. |
| title | string | Hearing title as the official page prints it. |
| witness | string | The witness from Anthropic, as named on the official page. |
| witness_title | string | The witness title and employer as the official page prints them. |
| official_url | url | Address of the official page: GPO (govinfo), the House repository (docs.house.gov) or the committee site. |
| pack_witness_row | id | Row of the pack table travel (task C156 witness rows) for this hearing; empty when the pack holds none. |
| other_record | string | Where else this record holds the hearing when the pack's witness table does not (members' ties rows, by row id); blank otherwise. |
| site_more | string | The site's other rows on this hearing, as table:key, joined by semicolons; blank when the site holds none. |

## Rows

All 6 rows.

| key | date | chamber | committee | committee_short | title | witness | witness_title | official_url | pack_witness_row | other_record | site_more |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AT1 | 2022-09-29 | Senate | Committee on Commerce, Science, and Transportation | Senate Commerce | Securing U.S. Leadership in Emerging Compute Technologies | Jack Clark | Co-founder, Anthropic, Co-chair, AI Index. Member, National AI Advisory Committee | https://www.govinfo.gov/app/details/CHRG-117shrg55822/CHRG-117shrg55822 | TV1963 |  |  |
| AT2 | 2023-07-25 | Senate | Subcommittee on Privacy, Technology, and the Law, Committee on the Judiciary | Senate Judiciary | Oversight of A.I.: Principles for Regulation | Dario Amodei | chief executive officer, Anthropic, San Francisco, California | https://www.govinfo.gov/content/pkg/CHRG-118shrg53503/html/CHRG-118shrg53503.htm | TV1977 |  | statements:MS7661;statements:MS7663 |
| AT3 | 2024-02-06 | House | Subcommittee on Research and Technology, Subcommittee on Energy, Committee on Science, Space, and Technology | House Science | Federal Science Agencies and the Promise of AI in Driving Scientific Discoveries | Jack Clark | Co-Founder and Head of Policy, Anthropic | https://www.govinfo.gov/content/pkg/CHRG-118hhrg54724/html/CHRG-118hhrg54724.htm | TV1991 |  | statements:MS7674;statements:MS7675 |
| AT4 | 2025-06-25 | House | Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party | House China Select | Algorithms and Authoritarians: Why U.S. AI Must Lead | Jack Clark | Co-founder and head of policy, Anthropic | https://docs.house.gov/meetings/ZS/ZS00/20250625/118428/HHRG-119-ZS00-Transcript-20250625.pdf | TV2012 |  | house-appearances:M001194;statements:MS9417 |
| AT5 | 2025-12-02 | Senate | Committee on Foreign Relations, Subcommittee on East Asia, The Pacific, and International Cybersecurity Policy | Senate Foreign Relations | Countering China's Challenge to American AI Leadership | Tarun Chhabra | Distinguished Visiting Fellow, The Hoover Institution; Head of National Security Policy, Anthropic | https://www.foreign.senate.gov/hearings/countering-chinas-challenge-to-american-ai-leadership |  | members.sqlite ties PR-401, PR-402, MT6-072 | posted-timeline:ricketts\|2025-12 |
| AT6 | 2025-12-17 | House | Subcommittee on Cybersecurity and Infrastructure Protection, Subcommittee on Oversight, Investigations, and Accountability, Committee on Homeland Security | House Homeland Security | The Quantum, AI, and Cloud Landscape: Examining Opportunities, Vulnerabilities, and the Future of Cybersecurity | Logan Graham | Department Head, Frontier Red Team, Anthropic PBC | https://www.govinfo.gov/content/pkg/CHRG-119hhrg63128/html/CHRG-119hhrg63128.htm | TV2019 |  | statements:MS7636;statements:MS7637;statements:MS7640 |
