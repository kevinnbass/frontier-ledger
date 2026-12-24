# The largest employers, and donors by kind of employer

Table `posted-employers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One employer, or one kind of employer, among the gifts to a set's committees, as the filings write it.

- Rows: 105
- CSV: [posted-employers.csv](posted-employers.csv)
- Key: `set`, `kind`, `employer_as_written`, `origin`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| set | id | Key of the set of cards posted on X that this row belongs to (one person per set); several keys are joined by a comma and a space. |
| filings_of | string | The committee whose filings the row counts. |
| kind | string | Kind of row: employer, Anthropic as written, or kind of employer. |
| rank | integer | Rank of the employer by amount. |
| employer_as_written | string | The employer as the filings write it. |
| amount_usd | usd | Itemized gifts by people with this employer to the committee, as filed. |
| people | integer | Number of people. |
| share_of_itemized_gifts | string | Share of the committee's itemized gifts, with a percent sign. |
| origin | string | The research file, and line where given, from which the site read this row (a path in the research record, not an address on this site). |

## Rows

All 105 rows.

| set | filings_of | kind | rank | employer_as_written | amount_usd | people | share_of_itemized_gifts | origin |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ossoff | JON OSSOFF FOR SENATE | employer | 1 | GOOGLE | 78735.26 | 87 | 0.16% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:11 |
| ossoff | JON OSSOFF FOR SENATE | employer | 2 | EMORY UNIVERSITY | 72933.06 | 133 | 0.14% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:12 |
| ossoff | JON OSSOFF FOR SENATE | employer | 3 | APPLE | 49270.84 | 45 | 0.10% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:13 |
| ossoff | JON OSSOFF FOR SENATE | employer | 4 | COX ENTERPRISES | 37891.00 | 31 | 0.08% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:14 |
| ossoff | JON OSSOFF FOR SENATE | employer | 5 | UNIVERSITY OF GEORGIA | 30556.90 | 73 | 0.06% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:15 |
| ossoff | JON OSSOFF FOR SENATE | employer | 6 | STANFORD UNIVERSITY | 26351.74 | 43 | 0.05% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:16 |
| ossoff | OSSOFF VICTORY FUND | employer | 1 | ANTHROPIC | 212999.00 | 16 | 1.00% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:504 |
| ossoff | OSSOFF VICTORY FUND | employer | 2 | DOUGLAS LONDON P C | 163000.00 | 6 | 0.77% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:505 |
| ossoff | OSSOFF VICTORY FUND | employer | 3 | PAJCIC PAJCIC | 118600.00 | 2 | 0.56% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:506 |
| ossoff | OSSOFF VICTORY FUND | employer | 4 | TRIUMVIRATE ENVIRONMENTAL | 107000.00 | 1 | 0.50% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:507 |
| ossoff | OSSOFF VICTORY FUND | employer | 5 | BARD GRADUATE CENTER | 100000.00 | 1 | 0.47% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:508 |
| ossoff | OSSOFF VICTORY FUND | employer | 6 | SCHMIDT FUTURES | 100000.00 | 1 | 0.47% | research/money-trace-20261126/dossier-ossoff/SUMMARY.txt:509 |
| elsayed | ABDUL FOR MICHIGAN VICTORY FUND | employer | 1 | MEI | 203750.00 | 3 | 1.20% | research/money-trace-20261126/filings/C00958066/ (2039582.fec, 2039597.fec, 2058240.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR MICHIGAN VICTORY FUND | employer | 2 | NVIDIA | 129800.00 | 8 | 0.76% | research/money-trace-20261126/filings/C00958066/ (2039582.fec, 2039597.fec, 2058240.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR MICHIGAN VICTORY FUND | employer | 3 | ANTHROPIC | 126800.00 | 4 | 0.74% | research/money-trace-20261126/filings/C00958066/ (2039582.fec, 2039597.fec, 2058240.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR MICHIGAN VICTORY FUND | employer | 4 | APPLE | 117050.00 | 24 | 0.69% | research/money-trace-20261126/filings/C00958066/ (2039582.fec, 2039597.fec, 2058240.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR MICHIGAN VICTORY FUND | employer | 5 | DREAMPAK | 115000.00 | 3 | 0.67% | research/money-trace-20261126/filings/C00958066/ (2039582.fec, 2039597.fec, 2058240.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR MICHIGAN VICTORY FUND | employer | 6 | EVERCORE | 114000.00 | 1 | 0.67% | research/money-trace-20261126/filings/C00958066/ (2039582.fec, 2039597.fec, 2058240.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR MICHIGAN VICTORY FUND | Anthropic as written |  | ANTHROPIC | 126800.00 | 4 | 0.74% | research/money-trace-20261126/filings/C00958066/ (2039582.fec, 2039597.fec, 2058240.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR MICHIGAN VICTORY FUND | Anthropic as written |  | ANTHROPIC PBC | 12000.00 | 1 | 0.07% | research/money-trace-20261126/filings/C00958066/ (2039582.fec, 2039597.fec, 2058240.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR MICHIGAN VICTORY FUND | Anthropic as written |  | ANTHROPIC, PBC | 6000.00 | 1 | 0.04% | research/money-trace-20261126/filings/C00958066/ (2039582.fec, 2039597.fec, 2058240.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR U.S. SENATE | employer | 1 | UNIVERSITY OF MICHIGAN | 181427.17 | 264 | 0.51% | research/money-trace-20261126/filings/C00902668/ (2005714.fec, 2005716.fec, 2005717.fec, 2005719.fec, 2026985.fec, 2027035.fec, 2058153.fec, 2058267.fec, 2059205.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR U.S. SENATE | employer | 2 | GOOGLE | 138789.55 | 145 | 0.39% | research/money-trace-20261126/filings/C00902668/ (2005714.fec, 2005716.fec, 2005717.fec, 2005719.fec, 2026985.fec, 2027035.fec, 2058153.fec, 2058267.fec, 2059205.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR U.S. SENATE | employer | 3 | HENRY FORD HEALTH | 100886.40 | 69 | 0.29% | research/money-trace-20261126/filings/C00902668/ (2005714.fec, 2005716.fec, 2005717.fec, 2005719.fec, 2026985.fec, 2027035.fec, 2058153.fec, 2058267.fec, 2059205.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR U.S. SENATE | employer | 4 | APPLE | 80373.09 | 65 | 0.23% | research/money-trace-20261126/filings/C00902668/ (2005714.fec, 2005716.fec, 2005717.fec, 2005719.fec, 2026985.fec, 2027035.fec, 2058153.fec, 2058267.fec, 2059205.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR U.S. SENATE | employer | 5 | NVIDIA | 77839.85 | 39 | 0.22% | research/money-trace-20261126/filings/C00902668/ (2005714.fec, 2005716.fec, 2005717.fec, 2005719.fec, 2026985.fec, 2027035.fec, 2058153.fec, 2058267.fec, 2059205.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR U.S. SENATE | employer | 6 | MICROSOFT | 75925.91 | 66 | 0.22% | research/money-trace-20261126/filings/C00902668/ (2005714.fec, 2005716.fec, 2005717.fec, 2005719.fec, 2026985.fec, 2027035.fec, 2058153.fec, 2058267.fec, 2059205.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR U.S. SENATE | Anthropic as written |  | ANTHROPIC | 28150.00 | 11 | 0.08% | research/money-trace-20261126/filings/C00902668/ (2005714.fec, 2005716.fec, 2005717.fec, 2005719.fec, 2026985.fec, 2027035.fec, 2058153.fec, 2058267.fec, 2059205.fec: SA11AI lines of individuals, summed) |
| elsayed | ABDUL FOR U.S. SENATE | Anthropic as written |  | ANTHROPIC PBC | 12000.00 | 4 | 0.03% | research/money-trace-20261126/filings/C00902668/ (2005714.fec, 2005716.fec, 2005717.fec, 2005719.fec, 2026985.fec, 2027035.fec, 2058153.fec, 2058267.fec, 2059205.fec: SA11AI lines of individuals, summed) |
| warner | FRIENDS OF MARK WARNER | employer | 1 | GOLDMAN SACHS | 81000.00 | 23 | 1.10% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:12 |
| warner | FRIENDS OF MARK WARNER | employer | 2 | AT T | 71750.00 | 56 | 0.98% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:13 |
| warner | FRIENDS OF MARK WARNER | employer | 3 | ANTHROPIC | 59500.00 | 9 | 0.81% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:14 |
| warner | FRIENDS OF MARK WARNER | employer | 4 | KOHLBERG KRAVIS ROBERTS | 52500.00 | 8 | 0.71% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:15 |
| warner | FRIENDS OF MARK WARNER | employer | 5 | APOLLO GLOBAL MANAGEMENT | 45000.00 | 16 | 0.61% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:16 |
| warner | FRIENDS OF MARK WARNER | employer | 6 | UNITED AIRLINES | 44200.00 | 31 | 0.60% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:17 |
| warner | MARK WARNER VICTORY FUND | employer | 1 | CORNING | 77000.00 | 23 | 1.02% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:54 |
| warner | MARK WARNER VICTORY FUND | employer | 2 | MICROSOFT | 56750.00 | 33 | 0.76% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:55 |
| warner | MARK WARNER VICTORY FUND | employer | 3 | ANTHROPIC | 50000.00 | 5 | 0.67% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:56 |
| warner | MARK WARNER VICTORY FUND | employer | 4 | GOOGLE | 48500.00 | 6 | 0.65% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:57 |
| warner | MARK WARNER VICTORY FUND | employer | 5 | HAVELI INVESTMENTS | 44000.00 | 16 | 0.59% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:58 |
| warner | MARK WARNER VICTORY FUND | employer | 6 | BROADCOM | 43500.00 | 10 | 0.58% | research/money-trace-20261126/dossier-warner/SUMMARY.txt:59 |
| ricketts | PETE RICKETTS FOR SENATE | employer | 1 | PEARSON ASSOCIATES | 118900.96 | 68 | 4.40% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:9 |
| ricketts | PETE RICKETTS FOR SENATE | employer | 2 | HOLTZMAN VOGEL | 38300.00 | 12 | 1.42% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:10 |
| ricketts | PETE RICKETTS FOR SENATE | employer | 3 | BP | 24200.00 | 11 | 0.90% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:11 |
| ricketts | PETE RICKETTS FOR SENATE | employer | 4 | MARQUIS MANAGEMENT | 19500.00 | 5 | 0.72% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:12 |
| ricketts | PETE RICKETTS FOR SENATE | employer | 5 | GOOGLE | 18500.00 | 6 | 0.69% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:13 |
| ricketts | PETE RICKETTS FOR SENATE | employer | 6 | COINBASE | 17500.00 | 4 | 0.65% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:14 |
| ricketts | PETE RICKETTS VICTORY FUND | employer | 1 | THE DERM | 322100.00 | 1 | 7.82% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:437 |
| ricketts | PETE RICKETTS VICTORY FUND | employer | 2 | INCAPITAL | 322100.00 | 1 | 7.82% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:438 |
| ricketts | PETE RICKETTS VICTORY FUND | employer | 3 | IJS INVESTMENTS | 120000.00 | 1 | 2.92% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:439 |
| ricketts | PETE RICKETTS VICTORY FUND | employer | 4 | PETER KIEWIT SONS | 100000.00 | 1 | 2.43% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:440 |
| ricketts | PETE RICKETTS VICTORY FUND | employer | 5 | WERNER ENTERPRISES | 100000.00 | 1 | 2.43% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:441 |
| ricketts | PETE RICKETTS VICTORY FUND | employer | 6 | SANDHILLS PUBLISHING | 100000.00 | 1 | 2.43% | research/money-trace-20261126/dossier-ricketts/SUMMARY.txt:442 |
| ricketts | RICKETTS VICTORY | employer | 1 | ANTHROPIC PBC | 100000.00 | 1 | 4.88% | research/money-trace-20261126/filings/C00961375/ (2023142.fec, 2036086.fec, 2047641.fec: SA11AI lines of individuals, summed) |
| ricketts | RICKETTS VICTORY | employer | 2 | CORNERSTONE LEGACY | 100000.00 | 1 | 4.88% | research/money-trace-20261126/filings/C00961375/ (2023142.fec, 2036086.fec, 2047641.fec: SA11AI lines of individuals, summed) |
| ricketts | RICKETTS VICTORY | employer | 3 | CRETE CARRIER | 50000.00 | 1 | 2.44% | research/money-trace-20261126/filings/C00961375/ (2023142.fec, 2036086.fec, 2047641.fec: SA11AI lines of individuals, summed) |
| ricketts | RICKETTS VICTORY | employer | 4 | CYCLONE FARMS | 50000.00 | 1 | 2.44% | research/money-trace-20261126/filings/C00961375/ (2023142.fec, 2036086.fec, 2047641.fec: SA11AI lines of individuals, summed) |
| ricketts | RICKETTS VICTORY | employer | 5 | HANSFORD COUNTY FEEDERS | 50000.00 | 1 | 2.44% | research/money-trace-20261126/filings/C00961375/ (2023142.fec, 2036086.fec, 2047641.fec: SA11AI lines of individuals, summed) |
| ricketts | RICKETTS VICTORY | employer | 6 | SANDHILL PUBLISHING | 50000.00 | 1 | 2.44% | research/money-trace-20261126/filings/C00961375/ (2023142.fec, 2036086.fec, 2047641.fec: SA11AI lines of individuals, summed) |
| ricketts | RICKETTS VICTORY | Anthropic as written |  | ANTHROPIC PBC | 100000.00 | 1 | 4.88% | research/money-trace-20261126/filings/C00961375/ (2023142.fec, 2036086.fec, 2047641.fec: SA11AI lines of individuals, summed) |
| wiener | Scott Wiener for Congress | employer | 1 | ANTHROPIC | 217799.00 | 45 | 3.84% | research/money-trace-20261126/dossier-wiener/SUMMARY.txt:8 |
| wiener | Scott Wiener for Congress | employer | 2 | OPENAI | 117240.72 | 22 | 2.07% | research/money-trace-20261126/dossier-wiener/SUMMARY.txt:9 |
| wiener | Scott Wiener for Congress | employer | 3 | GOOGLE | 96979.00 | 42 | 1.71% | research/money-trace-20261126/dossier-wiener/SUMMARY.txt:10 |
| wiener | Scott Wiener for Congress | employer | 4 | OPEN PHILANTHROPY | 78680.00 | 12 | 1.39% | research/money-trace-20261126/dossier-wiener/SUMMARY.txt:11 |
| wiener | Scott Wiener for Congress | employer | 5 | META | 40652.00 | 17 | 0.72% | research/money-trace-20261126/dossier-wiener/SUMMARY.txt:12 |
| wiener | Scott Wiener for Congress | employer | 6 | REDWOOD RESEARCH | 38500.00 | 6 | 0.68% | research/money-trace-20261126/dossier-wiener/SUMMARY.txt:13 |
| becerra | Becerra for Governor 2026 (every filed name of an employer counted together) | employer | 1 | Anthropic | 844300.00 | 18 | 3.83% | research/money-trace-20261126/special/becerra/tables/by_group.tsv:5 |
| becerra | Becerra for Governor 2026 (every filed name of an employer counted together) | employer | 2 | State of California | 219026.15 | 271 | 0.99% | research/money-trace-20261126/special/becerra/tables/employer_families.tsv:46 |
| becerra | Becerra for Governor 2026 (every filed name of an employer counted together) | employer | 3 | Kaiser Permanente | 204040.16 | 116 | 0.93% | research/money-trace-20261126/special/becerra/tables/employer_families.tsv:47 |
| becerra | Becerra for Governor 2026 (every filed name of an employer counted together) | employer | 4 | University of California | 171341.54 | 211 | 0.78% | research/money-trace-20261126/special/becerra/tables/employer_families.tsv:48 |
| becerra | Becerra for Governor 2026 (every filed name of an employer counted together) | employer | 5 | The Wonderful Company | 164600.00 | 2 | 0.75% | research/money-trace-20261126/special/becerra/tables/employer_families.tsv:49 |
| becerra | Becerra for Governor 2026 (every filed name of an employer counted together) | employer | 6 | Reyes Holdings | 148800.00 | 3 | 0.68% | research/money-trace-20261126/special/becerra/tables/employer_families.tsv:50 |
| becerra |  | kind of employer |  | Committees, companies and other organisations | 19106825.89 | 1204 |  | research/money-trace-20261126/special/becerra/tables/by_group.tsv:2 |
| becerra |  | kind of employer |  | Other employers | 14010866.38 | 7155 |  | research/money-trace-20261126/special/becerra/tables/by_group.tsv:3 |
| becerra |  | kind of employer |  | Retired, not employed or self | 6858870.78 | 10530 |  | research/money-trace-20261126/special/becerra/tables/by_group.tsv:4 |
| becerra |  | kind of employer |  | Anthropic | 844300.00 | 18 |  | research/money-trace-20261126/special/becerra/tables/by_group.tsv:5 |
| becerra |  | kind of employer |  | AI-safety organisations and their funders | 196000.00 | 4 |  | research/money-trace-20261126/special/becerra/tables/by_group.tsv:6 |
| becerra |  | kind of employer |  | Other AI companies | 80900.00 | 3 |  | research/money-trace-20261126/special/becerra/tables/by_group.tsv:7 |
| becerra |  | kind of employer |  | Trading and quantitative-investment firms | 30000.00 | 1 |  | research/money-trace-20261126/special/becerra/tables/by_group.tsv:8 |
| kreiss-tomkins | Kreiss-Tomkins campaign | employer | 1 | Anthropic | 302000.00 | 5 | 5.33% | research/money-trace-20261126/special/kreiss-tomkins/tables/by_employer.tsv:6 |
| kreiss-tomkins | Kreiss-Tomkins campaign | employer | 2 | Jane Street | 185500.00 | 3 | 3.27% | research/money-trace-20261126/special/kreiss-tomkins/tables/by_employer.tsv:7 |
| kreiss-tomkins | Kreiss-Tomkins campaign | employer | 3 | Permit Power | 110000.00 | 1 | 1.94% | research/money-trace-20261126/special/kreiss-tomkins/tables/by_employer.tsv:9 |
| kreiss-tomkins | Kreiss-Tomkins campaign | employer | 4 | JL Properties | 100250.00 | 1 | 1.77% | research/money-trace-20261126/special/kreiss-tomkins/tables/by_employer.tsv:10 |
| kreiss-tomkins | Kreiss-Tomkins campaign | employer | 5 | Eikon Therapeutics | 100000.00 | 1 | 1.77% | research/money-trace-20261126/special/kreiss-tomkins/tables/by_employer.tsv:11 |
| kreiss-tomkins | Kreiss-Tomkins campaign | employer | 6 | Wild Alaskan Company | 100000.00 | 1 | 1.77% | research/money-trace-20261126/special/kreiss-tomkins/tables/by_employer.tsv:12 |
| kreiss-tomkins |  | kind of employer |  | Retired, not employed or self | 2080255.03 | 6004 |  | research/money-trace-20261126/special/kreiss-tomkins/tables/by_group.tsv:2 |
| kreiss-tomkins |  | kind of employer |  | Other employers (not classified) | 2026675.67 | 3229 |  | research/money-trace-20261126/special/kreiss-tomkins/tables/by_group.tsv:3 |
| kreiss-tomkins |  | kind of employer |  | AI-safety organisations and their funders | 441600.00 | 11 |  | research/money-trace-20261126/special/kreiss-tomkins/tables/by_group.tsv:4 |
| kreiss-tomkins |  | kind of employer |  | Anthropic | 372000.00 | 6 |  | research/money-trace-20261126/special/kreiss-tomkins/tables/by_group.tsv:5 |
| kreiss-tomkins |  | kind of employer |  | Employer not given | 325482.26 | 77 |  | research/money-trace-20261126/special/kreiss-tomkins/tables/by_group.tsv:6 |
| kreiss-tomkins |  | kind of employer |  | Trading and quantitative-investment firms | 304300.00 | 10 |  | research/money-trace-20261126/special/kreiss-tomkins/tables/by_group.tsv:7 |
| kreiss-tomkins |  | kind of employer |  | Alaska governments and public bodies | 88573.07 | 364 |  | research/money-trace-20261126/special/kreiss-tomkins/tables/by_group.tsv:8 |
| kreiss-tomkins |  | kind of employer |  | Groups (PACs, unions, parties) | 26150.00 | 26 |  | research/money-trace-20261126/special/kreiss-tomkins/tables/by_group.tsv:9 |
| britt | BRITT FOR ALABAMA INC | employer | 1 | BEASLEY ALLEN | 21000.00 | 3 | 1.43% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:11 |
| britt | BRITT FOR ALABAMA INC | employer | 2 | APOLLO GLOBAL MANAGEMENT | 14000.00 | 3 | 0.95% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:12 |
| britt | BRITT FOR ALABAMA INC | employer | 3 | APOLLO | 12500.00 | 4 | 0.85% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:13 |
| britt | BRITT FOR ALABAMA INC | employer | 4 | SULLIVAN BROTHERS FAMILY OF COMPANIES | 10500.00 | 3 | 0.71% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:14 |
| britt | BRITT FOR ALABAMA INC | employer | 5 | ATSC | 9500.00 | 1 | 0.64% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:15 |
| britt | BRITT FOR ALABAMA INC | employer | 6 | PROTECTIVE LIFE | 9000.00 | 3 | 0.61% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:16 |
| britt | TEAM KATIE | employer | 1 | ANTHROPIC | 57000.00 | 8 | 7.14% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:41 |
| britt | TEAM KATIE | employer | 2 | CYPRESS RESOURCES | 20000.00 | 2 | 2.51% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:42 |
| britt | TEAM KATIE | employer | 3 | BRASFIELD GORRIE | 18000.00 | 6 | 2.26% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:43 |
| britt | TEAM KATIE | employer | 4 | BL HARBERT | 12000.00 | 1 | 1.50% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:44 |
| britt | TEAM KATIE | employer | 5 | CALIZA | 12000.00 | 1 | 1.50% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:45 |
| britt | TEAM KATIE | employer | 6 | JFB CONSTRUCTION | 12000.00 | 1 | 1.50% | research/money-trace-20261126/dossier-britt/SUMMARY.txt:46 |
