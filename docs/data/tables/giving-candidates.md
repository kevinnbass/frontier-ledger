# Federal candidates

Table `giving-candidates` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One Federal Election Commission candidate ID with direct campaign entries in the 2026 filing cycle. Personal gifts and AnthroPAC payments have separate net amounts.

Note: Office, district, party and roster as of Nov. 26, 2026. Gift 1752 counts one $3,500 receipt reported by Alex Bores for NY from Jonathan Marcus of New York. Of the June 1, 2026 payments in ActBlue filing 2034264, ActBlue refunded 804701921 on June 2 and forwarded 804701779 on June 3. Campaign filing 1982842 links receipt 10066410 to memo 10066410E without the ActBlue suffix. WG1 section 19 identifies the returned payment in section19_refunds_not_taken.tsv, line 2. The forwarded payment lists P2025 in the election field. The campaign receipt and memo list P2026. Both ActBlue receipts leave the field blank. The master election year can differ from the cycle and the gift designation. The study counts personal gifts from people it links to Anthropic through their reported work. Gifts date from Jan. 1, 2025 in reports received through Dec. 9, 2026. AnthroPAC payment reports through Nov. 23, 2026 cover the member series only. Blank PAC fields mean outside that source. Zero may mean no assigned payment or full cancellation. source_overlap uses positive net amounts, source_rows uses presence before offsets. Keep the two sources separate. Split line_nos and pac_record_keys on | to match giving-lines.line_no and contributions.record_key. Only those keys count. The study counts rows 587 and 1359 as parts of one Craig earmark. ActBlue names Evans for the full amount. The campaign receipt in his name shows half and does not cite ActBlue’s transaction ID. The election field reads P2025 on ActBlue’s payment and P2026 on Craig’s receipt. ActBlue’s receipt leaves that field blank. Craig’s campaign reports examined here cover transactions through September 30, 2026. Joint, leadership, shared and conflicting registrations stay outside the direct totals. The published Other PACs category retains three June gifts to C00916437, then a Senate campaign committee. Last report covers only the entries counted here. This site checks when each filing first appeared in the daily FEC archive and shows the latest of those dates. Registration statements and excluded gifts do not set this date. A conduit report or notice can set it. Districts come from the dated FEC candidate file. The linked statements cover selected registration changes. Individual statements or payment reports can list another district. McBride’s first filing 2010744 and ActBlue filing 2034271 list the same earmark. Amendment 2047378 omits the receipt. Line 1360 counts once as published.

