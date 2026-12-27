# First money of 68 groups

Table `first-money-by-group` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group and the first outside money that a public record shows for it.

Note: Read result first. Only first and seed name an early giver. For earliest, an earlier gift may exist. An award date is not the day on which money arrived.

- Rows: 68
- CSV: [first-money-by-group.csv](first-money-by-group.csv)
- Key: `organization`
- Shown on the site at: `#/analysis/first-money`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 31 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| organization | string | One of the 68 groups. A project stands with the charity that runs it, as Sage (AI Village). They include research and policy groups, community groups and political committees. |
| organization_id | id | The site’s key for the organization. Blank where the site has no page for it. |
| result | string | What the public record shows. first: a record names the first outside giver. own: the founders’ own money. seed: a statement names a giver of seed or launch money. several: a statement names more than one. earliest: the first record found, with nothing to show that it was the first money. unknown: no usable record, or a first record that does not fix the first money. |
| payer | string | Giver in the first record or statement. Where a first report lists several gifts on its first day, all their givers stand here. A public copy of a tax return can leave the name out. |
| date_shown | string | Date or period of that record, in words. An award date is not the day on which money arrived. |
| date_from | date | First day the date can mean. Blank where only a latest day is known. |
| date_to | date | Last day the date can mean. |
| date_basis | string | Kind of date: an award, a payment, a tax year, a statement and so on. |
| amount_as_printed | string | Amount in that record with its currency. For several gifts on the first day it is their sum or the amount of each, as the words say. Blank where the record gives none. |
| words | string | The words of the statement, exact. Blank where the row rests on a list, a ledger or a return. |
| source_url | url | Address of the record. For a grant on Coefficient Giving’s list, a saved copy of its page or the funder’s page of its funds. |
| other_payers_within_12_months | integer | Other givers with a dated record in the twelve months after the first record. Blank for groups marked unknown. |
| coefficient_record | string | yes if any dated record shows a grant from Coefficient Giving, formerly Open Philanthropy, or a body that makes the grants it recommends, at any time. Good Ventures is not counted here. |
| tallinn_record | string | yes if any dated record shows money from Jaan Tallinn, at any time. |

## Rows

All 68 rows.

