# Export license requests and average days

Table `export-license-years` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of requests to the Commerce Department for export licenses, for all goods it licenses, with what became of them and the average days.

Note: The years through 2023 are fiscal years; 2024 and 2025 are calendar years. A blank means that the report prints no number, not zero. The reports print one average. Only the one for fiscal 2021 says in so many words that requests denied or sent back are in it. Requests under the State Department’s arms rules are not included.

- Rows: 9
- CSV: [export-license-years.csv](export-license-years.csv)
- Key: `year`
- Shown on the site at: `#/analysis/export-license-requests-and-waits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | id | Fiscal or calendar year of the row; the column year_kind tells which. |
| label | string | Year with its kind. |
| year_kind | string | Fiscal year (October through September) or Calendar year. |
| first_day | date | First day of the year. |
| last_day | date | Last day of the year. |
| average_days | integer | Average days to handle a request, as printed. Only the report for fiscal 2021 says that requests denied or sent back are in it. Not the time to get a license. |
| requests | integer | Requests the office handled. Rounded for 2025. Blank if not printed. |
| approved | integer | Requests approved. Blank if not printed. |
| returned | integer | Requests returned without action. Blank if not printed. |
| denied | integer | Requests denied. Blank if not printed. |
| requests_shown | string | The same as the page shows it. Not printed: the report gives no number. |
| approved_shown | string | The same as the page shows it. Not printed: the report gives no number. |
| returned_shown | string | The same as the page shows it. Not printed: the report gives no number. |
| denied_shown | string | The same as the page shows it. Not printed: the report gives no number. |
| bar_note | string | Requests in words, for the card. |
| report | string | Report the row comes from. |
| url | url | Address of the report the row comes from. |
| page | integer | Page of the PDF file, counted from its first. |
| exact_words | string | Words of the report on which the row rests. |
| read_day | date | Day on which this site read it. |
| note | string | What a reader should know about the numbers of this row. |

## Rows

All 9 rows.

| year | label | year_kind | first_day | last_day | average_days | requests | approved | returned | denied | requests_shown | approved_shown | returned_shown | denied_shown | bar_note | report | url | page | exact_words | read_day | note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2017 | Fiscal 2017 | Fiscal year | 2016-10-01 | 2017-09-30 | 21 | 34142 | 28891 | 4949 | 302 | 34,142 | 28,891 | 4,949 | 302 | 34,142 requests | Annual Report, fiscal 2017 | https://web.archive.org/web/20201128202812/https://bis.doc.gov/index.php/documents/policy-guidance/2366-bis-annual-report-fy-2017/file | 8 | In Fiscal Year 2017, BIS processed 34,142 export license applications. This marked a 1.6 percent increase from the 33,615 applications processed in Fiscal Year 2016. BIS approved 28,891 license applications (84.6 percent), returned 4,949 applications without action (14.5 percent), and denied 302 applications (0.9 percent). In Fiscal Year 2017, BIS’s average processing time to review a license application was 21.0 days. This included time for reviews by other agencies, namely the Departments of State, Defense, and Energy. | 2026-12-27 |  |
| 2018 | Fiscal 2018 | Fiscal year | 2017-10-01 | 2018-09-30 | 18 | 35346 | 30379 | 4686 | 281 | 35,346 | 30,379 | 4,686 | 281 | 35,346 requests | Annual Report, fiscal 2018 | https://web.archive.org/web/20201019142654/https://www.bis.doc.gov/index.php/documents/pdfs/2401-2018-bis-annual-report/file | 10 | In Fiscal Year 2018, BIS processed 35,346 export license applications. This marked a 3.5 percent increase from the 34,142 applications processed in Fiscal Year 2017. BIS approved 30,379 license applications (85.9 percent), returned 4,686 applications without action (13.3 percent), and denied 281 applications (0.8 percent). BIS’s average processing time this year to review a license application was 18 days. This included time for reviews by other agencies, namely the Departments of Defense, Energy, and State. | 2026-12-27 | The next report says 35,308. |
| 2019 | Fiscal 2019 | Fiscal year | 2018-10-01 | 2019-09-30 | 23 | 34207 | 29327 | 4561 | 319 | 34,207 | 29,327 | 4,561 | 319 | 34,207 requests | Annual Report, fiscal 2019 | https://web.archive.org/web/20220119211703/https://bis.doc.gov/index.php/documents/pdfs/2540-bis-annual-report-2019/file | 13 | In FY 2019, BIS processed 34,207 export license applications with a total value of $486.8 billion. This marked a 3.1% decrease from the 35,308 applications processed in FY 2018. BIS approved 29,327 license applications (85.7%), returned 4,561 applications without action (13.3%), and denied 319 applications (0.9%). BIS’s average license application processing time this year was 23 days. This included time for reviews by the Departments of Defense, Energy, and State. | 2026-12-27 | A chart in the report for fiscal 2023 says 33,912. |
| 2020 | Fiscal 2020 | Fiscal year | 2019-10-01 | 2020-09-30 | 23 | 37895 | 32687 | 4754 | 454 | 37,895 | 32,687 | 4,754 | 454 | 37,895 requests | Annual Report, fiscal 2020 | https://web.archive.org/web/20220119211644/https://bis.doc.gov/index.php/documents/pdfs/2711-2020-bis-annual-report-final/file | 15 | In FY 2020, BIS processed 37,895 export license applications with a total value of $173.7 billion. This marked a 10.8% increase from the 34,207 applications processed in 2019. BIS approved 32,687 license applications (86.3%), returned 4,754 applications without action (12.5%), and denied 454 applications (1.2%). BIS’s average license application processing time this year was 23 days. This included time for reviews by the Departments of Defense, Energy, and State. | 2026-12-27 | A chart in the report for fiscal 2023 says 37,474. |
| 2021 | Fiscal 2021 | Fiscal year | 2020-10-01 | 2021-09-30 | 26 | 41446 | 35630 | 5109 | 707 | 41,446 | 35,630 | 5,109 | 707 | 41,446 requests | Annual Report, fiscal 2021 | https://web.archive.org/web/20230719120337/https://www.bis.doc.gov/index.php/documents/pdfs/3140-annual-report-of-the-bureau-of-industry-and-security-for-fiscal-year-2021/file | 19 | BIS processed 41,446 license applications, approved 35,630 applications (86.0%), returned 5,109 applications without action (12.3%), and denied 707 applications (1.7%). BIS’s average license application processing time this year was 26 days. This included time for reviews by the Departments of Defense, Energy, and State. | 2026-12-27 | A chart in the report for fiscal 2023 says 40,567. |
| 2022 | Fiscal 2022 | Fiscal year | 2021-10-01 | 2022-09-30 | 37 | 40765 | 35562 | 4423 | 780 | 40,765 | 35,562 | 4,423 | 780 | 40,765 requests | Annual Report, fiscal 2022 | https://www.bis.gov/media/documents/2022-annual-report.pdf | 15 | BIS processed 40,765 license applications, approved 35,562 applications (87.2%), returned 4,423 applications without action (10.8%), and denied 780 applications (1.9%). BIS’s average license application processing time in FY 2022 was 37 days, including time for review by the Departments of Defense, Energy, and State, as appropriate. | 2026-12-25 | A chart in the next report says 40,245. Approvals include 1,287 for technology shared with foreign nationals inside the United States, by this site’s sum of a chart. Numbers told to Congress for calendar 2022 make about 49 days (this site’s sum). |
| 2023 | Fiscal 2023 | Fiscal year | 2022-10-01 | 2023-09-30 | 38 | 37943 | 32365 | 4998 | 580 | 37,943 | 32,365 | 4,998 | 580 | 37,943 requests | Annual Report, fiscal 2023 | https://www.bis.gov/media/documents/bis-fiscal-year-2023-annual-report.pdf | 16 | In FY 2023, BIS processed 37,943 license applications, approved 32,365 applications (85%), returned 4,998 applications without action (13%), and denied 580 applications (2%). BIS’s average license application processing time in FY 2023 was 38 days, including time for review by the Departments of Defense, Energy, and State, as appropriate. | 2026-12-25 | A later page of the same report says 32,740 were approved. Approvals leave out 1,126 for technology shared with foreign nationals inside the United States, by this site’s sum of a chart. Numbers told to Congress for calendar 2023 make about 38 days (this site’s sum). |
| 2024 | Calendar 2024 | Calendar year | 2024-01-01 | 2024-12-31 | 60 |  |  |  |  | Not printed | Not printed | Not printed | Not printed | requests not printed | Annual Report to Congress, fiscal 2025 | https://www.bis.gov/media/documents/fy2025-bis-annual-report.pdf | 5 | The average processing time for these licenses was 62 days – significantly less than the 90-day statutory benchmark, and approximately the same as in calendar year 2024 (60 days). | 2026-12-25 | From the report for fiscal 2025. No report for fiscal 2024 was found. |
| 2025 | Calendar 2025 | Calendar year | 2025-01-01 | 2025-12-31 | 62 | 30500 |  |  |  | About 30,500 | Not printed | Not printed | Not printed | About 30,500 requests | Annual Report to Congress, fiscal 2025 | https://www.bis.gov/media/documents/fy2025-bis-annual-report.pdf | 5 | In calendar year 2025, BIS processed approximately 30,500 license applications. The average processing time for these licenses was 62 days – significantly less than the 90-day statutory benchmark, and approximately the same as in calendar year 2024 (60 days). This is despite the 43-day government shutdown in Q4 2025, which slowed the review of licenses at Commerce and partner agencies. | 2026-12-25 | The report gives a rounded number. |
