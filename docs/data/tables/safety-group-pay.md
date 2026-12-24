# Pay on those returns

Table `safety-group-pay` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One person on one return of an AI group or funder.

Note: Covers officers, and other people with pay, on returns in safety-group-returns. Unpaid board members on Form 990 are left out. Pay follows the calendar year that ends within the return’s year. A person can stand on several returns. Do not add pay across related groups.

- Rows: 1208
- CSV: [safety-group-pay.csv](safety-group-pay.csv)
- Key: `pay_id`
- Shown on the site at: `#/analysis/safety-group-pay`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 725 | 0 |
| return_id | safety-group-returns | return_id | 1208 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| pay_id | id | Key: number of the return and place of the person in its list. |
| group | string | Name of the group on this site. |
| organization_id | id | Key in the organizations table, where the group has one. |
| kind | string | AI group or Funder, as in safety-group-returns. |
| ein | id | Tax number of the filer. |
| fiscal_year | year | Year in which the return’s period ends. |
| year_end | date | Last day the return covers. |
| months | integer | Months the return covers, to the nearest whole month. |
| person | string | Name of the person as the return prints it. |
| title | string | Title of the person as the return prints it. |
| role | string | Boxes marked for the person on Form 990. The other two forms have no boxes. |
| hours_per_week | string | Average weekly hours for the organization, as filed. |
| hours_related | string | Average weekly hours for related organizations, as filed. |
| pay_from_organization_usd | usd | Reportable compensation from the organization, as filed. |
| pay_from_related_usd | usd | Reportable compensation from related organizations, as filed. Form 990 only. |
| other_compensation_usd | usd | Other compensation, such as benefits, as filed. |
| return_id | id | IRS number of the electronic return. |
| return_url | url | Address of the return’s data file. |
| link_opens | string | Whether the address opens the return itself or the IRS ZIP file that holds it. |

## Rows

First 20 of 1208 rows. The whole table is the CSV.

