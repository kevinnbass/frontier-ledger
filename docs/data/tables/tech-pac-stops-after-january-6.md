# Tech companies that stopped PAC gifts after January 6

Table `tech-pac-stops-after-january-6` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company’s words on stopping its PAC’s gifts, with the PAC’s first gift to one of the 147 afterwards.

Note: Dell stands in the table and is not one of the eight, as its statement did not name the vote.

- Rows: 9
- CSV: [tech-pac-stops-after-january-6.csv](tech-pac-stops-after-january-6.csv)
- Key: `company`
- Shown on the site at: `#/analysis/tech-pacs-and-the-147`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Company, by its name today. |
| group | string | What this site found the company said. |
| words | string | Exact words of the source, cut from a longer text. Where the source quotes only part of the company’s statement, that part stands in quotation marks. |
| day | date | Day of the words or of the report. |
| day_basis | string | Where the day comes from. |
| read_in | string | Where the words were read. |
| source_url | url | Address of the source. |
| source_sha256 | string | SHA-256 of the saved copy. |
| end_words | string | Exact words on how long the stop would last. Blank where none were found. |
| end_set | string | yes if a period was named, else no. |
| end_day | date | Last day of the period named. For Texas Instruments, the shortest time. |
| end_basis | string | How the end was read, or what was found in its place. |
| first_gift_day | date | First gift after the vote that was not returned. |
| first_gift_usd | usd | Gifts to the 147 on that day. |
| first_gift_members | string | Members whose campaigns were paid that day. |
| first_gift_report | url | The PAC’s report. |
| others_before | integer | Gifts to other candidates between the vote and that day. |
| others_before_usd | usd | Sum of those gifts. |
| paid_147_before_usd | usd | Gifts to campaigns of the 147 between the vote and that day. |
| paid_147_2021_22_usd | usd | Gifts to the 147 in 2021 and 2022. |
| paid_of_147_2021_22 | integer | How many of the 147 they went to. |
| later_words | string | Exact words, from the company or the report, on gifts resuming. |
| later_day | date | Day of the report with those words. |
| later_url | url | Address of that report. |
| note | string | What else to know. |

## Rows

All 9 rows.

