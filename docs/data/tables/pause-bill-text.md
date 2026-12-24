# The bill to pause advanced AI

Table `pause-bill-text` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One provision of S. 5493, one cosponsor count from a dated file, or one senator’s post calling for a pause.

Note: The provisions are proposals in the bill as introduced. The two cosponsor counts come from files with different dates. Neither post names the bill.

- Rows: 12
- CSV: [pause-bill-text.csv](pause-bill-text.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/pause-bill-text`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| congress,bill | ai-bills | congress,bill | 10 | 0 |
| bioguide | members | bioguide | 4 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | P for a provision, C for a cosponsor count, X for a post. |
| kind | string | Provision, cosponsors or post. |
| topic | string | Subject of the row. |
| congress | integer | Congress. Blank for posts. |
| bill | string | Bill number. Blank for posts. |
| section | string | Section of the bill. |
| short_reading | string | Shorter wording for the picture. Provisions only. |
| reading | string | What the text says, in this site’s words. |
| quotation | string | Exact words of the bill or post. |
| cosponsors | integer | Cosponsors listed in the file. Blank for other rows. |
| file_checked | date | Day this site fetched the bill file again and found it unchanged. |
| posted_utc | string | UTC time of a post. |
| member_key | id | The site’s short key for the sponsor or author. |
| member | string | Sponsor or author. |
| bioguide | id | Bioguide ID of the sponsor or author. |
| date_label | string | Date of the text, file or post, as printed. |
| source | string | Title of the official document behind the row. |
| source_date | date | Date of that document. Blank for the budget volumes and annual reports, which cover a fiscal year. |
| source_url | url | Address of the official document. |
| source_sha256 | id | SHA-256 of the complete document as saved. |

## Rows

All 12 rows.

| row_id | kind | topic | congress | bill | section | short_reading | reading | quotation | cosponsors | file_checked | posted_utc | member_key | member | bioguide | date_label | source | source_date | source_url | source_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P1 | provision | When the pause starts | 119 | S. 5493 | 8(b) | The day the bill becomes law | The pause would begin on the day the bill became law. | the period beginning on the date of the enactment of this Act |  |  |  |  |  |  | Sept. 23, 2026 | S. 5493 as introduced | 2026-09-23 | https://www.govinfo.gov/content/pkg/BILLS-119s5493is/html/BILLS-119s5493is.htm | b648b313f1874d503b1c9170909057ddc2ea2c36a1c9bc4fb7873e657efc8f01 |
| P2 | provision | What stops | 119 | S. 5493 | 8(a)(1), 3(4) | Training, changing or tuning covered systems | No one could train, modify or fine-tune a covered advanced AI system. Work to shut a system down, or to remove traits the bill treats as steps toward superintelligence, would be exempt. | may not be trained, modified, or fine-tuned, including through recursive self-improvement, except to remove superintelligence precursor characteristics or to render inoperative the covered artificial intelligence system |  |  |  |  |  |  | Sept. 23, 2026 | S. 5493 as introduced | 2026-09-23 | https://www.govinfo.gov/content/pkg/BILLS-119s5493is/html/BILLS-119s5493is.htm | b648b313f1874d503b1c9170909057ddc2ea2c36a1c9bc4fb7873e657efc8f01 |
| P3 | provision | Unreleased systems | 119 | S. 5493 | 8(a)(2) | No release during the pause | A covered system that was not yet released could not be deployed during the pause. | no unreleased advanced artificial intelligence system may be deployed during this period |  |  |  |  |  |  | Sept. 23, 2026 | S. 5493 as introduced | 2026-09-23 | https://www.govinfo.gov/content/pkg/BILLS-119s5493is/html/BILLS-119s5493is.htm | b648b313f1874d503b1c9170909057ddc2ea2c36a1c9bc4fb7873e657efc8f01 |
| P4 | provision | When the pause ends | 119 | S. 5493 | 8(b) | No fixed date. A new AI Secretary decides | The pause would end when a new Secretary of Artificial Intelligence determined that the new department was fully staffed and had issued its safety rules. The bill sets no date. | ending on the date on which the Secretary determines that-- (1) the Department is fully staffed; and (2) the Department has promulgated the rules described in subsection (c) |  |  |  |  |  |  | Sept. 23, 2026 | S. 5493 as introduced | 2026-09-23 | https://www.govinfo.gov/content/pkg/BILLS-119s5493is/html/BILLS-119s5493is.htm | b648b313f1874d503b1c9170909057ddc2ea2c36a1c9bc4fb7873e657efc8f01 |
| P5 | provision | After the pause | 119 | S. 5493 | 9(d)(1) | Federal approval before release | Each advanced system would need the department’s approval before it was deployed, released, imported or transferred. | No person may deploy, release, import, or transfer an advanced artificial intelligence system before receiving a pre-deployment approval from the Department. |  |  |  |  |  |  | Sept. 23, 2026 | S. 5493 as introduced | 2026-09-23 | https://www.govinfo.gov/content/pkg/BILLS-119s5493is/html/BILLS-119s5493is.htm | b648b313f1874d503b1c9170909057ddc2ea2c36a1c9bc4fb7873e657efc8f01 |
| P6 | provision | Superintelligence | 119 | S. 5493 | 9(a) | Banned, with systems that show early traits | Developing or possessing artificial superintelligence would be prohibited, with or without the pause. So would any AI system showing one or more traits the bill treats as steps toward it. | No person may develop, deploy (either internally or externally), acquire, possess, fund, import, or transfer artificial superintelligence or artificial intelligence systems that display one or more superintelligence precursor characteristics |  |  |  |  |  |  | Sept. 23, 2026 | S. 5493 as introduced | 2026-09-23 | https://www.govinfo.gov/content/pkg/BILLS-119s5493is/html/BILLS-119s5493is.htm | b648b313f1874d503b1c9170909057ddc2ea2c36a1c9bc4fb7873e657efc8f01 |
| P7 | provision | Other countries | 119 | S. 5493 | 15(a) | Agreements are a goal, not a condition | The AI Secretary would have to pursue international agreements. The start of the pause does not depend on one. | in coordination with the Secretary of State shall pursue international agreements and allied coordination to prevent the development of artificial superintelligence |  |  |  |  |  |  | Sept. 23, 2026 | S. 5493 as introduced | 2026-09-23 | https://www.govinfo.gov/content/pkg/BILLS-119s5493is/html/BILLS-119s5493is.htm | b648b313f1874d503b1c9170909057ddc2ea2c36a1c9bc4fb7873e657efc8f01 |
| P8 | provision | Export controls | 119 | S. 5493 | 15(b) | An option for U.S. policy | U.S. policy could include export controls on AI computing infrastructure. The bill does not spell them out. | which may include export controls on artificial intelligence computing infrastructure |  |  |  |  |  |  | Sept. 23, 2026 | S. 5493 as introduced | 2026-09-23 | https://www.govinfo.gov/content/pkg/BILLS-119s5493is/html/BILLS-119s5493is.htm | b648b313f1874d503b1c9170909057ddc2ea2c36a1c9bc4fb7873e657efc8f01 |
| C1 | cosponsors | Senate cosponsors | 119 | S. 5493 |  |  | The Senate file lists Bernard Sanders as sponsor and no cosponsor. |  | 0 | 2026-12-23 |  | sanders | Bernard Sanders | S000033 | Oct. 14, 2026 | S. 5493 status file | 2026-10-14 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s5493.xml | 527a1b8170fbfdc9a34a27efcd24f854695e93a588027f693d62d7b1c95800e2 |
| C2 | cosponsors | House cosponsors | 119 | H.R. 10538 |  |  | The House file for the identical bill lists Greg Casar as sponsor. |  | 13 | 2026-12-23 |  | casar | Greg Casar | C001131 | Dec. 1, 2026 | H.R. 10538 status file | 2026-12-01 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr10538.xml | e5d5e9402befdd0323aef582eaf73867edd4b3ea3531750d783d21f0377e6ddd |
| X1 | post | Post by Bernie Sanders |  |  |  |  | The post calls for a pause and does not name the bill. | Pause advanced AI development NOW. |  |  | 2026-12-18T21:09:22Z | sanders | Bernard Sanders | S000033 | Dec. 18, 2026 | Post by Sen. Bernie Sanders, Dec. 18, 2026 | 2026-12-18 | https://x.com/SenSanders/status/2134033302059204714 | bee2dfd88721385ab5fa8fc89e72d31990a0232bc48c401446e8c5fd28f809bd |
| X2 | post | Post by Chris Van Hollen |  |  |  |  | The post calls for a pause and does not name the bill. | We need a pause on frontier AI to put safeguards in place. |  |  | 2026-12-18T23:18:20Z | vanhollen | Chris Van Hollen | V000128 | Dec. 18, 2026 | Post by Sen. Chris Van Hollen, Dec. 18, 2026 | 2026-12-18 | https://x.com/ChrisVanHollen/status/2134065757109563484 | cb7e1bbb0e3dd0859c1712256a294b02185a5b584d55197e7f870528b91f867b |
