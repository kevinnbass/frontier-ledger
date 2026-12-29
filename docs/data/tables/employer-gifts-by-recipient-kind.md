# Gifts by employer and kind of committee

Table `employer-gifts-by-recipient-kind` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One employer and one kind of receiving committee.

Note: Personal gifts dated Jan. 1, 2025 or later, in filings received through Dec. 9, 2026, after matched refunds. Each is the giver’s own money. The employer match is that of WG2, the source of giving-by-employer. A gift that two reports print counts once, and refunds the study missed or took off twice are corrected, as in counted_once_usd there. The nine kinds of one employer add up to its counted_once_usd in giving-by-employer. The kinds differ from the categories there. All joint fundraising committees stand together here, also those tied to a member.

- Rows: 189
- CSV: [employer-gifts-by-recipient-kind.csv](employer-gifts-by-recipient-kind.csv)
- Key: `employer_key`, `kind`
- Shown on the site at: `#/analysis/employers-by-member`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| employer_key | employers-member-reach | employer_key | 189 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| employer | string | Company the giver’s filing names, as in giving-by-employer. |
| employer_key | id | Short key of the employer in the study. |
| kind | id | Kind of receiving committee. |
| kind_name | string | The kind in words. |
| assigned_to_member | boolean | True for a member’s own campaign committee or leadership PAC. |
| net_usd | usd | Gifts minus matched refunds. |
| gifts | integer | Gift lines counted. |
| refunds | integer | Refund lines counted. |
| first_date | date | Date of the first counted line. Blank if there is none. |
| last_date | date | Date of the last counted line. Blank if there is none. |

## Rows

All 189 rows.

