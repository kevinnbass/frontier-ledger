# The New York City Council’s AI bills of 2026

Table `nyc-council-ai-bills` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bill before the City Council’s hearing on AI, with the listed companies whose reports give its number.

Note: Reports that name only the package, such as Anthropic’s, are not in the counts of a single bill.

- Rows: 10
- CSV: [nyc-council-ai-bills.csv](nyc-council-ai-bills.csv)
- Key: `bill`
- Shown on the site at: `#/analysis/ai-lobbying-in-new-york-city`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bill | string | Number of the bill in 2026. |
| press_number | string | Number when the Council announced it. |
| title | string | Name on the Council’s page. |
| sponsor | string | Sponsor the Council named. |
| status | string | Status on the Council’s page. |
| hearing_day | date | Day of the hearing. |
| status_read | date | Day the status was read. |
| source_url | url | The bill’s page. |
| companies | integer | Listed companies whose reports give its number. |
| company_names | string | Names of the companies whose reports give the number of the bill. |

## Rows

All 10 rows.

| bill | press_number | title | sponsor | status | hearing_day | status_read | source_url | companies | company_names |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 161 | 161 | Requiring reporting on the impact of algorithmic tools on city employees and changes in employment responsibilities due to algorithmic tools. | Carmen N. De La Rosa | Laid Over in Committee | 2026-10-05 | 2026-12-25 | https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=7861810&GUID=34B70F41-7D60-4866-9434-7EB17E68661C | 2 | Google; IBM |
| 504 | 504 | Prohibiting the unauthorized depiction of public officials by artificial intelligence. | Nantasha M. Williams | Laid Over in Committee | 2026-10-05 | 2026-12-25 | https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=7863350&GUID=A10F1372-8B9F-4F38-A60D-49D6D27A683A | 2 | Google; IBM |
| 1100 | 2602 | Third-party validation and shut-down capability of artificial intelligence models. | Julie Menin | Laid Over in Committee | 2026-10-05 | 2026-12-25 | https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=8239233&GUID=A927E066-C669-4F66-8E5A-4B610FA321E5 | 2 | Google; IBM |
| 1101 | 2605 | Civilian enforcement of artificial intelligence violations. | Julie Menin | Laid Over in Committee | 2026-10-05 | 2026-12-25 | https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=8239234&GUID=75E3ADBA-51CD-4CF8-B8B7-6A1B9A1F22FE | 2 | Google; IBM |
| 1109 | 2601 | Requiring reporting and public disclosure of artificial intelligence safety incidents concerning city contracts. | Kamillah Hanks | Laid Over in Committee | 2026-10-05 | 2026-12-25 | https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=8239232&GUID=01805F83-CD9B-40E8-8B3B-5F8180B9ECF0 | 2 | Google; IBM |
| 1116 | 2600 | Establishing a private cause of action for certain harms arising from third-party misuse of artificial intelligence models. | Virginia Maloney | Laid Over in Committee | 2026-10-05 | 2026-12-25 | https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=8239231&GUID=5C450184-BED1-41D0-AD4F-6A511EFD2D9A | 4 | Amazon; Google; IBM; OpenAI |
| 1118 | 2599 | Chatbot data privacy, security, and transparency. | Frank Morano | Laid Over in Committee | 2026-10-05 | 2026-12-25 | https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=8239230&GUID=80E4B1AA-D554-4B13-8438-5EDBCBB0C29C | 3 | Google; IBM; OpenAI |
| 1119 | 2606 | Requiring the creation of an artificial intelligence model emergency response plan. | Chi A. Ossé | Laid Over in Committee | 2026-10-05 | 2026-12-25 | https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=8239258&GUID=71DE53C0-B602-491E-A8F6-1ABDA8DD8BC5 | 2 | Google; IBM |
| 1123 | 2604 | City contractors and subcontractors posting information concerning whistleblower protections and clarifying whistleblower protections for reporting conduct related to the use or development of an artificial intelligence model. | Kevin C. Riley | Laid Over in Committee | 2026-10-05 | 2026-12-25 | https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=8239257&GUID=75416338-6F6D-4C0F-8D1E-D97280E2FD1B | 2 | Google; IBM |
| 1130 | 2603 | Requiring certain disclosures and prohibiting deceptive representations in the promotion of artificial intelligence models. | Carl Wilson | Laid Over in Committee | 2026-10-05 | 2026-12-25 | https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=8239256&GUID=9794774A-D2EF-4934-8DF0-3485526B6597 | 3 | Google; IBM; OpenAI |
