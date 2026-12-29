# Giving by employer

Table `giving-by-employer` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One category of personal federal giving for one of 21 selected employers in WG2. ALL gives the employer total.

Note: The study groups personal gifts dated Jan. 1, 2025 or later by the company named in each filing received through Dec. 9, 2026. Each group includes some filings that name the company only in the occupation field. One $500,000 line lists Walmart under occupation and CEO under employer. Walmart ranks 10th as printed and would rank 13th without that line. OpenAI leads only if the two equal receipts on 2025-09-12 count separately as filed. Amounts are net of matched refunds. In dollars_usd known duplicates remain, some refunds went unmatched and some gifts count under two employers. counted_once_usd mends these where the reports show them, so it is the sum to use for one employer. The 0.14% upper bound for possible duplicates applies across the comparison. Individual shares can be higher. WG2 uses each committee's FEC classification when the study counted the gifts. The super PAC and hybrid PAC category includes $149,012.28 given to 7 committees while they were candidate committees, including $14,125 from donors in the Anthropic group. Using the committee type on the gift date would change categories only. Totals and ranks stay the same. Keep this comparison separate from giving-by-category, the member ledger and the earlier member comparisons. WG2 uses the latest reports and excludes first-filed lines that amendments no longer link to Anthropic. Its limits explain the remaining differences in filing lines, memo entries, refunds and duplicate reports. [WG2 limits](https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/WG2-all-federal-giving-21-employers-compared/LIMITS.md). Study files at 4d38614a95f778aabb6dc822adfae0c09779f8a5 with SHA-256. figures/WG2-all-federal-giving-21-employers-compared/tables/by_employer_category.tsv (f42828bc0e2d8a881e8856dc32fec6c7f07cd286a59bea7a8d71846260f71b47). figures/WG2-all-federal-giving-21-employers-compared/elements.tsv (a5b8c678972f1efaedceb01a1daca1972250d4ac594c0128ccc997fd400e427e). figures/WG2-all-federal-giving-21-employers-compared/LIMITS.md (a886da787822ddb6c9e9b88481d069d1d541fefb1dc2b1ca5ac16c6bea3b307d).

- Rows: 231
- CSV: [giving-by-employer.csv](giving-by-employer.csv)
- Key: `employer_key`, `category`
- Shown on the site at: `#/industry/giving`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| employer | string | Company label as printed in WG2. Some filings name the company only in the occupation field. |
| employer_key | id | The employer's key in the entry's table. |
| rank_by_all_giving | integer | Printed rank by the ALL row's personal federal giving after matched refunds. Rank 1 has the highest amount. |
| category | string | WG2 uses committee type at counting. The keys are members, candidates, party, joint_other, company_pac, other_pacs, super_hybrid (super PACs and hybrid PACs), conduit_self, not_mapped, not_in_master and ALL. ALL already includes every category. |
| lines | integer | Counted filing lines for the category. A line count cannot establish a count of distinct gifts. |
| names | integer | Distinct first name, last name, ZIP code and state combinations as filed. A person can count twice. The Anthropic ALL row has 452 combinations and 349 names without location. Do not sum categories or substitute EM13 donor keys. |
| dollars_usd | usd | Personal gifts in the group after the study's matched refunds. Some gifts overlap across employers. |
| counted_once_usd | usd | This site’s own sum, on the rows ALL and company_pac only: dollars_usd with each gift counted once, less refunds the study missed, plus refund lines it should not have taken off, most of them refunds taken off twice. Where the committee’s report and the report of the service that passed the gift on name different employers, the committee’s own report decides. dollars_usd counts such a gift under both. |
| refund_lines | integer | Refund lines the study matched and deducted. |
| refund_dollars_usd | usd | Matched refunds already deducted from dollars_usd, shown as positive amounts. |

## Rows

All 231 rows.

