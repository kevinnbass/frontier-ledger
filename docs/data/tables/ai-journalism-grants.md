# Money for AI journalism

Table `ai-journalism-grants` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One grant, payment, pledge or gift for journalism about AI.

Note: Do not add kinds: a payment can be the payment of a listed award. Grants for other journalism, and general grants to outlets that also cover AI, are outside the table. A stated policy is not proof of practice.

- Rows: 31
- CSV: [ai-journalism-grants.csv](ai-journalism-grants.csv)
- Key: `grant_no`
- Shown on the site at: `#/analysis/ai-journalism-money`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 23 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| grant_no | id | Row number in this table. |
| funder | string | Who gave, recommended or passed on the money. |
| recipient | string | Outlet, center or reporter. |
| organization_id | id | The site’s key for the organization. Blank where the site has no page for it. |
| kind | string | Kind of record: awarded, recommended, pledged, paid, regranted or given. One gift can appear as a recommendation and again as a payment, so kinds are never added. |
| amount_usd | usd | Amount in U.S. dollars as recorded. |
| year | year | Year of the record. For a tax return, the year it covers or begins in. For a grant page without a date of the grant, the year the page was published. |
| date_shown | string | Date or period as recorded. |
| purpose | string | What the money is for, from the record. Left out: $2.8 million for the magazine Asterisk, which also covers AI, in three awards from Coefficient Giving. |
| note | string | Remark on the record. It says where a payment may be the payment of a grant in another row. Blank where none is needed. |
| source_url | url | Address of the record. For an award from Coefficient Giving, a saved copy of its page, its downloadable list, or its page of funds, which does not show the award. The amounts of its awards are from its grants index as saved on Dec. 18, 2026. |
| says_funders_have_no_control | string | What the recipient’s own site says. yes: it says that funders have no say over its journalism, or that it is editorially independent. yes, of his later site: Mordechai Rorvig says so of his site Foom, which he announced after these grants. about advertisers: it says so of advertisers and sponsors. none found: no such statement on the pages read. |
| words | string | The recipient’s own words on funders, exact. Blank where none were found. |
| words_url | url | Page with those words, or the page that was read. |
| list_saved_on | date | Day the funder’s grants index was saved, for awards from Coefficient Giving. Blank for other rows. |
| words_read_on | date | Day the recipient’s site was last read for its words on funders. |

## Rows

All 31 rows.