| pay_id | group | organization_id | kind | ein | fiscal_year | year_end | months | person | title | role | hours_per_week | hours_related | pay_from_organization_usd | pay_from_related_usd | other_compensation_usd | return_id | return_url | link_opens |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 202623209349316992-1 | AI Futures Project |  | AI group | 994320292 | 2024 | 2024-12-31 | 5 | DANIEL KOKOTAJLO | EXECUTIVE DIRECTOR & PRESIDENT | Officer; Director or trustee | 40.00 |  | 66667 | 0 | 13110 | 202623209349316992 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623209349316992_public.xml | the return |
| 202623209349316992-2 | AI Futures Project |  | AI group | 994320292 | 2024 | 2024-12-31 | 5 | ELI LIFLAND | SECRETARY & RESEARCH LEAD | Officer; Director or trustee | 40.00 |  | 43333 | 0 | 4305 | 202623209349316992 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623209349316992_public.xml | the return |
| 202623209349316992-3 | AI Futures Project |  | AI group | 994320292 | 2024 | 2024-12-31 | 5 | THOMAS LARSEN | TREASURER & RESEARCH LEAD | Officer; Director or trustee | 40.00 |  | 43333 | 0 | 0 | 202623209349316992 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623209349316992_public.xml | the return |
| 202623209349316992-4 | AI Futures Project |  | AI group | 994320292 | 2024 | 2024-12-31 | 5 | JONAS VOLLMER | COO (FROM DECEMBER 1) | Officer | 40.00 |  | 0 | 0 | 0 | 202623209349316992 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623209349316992_public.xml | the return |
| 202603209349321670-1 | AI Futures Project |  | AI group | 994320292 | 2025 | 2025-12-31 | 12 | DANIEL KOKOTAJLO | EXECUTIVE DIRECTOR & PRESIDENT | Officer; Director or trustee | 40.00 |  | 200000 | 0 | 30122 | 202603209349321670 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603209349321670_public.xml | the return |
| 202603209349321670-2 | AI Futures Project |  | AI group | 994320292 | 2025 | 2025-12-31 | 12 | ELI LIFLAND | SECRETARY & RESEARCH LEAD | Officer; Director or trustee | 40.00 |  | 155487 | 0 | 10682 | 202603209349321670 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603209349321670_public.xml | the return |
| 202603209349321670-3 | AI Futures Project |  | AI group | 994320292 | 2025 | 2025-12-31 | 12 | THOMAS LARSEN | TREASURER & RESEARCH LEAD | Officer; Director or trustee | 40.00 |  | 155487 | 0 | 0 | 202603209349321670 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603209349321670_public.xml | the return |
| 202603209349321670-4 | AI Futures Project |  | AI group | 994320292 | 2025 | 2025-12-31 | 12 | JONAS VOLLMER | CHIEF OPERATING OFFICER | Officer | 40.00 |  | 199313 | 0 | 5825 | 202603209349321670 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603209349321670_public.xml | the return |
| 202603209349321670-5 | AI Futures Project |  | AI group | 994320292 | 2025 | 2025-12-31 | 12 | ROMEO DEAN | RESEARCHER | Highest paid employee | 30.00 |  | 101528 | 0 | 3060 | 202603209349321670 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603209349321670_public.xml | the return |
| 202633189349303933-1 | AI Now Institute |  | AI group | 333562042 | 2025 | 2025-12-31 | 11 | Lucy Suchman | PRESIDENT & DIRECTOR | Officer; Director or trustee | 1.0 | 0.0 | 0 | 0 | 0 | 202633189349303933 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633189349303933_public.xml | the return |
| 202633189349303933-2 | AI Now Institute |  | AI group | 333562042 | 2025 | 2025-12-31 | 11 | Karen Hao | Treasurer & Director | Officer; Director or trustee | 1.0 | 0.0 | 0 | 0 | 0 | 202633189349303933 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633189349303933_public.xml | the return |
| 202633189349303933-4 | AI Now Institute |  | AI group | 333562042 | 2025 | 2025-12-31 | 11 | Sarah Myers West | Co-Executive Director | Officer | 20.0 | 20.0 | 0 | 0 | 0 | 202633189349303933 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633189349303933_public.xml | the return |
| 202633189349303933-5 | AI Now Institute |  | AI group | 333562042 | 2025 | 2025-12-31 | 11 | Amba Kak | Co-Executive Director | Officer | 20.0 | 20.0 | 0 | 0 | 0 | 202633189349303933 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633189349303933_public.xml | the return |
| 202243079349302714-2 | AI Objectives Institute |  | AI group | 873870371 | 2021 | 2021-12-31 | 4 | ANDERS SANDBERG | VICE PRESIDENT | Officer; Director or trustee | 1.00 |  | 0 | 0 | 0 | 202243079349302714 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202243079349302714_public.xml | the return |
| 202243079349302714-3 | AI Objectives Institute |  | AI group | 873870371 | 2021 | 2021-12-31 | 4 | TIMOTHY TELLEEN-LAWTON | TREASURER | Officer; Director or trustee | 1.00 |  | 0 | 0 | 0 | 202243079349302714 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202243079349302714_public.xml | the return |
| 202243079349302714-4 | AI Objectives Institute |  | AI group | 873870371 | 2021 | 2021-12-31 | 4 | PETER ECKERSLEY | PRESIDENT, CHIEF SCIENCE OFFICER | Officer | 30.00 |  | 57750 | 0 | 0 | 202243079349302714 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202243079349302714_public.xml | the return |
| 202243079349302714-5 | AI Objectives Institute |  | AI group | 873870371 | 2021 | 2021-12-31 | 4 | BRITTNEY GALLAGHER | SECRETARY, INTERIM EXECUTIVE DIRECTOR | Officer | 20.00 |  | 14583 | 0 | 0 | 202243079349302714 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202243079349302714_public.xml | the return |
| 202433209349301408-1 | AI Objectives Institute |  | AI group | 873870371 | 2023 | 2023-12-31 | 12 | Deger Turan | President | Officer | 40.00 | 0.00 | 113558 | 0 | 0 | 202433209349301408 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202433209349301408_public.xml | the return |
| 202433209349301408-2 | AI Objectives Institute |  | AI group | 873870371 | 2023 | 2023-12-31 | 12 | BRITTNEY GALLAGHER | Secretary | Director or trustee | 40.00 | 0.00 | 96227 | 0 | 0 | 202433209349301408 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202433209349301408_public.xml | the return |
| 202433209349301408-3 | AI Objectives Institute |  | AI group | 873870371 | 2023 | 2023-12-31 | 12 | Bruno Marnette | CTO | Officer | 40.00 | 0.00 | 75991 | 0 | 0 | 202433209349301408 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202433209349301408_public.xml | the return |