| employer | employer_key | kind | kind_name | assigned_to_member | net_usd | gifts | refunds | first_date | last_date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OpenAI | openai | campaign | Members’ own campaign committees | true | 207198.05 | 206 | 3 | 2025-01-26 | 2026-11-01 |
| OpenAI | openai | leadership | Members’ leadership PACs | true | 18000.00 | 7 | 0 | 2025-11-16 | 2026-11-14 |
| OpenAI | openai | joint | Joint fundraising committees | false | 137432.53 | 60 | 1 | 2025-01-30 | 2026-10-26 |
| OpenAI | openai | other_candidate | Other candidates’ committees | false | 455874.31 | 413 | 19 | 2025-01-27 | 2026-11-05 |
| OpenAI | openai | party | Party committees | false | 86301.37 | 60 | 0 | 2025-01-31 | 2026-11-20 |
| OpenAI | openai | company_pac | The employer’s own PAC | false | 0.00 | 0 | 0 |  |  |
| OpenAI | openai | other_pac | Other PACs | false | 44116.00 | 43 | 0 | 2025-01-02 | 2026-10-27 |
| OpenAI | openai | super_hybrid | Super PACs and hybrid PACs | false | 25576935.00 | 43 | 4 | 2025-02-08 | 2026-10-28 |
| OpenAI | openai | not_mapped | Committee not identified | false | 1033.76 | 77 | 0 | 2025-01-02 | 2026-10-31 |
| Anthropic | anthropic | campaign | Members’ own campaign committees | true | 2373680.06 | 678 | 46 | 2025-01-28 | 2026-11-13 |
| Anthropic | anthropic | leadership | Members’ leadership PACs | true | 826500.00 | 171 | 2 | 2025-07-12 | 2026-11-22 |
| Anthropic | anthropic | joint | Joint fundraising committees | false | 4755266.45 | 437 | 10 | 2025-03-09 | 2026-11-22 |
| Anthropic | anthropic | other_candidate | Other candidates’ committees | false | 2223328.52 | 849 | 48 | 2025-01-27 | 2026-11-13 |
| Anthropic | anthropic | party | Party committees | false | 935119.11 | 89 | 0 | 2025-01-09 | 2026-11-12 |
| Anthropic | anthropic | company_pac | The employer’s own PAC | false | 426860.33 | 576 | 0 | 2026-04-30 | 2026-11-23 |
| Anthropic | anthropic | other_pac | Other PACs | false | 379718.70 | 112 | 3 | 2025-02-25 | 2026-10-31 |
| Anthropic | anthropic | super_hybrid | Super PACs and hybrid PACs | false | 5503977.30 | 54 | 4 | 2025-07-02 | 2026-11-20 |
| Anthropic | anthropic | not_mapped | Committee not identified | false | 20211.01 | 63 | 1 | 2025-01-28 | 2026-11-04 |
| Google | google | campaign | Members’ own campaign committees | true | 1609294.19 | 11017 | 54 | 2025-01-01 | 2026-11-23 |
| Google | google | leadership | Members’ leadership PACs | true | 88250.00 | 208 | 1 | 2025-01-01 | 2026-11-18 |
| Google | google | joint | Joint fundraising committees | false | 715269.80 | 1851 | 13 | 2025-01-01 | 2026-11-20 |
| Google | google | other_candidate | Other candidates’ committees | false | 2926290.46 | 15445 | 120 | 2025-01-02 | 2026-11-23 |
| Google | google | party | Party committees | false | 958207.12 | 5794 | 11 | 2025-01-01 | 2026-11-23 |
| Google | google | company_pac | The employer’s own PAC | false | 1366828.00 | 11194 | 1 | 2025-01-03 | 2026-11-23 |
| Google | google | other_pac | Other PACs | false | 266474.36 | 2437 | 11 | 2025-01-01 | 2026-11-23 |
| Google | google | super_hybrid | Super PACs and hybrid PACs | false | 2288438.19 | 6226 | 13 | 2025-01-01 | 2026-11-23 |
| Google | google | not_mapped | Committee not identified | false | 78029.98 | 9862 | 17 | 2025-01-01 | 2026-11-23 |
| JPMorgan Chase | jpmorgan_chase | campaign | Members’ own campaign committees | true | 555427.71 | 3624 | 19 | 2025-01-01 | 2026-11-23 |
| JPMorgan Chase | jpmorgan_chase | leadership | Members’ leadership PACs | true | 18085.45 | 106 | 1 | 2025-01-03 | 2026-11-21 |
| JPMorgan Chase | jpmorgan_chase | joint | Joint fundraising committees | false | 1231108.00 | 947 | 14 | 2025-01-01 | 2026-11-23 |
| JPMorgan Chase | jpmorgan_chase | other_candidate | Other candidates’ committees | false | 476673.48 | 5577 | 29 | 2025-01-25 | 2026-11-23 |
| JPMorgan Chase | jpmorgan_chase | party | Party committees | false | 1140316.60 | 2062 | 20 | 2025-01-01 | 2026-11-23 |
| JPMorgan Chase | jpmorgan_chase | company_pac | The employer’s own PAC | false | 1551508.37 | 19044 | 4 | 2025-01-15 | 2026-11-13 |
| JPMorgan Chase | jpmorgan_chase | other_pac | Other PACs | false | 108674.88 | 994 | 6 | 2025-01-02 | 2026-11-22 |
| JPMorgan Chase | jpmorgan_chase | super_hybrid | Super PACs and hybrid PACs | false | 571823.77 | 2032 | 3 | 2025-01-03 | 2026-11-23 |
| JPMorgan Chase | jpmorgan_chase | not_mapped | Committee not identified | false | 18363.92 | 3486 | 12 | 2025-01-02 | 2026-11-23 |
| Boeing | boeing | campaign | Members’ own campaign committees | true | 329079.70 | 8973 | 35 | 2025-01-01 | 2026-11-23 |
| Boeing | boeing | leadership | Members’ leadership PACs | true | 5974.54 | 443 | 3 | 2025-01-01 | 2026-11-21 |
| Boeing | boeing | joint | Joint fundraising committees | false | 163373.98 | 5427 | 63 | 2025-01-01 | 2026-11-23 |
| Boeing | boeing | other_candidate | Other candidates’ committees | false | 367901.17 | 9973 | 23 | 2025-01-02 | 2026-11-23 |
| Boeing | boeing | party | Party committees | false | 221669.65 | 6603 | 44 | 2025-01-01 | 2026-11-23 |
| Boeing | boeing | company_pac | The employer’s own PAC | false | 3594503.98 | 55726 | 3 | 2025-01-16 | 2026-11-19 |
| Boeing | boeing | other_pac | Other PACs | false | 87356.98 | 3574 | 5 | 2025-01-01 | 2026-11-23 |
| Boeing | boeing | super_hybrid | Super PACs and hybrid PACs | false | 107981.26 | 6097 | 26 | 2025-01-01 | 2026-11-23 |
| Boeing | boeing | not_mapped | Committee not identified | false | 31685.31 | 8381 | 34 | 2025-01-01 | 2026-11-23 |
| Microsoft | microsoft | campaign | Members’ own campaign committees | true | 824542.41 | 8186 | 22 | 2025-01-01 | 2026-11-23 |
| Microsoft | microsoft | leadership | Members’ leadership PACs | true | 86705.00 | 198 | 1 | 2025-01-04 | 2026-11-08 |
| Microsoft | microsoft | joint | Joint fundraising committees | false | 727659.09 | 1505 | 7 | 2025-01-01 | 2026-11-21 |
| Microsoft | microsoft | other_candidate | Other candidates’ committees | false | 931704.84 | 8821 | 38 | 2025-01-01 | 2026-11-23 |
| Microsoft | microsoft | party | Party committees | false | 479012.06 | 4549 | 7 | 2025-01-01 | 2026-11-23 |
| Microsoft | microsoft | company_pac | The employer’s own PAC | false | 846898.69 | 21094 | 7 | 2025-01-15 | 2026-11-20 |
| Microsoft | microsoft | other_pac | Other PACs | false | 83071.51 | 1885 | 7 | 2025-01-01 | 2026-11-23 |
| Microsoft | microsoft | super_hybrid | Super PACs and hybrid PACs | false | 725006.86 | 3856 | 8 | 2025-01-01 | 2026-11-23 |
| Microsoft | microsoft | not_mapped | Committee not identified | false | 53675.08 | 8216 | 12 | 2025-01-01 | 2026-11-23 |
| Lockheed Martin | lockheed_martin | campaign | Members’ own campaign committees | true | 306890.88 | 4842 | 16 | 2025-01-01 | 2026-11-23 |
| Lockheed Martin | lockheed_martin | leadership | Members’ leadership PACs | true | 78620.01 | 420 | 1 | 2025-01-01 | 2026-11-20 |
| Lockheed Martin | lockheed_martin | joint | Joint fundraising committees | false | 78039.43 | 2059 | 19 | 2025-01-01 | 2026-11-19 |
| Lockheed Martin | lockheed_martin | other_candidate | Other candidates’ committees | false | 333461.29 | 6489 | 8 | 2025-01-12 | 2026-11-23 |
| Lockheed Martin | lockheed_martin | party | Party committees | false | 164833.54 | 3633 | 20 | 2025-01-01 | 2026-11-23 |
| Lockheed Martin | lockheed_martin | company_pac | The employer’s own PAC | false | 3327574.71 | 27864 | 1 | 2025-01-29 | 2026-11-23 |
| Lockheed Martin | lockheed_martin | other_pac | Other PACs | false | 39801.77 | 1500 | 7 | 2025-01-04 | 2026-11-23 |
| Lockheed Martin | lockheed_martin | super_hybrid | Super PACs and hybrid PACs | false | 69941.16 | 3011 | 5 | 2025-01-01 | 2026-11-23 |
| Lockheed Martin | lockheed_martin | not_mapped | Committee not identified | false | 25064.47 | 5618 | 5 | 2025-01-01 | 2026-11-23 |
| Amazon | amazon | campaign | Members’ own campaign committees | true | 661563.41 | 16046 | 90 | 2025-01-01 | 2026-11-23 |
| Amazon | amazon | leadership | Members’ leadership PACs | true | 16807.26 | 782 | 0 | 2025-01-01 | 2026-11-23 |
| Amazon | amazon | joint | Joint fundraising committees | false | 393546.75 | 11002 | 133 | 2025-01-01 | 2026-11-23 |
| Amazon | amazon | other_candidate | Other candidates’ committees | false | 1040749.74 | 18813 | 44 | 2025-01-01 | 2026-11-23 |
| Amazon | amazon | party | Party committees | false | 397075.64 | 10479 | 43 | 2025-01-01 | 2026-11-23 |
| Amazon | amazon | company_pac | The employer’s own PAC | false | 1071225.16 | 10094 | 2 | 2025-01-17 | 2026-11-20 |
| Amazon | amazon | other_pac | Other PACs | false | 110360.64 | 4736 | 27 | 2025-01-01 | 2026-11-23 |
| Amazon | amazon | super_hybrid | Super PACs and hybrid PACs | false | 397441.69 | 8593 | 32 | 2025-01-01 | 2026-11-23 |
| Amazon | amazon | not_mapped | Committee not identified | false | 55632.47 | 12684 | 51 | 2025-01-01 | 2026-11-23 |
| Goldman Sachs | goldman_sachs | campaign | Members’ own campaign committees | true | 488249.65 | 343 | 35 | 2025-01-02 | 2026-11-22 |
| Goldman Sachs | goldman_sachs | leadership | Members’ leadership PACs | true | 17435.00 | 39 | 0 | 2026-01-16 | 2026-10-19 |
| Goldman Sachs | goldman_sachs | joint | Joint fundraising committees | false | 524730.84 | 86 | 0 | 2025-01-06 | 2026-11-03 |
| Goldman Sachs | goldman_sachs | other_candidate | Other candidates’ committees | false | 214423.69 | 410 | 5 | 2025-03-07 | 2026-11-21 |
| Goldman Sachs | goldman_sachs | party | Party committees | false | 695504.23 | 116 | 1 | 2025-01-07 | 2026-11-13 |
| Goldman Sachs | goldman_sachs | company_pac | The employer’s own PAC | false | 1103284.01 | 1571 | 0 | 2025-03-05 | 2026-11-23 |
| Goldman Sachs | goldman_sachs | other_pac | Other PACs | false | 61717.00 | 30 | 0 | 2025-01-28 | 2026-10-25 |
| Goldman Sachs | goldman_sachs | super_hybrid | Super PACs and hybrid PACs | false | 42410.00 | 76 | 2 | 2025-01-17 | 2026-11-03 |
| Goldman Sachs | goldman_sachs | not_mapped | Committee not identified | false | 2466.08 | 151 | 3 | 2025-01-29 | 2026-11-15 |
| Walmart | walmart | campaign | Members’ own campaign committees | true | 260310.27 | 18558 | 58 | 2025-01-01 | 2026-11-23 |
| Walmart | walmart | leadership | Members’ leadership PACs | true | 13797.32 | 1563 | 2 | 2025-01-01 | 2026-11-23 |
| Walmart | walmart | joint | Joint fundraising committees | false | 244441.89 | 22840 | 180 | 2025-01-01 | 2026-11-23 |
| Walmart | walmart | other_candidate | Other candidates’ committees | false | 312046.36 | 15569 | 25 | 2025-01-03 | 2026-11-23 |
| Walmart | walmart | party | Party committees | false | 293632.45 | 15091 | 123 | 2025-01-01 | 2026-11-23 |
| Walmart | walmart | company_pac | The employer’s own PAC | false | 701414.15 | 25454 | 0 | 2025-01-16 | 2026-11-19 |
| Walmart | walmart | other_pac | Other PACs | false | 96330.60 | 8533 | 18 | 2025-01-01 | 2026-11-23 |
| Walmart | walmart | super_hybrid | Super PACs and hybrid PACs | false | 992232.55 | 14045 | 45 | 2025-01-01 | 2026-11-23 |
| Walmart | walmart | not_mapped | Committee not identified | false | 45026.12 | 17420 | 35 | 2025-01-01 | 2026-11-23 |
| AT&T | att | campaign | Members’ own campaign committees | true | 432067.13 | 7398 | 23 | 2025-01-01 | 2026-11-23 |
| AT&T | att | leadership | Members’ leadership PACs | true | 46534.62 | 360 | 0 | 2025-01-02 | 2026-11-22 |
| AT&T | att | joint | Joint fundraising committees | false | 320518.77 | 2966 | 52 | 2025-01-01 | 2026-11-20 |
| AT&T | att | other_candidate | Other candidates’ committees | false | 371775.50 | 9698 | 15 | 2025-01-18 | 2026-11-23 |
| AT&T | att | party | Party committees | false | 166097.73 | 5831 | 42 | 2025-01-01 | 2026-11-23 |
| AT&T | att | company_pac | The employer’s own PAC | false | 1036627.02 | 9811 | 4 | 2025-01-31 | 2026-11-23 |
| AT&T | att | other_pac | Other PACs | false | 189688.46 | 6321 | 16 | 2025-01-02 | 2026-11-23 |
| AT&T | att | super_hybrid | Super PACs and hybrid PACs | false | 126259.06 | 5633 | 19 | 2025-01-01 | 2026-11-23 |
| AT&T | att | not_mapped | Committee not identified | false | 31959.62 | 8655 | 31 | 2025-01-01 | 2026-11-23 |
| Apple | apple | campaign | Members’ own campaign committees | true | 535241.24 | 8348 | 27 | 2025-01-02 | 2026-11-23 |
| Apple | apple | leadership | Members’ leadership PACs | true | 29491.16 | 309 | 0 | 2025-01-08 | 2026-11-17 |
| Apple | apple | joint | Joint fundraising committees | false | 433327.91 | 1974 | 14 | 2025-01-01 | 2026-11-20 |
| Apple | apple | other_candidate | Other candidates’ committees | false | 918820.83 | 12055 | 41 | 2025-01-06 | 2026-11-23 |
| Apple | apple | party | Party committees | false | 363797.12 | 3917 | 13 | 2025-01-01 | 2026-11-23 |
| Apple | apple | company_pac | The employer’s own PAC | false | 0.00 | 0 | 0 |  |  |
| Apple | apple | other_pac | Other PACs | false | 100664.96 | 2384 | 9 | 2025-01-01 | 2026-11-23 |
| Apple | apple | super_hybrid | Super PACs and hybrid PACs | false | 239654.17 | 5154 | 17 | 2025-01-01 | 2026-11-23 |
| Apple | apple | not_mapped | Committee not identified | false | 51140.95 | 8677 | 32 | 2025-01-01 | 2026-11-23 |
| Nvidia | nvidia | campaign | Members’ own campaign committees | true | 246236.66 | 1866 | 9 | 2025-01-01 | 2026-11-23 |
| Nvidia | nvidia | leadership | Members’ leadership PACs | true | 672.45 | 22 | 0 | 2025-02-01 | 2026-11-09 |
| Nvidia | nvidia | joint | Joint fundraising committees | false | 230154.28 | 374 | 0 | 2025-01-01 | 2026-11-17 |
| Nvidia | nvidia | other_candidate | Other candidates’ committees | false | 596950.78 | 2303 | 4 | 2025-01-15 | 2026-11-21 |
| Nvidia | nvidia | party | Party committees | false | 978653.08 | 774 | 1 | 2025-01-01 | 2026-11-22 |
| Nvidia | nvidia | company_pac | The employer’s own PAC | false | 257339.10 | 90 | 0 | 2026-08-27 | 2026-11-23 |
| Nvidia | nvidia | other_pac | Other PACs | false | 32590.11 | 348 | 1 | 2025-01-04 | 2026-11-20 |
| Nvidia | nvidia | super_hybrid | Super PACs and hybrid PACs | false | 131891.12 | 712 | 1 | 2025-01-01 | 2026-11-23 |
| Nvidia | nvidia | not_mapped | Committee not identified | false | 17552.44 | 1666 | 1 | 2025-01-05 | 2026-11-23 |
| Meta | meta | campaign | Members’ own campaign committees | true | 399186.57 | 3696 | 15 | 2025-01-01 | 2026-11-23 |
| Meta | meta | leadership | Members’ leadership PACs | true | 38335.35 | 107 | 1 | 2025-01-04 | 2026-11-12 |
| Meta | meta | joint | Joint fundraising committees | false | 255607.55 | 755 | 4 | 2025-01-02 | 2026-11-20 |
| Meta | meta | other_candidate | Other candidates’ committees | false | 727275.30 | 5395 | 23 | 2025-01-01 | 2026-11-22 |
| Meta | meta | party | Party committees | false | 147109.37 | 1627 | 2 | 2025-01-01 | 2026-11-23 |
| Meta | meta | company_pac | The employer’s own PAC | false | 391040.94 | 1850 | 0 | 2025-01-17 | 2026-11-20 |
| Meta | meta | other_pac | Other PACs | false | 75177.91 | 965 | 0 | 2025-01-01 | 2026-11-23 |
| Meta | meta | super_hybrid | Super PACs and hybrid PACs | false | 147772.69 | 1847 | 5 | 2025-01-02 | 2026-11-21 |
| Meta | meta | not_mapped | Committee not identified | false | 19365.62 | 3316 | 3 | 2025-01-02 | 2026-11-23 |
| Comcast | comcast | campaign | Members’ own campaign committees | true | 337616.20 | 2180 | 11 | 2025-01-02 | 2026-11-22 |
| Comcast | comcast | leadership | Members’ leadership PACs | true | 80449.50 | 144 | 1 | 2025-01-02 | 2026-11-06 |
| Comcast | comcast | joint | Joint fundraising committees | false | 556614.89 | 767 | 8 | 2025-01-01 | 2026-11-19 |
| Comcast | comcast | other_candidate | Other candidates’ committees | false | 186214.19 | 2682 | 9 | 2025-02-02 | 2026-11-23 |
| Comcast | comcast | party | Party committees | false | 104156.75 | 1452 | 7 | 2025-01-01 | 2026-11-23 |
| Comcast | comcast | company_pac | The employer’s own PAC | false | 451307.77 | 3532 | 0 | 2025-01-21 | 2026-11-23 |
| Comcast | comcast | other_pac | Other PACs | false | 233428.63 | 1486 | 0 | 2025-01-01 | 2026-11-23 |
| Comcast | comcast | super_hybrid | Super PACs and hybrid PACs | false | 47657.02 | 1486 | 1 | 2025-01-03 | 2026-11-23 |
| Comcast | comcast | not_mapped | Committee not identified | false | 12879.49 | 2643 | 7 | 2025-01-02 | 2026-11-23 |
| AMD | amd | campaign | Members’ own campaign committees | true | 95741.39 | 745 | 5 | 2025-01-03 | 2026-11-22 |
| AMD | amd | leadership | Members’ leadership PACs | true | 10095.50 | 8 | 0 | 2025-02-13 | 2026-11-04 |
| AMD | amd | joint | Joint fundraising committees | false | 35046.22 | 152 | 0 | 2025-01-02 | 2026-11-03 |
| AMD | amd | other_candidate | Other candidates’ committees | false | 205793.41 | 2253 | 7 | 2025-01-17 | 2026-11-22 |
| AMD | amd | party | Party committees | false | 564579.93 | 488 | 1 | 2025-01-03 | 2026-11-23 |
| AMD | amd | company_pac | The employer’s own PAC | false | 69400.00 | 22 | 0 | 2025-02-10 | 2026-10-26 |
| AMD | amd | other_pac | Other PACs | false | 13911.08 | 180 | 0 | 2025-01-06 | 2026-11-17 |
| AMD | amd | super_hybrid | Super PACs and hybrid PACs | false | 520460.51 | 297 | 0 | 2025-01-06 | 2026-11-21 |
| AMD | amd | not_mapped | Committee not identified | false | 5151.26 | 899 | 5 | 2025-01-03 | 2026-11-21 |
| Pfizer | pfizer | campaign | Members’ own campaign committees | true | 100350.06 | 2042 | 12 | 2025-01-04 | 2026-11-22 |
| Pfizer | pfizer | leadership | Members’ leadership PACs | true | 5197.50 | 67 | 1 | 2025-01-07 | 2026-11-23 |
| Pfizer | pfizer | joint | Joint fundraising committees | false | 47856.29 | 383 | 6 | 2025-01-01 | 2026-11-17 |
| Pfizer | pfizer | other_candidate | Other candidates’ committees | false | 139771.67 | 2629 | 6 | 2025-01-27 | 2026-11-22 |
| Pfizer | pfizer | party | Party committees | false | 54157.32 | 1309 | 9 | 2025-01-01 | 2026-11-23 |
| Pfizer | pfizer | company_pac | The employer’s own PAC | false | 802603.41 | 17558 | 0 | 2025-01-15 | 2026-11-13 |
| Pfizer | pfizer | other_pac | Other PACs | false | 23105.05 | 629 | 0 | 2025-01-06 | 2026-11-22 |
| Pfizer | pfizer | super_hybrid | Super PACs and hybrid PACs | false | 34067.01 | 1135 | 1 | 2025-01-01 | 2026-11-23 |
| Pfizer | pfizer | not_mapped | Committee not identified | false | 11333.73 | 2417 | 9 | 2025-01-01 | 2026-11-23 |
| Intel | intel | campaign | Members’ own campaign committees | true | 157240.22 | 3246 | 9 | 2025-01-01 | 2026-11-23 |
| Intel | intel | leadership | Members’ leadership PACs | true | 5783.00 | 78 | 1 | 2025-01-20 | 2026-11-16 |
| Intel | intel | joint | Joint fundraising committees | false | 66206.78 | 771 | 4 | 2025-01-02 | 2026-11-21 |
| Intel | intel | other_candidate | Other candidates’ committees | false | 193303.78 | 3476 | 8 | 2025-02-03 | 2026-11-21 |
| Intel | intel | party | Party committees | false | 139909.45 | 2375 | 9 | 2025-01-03 | 2026-11-23 |
| Intel | intel | company_pac | The employer’s own PAC | false | 331783.30 | 2892 | 1 | 2025-01-15 | 2026-11-13 |
| Intel | intel | other_pac | Other PACs | false | 22464.35 | 875 | 2 | 2025-01-01 | 2026-11-20 |
| Intel | intel | super_hybrid | Super PACs and hybrid PACs | false | 52439.75 | 2091 | 4 | 2025-01-02 | 2026-11-23 |
| Intel | intel | not_mapped | Committee not identified | false | 16470.03 | 3721 | 9 | 2025-01-01 | 2026-11-23 |
| Broadcom | broadcom | campaign | Members’ own campaign committees | true | 166070.34 | 1539 | 8 | 2025-01-01 | 2026-11-23 |
| Broadcom | broadcom | leadership | Members’ leadership PACs | true | 673.85 | 31 | 0 | 2025-01-15 | 2026-11-12 |
| Broadcom | broadcom | joint | Joint fundraising committees | false | 128022.83 | 663 | 3 | 2025-01-02 | 2026-11-20 |
| Broadcom | broadcom | other_candidate | Other candidates’ committees | false | 210252.37 | 2023 | 23 | 2025-01-10 | 2026-11-21 |
| Broadcom | broadcom | party | Party committees | false | 147604.56 | 773 | 0 | 2025-01-01 | 2026-11-23 |
| Broadcom | broadcom | company_pac | The employer’s own PAC | false | 152500.00 | 33 | 0 | 2026-01-30 | 2026-09-21 |
| Broadcom | broadcom | other_pac | Other PACs | false | 41115.98 | 609 | 0 | 2025-01-01 | 2026-11-22 |
| Broadcom | broadcom | super_hybrid | Super PACs and hybrid PACs | false | 49015.03 | 998 | 2 | 2025-01-02 | 2026-11-22 |
| Broadcom | broadcom | not_mapped | Committee not identified | false | 15079.25 | 1969 | 5 | 2025-01-01 | 2026-11-23 |
| Qualcomm | qualcomm | campaign | Members’ own campaign committees | true | 64697.73 | 1020 | 1 | 2025-01-02 | 2026-11-22 |
| Qualcomm | qualcomm | leadership | Members’ leadership PACs | true | 27142.00 | 99 | 0 | 2025-01-03 | 2026-11-20 |
| Qualcomm | qualcomm | joint | Joint fundraising committees | false | 177904.46 | 336 | 4 | 2025-01-04 | 2026-11-09 |
| Qualcomm | qualcomm | other_candidate | Other candidates’ committees | false | 113195.12 | 1205 | 5 | 2025-01-16 | 2026-11-23 |
| Qualcomm | qualcomm | party | Party committees | false | 111403.26 | 596 | 0 | 2025-01-02 | 2026-11-19 |
| Qualcomm | qualcomm | company_pac | The employer’s own PAC | false | 226542.81 | 1726 | 0 | 2025-01-28 | 2026-11-17 |
| Qualcomm | qualcomm | other_pac | Other PACs | false | 5501.13 | 279 | 2 | 2025-01-06 | 2026-11-23 |
| Qualcomm | qualcomm | super_hybrid | Super PACs and hybrid PACs | false | 34231.12 | 485 | 2 | 2025-01-04 | 2026-11-23 |
| Qualcomm | qualcomm | not_mapped | Committee not identified | false | 3881.74 | 1069 | 0 | 2025-01-03 | 2026-11-19 |
| Micron | micron | campaign | Members’ own campaign committees | true | 26103.79 | 390 | 0 | 2025-01-04 | 2026-11-17 |
| Micron | micron | leadership | Members’ leadership PACs | true | 143.00 | 16 | 0 | 2025-07-25 | 2026-10-24 |
| Micron | micron | joint | Joint fundraising committees | false | 1881.62 | 119 | 0 | 2025-01-05 | 2026-11-05 |
| Micron | micron | other_candidate | Other candidates’ committees | false | 40010.44 | 562 | 1 | 2025-01-17 | 2026-11-17 |
| Micron | micron | party | Party committees | false | 18042.39 | 290 | 1 | 2025-01-04 | 2026-11-23 |
| Micron | micron | company_pac | The employer’s own PAC | false | 161089.62 | 1199 | 0 | 2025-01-24 | 2026-11-13 |
| Micron | micron | other_pac | Other PACs | false | 2351.00 | 138 | 0 | 2025-01-01 | 2026-11-08 |
| Micron | micron | super_hybrid | Super PACs and hybrid PACs | false | 5798.98 | 147 | 0 | 2025-01-02 | 2026-11-14 |
| Micron | micron | not_mapped | Committee not identified | false | 1595.50 | 353 | 1 | 2025-01-05 | 2026-11-18 |
