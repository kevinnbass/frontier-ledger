# Frontier Ledger data

The short analyses and their tables have one text guide for each subject: [Money in elections](https://kevinnbass.github.io/frontier-ledger/guides/elections.md) · [Lobbying](https://kevinnbass.github.io/frontier-ledger/guides/lobbying.md) · [Congress](https://kevinnbass.github.io/frontier-ledger/guides/congress.md) · [Chips and export rules](https://kevinnbass.github.io/frontier-ledger/guides/chips.md) · [The government and AI](https://kevinnbass.github.io/frontier-ledger/guides/government.md) · [AI safety funding](https://kevinnbass.github.io/frontier-ledger/guides/safety.md) · [AI companies and AI in business](https://kevinnbass.github.io/frontier-ledger/guides/companies.md) · [Press and public claims](https://kevinnbass.github.io/frontier-ledger/guides/press.md).

The guide to all tables lists each table once, by the section of the site that shows it: [Part 1](https://kevinnbass.github.io/frontier-ledger/guides/tables.md) · [Part 2](https://kevinnbass.github.io/frontier-ledger/guides/tables-2.md) · [Part 3](https://kevinnbass.github.io/frontier-ledger/guides/tables-3.md) · [Part 4](https://kevinnbass.github.io/frontier-ledger/guides/tables-4.md) · [Part 5](https://kevinnbass.github.io/frontier-ledger/guides/tables-5.md).

The plain study [ai-grants-by-year](https://kevinnbass.github.io/frontier-ledger/analysis/ai-grants-by-year.html) spans 3 parts. [Part 1 · Rows 1–225](https://kevinnbass.github.io/frontier-ledger/analysis/ai-grants-by-year.html) · [Part 2 · Rows 226–425](https://kevinnbass.github.io/frontier-ledger/analysis/ai-grants-by-year-part-2.html) · [Part 3 · Rows 426–639](https://kevinnbass.github.io/frontier-ledger/analysis/ai-grants-by-year-part-3.html).

[Key figures from the published study](https://kevinnbass.github.io/frontier-ledger/key-figures.html) gives totals, rankings, dates and limits. Member gifts and federal categories overlap. Only the study’s recorded adjustments are included.

Read the [methods](https://kevinnbass.github.io/frontier-ledger/methodology.html), browse [candidates by FEC ID](https://kevinnbass.github.io/frontier-ledger/candidates/index.html) or find [spending by committees that Public First Action paid](https://kevinnbass.github.io/frontier-ledger/races/index.html), race by race. Those race pages leave out AI committees such as Think Big and American Mission. For the AI committees, for and against, read [AI committee money by race](https://kevinnbass.github.io/frontier-ledger/analysis/ai-committee-money-by-race.html). It leaves out two committees that the race pages count. A seat and a named candidate can have different spending records.

Use the [text directory](https://kevinnbass.github.io/frontier-ledger/directory.html) to browse by topic or state. The [table index](https://kevinnbass.github.io/frontier-ledger/directory-tables.html) pairs each table with its column definitions and full CSV. The catalog lists the index, parts and checksums under `directory`.

This folder holds the tables of the site's Data page as plain files. Each table is `tables/<name>.csv`: UTF-8, no byte-order mark, LF line ends, a header row, every cell quoted. The names drop the `capitol-ledger-` prefix the browser download uses.
`catalog.json` lists every table with its columns, types, meanings, keys, joins, row counts and sha256. `members/<bioguide>.json` holds one member's rows. `frontier-ledger-data.zip` holds this guide, the catalog and the tables.

## All tables in one JSON file

Download [political-records.json.gz](https://kevinnbass.github.io/frontier-ledger/data/political-records.json.gz) separately. It is packed with gzip. The CSV archive contains the catalog and this guide. The catalog’s `political_records` entry gives the byte length and SHA-256 of the file, packed and unpacked. [political-records.json](https://kevinnbass.github.io/frontier-ledger/data/political-records.json) is not packed and leaves out the rows of the largest tables. It names them under `without`. The file’s `data_sha256` identifies the CSV tables in the same edition.

Look up a table by name under `tables`. Each array in `rows` follows the order of `columns`. Each cell is the exact text of the corresponding CSV field. An empty string means a blank. Keep identifiers as text. For money, use decimal arithmetic. The table’s `csv` entry describes the original CSV file.

Read `guide_text`, `one_row_is` and the table’s `note` when present. The federal giving lines, member ledger and employer comparisons cover overlapping groups under different rules. Keep personal gifts, PAC payments and independent spending separate. The roster date applies to the roster. Check the coverage of each table.

Save the file as `political-records.json.gz`. This Python example reads one signed amount without rounding it.

```python
import gzip
import json
from decimal import Decimal
from pathlib import Path

data = json.loads(gzip.decompress(Path("political-records.json.gz").read_bytes()))
table = data["tables"]["giving-lines"]
names = [column["name"] for column in table["columns"]]
line = dict(zip(names, table["rows"][0]))
amount = Decimal(line["usd_counted"]) if line["usd_counted"] else None
print(line["line_no"], amount)
```

The guide the Data page puts in its download follows as written.

```
FRONTIER LEDGER

All tables in one JSON file are available separately at https://kevinnbass.github.io/frontier-ledger/data/political-records.json.gz
Each row is an array of strings in column order. A blank stays empty. Read dollar amounts as exact decimals. See the field guide and Python example at https://kevinnbass.github.io/frontier-ledger/data/README.md.

Research snapshot. Roster as of 2026-11-26. Check the website methodology for coverage, dates and qualifications.
Campaign amounts are in US dollars. Other funding lists retain their stated units. Dates can be years, months or full dates in year-month-day order. Preserve identifiers as text when importing these UTF-8 files.
In the campaign summary a zero indicates no positive net amount. A blank congressional panel total means no usable matched roster. An unavailable filing period has blank amounts.

How to join the tables
• Federal gifts. The study counts personal gifts from people it links to Anthropic through their reported work. An individual line can list Anthropic under occupation or leave the employer blank. The study table also includes variant spellings and entries with both fields blank. Gifts dated Jan. 1, 2025 onward, in reports received through Dec. 9, 2026. Only gift lines count as gifts. The study net adds all its signed rows once, including recorded refunds on their refund dates, duplicate shares removed and the cents restored to rounded amounts.
• giving-by-donor. The study uses “Names Anthropic on the line” as a label. Some entries list Anthropic under occupation or use a variant spelling. Others leave both employer and occupation blank in the study table. Keep the bases separate.
• Sum giving-lines.usd_counted once. Match giver_id to giving-givers and giving-giver-ranks, recipient_id to giving-recipients and category to giving-by-category.category_key. The summaries describe those same rows.
• The study groups filed names, sometimes with a city and state. Two people may share a group, and one person may have several spellings. The study counts personal gifts. The campaign ledger and the whole-person donor tables overlap with this count and use different rules. Keep them separate. Committees can collect for others. These labels follow the published study. Its rule uses committee type on the gift date. A joint committee’s full receipt may go to several participants. A gift held for a nominee does not establish that the nominee received it. The study uses itemized federal reports. Some small direct gifts are unitemized. State gifts and later reports are outside this count. The study could not match 15 conduit refund lines to a gift.
• The study puts three June 2026 gifts to Graham for Maine (C00916437) in Other PACs. It was still a Senate campaign committee when it received them. The committee changed its designation in October. The figures keep the study’s categories so readers can reproduce its totals. See FEC reports 1923347, 1923912, 1997298 and 2027026.
• ActBlue refunded the full $512.83 gift for the Alaska House nominee on July 30, 2026. The published study counts the gift without deducting this refund. The donor table lists the same return as -$512 on a whole-dollar line with a blank employer, outside the count. See FEC reports 1949164 and 2034267, refund line 9894482.
• Zinc’s September report lists technology services from DigiDems LLC. The service entries name Chris Pappas in the candidate fields. Their memos repeat donor names from August. No transaction reference links those entries to individual gifts. See FEC reports 2013337 and 2029278. The published category does not establish a remaining balance.
• McBride for Delaware first reported a $7,000 gift from Daisy Hollman. ActBlue also lists the earmark. An amendment received on November 12, 2026 omits the name and transaction. The study counts the first report once. The filings give no reason for the change and do not establish a refund. See FEC reports 2010744, 2034271 and 2047378. The supplied line index labels this group as naming another employer or none. All five entries name Anthropic. The study lists these conduit gifts separately from its Members row.
• ActBlue named Monty Evans on a $7,000 earmark for Angie Craig. Craig’s campaign listed Evans for $3,500 without ActBlue’s transaction ID. The election field reads P2025 on ActBlue’s payment and P2026 on Craig’s receipt. ActBlue’s receipt leaves that field blank. Craig’s campaign reports examined here cover transactions through September 30, 2026. In the study, that campaign line and the remaining $3,500 on ActBlue’s report make up one gift. See FEC reports 2003115 and 2034267.
• Gift 3243. Steven Bills gave New Democrat Coalition Action Fund $5,000 twice. The study counts one gift dated June 15, 2026. The filings point to April 30 as the date of the gift the fund kept. April 30. ActBlue received and forwarded the money that day under suffix 795939335. The fund recorded receipt 20051279. June 15. The fund recorded receipt 20229768. ActBlue used suffix 808204481 for this gift, its June 21 payment to the fund, its June 26 refund to Bills and the return from the fund dated June 28. The fund’s June 29 refund cites June 22, the date on its ActBlue memo 20229768E. The refund gives no original receipt ID. These entries describe one refund. Fund, April 1977074 · line 5 (20051279) · line 6 (20051279E). ActBlue, April 2034260 · line 320943 (SA11AI_795939335) · line 6817775 (SB23_795939335). Fund, June 2000502 · line 4 (20229768) · line 5 (20229768E) · line 815 (500485383). ActBlue, June 2034264 · line 386252 (SA11AI_808204481) · line 8552021 (SB23_808204481) · line 9605957 (SB28A_808204481) · line 5358395 (SA16_808204481). https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L49
• Gift 1752. ActBlue recorded two $3,500 payments from Jonathan Marcus of New York on June 1, 2026. The study counts one receipt reported by Alex Bores for NY. ActBlue refunded the payment with suffix 804701921 on June 2. ActBlue sent the payment with suffix 804701779 to the campaign on June 3. The campaign linked its June 1 receipt 10066410 to its June 3 memo 10066410E. Neither line gives the ActBlue suffix. The forwarded payment lists P2025 in the election field. The campaign receipt and memo list P2026. Both ActBlue receipts leave the field blank. ActBlue, returned 2034264 · line 3003224 (SA11AI_804701921) · line 9627476 (SB28A_804701921). ActBlue, forwarded 2034264 · line 3003225 (SA11AI_804701779) · line 5476037 (SB23_804701779). Campaign 1982842 · line 18 (10066410) · line 19 (10066410E). Earlier note https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/wide_all_lines_outside.tsv#L49 · Section 19 identifies the refunded payment https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/section19_refunds_not_taken.tsv#L2 · Counted row https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/wide_all_lines_outside.tsv#L48
• Federal gift source https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/tree/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record
• giving-candidates. The study counts personal gifts from people it links to Anthropic through their reported work. An individual line can list Anthropic under occupation or leave the employer blank. Gifts date from Jan. 1, 2025 onward and appear in reports received through Dec. 9, 2026. The member records cover AnthroPAC payments through Nov. 23, 2026. Each campaign here links to one FEC candidate ID in the 2026 filing cycle. Office, district, party and roster reflect Nov. 26, 2026. Districts come from the dated FEC candidate file. The linked statements cover selected registration changes. Individual statements or payment reports can list another district. Sources show which amounts remain positive after recorded refunds and voids. Count the signed entries in each channel once. Keep the two channels separate. A dash in the PAC column means the source does not cover that candidate. A zero can mean no payment assigned or a payment canceled in full.
• Use line_nos with giving-lines.line_no and pac_record_keys with contributions.record_key. A vertical bar separates keys. Use only the listed keys. The directory assigns direct entries to a specific campaign committee. A conduit earmark by itself cannot show what the campaign received or kept. A joint committee can distribute a receipt among several participants. Givers are distinct study name groups with a positive balance for this campaign. A group may cover more than one person, and one giver may appear in several groups or campaigns.
• Last report covers only the entries counted here. We check when each filing first appeared in the daily FEC archive and show the latest of those dates. Registration statements and excluded gifts do not set this date. A conduit report, notice or adjustment can set it. AnthroPAC reports what it paid and voided. Campaigns can report different receipts. See the campaign directory at https://kevinnbass.github.io/frontier-ledger/#/federal?view=candidates.
• AnthroPAC source https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/panel2_pac_gifts_lines.tsv
• FEC master files at the source, which can change after the snapshot. https://www.fec.gov/files/bulk-downloads/2026/ccl26.zip · https://www.fec.gov/files/bulk-downloads/2026/cm26.zip · https://www.fec.gov/files/bulk-downloads/2026/cn26.zip
• anthropac-by-recipient-type. The study uses the congressional roster of Nov. 26, 2026. Reports cover April 3 through November 23, 2026. AnthroPAC is Anthropic’s political action committee. Personal gifts stay separate. A joint fundraiser may split a payment among several participants.
• Match bioguide to members.bioguide. Split campaign_keys, leadership_keys and joint_keys on | for contributions.record_key. Each payment and void appears once in that ledger. Each void already reduces the net. Fully offset and No line both yield zero.
• Payments to committees linked to multiple candidate IDs stay in the member study. The candidate directory omits those payments. The two views overlap. Keep their totals separate. Open a member with https://kevinnbass.github.io/frontier-ledger/#/federal?view=pac-members&member={member_key}. Use &payment={record_key} instead for one signed line.
• anthropac-other-payments. Reports cover April 3 through November 23, 2026. Only registered party committees count toward party subtotals. The committee’s name alone does not establish its affiliation. Only the payee ID on the payment establishes the link. When it is missing, the receipt supplies a separate reference only. Keep the evidence note with the profile. Count the payment once, even if the recipient also reports it.
• https://kevinnbass.github.io/frontier-ledger/#/federal?view=pac-other&payment={record_key} opens the payee and both sides of the filing search. Archive through Dec. 9, 2026. Excludes operating costs. Later filings may change the record.
• Member study at https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/panel2_pac_gifts_lines.tsv · FEC filer https://www.fec.gov/data/committee/C00946111/?cycle=2026 · Committee master (live ZIP) https://www.fec.gov/files/bulk-downloads/2026/cm26.zip
• independent-spending-by-candidate. 32 of 49 candidates, 357 of 411 items. $36,165,431.43 ranked out of $36,638,718.62. $473,287.19 excluded. Rank by the sum for and against each candidate on 2026-designated Schedule E items. Includes in-kind production, explicit actual costs and partial payments. Excludes refunds, estimates, unpaid balances, disputed follow-ups and other election years. Covers these committees and races only. 6 of the 7 committees that reported receipts from Public First Action have items here. Reports through November 23, 2026, or November 30, 2026 for Abundant Future.
• independent-spending-lines. Count each record_key once. It combines FEC file and one-based physical line, including the header. Use candidate_id to join the named candidate. The as-filed name and ID stay alongside the resolved ID. A vertical bar separates list values.
• independent-spending-joins. Match race_row_key to independent-spending-lines and signals-races. This key groups all the items for one spender, race, candidate and side. Do not add the same amounts across tables. A seat_member_key locates the officeholder on November 26, 2026. Only named_member_key or candidate_page_key identifies a named subject on Money and actions.
• Published item total for these committees and races. Includes a refunded ad buy, estimates, unpaid amounts, one in-kind item, two disputed follow-up entries and a 2028 designation. The filings identify the spending committee and named candidate. They do not identify which donor’s money went to a particular ad. Race scenario only. Multiply the historical amount from the first receipt date by the displayed share of receipts directly from Public First Action and then by 40% or 50%. No filing here traces specific Anthropic dollars to an ad. The ceilings share committee limits across races. Only receipts directly from Public First Action enter the share. Including later transfers between committees could count the same receipt again.
• The original total, refund, two disputed payments, ranking rules and FEC filings are at https://kevinnbass.github.io/frontier-ledger/#/patterns?view=spending-method.
• committee-period-totals. FEC electronic archives from January 1, 2025 through December 9, 2026. Each pair covers the full dates shown, including earlier starts for periods ending in 2025. The two amounts cover the whole committee, including whatever transfers it reported. Never add them to each other, to individual gifts or ads, or across linked committees. Blank amounts are unavailable. A filing gap alone does not show that a report was due. Use the period amounts only. Annual and election-cycle figures can cover much longer spans. Never add the two columns together or combine linked committees.
• Use period_key once. The committee_id can match many reporting periods. Select one exact date range before joining. A displayed 0.00 is a filed zero.
• giving-lines.recipient_id is the receiver or holder. fec_filer_id may be an intermediary. Date overlap alone cannot identify a transaction. Keep the study’s original citations even if a later amendment supplies the period totals.
• Reports reflect the highest version observed for the same dates, including any skipped amendment numbers as noted. The archive date is the first daily file containing that version. The time the FEC received it can differ. A gap alone says nothing about whether a filing was due.
• committee-period-totals columns
  period_key (id) · Filer ID with the exact period dates, or an unavailable suffix for a coverage note.
  committee_id (id) · FEC filer ID. For Public First Action Inc. this identifies an electioneering filer.
  committee (string) · Name in the November 26, 2026 FEC committee master. See filed_name for the report.
  role (string) · Committee, filing intermediary only, or electioneering filer. A filer may act for someone else.
  status (string) · Reported gives a full signed pair. Unavailable means the archive lacks a qualifying pair.
  coverage_from (date) · First date covered by this report. A full period may begin before 2025.
  coverage_through (date) · Last date covered by this report. It varies by committee.
  receipts_usd (usd) · Signed total receipts for these dates, including all sources the committee reports.
  disbursements_usd (usd) · Signed total disbursements for the same dates. Voids can result in a negative amount.
  last_period (integer) · 1 for the latest covered dates of this filer, 0 for earlier dates, blank if unavailable.
  note (string) · Coverage, amendment, sign or filing qualification. Absence alone says nothing about a duty to file.
  filed_name (string) · Committee name in the selected form record.
  form (id) · Electronic form code. N indicates an original, A an amendment and T a termination.
  report_code (id) · Report code in the selected Form 3 or Form 3X.
  report_type (string) · Meaning of that report code. Year-end reports still use only the period fields.
  file_number (id) · FEC file number of the selected version for these dates.
  archive_day (date) · First daily archive containing this version. The exact receipt time may differ.
  filing_url (url) · Original electronic filing. The form follows the HDR record on physical line 2.
  report_url (url) · FEC browser view of this version of the report.
  format_version (id) · FEC electronic layout version on the header.
  receipts_field (integer) · Field number starting at 1 on line 2. Form 3 uses 46, Form 3X uses 24.
  disbursements_field (integer) · Field number starting at 1 on line 2. Form 3 uses 57, Form 3X uses 26.
  original_file (id) · Original FEC file number for this period. An amendment refers to it in its header.
  amendment_number (integer) · Selected amendment sequence number or 0 for an original.
  version_files (list) · All observed file numbers for these dates, in order. Only the last supplies the pair. A vertical bar separates values.
  version_numbers (list) · Amendment sequence corresponding to version_files. Zero denotes the original. A vertical bar separates values.
  version_forms (list) · Filed forms in version order, including any change from Form 3 to Form 3X. A vertical bar separates values.
  version_codes (list) · Filed report codes in version order. A vertical bar separates values.
  version_days (list) · First daily archive for each version in version order. A vertical bar separates values.
  skipped_amendments (list) · Intermediate sequence numbers absent from these archives. No version is imputed. A vertical bar separates values.
  gap_from (date) · First uncovered day between the preceding report and this report, where applicable.
  gap_through (date) · Last uncovered day immediately before this report, where applicable.
  context_files (list) · When period totals are unavailable, other submissions in the archive for this filer. A vertical bar separates values.
  context_forms (list) · Filed forms for context_files. These supply no period totals. A vertical bar separates values.
  context_days (list) · First daily archive for each context filing, in the same order. A vertical bar separates values.
  context_urls (list) · Direct FEC electronic filings for those context documents, in the same order. A vertical bar separates values.
  committee_type (id) · Filer type from the November 26, 2026 committee master. It may have changed across reports.
  master_line (integer) · One-based line in cm.txt from the November 26, 2026 FEC committee master.
  appears_in (list) · Site sources for this ID. Giving-lines means filer. Giving-recipients means receiver or holder. A vertical bar separates values.
  archive_through (date) · Last daily FEC electronic filing archive checked. Paper filings are outside this series.
  committee_url (url) · FEC profile for the filer ID in the 2026 cycle.
  filings_url (url) · FEC filing index for the filer. Live listings can change after this edition.
• Receipt and return checks. https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns
• The filing archive runs through December 9, 2026. Coverage ends with each report period. Later filings, unitemized payments and different identifiers can escape the comparison.
• The ActBlue comparison uses transaction suffixes. The PAC filing on federal gift 3243 shows why a different identifier needs a separate check. A return can already be reflected in the balance.
• Split list fields on |. Use contributions.record_key for member entries and giving-lines.line_no for the federal study. Use each table on its own terms.
• ld-checks. One member allocation from a personal LD-203 item without an earlier receipt match to an FEC committee ID. Keep payee and honoree separate. A joint item has two allocations. Use allocated_usd once per record_key. A comparison does not change the disclosure.
  record_key (id) · Member ledger entry key. Blank on related lines outside the retained member amount.
  bioguide (id) · Congressional Bioguide ID of the member credited under the study rules.
  member (string) · Member credited under the study rules. A committee may have several beneficiaries.
  lobbyist (string) · Lobbyist name on the personal contribution disclosure.
  registrant (string) · Registered firm attached to the disclosure. A committee can report another employer.
  item (id) · LD-203 filing identifier and item position. Two member allocations share one joint item.
  item_position (integer) · Position starting at one in the contribution items on the disclosure.
  payee (string) · Payee printed on the LD-203 item, retained even when identification remains open.
  honoree (string) · Honoree printed on the LD-203 item. This does not establish who received the money.
  disclosure_date (date) · Date on the LD-203 contribution item. Other records can give a different date.
  disclosed_usd (usd) · Full amount of the LD-203 item, repeated for the two shares of one joint gift.
  allocated_usd (usd) · Amount of this item credited to this member in contributions.
  disclosure_url (url) · Public LD-203 disclosure. Locate the contribution by its item position.
  study_url (url) · Public study record for the member entry at the revision used here.
  receipt_result (string) · How the identified records compare. An agreement on date and amount alone is insufficient.
  receipt_note (string) · Reason and limits of the receipt comparison, including other payees and transfers.
  identity_note (string) · Name, firm or other identity evidence and qualifications.
  return_note (string) · Whether the checked records establish another return for the disclosed gift.
  receipt_date (date) · Individual receipt date in the compared filing. It can differ from a memo or disclosure.
  receipt_usd (usd) · Compared receipt amount, combining its split lines before comparison where applicable.
  earmark_date (date) · Date on the intermediary’s earmark entry where cited.
  description_date (date) · Date printed within a purpose or memo on the compared individual receipt.
  memo_date (date) · Date field of a linked intermediary memo on the recipient report. May describe an aggregate.
  examined_ids (list) · FEC committee IDs examined. Inclusion need not establish the payee. A vertical bar separates values.
  period_start (date) · Start of the recipient comparison. For the earlier cohort this is the earliest relevant date in the linked records.
  period_end (date) · Last covered date of the comparison interval or reporting period. Later filings can exist.
  period_note (string) · Coverage qualifications for the named committee or related identifications.
  report_numbers (list) · Selected recipient report numbers for the interval, grouped by committee in examined order. A vertical bar separates values.
  primary_url (url) · FEC report for the comparison, which may show only a related transaction.
  attribution_dates (list) · Dates of any downstream attribution memos on a pooled transfer. A vertical bar separates values.
  comparison_count (integer) · Number of ld-evidence records for this allocation, including other-party comparisons.
  additional_deduction_usd (usd) · Additional member deduction established by this comparison. Zero leaves prior entries intact.
  methodology_url (url) · Public methodology with the comparison rules, limits and links to the related tables.
  entry_url (url) · Link to this comparison row in the public evidence table.
• ld-evidence. One FEC entry compared with one disclosure allocation, including other donors, memos and earlier versions. Join by record_key. The same transaction can appear for more than one allocation. Do not sum these comparisons. Blank line numbers leave a filing and transaction ID. These comparisons show selected fields. A blank here can have a value in the original filing.
  record_key (id) · Member ledger entry key. Blank on related lines outside the retained member amount.
  role (string) · How this filing entry is used. Individual receipts, memos and transfers can overlap.
  filing (id) · FEC electronic filing number for this record.
  line (integer) · Physical line counting the electronic filing header as one, where located.
  transaction (id) · Transaction ID as reported within the indicated filing.
  schedule (id) · FEC schedule and line code, when recorded.
  committee_id (id) · FEC committee ID of the filer of this entry or the account being compared.
  filed_name (string) · Name from the filed contributor or payee fields. A comparison may identify another party.
  date (date) · Transaction date from the filing entry.
  amount_usd (usd) · Amount on this filing entry. Memos and related records are separate from the gift.
  election (id) · Election designation where filed. P and G refer to primary and general elections.
  employer (string) · Employer field on the compared filing when present.
  occupation (string) · Occupation field on the compared filing when present.
  reference (id) · Related transaction ID where given, including references to memos or pooled transfers.
  memo (string) · Memo text from the filing entry where recorded.
  purpose (string) · Reported purpose text from the entry where recorded.
  selected_filing (id) · Filing used for this period. Earlier versions appear for comparison only.
  detail (string) · Reason for including a record or a qualification about the link.
  filing_url (url) · FEC electronic report containing this record.
  image_url (url) · FEC filing image for the cited entry where located.
  methodology_url (url) · Public methodology with the comparison rules, limits and links to the related tables.
  entry_url (url) · Link to this comparison row in the public evidence table.
• refund-checks. One committee return compared with other receipts for the same donor and committee. See refund-pools for the balance. Two returns can share a balance. Alternative dates describe the same dollars. The exact receipt can remain open.
  return_key (id) · Committee return identified by filing, physical line and transaction ID.
  pool_key (id) · Key combining committee ID and donor for one set of receipts and returns.
  bioguide (id) · Congressional Bioguide ID of the member credited under the study rules.
  member (string) · Member credited under the study rules. A committee may have several beneficiaries.
  source (string) · Member series under comparison, employees or lobbyists. Keep the two separate.
  committee_id (id) · FEC committee ID of the filer of this entry or the account being compared.
  filed_name (string) · Name from the filed contributor or payee fields. A comparison may identify another party.
  return_date (date) · Return date on the cited committee or intermediary entry.
  returned_usd (usd) · Full amount on the return, shown as a positive number.
  election (id) · Election designation where filed. P and G refer to primary and general elections.
  filing (id) · FEC electronic filing number for this record.
  line (integer) · Physical line counting the electronic filing header as one, where located.
  transaction (id) · Transaction ID as reported within the indicated filing.
  schedule (id) · FEC schedule and line code, when recorded.
  candidate_lines (list) · Receipt keys in refund-lines for this return. Alternatives apply when exact_receipt_open is true. A vertical bar separates values.
  finding (string) · How the committee return relates to the receipts in this group.
  explanation (string) · Reasons for the result and any competing reading of the dates or references.
  exact_receipt_open (boolean) · True if the compared evidence leaves two possible receipt assignments.
  study_dates (list) · Retained receipt dates under the published treatment in an open case. Repeated dates are distinct entries. A vertical bar separates values.
  alternative_dates (list) · Retained receipt dates under the other assignment in an open case. A vertical bar separates values.
  period_start (date) · First day of the comparison interval or reporting period for this row.
  period_end (date) · Last covered date of the comparison interval or reporting period. Later filings can exist.
  filing_url (url) · FEC electronic report containing this record.
  study_returned_lines (list) · Receipt keys treated as returned in the published balance for an open case, including any separate return. A vertical bar separates values.
  study_retained_lines (list) · Receipt keys retained in the published balance for an open case. A vertical bar separates values.
  alternative_returned_lines (list) · Receipt keys treated as returned under the other possible assignment in this group. A vertical bar separates values.
  alternative_retained_lines (list) · Receipt keys retained under the other possible assignment in this group. A vertical bar separates values.
  additional_deduction_usd (usd) · Additional member deduction established by this comparison. Zero leaves prior entries intact.
  methodology_url (url) · Public methodology with the comparison rules, limits and links to the related tables.
  entry_url (url) · Link to this comparison row in the public evidence table.
• refund-pools. One donor and one committee across the receipts and returns examined for a balance. Sum Receipt lines and subtract Return lines in refund-lines once per pool_key. Compare kept_usd with ledger_usd. Keep employees and lobbyists separate.
  pool_key (id) · Key combining committee ID and donor for one set of receipts and returns.
  bioguide (id) · Congressional Bioguide ID of the member credited under the study rules.
  member (string) · Member credited under the study rules. A committee may have several beneficiaries.
  committee_id (id) · FEC committee ID of the filer of this entry or the account being compared.
  source (string) · Member series under comparison, employees or lobbyists. Keep the two separate.
  contributor (string) · Contributor name on the corresponding ledger entry.
  record_keys (list) · Matching positive record_key values in contributions. Shares can use the same filing. A vertical bar separates values.
  period_start (date) · First day of the comparison interval or reporting period for this row.
  period_end (date) · Last covered date of the comparison interval or reporting period. Later filings can exist.
  report_numbers (list) · Selected recipient report numbers for the interval, grouped by committee in examined order. A vertical bar separates values.
  receipt_count (integer) · Count of Receipt lines included in this balance.
  return_count (integer) · Count of Return lines included in this balance.
  receipts_usd (usd) · Sum of Receipt amounts in refund-lines for this group.
  returns_usd (usd) · Sum of Return amounts in refund-lines before subtraction.
  kept_usd (usd) · Receipts minus returns within this group. This balance can agree even if the exact receipt remains open.
  ledger_usd (usd) · Sum of the linked member entries in contributions.
  difference_usd (usd) · Receipts less returns, minus the amount in the linked ledger entries.
  methodology_url (url) · Public methodology with the comparison rules, limits and links to the related tables.
  entry_url (url) · Link to this comparison row in the public evidence table.
• refund-lines. One filing entry used to check a donor and committee balance or explain a separate transaction. Only the Receipt and Return roles enter the balance. A service expense, a memo or a related payment does not count again.
  pool_key (id) · Key combining committee ID and donor for one set of receipts and returns.
  line_key (id) · Filing number, physical line and transaction ID of the evidence record.
  role (string) · Receipt adds to the balance and Return subtracts from it. All other roles supply context only.
  committee_id (id) · FEC committee ID of the filer of this entry or the account being compared.
  filing (id) · FEC electronic filing number for this record.
  line (integer) · Physical line counting the electronic filing header as one, where located.
  transaction (id) · Transaction ID as reported within the indicated filing.
  schedule (id) · FEC schedule and line code, when recorded.
  date (date) · Transaction date from the filing entry.
  amount_usd (usd) · Amount on this filing entry. Memos and related records are separate from the gift.
  election (id) · Election designation where filed. P and G refer to primary and general elections.
  filed_name (string) · Name from the filed contributor or payee fields. A comparison may identify another party.
  purpose (string) · Reported purpose text from the entry where recorded.
  memo (string) · Memo text from the filing entry where recorded.
  reference (id) · Related transaction ID where given, including references to memos or pooled transfers.
  record_key (id) · Member ledger entry key. Blank on related lines outside the retained member amount.
  ledger_date (date) · Date on the linked member entry. For an LD-203 allocation this is the disclosure date.
  disclosure_item (id) · LD-203 filing and item position corresponding to a retained lobbyist entry.
  disclosure_url (url) · Public LD-203 disclosure. Locate the contribution by its item position.
  study_url (url) · Public study record for the member entry at the revision used here.
  filing_url (url) · FEC electronic report containing this record.
  methodology_url (url) · Public methodology with the comparison rules, limits and links to the related tables.
  entry_url (url) · Link to this comparison row in the public evidence table.
• actblue-checks. One ActBlue receipt ID cited by the study of federal gifts, with any member allocations using that receipt ID. A matching return uses the same transaction suffix. Blank return fields leave other identifiers open. The two studies overlap. Do not add them.
  receipt_transaction (id) · ActBlue receipt transaction ID from a federal study gift.
  receipt_date (date) · Individual receipt date in the compared filing. It can differ from a memo or disclosure.
  filed_name (string) · Name from the filed contributor or payee fields. A comparison may identify another party.
  receipt_usd (usd) · ActBlue amount before allocation to any shares or subtraction of returns.
  earmark (string) · Designation printed by ActBlue on the individual receipt.
  study_filing (id) · ActBlue filing number cited by the federal study, including earlier versions.
  receipt_filing (id) · ActBlue filing containing the receipt in the selected report series.
  receipt_line (integer) · Physical receipt line in the selected ActBlue report, starting at one.
  gift_lines (list) · Numbers in giving-lines citing this ActBlue receipt. Multiple entries can split one payment. A vertical bar separates values.
  study_gift_usd (usd) · Amount on the indicated study gift lines before offsets. A committee line can hold the other part.
  record_keys (list) · Matching positive record_key values in contributions. Shares can use the same filing. A vertical bar separates values.
  member_filings (list) · Original ActBlue filing pointers in contributions, in record_keys order. A vertical bar separates values.
  other_gift_line (id) · Committee line in giving-lines carrying the other part of a divided receipt.
  return_transaction (id) · ActBlue return ID with the same suffix as the receipt, if located.
  return_filing (id) · Selected ActBlue filing containing the matching return.
  return_line (integer) · Physical return line in that ActBlue report, starting at one.
  return_date (date) · Return date on the cited committee or intermediary entry.
  returned_usd (usd) · Full amount on the return, shown as a positive number.
  return_memo (string) · Memo on the ActBlue return entry, where available.
  gift_offset (id) · Federal study line number already subtracting the return, if any.
  member_offset (id) · Member ledger key already subtracting the return, if any.
  receipt_url (url) · FEC report containing the selected ActBlue receipt.
  return_url (url) · FEC report containing the ActBlue return with a corresponding transaction suffix.
  result (string) · What the matching identifier establishes and how the two studies treat the return.
  methodology_url (url) · Public methodology with the comparison rules, limits and links to the related tables.
  entry_url (url) · Link to this comparison row in the public evidence table.
• conduit-periods. One intermediary filing and its coverage dates, type of check and counts where available. Name searches and transaction searches differ. Counts cover the individual lines screened in a report across donors. A blank count is unavailable.
  conduit (string) · Intermediary named on the report, ActBlue or WinRed.
  committee_id (id) · FEC committee ID of the filer of this entry or the account being compared.
  filing (id) · FEC electronic filing number for this record.
  period_start (date) · First day of the comparison interval or reporting period for this row.
  period_end (date) · Last covered date of the comparison interval or reporting period. Later filings can exist.
  amends (id) · Earlier FEC report referenced for this amendment where applicable.
  check_type (string) · Scope of the comparison. Earlier name searches have more limited coverage.
  refund_lines (integer) · Individual nonmemo SB20 and SB28 lines screened across donors, where available.
  negative_lines (integer) · Individual nonmemo negative Schedule A lines screened across donors, where available.
  filing_url (url) · FEC electronic report containing this record.
  methodology_url (url) · Public methodology with the comparison rules, limits and links to the related tables.
  entry_url (url) · Link to this comparison row in the public evidence table.
• Match contributions to members by bioguide, to donors by donor_key and to recipients by recipient_key. Use record_key to identify an entry. Multiple allocations can share a filing or transaction.
• Sum amount_usd, including negative adjustments, by bioguide and source. Keep employees, AnthroPAC and lobbyists separate. A routed gift can include amounts for party organizations.
• LD-203 entries can have a shared item identifier. The net column amount_usd already includes partial refunds. Use the supporting filing fields to inspect the campaign line. The original amount can repeat across shares.
• Use seats.committee with panels.code and seats.member_id with members.bioguide. Only seats marked counted=true enter the published panel totals. A member may serve on several panels. Panel totals belong to members and overlap.
• Match roles and lobbying reports to bills on both congress and bill. Report links document disclosure of an issue. They do not establish an official position or explain a vote.
• Separate payments, announcements, outside committee receipts and spending. Some describe different steps in a single flow of money.
• The employer comparison has its own period and counting rules. The posting comparison is a draft study with a separate sample. Neither replaces the main contribution ledger.
• Match network-records.member_id with network-index.id. Direction matters for outside spending. The wider study overlaps the main ledger and covers a different period.

AI bills, statements and staff
• Match ai-bill-sponsors to ai-bills on both congress and bill, and to members by bioguide where november_roster is true.
• The bills table holds three groups that overlap. Use ai_words, chip_exports and named_in_anthropic_reports to separate them.
• The statements come from searches and are not a full record. A missing member is not evidence of silence.
• Match letter-signers to joint-letters on letter_id. Each signer has a Bioguide ID. Join to members only where november_roster is true. A joint letter can also appear in statements, once for each signer the study holds.

Government
• Amounts in lobbying-reports must not be added across registrants. Anthropic’s own figure includes what it paid its firms.
• The posts in lobbyists-by-company overlap. One person can have served in several places.

AI safety
• Amounts in testing-groups-paid and groups-led-by-trustees cover grants on any subject. Do not add them to each other or to ai-safety-grants. The same awards appear in more than one.
• In ai-safety-grants, recipient uses the site’s display name. The as_listed field preserves the original name except for “Contest winners”, the site’s label where the funder gives no organization.
• Other funders cover multiple causes. Keep these lists separate from the advanced AI grants. Preserve decimal amounts as text. A blank means unknown or inapplicable. Where reported amounts conflict, see the record’s note.
• sff-grants · Survival and Flourishing Fund · 2019 Q3 to 2026 · captured 2026-12-20 UTC.
One line per amount. Open a listing to compare sources and matching terms. A recommendation alone cannot show what was paid.
736 printed amounts on 586 listings. Group amounts by listing ID. Several amounts can appear on one line.
SFF lists projects across causes. The overview includes Initiative Committee entries and may omit recent recommendations. Companion reports help interpret the list. Entries found only in those reports stay outside it.
A named source is the one shown for that amount. It cannot establish who evaluated it, who paid or what the project received. The receiving charity may differ from the organization. SFF prints a dollar sign without a currency code.
A pledge depends on matching donations. An earlier grant can cover part of a recommendation. Never add the earlier figure, cap or round breakdown. Some pages disagree and a committee line appears twice. Both copies and conflicting figures remain visible.
All Recommendations · https://survivalandflourishing.fund/recommendations
Initiative Committee · https://survivalandflourishing.fund/initiative-committee
• ea-funds-grants · EA Funds · 2017 Q1 to 2026 Q2 · captured 2026-12-20 UTC.
These are all the recommendations in the public file. Even the Long-Term Future Fund covers work outside AI safety. Payment status is unknown.
1,694 recommendations across 5 fund labels and 39 round labels.
EA Funds gives a year and round. Publication can lag decisions. This file says nothing about private grants or later rounds. A listing alone does not establish final approval, payment, receipt or who contributed to the fund.
The download preserves separate fund labels, joint and anonymous grantees, and descriptions of pending or conditional terms. The database displays amounts in USD. Use the record number after the CSV header or the issuer ID to find a recommendation. Some descriptions span several lines.
Grants Database · https://funds.effectivealtruism.org/grants
Original CSV · https://funds.effectivealtruism.org/api/grants
• manifund-grants · Manifund · July 2023 to December 2026 · captured 2026-12-20 UTC.
Use Manifund’s project tags to find work in AI safety and other fields. Directing a budget need not involve personal giving. A platform entry alone cannot show cash received.
The index lists 3,645 project donations. Of these, 368 also appear in the regranting ledger. There are 4 separate withdrawal entries and 11 selected notices.
This covers the index’s USD entries on grant projects through December 19, 2026, plus selected public notices. Projects without such entries, certificate and dummy projects, bids and transfers with no stated amount are outside the list. Notices are selective and may report a return, a proposal or a declined offer. Three notices use a dollar sign. We infer USD from the related project entries. The New Zealand notice specifies NZD.
The selected notices come from English wording about returns, refunds, unused funds, withdrawals, cancellations or offers. An unmentioned payment or return remains unknown. The Tarbell names also use its November 24, 2026 page.
A matching regrantor identifies an entry in the public regranting ledger, including entries with investment or pledge terms. The project round called “Regrants” has different coverage. Each matching entry appears once.
A project title alone cannot identify a legal payee. Status, targets and minimums describe the project at capture. Keep repeated project fields, different terms, offers, returns and currencies separate. A blank amount is unknown. Zero is explicit.
Project index · https://manifund.org/projects
Regranting ledger · https://manifund.org/about/regranting-data
How regranting works · https://manifund.org/about/regranting
• schmidt-listings · Schmidt Sciences · Undated projects and fellowships from 2022 to 2026 · captured 2026-11-25 (projects) and 2026-12-20 (fellows) UTC.
One list names teams on featured projects in AI safety. The other names AI2050 fellows across several fields. Neither gives individual amounts.
48 featured projects and 127 fellows.
The project cards in November name the researchers together on each project. Dates on the AI2050 list are cohort years. A person may appear more than once.
Schmidt Sciences publishes both lists. AI2050 predates Schmidt Sciences. Neither list establishes who paid each award, when anyone received money or the share of a program budget for any one listing.
Science of Trustworthy AI · https://www.schmidtsciences.org/trustworthy-ai/
AI2050 fellows · https://ai2050.schmidtsciences.org/fellows/
• safety-funder-records · BlueDot Impact · April 2024 to December 2026 and undated profiles · captured 2026-12-20 UTC.
Rapid Grants lists projects with months and amounts in USD. Career Transition Grants shows selected grantees and plans without individual amounts or dates.
1,023 listed grants and 46 profiles.
BlueDot funds work in AI safety, biosecurity and other areas. The totals at the top of its pages cover more grants than these public lists describe. A person can appear more than once.
A month on the Rapid list has no stated payment meaning. We retain the exact USD values in BlueDot’s public list. Neither list establishes the date or amount of a disbursement.
Rapid Grants · https://bluedot.org/grants/rapid
Career Transition Grants · https://bluedot.org/grants/career-transition
• safety-funder-records · Future of Life Institute · 2015 to 2026 and undated entries · captured 2026-12-20 UTC.
FLI publishes recommended amounts and names fellowship winners. These lists cover several fields, including nuclear war research. Keep these entries separate from grants on tax returns.
155 recommendations and 26 fellowship winners.
The program pages list 151 recommended amounts. The original 2015 list supplies three more. A separate grant page names AI Narrative Project without a program. The annual lists highlight selected grants.
The dollar sign appears without a currency code. A recommendation alone cannot establish payment or who received it. Researchers appear in the notes. The annual lists use recipient names as project titles.
Dates indicate a program year, a fellowship class or the July 11, 2024 announcement. A blank means the source lacks a date for this purpose. The 26 fellowship listings give no individual amounts.
Grant programs · https://futureoflife.org/our-work/grantmaking-work/
2015 recommendations · https://futureoflife.org/ai/11m-ai-safety-research-program-launched/
2024 grantees · https://futureoflife.org/press-release/fli-announces-16-grants-for-problem-solving-ai/
AI Narrative Project · https://futureoflife.org/grant/ai-narrative-project/
• safety-funder-records · Foresight Institute · 2023 to 2026 and undated entries · captured 2026-11-25 and 2026-12-20 UTC.
Foresight lists 56 profiles with 51 project titles. Earlier lists and newsletters cover additional work, including biotechnology and nanotechnology. People and projects can appear in several places. The count measures listings. In this list, five pitch contest records have amounts.
299 listings.
The other listings include 94 different name and subtitle combinations from prior grantee lists, 34 name and project pairs on earlier AI Safety lists, 100 notices across 19 newsletters, 7 highlights and 8 pitch contest records. These sources overlap and may omit grants.
Foresight gives amounts for 5 contest records. It uses a dollar sign without a currency code. A shared amount appears once. Keep the reported team receipt separate from the awards. An event may have an outside sponsor.
Full dates indicate publication of a newsletter. Years come from profiles, grant descriptions or events. A blank date means the listing gives no applicable year.
Names identify people or groups as listed. A project can have several profiles. A listed name or affiliation alone cannot identify a legal payee. Typical ranges and program commitments cannot establish payment or receipt.
Grantee directory · https://foresight.org/grants/ai-science-safety-nodes-rfp/
AI Safety Grant list · https://web.archive.org/web/20250321033349/https://foresight.org/ai-safety/
Grantee highlights · https://foresight.org/partner-and-donate/
December 2026 newsletter · https://foresightinstitute.substack.com/p/the-2026-feynman-prize-winners-plus
Pitch awards · https://foresight.org/impact2026/
Team receipt · https://events.foresight.org/newsletter/new-tech-tree-for-secure-ai-nobel-laureate-david-baker-interview-new-podcast/
• safety-funder-records · Jaan Tallinn · June 6, 2007 to March 31, 2025 · captured 2026-12-09 UTC.
Tallinn calls his list incomplete. It spans many causes. Dates come from the disbursed column. The program field shows who disbursed the funds, including Tallinn himself on direct entries.
1,134 ledger entries.
The December 9 table matches the dates, channels, units and amounts in the September 13 CSV snapshot. Names and purposes follow the CSV. A listed recipient may pass funds on to another project.
The list includes 11 negative grant returns and 57 entries with a recipient marked as costs. Returns name the party that gave money back. Other labels identify test gifts, honorariums, a regranting program and undisclosed donations.
Each amount keeps its original currency or cryptocurrency. The dollar value in the note is a separate figure from the same record. Three pairs of entries match in every field. Both copies remain, with no claim of separate payments.
The Survival and Flourishing Fund appears here as a channel for earlier donations. Adding these rows to its recommendations or to earlier grants could count money twice. The list alone cannot confirm receipt by the final beneficiary.
List of Donations · https://jaan.info/philanthropy/donations.html
Original CSV · https://jaan.info/philanthropy/donations.csv
Disbursing channels · https://jaan.info/philanthropy/donations.html#legend
Coverage statement · https://jaan.online/philanthropy/#other-resources
• safety-funder-records · FTX Future Fund · June 2021, January to August 2022 and undated entries · captured 2026-11-24 (archived September 29, October 25 and December 11, 2022) and 2026-11-25 (team statement) UTC.
The fund published selected grants and investments across several fields. Both lists show September 1, 2022 as their last update. We summarize each project from the published description. That November the departing team warned that the fund would likely be unable to honor many grant commitments.
194 grant and investment listings.
The first list has 75 entries and the regrants list has 119. The combined page repeats them. Its funding filter counts 120 under regranting. We use the page each entry appears on.
The fund left some grants off its lists and described 172 smaller regrants only as a group. It set a cutoff above $25,000 but included 7 at exactly that amount. A recommendation by a regrantor need not mean the fund endorsed the project.
Names can identify people, teams or projects. Some descriptions report past support. The listed figures alone cannot establish what anyone received or returned. The fund prints a dollar sign without a currency code. Months are as printed, including June 2021. Two entries lack dates.
The joint recommendation with Longview Philanthropy has no stated split. The Institute for Progress recommendation also appears in the policy funding table. Count it only once.
Grants and investments · https://web.archive.org/web/20221211230625/https://ftxfuturefund.org/our-grants/
Regrants · https://web.archive.org/web/20220929170837/https://ftxfuturefund.org/our-regrants/
Combined list · https://web.archive.org/web/20221025231054/https://ftxfuturefund.org/all-grants/
Team statement · https://forum.effectivealtruism.org/posts/xafpj3on76uRDoBja/the-ftx-future-fund-team-has-resigned-1
• safety-funder-records · UK AI Security Institute and the Alignment Project · April 2025 and February 2026 · captured 2026-12-20 UTC.
AISI lists 20 Systemic Safety projects and 56 Alignment Project entries. The tables name project leads and organizations without giving individual grant amounts.
76 listed projects.
AISI announced 60 Alignment Project awards. The coalition overview says over 60. The linked PDF lists 56 projects. We include each printed row once and cannot account for the gap.
Dates mark AISI’s announcements. The recipient field follows the organization column, including one entry that says Independent Researcher. Joint listings stay together. The lists cannot establish the legal payee, the funding partner for each project or any payment.
AISI reported £27 million available for alignment research, including £5.6 million from OpenAI. AISI advertised up to £1 million per Alignment project and announced up to £200,000 per Systemic Safety project. Both lists leave individual amounts unstated.
Systemic Safety awards · https://www.aisi.gov.uk/blog/strengthening-ai-resilience
Alignment Project announcement · https://www.aisi.gov.uk/blog/funding-60-projects-to-advance-ai-alignment-research
Alignment projects (PDF) · https://cdn.prod.website-files.com/68752402cd25ead7e36d7373/699c54b61461caad7130683c_f3052ca4341dfc41646ed7155aaee5fd_The%20Alignment%20Project%202026%20-%20Grants%20%281%29.pdf
Coalition overview · https://alignmentproject.aisi.gov.uk/
Grant programmes · https://www.aisi.gov.uk/grants
UK government announcement · https://www.gov.uk/government/news/openai-and-microsoft-join-uks-international-coalition-to-safeguard-ai-development
• safety-funder-records · Center on Long-Term Risk · September 2018 to March 2026 · captured 2026-11-24 UTC.
The CLR Fund lists grants for research, study, career support and teaching buy-outs. The work ranges from advanced AI to animal welfare. Each entry names the charity that disbursed the grant. Dates and year filters follow the first payment. The amount covers the whole grant, including any later installments.
46 grants listed as paid.
The Center publishes the list. It names the Effective Altruism Foundation, EAF Switzerland or the Center as disburser. A listed recipient can be a student whose university received the grant. The list does not identify the individual donors behind each grant.
The date is the first payment date the listing gives. Five grants show multiple dates. One gives only months. Each amount covers the whole listing. A joint grant stays together.
Amounts follow the public table in USD, GBP or EUR. Some accounts describe original amounts in other currencies. Keep those amounts, conversions and installments separate from the table figure.
CLR Fund past grants · https://longtermrisk.org/grantmaking/
Joint grant with two payments · https://longtermrisk.org/grantmaking/#grant-2019-12-miles-tidmarsh-vasily-kuznetsov-paolo-bo
Scholarship through the University of Toronto · https://longtermrisk.org/grantmaking/#grant-2020-06-29-johannes-treutlein
• safety-funder-records · Grants and assistance on ten U.S. tax returns · Tax years 2017, 2019 and 2021 to 2025 · captured 2026-11-24, 2026-11-25 and 2026-12-20 UTC.
Four filers report grants and other assistance across causes. Casey lists grants paid during the year. The other filers report cash and noncash amounts in separate columns. Dates give the tax year.
150 reported amounts.
These ten returns cover different years. They do not show all giving or an AI safety total. The funder column names the filer. A payment to an intermediary cannot identify the original donor or the ultimate recipient.
One domestic line already appears elsewhere on this site. Lightcone’s 2024 record covers only Schedule I. The saved pages for that filing and Casey’s 2025 filing leave amendment status unresolved. Later changes and other filings may exist.
A single grant can have separate cash and noncash entries. Some lines cover groups of people. Blank recipients reflect unnamed lines. The 2024 Future of Life Institute return repeats some foreign descriptions and amounts. Each printed line retains its own position.
Several returns use accrual accounting. A tax year cannot establish when a recipient received money. Future of Life Institute details differ from parts of its 2021 and 2022 expense summaries. Keep these amounts separate from recommendations, commitments and later transfers.
Casey & Family Foundation, 2025 · https://projects.propublica.org/nonprofits/organizations/276364101/202631319349100533/full
Future of Life Institute, 2024 · https://projects.propublica.org/nonprofits/organizations/471052538/202523119349303667/full
Lightcone Foundation, 2024 · https://projects.propublica.org/nonprofits/organizations/920636259/202631259349302628/full
Longview Philanthropy USA, 2025 · https://projects.propublica.org/nonprofits/organizations/932664730/202632619349300938/full
• safety-funder-records · Longview Philanthropy’s Emerging Challenges Fund · December 2022 to 2025 · captured November 24–26, 2026 (reports) and December 20, 2026 (fund page) UTC.
Five fund reports describe 12 recommendations and 16 grants across AI, biological and nuclear risks. Longview manages the fund, originally called the Longtermism Fund. The fund page says a final report is planned.
12 recommendations and 16 reported grants.
Dates refer to reports. The 2024 and 2025 reports each label the fourth quarter on the cover. The first two name USD. Later reports use a dollar sign alone. A listed project may differ from the legal payee. The reports cannot establish an individual cash receipt or identify the original donor.
The 2024 report prints six amounts for work on the EU AI Act. Its $733,000 subtotal and updates on older grants stay out of the count. The NTI update gives conflicting amounts. The 2023 recommendation remains as printed.
The 2025 Horizon grant has a blank amount. The cover gives $350,000 and page 7 gives $150,000. Both appear in the record’s note.
The ARC Evals recommendation also appears on the METR page. The Panoplia grant may overlap an entry on a tax return. Keep fund reports separate from tax entries and other funding lists.
Fund and reports · https://www.longview.org/fund/emerging-challenges-fund/
December 2022 · https://www.givingwhatwecan.org/charities/emerging-challenges-fund/longermism-fund-december-2022-grants-report
August 2023 · https://www.givingwhatwecan.org/charities/emerging-challenges-fund/longtermism-fund-august-2023-grants-report
December 2023 · https://www.longview.org/fund/emerging-challenges-fund-december-2023-grants-report/
2024 annual report · https://drive.google.com/file/d/1HIds8PdJsjdMSyW2yQtozqEG87jIOzv9/view
2025 annual report · https://drive.google.com/file/d/1KQWTkWdR6NJ0owpAWeVYwDyKlIPLIuvf/view
• safety-funder-records · Sentinel Bio · June 2024 to October 2026 · captured 2026-12-20 UTC.
Sentinel Bio lists 59 projects across pandemic prevention. It tags 24 with “Biosecurity and AI”, sometimes alongside another topic. The list and project page give different figures for one gift to RAND. The amount field stays blank and the note gives both figures. Two other projects list no amount.
59 project listings.
These months label projects. A listing gives no independent proof of payment or receipt. The dollar sign appears without a currency code. A heading can name an event or project without identifying a payee.
Four figures are ceilings. Two starred entries describe outside funding on Sentinel Bio’s recommendation. Two July 2025 pages mention the same matching terms. The rows exclude this additional match because the pages leave the number of offers unclear.
For RAND in November 2025, the list and the project page disagree. The note preserves both figures. Exclude that gift from sums. Keep different kinds of support separate.
Research & Projects · https://sentinelbio.org/research-and-projects/
RAND, November 2025 · https://sentinelbio.org/grant/rand/
BioTrust ceiling · https://sentinelbio.org/grant/biotrust/
Outside donors · https://sentinelbio.org/grant/asia-centre-for-health-security/
• safety-funder-records · Macroscopic Ventures · Undated profiles · captured 2026-12-20 UTC.
Macroscopic Ventures gives amounts for two commitments in its selection of grant profiles. One helped start the Cooperative AI Foundation. The other supported the creation of a lab at Carnegie Mellon University.
19 grant profiles.
The page gives no award dates. It uses a dollar sign without a currency code. A commitment alone cannot establish how much anyone paid or received.
Recipient names follow the profiles and may differ from legal payees. Three profiles describe programs or a call for proposals without naming a recipient. Each commitment appears once, with no split among years or projects.
The selection spans several fields. A profile may describe work beyond the funded project. The annual giving plan and the separate impact investments stay outside these records.
Grants · https://macroscopic.org/grants
• safety-funder-records · Advanced Research and Invention Agency · August 2024 to September 2026 and undated projects · captured 2026-11-25 to 2026-11-26 and 2026-12-20 UTC.
ARIA lists 61 lines for Safeguarded AI in its signed agreements and 56 projects in its portfolio. The reports name suppliers and the portfolio names teams. The lists have no shared award IDs.
117 signed lines and project listings.
The signed tables cover values above £25,000 through the second quarter of 2026–27. Each date is an award date and each recipient is the listed supplier. The amounts are the initial signed values. Later amendments may change them. The values exclude VAT through September 2024 and include it where applicable afterward. These reports do not establish cash received.
ARIA labels 39 lines as grants and 20 as contracts. One line records a letter of intent and one says “Geant”. Two identical £89,484 Oxford lines appear in the report. The Topos Institute line prints “£1,140529”, so its amount stays blank. Avoid adding the lines.
The portfolio includes archived work. Labels describe the projects at capture. The notes identify leads and teams. Their names do not establish payees, and the project cards give no individual award dates or amounts.
Reporting and policies · https://aria.org.uk/about-aria/reporting-and-policies
Safeguarded AI · https://aria.org.uk/opportunity-spaces/trust-everything-everywhere/safeguarded-ai
Funded projects · https://aria.org.uk/opportunity-spaces/trust-everything-everywhere/safeguarded-ai/funded-projects
Funding calls · https://aria.org.uk/opportunity-spaces/trust-everything-everywhere/safeguarded-ai/funding
Second-quarter report · Topos, page 9 · https://aria.org.uk/media/0usfmzui/aria-end-of-q2-fy25-26.pdf#page=9
• safety-funder-records · ACX Grants · December 2021, February 2024 and October 2025 · captured 2026-11-24 and 2026-11-25 UTC.
The three ACX announcements list 110 project entries with amounts across many fields. Some projects recur in later rounds. Five other records describe round funding or a request for confirmation. Dates mark announcements. The lists alone cannot show what anyone paid or received.
115 round records.
ACX said the 38 amounts in 2021 could change. The spending plan and outside funding cover the round as a whole. Keep them separate from the project amounts.
ACX says friends of the organizer funded one of the 33 projects in 2024. In 2025 ACX says two awards involved an outside funder. The lists give no individual shares. The funder credits describe the whole round.
ACX reports funding 42 applications in 2025 and lists 39 amounts. It says some projects were private and it was awaiting replies from Lewis Wall and Nishank B. Only Wall appears in the award list.
ACX prints a dollar sign without a currency code. K means thousands. Project labels summarize the descriptions. Names can include initials and pseudonyms. The 2024 and 2025 posts name Manifund as an administrator. Records may overlap.
2021 results · https://www.astralcodexten.com/p/acx-grants-results
2024 results · https://www.astralcodexten.com/p/acx-grants-results-2024
2025 results · https://www.astralcodexten.com/p/acx-grants-results-2025
• safety-funder-records · Coefficient Giving · AI in other programs · July 2019 to September 2026 · captured 2026-12-17 UTC.
These titles mention AI, artificial intelligence or machine learning. Coefficient Giving lists them outside its Navigating Transformative AI program, which has a separate table.
37 grant and contract listings.
This title search includes work in health and animal welfare. It can miss relevant projects with other titles. The list cannot measure all AI safety funding.
The index classifies every entry here under Grants. Four titles say Contract. Dates are award dates. The funder displays a dollar sign without a currency code. The list does not establish who paid or how much anyone received.
One award can appear under several headings. Keep it once. Totals for organizations elsewhere can include these entries. Open Featured Grants on the linked fund page and search by recipient.
Global Catastrophic Risks Opportunities · https://coefficientgiving.org/funds/global-catastrophic-risks-opportunities/#featured-grants
Forecasting · https://coefficientgiving.org/funds/forecasting/#featured-grants
Biosecurity & Pandemic Preparedness · https://coefficientgiving.org/funds/biosecurity-pandemic-preparedness/#featured-grants
Farm Animal Welfare · https://coefficientgiving.org/funds/farm-animal-welfare/#featured-grants
Science and Global Health R&D · https://coefficientgiving.org/funds/science-and-global-health-rd/#featured-grants
Effective Giving & Careers · https://coefficientgiving.org/funds/effective-giving-and-careers/#featured-grants
Abundance & Growth · https://coefficientgiving.org/funds/abundance-and-growth/#featured-grants
• safety-funder-records · Julia Wise and Jeff Kaufman · November 2012 to February 2026 · captured 2026-12-20 (donations) and 2026-11-24 (resources) UTC.
Wise and Kaufman report these donations together. Some predate the AI work described on this site by years. The donors give no dollar amount per recipient for the two shared entries.
14 selected donation entries.
The selection includes organizations with AI in their names, American Security Fund, Horizon Institute for Public Service, 80,000 Hours and the Centre for Effective Altruism. The donors list American Security Fund and Secure AI Project separately at the same amount on the same day. The fund’s resources page covers AI policy. The donors give no specific purpose for either entry.
The selection excludes the grey entries the donors leave out of their totals. A donation to a general fund and an award the fund recommends are separate records. The two shared amounts include GiveWell. Each appears once with all the listed percentages. Neither gives dollar amounts per recipient. The page prints a dollar sign without a currency code.
Dates follow the Details table. The donors sometimes count January gifts in the prior year. Their footnote on the December 2023 Horizon entry gives a different day and says they resent it in January 2024. A listing alone cannot establish the legal payee, proof of payment or date of receipt.
Donations · https://www.jefftk.com/donations
American Security Fund resources · https://www.americansecurityfund.com/resources

People
• people-roles joins people on person_id. Roles are copied from the other tables. Do not count them as separate facts.

Profiles and independent comparisons
• Link background.member_id to network-index.id. Congressional service uses Bioguide IDs. Blank end dates mean no end recorded by 2026-12-16. The original roster is still dated 2026-11-26.
• Match organizations by organization_id. Keep FEC committee IDs, lobbying IDs and organization keys separate. Spellings alone cannot establish that two names identify the same group.
• The Senate Banking comparison uses LD-203 only for lobbyists. Other senators have yes/no flags. The supplementary FEC column belongs to the broader ledger.
• Same-day and Energy and Commerce comparisons use their own definitions and dates. State money, grant records, announcements and spending can overlap. Do not add across tables.
• The six-company study tests direct links. The Anthropic routes study also follows shared investors and funders. It cannot establish the independence of an evaluation.
• Read each analysis for its scope and limitations. Public records describe activity and do not establish causation.

https://github.com/kevinnbass/energy-and-commerce-ai-bills/tree/18458ddba869ccd543d59d21e756722f5c182409
https://github.com/kevinnbass/huang-three-chairmen-ties/tree/c210b4a761082378883b60ba467e360921079e4f
https://github.com/kevinnbass/huang-hearings-eight-leaders/tree/1ce0f7449f633f1681e9cc5b1af3e3e00d7e4f81
https://github.com/kevinnbass/anthropic-political-money-and-network/tree/d0b0a88362048bfe745facd6e3ddde09b616a275
https://github.com/kevinnbass/chip-rules-record/tree/42f3f7aca3ee031466617e366dd01f42802458bf
https://github.com/kevinnbass/nvidia-doj-letter-network/tree/bc5170103bb10365dc338917e59fa475dc1d3871
https://github.com/kevinnbass/ai-evaluator-ties/tree/78fa9c86b5c0ae9c0e9e086e02bf5db965e5e90d
https://github.com/kevinnbass/metr-deep/tree/6ece4ef9a0d82185edbbb38892eab92e7e8e3cc0
https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f
https://www.fec.gov/campaign-finance-data/committee-master-file-description/

Chip licence terms
• chips-events — Events E23 and E49. The U.S.–China Economic and Security Review Commission explained “presumption of denial” in its October 7, 2020 discussion of SMIC. Commerce would start by assuming the export posed a risk to U.S. national security. Approval would require compelling evidence to the contrary. The phrase does not say how Commerce decided any individual application. Commission bulletin, page 3 <https://www.uscc.gov/sites/default/files/2020-10/October_2020_Trade_Bulletin.pdf#page=3> E23. Commerce allowed case-by-case review for qualifying exports from the United States to end users in China or Macau. The rule kept the presumption of denial for certain other transactions, including reexports. Federal Register 2026-00789 <https://www.federalregister.gov/documents/full_text/text/2026/01/15/2026-00789.txt>
• h200-licence-applications — The Bureau of Industry and Security spells out RWA as “returned without action” in its resubmission instructions for Block 10 (Part 748). <https://www.bis.gov/regulations/ear/748> Study record <https://github.com/kevinnbass/beijing-vs-its-labs/blob/ac48c44b3ee9593a116ec395c68bed8ff9a27301/OFFICIAL_RECORD.md>

Research releases
https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/tree/4d38614a95f778aabb6dc822adfae0c09779f8a5
https://github.com/kevinnbass/anthropic-network-money-congress/tree/1abad0ee86424e64b65364cd81906c026bd190f7
The site also incorporates supplementary committee, lobbying, filing and bill records described in Methodology.

Included tables
capitol-ledger-members.csv  533 rows
capitol-ledger-contributions.csv  2,108 rows
capitol-ledger-donors.csv  133 rows
capitol-ledger-recipients.csv  753 rows
capitol-ledger-giving-by-category.csv  10 rows
capitol-ledger-giving-by-donor.csv  531 rows
capitol-ledger-giving-refunds.csv  45 rows
capitol-ledger-giving-lines.csv  3,400 rows
capitol-ledger-giving-recipients.csv  550 rows
capitol-ledger-giving-givers.csv  345 rows
capitol-ledger-giving-giver-ranks.csv  345 rows
capitol-ledger-giving-candidates.csv  331 rows
capitol-ledger-anthropac-by-recipient-type.csv  533 rows
capitol-ledger-anthropac-other-payments.csv  11 rows
capitol-ledger-committee-period-totals.csv  6,267 rows
capitol-ledger-ld-checks.csv  135 rows
capitol-ledger-ld-evidence.csv  433 rows
capitol-ledger-refund-checks.csv  19 rows
capitol-ledger-refund-pools.csv  18 rows
capitol-ledger-refund-lines.csv  70 rows
capitol-ledger-actblue-checks.csv  298 rows
capitol-ledger-conduit-periods.csv  42 rows
capitol-ledger-panels.csv  279 rows
capitol-ledger-seats.csv  5,190 rows
capitol-ledger-bills.csv  41 rows
capitol-ledger-bill-roles.csv  506 rows
capitol-ledger-reports-by-bill.csv  83 rows
capitol-ledger-ai-bills.csv  601 rows
capitol-ledger-ai-bill-sponsors.csv  3,645 rows
capitol-ledger-statements.csv  170 rows
capitol-ledger-joint-letters.csv  22 rows
capitol-ledger-letter-signers.csv  348 rows
capitol-ledger-staff-moves.csv  42 rows
capitol-ledger-funded-travel.csv  35 rows
capitol-ledger-state-ai-measures.csv  3,971 rows
capitol-ledger-state-ai-measure-reasons.csv  845 rows
capitol-ledger-state-ai-records-by-state.csv  159 rows
capitol-ledger-state-ai-laws.csv  99 rows
capitol-ledger-ai-bill-prints.csv  7,736 rows
capitol-ledger-ai-law-sentences.csv  4,019 rows
capitol-ledger-traveling-sentences.csv  647 rows
capitol-ledger-changes-asked-for.csv  426 rows
capitol-ledger-money-and-actions.csv  535 rows
capitol-ledger-signals-chain.csv  9 rows
capitol-ledger-signals-races.csv  53 rows
capitol-ledger-signals-committees.csv  7 rows
capitol-ledger-signals-coverage.csv  8 rows
capitol-ledger-independent-spending-by-candidate.csv  49 rows
capitol-ledger-independent-spending-lines.csv  411 rows
capitol-ledger-independent-spending-joins.csv  53 rows
capitol-ledger-records-in-full.csv  1,892 rows
capitol-ledger-former-officials.csv  58 rows
capitol-ledger-advisory-council.csv  14 rows
capitol-ledger-biden-ai-officials.csv  27 rows
capitol-ledger-lobbying-reports.csv  68 rows
capitol-ledger-lobbyists-by-company.csv  6 rows
capitol-ledger-government-timeline.csv  47 rows
capitol-ledger-ai-safety-grants.csv  639 rows
capitol-ledger-sff-grants.csv  736 rows
capitol-ledger-ea-funds-grants.csv  1,694 rows
capitol-ledger-manifund-grants.csv  3,660 rows
capitol-ledger-schmidt-listings.csv  175 rows
capitol-ledger-safety-funder-records.csv  3,538 rows
capitol-ledger-testing-groups-paid.csv  16 rows
capitol-ledger-funder-and-anthropic.csv  9 rows
capitol-ledger-groups-led-by-trustees.csv  8 rows
capitol-ledger-people-on-both-sides.csv  92 rows
capitol-ledger-officials-at-funded-groups.csv  21 rows
capitol-ledger-metr-payments.csv  72 rows
capitol-ledger-metr-companies.csv  14 rows
capitol-ledger-metr-unknown.csv  22 rows
capitol-ledger-release-cells.csv  137 rows
capitol-ledger-release-open.csv  6 rows
capitol-ledger-release-notread.csv  1 row
capitol-ledger-people.csv  215 rows
capitol-ledger-people-roles.csv  469 rows
capitol-ledger-chips-events.csv  76 rows
capitol-ledger-chips-studies.csv  12 rows
capitol-ledger-posted-cards.csv  45 rows
capitol-ledger-posted-compare.csv  603 rows
capitol-ledger-posted-gifts.csv  228 rows
capitol-ledger-posted-timeline.csv  91 rows
capitol-ledger-posted-range.csv  36 rows
capitol-ledger-posted-reach.csv  17 rows
capitol-ledger-posted-channels.csv  14 rows
capitol-ledger-posted-employers.csv  105 rows
capitol-ledger-posted-funders.csv  293 rows
capitol-ledger-posted-ads.csv  4,645 rows
capitol-ledger-posted-california.csv  15 rows
capitol-ledger-posted-public-first.csv  25 rows
capitol-ledger-times-spy-claim-statements.csv  30 rows
capitol-ledger-times-attributions-by-kind.csv  66 rows
capitol-ledger-h200-licence-applications.csv  54 rows
capitol-ledger-huang-claims-by-day.csv  1,028 rows
capitol-ledger-huang-claims-stance-check.csv  120 rows
capitol-ledger-lutnick-hearing.csv  24 rows
capitol-ledger-lutnick-comparison.csv  76 rows
capitol-ledger-anthropic-testimony.csv  6 rows
capitol-ledger-hearings.csv  37 rows
capitol-ledger-times-influence-claims.csv  69 rows
capitol-ledger-times-headline-and-text.csv  25 rows
capitol-ledger-anthropic-access-cases.csv  7 rows
capitol-ledger-anthropic-account-reports.csv  4 rows
capitol-ledger-first-filed-then-amended.csv  12 rows
capitol-ledger-safe-ai-draft-402.csv  26 rows
capitol-ledger-safe-ai-draft-documents.csv  2 rows
capitol-ledger-frontier-act-statement-groups.csv  9 rows
capitol-ledger-beijing-chip-records.csv  62 rows
capitol-ledger-megaspeed-unshown.csv  7 rows
capitol-ledger-rogue-ai-witnesses.csv  5 rows
capitol-ledger-ai-american-dream-witnesses.csv  4 rows
capitol-ledger-house-ai-arms-race-witnesses.csv  3 rows
capitol-ledger-winning-ai-race-witnesses.csv  4 rows
capitol-ledger-pause-bills-by-party.csv  3 rows
capitol-ledger-members-reached-by-date.csv  5 rows
capitol-ledger-committee-leaders-gifts.csv  8 rows
capitol-ledger-tao-lin-by-category.csv  8 rows
capitol-ledger-house-intelligence-gifts.csv  25 rows
capitol-ledger-house-intelligence-session-record.csv  3 rows
capitol-ledger-pentagon-dispute-hearings.csv  6 rows
capitol-ledger-political-money-parts.csv  7 rows
capitol-ledger-published-money-facts.csv  35 rows
capitol-ledger-house-china-huang-interview.csv  24 rows
capitol-ledger-house-china-huang-interview-record.csv  7 rows
capitol-ledger-frontier-act-provisions.csv  30 rows
capitol-ledger-anthropic-holders.csv  17 rows
capitol-ledger-anthropic-share-classes.csv  5 rows
capitol-ledger-pfa-ads.csv  21 rows
capitol-ledger-tarbell-by-newsroom.csv  19 rows
capitol-ledger-september-gift-revision.csv  2 rows
capitol-ledger-blunt-rochester-campaign-lines.csv  20 rows
capitol-ledger-cotton-bill-mentions.csv  14 rows
capitol-ledger-claude-development-limits.csv  4 rows
capitol-ledger-posting-by-gift-size.csv  4 rows
capitol-ledger-chip-bill-versions.csv  115 rows
capitol-ledger-slotkin-ai-committee.csv  5 rows
capitol-ledger-employee-share-plan.csv  11 rows
capitol-ledger-mcguire-checks.csv  8 rows
capitol-ledger-biden-officials-destinations.csv  27 rows
capitol-ledger-anthropic-trust-funding.csv  6 rows
capitol-ledger-anthropic-own-rules.csv  187 rows
capitol-ledger-anthropic-customer-terms.csv  26 rows
capitol-ledger-anthropic-product-safeguards.csv  5 rows
capitol-ledger-funder-awards-by-year.csv  206 rows
capitol-ledger-first-money-by-group.csv  68 rows
capitol-ledger-ftx-grantees-next-funder.csv  24 rows
capitol-ledger-ai-journalism-grants.csv  31 rows
capitol-ledger-funder-fields-compared.csv  4 rows
capitol-ledger-safety-nonprofits-record.csv  291 rows
capitol-ledger-ai-lobbying-growth.csv  30 rows
capitol-ledger-ai-lobbying-ai-share.csv  22 rows
capitol-ledger-ai-lobbyists-former-posts.csv  27 rows
capitol-ledger-ai-lobbyist-offices.csv  9 rows
capitol-ledger-ai-lobbying-quarters.csv  690 rows
capitol-ledger-ai-lobbying-filings.csv  4,916 rows
capitol-ledger-ai-lobbying-firms.csv  360 rows
capitol-ledger-ai-lobbying-issues.csv  13,812 rows
capitol-ledger-ai-lobbyists.csv  1,883 rows
capitol-ledger-ai-lobbying-bills.csv  1,042 rows
capitol-ledger-ai-political-committees.csv  11 rows
capitol-ledger-ai-committee-donors.csv  1,048 rows
capitol-ledger-ai-committee-transfers.csv  24 rows
capitol-ledger-ai-committee-sources.csv  11 rows
capitol-ledger-ai-committee-money-by-race.csv  79 rows
capitol-ledger-lab-shareholders.csv  350 rows
capitol-ledger-people-moves.csv  723 rows
capitol-ledger-government-ai-posts.csv  79 rows
capitol-ledger-grant-seats.csv  34 rows
capitol-ledger-ai-federal-contracts.csv  840 rows
capitol-ledger-ai-contracts-by-agency.csv  56 rows
capitol-ledger-ai-onegov-offers.csv  10 rows
capitol-ledger-ai-hearings-all.csv  175 rows
capitol-ledger-ai-hearing-witnesses.csv  667 rows
capitol-ledger-ai-witness-kinds.csv  13 rows
capitol-ledger-ai-witness-organizations.csv  382 rows
capitol-ledger-ai-hearings-by-committee.csv  31 rows
capitol-ledger-ai-hearing-titles-checked.csv  351 rows
capitol-ledger-employee-and-pac-gifts.csv  19 rows
capitol-ledger-first-gifts-by-member.csv  87 rows
capitol-ledger-lutnick-statements-and-records.csv  10 rows
capitol-ledger-bis-funding-vote.csv  24 rows
capitol-ledger-bis-funding-amounts.csv  6 rows
capitol-ledger-entity-list-vote-rule.csv  9 rows
capitol-ledger-entity-list-november-additions.csv  7 rows
capitol-ledger-pause-bill-text.csv  12 rows
capitol-ledger-nvidia-ecosystem-warning.csv  15 rows
capitol-ledger-chip-bill-in-committee.csv  100 rows
capitol-ledger-chip-bill-dates.csv  5 rows
capitol-ledger-model-testing-bills-gifts.csv  12 rows
capitol-ledger-model-testing-gift-groups.csv  7 rows
capitol-ledger-model-testing-bills.csv  10 rows
capitol-ledger-s6088-senators.csv  12 rows
capitol-ledger-s6088-counting-rules.csv  8 rows
capitol-ledger-posts-in-48-hours.csv  62 rows
capitol-ledger-posts-in-48-hours-list.csv  94 rows
capitol-ledger-posts-in-48-hours-comparison.csv  12 rows
capitol-ledger-bores-race-money.csv  5 rows
capitol-ledger-bores-gifts-by-employer.csv  15 rows
capitol-ledger-anthropic-outside-firms.csv  9 rows
capitol-ledger-anthropic-lobbyists-by-quarter.csv  7 rows
capitol-ledger-reid-hoffman-giving.csv  10 rows
capitol-ledger-reid-hoffman-recipients.csv  523 rows
capitol-ledger-metr-published-record.csv  30 rows
capitol-ledger-metr-review-roles.csv  10 rows
capitol-ledger-member-ai-trades.csv  5,073 rows
capitol-ledger-member-ai-trades-by-member.csv  103 rows
capitol-ledger-member-ai-trades-by-company.csv  33 rows
capitol-ledger-member-trade-reports-not-read.csv  150 rows
capitol-ledger-employer-gifts-by-member.csv  3,991 rows
capitol-ledger-employer-gifts-by-recipient-kind.csv  189 rows
capitol-ledger-members-by-employers.csv  533 rows
capitol-ledger-employers-member-reach.csv  21 rows
capitol-ledger-safety-group-returns.csv  436 rows
capitol-ledger-safety-group-pay.csv  1,208 rows
capitol-ledger-safety-group-pay-compared.csv  21 rows
capitol-ledger-safety-groups-without-returns.csv  26 rows
capitol-ledger-ai-company-pac-payments.csv  4,802 rows
capitol-ledger-ai-company-pac-reach.csv  39 rows
capitol-ledger-ai-company-contribution-lines.csv  11,134 rows
capitol-ledger-ai-company-contribution-reports.csv  1,835 rows
capitol-ledger-ai-company-event-payments.csv  219 rows
capitol-ledger-ai-company-event-totals.csv  20 rows
capitol-ledger-ai-company-event-payees.csv  80 rows
capitol-ledger-ai-company-event-members.csv  36 rows
capitol-ledger-ai-company-inaugural-gifts.csv  12 rows
capitol-ledger-ai-company-library-gifts.csv  13 rows
capitol-ledger-ai-roll-call-votes.csv  11 rows
capitol-ledger-ai-member-votes.csv  4,422 rows
capitol-ledger-ai-measures-passed-without-names.csv  35 rows
capitol-ledger-ai-bills-floor-summary.csv  11 rows
capitol-ledger-house-shortcut-votes-by-party.csv  18 rows
capitol-ledger-ai-no-votes-by-member.csv  68 rows
capitol-ledger-ai-bill-debates.csv  7 rows
capitol-ledger-agency-ai-use-cases.csv  947 rows
capitol-ledger-agency-ai-inventories.csv  189 rows
capitol-ledger-agency-ai-names-by-year.csv  11 rows
capitol-ledger-claude-entries-in-later-lists.csv  40 rows
capitol-ledger-claude-order-and-list-dates.csv  18 rows
capitol-ledger-ai-rule-comments.csv  317 rows
capitol-ledger-ai-rule-requests.csv  31 rows
capitol-ledger-ai-rule-commenters.csv  48 rows
capitol-ledger-state-ai-lobbying.csv  574 rows
capitol-ledger-state-ai-lobbying-years.csv  49 rows
capitol-ledger-state-ai-lobbying-bills.csv  201 rows
capitol-ledger-state-ai-lobbying-firms.csv  135 rows
capitol-ledger-state-ai-lobbying-payees.csv  108 rows
capitol-ledger-wh-ai-visits.csv  424 rows
capitol-ledger-wh-ai-visits-by-organization.csv  23 rows
capitol-ledger-wh-ai-visits-by-person-visited.csv  83 rows
capitol-ledger-wh-visitor-log-files.csv  33 rows
capitol-ledger-race-gifts-and-ads.csv  62 rows
capitol-ledger-race-gifts-by-employer.csv  4 rows
capitol-ledger-house-ai-subscriptions.csv  2,050 rows
capitol-ledger-house-ai-offices.csv  135 rows
capitol-ledger-house-ai-by-quarter.csv  14 rows
capitol-ledger-campaign-ai-purchases.csv  1,753 rows
capitol-ledger-campaign-ai-buyers.csv  188 rows
capitol-ledger-ai-names-in-spending-records.csv  21 rows
capitol-ledger-company-state-gifts.csv  3,383 rows
capitol-ledger-company-state-gifts-by-state.csv  8 rows
capitol-ledger-california-company-committees.csv  216 rows
capitol-ledger-company-committee-spending.csv  25 rows
capitol-ledger-board-member-california-gifts.csv  104 rows
capitol-ledger-nvidia-insider-sales.csv  323 rows
capitol-ledger-nvidia-insiders.csv  18 rows
capitol-ledger-nvidia-insider-years.csv  4 rows
capitol-ledger-nvidia-public-funds.csv  64 rows
capitol-ledger-data-center-lobbying.csv  260 rows
capitol-ledger-data-center-lobbying-by-year.csv  11 rows
capitol-ledger-data-center-lobbying-subjects.csv  37 rows
capitol-ledger-data-center-bills.csv  79 rows
capitol-ledger-oregon-data-center-tax-breaks.csv  151 rows
capitol-ledger-oregon-tax-break-totals.csv  8 rows
capitol-ledger-prince-william-data-centers.csv  82 rows
capitol-ledger-prince-william-data-center-status.csv  4 rows
capitol-ledger-anthropic-outside-lobbyists.csv  36 rows
capitol-ledger-anthropic-lobbyist-clients.csv  1,399 rows
capitol-ledger-anthropic-firms-technology-clients.csv  33 rows
capitol-ledger-outside-lobbyist-client-counts.csv  23 rows
capitol-ledger-foreign-technology-lobbying.csv  29 rows
capitol-ledger-foreign-technology-lobbying-years.csv  119 rows
capitol-ledger-foreign-technology-lobbying-reports.csv  1,526 rows
capitol-ledger-ai-company-offices-by-year.csv  117 rows
capitol-ledger-ai-company-offices-as-printed.csv  1,833 rows
capitol-ledger-big-tech-spending-reports.csv  32 rows
capitol-ledger-big-tech-spending-by-company.csv  5 rows
capitol-ledger-ai-lab-named-pools.csv  208 rows
capitol-ledger-ai-lab-pools-by-lab.csv  3 rows
capitol-ledger-ai-lab-pools-by-month.csv  48 rows
capitol-ledger-entity-list-china-names.csv  1,189 rows
capitol-ledger-entity-list-china-years.csv  30 rows
capitol-ledger-entity-list-china-days.csv  86 rows
capitol-ledger-chip-bill-path.csv  21 rows
capitol-ledger-chip-bill-sections.csv  16 rows
capitol-ledger-chip-bill-steps.csv  8 rows
capitol-ledger-chip-export-conditions.csv  26 rows
capitol-ledger-chip-control-costs.csv  17 rows
capitol-ledger-chip-money-benefits.csv  40 rows
capitol-ledger-ai-chip-bills-since-2013.csv  1,188 rows
capitol-ledger-ai-chip-bill-roles.csv  10,499 rows
capitol-ledger-ai-chip-bills-by-congress.csv  7 rows
capitol-ledger-ai-chip-bill-members.csv  985 rows
capitol-ledger-ai-bill-committee-votes.csv  90 rows
capitol-ledger-ai-bill-backer-positions.csv  359 rows
capitol-ledger-ai-bill-backers-on-the-floor.csv  57 rows
capitol-ledger-ai-chip-bill-lobbying.csv  1,202 rows
capitol-ledger-ai-chip-bill-lobbying-clients.csv  12,896 rows
capitol-ledger-frontier-act-clients.csv  29 rows
capitol-ledger-anthropic-bills-other-clients.csv  41 rows
capitol-ledger-anthropic-state-lobbying.csv  18 rows
capitol-ledger-ai-companies-in-state-registers.csv  33 rows
capitol-ledger-anthropic-state-bills.csv  32 rows
capitol-ledger-state-bill-positions.csv  7 rows
capitol-ledger-state-ai-size-lines.csv  77 rows
capitol-ledger-state-ai-size-changes.csv  29 rows
capitol-ledger-state-ai-bills-by-state.csv  43 rows
capitol-ledger-model-weights-in-law.csv  22 rows
capitol-ledger-chip-rule-signers.csv  24 rows
capitol-ledger-chip-rule-documents.csv  130 rows
capitol-ledger-diffusion-rule-meetings.csv  7 rows
capitol-ledger-chip-rule-meeting-counts.csv  7 rows
capitol-ledger-ai-penalties.csv  14 rows
capitol-ledger-chip-smuggling-cases.csv  18 rows
capitol-ledger-late-ai-stock-reports.csv  923 rows
capitol-ledger-late-ai-stock-reports-by-member.csv  40 rows
capitol-ledger-late-ai-stock-reports-by-group.csv  13 rows
capitol-ledger-ai-stock-reports-checked.csv  51 rows
capitol-ledger-ai-stock-trades-by-committee.csv  18 rows
capitol-ledger-ai-stock-trades-by-seat.csv  487 rows
capitol-ledger-officials-ai-trades.csv  1,970 rows
capitol-ledger-officials-ai-trades-by-official.csv  36 rows
capitol-ledger-officials-ai-trades-by-company.csv  33 rows
capitol-ledger-officials-trade-reports.csv  137 rows
capitol-ledger-ai-stock-trades-people.csv  569 rows
capitol-ledger-ai-bill-positions.csv  3,765 rows
capitol-ledger-ai-bill-position-counts.csv  39 rows
capitol-ledger-ai-bill-position-outcomes.csv  30 rows
capitol-ledger-ai-spending-new-congress.csv  69 rows
capitol-ledger-ai-spending-not-elected.csv  21 rows
capitol-ledger-donor-fund-grants.csv  159 rows
capitol-ledger-donor-fund-years.csv  96 rows
capitol-ledger-donor-fund-income-shares.csv  95 rows
capitol-ledger-policy-group-federal-awards.csv  183 rows
capitol-ledger-policy-group-federal-years.csv  66 rows
capitol-ledger-policy-group-federal-totals.csv  11 rows
capitol-ledger-ai-company-lawsuits.csv  126 rows
capitol-ledger-ai-company-lawsuit-subjects.csv  20 rows
capitol-ledger-ai-company-visa-pay.csv  33 rows
capitol-ledger-ai-company-visa-technical-staff.csv  11 rows
capitol-ledger-ai-company-visa-job-titles.csv  932 rows
capitol-ledger-state-ai-bill-lobbying.csv  9,071 rows
capitol-ledger-state-ai-bills-lobbied.csv  568 rows
capitol-ledger-state-ai-bill-clients.csv  759 rows
capitol-ledger-state-ai-bill-registers.csv  53 rows
capitol-ledger-ai-bill-proposers.csv  451 rows
capitol-ledger-ai-bill-model-text-matches.csv  338 rows
capitol-ledger-frontier-act-shared-wording.csv  15 rows
capitol-ledger-frontier-act-wording-by-section.csv  9 rows
capitol-ledger-frontier-act-wording-baseline.csv  143 rows
capitol-ledger-house-members-ai-shares.csv  946 rows
capitol-ledger-house-members-ai-shares-by-member.csv  433 rows
capitol-ledger-house-members-ai-shares-by-company.csv  33 rows
capitol-ledger-ai-bills-at-the-end.csv  783 rows
capitol-ledger-congress-bills-by-result.csv  4 rows
capitol-ledger-ai-committee-chairs-2027.csv  18 rows
capitol-ledger-ai-committee-seats-2027.csv  683 rows
capitol-ledger-ai-committee-chairs-compared.csv  5 rows
capitol-ledger-house-technology-trips.csv  541 rows
capitol-ledger-house-trip-sponsors.csv  41 rows
capitol-ledger-house-trip-names.csv  703 rows
capitol-ledger-ai-projects-asked-for.csv  77 rows
capitol-ledger-house-project-requests-by-party.csv  6 rows
capitol-ledger-high-impact-ai-tools.csv  213 rows
capitol-ledger-high-impact-ai-by-agency.csv  12 rows
capitol-ledger-high-impact-ai-safeguards.csv  80 rows
capitol-ledger-government-ai-model-tests.csv  8 rows
capitol-ledger-government-ai-test-agreements.csv  5 rows
capitol-ledger-ai-order-deadlines.csv  46 rows
capitol-ledger-ai-contract-awards.csv  951 rows
capitol-ledger-ai-contract-sellers.csv  617 rows
capitol-ledger-ai-contracts-by-year.csv  4 rows
capitol-ledger-ai-contracts-what-is-bought.csv  8 rows
capitol-ledger-data-hosting-jobs-by-year.csv  7 rows
capitol-ledger-data-hosting-jobs-by-state.csv  371 rows
capitol-ledger-data-hosting-jobs-change.csv  53 rows
capitol-ledger-data-hosting-jobs-by-month.csv  30 rows
capitol-ledger-defense-law-ai-sections.csv  130 rows
capitol-ledger-defense-law-ai-texts.csv  9 rows
capitol-ledger-federal-rules-naming-ai.csv  463 rows
capitol-ledger-federal-rules-about-ai.csv  27 rows
capitol-ledger-federal-rules-by-year.csv  8 rows
capitol-ledger-yearly-reports-naming-labs.csv  332 rows
capitol-ledger-yearly-report-passages.csv  312 rows
capitol-ledger-yearly-report-names-by-year.csv  8 rows
capitol-ledger-yearly-report-names-by-kind.csv  14 rows
capitol-ledger-yearly-report-amounts.csv  20 rows
capitol-ledger-ai-bills-left-unfinished.csv  429 rows
capitol-ledger-ai-bills-introduced-again.csv  324 rows
capitol-ledger-ai-bill-families.csv  135 rows
capitol-ledger-returned-bills-by-congress.csv  8 rows
capitol-ledger-returned-bills-checked.csv  6 rows
capitol-ledger-congress-ai-bill-groups.csv  414 rows
capitol-ledger-congress-ai-bill-backers.csv  405 rows
capitol-ledger-congress-ai-bill-statements.csv  1,816 rows
capitol-ledger-congress-ai-bill-counts.csv  1 row
capitol-ledger-ai-names-in-speeches.csv  423 rows
capitol-ledger-ai-names-in-speeches-by-year.csv  52 rows
capitol-ledger-ai-names-in-speeches-totals.csv  13 rows
capitol-ledger-ai-law-first-versions.csv  442 rows
capitol-ledger-ai-law-first-versions-totals.csv  57 rows
capitol-ledger-ai-law-sentence-origins.csv  8 rows
capitol-ledger-california-ai-law-steps.csv  4 rows
capitol-ledger-ai-law-change-requests.csv  231 rows
capitol-ledger-ai-law-change-requests-totals.csv  12 rows
capitol-ledger-ai-law-papers-by-state.csv  42 rows
capitol-ledger-ai-law-change-cases.csv  8 rows
capitol-ledger-ai-law-words-taken-out.csv  23 rows
capitol-ledger-ai-sentences-in-many-states.csv  24 rows
capitol-ledger-ai-shared-sentence-totals.csv  7 rows
capitol-ledger-attorney-general-ai-acts.csv  65 rows
capitol-ledger-attorney-general-ai-signers.csv  727 rows
capitol-ledger-attorney-general-ai-states.csv  51 rows
capitol-ledger-attorney-general-ai-companies.csv  35 rows
capitol-ledger-government-chip-stakes.csv  30 rows
capitol-ledger-chips-act-awards.csv  65 rows
capitol-ledger-chips-act-totals.csv  6 rows
capitol-ledger-china-chip-sales-share.csv  6 rows
capitol-ledger-ai-plan-asks.csv  90 rows
capitol-ledger-ai-plan-letters.csv  12 rows
capitol-ledger-ai-plan-letter-subjects.csv  84 rows
capitol-ledger-ai-plan-subjects.csv  7 rows
capitol-ledger-advisory-board-seats.csv  240 rows
capitol-ledger-advisory-boards.csv  10 rows
capitol-ledger-advisory-board-companies.csv  62 rows
capitol-ledger-letters-to-ai-companies.csv  159 rows
capitol-ledger-ai-letter-companies.csv  110 rows
capitol-ledger-ai-letter-subjects.csv  14 rows
capitol-ledger-ai-letters-set-apart.csv  20 rows
capitol-ledger-ai-letter-search-test.csv  4 rows
capitol-ledger-state-ai-bodies.csv  45 rows
capitol-ledger-state-ai-body-seats.csv  473 rows
capitol-ledger-state-ai-seat-kinds.csv  16 rows
capitol-ledger-state-ai-body-reports.csv  59 rows
capitol-ledger-medical-ai-devices.csv  1,709 rows
capitol-ledger-medical-ai-devices-by-year.csv  32 rows
capitol-ledger-medical-ai-device-paths.csv  4 rows
capitol-ledger-medical-ai-device-companies.csv  571 rows
capitol-ledger-medical-ai-device-recalls.csv  168 rows
capitol-ledger-governor-addresses.csv  102 rows
capitol-ledger-governor-addresses-by-year.csv  6 rows
capitol-ledger-governor-addresses-asks.csv  12 rows
capitol-ledger-governor-ai-orders.csv  58 rows
capitol-ledger-new-members-campaign-words.csv  354 rows
capitol-ledger-new-members-campaign-sites.csv  118 rows
capitol-ledger-new-members-campaign-counts.csv  33 rows
capitol-ledger-ai-watchdog-reports.csv  28 rows
capitol-ledger-ai-watchdog-recommendations.csv  102 rows
capitol-ledger-ai-watchdog-follow-up.csv  6 rows
capitol-ledger-ai-watchdog-gaps.csv  10 rows
capitol-ledger-ai-chip-blacklist-names.csv  125 rows
capitol-ledger-ai-chip-blacklist-places.csv  10 rows
capitol-ledger-ai-chip-blacklist-rules.csv  87 rows
capitol-ledger-california-layoff-lines.csv  705 rows
capitol-ledger-california-layoff-companies.csv  33 rows
capitol-ledger-california-layoff-days.csv  131 rows
capitol-ledger-california-layoff-by-year.csv  5 rows
capitol-ledger-california-layoff-rules.csv  8 rows
capitol-ledger-senate-consent-requests.csv  26 rows
capitol-ledger-senate-ai-bills-refused.csv  8 rows
capitol-ledger-firms-ai-use-by-round.csv  82 rows
capitol-ledger-firms-ai-use-by-group.csv  80 rows
capitol-ledger-firms-ai-effect-on-staff.csv  63 rows
capitol-ledger-firms-ai-survey-questions.csv  6 rows
capitol-ledger-nyc-ai-lobbying-reports.csv  860 rows
capitol-ledger-nyc-ai-lobbying-companies.csv  19 rows
capitol-ledger-nyc-ai-lobbying-years.csv  6 rows
capitol-ledger-nyc-ai-lobbying-offices.csv  145 rows
capitol-ledger-nyc-council-ai-bills.csv  10 rows
capitol-ledger-ai-chip-posts.csv  6 rows
capitol-ledger-ai-chip-post-nominations.csv  16 rows
capitol-ledger-texas-data-centers.csv  236 rows
capitol-ledger-texas-data-centers-by-name.csv  30 rows
capitol-ledger-texas-data-centers-by-period.csv  8 rows
capitol-ledger-texas-data-center-tax-cost.csv  12 rows
capitol-ledger-driverless-crashes.csv  3,454 rows
capitol-ledger-driverless-crashes-by-company.csv  42 rows
capitol-ledger-driverless-crashes-deadly-or-serious.csv  17 rows
capitol-ledger-crash-accounts-withheld.csv  84 rows
capitol-ledger-waymo-california-trips-and-crashes.csv  38 rows
capitol-ledger-driverless-software-recalls.csv  19 rows
capitol-ledger-state-ai-law-sponsors.csv  441 rows
capitol-ledger-state-ai-law-lawmakers.csv  300 rows
capitol-ledger-state-ai-law-sponsor-groups.csv  6 rows
capitol-ledger-chat-firm-user-data-requests.csv  11 rows
capitol-ledger-user-data-request-reports.csv  11 rows
capitol-ledger-user-data-request-lines.csv  61 rows
capitol-ledger-national-security-request-ranges.csv  19 rows
capitol-ledger-crs-ai-reports.csv  97 rows
capitol-ledger-crs-ai-reports-by-year.csv  6 rows
capitol-ledger-ai-bill-cost-estimates.csv  73 rows
capitol-ledger-founder-foundations.csv  26 rows
capitol-ledger-founder-foundation-recipients.csv  137 rows
capitol-ledger-computer-imports-by-year.csv  103 rows
capitol-ledger-computer-imports-by-country.csv  1,024 rows
capitol-ledger-computer-import-codes.csv  10 rows
capitol-ledger-super-intelligence-papers.csv  105 rows
capitol-ledger-super-intelligence-by-period.csv  17 rows
capitol-ledger-super-intelligence-by-issuer.csv  30 rows
capitol-ledger-super-intelligence-order-parts.csv  7 rows
capitol-ledger-think-tank-donor-listings.csv  95 rows
capitol-ledger-think-tank-donor-lists.csv  33 rows
capitol-ledger-ai-companies-by-donor-lists.csv  14 rows
capitol-ledger-ai-company-party-group-gifts.csv  452 rows
capitol-ledger-ai-company-party-group-totals.csv  34 rows
capitol-ledger-meta-state-groups-money.csv  21 rows
capitol-ledger-ai-policy-nonprofit-gifts.csv  11 rows
capitol-ledger-inside-ai-law-prints.csv  481 rows
capitol-ledger-data-center-votes.csv  33 rows
capitol-ledger-data-center-votes-apart.csv  32 rows
capitol-ledger-tech-groups.csv  19 rows
capitol-ledger-tech-group-returns.csv  63 rows
capitol-ledger-tech-group-lobbying.csv  336 rows
capitol-ledger-tech-group-members.csv  70 rows
capitol-ledger-tech-group-companies.csv  10 rows
capitol-ledger-state-ai-bills-2027.csv  169 rows
capitol-ledger-state-ai-bills-2027-by-state.csv  50 rows
capitol-ledger-data-center-speeches.csv  234 rows
capitol-ledger-data-center-speeches-by-year.csv  4 rows
capitol-ledger-data-center-speeches-by-topic.csv  8 rows
capitol-ledger-defense-bill-house-ai-amendments.csv  123 rows
capitol-ledger-defense-bill-amendments-by-year.csv  8 rows
capitol-ledger-defense-bill-amendments-by-party.csv  24 rows
capitol-ledger-defense-bill-senate-ai-amendments.csv  118 rows
capitol-ledger-defense-bill-senate-totals.csv  2 rows
capitol-ledger-ai-bill-vetoes.csv  51 rows
capitol-ledger-ai-bill-vetoes-by-state.csv  18 rows
capitol-ledger-ai-bill-veto-reasons.csv  9 rows
capitol-ledger-state-resolutions-to-congress-on-ai.csv  25 rows
capitol-ledger-state-resolutions-on-ai-by-request.csv  5 rows
capitol-ledger-state-lawmaker-letters-on-ai.csv  3 rows
capitol-ledger-ai-bills-after-the-election.csv  78 rows
capitol-ledger-ai-bills-after-the-election-by-congress.csv  3 rows
capitol-ledger-ai-bills-after-the-election-by-title.csv  16 rows
capitol-ledger-air-permit-data-centers.csv  560 rows
capitol-ledger-air-permit-data-centers-by-state.csv  40 rows
capitol-ledger-air-permit-data-centers-by-company.csv  29 rows
capitol-ledger-air-permit-data-center-orders.csv  40 rows
capitol-ledger-air-permit-data-centers-other-codes.csv  130 rows
capitol-ledger-ai-training-law-items.csv  12 rows
capitol-ledger-ai-training-data-companies.csv  13 rows
capitol-ledger-ai-training-data-answers.csv  156 rows
capitol-ledger-ai-training-law-suit.csv  3 rows
capitol-ledger-anthropic-gifts-by-route.csv  222 rows
capitol-ledger-employer-giving-by-election.csv  60 rows
capitol-ledger-employer-giving-side-by-side.csv  10 rows
capitol-ledger-employer-giving-largest-gifts.csv  150 rows
capitol-ledger-ai-safety-law-duties.csv  24 rows
capitol-ledger-ai-safety-law-companies.csv  10 rows
capitol-ledger-ai-safety-law-papers.csv  40 rows
capitol-ledger-ai-safety-framework-changes.csv  11 rows
capitol-ledger-labor-board-cases.csv  818 rows
capitol-ledger-labor-board-companies.csv  33 rows
capitol-ledger-labor-board-outcomes.csv  4 rows
capitol-ledger-labor-board-by-year.csv  4 rows
capitol-ledger-new-ai-lobbying-registrations.csv  737 rows
capitol-ledger-new-ai-lobbying-by-year.csv  7 rows
capitol-ledger-new-ai-lobbying-by-kind.csv  10 rows
capitol-ledger-export-license-years.csv  9 rows
capitol-ledger-export-license-statements.csv  21 rows
capitol-ledger-export-license-gaps.csv  1 row
capitol-ledger-us-china-pauses.csv  15 rows
capitol-ledger-house-ai-plan-recommendations.csv  85 rows
capitol-ledger-house-ai-plan-pairings.csv  104 rows
capitol-ledger-house-ai-task-force-members.csv  24 rows
capitol-ledger-house-ai-caucus-leaders.csv  7 rows
capitol-ledger-letters-to-ai-companies-by-signer.csv  277 rows
capitol-ledger-defense-bill-ai-amendments-by-sponsor.csv  619 rows
capitol-ledger-ai-bill-debate-speakers.csv  40 rows
capitol-ledger-member-at-a-glance.csv  4,724 rows
capitol-ledger-chip-bill-speakers.csv  16 rows
capitol-ledger-chip-bill-praise-and-votes.csv  27 rows
capitol-ledger-chip-votes-of-the-house.csv  12 rows
capitol-ledger-chip-bill-status.csv  1 row
capitol-ledger-named-bill-testimony.csv  10 rows
capitol-ledger-other-bill-testimony.csv  11 rows
capitol-ledger-ai-hearing-prints-searched.csv  117 rows
capitol-ledger-chatbots-in-congress.csv  61 rows
capitol-ledger-ai-hearing-records.csv  143 rows
capitol-ledger-ai-hearing-record-kinds.csv  3 rows
capitol-ledger-ai-hearing-record-pace.csv  6 rows
capitol-ledger-ai-hearing-records-by-committee.csv  28 rows
capitol-ledger-hearing-records-2023-2025.csv  2,070 rows
capitol-ledger-ai-reports-ordered-by-congress.csv  170 rows
capitol-ledger-fiscal-2027-bills-and-ai-reports.csv  16 rows
capitol-ledger-ai-witness-forms.csv  175 rows
capitol-ledger-ai-witness-forms-by-hearing.csv  48 rows
capitol-ledger-ai-witness-answers.csv  5 rows
capitol-ledger-ai-witness-foreign-payers.csv  23 rows
capitol-ledger-ai-witness-form-rule.csv  4 rows
capitol-ledger-openai-nonprofit-holdings.csv  3 rows
capitol-ledger-openai-nonprofit-years.csv  3 rows
capitol-ledger-openai-nonprofit-pay.csv  36 rows
capitol-ledger-openai-nonprofit-grants.csv  242 rows
capitol-ledger-nonprofit-returns-by-company.csv  4 rows
capitol-ledger-ai-committee-cash.csv  11 rows
capitol-ledger-ai-committee-money-by-group.csv  3 rows
capitol-ledger-ai-committee-payees.csv  45 rows
capitol-ledger-ai-committee-google-ads.csv  14 rows
capitol-ledger-ai-campaign-nonprofits.csv  2 rows
capitol-ledger-government-chatbot-offers.csv  5 rows
capitol-ledger-california-chatbot-prices.csv  8 rows
capitol-ledger-virginia-chatbot-orders.csv  26 rows
capitol-ledger-university-chatbot-prices.csv  65 rows
capitol-ledger-ai-in-hearings-by-year.csv  12 rows
capitol-ledger-ai-in-hearings-by-congress.csv  6 rows
capitol-ledger-ai-in-hearings-by-committee.csv  45 rows
capitol-ledger-ai-companies-in-hearings.csv  10 rows
capitol-ledger-hearings-that-name-ai.csv  2,434 rows
capitol-ledger-ai-copyright-registrations.csv  14,617 rows
capitol-ledger-ai-copyright-by-year.csv  6 rows
capitol-ledger-ai-copyright-by-month.csv  24 rows
capitol-ledger-ai-copyright-by-kind.csv  11 rows
capitol-ledger-ai-copyright-notes.csv  10 rows
capitol-ledger-ai-copyright-claimants.csv  6 rows
capitol-ledger-ai-copyright-rule.csv  5 rows
capitol-ledger-sec-letters-listings.csv  25 rows
capitol-ledger-sec-letters-letters.csv  60 rows
capitol-ledger-sec-letters-comments.csv  270 rows
capitol-ledger-sec-letters-subjects.csv  6 rows
capitol-ledger-sec-letters-quotes.csv  15 rows
capitol-ledger-sec-letters-by-year.csv  7 rows
capitol-ledger-sec-letters-by-month.csv  24 rows
capitol-ledger-sec-letters-ai.csv  512 rows
capitol-ledger-sec-letters-rule.csv  5 rows
capitol-ledger-face-matching-ai-tools.csv  37 rows
capitol-ledger-face-matching-ai-by-office.csv  11 rows
capitol-ledger-face-words-not-counted.csv  35 rows
capitol-ledger-face-matching-ai-facts.csv  12 rows
capitol-ledger-chip-tariff-bands.csv  2 rows
capitol-ledger-chip-tariff-uses.csv  7 rows
capitol-ledger-chip-tariff-papers.csv  23 rows
capitol-ledger-chip-tariff-money.csv  10 rows
capitol-ledger-chip-tariff-cases-by-year.csv  9 rows
capitol-ledger-chip-tariff-makers.csv  36 rows
capitol-ledger-chip-tariff-complaints.csv  6 rows
capitol-ledger-chip-tariff-big-names.csv  13 rows
capitol-ledger-chip-tariff-rule.csv  18 rows
capitol-ledger-ai-copyright-suits.csv  172 rows
capitol-ledger-ai-copyright-companies.csv  41 rows
capitol-ledger-ai-copyright-kinds.csv  8 rows
capitol-ledger-ai-copyright-status.csv  6 rows
capitol-ledger-ai-copyright-years.csv  7 rows
capitol-ledger-ai-copyright-courts.csv  16 rows
capitol-ledger-ai-copyright-left-out.csv  56 rows
capitol-ledger-ai-copyright-facts.csv  16 rows
capitol-ledger-appeals-court-ai-citations.csv  32 rows
capitol-ledger-appeals-court-false-citations-no-ai.csv  16 rows
capitol-ledger-appeals-court-citations-not-counted.csv  13 rows
capitol-ledger-federal-opinions-chatgpt-by-year.csv  5 rows
capitol-ledger-appeals-court-ai-citations-by-court.csv  13 rows
capitol-ledger-state-internet-law-suits.csv  47 rows
capitol-ledger-texas-grid-survey.csv  36 rows
capitol-ledger-texas-grid-customers.csv  3 rows
capitol-ledger-texas-grid-check.csv  8 rows
capitol-ledger-pjm-capacity-auctions.csv  5 rows
capitol-ledger-pjm-capacity-cost-and-causes.csv  37 rows
capitol-ledger-emergency-power-orders.csv  109 rows
capitol-ledger-plants-ordered-to-stay-open.csv  8 rows
capitol-ledger-emergency-power-orders-by-year.csv  7 rows
capitol-ledger-planned-power-plant-closings.csv  494 rows
capitol-ledger-planned-closings-by-list.csv  12 rows
capitol-ledger-plant-order-papers.csv  14 rows
capitol-ledger-home-power-prices-by-state.csv  52 rows
capitol-ledger-power-use-by-state-and-year.csv  884 rows
capitol-ledger-home-power-and-data-centers.csv  24 rows
capitol-ledger-state-ai-lists.csv  9 rows
capitol-ledger-state-ai-about-people.csv  22 rows
capitol-ledger-state-ai-entries-set-aside.csv  21 rows
capitol-ledger-state-ai-list-facts.csv  21 rows
capitol-ledger-data-center-pause-results.csv  6 rows
capitol-ledger-data-center-pause-bills.csv  32 rows
capitol-ledger-data-center-pause-near-misses.csv  20 rows
capitol-ledger-new-york-data-center-law.csv  5 rows
capitol-ledger-new-york-data-center-law-votes.csv  4 rows
capitol-ledger-school-ai-laws.csv  62 rows
capitol-ledger-school-ai-by-state.csv  50 rows
capitol-ledger-school-ai-policy-groups.csv  4 rows
capitol-ledger-fbi-ai-age.csv  3 rows
capitol-ledger-fbi-ai-crime-types.csv  26 rows
capitol-ledger-fbi-ai-locations.csv  57 rows
capitol-ledger-fbi-ai-comparisons.csv  3 rows
capitol-ledger-fbi-ai-reports.csv  4 rows
capitol-ledger-wiser-decisions.csv  3 rows
capitol-ledger-wiser-audit.csv  6 rows
capitol-ledger-wiser-states.csv  6 rows
capitol-ledger-wiser-services.csv  15 rows
capitol-ledger-wiser-payments.csv  2 rows
capitol-ledger-adult-ai-use.csv  518 rows
capitol-ledger-ai-in-paid-work.csv  31 rows
capitol-ledger-adult-ai-survey-wording.csv  1 row
capitol-ledger-reciprocal-trade-controls.csv  10 rows
capitol-ledger-reciprocal-trade-start.csv  10 rows
capitol-ledger-malaysia-purchase-plan.csv  3 rows
capitol-ledger-reciprocal-trade-clauses.csv  4 rows
capitol-ledger-reciprocal-trade-papers.csv  1 row
capitol-ledger-pentagon-company-list.csv  80 rows
capitol-ledger-pentagon-june-removals.csv  10 rows
capitol-ledger-company-list-rulings.csv  4 rows
capitol-ledger-china-company-notices.csv  16 rows
capitol-ledger-china-company-entries.csv  151 rows
capitol-ledger-company-list-scope.csv  1 row
capitol-ledger-asia-trade-periods.csv  20 rows
capitol-ledger-asia-trade-years.csv  27 rows
capitol-ledger-asia-trade-months.csv  368 rows
capitol-ledger-asia-trade-partners.csv  27,186 rows
capitol-ledger-malaysia-import-origins.csv  69 rows
capitol-ledger-asia-trade-comparisons.csv  1,043 rows
capitol-ledger-taiwan-us-trade-codes.csv  31 rows
capitol-ledger-china-taiwan-circuit-tables.csv  1,366 rows
capitol-ledger-taiwan-processing-exports.csv  5 rows
capitol-ledger-ai-europe-companies.csv  29 rows
capitol-ledger-ai-europe-meeting-files.csv  3 rows
capitol-ledger-ai-uk-minister-meetings.csv  66 rows
capitol-ledger-ai-eu-office-meetings.csv  91 rows
capitol-ledger-ai-eu-lobbying-declarations.csv  24 rows
capitol-ledger-ai-eu-parliament-passes.csv  82 rows
capitol-ledger-ai-eu-code-signatories.csv  23 rows
capitol-ledger-ai-eu-name-decisions.csv  8 rows
capitol-ledger-ai-slowdown-positions.csv  110 rows
capitol-ledger-ai-slowdown-speakers.csv  68 rows
capitol-ledger-ai-slowdown-kinds.csv  6 rows
capitol-ledger-ai-slowdown-searches.csv  8 rows
capitol-ledger-ai-interest-fields.csv  224 rows
capitol-ledger-ai-interest-evidence.csv  2,754 rows
capitol-ledger-ai-interest-companies.csv  16 rows
capitol-ledger-ai-interest-kinds.csv  14 rows
capitol-ledger-ai-interest-pac-signers.csv  180 rows
capitol-ledger-ai-interest-large-gifts.csv  8 rows
capitol-ledger-trump-nvidia-trade-tests.csv  29 rows
capitol-ledger-trump-nvidia-chip-decisions.csv  50 rows
capitol-ledger-trump-nvidia-single-trades.csv  6 rows
capitol-ledger-trump-nvidia-weekdays.csv  429 rows
capitol-ledger-amazon-california-ai-bills.csv  56 rows
capitol-ledger-ai-bill-sides-by-client.csv  12 rows
capitol-ledger-ai-bill-side-pairs.csv  483 rows
capitol-ledger-amazon-sides-on-other-bills.csv  17 rows
capitol-ledger-amazon-ai-bill-reports-read.csv  505 rows
capitol-ledger-lobbying-side-rules.csv  7 rows
capitol-ledger-former-boss-ties.csv  454 rows
capitol-ledger-former-boss-lobbyists.csv  347 rows
capitol-ledger-former-boss-gifts.csv  907 rows
capitol-ledger-former-boss-comparison.csv  11 rows
capitol-ledger-former-boss-members.csv  190 rows
capitol-ledger-former-boss-companies.csv  26 rows
capitol-ledger-tech-pac-gifts-to-candidates.csv  13,043 rows
capitol-ledger-tech-pac-shares-to-objectors.csv  63 rows
capitol-ledger-tech-pac-stops-after-january-6.csv  9 rows
capitol-ledger-election-objectors-2021.csv  147 rows
capitol-ledger-tech-pac-gifts-to-other-committees.csv  644 rows
capitol-ledger-tarbell-credit-by-newsroom.csv  31 rows
capitol-ledger-tarbell-credit-by-cohort.csv  4 rows
capitol-ledger-new-congress-gifts.csv  535 rows
capitol-ledger-new-congress-gifts-by-company.csv  7 rows
capitol-ledger-outside-committees.csv  13 rows
capitol-ledger-super.csv  23 rows
capitol-ledger-pledge.csv  2 rows
capitol-ledger-nonprofit.csv  25 rows
capitol-ledger-expense.csv  7 rows
capitol-ledger-inaugural-gifts.csv  12 rows
capitol-ledger-giving-by-employer.csv  231 rows
capitol-ledger-giving-by-employer-facts.csv  110 rows
capitol-ledger-money-by-month.csv  131 rows
capitol-ledger-average-per-donor.csv  28 rows
capitol-ledger-two-companies-by-member.csv  533 rows
capitol-ledger-employer-comparison.csv  533 rows
capitol-ledger-posting-comparison.csv  9 rows
capitol-ledger-network-index.csv  1,085 rows
capitol-ledger-network-records.csv  10,532 rows
capitol-ledger-background.csv  1,085 rows
capitol-ledger-service.csv  3,485 rows
capitol-ledger-organizations.csv  141 rows
capitol-ledger-registrations.csv  759 rows
capitol-ledger-banking-hearing.csv  24 rows
capitol-ledger-banking-comparison.csv  76 rows
capitol-ledger-house-appearances.csv  3 rows
capitol-ledger-same-day.csv  42 rows
capitol-ledger-committee-actions.csv  59 rows
capitol-ledger-chip-bills.csv  9 rows
capitol-ledger-frontier-companies.csv  10 rows
capitol-ledger-frontier-filings.csv  26 rows
capitol-ledger-energy-members.csv  431 rows
capitol-ledger-ai-referrals.csv  31 rows
capitol-ledger-lobbyists.csv  49 rows
capitol-ledger-advisers.csv  11 rows
capitol-ledger-policy-overlap.csv  13 rows
capitol-ledger-data-centers.csv  42 rows
capitol-ledger-chip-group.csv  124 rows
capitol-ledger-ai-clients.csv  10 rows
capitol-ledger-ai-measures.csv  8 rows
capitol-ledger-state-gifts.csv  576 rows
capitol-ledger-signers.csv  15 rows
capitol-ledger-policy-funding.csv  51 rows
capitol-ledger-advocacy.csv  75 rows
capitol-ledger-time-credits.csv  95 rows
capitol-ledger-reporting.csv  9 rows
capitol-ledger-company-matrix.csv  258 rows
capitol-ledger-search-results.csv  860 rows
capitol-ledger-anthropic-routes.csv  43 rows
capitol-ledger-evaluation-records.csv  413 rows
capitol-ledger-metr-commitments.csv  6 rows
capitol-ledger-site-updates.csv  251 rows
capitol-ledger-site-corrections.csv  877 rows

```
