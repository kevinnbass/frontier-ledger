# Tax returns of AI groups

Table `safety-group-returns` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One yearly tax return of one nonprofit or foundation that this site names.

Note: Electronic IRS returns for years ending in 2015 or later, read on Dec. 23, 2026. The return filed last for a period is used. Groups in this table fund each other, so their income must not be added. The IRS lists have gaps, and some returns for 2025 were not on file. Wider institutions are a selection.

- Rows: 436
- CSV: [safety-group-returns.csv](safety-group-returns.csv)
- Key: `return_key`
- Shown on the site at: `#/analysis/safety-group-income`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 264 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| return_key | id | Key of the return: tax number and last day of the year it covers. |
| group | string | Name of the group on this site. A group that files through two legal bodies has a row for each. |
| organization_id | id | Key in the organizations table, where the group has one. |
| kind | string | AI group: its main work is AI safety, AI policy or AI journalism. Funder: it mainly passes on money. Wider institution: this site names it, but most of its work is on other things. |
| ein | id | Tax number (EIN) as the return prints it. |
| name_on_return | string | Legal name of the filer on the return. |
| city | string | City of the filer on the return. |
| state | string | State of the filer on the return. |
| fiscal_year | year | Year in which the return’s period ends. This is the year meant on this site’s pages. |
| year_begin | date | First day the return covers. |
| year_end | date | Last day the return covers. |
| months | integer | Months the return covers, to the nearest whole month. |
| newest | string | Yes for the newest return found for this filer. |
| form | string | IRS form: 990, the short 990-EZ, or 990-PF for private foundations. |
| tax_section | string | Section of the tax law the group is exempt under, as filed. |
| formed_year | year | Year the group was formed, as the return prints it. Form 990 only. |
| income_usd | usd | Total revenue as filed. It can be below zero in a year with investment losses. |
| over_ten_million | string | Yes where income is more than $10 million. |
| income_year_before_usd | usd | Income on this filer’s return for the year before. Blank where none is on file. |
| over_ten_million_year_before | string | Yes where income a year earlier was more than $10 million. Blank where no return for that year is on file. |
| ten_million_in_two_years | string | For AI groups with returns for both 2024 and 2025, on the return for 2025: in which of the two years income was more than $10 million. Blank in all other rows. |
| income_two_years_before_usd | usd | Income two years earlier, where both returns cover 12 months. |
| higher_than_two_years_before | string | Yes where income is higher than two years earlier. Blank unless both returns cover 12 months. |
| contributions_usd | usd | Contributions and grants received, as filed. Part of income. |
| from_related_usd | usd | Gifts and grants from related organizations, from line 1d of the income statement. Where that line is empty, the sum in the return’s list of dealings with related organizations. 0 where neither shows any. Form 990 only; the other forms have no such line. |
| program_revenue_usd | usd | Fees, contracts and dues from the group’s programs, as filed. Part of income. Form 990 only. |
| income_note | string | from_related_usd in words, where it is above zero. |
| spending_usd | usd | Total expenses as filed, with grants paid. |
| net_assets_usd | usd | Net assets at the end of the year, as filed: what the group owns less what it owes. |
| tied_by_donors_usd | usd | Net assets that donors tied to a use or a time, at the end of the year, as filed. Part of net assets. Form 990 only. |
| promised_unpaid_usd | usd | Gifts and grants promised to the group and not yet paid at the end of the year, as filed. They can also be among the tied assets. Form 990 only. |
| net_assets_note | string | tied_by_donors_usd and promised_unpaid_usd in words, where they are above zero. |
| years_of_spending | number | Net assets divided by the year’s spending, one decimal. Shorter periods are scaled to 12 months. Blank where either is zero or less. |
| spending_held | string | Band of years_of_spending, for the newest return of an AI group where it covers 12 months. Blank in all other rows. |
| years_without_tied_money | number | Net assets less tied_by_donors_usd, divided by the year’s spending, one decimal. Only where spending_held is filled, and blank for the short form, which does not show tied assets. |
| under_two_years_without_tied_money | string | Yes where net assets, less any the return shows as tied by donors, are below two years of spending. Only where spending_held is filled. |
| place_by_net_assets | integer | Place by net assets among the newest returns of AI groups. |
| employees | integer | Employees in the calendar year, as filed. A group that pays people through an outside payroll company can report zero. Form 990 only. |
| grants_paid_usd | usd | Grants and similar amounts paid, as filed. |
| paid_to_related_usd | usd | Gifts and grants to related organizations, from the return’s list of dealings with them. Form 990 only. |
| related_recipients | list | Those related organizations as filed, each with its sum, separated by semicolons. |
| grants_from_listed_usd | usd | Grants to this group, in cash or in kind, that other filers in this table report on their own returns for years ending in the same calendar year. The periods differ, so this is not a share of income and can be more than it. |
| listed_payers | list | The filers that reported those grants, separated by semicolons. |
| number_proven_by | string | How the tax number was tied to the group. |
| amended | string | Yes where the return used is marked as amended. |
| versions | integer | Returns found for this period. The one filed last is used. |
| filed_on | date | Day the return was sent, as it prints it. |
| return_id | id | IRS number of the electronic return. |
| return_url | url | Address of the return’s data file. |
| link_opens | string | Whether the address opens the return itself or the IRS ZIP file that holds it. |