- Rows: 331
- CSV: [giving-candidates.csv](giving-candidates.csv)
- Key: `candidate_id`
- Shown on the site at: `#/federal`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 192 | 0 |
| member_key | members | member_key | 192 | 0 |
| committee_id | giving-recipients | recipient_id | 298 | 33 |
| committee_id | contributions | payee_id | 192 | 139 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| candidate_id | id | FEC candidate ID. One row per ID in the 2026 filing cycle. |
| name | string | Candidate name as printed in the FEC candidate master. |
| office | id | Office in the Nov. 26, 2026 master. H means House and S means Senate. |
| state | id | State of the office, from the candidate master. |
| district | id | District as printed, including leading zeros. Senate entries may use 00 or a blank. |
| party | id | FEC candidate party code in the Nov. 26, 2026 master. |
| cycle | year | FEC two-year reporting cycle containing the transactions. |
| candidate_election_year | year | Election year in the candidate master. It can differ from the cycle or the designation on a gift. |
| linked_election_years | list | All election years for the same ID and committee in the linkage file. Values use \| as the separator. |
| committee_id | id | Receiving campaign committee. Match giving-lines.recipient_id or contributions.payee_id and the listed row keys. |
| designation | string | P for principal, A for authorized, historical for campaign status established by dated Forms 1 and 2. |
| bioguide | id | Match to members.bioguide through the FEC candidate ID when on the frozen roster. |
| member_key | id | Member page key on the Nov. 26, 2026 roster, when matched. |
| roster_status | string | Whether the candidate ID belongs to a member on that roster. |
| gift_lines | integer | Personal gift lines before adjustments. A return does not increase this count. |
| giver_count | integer | Distinct filed name groups with a positive net at this campaign. Do not add these counts across campaigns. |
| all_giver_groups | integer | All distinct study giver keys on assigned personal rows, including offsets. |
| personal_gift_amount_usd | usd | Sum of the signed counted column on personal gift lines before separate adjustments. |
| personal_refunds_usd | usd | Signed refunds on separate personal rows. Some gifts already reflect returns. |
| personal_shares_usd | usd | Signed deductions for repeated shares on any assigned personal rows. |
| personal_cents_usd | usd | Separate adjustments for filed cents assigned by the study. |
| personal_net_usd | usd | Net personal gifts assigned to the campaign, including recorded adjustments. The McBride total includes the first filing for line 1360. |
| pac_payments | integer | Positive payments by AnthroPAC to the campaign in the member source. Blank outside that source. |
| pac_positive_usd | usd | Positive campaign payment lines on AnthroPAC reports. Blank outside the member source. |
| pac_voids_usd | usd | Negative AnthroPAC payment lines, including voids. Blank outside the member source. |
| pac_net_usd | usd | Signed AnthroPAC payments in the member source. Never add to personal gifts. Blank outside that source. |
| pac_scope | string | Distinguishes outside the member source, no assigned row, fully offset, and positive net. |
| source_overlap | string | Channels with a positive assigned net. Neither means the assigned entries were fully offset. |
| source_rows | string | Channels with assigned rows, including entries later offset. |
| line_nos | list | Personal row keys in giving-lines.line_no, including adjustments. Values use \| as the separator. |
| pac_record_keys | list | PAC row keys in contributions.record_key, including voids. Values use \| as the separator. |
| last_item_date | date | Latest assigned transaction date including any return or correction. |
| files | list | FEC report numbers on assigned items, including conduits, notices and supplemental receipt or offset references. Values use \| as the separator. |
| unnumbered_rows | integer | Assigned rows still lacking a numbered filing after matching FEC image, submission and report references. |
| last_report_archive_day | date | Latest first appearance in a daily FEC archive among numbered reports cited by assigned items. |
| last_report_files | list | All numbered reports tied on that latest archive day. Values use \| as the separator. |
| last_report_urls | list | FEC filing links for those reports, in the same order. Values use \| as the separator. |
| candidate_master_line | integer | One-based row in cn.txt of the Nov. 26 FEC candidate master. |
| committee_master_line | integer | One-based row in cm.txt of the Nov. 26 FEC committee master. |
| linkage_rows | list | One-based rows of ccl.txt in the Nov. 26 FEC linkage archive. Values use \| as the separator. |
| linkage_ids | list | FEC linkage IDs in the same order as linkage_rows. Values use \| as the separator. |
| registration_files | list | Additional FEC Form 1 and 2 filing numbers checked for this committee, including later changes. Values use \| as the separator. |
| registration_note | string | A qualification on the dated registration or geography where needed. |
| candidate_url | url | FEC candidate page. The live record can change after this edition. |
| committee_url | url | FEC committee page. Names and types can change after the gift. |

## Rows

First 20 of 331 rows. The whole table is the CSV.