| organization | organization_id | result | payer | date_shown | date_from | date_to | date_basis | amount_as_printed | words | source_url | other_payers_within_12_months | coefficient_record | tallinn_record |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Future Forward (PAC and USA) |  | first | LCV Victory Fund | Sept. 14, 2018 | 2018-09-14 | 2018-09-14 | receipt | $300,000 |  | https://docquery.fec.gov/dcdev/posted/1308852.fec | 2 | no | no |
| Timaeus |  | first | Manifund, through four regrantors | year 2023 | 2023-01-01 | 2023-12-31 | payer’s tax year | $144,650 | the first funding for Timaeus | https://manifund.substack.com/p/manifund-2025-regrants | 5 | yes | yes |
| Rethink Priorities | rethink | own | Its founders | 2018 | 2018-01-01 | 2018-12-31 | group’s own statement | $12,500 | They launched RP in 2018 with $12,500 of self-funding and as a six-month experiment. | https://rethinkpriorities.org/rethink-priorities-2022-impact-2023-strategy-and-funding-gaps/ | 5 | yes | yes |
| Apollo Research | apollo | seed | Coefficient Giving (formerly Open Philanthropy) | June 1, 2023 | 2023-06-01 | 2023-06-01 | award | $1,535,480 | Startup Funding | https://web.archive.org/web/20230912095624/https://www.openphilanthropy.org/grants/apollo-research-startup-funding/ | 10 | yes | yes |
| Center for Human-Compatible AI |  | seed | Coefficient Giving (formerly Open Philanthropy) | by Aug. 29, 2016 |  | 2016-08-29 | host university’s announcement | $5.5 million | launched with a grant of $5.5 million from the Open Philanthropy Project | https://news.berkeley.edu/2016/08/29/center-for-human-compatible-artificial-intelligence/ | 0 | yes | yes |
| CSET | cset | seed | Coefficient Giving (formerly Open Philanthropy) | by Feb. 28, 2019 |  | 2019-02-28 | funder’s announcement | $55,000,000 | Five years ago, CSET was founded with generous seed funding from Open Philanthropy. | https://cset.georgetown.edu/wp-content/uploads/CSET_2023_Annual-Report.pdf | 1 | yes | no |
| Horizon Institute for Public Service | horizon | seed | Coefficient Giving (formerly Open Philanthropy) | by March 8, 2023 |  | 2023-03-08 | group’s own statement |  | We are grateful to Open Philanthropy for supporting Horizon’s initial operations | https://horizonpublicservice.org/update-on-the-horizon-institute-for-public-service/ | 3 | yes | no |
| Institute for Progress | ifp | seed | Coefficient Giving (formerly Open Philanthropy) | by March 11, 2025 |  | 2025-03-11 | funder’s announcement |  | We were founding donors of the Institute for Progress (IFP) | https://coefficientgiving.org/research/announcing-our-new-120m-abundance-and-growth-fund/ | 3 | yes | no |
| Transluce | transluce | seed | Halcyon | no date printed |  |  | co-founders’ words on the funder’s site |  | quickly provided seed funding and operational support to get Transluce off the ground. | https://halcyonfutures.org/ | 6 | no | no |
| Center for AI Policy | caip | several | Lightspeed Grants; private donors not named; an organization sponsored by Jaan Tallinn | no date printed |  |  | group’s own statement |  | We received initial funding through Lightspeed Grants and private donors. | https://forum-bots.effectivealtruism.org/posts/NKNoDtPAfHiMA8bJp/introducing-the-center-for-ai-policy-and-we-re-hiring/ | 0 | no | yes |
| Future of Life Institute | fli | several | Jaan Tallinn; Matt Wage | by June 14, 2014 |  | 2014-06-14 | group’s own statement |  | We are grateful for seed funding provided by Jaan Tallinn and Matt Wage. | https://www.greaterwrong.com/posts/DjypfkJoaWeNpvrA9/new-organization-future-of-life-institute-fli | 1 | yes | yes |
| Geodesic Research |  | several | JueYan Zhang; AGI Safety Tactical Opportunities Fund | no date printed |  |  | group’s own statement |  | JueYan Zhang and the AGI Safety Tactical Opportunities Fund provided essential seed funding. | https://www.lesswrong.com/posts/xBbYGer8w45kxkaWr/announcing-geodesic-research | 0 | yes | no |
| 80,000 Hours | k80 | earliest | Jaan Tallinn | Sept. 6, 2012 | 2012-09-06 | 2012-09-06 | payment | $5,000 |  | https://jaan.info/philanthropy/donations.html | 0 | yes | yes |
| Alignment Research Center | arc | earliest | not named in the public copy | March 1, 2021 to Dec. 31, 2021 | 2021-03-01 | 2021-12-31 | group’s tax year |  |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202202169349301320_public.xml | 5 | yes | yes |
| Americans for Responsible Innovation | ari | earliest | not named in the public copy | Sept. 1, 2023 to Dec. 31, 2023 | 2023-09-01 | 2023-12-31 | group’s tax year |  |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202541059349301504_public.xml | 2 | yes | no |
| AnthroPAC | anthropac | earliest | 56 people employed at Anthropic | April 30, 2026 | 2026-04-30 | 2026-04-30 | receipt | $114,201.73 in all |  | https://docquery.fec.gov/dcdev/posted/1976505.fec | 2 | no | no |
| Berkeley Existential Risk Initiative |  | earliest | Long-Term Future Fund (EA Funds) | first quarter of 2017 | 2017-01-01 | 2017-03-31 | recommendation | $14,838 |  | https://funds.effectivealtruism.org/grants | 3 | yes | yes |
| BlueDot Impact |  | earliest | Coefficient Giving (formerly Open Philanthropy) | June 8, 2022 | 2022-06-08 | 2022-06-08 | award | $2,009,000 |  | https://web.archive.org/web/20221231165227/https://www.openphilanthropy.org/grants/bluedot-impact-general-support/ | 0 | yes | yes |
| Blueprint Biosecurity |  | earliest | Coefficient Giving (formerly Open Philanthropy) | Aug. 16, 2023 | 2023-08-16 | 2023-08-16 | award | $50,000 |  | https://web.archive.org/web/20240614183017/https://www.openphilanthropy.org/grants/blueprint-biosecurity-general-support/ | 8 | yes | yes |
| Cambridge Boston Alignment Initiative |  | earliest | Coefficient Giving (formerly Open Philanthropy) | January 2023 | 2023-01-01 | 2023-01-31 | award | $298,528 |  | https://web.archive.org/web/20230528153617/https://www.openphilanthropy.org/grants/cambridge-boston-alignment-initiative-machine-learning-bootcamps/ | 4 | yes | yes |
| Center for AI Safety | cais | earliest | Coefficient Giving (formerly Open Philanthropy) | Nov. 16, 2022 | 2022-11-16 | 2022-11-16 | award | $5,160,000 |  | https://web.archive.org/web/20230322183508/https://www.openphilanthropy.org/grants/center-for-ai-safety-general-support/ | 11 | yes | yes |
| Center for AI Safety Action Fund | caisaf | earliest | Jaan Tallinn | Aug. 22, 2023 | 2023-08-22 | 2023-08-22 | payment | $600,000 |  | https://jaan.info/philanthropy/donations.html | 1 | no | yes |
| Centre for Effective Altruism Inc (Delaware) |  | earliest | Good Ventures Foundation | year to June 30, 2025 | 2024-07-01 | 2025-06-30 | payer’s tax year | $10,500,000 |  | https://projects.propublica.org/nonprofits/full_text/202641359349102829/IRS990PF | 0 | no | yes |
| Constellation | constellation | earliest | FTX Future Fund | July 2022 | 2022-07-01 | 2022-07-31 | award | $3,900,000 |  | https://web.archive.org/web/20221211230625/https://ftxfuturefund.org/our-grants/ | 1 | yes | no |
| Convergent Research |  | earliest | Eric and Wendy Schmidt Fund for Strategic Innovation | year 2022 | 2022-01-01 | 2022-12-31 | payer’s tax year | $17,347,218 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202333199349104368_public.xml | 9 | yes | yes |
| Effective Ventures Foundation USA |  | earliest | not named in the public copy | tax year beginning in 2013 | 2013-01-01 | 2014-12-30 | group’s tax year | $1 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/201511979349200606_public.xml | 0 | yes | yes |
| Encode | encode | earliest | Responsible Technology Youth Power Fund | Aug. 2, 2023 | 2023-08-02 | 2023-08-02 | announcement |  |  | https://omidyar.com/update/young-leaders-in-technology-granted-2-million-to-create-safe-and-inclusive-online-spaces/ | 4 | no | yes |
| Epoch AI | epoch | earliest | Good Ventures Foundation | year to June 30, 2022 | 2021-07-01 | 2022-06-30 | payer’s tax year | $1,960,000 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202341359349105939_public.xml | 1 | yes | yes |
| FAR AI | farai | earliest | Coefficient Giving (formerly Open Philanthropy) | Oct. 20, 2021 | 2021-10-20 | 2021-10-20 | award | $425,800 |  | https://web.archive.org/web/20220713124336/https://www.openphilanthropy.org/grants/language-model-safety-fund-language-model-misalignment/ | 9 | yes | yes |
| Fathom |  | earliest | not named in the public copy | year 2024 | 2024-01-01 | 2024-12-31 | group’s tax year |  |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533189349302983_public.xml | 3 | no | no |
| Forecasting Research Institute |  | earliest | Good Ventures Foundation | year to June 30, 2023 | 2022-07-01 | 2023-06-30 | payer’s tax year | $2,676,400 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202441369349105564_public.xml | 1 | yes | no |
| Forethought |  | earliest | EA Infrastructure Fund (EA Funds) | first quarter of 2019 | 2019-01-01 | 2019-03-31 | recommendation | $64,000 |  | https://funds.effectivealtruism.org/grants | 1 | yes | yes |
| Future Forward USA Action |  | earliest | not named in the public copy | year 2018 | 2018-01-01 | 2018-12-31 | group’s tax year |  |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/201943199349310619_public.xml | 0 | no | no |
| Global Priorities Institute |  | earliest | Good Ventures Foundation | year to June 30, 2018 | 2017-07-01 | 2018-06-30 | payer’s tax year | $2,167,159 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/201901349349104155_public.xml | 1 | yes | no |
| Guardrails Alliance |  | earliest | Chris Hyams; Leah Hunt-Hendrix | June 2, 2026 | 2026-06-02 | 2026-06-02 | receipt | $25,000 each |  | https://docquery.fec.gov/dcdev/posted/1993865.fec | 29 | no | no |
| Halcyon Futures | halcyon | earliest | Good Ventures Foundation | year to June 30, 2024 | 2023-07-01 | 2024-06-30 | payer’s tax year | $527,870 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501349349105365_public.xml | 3 | yes | no |
| Institute for AI Policy and Strategy | iaps | earliest | Good Ventures Foundation | year to June 30, 2024 | 2023-07-01 | 2024-06-30 | payer’s tax year | $1,391,710 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501349349105365_public.xml | 6 | yes | yes |
| Institute for Law and AI | lawai | earliest | not named in the public copy | year 2020 | 2020-01-01 | 2020-12-31 | group’s tax year |  |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202122729349300727_public.xml | 3 | yes | yes |
| Johns Hopkins Center for Health Security |  | earliest | Coefficient Giving (formerly Open Philanthropy) | Oct. 14, 2016 | 2016-10-14 | 2016-10-14 | award | $2,744,000 |  | https://web.archive.org/web/20220728171005/https://www.openphilanthropy.org/grants/johns-hopkins-center-for-health-security-emerging-leaders-in-biosecurity-initiative/ | 0 | yes | no |
| Lightcone Infrastructure |  | earliest | The Casey and Family Foundation | second half of 2021 (round) | 2021-07-01 | 2021-12-31 | recommendation | $500,000 |  | https://survivalandflourishing.fund/2021/h2/recommendations | 6 | yes | yes |
| MATS |  | earliest | Coefficient Giving (formerly Open Philanthropy) | Nov. 19, 2021 | 2021-11-19 | 2021-11-19 | award | $195,000 |  | https://web.archive.org/web/20230322185059/https://www.openphilanthropy.org/grants/berkeley-existential-risk-initiative-seri-mats-program-2/ | 3 | yes | yes |
| Metaculus |  | earliest | Long-Term Future Fund (EA Funds) | April 2019 | 2019-04-01 | 2019-04-30 | recommendation | $70,000 |  | https://funds.effectivealtruism.org/payouts/april-2019-long-term-future-fund-grants-and-recommendations | 2 | yes | yes |
| METR | metr | earliest | Jaan Tallinn | first half of 2023 (round) | 2023-01-01 | 2023-06-30 | recommendation | $3,247,000 |  | https://survivalandflourishing.fund/2023/h1/recommendations | 7 | no | yes |
| OpenAI | openai | earliest | Good Ventures Foundation | year to June 30, 2017 | 2016-07-01 | 2017-06-30 | payer’s tax year | $20,000,000 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/201811359349103706_public.xml | 1 | yes | no |
| OpenMined | openmined | earliest | Coefficient Giving (formerly Open Philanthropy) | April 28, 2022 | 2022-04-28 | 2022-04-28 | award | $28,320 |  | https://web.archive.org/web/20220708125744/https://www.openphilanthropy.org/grants/openmined-research-on-privacy-enhancing-technologies-and-ai-safety/ | 1 | yes | no |
| Redwood Research | redwood | earliest | Jaan Tallinn | Nov. 12, 2021 | 2021-11-12 | 2021-11-12 | payment | $1,330,000 |  | https://jaan.info/philanthropy/donations.html | 7 | yes | yes |
| Rethink Charity |  | earliest | EA Meta Fund (EA Funds) | Aug. 24, 2019 | 2019-08-24 | 2019-08-24 | recommendation | $15,000 |  | https://funds.effectivealtruism.org/payouts/july-2019-ea-meta-fund-grants | 5 | yes | yes |
| Sage (AI Village) |  | earliest | FTX Future Fund | May 2022 | 2022-05-01 | 2022-05-31 | award | $700,000 |  | https://web.archive.org/web/20221211230625/https://ftxfuturefund.org/our-grants/ | 0 | yes | yes |
| Secure AI Project |  | earliest | not named in the public copy | year 2024 | 2024-01-01 | 2024-12-31 | group’s tax year |  |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513189349205566_public.xml | 1 | no | yes |
| SecureBio | securebio | earliest | FTX Future Fund | March 2022 | 2022-03-01 | 2022-03-31 | award | $1,200,000 |  | https://web.archive.org/web/20221211230625/https://ftxfuturefund.org/our-grants/ | 5 | yes | yes |
| Tarbell Center for AI Journalism | tarbell | earliest | Coefficient Giving (formerly Open Philanthropy) | Sept. 26, 2023 | 2023-09-26 | 2023-09-26 | award | $999,000 |  | https://web.archive.org/web/20240225122410/https://www.openphilanthropy.org/grants/training-for-good-operating-costs-and-tarbell-fellowship/ | 10 | yes | yes |
| Transformer |  | earliest | Coefficient Giving (formerly Open Philanthropy) | by Dec. 18, 2026 |  | 2026-12-18 | group’s own statement |  |  | https://www.transformernews.ai/about | 0 | yes | no |
| Vox Future Perfect |  | earliest | Rockefeller Foundation | 2018 or 2019 | 2018-01-01 | 2019-12-31 | group’s own statement |  |  | https://www.vox.com/2020/1/7/21020439/support-future-perfect | 0 | no | no |
| Carnegie Endowment for International Peace | carnegie | unknown | MacArthur Foundation | 1988 | 1988-01-01 | 1988-12-31 | award | $298,600 |  | https://www.macfound.org/grantee/carnegie-endowment-for-international-peace-2457/ |  | yes | no |
| Center for a New American Security | cnas | unknown | MacArthur Foundation | 2011 | 2011-01-01 | 2011-12-31 | award | $340,000 |  | https://www.macfound.org/grantee/center-for-a-new-american-security-41789/ |  | yes | no |
| Centre for Effective Altruism |  | unknown | Jaan Tallinn | Oct. 3, 2014 | 2014-10-03 | 2014-10-03 | payment | £12,500 |  | https://jaan.info/philanthropy/donations.html |  | yes | yes |
| Centre for the Governance of AI | govai | unknown | Future of Life Institute | July 25, 2018 | 2018-07-25 | 2018-07-25 | announcement | $276,000 |  | https://futureoflife.org/ai/2-million-donated-to-keep-artificial-general-intelligence-beneficial-and-robust/ |  | yes | yes |
| CERR / Polaris Ventures / Macroscopic |  | unknown | No record found |  |  |  |  |  |  |  |  | no | no |
| Coefficient Policy Fund |  | unknown | No record found |  |  |  |  |  |  |  |  | no | no |
| Effective Ventures Foundation (UK) |  | unknown | Coefficient Giving (formerly Open Philanthropy) | Dec. 23, 2021 | 2021-12-23 | 2021-12-23 | award | $23,212,677 |  | https://web.archive.org/web/20230220151427/https://www.openphilanthropy.org/grants/effective-ventures-foundation-uk-event-venue/ |  | yes | yes |
| Future of Humanity Institute |  | unknown | Jaan Tallinn | Feb. 18, 2013 | 2013-02-18 | 2013-02-18 | payment | £3,232 |  | https://jaan.info/philanthropy/donations.html |  | yes | yes |
| GiveWell |  | unknown | not named in the public copy | tax year beginning in 2009 | 2009-01-01 | 2010-12-30 | group’s tax year | $367,792 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/201401969349301755_public.xml |  | yes | no |
| Giving What We Can |  | unknown | Founders Pledge | May 2016 | 2016-05-01 | 2016-05-31 | award |  |  | https://www.founderspledge.com/grantees |  | yes | no |
| MIRI |  | unknown | Jaan Tallinn | March 17, 2009 | 2009-03-17 | 2009-03-17 | payment | $5,000 |  | https://jaan.info/philanthropy/donations.html |  | yes | yes |
| Nuclear Threat Initiative |  | unknown | Rockefeller Foundation | 2010 | 2010-01-01 | 2010-12-31 | award | $275,000 |  | https://www.rockefellerfoundation.org/wp-content/uploads/Annual-Report-2010-1.pdf |  | yes | no |
| Open Philanthropy (501(c)(3), EIN 81-0737472) |  | unknown | not named in the public copy | tax year beginning in 2017 | 2017-01-01 | 2018-12-30 | group’s tax year | $25,477 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/201913169349305916_public.xml |  | no | no |
| RAND Corporation | rand | unknown | MacArthur Foundation | 1989 | 1989-01-01 | 1989-12-31 | award | $175,000 |  | https://www.macfound.org/grantee/rand-corporation-6173/ |  | yes | yes |
| Tides Advocacy |  | unknown | Open Philanthropy Action Fund | year 2017 | 2017-01-01 | 2017-12-31 | payer’s tax year | $200,000 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/201823199349309907_public.xml |  | yes | no |