## Rows

First 20 of 436 rows. The whole table is the CSV.

| return_key | group | organization_id | kind | ein | name_on_return | city | state | fiscal_year | year_begin | year_end | months | newest | form | tax_section | formed_year | income_usd | over_ten_million | income_year_before_usd | over_ten_million_year_before | ten_million_in_two_years | income_two_years_before_usd | higher_than_two_years_before | contributions_usd | from_related_usd | program_revenue_usd | income_note | spending_usd | net_assets_usd | tied_by_donors_usd | promised_unpaid_usd | net_assets_note | years_of_spending | spending_held | years_without_tied_money | under_two_years_without_tied_money | place_by_net_assets | employees | grants_paid_usd | paid_to_related_usd | related_recipients | grants_from_listed_usd | listed_payers | number_proven_by | amended | versions | filed_on | return_id | return_url | link_opens |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 994320292-2024-12-31 | AI Futures Project |  | AI group | 994320292 | AI FUTURES PROJECT INC | OAKLAND | CA | 2024 | 2024-08-02 | 2024-12-31 | 5 | No | 990 | 501(c)(3) | 2024 | 760281 | No |  |  |  |  |  | 757571 | 0 | 2400 |  | 226188 | 534093 | 0 | 0 |  | 1.0 |  |  |  |  | 0 | 0 | 0 |  | 315000 | Founders Pledge | The return gives the group’s own web address | Yes | 2 | 2026-11-16 | 202623209349316992 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623209349316992_public.xml | the return |
| 994320292-2025-12-31 | AI Futures Project |  | AI group | 994320292 | AI FUTURES PROJECT INC | OAKLAND | CA | 2025 | 2025-01-01 | 2025-12-31 | 12 | Yes | 990 | 501(c)(3) | 2024 | 6071163 | No | 760281 | No | Neither year |  |  | 5708638 | 0 | 44890 |  | 1393306 | 5211950 | 0 | 34857 | $34,857 promised, not yet paid | 3.7 | Two to four years | 3.7 | No | 17 | 0 | 300 | 0 |  | 1484022 | Founders Pledge; Manifund (Manifold for Charity) | The return gives the group’s own web address | No | 1 | 2026-11-16 | 202603209349321670 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603209349321670_public.xml | the return |
| 333562042-2025-12-31 | AI Now Institute |  | AI group | 333562042 | AI NOW INSTITUTE INC | NEW YORK | NY | 2025 | 2025-02-13 | 2025-12-31 | 11 | Yes | 990 | 501(c)(3) | 2025 | 4303837 | No |  |  |  |  |  | 4296025 | 0 | 0 |  | 51908 | 4251929 | 882530 | 0 | $882,530 tied by donors | 75.1 |  |  |  | 23 | 0 | 0 | 0 |  | 0 |  | The return gives the group’s own web address | No | 1 | 2026-11-14 | 202633189349303933 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633189349303933_public.xml | the return |
| 873870371-2021-12-31 | AI Objectives Institute |  | AI group | 873870371 | AI OBJECTIVES INSTITUTE | LOS ANGELES | CA | 2021 | 2021-09-12 | 2021-12-31 | 4 | No | 990 | 501(c)(3) | 2021 | 436501 | No |  |  |  |  |  | 436500 | 0 | 0 |  | 85689 | 350812 | 0 | 0 |  | 1.4 |  |  |  |  | 2 | 0 | 0 |  | 436500 | Foresight Institute | The return gives the group’s own web address | No | 1 | 2022-11-03 | 202243079349302714 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202243079349302714_public.xml | the return |
| 873870371-2023-12-31 | AI Objectives Institute |  | AI group | 873870371 | AI OBJECTIVES INSTITUTE | COVINA | CA | 2023 | 2023-01-01 | 2023-12-31 | 12 | No | 990 | 501(c)(3) | 2021 | 1631766 | No |  |  |  |  |  | 1631329 | 0 | 0 |  | 907781 | 776452 | 0 | 509808 | $509,808 promised, not yet paid | 0.9 |  |  |  |  | 0 | 0 | 0 |  | 629750 | Foresight Institute | The return gives the group’s own web address | No | 1 | 2024-11-14 | 202433209349301408 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202433209349301408_public.xml | the return |
| 873870371-2024-12-31 | AI Objectives Institute |  | AI group | 873870371 | Ai Objectives Institute | Covina | CA | 2024 | 2024-01-01 | 2024-12-31 | 12 | Yes | 990 | 501(c)(3) | 2021 | 1829928 | No | 1631766 | No |  |  |  | 1825675 | 0 | 4179 |  | 1106174 | 1500206 | 0 | 330500 | $330,500 promised, not yet paid | 1.4 | One to two years | 1.4 | Yes | 34 | 7 | 0 | 0 |  | 556843 | Founders Pledge; Longview Philanthropy USA | The return gives the group’s own web address | No | 1 | 2025-11-10 | 202523149349306102 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523149349306102_public.xml | the return |
| 384354994-2025-12-31 | AI Verification and Evaluation Research Institute (AVERI) | averi | AI group | 384354994 | AI VERIFICATION AND EVALUATION RESEARCH INSTITUTE | WASHINGTON | DC | 2025 | 2025-05-01 | 2025-12-31 | 8 | Yes | 990 | 501(c)(3) | 2025 | 7685000 | No |  |  |  |  |  | 7685000 | 0 | 0 |  | 958077 | 6726923 | 2600000 | 2600000 | $2,600,000 tied by donors; $2,600,000 promised, not yet paid | 4.7 |  |  |  | 12 | 6 | 0 | 0 |  | 500000 | Founders Pledge | The return gives the group’s own web address | No | 1 | 2026-10-19 | 202632929349300438 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202632929349300438_public.xml | the return |
| 863605182-2021-12-31 | Alignment Research Center | arc | AI group | 863605182 | ALIGNMENT RESEARCH CENTER | WALNUT | CA | 2021 | 2021-03-01 | 2021-12-31 | 10 | No | 990 | 501(c)(3) | 2021 | 475650 | No |  |  |  |  |  | 475650 | 0 | 0 |  | 153352 | 322298 | 0 | 0 |  | 1.8 |  |  |  |  | 2 | 0 | 0 |  | 0 |  | The return gives the group’s own web address | No | 1 | 2022-08-04 | 202202169349301320 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202202169349301320_public.xml | the return |
| 863605182-2022-12-31 | Alignment Research Center | arc | AI group | 863605182 | Alignment Research Center | Covina | CA | 2022 | 2022-01-01 | 2022-12-31 | 12 | No | 990 | 501(c)(3) | 2021 | 4466022 | No | 475650 | No |  |  |  | 4466000 | 0 | 0 |  | 1425170 | 3363150 | 17457 | 0 | $17,457 tied by donors | 2.4 |  |  |  |  | 8 | 262000 | 0 |  | 2444000 | Founders Pledge; Good Ventures Foundation | The return gives the group’s own web address | No | 1 | 2023-11-15 | 202313199349329641 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202313199349329641_public.xml | the return |
| 863605182-2023-12-31 | Alignment Research Center | arc | AI group | 863605182 | ALIGNMENT RESEARCH CENTER | COVINA | CA | 2023 | 2023-01-01 | 2023-12-31 | 12 | No | 990 | 501(c)(3) | 2021 | 10043597 | Yes | 4466022 | No |  |  |  | 10043543 | 0 | 0 |  | 6272135 | 7134612 | 1146000 | 0 | $1,146,000 tied by donors | 1.1 |  |  |  |  | 28 | 0 | 0 |  | 4650543 | Effective Ventures Foundation USA; Founders Pledge; Good Ventures Foundation | The return gives the group’s own web address | No | 1 | 2024-11-15 | 202403209349312630 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202403209349312630_public.xml | the return |
| 863605182-2024-12-31 | Alignment Research Center | arc | AI group | 863605182 | ALIGNMENT RESEARCH CENTER | COVINA | CA | 2024 | 2024-01-01 | 2024-12-31 | 12 | No | 990 | 501(c)(3) | 2021 | 5219369 | No | 10043597 | Yes |  | 4466022 | Yes | 5219333 | 0 | 0 |  | 9054183 | 3299798 | 0 | 0 |  | 0.4 |  |  |  |  | 38 | 4553935 | 4553935 | MODEL EVALUATION AND THREAT RESEARCH INC $4,553,935 | 247000 | Effective Ventures Foundation USA; Founders Pledge | The return gives the group’s own web address | No | 1 | 2025-11-17 | 202513219349323246 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349323246_public.xml | the return |
| 863605182-2025-12-31 | Alignment Research Center | arc | AI group | 863605182 | Alignment Research Center | Covina | CA | 2025 | 2025-01-01 | 2025-12-31 | 12 | Yes | 990 | 501(c)(3) | 2021 | 21001 | No | 5219369 | No | Neither year | 10043597 | No | 18027 | 0 | 0 |  | 1842077 | 1478722 | 0 | 0 |  | 0.8 | Less than one year | 0.8 | Yes | 35 | 13 | 0 | 0 |  | 0 |  | The return gives the group’s own web address | No | 1 | 2026-11-16 | 202603209349323115 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603209349323115_public.xml | the return |
| 394342529-2025-12-31 | Alliance for Secure AI Action |  | AI group | 394342529 | THE ALLIANCE FOR SECURE AI ACTION | WASHINGTON | DC | 2025 | 2025-09-23 | 2025-12-31 | 3 | Yes | 990 | 501(c)(4) | 2025 | 300005 | No |  |  |  |  |  | 300000 | 0 | 0 |  | 46398 | 253607 | 0 | 0 |  | 1.4 |  |  |  | 43 | 0 | 0 | 0 |  | 0 |  | The return gives the group’s own web address | No | 1 | 2026-07-09 | 202601909349300730 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601909349300730_public.xml | the return |
| 933248564-2023-12-31 | Americans for Responsible Innovation | ari | AI group | 933248564 | AMERICANS FOR RESPONSIBLE INNOVATION LTD | WASHINGTON | DC | 2023 | 2023-09-01 | 2023-12-31 | 4 | No | 990 | 501(c)(4) | 2023 | 501673 | No |  |  |  |  |  | 500100 | 0 | 0 |  | 23064 | 478609 | 0 | 0 |  | 6.9 |  |  |  |  | 0 | 0 | 0 |  | 0 |  | The return gives the group’s own web address | No | 1 | 2025-04-10 | 202541059349301504 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202541059349301504_public.xml | the return |
| 933248564-2024-12-31 | Americans for Responsible Innovation | ari | AI group | 933248564 | AMERICANS FOR RESPONSIBLE INNOVATION LTD | WASHINGTON | DC | 2024 | 2024-01-01 | 2024-12-31 | 12 | No | 990 | 501(c)(4) | 2023 | 5244469 | No | 501673 | No |  |  |  | 5235582 | 0 | 0 |  | 2592128 | 3130427 | 3100000 | 3100000 | $3,100,000 tied by donors; $3,100,000 promised, not yet paid | 1.2 |  |  |  |  | 8 | 3198 | 0 |  | 2948728 | Open Philanthropy Action Fund | The return gives the group’s own web address | No | 1 | 2025-11-16 | 202503209349302380 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503209349302380_public.xml | the return |
| 933248564-2025-12-31 | Americans for Responsible Innovation | ari | AI group | 933248564 | AMERICANS FOR RESPONSIBLE INNOVATION LTD | WASHINGTON | DC | 2025 | 2025-01-01 | 2025-12-31 | 12 | Yes | 990 | 501(c)(4) | 2023 | 10244468 | Yes | 5244469 | No | Only the later year |  |  | 10111501 | 0 | 0 |  | 8874804 | 4499824 | 306859 | 8423 | $306,859 tied by donors; $8,423 promised, not yet paid | 0.5 | Less than one year | 0.5 | Yes | 20 | 38 | 70600 | 0 |  | 9780872 | Open Philanthropy Action Fund | The return gives the group’s own web address | No | 1 | 2026-11-13 | 202633179349310548 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633179349310548_public.xml | the return |
| 922954169-2024-12-31 | Asterisk (Obelus Inc) |  | Wider institution | 922954169 | OBELUS INC | Berkeley | CA | 2024 | 2024-01-01 | 2024-12-31 | 12 | No | 990 | 501(c)(3) | 2024 | 1267723 | No |  |  |  |  |  | 1241829 | 0 | 0 |  | 542823 | 724900 | 0 | 0 |  | 1.3 |  |  |  |  | 2 | 3785 | 0 |  | 0 |  | The group’s own page prints this number | No | 1 | 2025-05-14 | 202541369349301134 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202541369349301134_public.xml | the return |
| 922954169-2025-12-31 | Asterisk (Obelus Inc) |  | Wider institution | 922954169 | OBELUS INC | Berkeley | CA | 2025 | 2025-01-01 | 2025-12-31 | 12 | Yes | 990 | 501(c)(3) | 2024 | 334729 | No | 1267723 | No |  |  |  | 305659 | 0 | 28819 |  | 742142 | 315457 | 0 | 0 |  | 0.4 |  |  |  |  | 1 | 0 | 0 |  | 0 |  | The group’s own page prints this number | No | 1 | 2026-05-07 | 202611279349302441 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202611279349302441_public.xml | the return |
| 814820272-2018-12-31 | Berkeley Existential Risk Initiative |  | AI group | 814820272 | Berkeley Existential Risk Initiative | Berkeley | CA | 2018 | 2018-01-01 | 2018-12-31 | 12 | No | 990 | 501(c)(3) | 2017 | 1668068 | No |  |  |  |  |  | 698695 | 0 | 0 |  | 3839522 | 5438664 | 4529729 | 0 | $4,529,729 tied by donors | 1.4 |  |  |  |  | 10 | 3087989 | 0 |  | 160000 | Casey & Family Foundation | The return gives the group’s own web address | No | 1 | 2019-11-06 | 201943109349303219 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/201943109349303219_public.xml | the return |
| 814820272-2019-12-31 | Berkeley Existential Risk Initiative |  | AI group | 814820272 | Berkeley Existential Risk Initiative | Walnut | CA | 2019 | 2019-01-01 | 2019-12-31 | 12 | No | 990 | 501(c)(3) | 2017 | 860570 | No | 1668068 | No |  |  |  | 860147 | 0 | 0 |  | 3505219 | 2857038 | 2249084 | 25123 | $2,249,084 tied by donors; $25,123 promised, not yet paid | 0.8 |  |  |  |  | 10 | 2538580 | 0 |  | 0 |  | The return gives the group’s own web address | No | 1 | 2020-08-11 | 202002249349301790 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202002249349301790_public.xml | the return |
