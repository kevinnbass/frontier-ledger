# Best-paid officers beside similar charities

Table `safety-group-pay-compared` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI charity and its best-paid full-time officer in a year that ended in 2024.

Note: Rule: Form 990, tax section 501(c)(3), 12 months ended in 2024, a paid officer with at least 30 hours a week. The base is 10,602 other charities that meet the same rule. They are a fixed 15 percent draw from the IRS 2024 extract of filers, with returns read in a copy of the IRS data.

- Rows: 21
- CSV: [safety-group-pay-compared.csv](safety-group-pay-compared.csv)
- Key: `return_key`
- Shown on the site at: `#/analysis/safety-group-pay`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 11 | 0 |
| return_key | safety-group-returns | return_key | 21 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| return_key | id | Key of the return in safety-group-returns. |
| group | string | Name of the group on this site. |
| organization_id | id | Key in the organizations table, where the group has one. |
| year_end | date | Last day the return covers. |
| spending_usd | usd | Total expenses as filed. |
| person | string | Best-paid officer who works at least 30 hours a week for the group. Name as filed. |
| title | string | Title of the person as the return prints it. |
| hours_per_week | string | Average weekly hours, as filed. |
| best_paid_officer_usd | usd | Reportable compensation from the organization to the best-paid officer. |
| same_size_median_usd | usd | Median of the same figure at charities whose spending was within a quarter of the group’s. They come from a base of 10,602 charities, found in a fixed 15 percent sample of the filers. |
| same_size_low_usd | usd | A quarter of those charities paid less than this. |
| same_size_high_usd | usd | A quarter of those charities paid more than this. |
| same_size_returns | integer | Number of those charities. |
| above_same_size | string | Yes where the officer’s pay is above the median for the size. |
| above_three_quarters | string | Yes where it is above the pay at three quarters of those charities. |
| same_state_median_usd | usd | Median at those of the charities that file from the same state. Blank with fewer than ten. |
| same_state_returns | integer | Number of charities of that size in the same state. |
| state | string | State of the group on its return. |
| return_id | id | IRS number of the electronic return. |
| return_url | url | Address of the return’s data file. |
| link_opens | string | Whether the address opens the return itself or the IRS ZIP file that holds it. |
| beside_same_size | string | Where the pay stands beside the middle half of the charities of the same size. |
| above_same_state | string | Yes where the pay is above the median for the size and state. |
| all_groups_median_usd | usd | Median of best_paid_officer_usd over all rows. The same in every row. |
| all_same_size_median_usd | usd | Median of same_size_median_usd over all rows: the middle one of the medians, one per group. The same in every row. |
| part_of_year | string | Yes where the title says that the officer started or left during the year. |
| same_field_median_usd | usd | Median at those of the charities whose IRS field code is science, social science, public policy, civil rights or international affairs. |
| same_field_returns | integer | Number of charities of that size in those fields. |
| above_same_field | string | Yes where the pay is above the median for the size and those fields. |
| beside_same_state | string | Where the pay stands beside the median for the size and state. Blank where that median is blank. |
| closer_medians | string | same_state_median_usd and same_field_median_usd in words. |
| state_groups_median_usd | usd | Median of best_paid_officer_usd over the rows with a same-state median. The same in every row. |
| all_same_state_median_usd | usd | Median of same_state_median_usd over those rows. The same in every row. |
| all_same_field_median_usd | usd | Median of same_field_median_usd over all rows. The same in every row. |

## Rows

All 21 rows.