| company | group | words | day | day_basis | read_in | source_url | source_sha256 | end_words | end_set | end_day | end_basis | first_gift_day | first_gift_usd | first_gift_members | first_gift_report | others_before | others_before_usd | paid_147_before_usd | paid_147_2021_22_usd | paid_of_147_2021_22 | later_words | later_day | later_url | note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Microsoft | Stopped gifts to the 147 | we will suspend contributions for the duration of the 2022 election cycle to all members of Congress who voted to object to the certification of electors | 2021-02-05 | Day printed on the company’s page | The company’s own page | https://blogs.microsoft.com/on-the-issues/2021/02/05/changes-to-political-giving/ | e73e82109a1ff2431a00437b422f1ed02399f7cee6efb3919620f952de579790 | for the duration of the 2022 election cycle | yes | 2022-12-31 | The election commission’s two-year cycle ends on this day. | 2023-04-28 | 9500.00 | Ben Cline; David Kustoff; Garret Graves; Guy Reschenthaler | https://docquery.fec.gov/cgi-bin/forms/C00227546/1705397/ | 375 | 718400.00 | 0.00 | 0.00 | 0 |  |  |  |  |
| Google | Stopped gifts to the 147 | it will not be making any contributions this cycle to any member of Congress who voted against certification of the election results | 2021-01-25 | Day of the report | Statement quoted by CNBC | https://www.cnbc.com/2021/01/25/google-says-pac-wont-fund-congress-members-against-election-results.html | 7ea3621b0a553ac7af5e4a2ca214aa593ef16772116eff3cdbac59847dd68476 | this cycle | yes | 2022-12-31 | The election commission’s two-year cycle ends on this day. CNN’s survey lists the stop as running through the 2022 election. | 2023-06-30 | 31000.00 | August Pfluger; Cliff Bentz; Darrell Issa; Garret Graves; Jay Obernolte; Kevin McCarthy; Mike Rogers; Steve Scalise | https://docquery.fec.gov/cgi-bin/forms/C00428623/1716492/ | 559 | 985000.00 | 0.00 | 0.00 | 0 |  |  |  |  |
| Texas Instruments | Stopped gifts to the 147 | The TI PAC will not contribute to lawmakers that objected to certification of the presidential election. | 2021-01-15 | Day of the report | Statement quoted by The Dallas Morning News | https://dallasnews.com/news/politics/2021/01/15/some-texas-companies-rethink-political-giving-after-capitol-riot-with-some-singling-out-electoral-college-objectors | e28c0879e758504b2e9096efec5fa4ed479adc98d56098b7614bfd143ecc8243 | for at least the current two-year election cycle | yes | 2022-12-31 | These are the newspaper’s words. The two-year cycle ends on this day. “At least” makes it the shortest time, not an end. | 2023-03-30 | 2000.00 | Jason Smith | https://docquery.fec.gov/cgi-bin/forms/C00007070/1701396/ | 101 | 162000.00 | 0.00 | 0.00 | 0 |  |  |  |  |
| Intel | Stopped gifts to the 147 | we will not contribute to members of Congress who voted against certification of the Electoral College results as we feel that action was counter to our company’s values | 2021-01-12 | Day The Hill first published its list; the list was changed until January 19, 2021 | Statement quoted by Popular Information | https://popular.info/p/these-corporations-broke-their-pledge | 9cec3b6210f164ecd5288ea79be3b0fd36bc59893d49e64811004781fcb7cedc |  | no |  | CNN’s survey of early 2021 lists the stop as indefinite. | 2022-03-21 | 15500.00 | Bill Johnson; Darrell Issa; David Schweikert; Frank D. Lucas; Ron Estes; Yvette Herrell | https://docquery.fec.gov/cgi-bin/forms/C00125641/1589447/ | 71 | 190000.00 | 0.00 | 94500.00 | 29 | Intel resumed contributions that were previously halted | 2022-12-27 | https://www.governing.com/now/tech-firms-resume-financial-support-for-election-deniers | The company spoke to Bloomberg News. The day is that of the copy in Governing. |
| Oracle | Stopped gifts to the 147 | was suspending donations to “anyone who voted against certifying the November 2020 election results.” | 2021-01-17 | Day in the number of the post on Twitter | Post on Twitter quoted by Popular Information | https://popular.info/p/three-major-corporations-say-they | 53f79478e3c9f742ba2e74617fd8674dafe6cd71b493792304ebea006e730bd2 |  | no |  | No end was named in the words read. CNN’s survey records no answer. | 2022-09-15 | 11000.00 | Darrell Issa; Jack Bergman; Jim Jordan; John R. Carter; Mike Rogers; Steve Scalise | https://docquery.fec.gov/cgi-bin/forms/C00323048/1639672/ | 112 | 80170.00 | 0.00 | 22150.00 | 14 |  |  |  | Bloomberg News wrote in December 2022 that Oracle declined to comment on its gifts. |
| Amazon | Stopped gifts to the 147 | the Amazon PAC has suspended contributions to any Member of Congress who voted to override the results of the US Presidential election | 2021-01-11 | Day of the statement | Statement quoted by Popular Information | https://popular.info/p/amazon-puts-january-6-in-the-rearview | 24d5cd435f879278f4be80be2e39b2a1a23d1b8b2bf892b0b77998d5430d9038 |  | no |  | CNN’s survey of early 2021 lists the stop as indefinite. The company said it would talk with members and “evaluate their responses.” | 2022-09-22 | 10000.00 | Mario Diaz-Balart; Mike Rogers; Sam Graves | https://docquery.fec.gov/cgi-bin/forms/C00360354/1645958/ | 444 | 1039000.00 | 0.00 | 46500.00 | 24 | it was not intended to be permanent | 2022-10-26 | https://popular.info/p/amazon-puts-january-6-in-the-rearview |  |
| Meta | Stopped gifts to the 147 | has decided to resume contributions, but not to any members of Congress who voted against certifying the 2020 election | 2021-05-27 | Day of the internal note | Note to employees quoted by The Hill | https://digital-release.thehill.com/?p=555923 | d7d45686c14f214ead00d46acc11a88c6f8f517c743e31aeaab7aa49e89bf4ac |  | no |  | No end was named in the words read. In January 2021 the company, then called Facebook, had paused all its PAC’s gifts “for at least the current quarter.” | 2023-06-28 | 3500.00 | Darrell Issa; Jeff Duncan | https://docquery.fec.gov/cgi-bin/forms/C00502906/1716460/ | 161 | 312300.00 | 0.00 | 0.00 | 0 |  |  |  |  |
| Cisco | Stopped gifts to the 147 | halted future contributions “to any of the 147 representatives and senators who attempted to prevent Congress from fulfilling its constitutional duty to certify a legitimate and fair presidential election,” | 2021-01-13 | Day in the number of the post on Twitter | Statement quoted by The Hill | https://digital-release.thehill.com/?p=533795 | 60a0fcdac00b47a64e82982f831b7b9a0d3341f77ae321f568cce879ee024d97 |  | no |  | CNN’s survey of early 2021 lists the stop as indefinite. | 2023-12-18 | 6000.00 | Richard Hudson; Stephanie I. Bice; Yvette Herrell | https://docquery.fec.gov/cgi-bin/forms/C00362707/1749012/ | 93 | 214000.00 | 0.00 | 0.00 | 0 |  |  |  |  |
| Dell | Shown apart: statement did not name the vote | has voted to suspend all contributions to members of Congress whose statements and activities during the post-election period are not in line with Dell’s principles | 2021-01-15 | Day of the report | Statement quoted by The Dallas Morning News | https://dallasnews.com/news/politics/2021/01/15/some-texas-companies-rethink-political-giving-after-capitol-riot-with-some-singling-out-electoral-college-objectors | e28c0879e758504b2e9096efec5fa4ed479adc98d56098b7614bfd143ecc8243 |  | no |  | CNN’s survey of early 2021 lists the stop as indefinite. | 2022-10-28 | 5000.00 | Jim Banks | https://docquery.fec.gov/cgi-bin/forms/C00369751/1684592/ | 182 | 538900.00 | 0.00 | 5000.00 | 1 |  |  |  | The statement does not name the vote, so Dell is not one of the eight. CNN’s survey counts it among companies that stopped gifts to all who objected. |
