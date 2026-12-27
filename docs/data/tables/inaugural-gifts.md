# Company gifts to the 2025 inaugural committee

Table `inaugural-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One donation or refund line for a separate selection of 10 companies in the Trump Vance Inaugural Committee's Form 13.

Note: These are the companies' own donations. Employee and PAC gifts are separate. In-kind gifts are goods or services. The employer comparison uses a different list. The inaugural filing also names “APPLIED MATERIALS INC.”, “BROADCOM, INC”, “C3.AI, INC.”, “MICRON TECHNOLOGY INC.”, “PERPLEXITY AI, INC.” and “QUALCOMM INCORPORATED”, all outside this selection.

- Rows: 12
- CSV: [inaugural-gifts.csv](inaugural-gifts.csv)
- Key: `file`, `transaction`
- Shown on the site at: `#/industry/giving`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | The company's display name in the inaugural selection. The employer comparison uses a separate roster. Outside the selection, C3.ai and Perplexity gave $1 million each. |
| organization_id | id | The company's key in the organizations table; blank for a company listed only in the frontier-companies table. |
| name_as_filed | string | The donor's name as the committee filed it. |
| entry | string | donation (a Form 13 line F132) or refund (a line F133), as filed. |
| date | date | Date of the donation or refund as filed. |
| amount_usd | usd | Amount of the line as filed; a refund would be negative. The company's own money, not its employees' or its PAC's. |
| in_kind | boolean | true when the filed description starts IN-KIND: goods or services, not cash. |
| description_as_filed | string | The line's description as filed; blank for most cash gifts. |
| recipient | string | The committee that reported the line, as filed. |
| committee_id | id | FEC ID of the inaugural committee. |
| file | id | FEC file number of the report the line was read from, the newest amendment on file. |
| line | integer | Line number of the entry in the report's .fec file, counted from 1. |
| transaction | id | Transaction ID of the line on the report. |
| in_original_report_1889684 | boolean | true when the same transaction ID is in the original version of the report (FEC file 1889684). |
| filing_url | url | Address of the report on the FEC site. |

## Rows

All 12 rows.

| company | organization_id | name_as_filed | entry | date | amount_usd | in_kind | description_as_filed | recipient | committee_id | file | line | transaction | in_original_report_1889684 | filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amazon | amazon | AMAZON | donation | 2024-12-23 | 1000000.00 | false |  | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 22 | F132.147500680 | true | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Amazon | amazon | AMAZON | donation | 2025-01-20 | 888893.52 | true | IN-KIND: DIGITAL SERVICES & ADVERTISING | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 23 | F132.160225331 | false | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Anthropic | anthropic | ANTHROPIC, PBC | donation | 2025-01-08 | 50000.00 | false |  | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 36 | F132.147942067 | true | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Deloitte | deloitte | DELOITTE LLP | donation | 2025-01-09 | 500000.00 | false |  | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 209 | F132.147988126 | true | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Google (Alphabet) | google | GOOGLE | donation | 2025-01-06 | 1000000.00 | false |  | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 324 | F132.147823649 | true | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| IBM |  | IBM CORPORATION | donation | 2025-01-15 | 750000.00 | false |  | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 406 | F132.148209019 | true | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Meta | meta | META | donation | 2024-12-30 | 1000000.00 | false |  | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 563 | F132.147648427 | true | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Microsoft | microsoft | MICROSOFT CORPORATION | donation | 2025-01-13 | 500000.00 | false |  | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 567 | F132.148073605 | true | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Microsoft | microsoft | MICROSOFT CORPORATION | donation | 2025-01-28 | 250000.00 | false |  | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 568 | F132.149709825 | true | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Nvidia | nvidia | NVIDIA CORPORATION | donation | 2025-01-13 | 1000000.00 | false |  | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 600 | F132.148073559 | true | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Scale AI / SEAL | scale | SCALE AI | donation | 2025-01-10 | 125000.00 | false |  | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 743 | F132.148078077 | true | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| X Corp. |  | X CORP | donation | 2025-01-15 | 1000000.00 | true | IN-KIND: ADVERTISING | TRUMP VANCE INAUGURAL COMMITTEE, INC. | C00894162 | 1910509 | 940 | F132.156855365 | false | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