| grant_no | funder | recipient | organization_id | kind | amount_usd | year | date_shown | purpose | note | source_url | says_funders_have_no_control | words | words_url | list_saved_on | words_read_on |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Coefficient Giving (formerly Open Philanthropy) | Tarbell Center for AI Journalism | tarbell | awarded | 16810000 | 2026 | Feb. 11, 2026 | General Support |  | https://coefficientgiving.org/funds/ | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about | 2026-12-18 | 2026-12-23 |
| 2 | Coefficient Giving (formerly Open Philanthropy) | ChinaTalk | chinatalk | awarded | 3000000 | 2026 | July 9, 2026 | Podcast, Newsletter, and Related Content |  | https://coefficientgiving.org/funds/navigating-transformative-ai/ | none found | We’ve received grants in the past from Coefficient Giving | https://www.chinatalk.media/about | 2026-12-18 | 2026-12-23 |
| 3 | Coefficient Giving (formerly Open Philanthropy) | Tarbell Center for AI Journalism | tarbell | awarded | 2888000 | 2025 | March 6, 2025 | Operating Costs | The linked list prints August 2025. The funder’s grants index gives March 6, 2025. | https://coefficientgiving.org/wp-content/uploads/Coefficient-Giving-Grants-Archive.csv | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about | 2026-12-18 | 2026-12-23 |
| 4 | Coefficient Giving (formerly Open Philanthropy) | Tarbell Center for AI Journalism | tarbell | awarded | 1587930 | 2025 | July 15, 2025 | General Support |  | https://coefficientgiving.org/funds/ | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about | 2026-12-18 | 2026-12-23 |
| 5 | Coefficient Giving (formerly Open Philanthropy) | Tarbell Center for AI Journalism | tarbell | awarded | 816000 | 2024 | Nov. 17, 2024 | General Support |  | https://coefficientgiving.org/wp-content/uploads/Coefficient-Giving-Grants-Archive.csv | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about | 2026-12-18 | 2026-12-23 |
| 6 | Coefficient Giving (formerly Open Philanthropy) | Mordechai Rorvig |  | awarded | 110000 | 2022 | Nov. 9, 2022 | Independent AI Journalism |  | https://web.archive.org/web/20230128223338/https://www.openphilanthropy.org/grants/mordechai-rorvig-independent-ai-journalism/ | yes, of his later site | all my writing for Foom will be editorially independent, with no outside interference | https://www.foommagazine.org/announcing-foom/ | 2026-12-18 | 2026-12-23 |
| 7 | Founders Pledge GCR Fund | Tarbell Center for AI Journalism | tarbell | awarded | 100000 | 2025 | 2025 | AI journalism |  | https://www.founderspledge.com/downloads/founders-pledge-gcr-fund-impact-report-2025 | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 8 | ACX Grants | Tarbell Center for AI Journalism | tarbell | awarded | 32000 | 2024 | 2024 | Tarbell Voices |  | https://www.astralcodexten.com/p/acx-grants-results-2024 | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 9 | Survival and Flourishing Fund (Jaan Tallinn) | Tarbell Center for AI Journalism | tarbell | recommended | 807000 | 2026 | 2026 | General support |  | https://survivalandflourishing.fund/2026/recommendations | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 10 | Survival and Flourishing Fund (Jaan Tallinn) | Tarbell Center for AI Journalism | tarbell | recommended | 583000 | 2025 | 2025 | General support |  | https://survivalandflourishing.fund/2025/recommendations | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 11 | Survival and Flourishing Fund (Jaan Tallinn) | Tarbell Center for AI Journalism | tarbell | recommended | 520000 | 2024 | 2024 | General support | Recommended for the Tarbell Fellowship, through Players Philanthropy Fund. | https://survivalandflourishing.fund/2024/recommendations | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 12 | Future of Life Institute | Bureau of Investigative Journalism |  | recommended | 487000 | 2025 | 2025 | Unmasking AI |  | https://futureoflife.org/grant/bureau-of-investigative-journalism/ | yes | TBIJ’s Editor’s decision is final and independent of any influence from our funders. | https://www.thebureauinvestigates.com/about-us/our-funding/ |  | 2026-12-23 |
| 13 | Future of Life Institute | CalMatters |  | recommended | 350000 | 2025 | 2025 | Reporting by CalMatters and The Markup |  | https://futureoflife.org/grant/calmatters-the-markup/ | about advertisers | They also understand that they do not influence our journalism. | https://calmatters.org/about/funding/ |  | 2026-12-23 |
| 14 | Future of Life Institute | Bulletin of the Atomic Scientists |  | recommended | 315975 | 2025 | 2025 | Work on AI |  | https://futureoflife.org/grant/bulletin-of-the-atomic-scientists/ | yes | We will cede no right of review or influence of editorial content, nor of unauthorized distribution of editorial content. | https://thebulletin.org/about-us/editorial-independence/ |  | 2026-12-23 |
| 15 | Future of Life Institute | Tarbell Center for AI Journalism | tarbell | recommended | 150000 | 2025 | 2025 | Tarbell Grants for reporting on harms from AI |  | https://futureoflife.org/grant/tarbell/ | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 16 | Long-Term Future Fund (EA Funds) | Mordechai Rorvig |  | recommended | 50000 | 2025 | first quarter of 2025 | Six months of part-time work on a science news outlet about AI |  | https://funds.effectivealtruism.org/grants | yes, of his later site | all my writing for Foom will be editorially independent, with no outside interference | https://www.foommagazine.org/announcing-foom/ |  | 2026-12-23 |
| 17 | Survival and Flourishing Fund (Jaan Tallinn) | Tarbell Center for AI Journalism | tarbell | pledged | 200000 | 2025 | 2025 | Matching pledge, open until June 30, 2026 | Conditional on other gifts. | https://survivalandflourishing.fund/2025/recommendations | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 18 | Silicon Valley Community Foundation | Tarbell Center for AI Journalism | tarbell | paid | 4477103 | 2025 | 2025 | Not stated | A fund sponsor that does not name the donor. May be the payment of Coefficient Giving’s two awards of 2025, which come to $1,173 less. | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613209349316766_public.xml | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 19 | Good Ventures Foundation | Tarbell Center for AI Journalism | tarbell | paid | 816000 | 2024 | July 2024 to June 2025 | General support, through Players Philanthropy Fund | Probably the payment of the November 2024 award. The return names the sponsor, not Tarbell. | https://projects.propublica.org/nonprofits/full_text/202641359349102829/IRS990PF | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 20 | Players Philanthropy Fund | Tarbell Center for AI Journalism | tarbell | paid | 798162 | 2025 | 2025 | General support | Tarbell’s former host. It does not name the donors, so this can be money listed in other rows. | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633069349300728_public.xml | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 21 | Founders Pledge Inc | Tarbell Center for AI Journalism | tarbell | paid | 663000 | 2025 | 2025 | Charitable activities | May be the $100,000 of the Founders Pledge GCR Fund and $563,000 of Jaan Tallinn’s 2025 recommendation. | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623179349307632_public.xml | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 22 | Jaan Tallinn | Tarbell Center for AI Journalism | tarbell | paid | 510000 | 2024 | Nov. 21, 2024 | Tarbell Fellowship, through Players Philanthropy Fund | May be the payment of the 2024 recommendation. | https://jaan.info/philanthropy/donations.html#2024 | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 23 | Casey & Family Foundation | Tarbell Center for AI Journalism | tarbell | paid | 162500 | 2025 | 2025 | Charitable |  | https://projects.propublica.org/nonprofits/full_text/202631319349100533/IRS990PF | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 24 | Manifold for Charity (Manifund) | Tarbell Center for AI Journalism | tarbell | paid | 32000 | 2024 | 2024 | Tarbell Center | May be the payment of the ACX grant. | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533209349300258_public.xml | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 25 | Jaan Tallinn | Tarbell Center for AI Journalism | tarbell | paid | 10000 | 2024 | July 23, 2024 | Tarbell Fellowship, through Players Philanthropy Fund | May be the payment of the 2024 recommendation. | https://jaan.info/philanthropy/donations.html#2024 | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 26 | Manifund, two regrantors | Asterisk |  | regranted | 70000 | 2025 | 2025 | AI Blogging Fellowship |  | https://manifund.org/about/regranting | yes | We enjoy full editorial independence and disclose our relationship with funders in any stories that may mention them. | https://asteriskmag.com/about |  | 2026-12-23 |
| 27 | Manifund, one regrantor | AI news videos (Manifund project) |  | regranted | 2000 | 2026 | 2026 | Videos on AI news and politics |  | https://manifund.org/about/regranting | none found |  | https://manifund.org/projects/videos-covering-ai-news-and-politics-with-a-focus-on-the-extinction-threat |  | 2026-12-23 |
| 28 | Donors through Manifund | ChinaTalk | chinatalk | given | 37567 | 2023 | 2023 and 2024 | Coverage of China and AI |  | https://manifund.org/projects/support-for-deep-coverage-of-china-and-ai | none found | We’ve received grants in the past from Coefficient Giving | https://www.chinatalk.media/about |  | 2026-12-23 |
| 29 | Donors through Manifund | Tarbell Center for AI Journalism | tarbell | given | 28650 | 2026 | 2026 | General support | Tarbell says that it returned these gifts, on Sept. 24, 2026. | https://manifund.org/projects/tarbell-center-for-ai-journalism | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 30 | Julia Wise and Jeff Kaufman | Tarbell Center for AI Journalism | tarbell | given | 10543 | 2025 | Dec. 25, 2025 | No purpose stated | A quarter of $42,172, given through a donor-advised fund. | https://www.jefftk.com/donations | yes | Our donors have no editorial control over the work of Tarbell, our fellows, or our grantees. | https://www.tarbellcenter.org/about |  | 2026-12-23 |
| 31 | Donors through Manifund | AI news videos (Manifund project) |  | given | 2100 | 2026 | 2026 | Videos on AI news and politics |  | https://manifund.org/projects/videos-covering-ai-news-and-politics-with-a-focus-on-the-extinction-threat | none found |  | https://manifund.org/projects/videos-covering-ai-news-and-politics-with-a-focus-on-the-extinction-threat |  | 2026-12-23 |
