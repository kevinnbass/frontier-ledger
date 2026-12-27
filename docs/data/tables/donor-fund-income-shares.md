# Fund grants beside the groups’ income

Table `donor-fund-income-shares` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI group in one calendar year, with its income and the grants from funds with the same year.

Note: Calendar years 2020 to 2024. A zero means that no fund with the same year lists the group. National Philanthropic Trust, Vanguard Charitable and Fidelity Charitable close their year in June and are not in these shares. Never add shares across years.

- Rows: 95
- CSV: [donor-fund-income-shares.csv](donor-fund-income-shares.csv)
- Key: `return_key`
- Shown on the site at: `#/analysis/anonymous-giving-to-ai-groups`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| return_key | safety-group-returns | return_key | 95 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| return_key | id | Key of the group’s return in safety-group-returns. |
| group | string | Name of the AI group on this site. |
| organization_id | id | Key in the organizations table, where the group has one. |
| year | year | Calendar year that the group’s return covers. |
| year_end | date | Last day of that year. |
| income_usd | usd | Total income of the group for the year, as filed. |
| fund_grants_usd | usd | Grants to the group on returns of donor-advised funds that cover the same twelve months. Funds whose year ends in another month are not counted here. |
| has_fund_grant | string | Yes where fund_grants_usd is above zero. |
| share_percent | number | fund_grants_usd as a percentage of income_usd. It can pass 100 where the two sides booked the money in different years. Blank where income is not above zero. |
| funds | list | Those funds, separated by semicolons. |
| return_url | url | Address of the group’s return. |
| link_opens | string | Whether the address opens the return itself or the IRS ZIP file that holds it. |

## Rows

All 95 rows.

