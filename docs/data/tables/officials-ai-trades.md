# Officials’ trades in AI and chip companies

Table `officials-ai-trades` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One trade in a listed AI or chip company in a report of an executive branch official.

Note: Say “reported by” the official. The report does not say who chose the trade. Amounts are ranges. Add low ends and high ends apart. Count only lines marked yes in counted. A trade here is not a sign of wrongdoing.

- Rows: 1970
- CSV: [officials-ai-trades.csv](officials-ai-trades.csv)
- Key: `trade_id`
- Shown on the site at: `#/analysis/officials-ai-stock-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| official_key | officials-ai-trades-by-official | official_key | 1970 | 0 |
| company_key | member-ai-trades-by-company | company_key | 1970 | 0 |
| report_id | officials-trade-reports | report_key | 1970 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| trade_id | id | Report ID and the line in that report. |
| official_key | id | Short key of the official in officials-ai-trades-by-official. |
| official | string | Official who filed the report. A trade can belong to a spouse or dependent child. |
| post | string | Post in shortened words. It is the post held when the report was filed. |
| company_key | id | Key of the company in member-ai-trades-by-company. |
| company | string | Company on the fixed list of member-ai-trades. |
| asset_as_filed | string | Asset name as the report prints it. On the president’s trade reports, long lines are cut after the words on the order. One report drops the letters “com” from names, such as Qualm Inc, so its Broad Inc is read as Broadcom. |
| asset_kind | string | Stock, bond or note, or stock options. From the asset name. |
| transaction | string | Purchase or sale as filed. |
| trade_date | date | Date of the trade as filed. |
| amount_as_filed | string | Range of the amount as filed. Trades of $1,000 or less need not be reported. |
| amount_low_usd | usd | Low end of the range. Sums of low ends and of high ends are two bounds, never a value. |
| amount_high_usd | usd | High end of the range. |
| signed | date | Day the official signed the report. |
| posted | date | Day on which the ethics office’s public index added the report. The index was read on Dec. 23, 2026. |
| agreed_to_sell | string | Yes if the official’s ethics agreement, with its amendment, names the company among the interests to be sold. Companies that Walter J. Clayton added to his agreement at his own request carry the day, Oct. 16, 2026. The president has no agreement in the index. |
| broker_words | string | Unsolicited, Discretionary order or Solicited Order Discretion Exercised where the asset line prints such words. The reports do not explain them. A blank is not a statement. |
| report_kind | string | Trade report is OGE Form 278-T. Annual report is OGE Form 278e, whose part 7 lists transactions. The first is due within 30 days of notice of a trade and at most 45 days after it. The second may leave out trades already shown in the first. A trade in two reports counts at the first. |
| report_id | id | First six characters of the report’s number in the ethics office’s address. |
| report_line | string | Line in the report. For the president’s scanned trade reports, the page times 100 plus the row on the page. For his annual report, the account and the row in that account. |
| page | integer | Page of the PDF, counting the first page as 1. For electronic reports, the page number printed in the list of transactions. |
| account | string | Heading of the account where the report gives one. The president’s annual report has eight numbered accounts. |
| counted | string | Yes, or no for a line that repeats another. The lists under the second and third account of the president’s annual report agree in company, day and kind on all 369 lines and in every cell on 357. The papers do not say whether they are one list or two accounts, so a line of the third list is kept here and left out of every count and sum. |
| how_read | string | How the row was read. The president’s 21 trade reports are scans of 403 pages. They were read by eye, and the names on every page were then read once more. That reading found 2 lines the table had lacked. The table now holds 754 lines from these scans. The transaction list of his annual report has 21,285 numbered rows and no number is missing. All 32 rows above $1 million and 240 others were compared with the page and none differed. |
| report_url | url | Report on the ethics office’s site. |

## Rows

First 20 of 1970 rows. The whole table is the CSV.

| trade_id | official_key | official | post | company_key | company | asset_as_filed | asset_kind | transaction | trade_date | amount_as_filed | amount_low_usd | amount_high_usd | signed | posted | agreed_to_sell | broker_words | report_kind | report_id | report_line | page | account | counted | how_read | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0BDCCC-327 | trump | Donald J. Trump | President | microsoft | Microsoft | MICROSOFT CORP | stock | purchase | 2026-08-10 | $1,000,001 - $5,000,000 | 1000001 | 5000000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 327 | 3 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-333 | trump | Donald J. Trump | President | nvidia | Nvidia | NVIDIA CORP | stock | purchase | 2026-08-03 | $250,001 - $500,000 | 250001 | 500000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 333 | 3 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-334 | trump | Donald J. Trump | President | ibm | IBM | IBM CORP | stock | purchase | 2026-08-03 | $100,001 - $250,000 | 100001 | 250000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 334 | 3 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-335 | trump | Donald J. Trump | President | ibm | IBM | IBM CORP | stock | purchase | 2026-08-04 | $15,001 - $50,000 | 15001 | 50000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 335 | 3 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-533 | trump | Donald J. Trump | President | microsoft | Microsoft | MICROSOFT CORP | stock | purchase | 2026-08-28 | $100,001 - $250,000 | 100001 | 250000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 533 | 5 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-534 | trump | Donald J. Trump | President | oracle | Oracle | ORACLE CORP | stock | purchase | 2026-08-28 | $50,001 - $100,000 | 50001 | 100000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 534 | 5 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-535 | trump | Donald J. Trump | President | meta | Meta | META PLATFORMS INC | stock | purchase | 2026-08-28 | $50,001 - $100,000 | 50001 | 100000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 535 | 5 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-629 | trump | Donald J. Trump | President | super-micro | Super Micro | SUPER MICRO COMPUTER INC | stock | purchase | 2026-08-28 | $15,001 - $50,000 | 15001 | 50000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 629 | 6 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-707 | trump | Donald J. Trump | President | coreweave | CoreWeave | COREWEAVE INC | stock | purchase | 2026-08-28 | $1,001 - $15,000 | 1001 | 15000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 707 | 7 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-718 | trump | Donald J. Trump | President | broadcom | Broadcom | BROADCOM INC | stock | sale | 2026-08-28 | $1,001 - $15,000 | 1001 | 15000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 718 | 7 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-725 | trump | Donald J. Trump | President | dell | Dell | DELL TECHNOLOGIES INC | stock | sale | 2026-08-28 | $15,001 - $50,000 | 15001 | 50000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 725 | 7 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-813 | trump | Donald J. Trump | President | tesla | Tesla | TESLA INC | stock | sale | 2026-08-28 | $50,001 - $100,000 | 50001 | 100000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 813 | 8 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-814 | trump | Donald J. Trump | President | ibm | IBM | IBM CORP | stock | sale | 2026-08-28 | $50,001 - $100,000 | 50001 | 100000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 814 | 8 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-829 | trump | Donald J. Trump | President | apple | Apple | APPLE INC | stock | sale | 2026-08-24 | $1,001 - $15,000 | 1001 | 15000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 829 | 8 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-905 | trump | Donald J. Trump | President | ibm | IBM | IBM CORP | stock | sale | 2026-08-24 | $1,001 - $15,000 | 1001 | 15000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 905 | 9 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-915 | trump | Donald J. Trump | President | alphabet | Alphabet | ALPHABET INC | stock | sale | 2026-08-24 | $1,001 - $15,000 | 1001 | 15000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 915 | 9 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-917 | trump | Donald J. Trump | President | vertiv | Vertiv | VERTIV HLDGS CO | stock | sale | 2026-08-24 | $1,001 - $15,000 | 1001 | 15000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 917 | 9 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-933 | trump | Donald J. Trump | President | nvidia | Nvidia | NVIDIA CORP | stock | purchase | 2026-08-24 | $1,001 - $15,000 | 1001 | 15000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 933 | 9 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-934 | trump | Donald J. Trump | President | qualcomm | Qualcomm | QUALCOMM INC | stock | purchase | 2026-08-24 | $1,001 - $15,000 | 1001 | 15000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 934 | 9 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 0BDCCC-1012 | trump | Donald J. Trump | President | oracle | Oracle | ORACLE CORP | stock | purchase | 2026-08-24 | $1,001 - $15,000 | 1001 | 15000 | 2026-09-17 | 2026-10-08 | no agreement in the index |  | trade report | 0BDCCC | 1012 | 10 |  | yes | by eye from scanned pages | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
