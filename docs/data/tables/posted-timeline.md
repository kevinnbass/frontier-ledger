# The gifts and the acts, by date

Table `posted-timeline` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One month of one set: employees' gifts, chain ads and dated events.

- Rows: 91
- CSV: [posted-timeline.csv](posted-timeline.csv)
- Key: `set`, `month`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| set | id | Key of the set of cards posted on X that this row belongs to (one person per set); several keys are joined by a comma and a space. |
| month | month | The calendar month the row counts, as YYYY-MM. |
| employee_gifts_usd | usd | Employees' gifts in the month, as filed. |
| employee_gifts | integer | Number of employees' gifts in the month. |
| chain_ads_usd | usd | Ads dated in the month by the one committee of this set that received gifts from Public First Action, as filed; that committee's spending, not money shown to come from Public First Action or Anthropic. |
| events | string | Dated events in the month, in the site's words. |

## Rows

All 91 rows.

| set | month | employee_gifts_usd | employee_gifts | chain_ads_usd | events |
| --- | --- | --- | --- | --- | --- |
| ossoff | 2025-12 | 25.00 | 1 | 0.00 |  |
| ossoff | 2026-01 | 15.00 | 1 | 0.00 |  |
| ossoff | 2026-05 | 100000.00 | 6 | 0.00 |  |
| ossoff | 2026-06 | 12099.00 | 4 | 0.00 | 2026-06 ANTHROPIC: Anthropic CEO Dario Amodei signed an open letter on DNA screening safeguards (Saved public page) \| 2026-06-24 LETTER: Ossoff cited the open letter when Ossoff asked White House science director Michael Kratsios about stronger DNA screening safeguards (Saved public page) |
| ossoff | 2026-07 | 74000.00 | 7 | 0.00 |  |
| ossoff | 2026-08 | 3500.00 | 1 | 0.00 |  |
| ossoff | 2026-09 | 29000.00 | 3 | 0.00 |  |
| elsayed | 2025-09 | 50.00 | 1 | 0.00 |  |
| elsayed | 2025-10 | 50.00 | 1 | 0.00 |  |
| elsayed | 2025-11 | 50.00 | 1 | 0.00 |  |
| elsayed | 2026-05 | 250.00 | 1 | 0.00 |  |
| elsayed | 2026-07 | 21250.00 | 7 | 0.00 |  |
| elsayed | 2026-08 | 7100.00 | 3 | 0.00 |  |
| elsayed | 2026-09 | 87800.00 | 3 | 0.00 | 2026-09-09 PRESS: The Washington Examiner reported that El-Sayed “called for a pause in developing artificial intelligence after several AI researchers from Anthropic warned there is a possibility the technology could go rogue” (Saved public page) |
| elsayed | 2026-10 | 68550.00 | 15 | 0.00 |  |
| warner | 2025-10 | 29000.00 | 5 | 0.00 | 2025-10-09 COSPONSOR: Warner joins the Kids Online Safety Act (S. 1748) as a cosponsor (Congress.gov, S. 1748, https://www.congress.gov/bill/119th-congress/senate-bill/1748) \| 2025-10-28 COSPONSOR: Warner co-introduces the GUARD Act (S. 3062) as an original cosponsor (Congress.gov, S. 3062, https://www.congress.gov/bill/119th-congress/senate-bill/3062) |
| warner | 2025-11 | 0.00 | 0 | 0.00 | 2025-11-05 COSPONSOR: Warner co-introduces the AI-Related Job Impacts Clarity Act (S. 3108) as an original cosponsor (Congress.gov, S. 3108, https://www.congress.gov/bill/119th-congress/senate-bill/3108) |
| warner | 2025-12 | 0.00 | 0 | 0.00 | 2025-12-16 BILL: Warner introduces the Investing in American Workers Act (S. 3489) (Congress.gov, S. 3489, https://www.congress.gov/bill/119th-congress/senate-bill/3489) |
| warner | 2026-02 | 5000.00 | 1 | 0.00 |  |
| warner | 2026-03 | 0.00 | 0 | 0.00 | 2026-03-11 BILL: Warner introduces the Economy of the Future Commission Act (S. 4046), a commission on AI’s effects on jobs (Congress.gov, S. 4046, https://www.congress.gov/bill/119th-congress/senate-bill/4046) |
| warner | 2026-04 | 0.00 | 0 | 0.00 | 2026-04-20 LOBBYING: A report for Anthropic names a bill Warner sponsored (S. 4046) (Lobbying report, https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/) \| 2026-04-30 BILL: Warner introduces the Workforce Transparency Act; Warner’s office lists nine supporters (Saved public page) |
| warner | 2026-05 | 35000.00 | 10 | 0.00 |  |
| warner | 2026-06 | 60500.00 | 8 | 0.00 | 2026-06-10 BILL: Warner introduces the Combat Emerging Threats to Critical Infrastructure Act (S. 4728) (Congress.gov, S. 4728, https://www.congress.gov/bill/119th-congress/senate-bill/4728) \| 2026-06-24 LOBBYISTS: Lobbyists named for Anthropic, Avenue Solutions: $2,000 (LD-203 report, https://lda.gov/filings/public/contribution/b030ac64-ec03-4ba4-915c-8deda99a9aaa/print/) \| 2026-06-29 DRAFT: Warner releases a draft of the AI AGENT Act (S. 5051) (Saved public page) |
| warner | 2026-07 | 0.00 | 0 | 0.00 | 2026-07-07 PAC: Anthropic’s PAC: $2,500 (AnthroPAC’s FEC report, https://docquery.fec.gov/cgi-bin/forms/C00946111/2007147/) \| 2026-07-20 LOBBYING: A report for Anthropic names three bills Warner sponsored (S. 4046, S. 4476, S. 4728) and two Warner cosponsored (S. 3062, S. 3108) (Lobbying report, https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/) \| 2026-07-21 to 2026-09-29 FLOOR: On the Senate floor Warner cites Anthropic’s Mythos model (Congressional Record) \| 2026-07-21 BILL: Warner introduces five AI bills, among them the Secure A.I. Development Act (S. 5061) and the AI AGENT Act (S. 5051); that day Warner cites Anthropic’s Mythos on the Senate floor (Congress.gov, S. 5051, https://www.congress.gov/bill/119th-congress/senate-bill/5051) |
| warner | 2026-08 | 3500.00 | 1 | 0.00 | 2026-08-06 BILL: Warner introduces the FAIRR Act (S. 5358) (Congress.gov, S. 5358, https://www.congress.gov/bill/119th-congress/senate-bill/5358) |
| warner | 2026-09 | 0.00 | 0 | 0.00 | 2026-09 CONTACT: Warner’s spokesperson confirms Warner spoke with Dario Amodei and Sam Altman (Saved public page) \| 2026-09-29 BILL: Warner introduces the Artificial Intelligence Risk Management and Security Act (S. 5576); that day, citing Anthropic’s Mythos on the Senate floor, Warner asks the Senate to pass it (Congress.gov, S. 5576, https://www.congress.gov/bill/119th-congress/senate-bill/5576) |
| warner | 2026-10 | 0.00 | 0 | 0.00 | 2026-10-05 REFUND: The campaign gives back $3,500 of the Aug. 6 gift (FEC report 2039443, https://docquery.fec.gov/cgi-bin/forms/C00438713/2039443/) \| 2026-10-20 LOBBYING: A report for Anthropic names two bills Warner sponsored (S. 5051, S. 5061) and two Warner cosponsored (S. 1748, S. 3062) (Lobbying report, https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/) \| 2026-10-23 PILOT: Warner’s office and Anthropic launch a free Claude pilot (Saved public page) \| 2026-10-29 to 2026-11-24 POSTS: Warner posts seven times pressing Warner’s AI legislation (Posts on X, https://x.com/MarkWarner/status/2115908592163581979) |
| warner | 2026-11 | 0.00 | 0 | 0.00 | 2026-11-19 SHARES: Anthropic’s shares begin trading (Post on X, https://x.com/MarkWarner/status/2123495864971010214) \| 2026-11-19 BILL: Warner introduces the AUDIT AI Act (S. 5785), for SEC rules on public companies’ use of AI; that day Warner posts “I’m introducing another bipartisan bill to help manage the risks around AI.” (Congress.gov, S. 5785, https://www.congress.gov/bill/119th-congress/senate-bill/5785) |
| ricketts | 2025-05 | 0.00 | 0 | 0.00 | 2025-05-13 COSPONSOR: Ricketts co-introduces the Dismantling Ideological Policies for Semiconductors and Science Act (S. 1745) as an original cosponsor (Congress.gov, S. 1745, https://www.congress.gov/bill/119th-congress/senate-bill/1745) |
| ricketts | 2025-06 | 0.00 | 0 | 0.00 | 2025-06-11 COSPONSOR: Ricketts joins the Kids Online Safety Act (S. 1748) as a cosponsor (Congress.gov, S. 1748, https://www.congress.gov/bill/119th-congress/senate-bill/1748) |
| ricketts | 2025-10 | 0.00 | 0 | 0.00 | 2025-10-30 COSPONSOR: Ricketts joins the Chip Security Act (S. 1705) as a cosponsor (Congress.gov, S. 1705, https://www.congress.gov/bill/119th-congress/senate-bill/1705) |
| ricketts | 2025-12 | 0.00 | 0 | 0.00 | 2025-12-02 HEARING: At the subcommittee hearing Ricketts chairs, Anthropic’s head of national-security policy testifies and Ricketts announces that Ricketts and Sen. Coons plan to introduce the SAFE Chips Act (Saved public page) \| 2025-12-04 BILL: Ricketts introduces the SAFE Chips Act (S. 3374) (Congress.gov, S. 3374, https://www.congress.gov/bill/119th-congress/senate-bill/3374) |
| ricketts | 2026-02 | 0.00 | 0 | 262625.00 | 2026-02-12 ANTHROPIC: Anthropic announces $20 million for Public First Action (Anthropic’s announcement) \| 2026-02-13 ADS: Defending Our Values PAC runs its first ads: $262,625, for Ricketts (FEC reports of the committee) |
| ricketts | 2026-03 | 0.00 | 0 | 0.00 | 2026-03-05 COSPONSOR: Ricketts joins the GUARD Act (S. 3062) as a cosponsor (Congress.gov, S. 3062, https://www.congress.gov/bill/119th-congress/senate-bill/3062) |
| ricketts | 2026-04 | 0.00 | 0 | 0.00 | 2026-04-13 BILL: Ricketts introduces the MATCH Act (S. 4281) (Congress.gov, S. 4281, https://www.congress.gov/bill/119th-congress/senate-bill/4281) \| 2026-04-19 to 2026-04-20 LOBBYING: Two reports for Anthropic, its own and Aquia Group’s, name the AI OVERWATCH Act by its House number (H.R. 6875); the Senate bill (S. 4456) is not yet introduced (Lobbying report, https://lda.gov/filings/public/filing/342832c2-08e4-49cf-99d3-8c0a79549a6c/print/) \| 2026-04-30 COSPONSOR: Ricketts co-introduces the AI OVERWATCH Act (S. 4456) as an original cosponsor (Congress.gov, S. 4456, https://www.congress.gov/bill/119th-congress/senate-bill/4456) |
| ricketts | 2026-05 | 21000.00 | 3 | 0.00 |  |
| ricketts | 2026-06 | 79000.00 | 7 | 0.00 | 2026-06-30 LOBBYIST: A lobbyist named for Anthropic, Fierce Gov. Relations: $1,000 (LD-203 report, https://lda.gov/filings/public/contribution/9f9a7181-d985-49f4-b7b1-5bfdb547b5e7/print/) |
| ricketts | 2026-07 | 25500.00 | 3 | 0.00 | 2026-07-19 LOBBYING: A report Aquia Group filed for Anthropic names a bill Ricketts cosponsored (S. 4456); it names S. 4456 only by its House number (H.R. 6875) (Lobbying report, https://lda.gov/filings/public/filing/eae91755-71b5-4876-89fa-b65a1e0fb75a/print/) \| 2026-07-20 LOBBYING: A report Fierce Gov. Relations filed for Anthropic names a bill Ricketts sponsored (S. 4281) and two Ricketts cosponsored (S. 1705, S. 4456) (Lobbying report, https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/) \| 2026-07-20 LOBBYING: A report Anthropic filed names a bill Ricketts sponsored (S. 4281) and three Ricketts cosponsored (S. 1705, S. 3062, S. 4456); it names S. 4281 and S. 4456 only by their House numbers (H.R. 8170, H.R. 6875) (Lobbying report, https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/) \| 2026-07-21 ANTHROPIC: Anthropic announces $20 million more for Public First Action (Anthropic’s announcement) |
| ricketts | 2026-08 | 8500.00 | 1 | 0.00 |  |
| ricketts | 2026-09 | 0.00 | 0 | 0.00 | 2026-09-17 COSPONSOR: Ricketts joins the Ratepayer Protection Act (S. 5028) as a cosponsor (Congress.gov, S. 5028, https://www.congress.gov/bill/119th-congress/senate-bill/5028) \| 2026-09-25 PAC: Anthropic’s PAC reports giving: $2,000 (AnthroPAC’s FEC report, https://docquery.fec.gov/cgi-bin/forms/C00946111/2031402/) |
| ricketts | 2026-10 | 100500.00 | 2 | 0.00 | 2026-10-18 LOBBYING: A report Aquia Group filed for Anthropic names a bill Ricketts sponsored (S. 4281) and two Ricketts cosponsored (S. 1705, S. 4456); it names S. 4456 only by its House number (H.R. 6875) (Lobbying report, https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/) \| 2026-10-20 LOBBYING: A report Fierce Gov. Relations filed for Anthropic names a bill Ricketts sponsored (S. 4281) and two Ricketts cosponsored (S. 1705, S. 4456) (Lobbying report, https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/) \| 2026-10-20 LOBBYING: A report Anthropic filed names a bill Ricketts sponsored (S. 4281) and five Ricketts cosponsored (S. 1705, S. 1748, S. 3062, S. 4456, S. 5028); it names S. 4456 only by its House number (H.R. 6875) (Lobbying report, https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/) |
| ricketts | 2026-11 | 0.00 | 0 | 0.00 | 2026-11-03 ELECTION: Re-elected to the Senate (State election office page (saved)) \| 2026-11-09 to 2026-11-17 POSTS: Ricketts posts six times pressing Ricketts’s MATCH Act (Posts on X, https://x.com/SenatorRicketts/status/2119933262009123274) |
| wiener | 2023-06 | 3300.00 | 1 | 0.00 |  |
| wiener | 2024-10 | 0.00 | 0 | 0.00 | 2024-10-30 LOBBYING: Anthropic’s California report for 2024 Q3 names SB 1047 (California lobbying report 2977335, https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2977335&amendid=0) |
| wiener | 2025-01 | 0.00 | 0 | 0.00 | 2025-01-07 BILL: SB 53 is introduced (California bill record, https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB53) \| 2025-01-07 LOBBYING: Anthropic registers to lobby in California for the 2025–26 session (California registration 3003751, https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3003751&amendid=0) |
| wiener | 2025-04 | 0.00 | 0 | 0.00 | 2025-04-28 LOBBYING: Anthropic’s California report for 2025 Q1 names SB 53 (California lobbying report 3038933, https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3038933&amendid=0) \| 2025-04-28 LOBBYING: Anthropic reports $25,000 paid to its Sacramento firm (California lobbying report 3038933, https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3038933&amendid=0) |
| wiener | 2025-07 | 0.00 | 0 | 0.00 | 2025-07-08 BILL: SB 53 is first amended in the Assembly (one of seven amendments) (California bill page (saved)) \| 2025-07-29 LOBBYING: Anthropic reports $37,500 paid to its Sacramento firm (California lobbying report 3065514, https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3065514&amendid=0) |
| wiener | 2025-09 | 0.00 | 0 | 0.00 | 2025-09-29 BILL: The governor signs SB 53 (California bill record, https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB53) |
| wiener | 2025-10 | 58450.00 | 20 | 0.00 | 2025-10-30 LOBBYING: Anthropic reports $37,500 paid to its Sacramento firm (California lobbying report 3090417, https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3090417&amendid=0) |
| wiener | 2025-11 | 7000.00 | 2 | 0.00 |  |
| wiener | 2025-12 | 33500.00 | 11 | 0.00 |  |
| wiener | 2026-01 | 500.00 | 1 | 0.00 | 2026-01-30 LOBBYING: Anthropic reports $37,500 paid to its Sacramento firm (California lobbying report 3110194, https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3110194&amendid=0) |
| wiener | 2026-02 | 0.00 | 0 | 0.00 | 2026-02-12 ANTHROPIC: Anthropic announces $20,000,000 for Public First Action (Anthropic’s announcement, https://www.anthropic.com/news/donate-public-first-action) |
| wiener | 2026-03 | 7000.00 | 2 | 135547.99 |  |
| wiener | 2026-04 | 2500.00 | 1 | 281961.68 | 2026-04-13 SUPER PAC: Public First Action gives Abundant Future $500,000 (FEC report 2011820, https://docquery.fec.gov/cgi-bin/forms/C00922229/2011820/) \| 2026-04-30 LOBBYING: Anthropic reports $37,500 paid to its Sacramento firm (California lobbying report 3145971, https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3145971&amendid=0) |
| wiener | 2026-05 | 62750.00 | 20 | 470002.07 |  |
| wiener | 2026-06 | 25499.00 | 8 | 0.00 |  |
| wiener | 2026-07 | 500.00 | 1 | 0.00 | 2026-07-21 ANTHROPIC: Anthropic announces $20,000,000 for Public First Action (Anthropic’s announcement, https://www.anthropic.com/news/donation-public-first-action) \| 2026-07-30 LOBBYING: Anthropic reports $42,500 paid to its Sacramento firm (California lobbying report 3177089, https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3177089&amendid=0) |
| wiener | 2026-08 | 3500.00 | 1 | 236689.07 | 2026-08-10 SUPER PAC: Public First Action gives Abundant Future $1,000,000 (FEC report 2047581, https://docquery.fec.gov/cgi-bin/forms/C00922229/2047581/) |
| wiener | 2026-09 | 1000.00 | 2 | 1483221.10 | 2026-09-16 SUPER PAC: Public First Action gives Abundant Future $2,000,000 (FEC report 2047581, https://docquery.fec.gov/cgi-bin/forms/C00922229/2047581/) |
| wiener | 2026-10 | 9000.00 | 6 | 2116106.60 |  |
| becerra | 2025-04 | 0.00 | 0 | 0.00 | 2025-04-17 CAMPAIGN: First late-contribution report of Becerra’s committee filed (CAL-ACCESS) |
| becerra | 2026-04 | 100.00 | 1 | 0.00 | 2026-04-12 PRESS: Eric Swalwell leaves the race (Inside Political Money) |
| becerra | 2026-05 | 299400.00 | 12 | 0.00 |  |
| becerra | 2026-06 | 210200.00 | 6 | 0.00 | 2026-06-02 ELECTION: Primary: first of the field (California Secretary of State) |
| becerra | 2026-07 | 318600.00 | 12 | 0.00 | 2026-07-10 ELECTION: Primary results certified (California Secretary of State) |
| becerra | 2026-09 | 16000.00 | 2 | 0.00 | 2026-09-08 STATEMENT: “It is time to put guardrails on AI” (The Sacramento Bee) \| 2026-09-18 STATEMENT: Campaign: “California cannot accept technology that poses catastrophic risks” (CalMatters) \| 2026-09-30 CAMPAIGN: CNN debate with Hilton: AI and data centers discussed (Los Angeles Times) |
| becerra | 2026-11 | 0.00 | 0 | 0.00 | 2026-11-03 ELECTION: General election (California Secretary of State) |
| kreiss-tomkins | 2026-02 | 202000.00 | 4 | 0.00 | 2026-02-02 CAMPAIGN: First gift on file (Kreiss-Tomkins entered the race in February) (APOC export: earliest income row of the campaign’s Thirty Day Primary report) |
| kreiss-tomkins | 2026-03 | 70000.00 | 1 | 0.00 |  |
| kreiss-tomkins | 2026-05 | 100000.00 | 1 | 0.00 |  |
| kreiss-tomkins | 2026-06 | 0.00 | 0 | 0.00 | 2026-06-01 CAMPAIGN: Declaration of candidacy fee paid (APOC export expenditure row: Alaska Division of Elections, "Declaration of Candidacy filing fee") |
| kreiss-tomkins | 2026-07 | 0.00 | 0 | 0.00 | 2026-07-23 CAMPAIGN: Campaign release: platform on data centers and AI (Saved public page) \| 2026-07-24 STATEMENT: Reports $1.8 million; statement against data centers until the Legislature passes rules (Anchorage Daily News, republished by Alaska Public Media, July 24, 2026) \| 2026-07-29 DONOR’S OP-ED: Drake Thomas’s op-ed, Anchorage Daily News (Saved public page) |
| kreiss-tomkins | 2026-08 | 0.00 | 0 | 0.00 | 2026-08-03 STATEMENT: Interview: “I think I'm going to avoid support from any other Anthropic employees” (Anchorage Press, Aug. 3, 2026) \| 2026-08-12 OP-ED: Kreiss-Tomkins’s op-ed, Anchorage Daily News (Saved public page) \| 2026-08-18 ELECTION: Primary: first of 17, 22.52%; contribution-limits initiative passes, 72.20% (Division of Elections, official primary summary) |
| kreiss-tomkins | 2026-09 | 0.00 | 0 | 0.00 | 2026-09-24 PRESS: San Francisco Standard: AI-safety donors gave Kreiss-Tomkins more than $650,000 (The San Francisco Standard, Sept. 24, 2026) |
| kreiss-tomkins | 2026-10 | 0.00 | 0 | 0.00 | 2026-10-27 ENDORSEMENT: Sen. Lisa Murkowski endorses Kreiss-Tomkins (Alaska's News Source) |
| kreiss-tomkins | 2026-11 | 0.00 | 0 | 0.00 | 2026-11-03 ELECTION: Elected governor, 51.09% in the first round (Division of Elections, official general summary) |
| britt | 2023-05 | 0.00 | 0 | 0.00 | 2023-05-03 LOBBYIST: A lobbyist named for Anthropic, Aquia Group: $250 (LD-203 report, https://lda.gov/filings/public/contribution/e4dffe2a-dc68-487a-8527-63c698ed6b46/print/) |
| britt | 2023-06 | 0.00 | 0 | 0.00 | 2023-06-02 LOBBYIST: A lobbyist named for Anthropic, Aquia Group: $3,050 (LD-203 report, https://lda.gov/filings/public/contribution/e4dffe2a-dc68-487a-8527-63c698ed6b46/print/) |
| britt | 2024-03 | 0.00 | 0 | 0.00 | 2024-03-29 LOBBYIST: A lobbyist named for Anthropic, Aquia Group: $1,000 (LD-203 report, https://lda.gov/filings/public/contribution/96699f26-76be-4d92-b4e8-e60f0da600c8/print/) |
| britt | 2025-06 | 0.00 | 0 | 0.00 | 2025-06-02 LOBBYIST: A lobbyist named for Anthropic, Aquia Group: $1,000 (LD-203 report, https://lda.gov/filings/public/contribution/907c5b82-5384-476f-a7d9-05b47de7dee4/print/) |
| britt | 2025-07 | 0.00 | 0 | 0.00 | 2025-07-31 COSPONSOR: Britt joins the Kids Online Safety Act (S. 1748) as a cosponsor (Congress.gov, S. 1748, https://www.congress.gov/bill/119th-congress/senate-bill/1748) |
| britt | 2025-10 | 0.00 | 0 | 0.00 | 2025-10-28 COSPONSOR: Britt is an original cosponsor of the GUARD Act (S. 3062) (Congress.gov, S. 3062, https://www.congress.gov/bill/119th-congress/senate-bill/3062) \| 2025-10-29 STATEMENT: At the GUARD Act’s launch Britt presses for its passage: “And if the United States Senate and the U.S. House of Representatives can’t come together on this, what can we come together on?” (Saved public page) |
| britt | 2025-11 | 0.00 | 0 | 0.00 | 2025-11-04 LOBBYISTS: Lobbyists named for Anthropic, Fierce Gov. Relations: $4,000 (LD-203 report, https://lda.gov/filings/public/contribution/06ea476c-c8df-400a-ad7b-a0f806e92cd9/print/) |
| britt | 2025-12 | 0.00 | 0 | 0.00 | 2025-12-16 LETTER: Britt’s office announces letters Britt and three other senators sent to eight AI companies, Anthropic among them (“OpenAI, Microsoft, Google, Anthropic, Meta, Luka, Character.AI, and xAI”), asking for “commitments to timely, consistent disclosures” (Saved public page) \| 2025-12-31 LOBBYIST: A lobbyist named for Anthropic, Fierce Gov. Relations: $1,000 (LD-203 report, https://lda.gov/filings/public/contribution/7f847372-b4f3-44a1-806f-d50919a52a64/print/) |
| britt | 2026-03 | 7000.00 | 1 | 0.00 |  |
| britt | 2026-04 | 0.00 | 0 | 0.00 | 2026-04-30 STATEMENT: Britt’s office publishes the remarks Britt gave before the Judiciary Committee voted on the GUARD Act: “We know they could put up those guardrails.” (Saved public page) |
| britt | 2026-06 | 0.00 | 0 | 0.00 | 2026-06-30 LOBBYIST: A lobbyist named for Anthropic, Fierce Gov. Relations: $1,000 (LD-203 report, https://lda.gov/filings/public/contribution/6800b722-3478-47ca-a7a2-d88bac90f179/print/) |
| britt | 2026-07 | 15000.00 | 3 | 0.00 | 2026-07-20 LOBBYING: A report Anthropic filed names two of the bills here: one Britt cosponsored (S. 3062) and the MATCH Act (S. 4281), the latter only by its House companion bill (H.R. 8170); Britt joined S. 4281 on Sept. 14 (Lobbying report, https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/) \| 2026-07-20 LOBBYING: A report Fierce Gov. Relations filed for Anthropic names a bill Britt cosponsored (S. 4281); Britt joined it on Sept. 14 (Lobbying report, https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/) |
| britt | 2026-09 | 47500.00 | 6 | 0.00 | 2026-09-14 COSPONSOR: Britt joins the MATCH Act (S. 4281) as a cosponsor (Congress.gov, S. 4281, https://www.congress.gov/bill/119th-congress/senate-bill/4281) \| 2026-09-23 COSPONSOR: Britt joins the Ratepayer Protection Act (S. 5028) as a cosponsor (Congress.gov, S. 5028, https://www.congress.gov/bill/119th-congress/senate-bill/5028) \| 2026-09-23 COSPONSOR: Britt is an original cosponsor of the AI Systems Transparency Act (S. 5471) (Congress.gov, S. 5471, https://www.congress.gov/bill/119th-congress/senate-bill/5471) \| 2026-09-24 STATEMENT: Britt urges passage of the Ratepayer Protection Act: “No family, business, or ratepayer in Alabama should subsidize data centers.” (Saved public page) \| 2026-09-25 PAC: Anthropic’s PAC: $3,500 (AnthroPAC’s FEC report, https://docquery.fec.gov/cgi-bin/forms/C00946111/2031402/) \| 2026-09-28 RELEASE: Britt announces the AI Systems Transparency Act; Britt’s office says it “builds upon several letters that Senators Britt, Coons, Lankford and Schatz sent in December 2025 to OpenAI, Microsoft, Google, Anthropic, Meta, Luka, Character.AI, and xAI” (Saved public page) \| 2026-09-30 VOTE: Britt votes Yea on cloture on the motion to proceed to the House’s Ratepayer Protection Act (H.R. 9340); cloture is rejected, 57–43 (Senate roll call (saved page)) |
| britt | 2026-10 | 2500.00 | 1 | 0.00 | 2026-10-18 LOBBYING: A report Aquia Group filed for Anthropic names a bill Britt cosponsored (S. 4281) (Lobbying report, https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/) \| 2026-10-20 LOBBYING: A report Fierce Gov. Relations filed for Anthropic names a bill Britt cosponsored (S. 4281) (Lobbying report, https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/) \| 2026-10-20 LOBBYING: A report Anthropic filed names four bills Britt cosponsored (S. 1748, S. 3062, S. 4281, S. 5028); it also names the Ratepayer Protection Act’s House version (H.R. 9340) (Lobbying report, https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/) |