| return_key | group | organization_id | year | year_end | income_usd | fund_grants_usd | has_fund_grant | share_percent | funds | return_url | link_opens |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 814820272-2020-12-31 | Berkeley Existential Risk Initiative |  | 2020 | 2020-12-31 | 1951993 | 750200 | Yes | 38.4 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202112999349301231_public.xml | the return |
| 471052538-2020-12-31 | Future of Life Institute | fli | 2020 | 2020-12-31 | 482479 | 309000 | Yes | 64.0 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202123199349312107_public.xml | the return |
| 851024198-2020-12-31 | Institute for Law & AI | lawai | 2020 | 2020-12-31 | 156499 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202122729349300727_public.xml | the return |
| 850546914-2020-12-31 | MLCommons | mlcommons | 2020 | 2020-12-31 | 1367500 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202233019349300643_public.xml | the return |
| 582565917-2020-12-31 | Machine Intelligence Research Institute |  | 2020 | 2020-12-31 | 7839756 | 7853750 | Yes | 100.2 | Morgan Stanley Global Impact Funding Trust; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202123199349317612_public.xml | the return |
| 814820272-2021-12-31 | Berkeley Existential Risk Initiative |  | 2021 | 2021-12-31 | 2796484 | 703000 | Yes | 25.1 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202232309349301518_public.xml | the return |
| 471052538-2021-12-31 | Future of Life Institute | fli | 2021 | 2021-12-31 | 549531672 | 17200 | Yes | 0.0 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202400669349300240_public.xml | the return |
| 851024198-2021-12-31 | Institute for Law & AI | lawai | 2021 | 2021-12-31 | 750428 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202223189349308467_public.xml | the return |
| 850546914-2021-12-31 | MLCommons | mlcommons | 2021 | 2021-12-31 | 2324375 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202203019349301605_public.xml | the return |
| 582565917-2021-12-31 | Machine Intelligence Research Institute |  | 2021 | 2021-12-31 | 25558423 | 83800 | Yes | 0.3 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202223199349330387_public.xml | the return |
| 872823586-2021-12-31 | SeedAI |  | 2021 | 2021-12-31 | 87380 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202242649349300624_public.xml | the return |
| 863605182-2022-12-31 | Alignment Research Center | arc | 2022 | 2022-12-31 | 4466022 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202313199349329641_public.xml | the return |
| 814820272-2022-12-31 | Berkeley Existential Risk Initiative |  | 2022 | 2022-12-31 | 6862246 | 5165300 | Yes | 75.3 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202343129349304714_public.xml | the return |
| 471052538-2022-12-31 | Future of Life Institute | fli | 2022 | 2022-12-31 | -85626657 | 0 | No |  |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202510309349301606_public.xml | the return |
| 874657441-2022-12-31 | Horizon Institute for Public Service | horizon | 2022 | 2022-12-31 | 11937990 | 6451344 | Yes | 54.0 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202312559349302006_public.xml | the return |
| 851024198-2022-12-31 | Institute for Law & AI | lawai | 2022 | 2022-12-31 | 1458617 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202322799349300832_public.xml | the return |
| 850546914-2022-12-31 | MLCommons | mlcommons | 2022 | 2022-12-31 | 2989792 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202303189349312555_public.xml | the return |
| 582565917-2022-12-31 | Machine Intelligence Research Institute |  | 2022 | 2022-12-31 | 1906891 | 384893 | Yes | 20.2 | Morgan Stanley Global Impact Funding Trust; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202323199349313782_public.xml | the return |
| 871702255-2022-12-31 | Redwood Research | redwood | 2022 | 2022-12-31 | 12049894 | 10700000 | Yes | 88.8 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202323199349304867_public.xml | the return |
| 872823586-2022-12-31 | SeedAI |  | 2022 | 2022-12-31 | 203000 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202323129349303747_public.xml | the return |
| 873870371-2023-12-31 | AI Objectives Institute |  | 2023 | 2023-12-31 | 1631766 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202433209349301408_public.xml | the return |
| 863605182-2023-12-31 | Alignment Research Center | arc | 2023 | 2023-12-31 | 10043597 | 1801000 | Yes | 17.9 | American Endowment Foundation; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202403209349312630_public.xml | the return |
| 814820272-2023-12-31 | Berkeley Existential Risk Initiative |  | 2023 | 2023-12-31 | 7268852 | 4849310 | Yes | 66.7 | Daffy Charitable Fund; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202423169349300132_public.xml | the return |
| 921463153-2023-12-31 | Cambridge Boston Alignment Initiative |  | 2023 | 2023-12-31 | 1497763 | 550000 | Yes | 36.7 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202530239349300048_public.xml | the return |
| 881751310-2023-12-31 | Center for AI Safety | cais | 2023 | 2023-12-31 | 16089191 | 1505200 | Yes | 9.4 | Daffy Charitable Fund; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202511609349300741_public.xml | the return |
| 920692207-2023-12-31 | FAR.AI | farai | 2023 | 2023-12-31 | 8076314 | 4243013 | Yes | 52.5 | American Endowment Foundation; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202403209349306365_public.xml | the return |
| 471052538-2023-12-31 | Future of Life Institute | fli | 2023 | 2023-12-31 | 4717340 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202521139349301937_public.xml | the return |
| 874657441-2023-12-31 | Horizon Institute for Public Service | horizon | 2023 | 2023-12-31 | 4351283 | 5000 | Yes | 0.1 | Morgan Stanley Global Impact Funding Trust | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202441209349301334_public.xml | the return |
| 851024198-2023-12-31 | Institute for Law & AI | lawai | 2023 | 2023-12-31 | 963314 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413199349306686_public.xml | the return |
| 850546914-2023-12-31 | MLCommons | mlcommons | 2023 | 2023-12-31 | 4137117 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202443169349304459_public.xml | the return |
| 582565917-2023-12-31 | Machine Intelligence Research Institute |  | 2023 | 2023-12-31 | 1863044 | 889200 | Yes | 47.7 | Jewish Community Foundation of Los Angeles; Morgan Stanley Global Impact Funding Trust; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202403619349300405_public.xml | the return |
| 931591014-2023-12-31 | Palisade Research | palisade | 2023 | 2023-12-31 | 669000 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202433199349305233_public.xml | the return |
| 871702255-2023-12-31 | Redwood Research | redwood | 2023 | 2023-12-31 | 10173691 | 500000 | Yes | 4.9 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633079349300138_public.xml | the return |
| 881886544-2023-12-31 | Sage Future (AI Village) |  | 2023 | 2023-12-31 | 3975 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202422699349300002_public.xml | the return |
| 872823586-2023-12-31 | SeedAI |  | 2023 | 2023-12-31 | 1486325 | 200000 | Yes | 13.5 | Tides Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202423209349327097_public.xml | the return |
| 932238299-2023-12-31 | Tech Integrity Project | tip | 2023 | 2023-12-31 | 1498115 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202411369349316071_public.xml | the return |
| 873870371-2024-12-31 | AI Objectives Institute |  | 2024 | 2024-12-31 | 1829928 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523149349306102_public.xml | the return |
| 863605182-2024-12-31 | Alignment Research Center | arc | 2024 | 2024-12-31 | 5219369 | 50450 | Yes | 1.0 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349323246_public.xml | the return |
| 933248564-2024-12-31 | Americans for Responsible Innovation | ari | 2024 | 2024-12-31 | 5244469 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503209349302380_public.xml | the return |
| 814820272-2024-12-31 | Berkeley Existential Risk Initiative |  | 2024 | 2024-12-31 | 5758271 | 1514060 | Yes | 26.3 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202630279349301778_public.xml | the return |
| 921463153-2024-12-31 | Cambridge Boston Alignment Initiative |  | 2024 | 2024-12-31 | 1968408 | 1849420 | Yes | 94.0 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523189349307302_public.xml | the return |
| 881751310-2024-12-31 | Center for AI Safety | cais | 2024 | 2024-12-31 | 10235085 | 1100540 | Yes | 10.8 | Daffy Charitable Fund; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503219349323615_public.xml | the return |
| 932442608-2024-12-31 | Center for AI Safety Action Fund | caisaf | 2024 | 2024-12-31 | 3577153 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523219349323287_public.xml | the return |
| 990921925-2024-12-31 | Center for Responsible Innovation | ari_cri | 2024 | 2024-12-31 | 4631047 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503209349302505_public.xml | the return |
| 934182617-2024-12-31 | CivAI |  | 2024 | 2024-12-31 | 976565 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202521199349300342_public.xml | the return |
| 932465256-2024-12-31 | Constellation | constellation | 2024 | 2024-12-31 | 12615988 | 10000000 | Yes | 79.3 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503199349302910_public.xml | the return |
| 922215190-2024-12-31 | EleutherAI Institute |  | 2024 | 2024-12-31 | 2808142 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503219349322310_public.xml | the return |
| 994050541-2024-12-31 | Epoch AI | epoch | 2024 | 2024-12-31 | 180010 | 600000 | Yes | 333.3 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349201141_public.xml | the return |
| 920692207-2024-12-31 | FAR.AI | farai | 2024 | 2024-12-31 | 24293765 | 6015000 | Yes | 24.8 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202543189349316054_public.xml | the return |
| 934840479-2024-12-31 | Fathom |  | 2024 | 2024-12-31 | 12128490 | 170000 | Yes | 1.4 | American Endowment Foundation; ImpactAssets | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533189349302983_public.xml | the return |
| 471052538-2024-12-31 | Future of Life Institute | fli | 2024 | 2024-12-31 | 21273381 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523119349303667_public.xml | the return |
| 994000294-2024-12-31 | GovAI | govai | 2024 | 2024-12-31 | 5748996 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633209349325708_public.xml | the return |
| 874657441-2024-12-31 | Horizon Institute for Public Service | horizon | 2024 | 2024-12-31 | 13091933 | 300000 | Yes | 2.3 | Daffy Charitable Fund | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523109349304082_public.xml | the return |
| 851024198-2024-12-31 | Institute for Law & AI | lawai | 2024 | 2024-12-31 | 7852814 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533189349305138_public.xml | the return |
| 990648563-2024-12-31 | MATS |  | 2024 | 2024-12-31 | 6308393 | 4042029 | Yes | 64.1 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533189349304428_public.xml | the return |
| 850546914-2024-12-31 | MLCommons | mlcommons | 2024 | 2024-12-31 | 7816648 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202541019349302004_public.xml | the return |
| 582565917-2024-12-31 | Machine Intelligence Research Institute |  | 2024 | 2024-12-31 | 1534913 | 50000 | Yes | 3.3 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513129349301221_public.xml | the return |
| 934965096-2024-12-31 | OpenMined | openmined | 2024 | 2024-12-31 | 6099358 | 1200000 | Yes | 19.7 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523189349315377_public.xml | the return |
| 931591014-2024-12-31 | Palisade Research | palisade | 2024 | 2024-12-31 | 3232257 | 80000 | Yes | 2.5 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533169349308523_public.xml | the return |
| 990899650-2024-12-31 | PauseAI US |  | 2024 | 2024-12-31 | 288319 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202531349349312138_public.xml | the return |
| 871702255-2024-12-31 | Redwood Research | redwood | 2024 | 2024-12-31 | 22060 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503199349302920_public.xml | the return |
| 934950919-2024-12-31 | Safe AI Forum |  | 2024 | 2024-12-31 | 2182205 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202502259349300600_public.xml | the return |
| 881886544-2024-12-31 | Sage Future (AI Village) |  | 2024 | 2024-12-31 | 1506449 | 27000 | Yes | 1.8 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202543219349303614_public.xml | the return |
| 332394289-2024-12-31 | Secure AI Project |  | 2024 | 2024-12-31 | 195025 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513189349205566_public.xml | the return |
| 872823586-2024-12-31 | SeedAI |  | 2024 | 2024-12-31 | 2586716 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202522059349300347_public.xml | the return |
| 932238299-2024-12-31 | Tech Integrity Project | tip | 2024 | 2024-12-31 | 250000 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202501219349303060_public.xml | the return |
| 994320292-2025-12-31 | AI Futures Project |  | 2025 | 2025-12-31 | 6071163 | 195000 | Yes | 3.2 | ImpactAssets; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603209349321670_public.xml | the return |
| 863605182-2025-12-31 | Alignment Research Center | arc | 2025 | 2025-12-31 | 21001 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603209349323115_public.xml | the return |
| 933248564-2025-12-31 | Americans for Responsible Innovation | ari | 2025 | 2025-12-31 | 10244468 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633179349310548_public.xml | the return |
| 932442608-2025-12-31 | Center for AI Safety Action Fund | caisaf | 2025 | 2025-12-31 | 1839910 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202642999349300239_public.xml | the return |
| 990921925-2025-12-31 | Center for Responsible Innovation | ari_cri | 2025 | 2025-12-31 | 185303 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603179349310760_public.xml | the return |
| 934182617-2025-12-31 | CivAI |  | 2025 | 2025-12-31 | 2966982 | 1000000 | Yes | 33.7 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202643149349307484_public.xml | the return |
| 920327339-2025-12-31 | Collective Intelligence Project | cip | 2025 | 2025-12-31 | 110693 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202632299349300728_public.xml | the return |
| 932465256-2025-12-31 | Constellation | constellation | 2025 | 2025-12-31 | 14129012 | 9950000 | Yes | 70.4 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623209349305002_public.xml | the return |
| 922215190-2025-12-31 | EleutherAI Institute |  | 2025 | 2025-12-31 | 3770698 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202643209349307389_public.xml | the return |
| 332555295-2025-12-31 | Encode (Encode AI Corporation) | encode | 2025 | 2025-12-31 | 4543769 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603159349305595_public.xml | the return |
| 994050541-2025-12-31 | Epoch AI | epoch | 2025 | 2025-12-31 | 21095192 | 25000 | Yes | 0.1 | Daffy Charitable Fund | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633179349314328_public.xml | the return |
| 920692207-2025-12-31 | FAR.AI | farai | 2025 | 2025-12-31 | 42913956 | 6860000 | Yes | 16.0 | Daffy Charitable Fund; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603179349306225_public.xml | the return |
| 471052538-2025-12-31 | Future of Life Institute | fli | 2025 | 2025-12-31 | 45381168 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603109349302575_public.xml | the return |
| 994000294-2025-12-31 | GovAI | govai | 2025 | 2025-12-31 | 18226062 | 6360000 | Yes | 34.9 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202622819349301907_public.xml | the return |
| 874657441-2025-12-31 | Horizon Institute for Public Service | horizon | 2025 | 2025-12-31 | 18449517 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633159349302478_public.xml | the return |
| 851024198-2025-12-31 | Institute for Law & AI | lawai | 2025 | 2025-12-31 | 3560961 | 10000 | Yes | 0.3 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633169349307438_public.xml | the return |
| 990648563-2025-12-31 | MATS |  | 2025 | 2025-12-31 | 33702205 | 3724280 | Yes | 11.1 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633159349301043_public.xml | the return |
| 850546914-2025-12-31 | MLCommons | mlcommons | 2025 | 2025-12-31 | 5839437 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623179349306007_public.xml | the return |
| 582565917-2025-12-31 | Machine Intelligence Research Institute |  | 2025 | 2025-12-31 | 4327670 | 115607 | Yes | 2.7 | Daffy Charitable Fund; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603139349306375_public.xml | the return |
| 934965096-2025-12-31 | OpenMined | openmined | 2025 | 2025-12-31 | 8404773 | 1246312 | Yes | 14.8 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623199349301347_public.xml | the return |
| 990899650-2025-12-31 | PauseAI US |  | 2025 | 2025-12-31 | 451465 | 330000 | Yes | 73.1 | Daffy Charitable Fund; Greater Horizons; Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202601359349312020_public.xml | the return |
| 412857315-2025-12-31 | Public First Action | public-first-action | 2025 | 2025-12-31 | 150000 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603219349202255_public.xml | the return |
| 934950919-2025-12-31 | Safe AI Forum |  | 2025 | 2025-12-31 | 3142568 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202642889349302129_public.xml | the return |
| 881886544-2025-12-31 | Sage Future (AI Village) |  | 2025 | 2025-12-31 | 2302548 | 1653500 | Yes | 71.8 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202622479349300227_public.xml | the return |
| 332394289-2025-12-31 | Secure AI Project |  | 2025 | 2025-12-31 | 5346616 | 0 | No | 0.0 |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623209349331287_public.xml | the return |
| 333721895-2025-12-31 | Tarbell Center for AI Journalism | tarbell | 2025 | 2025-12-31 | 6401916 | 4477103 | Yes | 69.9 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623239349301167_public.xml | the return |
| 932238299-2025-12-31 | Tech Integrity Project | tip | 2025 | 2025-12-31 | 639600 | 0 | No | 0.0 |  | https://apps.irs.gov/pub/epostcard/990/xml/2026/2026_TEOS_XML_05B.zip | IRS ZIP file that holds the return |
| 992326977-2025-12-31 | The Midas Project |  | 2025 | 2025-12-31 | 929661 | 20000 | Yes | 2.2 | Silicon Valley Community Foundation | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202623179349315472_public.xml | the return |
| 993262331-2025-12-31 | Transluce | transluce | 2025 | 2025-12-31 | 10675358 | 701000 | Yes | 6.6 | Daffy Charitable Fund; ImpactAssets | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633209349308983_public.xml | the return |
