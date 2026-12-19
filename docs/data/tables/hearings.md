# Hearings in the record

Table `hearings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One congressional hearing this site's tables touch.

Note: Compiled for this site; not every hearing on AI. A blank witness means the site's rows name none, not that no one testified; a named witness is not the full list. The row HR27, the hearing of Dec. 17, 2026, takes its "On this site" text (site_holds) and its route from the site's adapter (tools/analyses.py), not from the compiled file.

- Rows: 27
- CSV: [hearings.csv](hearings.csv)
- Key: `key`
- Shown on the site at: `#/analysis/hearings-in-the-record`
- All tables: [llms.txt](../../llms.txt). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Row key: HA1 to HA6 are the hearings of anthropic-testimony; HR keys the others. |
| date | date | The hearing's date, from the official page, written YYYY-MM-DD. |
| chamber | string | Senate or House. |
| committee | string | Full committee as the official page prints it. |
| subcommittee | string | Subcommittee or subcommittees as printed, joined by semicolons; empty for a full committee or when the page names none. |
| committee_short | string | The committee, for the card and narrow tables; a short form written for this site, not printed on the official page. |
| title | string | Hearing title as the official page prints it. |
| who_testified | string | Witness named by the site rows or the table anthropic-testimony; empty when those rows do not say. Not a full witness list. |
| witness_from | string | The employer printed beside that witness on the official page; blank when no witness is named. |
| site_holds | string | What the site holds on the hearing, in a few words: testimony, member statements, the senators who spoke. |
| route | string | The page of this site a reader goes to next: an address of the interactive site (#/...) or a plain page (analysis/<slug>.html). |
| site_refs | string | The site rows that bring the hearing into the record, as table:key; banking-hearing:* means the whole table. |
| official_url | url | Address of the official page: GPO (govinfo), the House repository (docs.house.gov) or the committee site. |

## Rows

All 27 rows.

| key | date | chamber | committee | subcommittee | committee_short | title | who_testified | witness_from | site_holds | route | site_refs | official_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| HA1 | 2022-09-29 | Senate | Committee on Commerce, Science, and Transportation |  | Senate Commerce | Securing U.S. Leadership in Emerging Compute Technologies | Jack Clark | Anthropic | Anthropic testimony | analysis/anthropic-testimony.html |  | https://www.govinfo.gov/app/details/CHRG-117shrg55822/CHRG-117shrg55822 |
| HA2 | 2023-07-25 | Senate | Committee on the Judiciary | Subcommittee on Privacy, Technology, and the Law | Senate Judiciary | Oversight of A.I.: Principles for Regulation | Dario Amodei | Anthropic | Anthropic testimony; 2 member statements | analysis/anthropic-testimony.html | statements:MS7661;statements:MS7663 | https://www.govinfo.gov/content/pkg/CHRG-118shrg53503/html/CHRG-118shrg53503.htm |
| HA3 | 2024-02-06 | House | Committee on Science, Space, and Technology | Subcommittee on Research and Technology; Subcommittee on Energy | House Science | Federal Science Agencies and the Promise of AI in Driving Scientific Discoveries | Jack Clark | Anthropic | Anthropic testimony; 2 member statements | analysis/anthropic-testimony.html | statements:MS7674;statements:MS7675 | https://www.govinfo.gov/content/pkg/CHRG-118hhrg54724/html/CHRG-118hhrg54724.htm |
| HR04 | 2024-05-15 | Senate | Select Committee on Intelligence |  | Senate Intelligence | Open Hearing: An Update on Foreign Threats to the 2024 Elections |  |  | A member statement naming Anthropic | #/statements | statements:MS7656 | https://www.govinfo.gov/content/pkg/CHRG-118shrg55722/html/CHRG-118shrg55722.htm |
| HR05 | 2025-06-04 | House | Committee on Energy and Commerce | Subcommittee on Communications and Technology | House Energy and Commerce | AI in the Everyday: Current Applications and Future Frontiers in Communications and Technology |  |  | A member statement naming Amodei | #/statements | statements:MS7706 | https://www.govinfo.gov/content/pkg/CHRG-119hhrg60730/html/CHRG-119hhrg60730.htm |
| HR06 | 2025-06-05 | House | Committee on Oversight and Government Reform |  | House Oversight | The Federal Government in the Age of Artificial Intelligence |  |  | Two member statements naming Anthropic | #/statements | statements:MS7643;statements:MS7644 | https://www.govinfo.gov/content/pkg/CHRG-119hhrg60818/html/CHRG-119hhrg60818.htm |
| HA4 | 2025-06-25 | House | Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party |  | House China Select | Algorithms and Authoritarians: Why U.S. AI Must Lead | Jack Clark | Anthropic | Anthropic testimony; a member statement | analysis/anthropic-testimony.html | house-appearances:M001194;statements:MS9417 | https://docs.house.gov/meetings/ZS/ZS00/20250625/118428/HHRG-119-ZS00-Transcript-20250625.pdf |
| HR08 | 2025-07-16 | Senate | Committee on the Judiciary |  | Senate Judiciary | Too Big to Prosecute?: Examining the AI Industry’s Mass Ingestion of Copyrighted Works for AI Training |  |  | A member statement naming Anthropic | #/statements | statements:MS9410 | https://www.judiciary.senate.gov/press/dem/releases/durbin-delivers-opening-statement-in-senate-judiciary-subcommittee-hearing-on-the-way-ai-interacts-with-copyrights |
| HR09 | 2025-09-18 | House | Committee on Financial Services | Subcommittee on Digital Assets, Financial Technology, and Artificial Intelligence | House Financial Services | Unlocking the Next Generation of AI in the U.S. Financial System for Consumers, Businesses, and Competitiveness |  |  | A member statement naming Anthropic | #/statements | statements:MS7634 | https://www.govinfo.gov/content/pkg/CHRG-119hhrg63432/html/CHRG-119hhrg63432.htm |
| HR10 | 2025-09-18 | House | Committee on the Judiciary | Subcommittee on Courts, Intellectual Property, Artificial Intelligence, and the Internet | House Judiciary | AI at a Crossroads: A Nationwide Strategy or Californication? |  |  | A member statement naming Anthropic | #/statements | statements:MS9413 | https://www.govinfo.gov/content/pkg/CHRG-119hhrg61690/html/CHRG-119hhrg61690.htm |
| HA5 | 2025-12-02 | Senate | Committee on Foreign Relations | Subcommittee on East Asia, The Pacific, and International Cybersecurity Policy | Senate Foreign Relations | Countering China's Challenge to American AI Leadership | Tarun Chhabra | Anthropic | Anthropic testimony | analysis/anthropic-testimony.html | posted-timeline:ricketts\|2025-12 | https://www.foreign.senate.gov/hearings/countering-chinas-challenge-to-american-ai-leadership |
| HR12 | 2025-12-10 | House | Committee on Financial Services |  | House Financial Services | From Principles to Policy: Enabling 21st Century AI Innovation in Financial Services |  |  | A member statement naming Anthropic | #/statements | statements:MS7632 | https://www.govinfo.gov/content/pkg/CHRG-119hhrg63576/html/CHRG-119hhrg63576.htm |
| HA6 | 2025-12-17 | House | Committee on Homeland Security | Subcommittee on Cybersecurity and Infrastructure Protection; Subcommittee on Oversight, Investigations, and Accountability | House Homeland Security | The Quantum, AI, and Cloud Landscape: Examining Opportunities, Vulnerabilities, and the Future of Cybersecurity | Logan Graham | Anthropic | Anthropic testimony; 3 member statements | analysis/anthropic-testimony.html | statements:MS7636;statements:MS7637;statements:MS7640 | https://www.govinfo.gov/content/pkg/CHRG-119hhrg63128/html/CHRG-119hhrg63128.htm |
| HR14 | 2026-01-14 | House | Committee on Science, Space, and Technology | Subcommittee on Research and Technology | House Science | Advancing America’s AI Action Plan |  |  | A member statement naming Anthropic | #/statements | statements:MS7642 | https://www.govinfo.gov/content/pkg/CHRG-119hhrg62455/html/CHRG-119hhrg62455.htm |
| HR15 | 2026-01-21 | House | Committee on the Judiciary | Subcommittee on Oversight | House Judiciary | Embedded Threats: Foreign Ownership, Hidden Hardware, and Licensing Failures in America’s Transportation Systems |  |  | A member statement naming Anthropic | #/statements | statements:MS7641 | https://www.govinfo.gov/content/pkg/CHRG-119hhrg62658/html/CHRG-119hhrg62658.htm |
| HR16 | 2026-01-28 | Senate | Committee on Commerce, Science, and Transportation | Subcommittee on Consumer Protection, Technology, and Data Privacy | Senate Commerce | Fees Rolled on All Summer Long: Examining the Live Entertainment Industry |  |  | A member statement naming Anthropic | #/statements | statements:MS7626 | https://www.govinfo.gov/content/pkg/CHRG-119shrg64113/html/CHRG-119shrg64113.htm |
| HR17 | 2026-03-03 | Senate | Committee on Commerce, Science, and Transportation | Subcommittee on Science, Manufacturing, and Competitiveness | Senate Commerce | Less Hype, More Help: AI that Improves Safety, Productivity, and Care |  |  | A member statement naming Anthropic | #/statements | statements:MS9415 | https://www.govinfo.gov/content/pkg/CHRG-119shrg64384/html/CHRG-119shrg64384.htm |
| HR18 | 2026-03-17 | House | Committee on Homeland Security | Subcommittee on Cybersecurity and Infrastructure Protection | House Homeland Security | DeepSeek and Unitree Robotics: Examining the National Security Risks of PRC Artificial Intelligence, Robotics, and Autonomous Technologies and Building a Secure U.S. Technology Base |  |  | A member statement naming Anthropic | #/statements | statements:MS7631 | https://www.govinfo.gov/content/pkg/CHRG-119hhrg64201/html/CHRG-119hhrg64201.htm |
| HR19 | 2026-04-16 | House | House Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party |  | House China Select | China’s Campaign to Steal America’s AI Edge |  |  | Three member statements naming Anthropic | #/statements | statements:MS1760;statements:MS1762;statements:MS1765 | https://democrats-selectcommitteeontheccp.house.gov/media/press-releases/ranking-member-khanna-and-select-committee-democrats-question-witnesses-during |
| HR20 | 2026-04-30 | Senate | Committee on Armed Services |  | Senate Armed Services | To Receive Testimony on the Department of Defense Budget Request for Fiscal Year 2027 and the Future Years Defense Program |  |  | A member statement naming Anthropic | #/statements | statements:MS9414 | https://www.armed-services.senate.gov/imo/media/doc/04-30-2026_transcript-full.pdf |
| HR21 | 2026-05-13 | Senate | Committee on Armed Services |  | Senate Armed Services | To Receive Testimony on the Department of Energy and National Nuclear Security Administration Atomic Energy Defense Activities in Review of the Defense Authorization Request for Fiscal Year 2027 and the Future Years Nuclear Security Program |  |  | A member statement naming Anthropic | #/statements | statements:MS9412 | https://www.armed-services.senate.gov/imo/media/doc/05-13-2026_full-transcript.pdf |
| HR22 | 2026-05-19 | Senate | Committee on Armed Services | Subcommittee on Energy Threats and Capabilities | Senate Armed Services | To Receive Testimony on the Science and Technology Priorities in Review of the Defense Authorization Request for Fiscal Year 2027 and the Future Years Defense Program |  |  | A member statement naming Anthropic | #/statements | statements:MS9409 | https://www.armed-services.senate.gov/imo/media/doc/05-19-2026_sub-transcript.pdf |
| HR23 | 2026-06-25 | House | Committee on House Administration |  | House Administration | The Congressional Research Service and the Future of AI-Enabled Policy Analysis |  |  | A member statement naming Anthropic | #/statements | statements:MS9416 | https://www.govinfo.gov/content/pkg/CHRG-119hhrg64103/html/CHRG-119hhrg64103.htm |
| HR24 | 2026-06-25 | House | Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party |  | House China Select | China’s Economic Espionage and Subnational Influence in the United States |  |  | A member statement naming Anthropic | #/statements | statements:MS1825 | https://docs.house.gov/meetings/ZS/ZS00/20260625/119385/HHRG-119-ZS00-Transcript-20260625.pdf |
| HR25 | 2026-07-21 | House | House Permanent Select Committee on Intelligence |  | House Intelligence | 25 Years After 9/11: Confronting the Next Generation of Threats | Ben Buchanan | Johns Hopkins University | A witness who advises Anthropic | #/analysis/chairs | house-appearances:C001087 | https://docs.house.gov/meetings/IG/IG00/20260721/119472/HHRG-119-IG00-Wstate-BuchananB-20260721.pdf |
| HR26 | 2026-12-03 | Senate | Committee on Banking, Housing, and Urban Affairs |  | Senate Banking | Protecting America’s AI Advantage: Oversight of U.S. Export Controls | Jensen Huang | NVIDIA | Senators who spoke, with gifts | #/analysis/hearing | chips-events:E55;banking-hearing:* | https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls |
| HR27 | 2026-12-17 | Senate | Committee on Banking, Housing, and Urban Affairs |  | Senate Banking | Oversight of U.S. Export Controls | Howard Lutnick | Department of Commerce | Senators who spoke, with gifts | analysis/lutnick-hearing.html |  | https://www.banking.senate.gov/hearings/oversight-of-u-s-export-controls |