| candidate_id | name | office | state | district | party | cycle | candidate_election_year | linked_election_years | committee_id | designation | bioguide | member_key | roster_status | gift_lines | giver_count | all_giver_groups | personal_gift_amount_usd | personal_refunds_usd | personal_shares_usd | personal_cents_usd | personal_net_usd | pac_payments | pac_positive_usd | pac_voids_usd | pac_net_usd | pac_scope | source_overlap | source_rows | line_nos | pac_record_keys | last_item_date | files | unnumbered_rows | last_report_archive_day | last_report_files | last_report_urls | candidate_master_line | committee_master_line | linkage_rows | linkage_ids | registration_files | registration_note | candidate_url | committee_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H0AR01083 | CRAWFORD, ERIC ALAN RICK | H | AR | 01 | REP | 2026 | 2026 | 2026 | C00462374 | P | C001087 | crawford | member | 3 | 2 | 2 | 10500.00 | 0.00 | 0.00 | 0.00 | 10500.00 | 1 | 1000.00 | 0.00 | 1000.00 | net positive | both | both | 59\|60\|706 | p-2007147-22761031 | 2026-07-22 | 1919777\|2007147\|2025883 | 0 | 2026-10-15 | 2025883 | https://docquery.fec.gov/dcdev/posted/2025883.fec | 7 | 2960 | 10 | 259158 |  |  | https://www.fec.gov/data/candidate/H0AR01083/ | https://www.fec.gov/data/committee/C00462374/ |
| H0CA03078 | BERA, AMERISH | H | CA | 03 | DEM | 2026 | 2026 | 2026 | C00461061 | P | B001287 | bera | member | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1 | 1500.00 | 0.00 | 1500.00 | net positive | pac | pac |  | p-2031402-23350798 | 2026-09-30 | 2031402 | 0 | 2026-10-20 | 2031402 | https://docquery.fec.gov/dcdev/posted/2031402.fec | 20 | 2942 | 24 | 259155 |  | The November candidate file shows CA-03. Line 150 in AnthroPAC report 2031402 shows CA-06 with the same candidate and committee IDs. | https://www.fec.gov/data/candidate/H0CA03078/ | https://www.fec.gov/data/committee/C00461061/ |
| H0CA08135 | OBERNOLTE, JAY | H | CA | 23 | REP | 2026 | 2026 | 2026 | C00720078 | P | O000019 | obernolte | member | 24 | 17 | 17 | 72757.18 | 0.00 | 0.00 | 0.00 | 72757.18 | 1 | 3500.00 | 0.00 | 3500.00 | net positive | both | both | 130\|131\|132\|133\|300\|301\|302\|303\|304\|305\|410\|446\|447\|673\|674\|686\|801\|809\|810\|815\|816\|989\|1028\|1200 | p-1999114-22735683 | 2026-10-02 | 1945887\|1978495\|1994775\|1999114\|2023366\|2037178\|2046400 | 0 | 2026-11-05 | 2046400 | https://docquery.fec.gov/dcdev/posted/2046400.fec | 27 | 5987 | 31 | 260340 |  |  | https://www.fec.gov/data/candidate/H0CA08135/ | https://www.fec.gov/data/committee/C00720078/ |
| H0CA15213 | WAHAB, AISHA | H | CA | 14 | DEM | 2026 | 2026 | 2026 | C00933036 | P | W000832 | wahab | member | 4 | 3 | 3 | 14000.00 | 0.00 | 0.00 | 0.00 | 14000.00 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 754\|755\|1344\|1345 |  | 2026-11-13 | 2011697\|2053516 | 0 | 2026-12-03 | 2053516 | https://docquery.fec.gov/dcdev/posted/2053516.fec | 34 | 16914 | 38 | 271452 |  |  | https://www.fec.gov/data/candidate/H0CA15213/ | https://www.fec.gov/data/committee/C00933036/ |
| H0FL13158 | PAULINA LUNA, ANNA | H | FL | 13 | REP | 2026 | 2026 | 2026 | C00718239 | P | L000596 | luna | member | 2 | 2 | 2 | 5357.14 | 0.00 | 0.00 | 0.00 | 5357.14 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 339\|889 |  | 2026-08-31 | 1994540\|2025006 | 0 | 2026-10-15 | 2025006 | https://docquery.fec.gov/dcdev/posted/2025006.fec | 102 | 5952 | 97 | 259958 |  |  | https://www.fec.gov/data/candidate/H0FL13158/ | https://www.fec.gov/data/committee/C00718239/ |
| H0FL15104 | FRANKLIN, SCOTT MR. | H | FL | 18 | REP | 2026 | 2026 | 2026 | C00742247 | P | F000472 | franklin | member | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1 | 2500.00 | 0.00 | 2500.00 | net positive | pac | pac |  | p-2031402-23345086 | 2026-09-25 | 2031402 | 0 | 2026-10-20 | 2031402 | https://docquery.fec.gov/dcdev/posted/2031402.fec | 104 | 6351 | 98 | 260128 |  |  | https://www.fec.gov/data/candidate/H0FL15104/ | https://www.fec.gov/data/committee/C00742247/ |
| H0IN01150 | MRVAN, FRANK J. | H | IN | 01 | DEM | 2026 | 2026 | 2026 | C00727529 | P | M001214 | mrvan | member | 1 | 1 | 1 | 3500.00 | 0.00 | 0.00 | 0.00 | 3500.00 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 1286 |  | 2026-10-20 | 2036299 | 0 | 2026-10-22 | 2036299 | https://docquery.fec.gov/dcdev/posted/2036299.fec | 169 | 6112 | 173 | 259953 |  |  | https://www.fec.gov/data/candidate/H0IN01150/ | https://www.fec.gov/data/committee/C00727529/ |
| H0MA04192 | AUCHINCLOSS, JAKE | H | MA | 04 | DEM | 2026 | 2026 | 2026 | C00721449 | P | A000148 | auchincloss | member | 2 | 2 | 2 | 7250.00 | 0.00 | 0.00 | 0.00 | 7250.00 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 411\|792 |  | 2026-08-09 | 1995918\|2008735 | 0 | 2026-08-20 | 2008735 | https://docquery.fec.gov/dcdev/posted/2008735.fec | 188 | 6010 | 192 | 260197 |  |  | https://www.fec.gov/data/candidate/H0MA04192/ | https://www.fec.gov/data/committee/C00721449/ |
| H0MI02094 | HUIZENGA, WILLIAM P | H | MI | 04 | REP | 2026 | 2026 | 2026 | C00459297 | P | H001058 | huizenga | member | 6 | 3 | 3 | 21000.00 | 0.00 | 0.00 | 0.00 | 21000.00 | 2 | 3500.00 | 0.00 | 3500.00 | net positive | both | both | 404\|405\|431\|432\|433\|434 | p-1999114-22735685\|p-2031402-23350796 | 2026-09-30 | 1999114\|2023784\|2031402 | 0 | 2026-10-20 | 2031402 | https://docquery.fec.gov/dcdev/posted/2031402.fec | 204 | 2924 | 207 | 259116 |  |  | https://www.fec.gov/data/candidate/H0MI02094/ | https://www.fec.gov/data/committee/C00459297/ |
| H0MI10287 | MCCLAIN, LISA | H | MI | 09 | REP | 2026 | 2026 | 2026 | C00726042 | P | M001136 | mcclain | member | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1 | 1000.00 | 0.00 | 1000.00 | net positive | pac | pac |  | p-2013792-23134192 | 2026-08-06 | 2013792 | 0 | 2026-09-18 | 2013792 | https://docquery.fec.gov/dcdev/posted/2013792.fec | 215 | 6089 | 218 | 260039 |  |  | https://www.fec.gov/data/candidate/H0MI10287/ | https://www.fec.gov/data/committee/C00726042/ |
| H0NJ07261 | KEAN, THOMAS H. JR. | H | NJ | 07 | REP | 2026 | 2026 | 2026 | C00703058 | P | K000398 | kean | member | 2 | 2 | 2 | 3357.15 | 0.00 | 0.00 | 0.00 | 3357.15 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 77\|337 |  | 2026-05-04 | 1961457\|2047503 | 0 | 2026-11-13 | 2047503 | https://docquery.fec.gov/dcdev/posted/2047503.fec | 267 | 5721 | 268 | 259797 |  |  | https://www.fec.gov/data/candidate/H0NJ07261/ | https://www.fec.gov/data/committee/C00703058/ |
| H0NY02234 | GARBARINO, ANDREW | H | NY | 02 | REP | 2026 | 2026 | 2026 | C00729954 | P | G000597 | garbarino | member | 2 | 2 | 2 | 7000.00 | 0.00 | 0.00 | 0.00 | 7000.00 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 542\|576 |  | 2026-07-01 | 2027163\|2027192 | 0 | 2026-10-16 | 2027163\|2027192 | https://docquery.fec.gov/dcdev/posted/2027163.fec\|https://docquery.fec.gov/dcdev/posted/2027192.fec | 279 | 6150 | 279 | 260207 |  |  | https://www.fec.gov/data/candidate/H0NY02234/ | https://www.fec.gov/data/committee/C00729954/ |
| H0TN03254 | FLEISCHMANN, CHARLES J | H | TN | 03 | REP | 2026 | 2026 | 2026 | C00461822 | P | F000459 | fleischmann | member | 1 | 1 | 1 | 3500.00 | 0.00 | 0.00 | 0.00 | 3500.00 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 481 |  | 2026-06-09 | 2000966 | 0 | 2026-07-21 | 2000966 | https://docquery.fec.gov/dcdev/posted/2000966.fec | 346 | 2953 | 345 | 259153 |  |  | https://www.fec.gov/data/candidate/H0TN03254/ | https://www.fec.gov/data/committee/C00461822/ |
| H0TX04219 | FALLON, PATRICK | H | TX | 04 | REP | 2026 | 2026 | 2026 | C00750307 | P | F000246 | fallon | member | 2 | 2 | 2 | 7000.00 | 0.00 | 0.00 | 0.00 | 7000.00 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 375\|376 |  | 2026-05-13 | 1993491 | 0 | 2026-07-15 | 1993491 | https://docquery.fec.gov/dcdev/posted/1993491.fec | 357 | 6493 | 355 | 260206 |  |  | https://www.fec.gov/data/candidate/H0TX04219/ | https://www.fec.gov/data/committee/C00750307/ |
| H0TX11230 | PFLUGER, AUGUST LEE II | H | TX | 11 | REP | 2026 | 2026 | 2026 | C00719294 | P | P000048 | pfluger | member | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1 | 2500.00 | 0.00 | 2500.00 | net positive | pac | pac |  | p-2031402-23345085 | 2026-09-25 | 2031402 | 0 | 2026-10-20 | 2031402 | https://docquery.fec.gov/dcdev/posted/2031402.fec | 363 | 5973 | 360 | 260071 |  |  | https://www.fec.gov/data/candidate/H0TX11230/ | https://www.fec.gov/data/committee/C00719294/ |
| H0TX35015 | GONZALES, ERNEST ANTHONY TONY II | H | TX | 23 | REP | 2026 | 2026 | 2026 | C00706614 | P |  |  | outside roster | 1 | 1 | 1 | 3500.00 | 0.00 | 0.00 | 0.00 | 3500.00 |  |  |  |  | outside member source | personal | personal | 1620 |  | 2026-02-23 | 1963902 | 0 | 2026-04-15 | 1963902 | https://docquery.fec.gov/dcdev/posted/1963902.fec | 388 | 5760 | 383 | 259847 |  |  | https://www.fec.gov/data/candidate/H0TX35015/ | https://www.fec.gov/data/committee/C00706614/ |
| H0VA09055 | GRIFFITH, H MORGAN | H | VA | 09 | REP | 2026 | 2026 | 2026 | C00477240 | P | G000568 | griffith | member | 1 | 1 | 1 | 3500.00 | 0.00 | 0.00 | 0.00 | 3500.00 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 1128 |  | 2026-09-25 | 2024853 | 0 | 2026-10-15 | 2024853 | https://docquery.fec.gov/dcdev/posted/2024853.fec | 401 | 3066 | 397 | 259192 |  |  | https://www.fec.gov/data/candidate/H0VA09055/ | https://www.fec.gov/data/committee/C00477240/ |
| H0WA08046 | DELBENE, SUZAN K | H | WA | 01 | DEM | 2026 | 2026 | 2026 | C00459099 | P | D000617 | delbene | member | 9 | 9 | 9 | 30000.00 | 0.00 | 0.00 | 0.00 | 30000.00 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 907\|918\|919\|920\|939\|940\|959\|1063\|1275 |  | 2026-10-18 | 2032746\|2032813 | 0 | 2026-10-20 | 2032746\|2032813 | https://docquery.fec.gov/dcdev/posted/2032746.fec\|https://docquery.fec.gov/dcdev/posted/2032813.fec | 412 | 2919 | 407 | 259100 |  |  | https://www.fec.gov/data/candidate/H0WA08046/ | https://www.fec.gov/data/committee/C00459099/ |
| H0WA10034 | STRICKLAND, MARILYN | H | WA | 10 | DEM | 2026 | 2026 | 2026 | C00732826 | P | S001159 | strickland | member | 5 | 5 | 5 | 17500.00 | 0.00 | 0.00 | 0.00 | 17500.00 | 0 | 0.00 | 0.00 | 0.00 | no assigned row | personal | personal | 1017\|1042\|1069\|1070\|1326 |  | 2026-10-28 | 2019442\|2044291 | 0 | 2026-10-30 | 2044291 | https://docquery.fec.gov/dcdev/posted/2044291.fec | 414 | 6191 | 409 | 260161 |  |  | https://www.fec.gov/data/candidate/H0WA10034/ | https://www.fec.gov/data/committee/C00732826/ |
| H2AL03032 | ROGERS, MICHAEL | H | AL | 03 | REP | 2026 | 2026 | 2026 | C00367862 | P | R000575 | rogers | member | 10 | 9 | 9 | 35000.00 | 0.00 | 0.00 | 0.00 | 35000.00 | 1 | 2500.00 | 0.00 | 2500.00 | net positive | both | both | 387\|388\|541\|549\|719\|756\|777\|811\|857\|1091 | p-2007147-22761035 | 2026-09-21 | 1997075\|2007147\|2026949 | 0 | 2026-10-16 | 2026949 | https://docquery.fec.gov/dcdev/posted/2026949.fec | 435 | 1908 | 426 | 258986 |  |  | https://www.fec.gov/data/candidate/H2AL03032/ | https://www.fec.gov/data/committee/C00367862/ |