| employer | employer_key | rank_by_all_giving | category | lines | names | dollars_usd | counted_once_usd | refund_lines | refund_dollars_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OpenAI | openai | 1 | members | 244 | 77 | 335203.05 |  | 4 | 7416.66 |
| OpenAI | openai | 1 | candidates | 436 | 178 | 511394.31 |  | 18 | 50140.72 |
| OpenAI | openai | 1 | party | 60 | 20 | 86301.37 |  | 0 | 0.00 |
| OpenAI | openai | 1 | joint_other | 12 | 11 | 5907.53 |  | 0 | 0.00 |
| OpenAI | openai | 1 | company_pac | 0 | 0 | 0.00 | 0.00 | 0 | 0.00 |
| OpenAI | openai | 1 | other_pacs | 43 | 22 | 44116.00 |  | 0 | 0.00 |
| OpenAI | openai | 1 | super_hybrid | 43 | 28 | 25580435.00 |  | 3 | 10500.00 |
| OpenAI | openai | 1 | conduit_self | 77 | 35 | 1033.76 |  | 0 | 0.00 |
| OpenAI | openai | 1 | not_mapped | 0 | 0 | 0.00 |  | 0 | 0.00 |
| OpenAI | openai | 1 | not_in_master | 0 | 0 | 0.00 |  | 0 | 0.00 |
| OpenAI | openai | 1 | ALL | 915 | 247 | 26564391.02 | 26526891.02 | 25 | 68057.38 |
| Anthropic | anthropic | 2 | members | 1213 | 124 | 7087698.96 |  | 56 | 179930.67 |
| Anthropic | anthropic | 2 | candidates | 896 | 204 | 2566258.52 |  | 51 | 238300.00 |
| Anthropic | anthropic | 2 | party | 89 | 29 | 935119.11 |  | 0 | 0.00 |
| Anthropic | anthropic | 2 | joint_other | 34 | 27 | 574317.55 |  | 0 | 0.00 |
| Anthropic | anthropic | 2 | company_pac | 576 | 166 | 426860.33 | 426860.33 | 0 | 0.00 |
| Anthropic | anthropic | 2 | other_pacs | 112 | 42 | 379718.70 |  | 3 | 17000.00 |
| Anthropic | anthropic | 2 | super_hybrid | 53 | 34 | 5500477.30 |  | 4 | 14000.00 |
| Anthropic | anthropic | 2 | conduit_self | 50 | 24 | 1030.80 |  | 0 | 0.00 |
| Anthropic | anthropic | 2 | not_mapped | 15 | 8 | 25205.86 |  | 0 | 0.00 |
| Anthropic | anthropic | 2 | not_in_master | 0 | 0 | 0.00 |  | 0 | 0.00 |
| Anthropic | anthropic | 2 | ALL | 3038 | 452 | 17496687.13 | 17444661.48 | 114 | 449230.67 |
| Google | google | 3 | members | 11586 | 2612 | 2078366.47 |  | 60 | 57234.25 |
| Google | google | 3 | candidates | 15789 | 4474 | 3211848.02 |  | 121 | 124016.56 |
| Google | google | 3 | party | 5794 | 1102 | 958207.12 |  | 11 | 8260.00 |
| Google | google | 3 | joint_other | 1183 | 340 | 55886.96 |  | 9 | 50374.25 |
| Google | google | 3 | company_pac | 11194 | 542 | 1366828.00 | 1366828.00 | 1 | 25.00 |
| Google | google | 3 | other_pacs | 2440 | 551 | 269999.36 |  | 12 | 1383.34 |
| Google | google | 3 | super_hybrid | 6234 | 1279 | 2305688.19 |  | 13 | 4134.20 |
| Google | google | 3 | conduit_self | 9106 | 1778 | 67378.38 |  | 17 | 6698.50 |
| Google | google | 3 | not_mapped | 755 | 44 | 11404.10 |  | 0 | 0.00 |
| Google | google | 3 | not_in_master | 2 | 2 | 47.50 |  | 0 | 0.00 |
| Google | google | 3 | ALL | 64083 | 7690 | 10325654.10 | 10297082.10 | 244 | 252126.10 |
| JPMorgan Chase | jpmorgan_chase | 4 | members | 3871 | 1262 | 675063.05 |  | 21 | 14715.24 |
| JPMorgan Chase | jpmorgan_chase | 4 | candidates | 5697 | 1989 | 521221.59 |  | 28 | 19851.90 |
| JPMorgan Chase | jpmorgan_chase | 4 | party | 2062 | 520 | 1140316.60 |  | 20 | 852.21 |
| JPMorgan Chase | jpmorgan_chase | 4 | joint_other | 688 | 198 | 1093636.17 |  | 12 | 191.77 |
| JPMorgan Chase | jpmorgan_chase | 4 | company_pac | 19044 | 1221 | 1551708.37 | 1551508.37 | 2 | 5833.32 |
| JPMorgan Chase | jpmorgan_chase | 4 | other_pacs | 1028 | 357 | 197449.21 |  | 6 | 50.00 |
| JPMorgan Chase | jpmorgan_chase | 4 | super_hybrid | 2033 | 539 | 568673.77 |  | 3 | 15.00 |
| JPMorgan Chase | jpmorgan_chase | 4 | conduit_self | 3341 | 773 | 17081.71 |  | 12 | 1105.00 |
| JPMorgan Chase | jpmorgan_chase | 4 | not_mapped | 142 | 14 | 1201.18 |  | 0 | 0.00 |
| JPMorgan Chase | jpmorgan_chase | 4 | not_in_master | 5 | 5 | 2081.03 |  | 0 | 0.00 |
| JPMorgan Chase | jpmorgan_chase | 4 | ALL | 37911 | 4553 | 5768432.68 | 5671982.18 | 104 | 42614.44 |
| Boeing | boeing | 5 | members | 10469 | 1687 | 381087.71 |  | 47 | 2819.86 |
| Boeing | boeing | 5 | candidates | 10184 | 2117 | 417355.68 |  | 24 | 17755.39 |
| Boeing | boeing | 5 | party | 6613 | 1039 | 221969.65 |  | 44 | 2612.44 |
| Boeing | boeing | 5 | joint_other | 4195 | 493 | 67852.81 |  | 61 | 2306.55 |
| Boeing | boeing | 5 | company_pac | 55726 | 3630 | 3594503.98 | 3594503.98 | 3 | 1900.00 |
| Boeing | boeing | 5 | other_pacs | 3551 | 623 | 87156.67 |  | 5 | 160.17 |
| Boeing | boeing | 5 | super_hybrid | 6097 | 832 | 107981.26 |  | 26 | 356.48 |
| Boeing | boeing | 5 | conduit_self | 8208 | 1179 | 30056.45 |  | 33 | 781.50 |
| Boeing | boeing | 5 | not_mapped | 140 | 25 | 1153.85 |  | 0 | 0.00 |
| Boeing | boeing | 5 | not_in_master | 33 | 6 | 475.01 |  | 1 | 23.75 |
| Boeing | boeing | 5 | ALL | 105216 | 7729 | 4909593.07 | 4909526.57 | 244 | 28716.14 |
| Microsoft | microsoft | 6 | members | 8672 | 1922 | 1453325.92 |  | 25 | 26387.56 |
| Microsoft | microsoft | 6 | candidates | 9112 | 2816 | 1087808.84 |  | 38 | 19156.06 |
| Microsoft | microsoft | 6 | party | 4551 | 808 | 479072.06 |  | 7 | 464.00 |
| Microsoft | microsoft | 6 | joint_other | 966 | 235 | 58252.48 |  | 7 | 456.34 |
| Microsoft | microsoft | 6 | company_pac | 21094 | 2161 | 847869.12 | 846898.69 | 3 | 177.69 |
| Microsoft | microsoft | 6 | other_pacs | 1891 | 522 | 83191.51 |  | 7 | 220.17 |
| Microsoft | microsoft | 6 | super_hybrid | 3857 | 871 | 725506.86 |  | 8 | 13577.84 |
| Microsoft | microsoft | 6 | conduit_self | 7475 | 1361 | 40136.03 |  | 12 | 585.44 |
| Microsoft | microsoft | 6 | not_mapped | 740 | 28 | 21973.80 |  | 0 | 0.00 |
| Microsoft | microsoft | 6 | not_in_master | 4 | 4 | 65.25 |  | 0 | 0.00 |
| Microsoft | microsoft | 6 | ALL | 58362 | 6862 | 4797201.87 | 4758275.54 | 107 | 61025.10 |
| Lockheed Martin | lockheed_martin | 7 | members | 5679 | 1017 | 412343.61 |  | 22 | 3628.75 |
| Lockheed Martin | lockheed_martin | 7 | candidates | 6609 | 1492 | 346396.52 |  | 8 | 5917.01 |
| Lockheed Martin | lockheed_martin | 7 | party | 3633 | 571 | 164833.54 |  | 20 | 1166.41 |
| Lockheed Martin | lockheed_martin | 7 | joint_other | 1536 | 257 | 38343.10 |  | 19 | 5661.75 |
| Lockheed Martin | lockheed_martin | 7 | company_pac | 27864 | 2731 | 3327574.71 | 3327574.71 | 1 | 25.00 |
| Lockheed Martin | lockheed_martin | 7 | other_pacs | 1490 | 315 | 39748.90 |  | 7 | 202.50 |
| Lockheed Martin | lockheed_martin | 7 | super_hybrid | 3011 | 431 | 69941.16 |  | 5 | 61.50 |
| Lockheed Martin | lockheed_martin | 7 | conduit_self | 5365 | 716 | 22849.25 |  | 5 | 82.00 |
| Lockheed Martin | lockheed_martin | 7 | not_mapped | 253 | 21 | 2347.52 |  | 0 | 0.00 |
| Lockheed Martin | lockheed_martin | 7 | not_in_master | 4 | 3 | 43.70 |  | 0 | 0.00 |
| Lockheed Martin | lockheed_martin | 7 | ALL | 55444 | 5329 | 4424422.01 | 4424227.26 | 87 | 16744.92 |
| Amazon | amazon | 8 | members | 19086 | 4230 | 857989.46 |  | 124 | 12122.50 |
| Amazon | amazon | 8 | candidates | 19254 | 6519 | 1138810.47 |  | 49 | 19386.50 |
| Amazon | amazon | 8 | party | 10488 | 1982 | 399016.74 |  | 45 | 2318.94 |
| Amazon | amazon | 8 | joint_other | 8503 | 1071 | 122245.67 |  | 120 | 2880.89 |
| Amazon | amazon | 8 | company_pac | 10094 | 782 | 1071225.16 | 1071225.16 | 2 | 292.30 |
| Amazon | amazon | 8 | other_pacs | 4614 | 1219 | 110059.89 |  | 23 | 1018.50 |
| Amazon | amazon | 8 | super_hybrid | 8604 | 1989 | 397900.69 |  | 32 | 5913.68 |
| Amazon | amazon | 8 | conduit_self | 11848 | 3045 | 48119.54 |  | 51 | 6513.20 |
| Amazon | amazon | 8 | not_mapped | 821 | 63 | 10798.90 |  | 0 | 0.00 |
| Amazon | amazon | 8 | not_in_master | 27 | 9 | 284.03 |  | 0 | 0.00 |
| Amazon | amazon | 8 | ALL | 93339 | 12912 | 4156450.55 | 4144402.76 | 446 | 50446.51 |
| Goldman Sachs | goldman_sachs | 9 | members | 443 | 158 | 959017.98 |  | 35 | 19523.07 |
| Goldman Sachs | goldman_sachs | 9 | candidates | 423 | 205 | 279006.33 |  | 5 | 6295.48 |
| Goldman Sachs | goldman_sachs | 9 | party | 116 | 37 | 695504.23 |  | 1 | 5.00 |
| Goldman Sachs | goldman_sachs | 9 | joint_other | 15 | 11 | 12514.87 |  | 0 | 0.00 |
| Goldman Sachs | goldman_sachs | 9 | company_pac | 1571 | 236 | 1103284.01 | 1103284.01 | 0 | 0.00 |
| Goldman Sachs | goldman_sachs | 9 | other_pacs | 30 | 19 | 61717.00 |  | 0 | 0.00 |
| Goldman Sachs | goldman_sachs | 9 | super_hybrid | 76 | 27 | 42410.00 |  | 2 | 505.00 |
| Goldman Sachs | goldman_sachs | 9 | conduit_self | 122 | 31 | 2340.40 |  | 3 | 4000.00 |
| Goldman Sachs | goldman_sachs | 9 | not_mapped | 29 | 2 | 125.68 |  | 0 | 0.00 |
| Goldman Sachs | goldman_sachs | 9 | not_in_master | 0 | 0 | 0.00 |  | 0 | 0.00 |
| Goldman Sachs | goldman_sachs | 9 | ALL | 2825 | 610 | 3155920.50 | 3150220.50 | 46 | 30328.55 |
| Walmart | walmart | 10 | members | 24682 | 2999 | 354055.92 |  | 101 | 8211.99 |
| Walmart | walmart | 10 | candidates | 16157 | 4008 | 326331.35 |  | 27 | 2259.25 |
| Walmart | walmart | 10 | party | 15091 | 2114 | 293150.85 |  | 128 | 8532.08 |
| Walmart | walmart | 10 | joint_other | 17850 | 1324 | 152728.21 |  | 150 | 7661.09 |
| Walmart | walmart | 10 | company_pac | 25454 | 2053 | 701414.15 | 701414.15 | 0 | 0.00 |
| Walmart | walmart | 10 | other_pacs | 8410 | 1306 | 95605.21 |  | 21 | 544.68 |
| Walmart | walmart | 10 | super_hybrid | 14046 | 1781 | 992325.10 |  | 48 | 2981.10 |
| Walmart | walmart | 10 | conduit_self | 16951 | 2581 | 41882.34 |  | 31 | 1158.30 |
| Walmart | walmart | 10 | not_mapped | 411 | 72 | 2369.24 |  | 0 | 0.00 |
| Walmart | walmart | 10 | not_in_master | 126 | 30 | 1388.57 |  | 4 | 38.00 |
| Walmart | walmart | 10 | ALL | 139178 | 10806 | 2961250.94 | 2959231.71 | 510 | 31386.49 |
| AT&T | att | 11 | members | 8329 | 1770 | 666336.98 |  | 27 | 4584.50 |
| AT&T | att | 11 | candidates | 10007 | 2329 | 469921.89 |  | 15 | 681.38 |
| AT&T | att | 11 | party | 5831 | 955 | 166036.54 |  | 43 | 3563.52 |
| AT&T | att | 11 | joint_other | 2116 | 372 | 35087.44 |  | 51 | 563.04 |
| AT&T | att | 11 | company_pac | 9811 | 1202 | 1036627.02 | 1036627.02 | 4 | 2926.49 |
| AT&T | att | 11 | other_pacs | 6308 | 1193 | 189634.03 |  | 16 | 500.42 |
| AT&T | att | 11 | super_hybrid | 5651 | 929 | 130059.06 |  | 19 | 308.43 |
| AT&T | att | 11 | conduit_self | 8400 | 1279 | 30312.61 |  | 31 | 3363.40 |
| AT&T | att | 11 | not_mapped | 260 | 31 | 1923.26 |  | 0 | 0.00 |
| AT&T | att | 11 | not_in_master | 1 | 1 | 23.75 |  | 0 | 0.00 |
| AT&T | att | 11 | ALL | 56714 | 5836 | 2725962.58 | 2721527.91 | 206 | 16491.18 |
| Apple | apple | 12 | members | 8985 | 1912 | 724540.02 |  | 29 | 4495.15 |
| Apple | apple | 12 | candidates | 12316 | 3234 | 1143660.24 |  | 44 | 28224.56 |
| Apple | apple | 12 | party | 3918 | 844 | 363822.12 |  | 13 | 581.30 |
| Apple | apple | 12 | joint_other | 1399 | 398 | 60691.49 |  | 12 | 692.82 |
| Apple | apple | 12 | company_pac | 0 | 0 | 0.00 | 0.00 | 0 | 0.00 |
| Apple | apple | 12 | other_pacs | 2387 | 537 | 100755.15 |  | 10 | 374.50 |
| Apple | apple | 12 | super_hybrid | 5158 | 1078 | 241104.17 |  | 17 | 7964.89 |
| Apple | apple | 12 | conduit_self | 7977 | 1392 | 40828.46 |  | 32 | 89.98 |
| Apple | apple | 12 | not_mapped | 699 | 43 | 10817.49 |  | 0 | 0.00 |
| Apple | apple | 12 | not_in_master | 5 | 2 | 50.00 |  | 0 | 0.00 |
| Apple | apple | 12 | ALL | 42844 | 5220 | 2686269.14 | 2672138.34 | 157 | 42423.20 |
| Nvidia | nvidia | 13 | members | 1966 | 367 | 280290.47 |  | 13 | 8537.50 |
| Nvidia | nvidia | 13 | candidates | 2409 | 613 | 769456.86 |  | 4 | 7035.00 |
| Nvidia | nvidia | 13 | party | 774 | 158 | 978653.08 |  | 1 | 10.41 |
| Nvidia | nvidia | 13 | joint_other | 191 | 58 | 24316.84 |  | 0 | 0.00 |
| Nvidia | nvidia | 13 | company_pac | 90 | 75 | 257339.10 | 257339.10 | 0 | 0.00 |
| Nvidia | nvidia | 13 | other_pacs | 350 | 86 | 34090.11 |  | 1 | 10.00 |
| Nvidia | nvidia | 13 | super_hybrid | 713 | 190 | 132391.12 |  | 1 | 50.00 |
| Nvidia | nvidia | 13 | conduit_self | 1472 | 278 | 15059.85 |  | 1 | 4.00 |
| Nvidia | nvidia | 13 | not_mapped | 194 | 4 | 2492.59 |  | 0 | 0.00 |
| Nvidia | nvidia | 13 | not_in_master | 0 | 0 | 0.00 |  | 0 | 0.00 |
| Nvidia | nvidia | 13 | ALL | 8159 | 1024 | 2494090.02 | 2492040.02 | 21 | 15646.91 |
| Meta | meta | 14 | members | 3950 | 1122 | 616561.34 |  | 16 | 18181.00 |
| Meta | meta | 14 | candidates | 5561 | 1914 | 856457.80 |  | 24 | 19192.87 |
| Meta | meta | 14 | party | 1630 | 344 | 167159.37 |  | 2 | 525.00 |
| Meta | meta | 14 | joint_other | 471 | 173 | 37515.63 |  | 4 | 155.62 |
| Meta | meta | 14 | company_pac | 1850 | 110 | 391040.94 | 391040.94 | 0 | 0.00 |
| Meta | meta | 14 | other_pacs | 965 | 231 | 75177.91 |  | 0 | 0.00 |
| Meta | meta | 14 | super_hybrid | 1847 | 480 | 147772.69 |  | 5 | 382.00 |
| Meta | meta | 14 | conduit_self | 3228 | 681 | 18276.45 |  | 3 | 17.00 |
| Meta | meta | 14 | not_mapped | 87 | 9 | 1049.17 |  | 0 | 0.00 |
| Meta | meta | 14 | not_in_master | 1 | 1 | 40.00 |  | 0 | 0.00 |
| Meta | meta | 14 | ALL | 19590 | 3158 | 2311051.30 | 2200871.30 | 54 | 38453.49 |
| Comcast | comcast | 15 | members | 2512 | 786 | 756492.63 |  | 13 | 13237.56 |
| Comcast | comcast | 15 | candidates | 2744 | 822 | 243513.69 |  | 9 | 2067.80 |
| Comcast | comcast | 15 | party | 1452 | 339 | 104156.75 |  | 7 | 197.00 |
| Comcast | comcast | 15 | joint_other | 520 | 120 | 160895.36 |  | 7 | 152.20 |
| Comcast | comcast | 15 | company_pac | 3532 | 159 | 451307.77 | 451307.77 | 0 | 0.00 |
| Comcast | comcast | 15 | other_pacs | 1483 | 395 | 233421.73 |  | 0 | 0.00 |
| Comcast | comcast | 15 | super_hybrid | 1486 | 323 | 47657.02 |  | 1 | 5.00 |
| Comcast | comcast | 15 | conduit_self | 2564 | 431 | 12286.69 |  | 7 | 1514.00 |
| Comcast | comcast | 15 | not_mapped | 97 | 12 | 1240.80 |  | 0 | 0.00 |
| Comcast | comcast | 15 | not_in_master | 0 | 0 | 0.00 |  | 0 | 0.00 |
| Comcast | comcast | 15 | ALL | 16390 | 2020 | 2010972.44 | 2010324.44 | 44 | 17173.56 |
| AMD | amd | 16 | members | 771 | 197 | 108970.47 |  | 7 | 13579.00 |
| AMD | amd | 16 | candidates | 2285 | 523 | 228468.41 |  | 7 | 5515.70 |
| AMD | amd | 16 | party | 488 | 101 | 564579.93 |  | 1 | 5700.00 |
| AMD | amd | 16 | joint_other | 106 | 36 | 4962.64 |  | 0 | 0.00 |
| AMD | amd | 16 | company_pac | 22 | 17 | 69400.00 | 69400.00 | 0 | 0.00 |
| AMD | amd | 16 | other_pacs | 180 | 71 | 13911.08 |  | 0 | 0.00 |
| AMD | amd | 16 | super_hybrid | 297 | 102 | 520460.51 |  | 0 | 0.00 |
| AMD | amd | 16 | conduit_self | 809 | 201 | 4845.44 |  | 5 | 144.00 |
| AMD | amd | 16 | not_mapped | 90 | 4 | 305.82 |  | 0 | 0.00 |
| AMD | amd | 16 | not_in_master | 0 | 0 | 0.00 |  | 0 | 0.00 |
| AMD | amd | 16 | ALL | 5048 | 685 | 1515904.30 | 1520179.30 | 20 | 24938.70 |
| Pfizer | pfizer | 17 | members | 2148 | 526 | 147132.75 |  | 9 | 760.00 |
| Pfizer | pfizer | 17 | candidates | 2720 | 671 | 147142.94 |  | 6 | 532.50 |
| Pfizer | pfizer | 17 | party | 1309 | 253 | 54062.32 |  | 10 | 1395.00 |
| Pfizer | pfizer | 17 | joint_other | 253 | 60 | 5749.83 |  | 6 | 149.10 |
| Pfizer | pfizer | 17 | company_pac | 17558 | 1545 | 802603.41 | 802603.41 | 0 | 0.00 |
| Pfizer | pfizer | 17 | other_pacs | 629 | 179 | 23105.05 |  | 0 | 0.00 |
| Pfizer | pfizer | 17 | super_hybrid | 1135 | 267 | 34067.01 |  | 1 | 3.00 |
| Pfizer | pfizer | 17 | conduit_self | 2330 | 421 | 10162.60 |  | 9 | 581.24 |
| Pfizer | pfizer | 17 | not_mapped | 87 | 13 | 1171.13 |  | 0 | 0.00 |
| Pfizer | pfizer | 17 | not_in_master | 0 | 0 | 0.00 |  | 0 | 0.00 |
| Pfizer | pfizer | 17 | ALL | 28169 | 2726 | 1225197.04 | 1218442.04 | 41 | 3420.84 |
| Intel | intel | 18 | members | 3465 | 684 | 192385.30 |  | 10 | 6279.32 |
| Intel | intel | 18 | candidates | 3570 | 904 | 213397.03 |  | 8 | 775.00 |
| Intel | intel | 18 | party | 2375 | 389 | 139909.45 |  | 9 | 391.00 |
| Intel | intel | 18 | joint_other | 545 | 139 | 19701.45 |  | 4 | 77.00 |
| Intel | intel | 18 | company_pac | 2892 | 137 | 331783.30 | 331783.30 | 1 | 100.00 |
| Intel | intel | 18 | other_pacs | 875 | 183 | 22464.35 |  | 2 | 15.00 |
| Intel | intel | 18 | super_hybrid | 2091 | 340 | 52439.75 |  | 4 | 142.82 |
| Intel | intel | 18 | conduit_self | 3642 | 548 | 15043.58 |  | 9 | 220.00 |
| Intel | intel | 18 | not_mapped | 90 | 15 | 1640.22 |  | 0 | 0.00 |
| Intel | intel | 18 | not_in_master | 1 | 1 | 31.23 |  | 0 | 0.00 |
| Intel | intel | 18 | ALL | 19546 | 1756 | 988795.66 | 985600.66 | 47 | 8000.14 |
| Broadcom | broadcom | 19 | members | 1750 | 334 | 243991.30 |  | 10 | 425.00 |
| Broadcom | broadcom | 19 | candidates | 2088 | 447 | 241817.42 |  | 23 | 6110.00 |
| Broadcom | broadcom | 19 | party | 773 | 175 | 147604.56 |  | 0 | 0.00 |
| Broadcom | broadcom | 19 | joint_other | 419 | 74 | 19215.67 |  | 2 | 1005.00 |
| Broadcom | broadcom | 19 | company_pac | 33 | 33 | 152500.00 | 152500.00 | 0 | 0.00 |
| Broadcom | broadcom | 19 | other_pacs | 611 | 101 | 41265.98 |  | 0 | 0.00 |
| Broadcom | broadcom | 19 | super_hybrid | 1000 | 156 | 49295.03 |  | 2 | 50.00 |
| Broadcom | broadcom | 19 | conduit_self | 1952 | 227 | 14420.50 |  | 5 | 7059.00 |
| Broadcom | broadcom | 19 | not_mapped | 12 | 2 | 585.00 |  | 0 | 0.00 |
| Broadcom | broadcom | 19 | not_in_master | 5 | 1 | 73.75 |  | 0 | 0.00 |
| Broadcom | broadcom | 19 | ALL | 8643 | 770 | 910769.21 | 910334.21 | 42 | 14649.00 |
| Qualcomm | qualcomm | 20 | members | 1228 | 218 | 137431.54 |  | 3 | 1089.30 |
| Qualcomm | qualcomm | 20 | candidates | 1244 | 308 | 116679.99 |  | 8 | 840.00 |
| Qualcomm | qualcomm | 20 | party | 596 | 99 | 111403.26 |  | 0 | 0.00 |
| Qualcomm | qualcomm | 20 | joint_other | 188 | 36 | 128527.78 |  | 2 | 4.70 |
| Qualcomm | qualcomm | 20 | company_pac | 1726 | 69 | 226542.81 | 226542.81 | 0 | 0.00 |
| Qualcomm | qualcomm | 20 | other_pacs | 279 | 54 | 5501.13 |  | 2 | 750.00 |
| Qualcomm | qualcomm | 20 | super_hybrid | 487 | 108 | 34601.12 |  | 3 | 130.00 |
| Qualcomm | qualcomm | 20 | conduit_self | 1064 | 148 | 3876.75 |  | 0 | 0.00 |
| Qualcomm | qualcomm | 20 | not_mapped | 0 | 0 | 0.00 |  | 0 | 0.00 |
| Qualcomm | qualcomm | 20 | not_in_master | 5 | 1 | 4.99 |  | 0 | 0.00 |
| Qualcomm | qualcomm | 20 | ALL | 6817 | 593 | 764569.37 | 764499.37 | 18 | 2814.00 |
| Micron | micron | 21 | members | 412 | 95 | 26299.71 |  | 0 | 0.00 |
| Micron | micron | 21 | candidates | 578 | 180 | 40414.19 |  | 1 | 3500.00 |
| Micron | micron | 21 | party | 290 | 66 | 18042.39 |  | 1 | 1.00 |
| Micron | micron | 21 | joint_other | 97 | 20 | 1424.95 |  | 0 | 0.00 |
| Micron | micron | 21 | company_pac | 1199 | 135 | 161089.62 | 161089.62 | 0 | 0.00 |
| Micron | micron | 21 | other_pacs | 138 | 40 | 2351.00 |  | 0 | 0.00 |
| Micron | micron | 21 | super_hybrid | 147 | 47 | 5798.98 |  | 0 | 0.00 |
| Micron | micron | 21 | conduit_self | 320 | 93 | 1470.50 |  | 1 | 27.50 |
| Micron | micron | 21 | not_mapped | 33 | 2 | 125.00 |  | 0 | 0.00 |
| Micron | micron | 21 | not_in_master | 0 | 0 | 0.00 |  | 0 | 0.00 |
| Micron | micron | 21 | ALL | 3214 | 438 | 257016.34 | 257016.34 | 3 | 3528.50 |
