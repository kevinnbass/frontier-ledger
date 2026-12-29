# Tax returns of OpenAI’s nonprofit

Table `openai-nonprofit-years` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One yearly tax return of OpenAI’s nonprofit, for 2023, 2024 or 2025.

Note: Amounts as filed.

- Rows: 3
- CSV: [openai-nonprofit-years.csv](openai-nonprofit-years.csv)
- Key: `tax_year`
- Shown on the site at: `#/analysis/openai-nonprofit-return`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| tax_year | year | Calendar year of the return. |
| form | string | Number of the tax form. |
| year_end | date | Last day of the year. |
| signed | date | Day an officer signed the return. |
| assets_usd | usd | Total assets at the end of the year. |
| other_securities_usd | usd | Of that, securities not traded on an exchange. In 2025 this is the warrant. |
| cash_usd | usd | Cash and savings at the end of the year. |
| debts_usd | usd | All debts at the end of the year. |
| secured_notes_usd | usd | Of that, secured mortgages and notes owed to unrelated parties. Zero where the return leaves the line out. |
| net_usd | usd | Assets less debts. |
| gifts_usd | usd | Gifts and grants received. |
| investment_income_usd | usd | Income from investments. |
| income_usd | usd | All income. The warrant is not in it. |
| spent_usd | usd | All expenses of the year in the return, in dollars. |
| grants_usd | usd | Grants, as the return totals them. |
| grant_lines | integer | Lines of the list of grants to U.S. organizations. |
| grant_lines_usd | usd | Sum of those lines. |
| grants_people_usd | usd | Grants to individuals in the United States. |
| grants_abroad_usd | usd | Grants to recipients abroad in the return, in dollars. |
| employees | integer | Employees, as the return gives them. |
| people_listed | integer | Directors and officers listed, former ones included. |
| from_nonprofit_usd | usd | Reportable pay they got from the nonprofit. |
| from_related_usd | usd | Reportable pay they got from related organizations. |
| other_pay_usd | usd | Estimated other pay, such as benefits and deferred pay. |
| profits_interest_people | integer | People listed who took part in a plan of profits interests at a related organization. |
| interest_words | string | Exact words of the return on how the nonprofit came by its interest in the company. |
| return_id | id | Number of the return at the tax agency. |
| return_url | url | The return, as the tax agency released it. |

## Rows

All 3 rows.

| tax_year | form | year_end | signed | assets_usd | other_securities_usd | cash_usd | debts_usd | secured_notes_usd | net_usd | gifts_usd | investment_income_usd | income_usd | spent_usd | grants_usd | grant_lines | grant_lines_usd | grants_people_usd | grants_abroad_usd | employees | people_listed | from_nonprofit_usd | from_related_usd | other_pay_usd | profits_interest_people | interest_words | return_id | return_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 | 990 | 2025-12-31 | 2026-11-13 | 26849869634 | 26830000000 | 19405723 | 47806554 | 45750000 | 26802063080 | 0 | 607914 | 607914 | 42593137 | 40780667 | 207 | 40775667 | 0 | 0 | 0 | 11 | 0 | 4069103 | 78668 | 2 | NO CONSIDERATION WAS PAID BY THE FOUNDATION TO ACQUIRE ITS INTEREST | 202613179349302576 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2024 | 990 | 2024-12-31 | 2025-11-17 | 14665036 | 0 | 14088973 | 616733 | 0 | 14048303 | 4433 | 686838 | 691271 | 7775308 | 7610333 | 22 | 7610333 | 0 | 0 | 1 | 12 | 12933 | 1551673 | 120042 | 3 | in exchange of its initial contribution of assets | 202513219349328476 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2023 | 990 | 2023-12-31 | 2024-11-13 | 22678253 | 0 | 20742381 | 1545913 | 0 | 21132340 | 5023159 | 340089 | 5363248 | 2866846 | 2641712 | 13 | 2209666 | 106000 | 326046 | 2 | 13 | 53720 | 754957 | 75783 | 3 | in exchange of its initial contribution of assets | 202413189349309791 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
