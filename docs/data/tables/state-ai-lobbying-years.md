# Lobbying in two states by year

Table `state-ai-lobbying-years` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company or group in one state, with the lobbying total it reported there for each year since 2021.

Note: A total covers all the lobbying in the reports, not only AI. New York’s reports include lobbying of cities. Zero means no report or no spending reported. Rows must not be added, because some groups spend money that companies report paying them.

- Rows: 49
- CSV: [state-ai-lobbying-years.csv](state-ai-lobbying-years.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/california-ai-lobbying`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 17 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | State and company. |
| state | string | State the report was filed in. New York’s reports include city lobbying. |
| company | string | Company or group. |
| company_kind | string | Kind, as in the table of reports. |
| organization_id | id | Key of the organization on this site, where it has a page. |
| reports | integer | Reports added up. |
| first_period | string | Period of the first report since 2021. |
| last_period | string | Period of the newest report. |
| y2021_usd | usd | Total reported for 2021. |
| y2022_usd | usd | Total reported for 2022. |
| y2023_usd | usd | Total reported for 2023. |
| y2024_usd | usd | Total reported for 2024. |
| y2025_usd | usd | Total reported for 2025. |
| y2026_usd | usd | Total reported for 2026. California through the third quarter, New York through June. |
| total_usd | usd | Total of all years. New York’s sums include lobbying of cities. |
| inhouse_usd | usd | Part paid to own lobbyists. |
| firms_usd | usd | Part paid to lobbying firms. |
| other_usd | usd | All other payments, activity expenses included. |

## Rows

All 49 rows.

| row_key | state | company | company_kind | organization_id | reports | first_period | last_period | y2021_usd | y2022_usd | y2023_usd | y2024_usd | y2025_usd | y2026_usd | total_usd | inhouse_usd | firms_usd | other_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CA\|Google | California | Google | Technology company | google | 23 | 2021 Q1 | 2026 Q3 | 501913.00 | 498788.40 | 1596057.06 | 11879136.59 | 3503737.65 | 1914811.76 | 19894444.46 | 0.00 | 3327148.55 | 16567295.91 |
| CA\|Meta | California | Meta | Technology company | meta | 23 | 2021 Q1 | 2026 Q3 | 649698.36 | 972724.82 | 832417.41 | 762831.52 | 4622356.13 | 1768661.26 | 9608689.50 | 0.00 | 5608616.15 | 4000073.35 |
| CA\|Amazon | California | Amazon | Technology company | amazon | 23 | 2021 Q1 | 2026 Q3 | 815085.79 | 782514.67 | 853946.87 | 1882306.23 | 1724499.18 | 2857293.76 | 8915646.50 | 0.00 | 5408531.86 | 3507114.64 |
| CA\|TechNet | California | TechNet | Trade association |  | 23 | 2021 Q1 | 2026 Q3 | 284644.21 | 342643.88 | 373410.75 | 494485.55 | 932044.75 | 649875.58 | 3077104.72 | 995322.66 | 1058985.27 | 1022796.79 |
| CA\|Microsoft | California | Microsoft | Technology company | microsoft | 26 | 2021 Q1 | 2026 Q3 | 276500.00 | 467521.33 | 447979.15 | 463680.85 | 361442.34 | 251427.22 | 2268550.89 | 0.00 | 1407182.73 | 861368.16 |
| CA\|OpenAI | California | OpenAI | AI company | openai | 10 | 2024 Q2 | 2026 Q3 | 0.00 | 0.00 | 0.00 | 139875.29 | 155829.29 | 1845163.74 | 2140868.32 | 0.00 | 410412.84 | 1730455.48 |
| CA\|Parents and Kids Safe AI Coalition | California | Parents and Kids Safe AI Coalition | Policy group |  | 3 | 2026 Q1 | 2026 Q3 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1681385.60 | 1681385.60 | 0.00 | 0.00 | 1681385.60 |
| CA\|Apple | California | Apple | Technology company |  | 23 | 2021 Q1 | 2026 Q3 | 135108.25 | 183469.33 | 122000.00 | 147524.41 | 132000.00 | 797245.56 | 1517347.55 | 0.00 | 786844.36 | 730503.19 |
| CA\|Chamber of Progress | California | Chamber of Progress | Trade association |  | 21 | 2021 Q3 | 2026 Q3 | 997.30 | 11737.58 | 198475.81 | 415774.20 | 364299.38 | 437317.27 | 1428601.54 | 391457.26 | 555000.00 | 482144.28 |
| CA\|Oracle | California | Oracle | Technology company |  | 23 | 2021 Q1 | 2026 Q3 | 216000.00 | 198000.00 | 198000.00 | 198000.00 | 325000.00 | 225000.00 | 1360000.00 | 0.00 | 1310000.00 | 50000.00 |
| CA\|Andreessen Horowitz | California | Andreessen Horowitz | Investment firm |  | 16 | 2022 Q4 | 2026 Q3 | 0.00 | 0.00 | 76200.00 | 210493.34 | 297430.80 | 337848.24 | 921972.38 | 6072.00 | 819750.00 | 96150.38 |
| CA\|Economic Security Project Action | California | Economic Security Project Action | Policy group |  | 23 | 2021 Q1 | 2026 Q3 | 30788.18 | 56732.69 | 58387.88 | 253820.33 | 191070.50 | 261109.92 | 851909.50 | 59543.56 | 413120.00 | 379245.94 |
| CA\|SpaceX | California | SpaceX | Technology company |  | 23 | 2021 Q1 | 2026 Q3 | 144000.00 | 144000.00 | 108000.00 | 180000.00 | 144000.00 | 108000.00 | 828000.00 | 0.00 | 828000.00 | 0.00 |
| CA\|Salesforce | California | Salesforce | Technology company |  | 23 | 2021 Q1 | 2026 Q3 | 115600.00 | 112150.00 | 176958.00 | 141273.00 | 137027.19 | 105300.00 | 788308.19 | 0.00 | 693250.00 | 95058.19 |
| CA\|Center for AI Safety Action Fund | California | Center for AI Safety Action Fund | Policy group | caisaf | 4 | 2024 Q1 | 2024 Q4 | 0.00 | 0.00 | 0.00 | 742157.96 | 0.00 | 0.00 | 742157.96 | 0.00 | 19500.00 | 722657.96 |
| CA\|IBM | California | IBM | Technology company |  | 23 | 2021 Q1 | 2026 Q3 | 30240.00 | 123500.00 | 147292.18 | 196811.30 | 97014.38 | 50185.80 | 645043.66 | 0.00 | 629390.00 | 15653.66 |
| CA\|Secure AI Project | California | Secure AI Project | Policy group |  | 7 | 2025 Q1 | 2026 Q3 | 0.00 | 0.00 | 0.00 | 0.00 | 338185.04 | 278653.19 | 616838.23 | 0.00 | 270000.00 | 346838.23 |
| CA\|Intel | California | Intel | Technology company |  | 23 | 2021 Q1 | 2026 Q3 | 79200.00 | 132000.00 | 79200.00 | 113520.00 | 145200.00 | 61410.81 | 610530.81 | 0.00 | 607200.00 | 3330.81 |
| CA\|Encode | California | Encode | Policy group | encode | 7 | 2025 Q1 | 2026 Q3 | 0.00 | 0.00 | 0.00 | 0.00 | 332158.92 | 196890.47 | 529049.39 | 0.00 | 346500.00 | 182549.39 |
| CA\|AMD | California | AMD | Technology company |  | 23 | 2021 Q1 | 2026 Q3 | 75000.00 | 90000.00 | 97500.00 | 82500.00 | 82500.00 | 75000.00 | 502500.00 | 0.00 | 502500.00 | 0.00 |
| CA\|Anthropic | California | Anthropic | AI company | anthropic | 8 | 2024 Q3 | 2026 Q3 | 0.00 | 0.00 | 0.00 | 77605.10 | 203748.92 | 161110.36 | 442464.38 | 0.00 | 270000.00 | 172464.38 |
| CA\|Y Combinator | California | Y Combinator | Investment firm |  | 9 | 2024 Q3 | 2026 Q3 | 0.00 | 0.00 | 0.00 | 74572.58 | 132750.00 | 109200.00 | 316522.58 | 0.00 | 316522.58 | 0.00 |
| CA\|Fathom Action Fund (earlier Meridian Governance) | California | Fathom Action Fund (earlier Meridian Governance) | Policy group |  | 7 | 2025 Q1 | 2026 Q3 | 0.00 | 0.00 | 0.00 | 0.00 | 126000.00 | 90000.00 | 216000.00 | 0.00 | 216000.00 | 0.00 |
| CA\|Coalition for AI Nonprofit Integrity | California | Coalition for AI Nonprofit Integrity | Policy group |  | 4 | 2025 Q1 | 2025 Q4 | 0.00 | 0.00 | 0.00 | 0.00 | 138324.30 | 0.00 | 138324.30 | 0.00 | 85212.16 | 53112.14 |
| CA\|Fathom AI | California | Fathom AI | Policy group |  | 2 | 2026 Q2 | 2026 Q3 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 85000.00 | 85000.00 | 0.00 | 85000.00 | 0.00 |
| CA\|Center for AI Safety | California | Center for AI Safety | Policy group | cais | 1 | 2024 Q3 | 2024 Q3 | 0.00 | 0.00 | 0.00 | 36230.00 | 0.00 | 0.00 | 36230.00 | 0.00 | 0.00 | 36230.00 |
| CA\|Alliance for Trust in AI | California | Alliance for Trust in AI | Trade association |  | 8 | 2024 Q2 | 2026 Q1 | 0.00 | 0.00 | 0.00 | 15739.36 | 463.50 | 0.00 | 16202.86 | 0.00 | 15235.50 | 967.36 |
| CA\|Transparency Coalition Action Fund | California | Transparency Coalition Action Fund | Policy group |  | 2 | 2026 Q2 | 2026 Q3 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 8494.00 | 8494.00 | 8344.00 | 0.00 | 150.00 |
| CA\|Institute for Law & AI | California | Institute for Law & AI | Policy group |  | 1 | 2026 Q3 | 2026 Q3 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5006.68 | 5006.68 | 0.00 | 0.00 | 5006.68 |
| NY\|Amazon | New York | Amazon | Technology company | amazon | 11 | 2021 H1 | 2026 H1 | 644129.00 | 810412.00 | 805290.00 | 863226.00 | 955599.00 | 598528.00 | 4677184.00 | 99032.00 | 4577424.00 | 728.00 |
| NY\|Google | New York | Google | Technology company | google | 28 | 2021 H1 | 2026 H1 | 611557.00 | 766811.00 | 475476.00 | 513548.00 | 1160227.00 | 615233.00 | 4142852.00 | 88716.00 | 3877523.00 | 176613.00 |
| NY\|Microsoft | New York | Microsoft | Technology company | microsoft | 11 | 2021 H1 | 2026 H1 | 344560.00 | 458726.00 | 434402.00 | 494846.00 | 520115.00 | 223418.00 | 2476067.00 | 668317.00 | 1807750.00 | 0.00 |
| NY\|Salesforce | New York | Salesforce | Technology company |  | 11 | 2021 H1 | 2026 H1 | 315567.00 | 397265.00 | 443332.00 | 370247.00 | 312064.00 | 126003.00 | 1964478.00 | 156135.00 | 1807666.00 | 677.00 |
| NY\|IBM | New York | IBM | Technology company |  | 11 | 2021 H1 | 2026 H1 | 219002.00 | 271600.00 | 343000.00 | 429831.00 | 406858.00 | 212897.00 | 1883188.00 | 8353.00 | 1874335.00 | 500.00 |
| NY\|Meta | New York | Meta | Technology company | meta | 11 | 2021 H1 | 2026 H1 | 220589.00 | 219644.00 | 240541.00 | 360903.00 | 506565.00 | 202752.00 | 1750994.00 | 247958.00 | 1406900.00 | 96136.00 |
| NY\|Tech:NYC | New York | Tech:NYC | Trade association |  | 11 | 2021 H1 | 2026 H1 | 92000.00 | 89404.00 | 78467.00 | 1172704.00 | 151573.00 | 95027.00 | 1679175.00 | 54097.00 | 876000.00 | 749078.00 |
| NY\|Oracle | New York | Oracle | Technology company |  | 11 | 2021 H1 | 2026 H1 | 254500.00 | 207000.00 | 232500.00 | 322500.00 | 345000.00 | 177500.00 | 1539000.00 | 0.00 | 1539000.00 | 0.00 |
| NY\|Apple | New York | Apple | Technology company |  | 11 | 2021 H1 | 2026 H1 | 113678.00 | 113116.00 | 111397.00 | 113341.00 | 117921.00 | 63956.00 | 633409.00 | 15267.00 | 603000.00 | 15142.00 |
| NY\|Secure AI Project | New York | Secure AI Project | Policy group |  | 3 | 2025 H1 | 2026 H1 | 0.00 | 0.00 | 0.00 | 0.00 | 444141.00 | 84052.00 | 528193.00 | 105224.00 | 142500.00 | 280469.00 |
| NY\|TechNet | New York | TechNet | Trade association |  | 11 | 2021 H1 | 2026 H1 | 55042.00 | 66586.00 | 101985.00 | 110407.00 | 121533.00 | 56388.00 | 511941.00 | 111500.00 | 399000.00 | 1441.00 |
| NY\|Chamber of Progress | New York | Chamber of Progress | Trade association |  | 5 | 2021 H2 | 2026 H1 | 27000.00 | 65594.00 | 0.00 | 0.00 | 37468.00 | 187000.00 | 317062.00 | 15760.00 | 182000.00 | 119302.00 |
| NY\|Andreessen Horowitz | New York | Andreessen Horowitz | Investment firm |  | 3 | 2025 H1 | 2026 H1 | 0.00 | 0.00 | 0.00 | 0.00 | 145264.00 | 120000.00 | 265264.00 | 264.00 | 265000.00 | 0.00 |
| NY\|OpenAI | New York | OpenAI | AI company | openai | 4 | 2024 H2 | 2026 H1 | 0.00 | 0.00 | 0.00 | 14713.00 | 151722.00 | 78365.00 | 244800.00 | 5384.00 | 224790.00 | 14626.00 |
| NY\|Future of Life Institute | New York | Future of Life Institute | Policy group | fli | 1 | 2025 H2 | 2025 H2 | 0.00 | 0.00 | 0.00 | 0.00 | 204085.00 | 0.00 | 204085.00 | 902.00 | 191590.00 | 11593.00 |
| NY\|Intel | New York | Intel | Technology company |  | 6 | 2021 H1 | 2024 H1 | 33000.00 | 90000.00 | 0.00 | 13750.00 | 0.00 | 0.00 | 136750.00 | 0.00 | 136750.00 | 0.00 |
| NY\|Anthropic | New York | Anthropic | AI company | anthropic | 3 | 2025 H1 | 2026 H1 | 0.00 | 0.00 | 0.00 | 0.00 | 53156.00 | 77738.00 | 130894.00 | 17711.00 | 102500.00 | 10683.00 |
| NY\|Databricks | New York | Databricks | Technology company |  | 6 | 2023 H2 | 2026 H1 | 0.00 | 0.00 | 17500.00 | 31500.00 | 42000.00 | 16452.00 | 107452.00 | 0.00 | 107452.00 | 0.00 |
| NY\|Encode | New York | Encode | Policy group | encode | 3 | 2025 H1 | 2026 H1 | 0.00 | 0.00 | 0.00 | 0.00 | 37473.00 | 1133.00 | 38606.00 | 38274.00 | 0.00 | 332.00 |
| NY\|Institute for Law & AI | New York | Institute for Law & AI | Policy group |  | 1 | 2025 H2 | 2025 H2 | 0.00 | 0.00 | 0.00 | 0.00 | 5248.00 | 0.00 | 5248.00 | 5248.00 | 0.00 | 0.00 |
