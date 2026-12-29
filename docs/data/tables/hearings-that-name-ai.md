# Every hearing that names AI

Table `hearings-that-name-ai` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One printed hearing since 2015 that names AI.

Note: One mention in a letter or a statement is enough.

- Rows: 2434
- CSV: [hearings-that-name-ai.csv](hearings-that-name-ai.csv)
- Key: `package`
- Shown on the site at: `#/analysis/ai-in-congress-hearings`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| package | id | Number of the printed volume at govinfo.gov. |
| date | date | Day of the hearing. For a volume of several days, the day under which the Publishing Office lists it. |
| congress | string | Number of the Congress. |
| chamber | string | House, Senate or Joint. |
| committee | string | Committee, in short. |
| title | string | Title of the volume. |
| url | url | The printed text, as listed at govinfo.gov and read December 26, 2026. |
| times | integer | How often the words artificial intelligence stand in it. The names of a committee’s own panels are left out. In a sample of 145 volumes without the words, 10 use the short form AI. |
| place | string | Whether the words stand in the sitting’s record, with the statements printed there, or only in papers printed after it. Blank where the text marks no end. |
| companies | string | Which of ten companies the volume names. Only from 2023 on. |

## Rows

First 20 of 2434 rows. The whole table is the CSV.

| package | date | congress | chamber | committee | title | url | times | place | companies |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CHRG-114shrg27131 | 2015-01-21 | 114 | Senate | Judiciary | Confirmation Hearings On Federal Appointments | https://www.govinfo.gov/content/pkg/CHRG-114shrg27131/html/CHRG-114shrg27131.htm | 1 | in the sitting’s record |  |
| CHRG-114shrg24274 | 2015-02-04 | 114 | Senate | Armed Services | Nomination of Honorable Ashton B. Carter to Be Secretary of Defense | https://www.govinfo.gov/content/pkg/CHRG-114shrg24274/html/CHRG-114shrg24274.htm | 1 | in the sitting’s record |  |
| CHRG-114shrg99818 | 2015-02-11 | 114 | Senate | Commerce | The Connected World: Examining the Internet of Things | https://www.govinfo.gov/content/pkg/CHRG-114shrg99818/html/CHRG-114shrg99818.htm | 1 | in the sitting’s record |  |
| CHRG-114hhrg96070 | 2015-03-03 | 114 | House | Appropriations | Commerce, Justice, Science, and Related Agencies Appropriations for 2016 | https://www.govinfo.gov/content/pkg/CHRG-114hhrg96070/html/CHRG-114hhrg96070.htm | 1 |  |  |
| CHRG-114shrg99481 | 2015-03-11 | 114 | Senate | Armed Services | Department of Defense Authorization for Appropriations for Fiscal Year 2016 and the Future Years Defense Program | https://www.govinfo.gov/content/pkg/CHRG-114shrg99481/html/CHRG-114shrg99481.htm | 2 | only in papers printed after the sitting |  |
| CHRG-114hhrg96083 | 2015-03-25 | 114 | House | Appropriations | Commerce, Justice, Science, and Related Agencies Appropriations for 2016 | https://www.govinfo.gov/content/pkg/CHRG-114hhrg96083/html/CHRG-114hhrg96083.htm | 1 |  |  |
| CHRG-114hhrg96084 | 2015-04-23 | 114 | House | Energy and Commerce | Title II: 21st Century Workforce | https://www.govinfo.gov/content/pkg/CHRG-114hhrg96084/html/CHRG-114hhrg96084.htm | 1 | in the sitting’s record |  |
| CHRG-114shrg27896 | 2015-07-08 | 114 | Senate | Intelligence (select) | Counterterrorism, Counterintelligence, and the Challenges of "Going Dark" | https://www.govinfo.gov/content/pkg/CHRG-114shrg27896/html/CHRG-114shrg27896.htm | 2 | in the sitting’s record |  |
| CHRG-114shrg53117 | 2015-07-08 | 114 | Senate | Judiciary | Going Dark: Encryption, Technology, and the Balance Between Public Safety and Privacy | https://www.govinfo.gov/content/pkg/CHRG-114shrg53117/html/CHRG-114shrg53117.htm | 1 | only in papers printed after the sitting |  |
| CHRG-114shrg97384 | 2015-07-14 | 114 | Senate | Commerce | Unlocking the Cures for America's Most Deadly Diseases | https://www.govinfo.gov/content/pkg/CHRG-114shrg97384/html/CHRG-114shrg97384.htm | 2 | in the sitting’s record |  |
| CHRG-114shrg95712 | 2015-07-22 | 114 | Senate | Health and Education | Reauthorizing the Higher Education Act: Exploring Barriers and Opportunities Within Innovation | https://www.govinfo.gov/content/pkg/CHRG-114shrg95712/html/CHRG-114shrg95712.htm | 1 | in the sitting’s record |  |
| CHRG-114hhrg95579 | 2015-07-23 | 114 | House | Small Business | Modern Tools in a Modern World: How App Technology Is Benefitting Small Businesses | https://www.govinfo.gov/content/pkg/CHRG-114hhrg95579/html/CHRG-114hhrg95579.htm | 1 | in the sitting’s record |  |
| CHRG-114hhrg99743 | 2015-10-21 | 114 | House | Homeland Security | Worldwide Threats and Homeland Security Challenges | https://www.govinfo.gov/content/pkg/CHRG-114hhrg99743/html/CHRG-114hhrg99743.htm | 1 | in the sitting’s record |  |
| CHRG-114shrg99538 | 2015-10-29 | 114 | Senate | Armed Services | Alternative Approaches to Defense Strategy and Force Structure | https://www.govinfo.gov/content/pkg/CHRG-114shrg99538/html/CHRG-114shrg99538.htm | 1 | in the sitting’s record |  |
| CHRG-114shrg99570 | 2015-11-03 | 114 | Senate | Armed Services | The Future of Warfare | https://www.govinfo.gov/content/pkg/CHRG-114shrg99570/html/CHRG-114shrg99570.htm | 5 | in the sitting’s record |  |
| CHRG-114hhrg99657 | 2015-11-17 | 114 | House | Energy and Commerce | Examining the Regulation of Diagnostic Tests and Laboratory Operations | https://www.govinfo.gov/content/pkg/CHRG-114hhrg99657/html/CHRG-114hhrg99657.htm | 1 | in the sitting’s record |  |
| CHRG-114hhrg97823 | 2015-11-19 | 114 | House | Armed Services | [H.A.S.C. No. 114-67] Advancing the Science and Acceptance of Autonomy for Future Defense Systems | https://www.govinfo.gov/content/pkg/CHRG-114hhrg97823/html/CHRG-114hhrg97823.htm | 3 | only in papers printed after the sitting |  |
| CHRG-114hhrg20159 | 2015-12-01 | 114 | House | Energy and Commerce | The Disrupter Series: Mobile Payments | https://www.govinfo.gov/content/pkg/CHRG-114hhrg20159/html/CHRG-114hhrg20159.htm | 1 | in the sitting’s record |  |
| CHRG-114shrg22200 | 2015-12-01 | 114 | Senate | Armed Services | Acquisition Reform: Next Steps | https://www.govinfo.gov/content/pkg/CHRG-114shrg22200/html/CHRG-114shrg22200.htm | 2 | in the sitting’s record |  |
| CHRG-114hhrg98885 | 2016-01-07 | 114 | House | Armed Services | [H.A.S.C. No. 114-76] Acquisition Reform: Experimentation and Agility | https://www.govinfo.gov/content/pkg/CHRG-114hhrg98885/html/CHRG-114hhrg98885.htm | 1 | only in papers printed after the sitting |  |
