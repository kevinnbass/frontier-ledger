# FBI complaints about AI by kind of crime

Table `fbi-ai-crime-types` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One crime type in the annual report’s AI table, beside that type in the overall table.

Note: The published types do not account for the totals. Additional labels such as cryptocurrency stay out of the sum.

- Rows: 26
- CSV: [fbi-ai-crime-types.csv](fbi-ai-crime-types.csv)
- Key: `category`
- Shown on the site at: `#/analysis/losses-to-ai-scams-reported-to-the-fbi`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| category | string | Crime type with abbreviations expanded. |
| ai_count | integer | Complaints with an AI reference. |
| ai_usd | usd | Adjusted losses reported in complaints with an AI reference. |
| all_count | integer | All complaints on this basis, including AI. |
| all_usd | usd | Reported losses for all complaints on this basis, including AI. See the note for rounding. |
| year | year | Calendar year covered by the report. |
| ai_count_url | url | Report page with counts for AI. |
| ai_loss_url | url | Report page with losses for AI. |
| all_count_url | url | Report page with counts for all complaints. |
| all_loss_url | url | Report page with losses for all complaints. |

## Rows

All 26 rows.

| category | ai_count | ai_usd | all_count | all_usd | year | ai_count_url | ai_loss_url | all_count_url | all_loss_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Investment | 4356 | 632041188 | 72984 | 8648617756 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Business email compromise | 135 | 30256592 | 24768 | 3046598558 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Tech or customer support | 574 | 19457078 | 47794 | 2134675818 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Confidence or romance | 626 | 19041653 | 23159 | 929287469 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Personal data breach | 1204 | 18767964 | 67456 | 1314923988 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Employment | 691 | 12550185 | 24688 | 362934762 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Other | 504 | 11750591 | 20031 | 512146819 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Phishing or spoofing | 803 | 10283732 | 191561 | 215843126 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Intellectual property and counterfeiting | 63 | 10103789 | 2386 | 26667006 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Government impersonation | 260 | 7061628 | 32424 | 797943193 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Lottery, sweepstakes or inheritance | 54 | 4486965 | 5623 | 194147851 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Data breach | 60 | 4319380 | 3963 | 435240992 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Nonpayment or nondelivery | 609 | 3726777 | 56478 | 503373587 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Extortion | 1764 | 2940642 | 89129 | 122499133 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Real estate | 115 | 2699085 | 12368 | 275110419 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Credit card or check fraud | 139 | 1836105 | 18774 | 282670235 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Identity theft | 460 | 1643308 | 31675 | 185832657 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Advance fee | 105 | 1642712 | 7762 | 155910852 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Harassment or stalking | 763 | 1445378 | 21557 | 27707167 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Malware | 42 | 1248199 | 893 | 19370572 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Botnet | 12 | 697226 | 715 | 13859049 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Charity | 19 | 531455 | 662 | 7907609 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| SIM swap | 14 | 13082 | 971 | 17366758 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Threats of violence | 95 | 9576 | 4826 | 9509532 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Overpayment | 13 | 4719 | 2194 | 22898075 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
| Ransomware | 16 | 0 | 3611 | 32320105 | 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=7 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=8 |
