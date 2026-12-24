# Evaluation study records

Table `evaluation-records` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One map entry of the evaluation study: a funding, lab work or government tie from one organization to another, with its source document.

Note: Amounts and roles can overlap.

- Rows: 413
- CSV: [evaluation-records.csv](evaluation-records.csv)
- Key: `from_id`, `to_id`, `description`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| from_id | organizations | organization_id | 413 | 0 |
| to_id | organizations | organization_id | 413 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| from_id | id | Organization key of the first end of the tie. |
| from | string | Name of the first end of the tie. |
| to_id | id | Organization key of the second end of the tie. |
| to | string | Name of the second end of the tie. |
| record | string | Kind of record: Funding, Government or Lab work. |
| description | string | The record as the study describes it. |
| money_type | string | For funding records, the kind of amount as the study codes it (award, commitment, filed_grant, paid_grant, recommendation, regrant, paid_sponsor and others); a recommendation or commitment is not a payment; blank for other records. |
| year | string | Year of a funding record (YYYY) or the word undated; blank for lab work and government records. |
| source_document | url | Address of the source document. |

## Rows

All 413 rows.

| from_id | from | to_id | to | record | description | money_type | year | source_document |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| coefficient | Coefficient Giving | irregular | Irregular | Funding | 2024 $6,799,999 awards | award | 2024 | https://coefficientgiving.org/funds/global-catastrophic-risks-opportunities/#featured-grants |
| coefficient | Coefficient Giving | irregular | Irregular | Funding | 2024 $2,266,667 approved for future payment | commitment | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501349349105365_public.xml |
| coefficient | Coefficient Giving | irregular | Irregular | Funding | 2024 $4,533,333 filed on the payer's returns | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501349349105365_public.xml |
| coefficient | Coefficient Giving | stanfordnlp | Stanford NLP | Funding | 2023 $250,000 awards | award | 2023 | https://web.archive.org/web/20250620005543/https://www.openphilanthropy.org/grants/stanford-university-language-model-evaluations/ |
| coefficient | Coefficient Giving | stanfordnlp | Stanford NLP | Funding | 2024 $3,817,000 awards | award | 2024 | https://web.archive.org/web/20250618025022/https://www.openphilanthropy.org/grants/stanford-university-llm-cyberoffense-benchmark/ |
| coefficient | Coefficient Giving | stanfordnlp | Stanford NLP | Funding | 2025 $3,196,944 awards | award | 2025 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | stanfordnlp | Stanford NLP | Funding | 2024 $250,000 filed on the payer's returns | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501349349105365_public.xml |
| coefficient | Coefficient Giving | stanfordnlp | Stanford NLP | Funding | 2017 $1,362,600 recommended | recommendation | 2017 | https://web.archive.org/web/20250811142147/https://www.openphilanthropy.org/grants/stanford-university-support-for-percy-liang/ |
| coefficient | Coefficient Giving | stanfordnlp | Stanford NLP | Funding | 2021 $1,500,000 recommended | recommendation | 2021 | https://web.archive.org/web/20250619195016/https://www.openphilanthropy.org/grants/stanford-university-ai-alignment-research-2021/ |
| coefficient | Coefficient Giving | govai | GovAI | Funding | 2020 $450,000 awards | award | 2020 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | govai | GovAI | Funding | 2021 $2,537,600 awards | award | 2021 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | govai | GovAI | Funding | 2022 $69,732 awards | award | 2022 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | govai | GovAI | Funding | 2023 $3,000,000 awards | award | 2023 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | govai | GovAI | Funding | 2024 $3,500,000 awards | award | 2024 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | govai | GovAI | Funding | 2025 $18.1M awards | award | 2025 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | govai | GovAI | Funding | 2026 $19.0M awards | award | 2026 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | govai | GovAI | Funding | 2024 $400,000 filed on the payer's returns | filed_grant | 2024 | https://projects.propublica.org/nonprofits/full_text/202513209349301211/IRS990ScheduleI |
| coefficient | Coefficient Giving | govai | GovAI | Funding | 2025 $3,436,820 filed on the payer's returns | filed_grant | 2025 | https://projects.propublica.org/nonprofits/full_text/202641359349102829/IRS990PF |
| dafs | Donor-advised funds and regrantors | govai | GovAI | Funding | 2025 $2,000,000 filed | filed_grant | 2025 | https://projects.propublica.org/nonprofits/full_text/202621329349306657/IRS990ScheduleI |
| tallinn_sff | Jaan Tallinn and SFF | govai | GovAI | Funding | 2025 $60,000 recommended, plus a $696,000 matching pledge conditional on outside funds | recommendation | 2025 | https://survivalandflourishing.fund/recommendations |
| coefficient | Coefficient Giving | redwood | Redwood Research | Funding | 2021 $9,420,000 awards | award | 2021 | https://web.archive.org/web/20251026011353/https://www.openphilanthropy.org/grants/redwood-research-general-support/ |
| coefficient | Coefficient Giving | redwood | Redwood Research | Funding | 2022 $10.7M awards | award | 2022 | https://web.archive.org/web/20251024143753/https://www.openphilanthropy.org/grants/redwood-research-general-support-2/ |
| coefficient | Coefficient Giving | redwood | Redwood Research | Funding | 2023 $5,300,000 awards | award | 2023 | https://web.archive.org/web/20251026200252/https://www.openphilanthropy.org/grants/redwood-research-general-support-2023/ |
| coefficient | Coefficient Giving | redwood | Redwood Research | Funding | 2025 $37.7M awards | award | 2025 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| dafs | Donor-advised funds and regrantors | redwood | Redwood Research | Funding | 2021 $2,630,000 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2021 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202232349349100823_public.xml |
| dafs | Donor-advised funds and regrantors | redwood | Redwood Research | Funding | 2022 $12.0M filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2022 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202333189349318948_public.xml |
| dafs | Donor-advised funds and regrantors | redwood | Redwood Research | Funding | 2023 $6,398,000 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202431429349301368_public.xml |
| dafs | Donor-advised funds and regrantors | redwood | Redwood Research | Funding | 2025 $1,100,000 filed | filed_grant | 2025 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601289349302480_public.xml |
| coefficient | Coefficient Giving | redwood | Redwood Research | Funding | 2021 $627,201 filed on the payer's returns | filed_grant | 2021 | https://projects.propublica.org/nonprofits/full_text/202213199349311656/IRS990ScheduleI |
| coefficient | Coefficient Giving | redwood | Redwood Research | Funding | 2022 $8,790,000 filed on the payer's returns | filed_grant | 2022 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202341359349105939_public.xml |
| coefficient | Coefficient Giving | redwood | Redwood Research | Funding | 2023 $3,000,000 filed on the payer's returns | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202441369349105564_public.xml |
| tallinn_sff | Jaan Tallinn and SFF | redwood | Redwood Research | Funding | 2021 $1,330,000 paid | paid_grant | 2021 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | redwood | Redwood Research | Funding | 2022 $1,274,000 paid | paid_grant | 2022 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | redwood | Redwood Research | Funding | 2023 $598,000 paid | paid_grant | 2023 | https://jaan.info/philanthropy/donations.csv |
| coefficient | Coefficient Giving | redwood | Redwood Research | Funding | 2026: more than $70M recommended over two years (no exact figure) | recommendation | 2026 | https://coefficientgiving.org/research/were-urgently-scaling-our-work-on-ai-and-biosecurity/ |
| tallinn_sff | Jaan Tallinn and SFF | redwood | Redwood Research | Funding | 2022 $1,274,000 recommended | recommendation | 2022 | https://survivalandflourishing.fund/2022/h1/recommendations |
| tallinn_sff | Jaan Tallinn and SFF | redwood | Redwood Research | Funding | 2023 $1,098,000 recommended | recommendation | 2023 | https://survivalandflourishing.fund/2023/h1/recommendations |
| coefficient | Coefficient Giving | arc | ARC | Funding | 2022 $1,515,000 awards | award | 2022 | https://web.archive.org/web/20251109144648/https://www.openphilanthropy.org/grants/alignment-research-center-general-support/ |
| dafs | Donor-advised funds and regrantors | arc | ARC | Funding | 2022 $2,179,000 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2022 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202301999349100115_public.xml |
| dafs | Donor-advised funds and regrantors | arc | ARC | Funding | 2023 $3,780,348 filed | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413129349304911_public.xml |
| dafs | Donor-advised funds and regrantors | arc | ARC | Funding | 2024 $1,530,287 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202541349349311654_public.xml |
| dafs | Donor-advised funds and regrantors | arc | ARC | Funding | 2025 $1,500,000 filed | filed_grant | 2025 | https://projects.propublica.org/nonprofits/organizations/232888152/202621329349306657/IRS990ScheduleI |
| coefficient | Coefficient Giving | arc | ARC | Funding | 2022 $265,000 filed on the payer's returns | filed_grant | 2022 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202341359349105939_public.xml |
| coefficient | Coefficient Giving | arc | ARC | Funding | 2023 $1,250,000 filed on the payer's returns | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202441369349105564_public.xml |
| tallinn_sff | Jaan Tallinn and SFF | arc | ARC | Funding | 2022 $2,179,000 paid | paid_grant | 2022 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | arc | ARC | Funding | 2024 $197,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | arc | ARC | Funding | 2022 $2,179,000 recommended | recommendation | 2022 | https://survivalandflourishing.fund/sff-2022-h2-recommendations |
| tallinn_sff | Jaan Tallinn and SFF | arc | ARC | Funding | 2023 $3,247,000 recommended | recommendation | 2023 | https://survivalandflourishing.fund/sff-2023-h1-recommendations |
| tallinn_sff | Jaan Tallinn and SFF | arc | ARC | Funding | 2024 $197,000 recommended | recommendation | 2024 | https://survivalandflourishing.fund/sff-2024-recommendations |
| coefficient | Coefficient Giving | palisade | Palisade Research | Funding | 2024 $1,680,000 awards | award | 2024 | https://web.archive.org/web/20251023205118/https://www.openphilanthropy.org/grants/palisade-research-general-support/ |
| coefficient | Coefficient Giving | palisade | Palisade Research | Funding | 2025 $2,123,463 awards | award | 2025 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| dafs | Donor-advised funds and regrantors | palisade | Palisade Research | Funding | 2024 $1,359,528 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523079349303352_public.xml |
| dafs | Donor-advised funds and regrantors | palisade | Palisade Research | Funding | 2025 $3,523,463 filed | filed_grant | 2025 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601289349302480_public.xml |
| tallinn_sff | Jaan Tallinn and SFF | palisade | Palisade Research | Funding | 2023 $195,500 paid | paid_grant | 2023 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | palisade | Palisade Research | Funding | 2024 $806,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | palisade | Palisade Research | Funding | 2023 $401,627 recommended | recommendation | 2023 | https://survivalandflourishing.fund/2023/h2/recommendations |
| tallinn_sff | Jaan Tallinn and SFF | palisade | Palisade Research | Funding | 2026 recommended, amount not held as a number | recommendation | 2026 | https://survivalandflourishing.fund/2026/recommendations |
| coefficient | Coefficient Giving | palisade | Palisade Research | Funding | 2026 recommended, amount not held as a number | recommendation | 2026 | https://survivalandflourishing.fund/2026/recommendations |
| coefficient | Coefficient Giving | rand | RAND Corporation | Funding | 2020 $30,751 awards | award | 2020 | https://web.archive.org/web/20251030073253/https://www.openphilanthropy.org/grants/rand-corporation-research-on-the-state-of-ai-assurance-methods/ |
| coefficient | Coefficient Giving | rand | RAND Corporation | Funding | 2022 $25,000 awards | award | 2022 | https://web.archive.org/web/20241016035214/https://www.openphilanthropy.org/grants/rand-corporation-study-planning/ |
| coefficient | Coefficient Giving | rand | RAND Corporation | Funding | 2023 $32.5M awards | award | 2023 | https://web.archive.org/web/20251007044839/https://www.openphilanthropy.org/grants/rand-corporation-emerging-technology-initiatives/ |
| coefficient | Coefficient Giving | rand | RAND Corporation | Funding | 2024 $23.4M awards | award | 2024 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | rand | RAND Corporation | Funding | 2025 $31.1M awards | award | 2025 | https://coefficientgiving.org/funds/biosecurity-pandemic-preparedness/#featured-grants |
| coefficient | Coefficient Giving | rand | RAND Corporation | Funding | 2023 $23.8M approved for future payment | commitment | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202441369349105564_public.xml |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2013 $167,026 filed | filed_grant | 2013 | https://projects.propublica.org/nonprofits/full_text/201403179349301655/IRS990ScheduleI |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2014 $76,527 filed | filed_grant | 2014 | https://projects.propublica.org/nonprofits/full_text/201503139349301765/IRS990ScheduleI |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2015 $254,000 filed | filed_grant | 2015 | https://projects.propublica.org/nonprofits/full_text/201633199349311803/IRS990ScheduleI |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2016 $259,750 filed | filed_grant | 2016 | https://projects.propublica.org/nonprofits/full_text/201703199349303400/IRS990ScheduleI |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2017 $921,675 filed | filed_grant | 2017 | https://projects.propublica.org/nonprofits/full_text/201803179349301415/IRS990ScheduleI |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2018 $1,402,700 filed | filed_grant | 2018 | https://projects.propublica.org/nonprofits/full_text/201923179349302672/IRS990ScheduleI |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2019 $1,501,000 filed | filed_grant | 2019 | https://projects.propublica.org/nonprofits/full_text/202031959349302293/IRS990ScheduleI |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2020 $2,809,955 filed | filed_grant | 2020 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202121459349300307_public.xml |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2021 $2,309,362 filed | filed_grant | 2021 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202231339349309863_public.xml |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2022 $2,813,371 filed | filed_grant | 2022 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202311359349313966_public.xml |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2023 $1,697,480 filed | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202431429349301368_public.xml |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2024 $4,501,752 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202543149349305759_public.xml |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2025 $23.5M filed | filed_grant | 2025 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601389349301700_public.xml |
| coefficient | Coefficient Giving | rand | RAND Corporation | Funding | 2014 $103,000 filed on the payer's returns | filed_grant | 2014 | https://projects.propublica.org/nonprofits/full_text/201523209349306617/IRS990ScheduleI |
| coefficient | Coefficient Giving | rand | RAND Corporation | Funding | 2023 $26.7M filed on the payer's returns | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202441369349105564_public.xml |
| coefficient | Coefficient Giving | rand | RAND Corporation | Funding | 2024 $12.7M filed on the payer's returns | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501349349105365_public.xml |
| coefficient | Coefficient Giving | rand | RAND Corporation | Funding | 2025 $5,166,667 filed on the payer's returns | filed_grant | 2025 | https://projects.propublica.org/nonprofits/full_text/202641359349102829/IRS990PF |
| schmidt_fund | Eric and Wendy Schmidt Fund for Strategic Innovation | rand | RAND Corporation | Funding | 2018 $210,000 filed | filed_grant | 2018 | https://projects.propublica.org/nonprofits/full_text/201933189349103948/IRS990PF |
| dafs | Donor-advised funds and regrantors | rand | RAND Corporation | Funding | 2026 $18,592 in_kind_estimate | in_kind_estimate | 2026 | https://projects.propublica.org/nonprofits/full_text/202642259349301349/IRS990ScheduleI |
| tallinn_sff | Jaan Tallinn and SFF | rand | RAND Corporation | Funding | 2024 $3,000,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| fmf_aisf | FMF AI Safety Fund | securebio | SecureBio | Funding | 2025 awards, amount not held as a number | award | 2025 | https://www.frontiermodelforum.org/updates/announcement-of-new-ai-safety-fund-grantees/ |
| coefficient | Coefficient Giving | securebio | SecureBio | Funding | 2022 $1,420,937 awards | award | 2022 | https://web.archive.org/web/20240601000000/https://www.openphilanthropy.org/grants/securebio-biosecurity-research/ |
| coefficient | Coefficient Giving | securebio | SecureBio | Funding | 2023 $570,000 awards | award | 2023 | https://coefficientgiving.org/funds/biosecurity-pandemic-preparedness/#featured-grants |
| coefficient | Coefficient Giving | securebio | SecureBio | Funding | 2024 $4,000,000 awards | award | 2024 | https://coefficientgiving.org/funds/biosecurity-pandemic-preparedness/#featured-grants |
| coefficient | Coefficient Giving | securebio | SecureBio | Funding | 2025 $10.4M awards | award | 2025 | https://coefficientgiving.org/funds/biosecurity-pandemic-preparedness/#featured-grants |
| coefficient | Coefficient Giving | securebio | SecureBio | Funding | 2026 $3,590,654 awards | award | 2026 | https://coefficientgiving.org/funds/global-catastrophic-risks-opportunities/#featured-grants |
| dafs | Donor-advised funds and regrantors | securebio | SecureBio | Funding | 2023 $644,922 filed | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202402359349100515_public.xml |
| dafs | Donor-advised funds and regrantors | securebio | SecureBio | Funding | 2024 $596,814 filed | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202543149349305759_public.xml |
| dafs | Donor-advised funds and regrantors | securebio | SecureBio | Funding | 2025 $66,000 filed | filed_grant | 2025 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601389349301700_public.xml |
| coefficient | Coefficient Giving | securebio | SecureBio | Funding | 2023 $1,420,937 filed on the payer's returns | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202441369349105564_public.xml |
| coefficient | Coefficient Giving | securebio | SecureBio | Funding | 2024 $507,000 filed on the payer's returns | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501349349105365_public.xml |
| coefficient | Coefficient Giving | securebio | SecureBio | Funding | 2025 $1,630,000 filed on the payer's returns | filed_grant | 2025 | https://projects.propublica.org/nonprofits/full_text/202641359349102829/IRS990PF |
| tallinn_sff | Jaan Tallinn and SFF | securebio | SecureBio | Funding | 2025 $754,000 recommended | recommendation | 2025 | https://survivalandflourishing.fund/recommendations |
| dafs | Donor-advised funds and regrantors | cip | Collective Intelligence Project | Funding | 2024 $900,000 filed | filed_grant | 2024 | https://projects.propublica.org/nonprofits/full_text/202543149349305759/IRS990ScheduleI |
| tallinn_sff | Jaan Tallinn and SFF | cip | Collective Intelligence Project | Funding | 2024 $1,000,000 paid | paid_grant | 2024 | https://jaan.online/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | cip | Collective Intelligence Project | Funding | 2023 $300,000 recommended | recommendation | 2023 | https://survivalandflourishing.fund/recommendations |
| tallinn_sff | Jaan Tallinn and SFF | cip | Collective Intelligence Project | Funding | 2024 $1,000,000 recommended | recommendation | 2024 | https://survivalandflourishing.fund/recommendations |
| coefficient | Coefficient Giving | faculty | Faculty | Funding | 2024 $92,597 awards | award | 2024 | https://web.archive.org/web/20250115091640/https://www.openphilanthropy.org/grants/faculty-ai-wargame-for-ai-documentary/ |
| fmf_aisf | FMF AI Safety Fund | faculty | Faculty | Funding | 2025 awards, amount not held as a number | award | 2025 | https://www.frontiermodelforum.org/updates/announcement-of-new-ai-safety-fund-grantees/ |
| tallinn_sff | Jaan Tallinn and SFF | faculty | Faculty | Funding | 2020: 50 BTC disbursed (ledger value $436,340) | paid_grant | 2020 | https://jaan.online/philanthropy/donations.csv |
| coefficient | Coefficient Giving | averi | AVERI | Funding | 2025 $5,000,000 awards | award | 2025 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| halcyon | Halcyon Futures | averi | AVERI | Funding | awards, amount not held as a number | award | undated | https://www.averi.org/about |
| audacious | The Audacious Project | canary | Canary | Funding | 2024 approximately $38M committed | commitment | 2024 | https://www.rand.org/news/press/2024/10/09.html |
| audacious | The Audacious Project | metr | METR | Funding | 2024 approximately $17M: METR's stated share of the same approximately $38M Canary commitment, not more money | commitment | 2024 | https://metr.org/blog/2024-10-09-new-support-through-the-audacious-project/ |
| dafs | Donor-advised funds and regrantors | metr | METR | Funding | 2023 $1,846,000 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202402359349100515_public.xml |
| dafs | Donor-advised funds and regrantors | metr | METR | Funding | 2024 $204,000 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523079349303352_public.xml |
| dafs | Donor-advised funds and regrantors | metr | METR | Funding | 2025 $4,000,000 filed | filed_grant | 2025 | https://projects.propublica.org/nonprofits/organizations/232888152/202621329349306657/IRS990ScheduleI |
| tallinn_sff | Jaan Tallinn and SFF | metr | METR | Funding | 2023 $1,846,000 paid | paid_grant | 2023 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | metr | METR | Funding | 2024 $204,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| dafs | Donor-advised funds and regrantors | metr | METR | Funding | 2023 EUR 128,000 paid | paid_grant | 2023 | https://effektiv-spenden.org/en/safeguarding-the-future/ |
| tallinn_sff | Jaan Tallinn and SFF | metr | METR | Funding | 2024 $204,000 recommended | recommendation | 2024 | https://survivalandflourishing.fund/sff-2024-recommendations |
| dafs | Donor-advised funds and regrantors | metr | METR | Funding | 2023 $220,000 recommended | recommendation | 2023 | https://www.givingwhatwecan.org/charities/arc-evals |
| fmf_aisf | FMF AI Safety Fund | farai | FAR.AI | Funding | 2025 awards, amount not held as a number | award | 2025 | https://www.frontiermodelforum.org/updates/announcement-of-new-ai-safety-fund-grantees/ |
| coefficient | Coefficient Giving | farai | FAR.AI | Funding | 2021 $425,800 awards | award | 2021 | https://web.archive.org/web/20250207152322/https://www.openphilanthropy.org/grants/language-model-safety-fund-language-model-misalignment/ |
| coefficient | Coefficient Giving | farai | FAR.AI | Funding | 2022 $1,188,193 awards | award | 2022 | https://web.archive.org/web/20251007081755/https://www.openphilanthropy.org/grants/far-ai-general-support/ |
| coefficient | Coefficient Giving | farai | FAR.AI | Funding | 2023 $1,006,500 awards | award | 2023 | https://web.archive.org/web/20251007081755/https://www.openphilanthropy.org/grants/far-ai-alignment-workshop/ |
| coefficient | Coefficient Giving | farai | FAR.AI | Funding | 2024 $19.0M awards | award | 2024 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | farai | FAR.AI | Funding | 2025 $37.7M awards | award | 2025 | https://web.archive.org/web/20251007081818/https://www.openphilanthropy.org/grants/far-ai-ai-communications-and-outreach/ |
| dafs | Donor-advised funds and regrantors | farai | FAR.AI | Funding | 2022 $1,449,000 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2022 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202301999349100115_public.xml |
| dafs | Donor-advised funds and regrantors | farai | FAR.AI | Funding | 2023 $5,898,904 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202402359349100515_public.xml |
| dafs | Donor-advised funds and regrantors | farai | FAR.AI | Funding | 2024 $7,258,640 filed | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523079349303352_public.xml |
| dafs | Donor-advised funds and regrantors | farai | FAR.AI | Funding | 2025 $15.0M filed | filed_grant | 2025 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601359349300640_public.xml |
| coefficient | Coefficient Giving | farai | FAR.AI | Funding | 2023 $49,500 filed on the payer's returns | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202441369349105564_public.xml |
| coefficient | Coefficient Giving | farai | FAR.AI | Funding | 2024 $645,750 filed on the payer's returns | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501349349105365_public.xml |
| coefficient | Coefficient Giving | farai | FAR.AI | Funding | 2025 $676,180 filed on the payer's returns | filed_grant | 2025 | https://projects.propublica.org/nonprofits/full_text/202641359349102829/IRS990PF |
| manifund | Manifund (Manifold for Charity Inc) | farai | FAR.AI | Funding | 2023 $400,100 filed | filed_grant | 2023 | https://projects.propublica.org/nonprofits/full_text/202432909349300208/IRS990ScheduleI |
| tallinn_sff | Jaan Tallinn and SFF | farai | FAR.AI | Funding | 2022 $524,000 paid | paid_grant | 2022 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | farai | FAR.AI | Funding | 2023 $2,114,600 paid | paid_grant | 2023 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | farai | FAR.AI | Funding | 2024 $523,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | farai | FAR.AI | Funding | 2022 $242,000 paid via a fiscal sponsor, to Players Philanthropy Fund, earmarked for Fund for Alignment Research | paid_sponsor | 2022 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | farai | FAR.AI | Funding | 2022 $524,000 recommended | recommendation | 2022 | https://survivalandflourishing.fund/sff-2022-h2-recommendations |
| tallinn_sff | Jaan Tallinn and SFF | farai | FAR.AI | Funding | 2023 $3,555,000 recommended | recommendation | 2023 | https://survivalandflourishing.fund/sff-2023-h1-recommendations |
| tallinn_sff | Jaan Tallinn and SFF | farai | FAR.AI | Funding | 2024 $383,000 recommended | recommendation | 2024 | https://survivalandflourishing.fund/sff-2024-recommendations |
| tallinn_sff | Jaan Tallinn and SFF | farai | FAR.AI | Funding | 2025 $200,000 recommended, plus a $719,000 matching pledge conditional on outside funds | recommendation | 2025 | https://survivalandflourishing.fund/ |
| tallinn_sff | Jaan Tallinn and SFF | farai | FAR.AI | Funding | 2025 $93,808 returned by the recipient | returned:transfer | 2025 | https://jaan.info/philanthropy/donations.csv |
| coefficient | Coefficient Giving | longview | Longview Philanthropy | Funding | 2022 $560,000 awards | award | 2022 | https://web.archive.org/web/20251110180433/https://www.openphilanthropy.org/grants/longview-philanthropy-nuclear-security-grantmaking/ |
| coefficient | Coefficient Giving | longview | Longview Philanthropy | Funding | 2023 $5,134,891 awards | award | 2023 | https://web.archive.org/web/20251108013810/https://www.openphilanthropy.org/grants/longview-philanthropy-general-support/ |
| coefficient | Coefficient Giving | longview | Longview Philanthropy | Funding | 2024 $16.6M awards | award | 2024 | https://web.archive.org/web/20250710201134/https://www.openphilanthropy.org/grants/longview-philanthropy-general-support-october-2024/ |
| coefficient | Coefficient Giving | longview | Longview Philanthropy | Funding | 2025 awards, amount not held as a number | award | 2025 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| dafs | Donor-advised funds and regrantors | longview | Longview Philanthropy | Funding | 2024 $8,649,494 filed | filed_grant | 2024 | https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_05A.zip#202511349349313096_public.xml |
| dafs | Donor-advised funds and regrantors | longview | Longview Philanthropy | Funding | 2025 $8,737,352 filed | filed_grant | 2025 | https://apps.irs.gov/pub/epostcard/990/xml/2026/2026_TEOS_XML_05A.zip#202601289349302480_public.xml |
| coefficient | Coefficient Giving | longview | Longview Philanthropy | Funding | 2025 $75,000 filed on the payer's returns | filed_grant | 2025 | https://apps.irs.gov/pub/epostcard/990/xml/2026/2026_TEOS_XML_05B.zip#202641359349102829_public.xml |
| tallinn_sff | Jaan Tallinn and SFF | longview | Longview Philanthropy | Funding | 2024 $1,222,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | longview | Longview Philanthropy | Funding | 2023 $400,000 paid via a fiscal sponsor, to Effective Ventures Foundation (UK and US entities), earmarked for Longview Philanthropy | paid_sponsor | 2023 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | longview | Longview Philanthropy | Funding | 2022 $150,000 recommended, receiving charity Effective Ventures Foundation | recommendation | 2022 | https://survivalandflourishing.fund/recommendations |
| tallinn_sff | Jaan Tallinn and SFF | longview | Longview Philanthropy | Funding | 2024 $1,222,000 recommended | recommendation | 2024 | https://survivalandflourishing.fund/recommendations |
| fmf_aisf | FMF AI Safety Fund | openmined | OpenMined | Funding | 2024 awards, amount not held as a number | award | 2024 | https://aisfund.org/update-on-the-aisf-grantmaking-and-upcoming-funding-opportunity/; |
| coefficient | Coefficient Giving | openmined | OpenMined | Funding | 2026 committed, amount not held as a number | commitment | 2026 | https://openmined.org/blog/double-blind-evaluation-frontier-ai-model/ |
| dafs | Donor-advised funds and regrantors | openmined | OpenMined | Funding | 2024 $1,200,000 filed | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202543149349305759_public.xml |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2019 $200,000 awards | award | 2019 | https://web.archive.org/web/20251115140607/https://www.openphilanthropy.org/grants/rethink-priorities-farm-animal-welfare-research/ |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2020 $910,000 awards | award | 2020 | https://web.archive.org/web/20251115235630/https://www.openphilanthropy.org/grants/rethink-priorities-farm-animal-welfare-research-2020/ |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2021 $2,315,500 awards | award | 2021 | https://web.archive.org/web/20251114235021/https://www.openphilanthropy.org/grants/rethink-priorities-farm-animal-welfare-research-2021/ |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2022 $3,356,323 awards | award | 2022 | https://web.archive.org/web/20251117054538/https://www.openphilanthropy.org/grants/rethink-priorities-ai-governance-research-2022/ |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2023 $1,445,884 awards, one grant page's amount field says $154,810 and its text $154,801 (the field is used) | award | 2023 | https://web.archive.org/web/20251114175739/https://www.openphilanthropy.org/grants/rethink-priorities-general-and-research-support-2023/ |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2024 $5,619,085 awards | award | 2024 | https://web.archive.org/web/20251114161826/https://www.openphilanthropy.org/grants/rethink-priorities-fish-welfare-conference/ |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2025 $1,500,000 awards | award | 2025 | https://coefficientgiving.org/funds/farm-animal-welfare/#featured-grants |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2026 awards, amount not held as a number | award | 2026 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2024 $1,391,710 approved for future payment | commitment | 2024 | https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_05A.zip#202501349349105365_public.xml |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2021 $1,030,685 contract | contract | 2021 | https://web.archive.org/web/20251114124201/https://www.openphilanthropy.org/grants/rethink-priorities-global-health-and-wellbeing-cause-research/ |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2022 $690,000 contract | contract | 2022 | https://web.archive.org/web/20251115131627/https://www.openphilanthropy.org/grants/rethink-priorities-global-health-and-wellbeing-research-2022/ |
| dafs | Donor-advised funds and regrantors | rethink | Rethink Priorities | Funding | 2020 $971,200 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2020 | https://apps.irs.gov/pub/epostcard/990/xml/2021/2021_TEOS_XML_01A.zip#2021Redo_allCycles/202103199349327615_public.xml |
| dafs | Donor-advised funds and regrantors | rethink | Rethink Priorities | Funding | 2021 $1,897,169 filed | filed_grant | 2021 | https://apps.irs.gov/pub/epostcard/990/xml/2022/2022_TEOS_XML_01A.zip#2022Redo_cycle01_41/202201479349100500_public.xml |
| dafs | Donor-advised funds and regrantors | rethink | Rethink Priorities | Funding | 2022 $4,722,741 filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2022 | https://apps.irs.gov/pub/epostcard/990/xml/2023/2023_TEOS_XML_04A.zip#2023_TEOS_XML_04A/202330939349300403_public.xml |
| dafs | Donor-advised funds and regrantors | rethink | Rethink Priorities | Funding | 2023 $13.0M filed, incl. a Founders Pledge line equal to Tallinn's payment via it (possibly the same money) | filed_grant | 2023 | https://apps.irs.gov/pub/epostcard/990/xml/2024/2024_TEOS_XML_05A.zip#2024_TEOS_XML_05A/202411359349306381_public.xml |
| dafs | Donor-advised funds and regrantors | rethink | Rethink Priorities | Funding | 2024 $11.0M filed | filed_grant | 2024 | https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_05A.zip#202511339349301311_public.xml |
| dafs | Donor-advised funds and regrantors | rethink | Rethink Priorities | Funding | 2025 $5,524,074 filed | filed_grant | 2025 | https://apps.irs.gov/pub/epostcard/990/xml/2026/2026_TEOS_XML_05A.zip#202601289349302480_public.xml |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2024 $5,129,864 filed on the payer's returns | filed_grant | 2024 | https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_05A.zip#202501349349105365_public.xml |
| coefficient | Coefficient Giving | rethink | Rethink Priorities | Funding | 2025 $1,951,929 filed on the payer's returns | filed_grant | 2025 | https://apps.irs.gov/pub/epostcard/990/xml/2026/2026_TEOS_XML_05B.zip#202641359349102829_public.xml |
| longview | Longview Philanthropy | rethink | Rethink Priorities | Funding | 2024 $219,000 filed | filed_grant | 2024 | https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_11A.zip#202503179349304265_public.xml |
| manifund | Manifund (Manifold for Charity Inc) | rethink | Rethink Priorities | Funding | 2024 $26,760 filed | filed_grant | 2024 | https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_11B.zip#202533209349300258_public.xml |
| tallinn_sff | Jaan Tallinn and SFF | rethink | Rethink Priorities | Funding | 2020 $57,000 paid | paid_grant | 2020 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | rethink | Rethink Priorities | Funding | 2022 $150,000 paid | paid_grant | 2022 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | rethink | Rethink Priorities | Funding | 2023 $696,500 paid | paid_grant | 2023 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | rethink | Rethink Priorities | Funding | 2024 $139,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | rethink | Rethink Priorities | Funding | 2020 $57,000 recommended | recommendation | 2020 | https://survivalandflourishing.fund/recommendations |
| tallinn_sff | Jaan Tallinn and SFF | rethink | Rethink Priorities | Funding | 2022 $150,000 recommended | recommendation | 2022 | https://survivalandflourishing.fund/recommendations |
| tallinn_sff | Jaan Tallinn and SFF | rethink | Rethink Priorities | Funding | 2023 $451,000 recommended | recommendation | 2023 | https://survivalandflourishing.fund/recommendations |
| tallinn_sff | Jaan Tallinn and SFF | rethink | Rethink Priorities | Funding | 2024 $344,000 recommended | recommendation | 2024 | https://survivalandflourishing.fund/recommendations |
| tallinn_sff | Jaan Tallinn and SFF | rethink | Rethink Priorities | Funding | 2025 $791,000 recommended | recommendation | 2025 | https://survivalandflourishing.fund/recommendations |
| manifund | Manifund (Manifold for Charity Inc) | epoch | Epoch AI | Funding | 2025 $200,000 awarded via Manifund, which Epoch's transparency page and Manifund's project page attribute to Leopold Aschenbrenner (Manifund is the conduit) | award | 2025 | https://epoch.ai/about/transparency |
| coefficient | Coefficient Giving | epoch | Epoch AI | Funding | 2022 $1,960,000 awards | award | 2022 | https://web.archive.org/web/20251023174922/https://www.openphilanthropy.org/grants/epoch-general-support/ |
| coefficient | Coefficient Giving | epoch | Epoch AI | Funding | 2023 $7,111,123 awards | award | 2023 | https://web.archive.org/web/20251104150623/https://www.openphilanthropy.org/grants/epoch-general-support-2023/ |
| coefficient | Coefficient Giving | epoch | Epoch AI | Funding | 2025 $12.7M awards | award | 2025 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | epoch | Epoch AI | Funding | 2026 $2,740,000 awards | award | 2026 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | epoch | Epoch AI | Funding | 2022 $1,960,000 approved for future payment, to Rethink Priorities for Epoch (fiscal sponsor) | commitment | 2022 | https://apps.irs.gov/pub/epostcard/990/xml/2023/2023_TEOS_XML_05A.zip#2023_TEOS_XML_05A/202341359349105939_public.xml |
| dafs | Donor-advised funds and regrantors | epoch | Epoch AI | Funding | 2024 $600,000 filed | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202543149349305759_public.xml |
| dafs | Donor-advised funds and regrantors | epoch | Epoch AI | Funding | 2025 $4,532,488 filed | filed_grant | 2025 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601289349302480_public.xml |
| coefficient | Coefficient Giving | epoch | Epoch AI | Funding | 2023 $1,960,000 filed on the payer's returns, to Rethink Priorities for Epoch (fiscal sponsor) | filed_grant | 2023 | https://apps.irs.gov/pub/epostcard/990/xml/2024/2024_TEOS_XML_05A.zip#2024_TEOS_XML_05A/202441369349105564_public.xml |
| coefficient | Coefficient Giving | epoch | Epoch AI | Funding | 2025 $70,000 filed on the payer's returns | filed_grant | 2025 | https://projects.propublica.org/nonprofits/full_text/202641359349102829/IRS990PF |
| rethink | Rethink Priorities | epoch | Epoch AI | Funding | 2024 $3,080,000 filed | filed_grant | 2024 | https://projects.propublica.org/nonprofits/full_text/202502879349301540/IRS990ScheduleI |
| tallinn_sff | Jaan Tallinn and SFF | epoch | Epoch AI | Funding | 2024 $600,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| coefficient | Coefficient Giving | epoch | Epoch AI | Funding | 2026 $68.0M recommended | recommendation | 2026 | https://coefficientgiving.org/research/were-urgently-scaling-our-work-on-ai-and-biosecurity/ |
| tallinn_sff | Jaan Tallinn and SFF | epoch | Epoch AI | Funding | 2024 $600,000 recommended, receiving charity Rethink Priorities | recommendation | 2024 | https://survivalandflourishing.fund/recommendations |
| manifund | Manifund (Manifold for Charity Inc) | epoch | Epoch AI | Funding | 2025 $5,975 regranted | regrant | 2025 | https://manifund.org/projects/investigating-and-informing-the-public-about-the-trajectory-of-ai |
| tallinn_sff | Jaan Tallinn and SFF | manifund | Manifund (Manifold for Charity Inc) | Funding | 2022 $343,000 paid | paid_grant | 2022 | https://jaan.online/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | manifund | Manifund (Manifold for Charity Inc) | Funding | 2023 $1,241,000 paid | paid_grant | 2023 | https://jaan.online/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | manifund | Manifund (Manifold for Charity Inc) | Funding | 2024 $90,000 paid | paid_grant | 2024 | https://jaan.online/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | manifund | Manifund (Manifold for Charity Inc) | Funding | 2024 $90,000 recommended | recommendation | 2024 | https://survivalandflourishing.fund/2024/recommendations |
| fmf_aisf | FMF AI Safety Fund | nemesys | Nemesys Insights | Funding | 2025 awards, amount not held as a number | award | 2025 | https://www.frontiermodelforum.org/updates/announcement-of-new-ai-safety-fund-grantees/ |
| fmf_aisf | FMF AI Safety Fund | apollo | Apollo Research | Funding | 2025 awards, amount not held as a number | award | 2025 | https://www.frontiermodelforum.org/updates/announcement-of-new-ai-safety-fund-grantees/ |
| coefficient | Coefficient Giving | apollo | Apollo Research | Funding | 2023 $1,535,480 awards | award | 2023 | https://web.archive.org/web/20250804183415/https://www.openphilanthropy.org/grants/apollo-research-startup-funding/ |
| coefficient | Coefficient Giving | apollo | Apollo Research | Funding | 2024 $2,178,700 awards | award | 2024 | https://web.archive.org/web/20250127104312/https://www.openphilanthropy.org/grants/apollo-research-general-support/ |
| coefficient | Coefficient Giving | apollo | Apollo Research | Funding | 2026 $696,000 awards | award | 2026 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| dafs | Donor-advised funds and regrantors | apollo | Apollo Research | Funding | 2024 $16,000 filed, to Rethink Priorities for Apollo (fiscal sponsor) | filed_grant | 2024 | https://projects.propublica.org/nonprofits/full_text/202630279349301778/IRS990ScheduleI |
| manifund | Manifund (Manifold for Charity Inc) | apollo | Apollo Research | Funding | 2023 $325,409 filed, to Rethink Priorities for Apollo (fiscal sponsor) | filed_grant | 2023 | https://apps.irs.gov/pub/epostcard/990/xml/2024/2024_TEOS_XML_10A.zip#2024_TEOS_XML_10A/202432909349300208_public.xml |
| manifund | Manifund (Manifold for Charity Inc) | apollo | Apollo Research | Funding | 2024 $19,160 filed, to Rethink Priorities for Apollo (fiscal sponsor) | filed_grant | 2024 | https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_11B.zip#202533209349300258_public.xml |
| tallinn_sff | Jaan Tallinn and SFF | apollo | Apollo Research | Funding | 2023 $153,000 paid | paid_grant | 2023 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | apollo | Apollo Research | Funding | 2024 $241,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | apollo | Apollo Research | Funding | 2023 $729,500 paid via a fiscal sponsor, to Rethink Priorities, earmarked for Apollo Research | paid_sponsor | 2023 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | apollo | Apollo Research | Funding | 2024 $10,000 paid via a fiscal sponsor, to Rethink Priorities, earmarked for Apollo Research | paid_sponsor | 2024 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | apollo | Apollo Research | Funding | 2024 $251,000 recommended, receiving charity Rethink Priorities | recommendation | 2024 | https://survivalandflourishing.fund/recommendations |
| manifund | Manifund (Manifold for Charity Inc) | apollo | Apollo Research | Funding | 2023 $339,409 regranted | regrant | 2023 | https://manifund.org/projects/apollo-research-scale-up-interpretability--behavioral-model-evals-research |
| dafs | Donor-advised funds and regrantors | halcyon | Halcyon Futures | Funding | 2024 $100,000 filed | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349310376_public.xml |
| dafs | Donor-advised funds and regrantors | halcyon | Halcyon Futures | Funding | 2025 $310,000 filed | filed_grant | 2025 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601389349301700_public.xml |
| coefficient | Coefficient Giving | halcyon | Halcyon Futures | Funding | 2024 $902,880 filed on the payer's returns | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501349349105365_public.xml |
| tallinn_sff | Jaan Tallinn and SFF | aistof | AI Safety Tactical Opportunities Fund | Funding | 2024: $786,994 disbursed via SFF to Vanguard Charitable for the AI Safety Tactical Opportunities Fund | paid_grant | 2024 | https://jaan.online/philanthropy/donations.csv |
| dafs | Donor-advised funds and regrantors | transluce | Transluce | Funding | 2024 $120,000 filed | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202543149349305759_public.xml |
| dafs | Donor-advised funds and regrantors | transluce | Transluce | Funding | 2025 $7,011,000 filed | filed_grant | 2025 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601389349301700_public.xml |
| halcyon | Halcyon Futures | transluce | Transluce | Funding | 2024 $65,000 filed | filed_grant | 2024 | https://projects.propublica.org/nonprofits/full_text/202513219349314076/IRS990ScheduleI |
| tallinn_sff | Jaan Tallinn and SFF | transluce | Transluce | Funding | 2024 $20,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| manifund | Manifund (Manifold for Charity Inc) | transluce | Transluce | Funding | 2025 $40,250 regranted | regrant | 2025 | https://manifund.org/projects/transluce-fund-scalable-democratic-oversight-of-ai |
| coefficient | Coefficient Giving | cais | Center for AI Safety | Funding | 2022 $5,160,000 awards | award | 2022 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| coefficient | Coefficient Giving | cais | Center for AI Safety | Funding | 2023 $7,325,288 awards | award | 2023 | https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants |
| dafs | Donor-advised funds and regrantors | cais | Center for AI Safety | Funding | 2023 $2,636,200 filed | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202431429349301368_public.xml |
| dafs | Donor-advised funds and regrantors | cais | Center for AI Safety | Funding | 2024 $2,612,540 filed | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523079349303352_public.xml |
| dafs | Donor-advised funds and regrantors | cais | Center for AI Safety | Funding | 2025 $1,145,500 filed | filed_grant | 2025 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601389349301700_public.xml |
| coefficient | Coefficient Giving | cais | Center for AI Safety | Funding | 2023 $9,185,729 filed on the payer's returns | filed_grant | 2023 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202441369349105564_public.xml |
| coefficient | Coefficient Giving | cais | Center for AI Safety | Funding | 2024 $1,866,559 filed on the payer's returns | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501349349105365_public.xml |
| schmidt_fund | Eric and Wendy Schmidt Fund for Strategic Innovation | cais | Center for AI Safety | Funding | 2024 $298,000 filed | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202543219349108364_public.xml |
| manifund | Manifund (Manifold for Charity Inc) | cais | Center for AI Safety | Funding | 2024 $190,000 filed | filed_grant | 2024 | https://projects.propublica.org/nonprofits/full_text/202533209349300258/IRS990ScheduleI |
| tallinn_sff | Jaan Tallinn and SFF | cais | Center for AI Safety | Funding | 2025 $289,000 recommended | recommendation | 2025 | https://survivalandflourishing.fund/recommendations |
| manifund | Manifund (Manifold for Charity Inc) | cais | Center for AI Safety | Funding | 2024 $276,710 regranted | regrant | 2024 | https://manifund.org/projects/ai-safety--society |
| coefficient | Coefficient Giving | constellation | Constellation | Funding | 2023 $3,000,000 awards | award | 2023 | https://web.archive.org/web/20250620002921/https://www.openphilanthropy.org/grants/constellation-coworking-space/ |
| coefficient | Coefficient Giving | constellation | Constellation | Funding | 2024 $19.9M awards | award | 2024 | https://web.archive.org/web/20251004072811/https://www.openphilanthropy.org/grants/constellation-general-support/ |
| dafs | Donor-advised funds and regrantors | constellation | Constellation | Funding | 2024 $10.0M filed | filed_grant | 2024 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202543149349305759_public.xml |
| tallinn_sff | Jaan Tallinn and SFF | saferai | SaferAI | Funding | 2023 $539,800 paid | paid_grant | 2023 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | saferai | SaferAI | Funding | 2024 $25,000 paid | paid_grant | 2024 | https://jaan.info/philanthropy/donations.csv |
| tallinn_sff | Jaan Tallinn and SFF | saferai | SaferAI | Funding | 2025 $70,000 paid | paid_grant | 2025 | https://jaan.info/philanthropy/donations.csv |
| dafs | Donor-advised funds and regrantors | saferai | SaferAI | Funding | 2023 paid, amount not held as a number | paid_grant | 2023 | https://web.archive.org/web/20231204191108/www.safer-ai.org/team |
| manifund | Manifund (Manifold for Charity Inc) | saferai | SaferAI | Funding | 2025 $100,025 regranted | regrant | 2025 | https://manifund.org/projects/general-support-for-saferai |
| dafs | Donor-advised funds and regrantors | cesia | CeSIA | Funding | 2024 pooled-fund, amount not held as a number | pooled-fund | 2024 | https://effektiv-spenden.org/blog/spendenfonds-zukunft-bewahren-in-h1-2024/ |
| tallinn_sff | Jaan Tallinn and SFF | cesia | CeSIA | Funding | 2024 $48,000 recommended | recommendation | 2024 | https://survivalandflourishing.fund/recommendations |
| manifund | Manifund (Manifold for Charity Inc) | cesia | CeSIA | Funding | 2025 $21,309 regranted | regrant | 2025 | https://manifund.org/projects/scaling-ai-safety-awareness-via-content-creators |
| aistof | AI Safety Tactical Opportunities Fund | equistamp | EquiStamp | Funding | 2025: $400,000 donation to EquiStamp's Manifund project; Manifund said it was structuring the grant as a SAFE with an $8m cap | transfer | 2025 | https://manifund.org/projects/operating-capital-for-ai-safety-evaluation-infrastructure |
| ukaisi | UK AI Security Institute | irregular | Irregular | Government | public contract (2 rows) via DSIT, UK AISI's parent department |  |  | https://www.contractsfinder.service.gov.uk/Notice/67da891e-4aa7-4d98-8714-9d7c823411f3 |
| euaio | EU AI Office | lne | LNE | Government | EU Lot 2, Lot 6 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| ukaisi | UK AI Security Institute | redwood | Redwood Research | Government | named funder or supporter |  |  | https://arxiv.org/html/2604.15384 |
| euaio | EU AI Office | technopolis | Technopolis | Government | EU Lot 5 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| euaio | EU AI Office | wik | WIK-Consult | Government | EU Lot 5 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| euaio | EU AI Office | tno | TNO | Government | EU Lot 5 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| caisi | US CAISI | securebio | SecureBio | Government | public contract via NIST / Department of Commerce |  |  | https://www.usaspending.gov/award/CONT_AWD_1333ND26FNB100001_1341_1333ND25GNB100004_1341 |
| euaio | EU AI Office | securebio | SecureBio | Government | EU Lot 1 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| ukaisi | UK AI Security Institute | cip | Collective Intelligence Project | Government | advises it, agreement via DSIT's Frontier AI Taskforce, UK AISI's predecessor |  |  | https://www.gov.uk/api/content/government/news/industry-and-national-security-heavyweights-to-power-uks-frontier-ai-taskforce |
| ukaisi | UK AI Security Institute | faculty | Faculty | Government | public contract (3 rows) via BEIS, DSIT contact; DSIT's Frontier AI Taskforce, UK AISI's predecessor; DSIT, UK AISI's parent department |  |  | https://www.gov.uk/government/news/frontier-ai-taskforcebrings-in-leading-technical-organisations-to-research-risks |
| euaio | EU AI Office | metr | METR | Government | EU Lot 3 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| euaio | EU AI Office | farai | FAR.AI | Government | EU Lot 1 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| caisi | US CAISI | openmined | OpenMined | Government | agreement; CRADA to enable secure AI evaluations (March 27, 2026) |  |  | https://www.nist.gov/news-events/news/2026/03/announcement-caisi-signs-crada-openmined-enable-secure-ai-evaluations |
| euaio | EU AI Office | epoch | Epoch AI | Government | EU Lot 3 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| euaio | EU AI Office | transluce | Transluce | Government | EU Lot 4 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| ukaisi | UK AI Security Institute | cais | Center for AI Safety | Government | advises it, agreement via DSIT's Frontier AI Taskforce, UK AISI's predecessor |  |  | https://www.gov.uk/api/content/government/news/industry-and-national-security-heavyweights-to-power-uks-frontier-ai-taskforce |
| euaio | EU AI Office | saferai | SaferAI | Government | EU Lot 1 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| euaio | EU AI Office | cesia | CeSIA | Government | EU Lot 4 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| euaio | EU AI Office | equistamp | EquiStamp | Government | EU Lot 3, Lot 4 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| ukaisi | UK AI Security Institute | scale | Scale AI / SEAL | Government | public contract via DSIT, UK AISI's parent department |  |  | https://www.contractsfinder.service.gov.uk/Notice/f389111e-8de0-40d4-ae27-94425c893a75 |
| ukaisi | UK AI Security Institute | grayswan | Gray Swan AI | Government | named funder or supporter |  |  | https://www.grayswan.ai/blog/uk-aisi-x-gray-swan-agent-red-teaming-challenge-results-snapshot |
| ukaisi | UK AI Security Institute | accenture | Accenture | Government | public contract (2 rows) via DSIT, UK AISI's parent department |  |  | https://www.contractsfinder.service.gov.uk/api/rest/2/get_published_notice/json/b44b64b7-2339-497c-935c-439407be764d |
| ukaisi | UK AI Security Institute | deloitte | Deloitte | Government | public contract via DESNZ & DSIT Group Commercial, tender run by AISI |  |  | https://www.find-tender.service.gov.uk/Notice/020142-2024 |
| caisi | US CAISI | deloitte | Deloitte | Government | agreement via NIST / Department of Commerce |  |  | https://www.usaspending.gov/award/CONT_IDV_1333ND25GNB100002_1341 |
| euaio | EU AI Office | wavestone | Wavestone | Government | EU Lot 2 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| euaio | EU AI Office | capgemini | Capgemini Consulting | Government | EU Lot 2 contract |  |  | https://ted.europa.eu/en/notice/864574-2025/xml |
| anthropic | Anthropic | ukaisi | UK AI Security Institute | Lab work | named funder or supporter, pre-deployment testing, external evaluation, red-teaming (7 rows) |  |  | https://alignmentproject.aisi.gov.uk/ |
| anthropic | Anthropic | irregular | Irregular | Lab work | external evaluation, evaluation partnership, client; Claude Opus 4 and Claude Sonnet 4 (3 rows) |  |  | https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals |
| openai | OpenAI | irregular | Irregular | Lab work | external evaluation, commissioned work, client, payment for services; a press report's headline (Forbes España); no amount, paying entity or terms stated for OpenAI (11 rows) |  |  | https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf |
| openai | OpenAI | ukaisi | UK AI Security Institute | Lab work | funding, named funder or supporter, pre-deployment testing, external evaluation (6 rows) |  |  | https://www.aisi.gov.uk/blog/funding-60-projects-to-advance-ai-alignment-research |
| gdm | Google DeepMind | ukaisi | UK AI Security Institute | Lab work | external evaluation, evaluation partnership, model access agreement (2 rows) |  |  | https://deepmind.google/blog/deepening-our-partnership-with-the-uk-ai-security-institute/ |
| google | Google (Alphabet) | irregular | Irregular | Lab work | client |  |  | https://www.irregular.com/about |
| meta | Meta | irregular | Irregular | Lab work | pre-deployment testing, external evaluation, benchmark used by the lab, commissioned work, model access (3 rows) |  |  | https://ai.meta.com/static-resource/muse-spark-1-1-evaluation-report/ |
| nvidia | Nvidia | irregular | Irregular | Lab work | partner, uses the lab's technology |  |  | https://nvidianews.nvidia.com/news/open-agent-safety-platform |
| gdm | Google DeepMind | irregular | Irregular | Lab work | benchmark used by the lab, client (2 rows) |  |  | https://arxiv.org/pdf/2503.11917 |
| amazon | Amazon | ukaisi | UK AI Security Institute | Lab work | named funder or supporter |  |  | https://alignmentproject.aisi.gov.uk/ |
| microsoft | Microsoft | ukaisi | UK AI Security Institute | Lab work | named funder or supporter |  |  | https://alignmentproject.aisi.gov.uk/ |
| anthropic | Anthropic | caisi | US CAISI | Lab work | pre-deployment testing, external evaluation, agreement (4 rows) |  |  | https://assets.anthropic.com/m/1cd9d098ac3e6467/original/Claude-3-Model-Card-October-Addendum.pdf |
| openai | OpenAI | caisi | US CAISI | Lab work | pre-deployment testing, external evaluation, model access, agreement (5 rows) |  |  | https://deploymentsafety.openai.com/gpt-5-5/gpt-5-5.pdf |
| gdm | Google DeepMind | caisi | US CAISI | Lab work | agreement |  |  | https://web.archive.org/web/20260505115251/https://www.nist.gov/news-events/news/2026/05/caisi-signs-agreements-regarding-frontier-ai-national-security-testing |
| microsoft | Microsoft | caisi | US CAISI | Lab work | agreement |  |  | https://web.archive.org/web/20260505115251/https://www.nist.gov/news-events/news/2026/05/caisi-signs-agreements-regarding-frontier-ai-national-security-testing |
| xai | xAI | caisi | US CAISI | Lab work | agreement |  |  | https://web.archive.org/web/20260505115251/https://www.nist.gov/news-events/news/2026/05/caisi-signs-agreements-regarding-frontier-ai-national-security-testing |
| openai | OpenAI | stanfordnlp | Stanford NLP | Lab work | API credits, named funder or supporter, external evaluation (4 rows) |  |  | https://arxiv.org/abs/2409.00138v3 |
| microsoft | Microsoft | stanfordnlp | Stanford NLP | Lab work | API credits, compute, named funder or supporter (3 rows) |  |  | https://arxiv.org/abs/2603.02983v1 |
| google | Google (Alphabet) | stanfordnlp | Stanford NLP | Lab work | compute, named funder or supporter, research collaboration (5 rows) |  |  | https://arxiv.org/abs/2403.03163v3 |
| nvidia | Nvidia | stanfordnlp | Stanford NLP | Lab work | compute; for one Stanford NLP researcher's projects; no legal awardee stated |  |  | https://styfeng.github.io/ |
| meta | Meta | stanfordnlp | Stanford NLP | Lab work | named funder or supporter (3 rows) |  |  | https://arxiv.org/abs/2310.11501v1 |
| amazon | Amazon | stanfordnlp | Stanford NLP | Lab work | named funder or supporter |  |  | https://arxiv.org/abs/2409.04109v1 |
| anthropic | Anthropic | stanfordnlp | Stanford NLP | Lab work | API credits, model access, partner (4 rows) |  |  | https://crfm.stanford.edu/support.html |
| anthropic | Anthropic | govai | GovAI | Lab work | expert engagement |  |  | https://www.anthropic.com/economic-futures/symposium-proposals |
| meta | Meta | lne | LNE | Lab work | partner or client |  |  | https://www.actuia.com/en/news/artificial-intelligence-algorithm-tests-trusted-ai-black-box-effect-interview-with-guillaume-avrin-from-lne/ |
| anthropic | Anthropic | redwood | Redwood Research | Lab work | model access, research collaboration, advises the lab; alignment-faking project: employee-level model access (5 rows) |  |  | https://alignment.anthropic.com/2026/conceptual-reasoning-index/ |
| gdm | Google DeepMind | redwood | Redwood Research | Lab work | advises the lab (2 rows) |  |  | https://www.redwoodresearch.org/ |
| openai | OpenAI | redwood | Redwood Research | Lab work | external evaluation, datasets and staff access (2 rows) |  |  | https://cdn.openai.com/pdf/67869394-cb91-4c12-888c-5cbd85c7814c/OpenAI-Hugging-Face%20Incident-Technical-Report.pdf |
| meta | Meta | wik | WIK-Consult | Lab work | commissioned work (2 rows) |  |  | https://www.wik.org/fileadmin/files/_migrated/news_files/Green_WiFi.pdf |
| google | Google (Alphabet) | wik | WIK-Consult | Lab work | commissioned work |  |  | https://www.wik.org/fileadmin/files/_migrated/news_files/Nr_97_Web.pdf |
| anthropic | Anthropic | arc | ARC | Lab work | external evaluation |  |  | https://www-cdn.anthropic.com/bd2a28d2535bfb0494cc8e2a3bf135d2e7523226/Model-Card-Claude-2.pdf |
| openai | OpenAI | arc | ARC | Lab work | pre-deployment testing, red-teaming, model access |  |  | https://cdn.openai.com/papers/gpt-4.pdf |
| meta | Meta | palisade | Palisade Research | Lab work | research collaboration |  |  | https://arxiv.org/pdf/2502.13295 |
| openai | OpenAI | palisade | Palisade Research | Lab work | datasets and staff access |  |  | https://palisaderesearch.org/blog/palisade-podcast-daniel-kokotajlo |
| google | Google (Alphabet) | rand | RAND Corporation | Lab work | named funder or supporter, commissioned work, client (6 rows) |  |  | https://www.rand.org/content/dam/rand/pubs/corporate_pubs/CP000/CP1-2019/RAND_CP1-2019.pdf |
| anthropic | Anthropic | rand | RAND Corporation | Lab work | expert engagement (2 rows) |  |  | https://www-cdn.anthropic.com/1adf000c8f675958c2ee23805d91aaade1cd4613/responsible-scaling-policy.pdf |
| xai | xAI | rand | RAND Corporation | Lab work | expert engagement |  |  | https://data.x.ai/2025-12-31-xai-frontier-artificial-intelligence-framework.pdf |
| openai | OpenAI | securebio | SecureBio | Lab work | funding, pre-deployment testing, external evaluation, benchmark used by the lab, model access (7 rows) |  |  | https://securebio.org/resources/gpt-6-astra-assessment.pdf |
| anthropic | Anthropic | securebio | SecureBio | Lab work | evaluations built together, external review; February 2026 Risk Report: chemical and biological sections (6 rows) |  |  | https://www-cdn.anthropic.com/6be99a52cb68eb70eb9572b4cafad13df32ed995.pdf |
| xai | xAI | securebio | SecureBio | Lab work | evaluations built together, expert engagement |  |  | https://data.x.ai/2025-08-20-xai-risk-management-framework.pdf |
| meta | Meta | securebio | SecureBio | Lab work | benchmark used by the lab, expert engagement, worked with (3 rows) |  |  | https://ai.meta.com/static-resource/muse-spark-1-1-evaluation-report/ |
| google | Google (Alphabet) | cip | Collective Intelligence Project | Lab work | named funder or supporter, partner (2 rows) |  |  | https://www.cip.org/s/CIP-2025-Annual-Report.pdf |
| anthropic | Anthropic | cip | Collective Intelligence Project | Lab work | evaluations being built together, evaluation partnership, partner, research collaboration, joint pilot (6 rows) |  |  | https://www.cip.org/funding-partnerships |
| openai | OpenAI | cip | Collective Intelligence Project | Lab work | partner, advises the lab (2 rows) |  |  | https://www.cip.org/s/CIP-2023-Annual-Update.pdf |
| microsoft | Microsoft | cip | Collective Intelligence Project | Lab work | partner; Samiksha in India, with Karya and Microsoft Research |  |  | https://www.cip.org/s/CIP-2025-Annual-Report.pdf |
| meta | Meta | cip | Collective Intelligence Project | Lab work | partner |  |  | https://www.cip.org/s/CIP-2025-Annual-Report.pdf |
| openai | OpenAI | faculty | Faculty | Lab work | red-teaming, partner (2 rows) |  |  | https://cdn.openai.com/o1-system-card.pdf |
| anthropic | Anthropic | faculty | Faculty | Lab work | external evaluation, evaluations built together, evaluation partnership (8 rows) |  |  | https://www-cdn.anthropic.com/6be99a52cb68eb70eb9572b4cafad13df32ed995.pdf |
| meta | Meta | faculty | Faculty | Lab work | evaluations built together, expert engagement (2 rows) |  |  | https://ai.meta.com/static-resource/muse-spark-1-1-evaluation-report/ |
| anthropic | Anthropic | averi | AVERI | Lab work | API credits |  |  | https://www.averi.org/about |
| amazon | Amazon | averi | AVERI | Lab work | API credits (2 rows) |  |  | https://www.averi.org/about |
| gdm | Google DeepMind | averi | AVERI | Lab work | API credits, joint pilot (3 rows) |  |  | https://www.averi.org/about |
| microsoft | Microsoft | averi | AVERI | Lab work | API credits (2 rows) |  |  | https://www.averi.org/about |
| openai | OpenAI | averi | AVERI | Lab work | API credits (2 rows) |  |  | https://www.averi.org/about |
| thinking_machines | Thinking Machines Lab | averi | AVERI | Lab work | API credits |  |  | https://www.averi.org/about |
| anthropic | Anthropic | metr | METR | Lab work | tokens, pre-deployment testing, external evaluation, red-teaming, external review, commissioned work, model access, partner, datasets and staff access; Anthropic Insights pilot, formerly Clio (16 rows) |  |  | https://www.anthropic.com/research/alignment-assessment-cybersecurity-incidents |
| openai | OpenAI | metr | METR | Lab work | API credits, tokens, pre-deployment testing, external evaluation, external review, model access, research collaboration, joint pilot, datasets and staff access (20 rows) |  |  | https://metr.org/blog/2026-06-26-gpt-5-6-sol/ |
| amazon | Amazon | metr | METR | Lab work | tokens, external review, model access, joint pilot (2 rows) |  |  | https://arxiv.org/pdf/2507.06260 |
| gdm | Google DeepMind | metr | METR | Lab work | tokens, model access, joint pilot |  |  | https://metr.org/about |
| meta | Meta | metr | METR | Lab work | tokens, model access, joint pilot (2 rows) |  |  | https://metr.org/about |
| xai | xAI | metr | METR | Lab work | tokens, model access (2 rows) |  |  | https://metr.org/risk-assessment/ |
| google | Google (Alphabet) | metr | METR | Lab work | model access, joint pilot |  |  | https://metr.org/blog/2026-05-19-frontier-risk-report/ |
| openai | OpenAI | farai | FAR.AI | Lab work | API credits, external evaluation, red-teaming; 80 hours over 1 week against the OpenAI API (4 rows) |  |  | https://arxiv.org/pdf/2312.14302 |
| gdm | Google DeepMind | farai | FAR.AI | Lab work | research collaboration |  |  | https://arxiv.org/pdf/2306.09479 |
| anthropic | Anthropic | farai | FAR.AI | Lab work | model access |  |  | https://arxiv.org/pdf/2306.09479 |
| google | Google (Alphabet) | openmined | OpenMined | Lab work | funding, partner (2 rows) |  |  | https://openmined.org/blog/double-blind-evaluation-frontier-ai-model/ |
| microsoft | Microsoft | openmined | OpenMined | Lab work | funding, partner (2 rows) |  |  | https://openmined.org/blog/double-blind-evaluation-frontier-ai-model/ |
| meta | Meta | openmined | OpenMined | Lab work | funding, partner (2 rows) |  |  | https://openmined.org/blog/double-blind-evaluation-frontier-ai-model/ |
| anthropic | Anthropic | openmined | OpenMined | Lab work | model access, joint pilot; GPT-2 proxy model; 5-row CAMEL-bio sample (3 rows) |  |  | https://openmined.org/blog/secure-enclaves-for-ai-evaluation |
| gdm | Google DeepMind | openmined | OpenMined | Lab work | client, joint pilot; Gemini 2.5 Flash Lite; private AILuminate benchmark corpus (3 rows) |  |  | https://deepmind.google/blog/piloting-the-worlds-first-double-blind-ai-evaluations/ |
| openai | OpenAI | epoch | Epoch AI | Lab work | funding, evaluations built together, commissioned work; FrontierMath: 300 questions; 50-question holdout (4 rows) |  |  | https://epoch.ai/latest/openai-and-frontiermath |
| gdm | Google DeepMind | epoch | Epoch AI | Lab work | external evaluation, commissioned work, research collaboration (2 rows) |  |  | https://epoch.ai/about/transparency |
| xai | xAI | epoch | Epoch AI | Lab work | external evaluation, commissioned work (2 rows) |  |  | https://epoch.ai/about/transparency |
| anthropic | Anthropic | epoch | Epoch AI | Lab work | pre-deployment testing, joint pilot (2 rows) |  |  | https://www-cdn.anthropic.com/8b8380204f74670be75e81c820ca8dda846ab289.pdf |
| amazon | Amazon | nemesys | Nemesys Insights | Lab work | external evaluation, external review (2 rows) |  |  | https://arxiv.org/pdf/2507.06260 |
| anthropic | Anthropic | apollo | Apollo Research | Lab work | external evaluation, red-teaming, commissioned work (2 rows) |  |  | https://www.apolloresearch.ai/monitoring/pilot-automode-campaign |
| openai | OpenAI | apollo | Apollo Research | Lab work | API credits, pre-deployment testing, external evaluation, red-teaming, evaluation partnership, model access, partner (18 rows) |  |  | https://cdn.openai.com/o1-system-card.pdf |
| gdm | Google DeepMind | apollo | Apollo Research | Lab work | external evaluation, evaluation partnership |  |  | https://deepmind.google/blog/deepening-our-partnership-with-the-uk-ai-security-institute/ |
| meta | Meta | apollo | Apollo Research | Lab work | external evaluation |  |  | https://ai.meta.com/static-resource/muse-spark-safety-and-preparedness-report/ |
| anthropic | Anthropic | transluce | Transluce | Lab work | external evaluation, model access |  |  | https://transluce.org/announcing-mental-health-evaluation |
| openai | OpenAI | transluce | Transluce | Lab work | pre-deployment testing, external evaluation, model access (3 rows) |  |  | https://transluce.org/announcing-mental-health-evaluation |
| gdm | Google DeepMind | transluce | Transluce | Lab work | external evaluation, model access |  |  | https://transluce.org/announcing-mental-health-evaluation |
| openai | OpenAI | cais | Center for AI Safety | Lab work | funding; 333,333 on the 2023 and 2024 Form 990 Schedule I (3 rows) |  |  | https://projects.propublica.org/nonprofits/full_text/202413189349309791/IRS990ScheduleI |
| gdm | Google DeepMind | cais | Center for AI Safety | Lab work | research collaboration |  |  | https://odw.dev/cais/CAIS_impact_report_2023.pdf |
| gdm | Google DeepMind | saferai | SaferAI | Lab work | research collaboration |  |  | https://www.safer-ai.org/about |
| anthropic | Anthropic | scale | Scale AI / SEAL | Lab work | research collaboration |  |  | https://www.anthropic.com/research/shade-arena-sabotage-monitoring |
| xai | xAI | scale | Scale AI / SEAL | Lab work | external evaluation, evaluation partnership |  |  | https://media.x.ai/v1/website/card-4p6-4cd2dc57.pdf |
| meta | Meta | scale | Scale AI / SEAL | Lab work | external evaluation, evaluations built together, benchmark used by the lab, business partnership, investment; 2025 CNBC report: $14.3 billion investment; 49% stake (11 rows) |  |  | https://scale.com/blog/scale-ai-series-f |
| nvidia | Nvidia | scale | Scale AI / SEAL | Lab work | client, investment, uses the lab's technology (3 rows) |  |  | https://scale.com/blog/scale-ai-series-f |
| openai | OpenAI | scale | Scale AI / SEAL | Lab work | red-teaming, evaluations built together, partner, research collaboration, client, payment for services; a press report attributed to unnamed sources (Reuters, 13 June 2025): no amount, period or paying entity stated (5 rows) |  |  | https://deploymentsafety.openai.com/4o-native-image-generation/4o-native-image-generation.pdf |
| google | Google (Alphabet) | scale | Scale AI / SEAL | Lab work | client, business partnership, payment for services; a press report attributed to unnamed sources (Reuters, 13 June 2025): about $150 million in 2024; no contract or paying entity stated (3 rows) |  |  | https://techcrunch.com/2025/06/14/google-reportedly-plans-to-cut-ties-with-scale-ai |
| anthropic | Anthropic | huggingface | Hugging Face Open Alignment | Lab work | API credits, client, uses the lab's technology (3 rows) |  |  | https://www.anthropic.com/news/model-hardware-standard-research-preview |
| google | Google (Alphabet) | huggingface | Hugging Face Open Alignment | Lab work | partner, investment (2 rows) |  |  | https://techcrunch.com/2023/08/24/hugging-face-raises-235m-from-investors-including-salesforce-and-nvidia/ |
| nvidia | Nvidia | huggingface | Hugging Face Open Alignment | Lab work | business partnership, investment, uses the lab's technology, acquisition agreement (4 rows) |  |  | https://d18rn0p25nwr6d.cloudfront.net/CIK-0001045810/2b21c295-d5bb-45ef-904f-f615de82c167.pdf |
| meta | Meta | huggingface | Hugging Face Open Alignment | Lab work | partner, research collaboration (2 rows) |  |  | https://about.fb.com/news/2023/11/meta-partners-with-hugging-face-scaleway-to-support-open-source/ |
| openai | OpenAI | huggingface | Hugging Face Open Alignment | Lab work | client, business partnership (2 rows) |  |  | https://web.archive.org/web/20250805171653/https://openai.com/index/introducing-gpt-oss/ |
| gdm | Google DeepMind | huggingface | Hugging Face Open Alignment | Lab work | research collaboration |  |  | https://huggingface.co/blog/synthid-text |
| amazon | Amazon | huggingface | Hugging Face Open Alignment | Lab work | investment (2 rows) |  |  | https://techcrunch.com/2023/08/24/hugging-face-raises-235m-from-investors-including-salesforce-and-nvidia/ |
| openai | OpenAI | grayswan | Gray Swan AI | Lab work | named funder or supporter, external evaluation, red-teaming, model access (4 rows) |  |  | https://cdn.openai.com/o1-system-card.pdf |
| anthropic | Anthropic | grayswan | Gray Swan AI | Lab work | red-teaming (2 rows) |  |  | https://www-cdn.anthropic.com/0339e6a7c5c7b87f5c07798616dc32c215d14235/Claude%20Fable%205.1%20&%20Claude%20Mythos%205.1%20System%20Card.pdf |
| gdm | Google DeepMind | grayswan | Gray Swan AI | Lab work | named funder or supporter, red-teaming, evaluation partnership (2 rows) |  |  | https://storage.googleapis.com/deepmind-media/gemini/gemini_3-7_flash_fsf_report.pdf |
| meta | Meta | grayswan | Gray Swan AI | Lab work | named funder or supporter, pre-deployment testing, red-teaming (3 rows) |  |  | https://ai.meta.com/static-resource/muse-spark-1-1-evaluation-report/ |
| xai | xAI | grayswan | Gray Swan AI | Lab work | client |  |  | https://www.grayswan.ai/ |
| amazon | Amazon | grayswan | Gray Swan AI | Lab work | named funder or supporter |  |  | https://web.archive.org/web/20260417044405/https://app.grayswan.ai/arena/challenge/safeguards/rules?utm_campaign=35504528-Safeguards%20Challenge&utm_source=twitter&utm_medium=paidsocial&utm_term=Sponsored%20Post&utm_content=Jason%20Haddix |
| google | Google (Alphabet) | lmarena | LMArena | Lab work | API credits, named funder or supporter, pre-deployment testing, research collaboration (7 rows) |  |  | https://arxiv.org/pdf/2403.04132 |
| openai | OpenAI | lmarena | LMArena | Lab work | API credits, research collaboration (2 rows) |  |  | https://web.archive.org/web/20250125083016/https://lmsys.org/about/ |
| xai | xAI | lmarena | LMArena | Lab work | external evaluation |  |  | https://x.ai/news/grok-4-fast |
| nvidia | Nvidia | lmarena | LMArena | Lab work | research collaboration, uses the lab's technology |  |  | https://developer.nvidia.com/blog/how-early-access-to-nvidia-gb200-systems-helped-lmarena-build-a-model-to-evaluate-llms/ |
| meta | Meta | lmarena | LMArena | Lab work | external evaluation |  |  | https://web.archive.org/web/20250408000809/https://twitter.com/lmarena_ai/status/1909397817434816562 |
| anthropic | Anthropic | lmarena | LMArena | Lab work | API credits |  |  | https://web.archive.org/web/20250125083016/https://lmsys.org/about/ |
| anthropic | Anthropic | accenture | Accenture | Lab work | funding commitment, evaluation partnership, partner, business partnership; non-exclusive partnership; Faculty will lead evaluation work (18 rows) |  |  | https://www.anthropic.com/news/accenture-embedded-evaluation |
| openai | OpenAI | accenture | Accenture | Lab work | partner, business partnership (2 rows) |  |  | https://openai.com/index/accenture-partnership/ |
| google | Google (Alphabet) | accenture | Accenture | Lab work | client, business partnership (3 rows) |  |  | https://newsroom.accenture.com/news/2026/accenture-and-google-cloud-deepen-partnership-with-formation-of-new-accenture-gemini-enterprise-business-group |
| amazon | Amazon | accenture | Accenture | Lab work | business partnership (2 rows) |  |  | https://newsroom.accenture.com/news/2023/accenture-and-aws-extend-generative-ai-capabilities-to-accelerate-adoption-and-value |
| gdm | Google DeepMind | accenture | Accenture | Lab work | partner, model access agreement (2 rows) |  |  | https://newsroom.accenture.com/news/2026/accenture-and-google-cloud-expand-partnership-to-scale-agentic-transformation-for-global-enterprises-with-gemini-enterprise |
| microsoft | Microsoft | accenture | Accenture | Lab work | business partnership (2 rows) |  |  | https://news.microsoft.com/source/2024/11/14/accenture-microsoft-and-avanade-help-enterprises-reinvent-business-functions-and-industries-with-generative-ai-and-copilot/ |
| nvidia | Nvidia | accenture | Accenture | Lab work | business partnership, uses the lab's technology (2 rows) |  |  | https://nvidianews.nvidia.com/news/open-agent-safety-platform |
| meta | Meta | accenture | Accenture | Lab work | partner, client, business partnership (6 rows) |  |  | https://about.fb.com/news/2025/09/strengthening-us-national-security-by-making-llama-available-to-key-allies/ |
| google | Google (Alphabet) | mlcommons | MLCommons | Lab work | named funder or supporter, member (3 rows) |  |  | https://mlcommons.org/ailuminate/ |
| meta | Meta | mlcommons | MLCommons | Lab work | named funder or supporter, evaluations being built together, member (5 rows) |  |  | https://mlcommons.org/ailuminate/ |
| nvidia | Nvidia | mlcommons | MLCommons | Lab work | named funder or supporter, member (2 rows) |  |  | https://mlcommons.org/ailuminate/ |
| gdm | Google DeepMind | mlcommons | MLCommons | Lab work | joint pilot |  |  | https://mlcommons.org/2026/08/double-blind-reliability-evaluation/ |
| microsoft | Microsoft | mlcommons | MLCommons | Lab work | member (3 rows) |  |  | https://mlcommons.org/2020/05/mlcommons-launches-2/ |
| openai | OpenAI | mlcommons | MLCommons | Lab work | member |  |  | https://mlcommons.org/our-members/ |
| nvidia | Nvidia | deloitte | Deloitte | Lab work | partner, business partnership, uses the lab's technology (5 rows) |  |  | https://www.deloitte.com/global/en/alliances/nvidia.html |
| anthropic | Anthropic | deloitte | Deloitte | Lab work | red-teaming |  |  | https://www-cdn.anthropic.com/6be99a52cb68eb70eb9572b4cafad13df32ed995.pdf |
| gdm | Google DeepMind | deloitte | Deloitte | Lab work | partner |  |  | https://deepmind.google/blog/partnering-with-industry-leaders-to-accelerate-ai-transformation/ |
| google | Google (Alphabet) | deloitte | Deloitte | Lab work | partner |  |  | https://www.deloitte.com/ |
| meta | Meta | deloitte | Deloitte | Lab work | commissioned work, partner, business partnership, expert engagement (4 rows) |  |  | https://about.fb.com/news/2024/11/open-source-ai-america-global-security/ |
| openai | OpenAI | haizelabs | Haize Labs | Lab work | red-teaming, client (2 rows) |  |  | https://cdn.openai.com/o1-system-card.pdf |
| anthropic | Anthropic | haizelabs | Haize Labs | Lab work | red-teaming, client (3 rows) |  |  | https://venturebeat.com/ai/haize-labs-is-using-algorithms-to-jailbreak-leading-ai-models/ |
| openai | OpenAI | princetonhal | Princeton Holistic Agent Leaderboard | Lab work | API credits, compute credits (5 rows) |  |  | https://hal.cs.princeton.edu/ |
| google | Google (Alphabet) | princetonhal | Princeton Holistic Agent Leaderboard | Lab work | API credits, compute credits (4 rows) |  |  | https://hal.cs.princeton.edu/ |
| anthropic | Anthropic | wavestone | Wavestone | Lab work | partner |  |  | https://www.wavestone.com/wp-content/uploads/2026/06/2026-slideshow-results-fy-2025-26-en.pdf |
| microsoft | Microsoft | wavestone | Wavestone | Lab work | partner |  |  | https://www.wavestone.com/wp-content/uploads/2026/06/2026-slideshow-results-fy-2025-26-en.pdf |
| google | Google (Alphabet) | wavestone | Wavestone | Lab work | partner |  |  | https://www.wavestone.com/wp-content/uploads/2026/06/2026-slideshow-results-fy-2025-26-en.pdf |
| anthropic | Anthropic | meridianlabs | Meridian Labs | Lab work | pre-deployment testing, external evaluation, project handover; Petri version 3.0, an open-source alignment tool (3 rows) |  |  | https://www.anthropic.com/research/donating-open-source-petri |
| anthropic | Anthropic | signaturescience | Signature Science | Lab work | evaluations built together |  |  | https://www-cdn.anthropic.com/6be99a52cb68eb70eb9572b4cafad13df32ed995.pdf |
| openai | OpenAI | signaturescience | Signature Science | Lab work | external evaluation, expert engagement (4 rows) |  |  | https://cdn.openai.com/o1-system-card-20241205.pdf |
