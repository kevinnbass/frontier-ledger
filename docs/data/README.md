# Frontier Ledger data

This folder holds the tables of the site's Data page as plain files. Each table is `tables/<name>.csv`: UTF-8, no byte-order mark, LF line ends, a header row, every cell quoted. The names drop the `capitol-ledger-` prefix the browser download uses.
`catalog.json` lists every table with its columns, types, meanings, keys, joins, row counts and sha256. `members/<bioguide>.json` holds one member's rows. `frontier-ledger-data.zip` holds this guide, the catalog and the tables.
The guide the Data page puts in its download follows as written.

```
FRONTIER LEDGER

Research snapshot. Roster as of 2026-11-26. Check the website methodology for coverage, dates and qualifications.
Amounts in US dollars. Dates use year-month-day order. Preserve identifiers as text when importing these UTF-8 files.
A zero indicates no positive net amount in this series. A blank in an unavailable committee total means no usable matched roster.

How to join the tables
• Federal gifts. Personal gifts by people who list Anthropic as employer. Gifts dated Jan. 1, 2025 onward, in reports received through Dec. 9, 2026. Only gift lines count as gifts. The study net adds all its signed rows once, including recorded refunds on their refund dates, duplicate shares removed and the cents restored to rounded amounts.
• Sum giving-lines.usd_counted once. Match giver_id to giving-givers and giving-giver-ranks, recipient_id to giving-recipients and category to giving-by-category.category_key. The summaries describe those same rows.
• The study groups filed names, sometimes with a city and state. Two people may share a group, and one person may have several spellings. The study counts personal gifts. The campaign ledger and the whole-person donor tables overlap with this count and use different rules. Keep them separate. Committees can collect for others. These labels follow the published study. Its rule uses committee type on the gift date. A joint committee’s full receipt may go to several participants. A gift held for a nominee does not establish that the nominee received it. The study uses itemized federal reports. Some small direct gifts are unitemized. State gifts and later reports are outside this count. The study could not match 15 conduit refund lines to a gift.
• The study puts three June 2026 gifts to Graham for Maine (C00916437) in Other PACs. It was still a Senate campaign committee when it received them. The committee changed its designation in October. The figures keep the study’s categories so readers can reproduce its totals. See FEC reports 1923347, 1923912, 1997298 and 2027026.
• ActBlue refunded the full $512.83 gift for the Alaska House nominee on July 30, 2026. The published study counts the gift without deducting this refund. The donor table lists the same return as -$512 on a whole-dollar line with a blank employer, outside the count. See FEC reports 1949164 and 2034267, refund line 9894482.
• Zinc’s September report lists technology services from DigiDems LLC. The service entries name Chris Pappas in the candidate fields. Their memos repeat donor names from August. No transaction reference links those entries to individual gifts. See FEC reports 2013337 and 2029278. The published category does not establish a remaining balance.
• McBride for Delaware first reported a $7,000 gift from Daisy Hollman. ActBlue also lists the earmark. An amendment received on November 12, 2026 omits the name and transaction. The study counts the first report once. The filings give no reason for the change and do not establish a refund. See FEC reports 2010744, 2034271 and 2047378. The supplied line index labels this group as naming another employer or none. All five entries name Anthropic. The study lists these conduit gifts separately from its Members row.
• ActBlue reported a $7,000 earmark for Angie Craig. The study counts $3,500 on the campaign’s report and the remaining $3,500 on the ActBlue line. Those two amounts make up one gift. See FEC reports 2003115 and 2034267.
• Federal gift source https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/tree/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record
• giving-candidates. People who listed Anthropic as their employer gave the personal gifts. They date from Jan. 1, 2025 onward and appear in reports received through Dec. 9, 2026. The member records cover AnthroPAC payments through Nov. 23, 2026. Each campaign here links to one FEC candidate ID in the 2026 filing cycle. Office, district, party and roster reflect Nov. 26, 2026. Districts come from the dated FEC candidate file. The linked statements cover selected registration changes. Individual statements or payment reports can list another district. Sources show which amounts remain positive after recorded refunds and voids. Count the signed entries in each channel once. Keep the two channels separate. A dash in the PAC column means the source does not cover that candidate. A zero can mean no payment assigned or a payment canceled in full.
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
• In ai-safety-grants, recipient joins two spellings of one organization. The name on the funder’s list is in as_listed.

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

Research releases
https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/tree/4d38614a95f778aabb6dc822adfae0c09779f8a5
https://github.com/kevinnbass/anthropic-network-money-congress/tree/1abad0ee86424e64b65364cd81906c026bd190f7
The site also incorporates supplementary committee, lobbying, filing and bill records described in Methodology.

Included tables
capitol-ledger-members.csv  533 rows
capitol-ledger-contributions.csv  2,100 rows
capitol-ledger-donors.csv  130 rows
capitol-ledger-recipients.csv  752 rows
capitol-ledger-giving-by-category.csv  10 rows
capitol-ledger-giving-by-donor.csv  531 rows
capitol-ledger-giving-refunds.csv  45 rows
capitol-ledger-giving-lines.csv  3,398 rows
capitol-ledger-giving-recipients.csv  550 rows
capitol-ledger-giving-givers.csv  345 rows
capitol-ledger-giving-giver-ranks.csv  345 rows
capitol-ledger-giving-candidates.csv  331 rows
capitol-ledger-anthropac-by-recipient-type.csv  533 rows
capitol-ledger-anthropac-other-payments.csv  11 rows
capitol-ledger-panels.csv  279 rows
capitol-ledger-seats.csv  5,190 rows
capitol-ledger-bills.csv  41 rows
capitol-ledger-bill-roles.csv  506 rows
capitol-ledger-reports-by-bill.csv  83 rows
capitol-ledger-ai-bills.csv  601 rows
capitol-ledger-ai-bill-sponsors.csv  3,645 rows
capitol-ledger-statements.csv  158 rows
capitol-ledger-joint-letters.csv  22 rows
capitol-ledger-letter-signers.csv  348 rows
capitol-ledger-staff-moves.csv  42 rows
capitol-ledger-funded-travel.csv  35 rows
capitol-ledger-money-and-actions.csv  535 rows
capitol-ledger-signals-chain.csv  9 rows
capitol-ledger-signals-races.csv  53 rows
capitol-ledger-signals-committees.csv  7 rows
capitol-ledger-signals-coverage.csv  8 rows
capitol-ledger-records-in-full.csv  1,888 rows
capitol-ledger-former-officials.csv  58 rows
capitol-ledger-advisory-council.csv  14 rows
capitol-ledger-biden-ai-officials.csv  27 rows
capitol-ledger-lobbying-reports.csv  68 rows
capitol-ledger-lobbyists-by-company.csv  6 rows
capitol-ledger-government-timeline.csv  47 rows
capitol-ledger-ai-safety-grants.csv  639 rows
capitol-ledger-testing-groups-paid.csv  16 rows
capitol-ledger-funder-and-anthropic.csv  9 rows
capitol-ledger-groups-led-by-trustees.csv  8 rows
capitol-ledger-people-on-both-sides.csv  90 rows
capitol-ledger-officials-at-funded-groups.csv  21 rows
capitol-ledger-metr-payments.csv  71 rows
capitol-ledger-metr-companies.csv  13 rows
capitol-ledger-metr-unknown.csv  22 rows
capitol-ledger-release-cells.csv  137 rows
capitol-ledger-release-open.csv  6 rows
capitol-ledger-release-notread.csv  1 row
capitol-ledger-people.csv  213 rows
capitol-ledger-people-roles.csv  465 rows
capitol-ledger-chips-events.csv  66 rows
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
capitol-ledger-house-china-huang-interview-record.csv  6 rows
capitol-ledger-frontier-act-provisions.csv  30 rows
capitol-ledger-anthropic-holders.csv  17 rows
capitol-ledger-anthropic-share-classes.csv  5 rows
capitol-ledger-pfa-ads.csv  21 rows
capitol-ledger-tarbell-by-newsroom.csv  19 rows
capitol-ledger-september-gift-revision.csv  2 rows
capitol-ledger-claude-development-limits.csv  4 rows
capitol-ledger-posting-by-gift-size.csv  4 rows
capitol-ledger-outside-committees.csv  13 rows
capitol-ledger-super.csv  23 rows
capitol-ledger-pledge.csv  2 rows
capitol-ledger-nonprofit.csv  25 rows
capitol-ledger-expense.csv  7 rows
capitol-ledger-inaugural-gifts.csv  12 rows
capitol-ledger-giving-by-employer.csv  231 rows
capitol-ledger-giving-by-employer-facts.csv  107 rows
capitol-ledger-money-by-month.csv  131 rows
capitol-ledger-average-per-donor.csv  28 rows
capitol-ledger-two-companies-by-member.csv  533 rows
capitol-ledger-employer-comparison.csv  533 rows
capitol-ledger-posting-comparison.csv  9 rows
capitol-ledger-network-index.csv  1,085 rows
capitol-ledger-network-records.csv  10,532 rows
capitol-ledger-background.csv  1,085 rows
capitol-ledger-service.csv  3,485 rows
capitol-ledger-organizations.csv  140 rows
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
capitol-ledger-state-gifts.csv  545 rows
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

```
