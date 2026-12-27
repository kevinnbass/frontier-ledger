# Statements on AI bills

Table `congress-ai-bill-statements` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One statement of an organization on one AI bill of the 119th Congress.

Note: Holds the organizations of congress-ai-bill-groups only. No side is a comment, a list of concerns or support for one part.

- Rows: 1811
- CSV: [congress-ai-bill-statements.csv](congress-ai-bill-statements.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/who-backs-ai-bills-in-congress`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization | congress-ai-bill-groups | organization | 1811 | 0 |
| bill_key | congress-ai-bill-backers | bill_key | 1811 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Key of the statement. |
| organization | string | Organization, spellings joined. |
| printed_name | string | Name in the document. Some are shortened or written out in full. |
| measure_key | id | Congress and bill number. |
| bill | string | Number of the bill. |
| title | string | Title of the bill. |
| bill_key | id | Key of the bill, House and Senate version joined. |
| day | string | Day or period of the document. Blank where it prints none. |
| counted_as | string | How it counts: says support, praise, against, or no side. |
| words | string | Words that show the side, from the document. An ellipsis marks words left out. |
| record | string | Kind of document. |
| document_url | url | Address of the document. |

## Rows

First 20 of 1811 rows. The whole table is the CSV.

| row_key | organization | printed_name | measure_key | bill | title | bill_key | day | counted_as | words | record | document_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NEW-00114 | 20/20 Vision | 20/20 Vision | us-119-S2750 | S. 2750 | SANDBOX Act | us-119-S2750 | 2025-12-09 | against | Congress must reject deregulatory gimmicks like the SANDBOX Act | Its own letter | https://www.lawyerscommittee.org/wp-content/uploads/2026/02/SANDBOX-ACT-LETTER-12-9-25.pdf |
| NEW-00920 | 24th Century Education | 24th Century Education | us-119-HR7757 | H.R. 7757 | KIDS Act | us-119-HR7757 | 2026-06-26 | against | We cannot support the KIDS Act and urge you to reject it … we oppose this bill. | Its own letter | https://designitforus.org/wp-content/uploads/2026/06/06262026-KIDS-Act-Letter.pdf |
| NEW-00115 | 350 Triangle | 350 Triangle | us-119-S2750 | S. 2750 | SANDBOX Act | us-119-S2750 | 2025-12-09 | against | Congress must reject deregulatory gimmicks like the SANDBOX Act | Its own letter | https://www.lawyerscommittee.org/wp-content/uploads/2026/02/SANDBOX-ACT-LETTER-12-9-25.pdf |
| FXR3-P00890 | 3Strands Global Foundation | 3Strands Global Foundation | us-119-HR633 | H.R. 633 | TAKE IT DOWN Act | us-119-HR633 | 2025-04-07 | says support | List of Supporting Organizations … 3Strands Global Foundation | Release of a committee | https://www.commerce.senate.gov/services/files/D1C333E5-2754-4239-B695-FE087FA9823B |
| NEW-01023 | 3Strands Global Foundation | 3Strands Global Foundation | us-119-S146 | S. 146 | TAKE IT DOWN Act | us-119-HR633 | 2025-04-09 | says support | We ask that you … pass S.146, the TAKE IT DOWN Act as soon as possible. | Its own letter | https://assets.noviams.com/novi-file-uploads/ndaa3/pdfs-and-documents/Legislative_Letters_to_Congress/S_146-TAKE-IT-DOWN-Act-Coalition-Support-Letter-4_9_2025.pdf |
| POSN-P00394 | 3Strands Global Foundation | 3Strands Global Foundation | us-119-HR7757 | H.R. 7757 | KIDS Act | us-119-HR7757 | 2026-03-05 | against | The text of HR 7757 does not reflect that shared goal. … if this bill moves forward, it moves forward over the objection of every group signed below. … With conviction, … 3Strands Global Foundation | Its own letter | https://techoversight.org/wp-content/uploads/2026/03/FINAL-FINAL.pdf |
| NEW-00856 | 3Strands Global Foundation | 3Strands Global Foundation | us-119-S3062 | S. 3062 | GUARD Act | us-119-HR8623 | 2025-11-19 | says support | Support for the GUARD Act | List of supporters | https://www.hawley.senate.gov/wp-content/uploads/2025/12/11.19.25-Outside-Support-for-the-GUARD-Act.pdf |
| FXR2-P00234 | 3Strands Global Foundation | 3Strands Global Foundation | us-119-S1748 | S. 1748 | Kids Online Safety Act | us-119-S1748 | 2025-05-14 | says support | This legislation has been endorsed by more than 250 national, state, and local organizations. … 3Strands Global Foundation | Release of a member of Congress | https://www.blumenthal.senate.gov/newsroom/press/release/blumenthal-blackburn-thune-and-schumer-introduce-the-kids-online-safety-act |
| NEW-00433 | 3Strands Global Foundation | 3Strands Global Foundation | us-119-S1748 | S. 1748 | Kids Online Safety Act | us-119-S1748 | 2025-10-15 | says support | appeal to you in sorrow to pass the Kids Online Safety Act (KOSA), S.1748 | Its own letter | https://fairplayforkids.org/wp-content/uploads/2025/10/KOSA-400.pdf |
| FXR2-P00593 | 3Strands Global Foundation | 3Strands Global Foundation | us-119-S4407 | S. 4407 | CHATBOT Act | us-119-S4407 | 2026-04-28 | says support | The following groups are supportive of the legislation: … 3Strands Global Foundation | Release of a member of Congress | https://www.schatz.senate.gov/news/press-releases/schatz-cruz-introduce-new-bill-to-protect-kids-on-ai-chatbot-platforms |
| FXR3-P01739 | AARP | AARP | us-119-HR1027 | H.R. 1027 | QUIET Act | us-119-HR1027 | 2025-02-06 | says support | The QUIET Act was endorsed by the … AARP | Release of a member of Congress | https://ciscomani.house.gov/media/press-releases/ciscomani-sorensen-lead-effort-crack-down-artificial-intelligence-robocalls |
| FXR2-P00528 | AARP | AARP | us-119-S3354 | S. 3354 | QUIET Act | us-119-HR1027 | 2025-12-04 | praise | AARP … The QUIET Act will crack down on criminals using AI to trick and defraud, giving older Americans stronger protections and greater peace of mind. | Sponsor’s release | https://www.curtis.senate.gov/newsroom/press-releases/curtis-blumenthal-introduce-bill-to-silence-new-robocalls/ |
| FEDB-PP001784 | AARP | AARP | us-119-HR1734 | H.R. 1734 | Preventing Deep Fake Scams Act | us-119-HR1734 | 2025-02-27 | says support | AARP, which advocates for the more than 100 million older Americans age 50 and older, is pleased to endorse the Preventing Deep Fake Scams Act , … Bill Sweeney | Sponsor’s release | https://pettersen.house.gov/news/documentsingle.aspx?DocumentID=1044 |
| FXR2-P01427 | AARP | AARP | us-119-S1699 | S. 1699 | Artificial Intelligence Public Awareness and Education Campaign Act | us-119-HR7151 | 2025-05-08 | says support | Endorsers of the bill include … AARP | Release of a member of Congress | https://www.kelly.senate.gov/newsroom/press-releases/kelly-colleagues-introduce-legislation-to-raise-awareness-boost-public-trust-in-artificial-intelligence/ |
| FEDB-PP001200 | AARP | AARP | us-119-HR7786 | H.R. 7786 | AI Fraud Accountability Act | us-119-HR7786 | 2026-03-04 | says support | The legislation is supported by … AARP | Sponsor’s release | https://buchanan.house.gov/2026/03/04/buchanan-soto-introduce-bipartisan-bicameral-legislation-to-combat-ai-enabled-impersonation-scams/ |
| FEDB-PP001201 | AARP | AARP | us-119-S3982 | S. 3982 | AI Fraud Accountability Act | us-119-HR7786 | 2026-03-04 | says support | The legislation is supported by … AARP | Sponsor’s release | https://buchanan.house.gov/2026/03/04/buchanan-soto-introduce-bipartisan-bicameral-legislation-to-combat-ai-enabled-impersonation-scams/ |
| FXR2-P00628 | AARP | AARP | us-119-S4916 | S. 4916 | Aging with Artificial Intelligence Act of 2026 | us-119-S4916 | 2026-06-29 | says support | The Aging with AI Act is supported by … AARP | Sponsor’s release | https://www.kelly.senate.gov/newsroom/press-releases/kelly-introduces-bipartisan-legislation-to-study-how-ai-tools-impact-older-americans/ |
| NEW-01024 | AbolitionNC | AbolitionNC | us-119-S146 | S. 146 | TAKE IT DOWN Act | us-119-HR633 | 2025-04-09 | says support | We ask that you … pass S.146, the TAKE IT DOWN Act as soon as possible. | Its own letter | https://assets.noviams.com/novi-file-uploads/ndaa3/pdfs-and-documents/Legislative_Letters_to_Congress/S_146-TAKE-IT-DOWN-Act-Coalition-Support-Letter-4_9_2025.pdf |
| NEW-00891 | AbolitionNC | AbolitionNC | us-119-S3062 | S. 3062 | GUARD Act | us-119-HR8623 | 2025-11-19 | says support | Support for the GUARD Act | List of supporters | https://www.hawley.senate.gov/wp-content/uploads/2025/12/11.19.25-Outside-Support-for-the-GUARD-Act.pdf |
| NEW-00630 | AbolitionNC | AbolitionNC | us-119-S1748 | S. 1748 | Kids Online Safety Act | us-119-S1748 | 2025-10-15 | says support | appeal to you in sorrow to pass the Kids Online Safety Act (KOSA), S.1748 | Its own letter | https://fairplayforkids.org/wp-content/uploads/2025/10/KOSA-400.pdf |