| return_key | group | organization_id | year_end | spending_usd | person | title | hours_per_week | best_paid_officer_usd | same_size_median_usd | same_size_low_usd | same_size_high_usd | same_size_returns | above_same_size | above_three_quarters | same_state_median_usd | same_state_returns | state | return_id | return_url | link_opens | beside_same_size | above_same_state | all_groups_median_usd | all_same_size_median_usd | part_of_year | same_field_median_usd | same_field_returns | above_same_field | beside_same_state | closer_medians | state_groups_median_usd | all_same_state_median_usd | all_same_field_median_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 582565917-2024-12-31 | Machine Intelligence Research Institute |  | 2024-12-31 | 6508701 | ELIEZER YUDKOWSKY | CHAIR, HEAD RESEARCHER | 40 | 599970 | 157914 | 120037 | 214634 | 932 | Yes | Yes | 198844 | 114 | CA | 202513129349301221 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513129349301221_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | No | 210691 | 45 | Yes | Above the median | $198,844 in the same state; $210,691 in similar fields | 191230 | 166503 | 172264 |
| 471052538-2024-12-31 | Future of Life Institute | fli | 2024-12-31 | 17399051 | ANTHONY N AGUIRRE | EXECUTIVE DIRECTOR/BOARD SECRETARY | 38.00 | 474839 | 221640 | 163357 | 299795 | 547 | Yes | Yes | 185930 | 20 | PA | 202523119349303667 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523119349303667_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | No | 245000 | 33 | Yes | Above the median | $185,930 in the same state; $245,000 in similar fields | 191230 | 166503 | 172264 |
| 863605182-2024-12-31 | Alignment Research Center | arc | 2024-12-31 | 9054183 | JACOB HILTON | PRESIDENT | 40.00 | 328284 | 179918 | 132508 | 241431 | 746 | Yes | Yes | 207220 | 84 | CA | 202513219349323246 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349323246_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | No | 213490 | 43 | Yes | Above the median | $207,220 in the same state; $213,490 in similar fields | 191230 | 166503 | 172264 |
| 881751310-2024-12-31 | Center for AI Safety | cais | 2024-12-31 | 7163607 | Daniel James Hendrycks | Executive Dir. | 40.00 | 314534 | 164037 | 123111 | 220501 | 853 | Yes | Yes | 196441 | 98 | CA | 202503219349323615 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503219349323615_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | No | 211096 | 48 | Yes | Above the median | $196,441 in the same state; $211,096 in similar fields | 191230 | 166503 | 172264 |
| 932465256-2024-12-31 | Constellation | constellation | 2024-12-31 | 8692174 | NATHANIEL THOMAS | CEO (THRU 7/24) | 40.00 | 274975 | 174772 | 130794 | 235150 | 760 | Yes | Yes | 206816 | 91 | CA | 202503199349302910 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503199349302910_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | Yes | 211123 | 39 | Yes | Above the median | $206,816 in the same state; $211,123 in similar fields | 191230 | 166503 | 172264 |
| 871702255-2024-12-31 | Redwood Research | redwood | 2024-12-31 | 2922498 | MICHAEL SHLEGERIS | CEO, DIRECTOR | 40.00 | 272164 | 128230 | 99778 | 170408 | 1180 | Yes | Yes | 146931 | 137 | CA | 202503199349302920 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503199349302920_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | No | 172264 | 79 | Yes | Above the median | $146,931 in the same state; $172,264 in similar fields | 191230 | 166503 | 172264 |
| 920692207-2024-12-31 | FAR.AI | farai | 2024-12-31 | 8602996 | ADAM GLEAVE | PRESIDENT/CEO | 040.00 | 229331 | 172812 | 131103 | 233122 | 768 | Yes | No | 204182 | 92 | CA | 202543189349316054 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202543189349316054_public.xml | the return | Within the middle half | Yes | 190000 | 128230 | No | 211123 | 39 | Yes | Above the median | $204,182 in the same state; $211,123 in similar fields | 191230 | 166503 | 172264 |
| 922215190-2024-12-31 | EleutherAI Institute |  | 2024-12-31 | 2574843 | STELLA BIDERMAN | EXECUTIVE DIRECTOR | 40.00 | 200000 | 122812 | 95694 | 162308 | 1227 | Yes | Yes | 131777 | 39 | VA | 202503219349322310 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503219349322310_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | No | 165750 | 83 | Yes | Above the median | $131,777 in the same state; $165,750 in similar fields | 191230 | 166503 | 172264 |
| 851024198-2024-12-31 | Institute for Law & AI | lawai | 2024-12-31 | 2055293 | CHRISTOPH WINTER | PRESIDENT | 30.00 | 192500 | 115154 | 89918 | 150000 | 1295 | Yes | Yes | 136980 | 41 | MA | 202533189349305138 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533189349305138_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | No | 141080 | 75 | Yes | Above the median | $136,980 in the same state; $141,080 in similar fields | 191230 | 166503 | 172264 |
| 934965096-2024-12-31 | OpenMined | openmined | 2024-12-31 | 2388315 | RONNIE FALCON | TREASURER, CHIEF PRODUCT OFFICER | 40.00 | 192460 | 119812 | 94240 | 158376 | 1235 | Yes | Yes | 131180 | 91 | NY | 202523189349315377 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523189349315377_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | No | 152046 | 83 | Yes | Above the median | $131,180 in the same state; $152,046 in similar fields | 191230 | 166503 | 172264 |
| 872823586-2024-12-31 | SeedAI |  | 2024-12-31 | 2338182 | AUSTIN CARSON | PRESIDENT/CE | 40.00 | 190000 | 119812 | 94297 | 158332 | 1257 | Yes | Yes | 191046 | 34 | DC | 202522059349300347 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202522059349300347_public.xml | the return | Above the middle half | No | 190000 | 128230 | No | 146938 | 88 | Yes | Not above the median | $191,046 in the same state; $146,938 in similar fields | 191230 | 166503 | 172264 |
| 874657441-2024-12-31 | Horizon Institute for Public Service | horizon | 2024-12-31 | 5243974 | REMCO ZWETSLOOT | EXECUTIVE DIRECTOR, PRESIDENT | 40.00 | 175000 | 148105 | 111564 | 194306 | 1028 | Yes | No | 219958 | 33 | DC | 202523109349304082 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523109349304082_public.xml | the return | Within the middle half | No | 190000 | 128230 | No | 187688 | 57 | No | Not above the median | $219,958 in the same state; $187,688 in similar fields | 191230 | 166503 | 172264 |
| 873870371-2024-12-31 | AI Objectives Institute |  | 2024-12-31 | 1106174 | Colleen McKenzie | Executive Dir. | 40.00 | 157000 | 95492 | 72909 | 120000 | 1378 | Yes | Yes | 100758 | 129 | CA | 202523149349306102 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523149349306102_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | No | 117000 | 80 | Yes | Above the median | $100,758 in the same state; $117,000 in similar fields | 191230 | 166503 | 172264 |
| 934840479-2024-12-31 | Fathom |  | 2024-12-31 | 5832833 | ANDREW FREEDMAN | CO-FOUNDER & CHIEF STATEGY OFFICER | 40.00 | 156500 | 152938 | 118244 | 204452 | 978 | Yes | No | 197239 | 114 | CA | 202533189349302983 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533189349302983_public.xml | the return | Within the middle half | No | 190000 | 128230 | No | 189747 | 50 | No | Not above the median | $197,239 in the same state; $189,747 in similar fields | 191230 | 166503 | 172264 |
| 934182617-2024-12-31 | CivAI |  | 2024-12-31 | 406955 | Siddharth Hiregowdara | Co-Founder | 40.00 | 154839 | 68500 | 50992 | 88711 | 1103 | Yes | Yes | 73137 | 114 | CA | 202521199349300342 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202521199349300342_public.xml | the return | Above the middle half | Yes | 190000 | 128230 | No | 70301 | 53 | Yes | Above the median | $73,137 in the same state; $70,301 in similar fields | 191230 | 166503 | 172264 |
| 814820272-2024-12-31 | Berkeley Existential Risk Initiative |  | 2024-12-31 | 7565461 | SAWYER BERNATH | SECRETARY, EXECUTIVE DIRECTOR | 040.00 | 150352 | 165457 | 126195 | 222717 | 825 | No | No | 191710 | 92 | CA | 202630279349301778 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202630279349301778_public.xml | the return | Within the middle half | No | 190000 | 128230 | No | 211123 | 47 | No | Not above the median | $191,710 in the same state; $211,123 in similar fields | 191230 | 166503 | 172264 |
| 812121304-2024-02-29 | Ought |  | 2024-02-29 | 2409810 | ANDREAS STUHLMULLER | BOARD MEMBER & CEO (THROUGH 8/2023) | 50.00 | 131000 | 119906 | 93704 | 158746 | 1224 | Yes | No | 145800 | 146 | CA | 202540669349300929 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202540669349300929_public.xml | the return | Within the middle half | No | 190000 | 128230 | Yes | 152046 | 83 | No | Not above the median | $145,800 in the same state; $152,046 in similar fields | 191230 | 166503 | 172264 |
| 990648563-2024-12-31 | MATS |  | 2024-12-31 | 2926442 | RYAN KIDD | CO-EXECUTIVE DIRECTOR | 40 | 123879 | 128230 | 99961 | 170408 | 1180 | No | No | 147076 | 136 | CA | 202533189349304428 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533189349304428_public.xml | the return | Within the middle half | No | 190000 | 128230 | No | 172264 | 79 | No | Not above the median | $147,076 in the same state; $172,264 in similar fields | 191230 | 166503 | 172264 |
| 931591014-2024-12-31 | Palisade Research | palisade | 2024-12-31 | 1508831 | JEFFREY LADISH | Pres/Exec Dir | 30.00 | 117578 | 105100 | 82869 | 137307 | 1329 | Yes | No |  | 6 | DE | 202533169349308523 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202533169349308523_public.xml | the return | Within the middle half |  | 190000 | 128230 | No | 128800 | 79 | No |  | $128,800 in similar fields | 191230 | 166503 | 172264 |
| 921463153-2024-12-31 | Cambridge Boston Alignment Initiative |  | 2024-12-31 | 1106851 | ANNIE BARNETT | TREASURER UNTIL JUNE | 40 | 38440 | 95492 | 72909 | 120000 | 1378 | No | No | 106950 | 37 | MA | 202523189349307302 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202523189349307302_public.xml | the return | Below the middle half | No | 190000 | 128230 | Yes | 117000 | 80 | No | Not above the median | $106,950 in the same state; $117,000 in similar fields | 191230 | 166503 | 172264 |
| 994000294-2024-12-31 | GovAI | govai | 2024-12-31 | 919661 | RYAN FUGATE | EXECUTIVE DIRECTOR (BEG JUNE) | 40.00 | 15000 | 90000 | 68150 | 113265 | 1389 | No | No | 98051 | 103 | NY | 202633209349325708 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633209349325708_public.xml | the return | Below the middle half | No | 190000 | 128230 | Yes | 100899 | 77 | No | Not above the median | $98,051 in the same state; $100,899 in similar fields | 191230 | 166503 | 172264 |
