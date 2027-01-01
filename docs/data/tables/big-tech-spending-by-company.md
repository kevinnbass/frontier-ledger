# Big tech spending on property, by company

Table `big-tech-spending-by-company` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of five technology companies, with its spending on property and equipment by fiscal year.

Note: Cash paid for property and equipment. Not all of it is for AI, and assets under finance leases are not in it. Microsoft’s fiscal year ends in June, Oracle’s in May. The twelve months are the last full year, less its first months, plus the same months of the current year.

- Rows: 5
- CSV: [big-tech-spending-by-company.csv](big-tech-spending-by-company.csv)
- Key: `company_id`
- Shown on the site at: `#/analysis/big-tech-building-spending`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company_id | id | SEC number of the company. |
| company | string | Name in plain words. |
| year_ends_in | string | Month in which the fiscal year ends. |
| fiscal_2021_usd | usd | Cash paid in fiscal 2021. |
| fiscal_2022_usd | usd | Cash paid in fiscal 2022. |
| fiscal_2023_usd | usd | Cash paid in fiscal 2023. |
| fiscal_2024_usd | usd | Cash paid in fiscal 2024. |
| fiscal_2025_usd | usd | Cash paid in fiscal 2025. |
| fiscal_2026_usd | usd | Cash paid in fiscal 2026. Blank if the year is not over. |
| fiscal_2026_shown | string | Fiscal 2026 in words, for the page. |
| newest_fiscal_year | id | The last full fiscal year. |
| since_start | date | First day after it. |
| since_end | date | Last day of the newest quarterly report. |
| since_months | integer | Months between the two days. |
| since_usd | usd | Cash paid in these months. |
| since_year_before_usd | usd | Cash paid in the same months one year before. |
| twelve_months_usd | usd | Cash paid in the latest twelve months, worked out. |
| twelve_months_end | date | Last day of the twelve months. |
| per_hour_usd | usd | The twelve months divided by the hours of a year. |
| reports_used | integer | Number of reports behind the fiscal 2021 amount and the twelve months. |
| printed_twelve_months_usd | usd | The twelve months as the company prints them in its earnings release, where found. |
| printed_url | url | The earnings release. |
| finance_leases_2026_usd | usd | Assets added by finance lease in fiscal 2026. For Microsoft only. |
| newest_filed | date | Day the newest report was filed. |
| newest_filing_url | url | The newest report on the SEC’s site. |

## Rows

All 5 rows.

| company_id | company | year_ends_in | fiscal_2021_usd | fiscal_2022_usd | fiscal_2023_usd | fiscal_2024_usd | fiscal_2025_usd | fiscal_2026_usd | fiscal_2026_shown | newest_fiscal_year | since_start | since_end | since_months | since_usd | since_year_before_usd | twelve_months_usd | twelve_months_end | per_hour_usd | reports_used | printed_twelve_months_usd | printed_url | finance_leases_2026_usd | newest_filed | newest_filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1018724 | Amazon | December | 61053000000 | 63645000000 | 52729000000 | 82999000000 | 131819000000 |  | Not reported yet | 2025 | 2026-01-01 | 2026-09-30 | 9 | 175670000000 | 92297000000 | 215192000000 | 2026-09-30 | 24565297 | 3 | 215192000000 | https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx |  | 2026-10-30 | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/0001018724-26-000040-index.htm |
| 1652044 | Alphabet (Google) | December | 24640000000 | 31485000000 | 32251000000 | 52535000000 | 91447000000 |  | Not reported yet | 2025 | 2026-01-01 | 2026-09-30 | 9 | 131953000000 | 63596000000 | 159804000000 | 2026-09-30 | 18242466 | 3 | 159804000000 | https://s206.q4cdn.com/479360582/files/doc_financials/2026/q3/2026q3-alphabet-earnings-release.pdf |  | 2026-10-29 | https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/0001652044-26-000084-index.htm |
| 789019 | Microsoft | June | 20622000000 | 23886000000 | 28107000000 | 44477000000 | 64551000000 | 115948000000 | $115.9 billion | 2026 | 2026-07-01 | 2026-09-30 | 3 | 39367000000 | 19394000000 | 135921000000 | 2026-09-30 | 15516096 | 3 |  |  | 24608000000 | 2026-10-28 | https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/0001193125-26-436133-index.htm |
| 1326801 | Meta | December | 18690000000 | 31186000000 | 27045000000 | 37256000000 | 69691000000 |  | Not reported yet | 2025 | 2026-01-01 | 2026-09-30 | 9 | 83055000000 | 48308000000 | 104438000000 | 2026-09-30 | 11922146 | 3 |  |  |  | 2026-10-22 | https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/0001628280-26-066773-index.htm |
| 1341439 | Oracle | May | 2135000000 | 4511000000 | 8695000000 | 6866000000 | 21215000000 | 55663000000 | $55.7 billion | 2026 | 2026-06-01 | 2026-11-30 | 6 | 59324000000 | 20535000000 | 94452000000 | 2026-11-30 | 10782192 | 3 |  |  |  | 2026-12-15 | https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/0001193125-26-497485-index.htm |
