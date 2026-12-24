# Contract money by company and agency

Table `ai-contracts-by-agency` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company and one agency, or one company and all agencies together.

Note: Obligations are money legally committed, net of cancellations. Rows for all agencies repeat the rows of single agencies, so do not add both. For large companies the total covers contracts of every kind. It is not an AI total. A zero for a company means the search found no contract under its name.

- Rows: 56
- CSV: [ai-contracts-by-agency.csv](ai-contracts-by-agency.csv)
- Key: `company`, `agency`
- Shown on the site at: `#/analysis/ai-federal-contracts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Company that received the contracts. This site chose the AI-first companies and used no formula. Others that sell AI are not here. Dataminr, for example, had about $407 million in the same records. |
| scope | string | AI-first company, or a large company whose contracts of every kind are counted. |
| agency | string | Agency that made the awards, or All agencies. |
| actions | integer | Contract actions behind the row: awards, changes and cancellations. Blank for large companies. |
| latest_action | date | Date of the latest contract action in the row. Blank for large companies and where no contract was found. |
| fy2021_usd | usd | Net obligations in fiscal 2021, from Oct. 1, 2020 through Sept. 30, 2021. |
| fy2022_usd | usd | Net obligations in fiscal 2022. |
| fy2023_usd | usd | Net obligations in fiscal 2023. |
| fy2024_usd | usd | Net obligations in fiscal 2024. |
| fy2025_usd | usd | Net obligations in fiscal 2025. |
| fy2026_usd | usd | Net obligations in fiscal 2026, which ended Sept. 30, 2026. |
| fy2027_usd | usd | Net obligations in fiscal 2027 so far, from Oct. 1, 2026. |
| total_usd | usd | Sum of the seven fiscal years. Do not add the row for all agencies to the rows of single agencies. Defense Department agreements announced in June and July 2025 with Anthropic, Google, OpenAI and xAI, each with a ceiling of $200 million, were not found in these records and are not counted. The notice for OpenAI’s says $1,999,998 was committed at signing. |

## Rows

All 56 rows.

| company | scope | agency | actions | latest_action | fy2021_usd | fy2022_usd | fy2023_usd | fy2024_usd | fy2025_usd | fy2026_usd | fy2027_usd | total_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anduril | AI-first company | All agencies | 970 | 2026-12-18 | 53500322.27 | 217392839.99 | 240228006.32 | 662107250.45 | 613304576.58 | 1347808322.22 | 12691600.40 | 3147032918.23 |
| Anduril | AI-first company | Department of Commerce | 4 | 2026-08-24 | 0.00 | 0.00 | 0.00 | 505000.00 | -14513.00 | -24000.00 | 0.00 | 466487.00 |
| Anduril | AI-first company | Department of Defense | 862 | 2026-09-23 | 13862724.97 | 118095353.76 | 165157933.90 | 586143753.47 | 464825203.62 | 875549587.13 | 0.00 | 2223634556.85 |
| Anduril | AI-first company | Department of Energy | 16 | 2026-11-19 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 40047539.40 | 2691600.40 | 42739139.80 |
| Anduril | AI-first company | Department of Homeland Security | 72 | 2026-12-18 | 39637597.30 | 99297486.23 | 75070072.42 | 75458496.98 | 148493885.96 | 431237442.69 | 10000000.00 | 879194981.58 |
| Anduril | AI-first company | General Services Administration | 14 | 2026-07-29 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Anduril | AI-first company | National Aeronautics and Space Administration | 2 | 2026-08-17 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 997753.00 | 0.00 | 997753.00 |
| Anthropic | AI-first company | All agencies | 6 | 2026-12-15 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 18960.00 | 9114000.00 | 9132960.00 |
| Anthropic | AI-first company | Department of Health and Human Services | 4 | 2026-12-15 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 9000000.00 | 9000000.00 |
| Anthropic | AI-first company | Department of State | 1 | 2026-02-11 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 18960.00 | 0.00 | 18960.00 |
| Anthropic | AI-first company | Smithsonian Institution | 1 | 2026-10-09 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 114000.00 | 114000.00 |
| C3.ai | AI-first company | All agencies | 17 | 2026-08-06 | 0.00 | 0.00 | 2000.00 | 0.00 | 0.00 | 1125500.00 | 0.00 | 1127500.00 |
| C3.ai | AI-first company | Department of Defense | 12 | 2026-08-06 | 0.00 | 0.00 | 2000.00 | 0.00 | 0.00 | 500.00 | 0.00 | 2500.00 |
| C3.ai | AI-first company | Department of Energy | 5 | 2026-07-03 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1125000.00 | 0.00 | 1125000.00 |
| Cohere | AI-first company | All agencies | 0 |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Databricks | AI-first company | All agencies | 42 | 2026-12-09 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 85096777.17 | 0.00 | 85096777.17 |
| Databricks | AI-first company | Department of Homeland Security | 7 | 2026-12-09 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 63437042.43 | 0.00 | 63437042.43 |
| Databricks | AI-first company | Department of the Treasury | 4 | 2026-08-14 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 19835734.74 | 0.00 | 19835734.74 |
| Databricks | AI-first company | General Services Administration | 31 | 2026-10-22 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1824000.00 | 0.00 | 1824000.00 |
| OpenAI | AI-first company | All agencies | 1 | 2026-09-23 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 30000.00 | 0.00 | 30000.00 |
| OpenAI | AI-first company | Department of Defense | 1 | 2026-09-23 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 30000.00 | 0.00 | 30000.00 |
| Palantir | AI-first company | All agencies | 1291 | 2026-12-17 | 228912825.77 | 376769754.43 | 348059526.70 | 541197885.14 | 1020566208.97 | 2645475209.50 | 23301028.07 | 5184282438.58 |
| Palantir | AI-first company | Department of Agriculture | 20 | 2026-11-20 | 2030621.76 | 2220992.55 | 3278608.05 | 2770952.61 | 2538277.20 | 134968532.90 | 0.00 | 147807985.07 |
| Palantir | AI-first company | Department of Commerce | 5 | 2025-02-06 | 750000.00 | -35108.50 | 0.00 | 0.00 | -5684.00 | 0.00 | 0.00 | 709207.50 |
| Palantir | AI-first company | Department of Defense | 595 | 2026-09-23 | 75648347.87 | 190417044.37 | 151952579.26 | 315702783.38 | 716033607.98 | 1984190161.17 | 0.00 | 3433944524.03 |
| Palantir | AI-first company | Department of Energy | 33 | 2026-08-27 | 8077653.58 | 17927212.76 | 19356283.74 | 24060574.20 | 21546064.33 | 12337500.00 | 0.00 | 103305288.61 |
| Palantir | AI-first company | Department of Health and Human Services | 172 | 2026-11-24 | 59060697.26 | 68171850.17 | 77889189.81 | 88551814.17 | 35925956.67 | 23849184.98 | 4228186.98 | 357676880.04 |
| Palantir | AI-first company | Department of Homeland Security | 54 | 2026-09-30 | 23472268.41 | 29614000.83 | 20462150.54 | 20531303.80 | 81223690.32 | 214630119.43 | 0.00 | 389933533.33 |
| Palantir | AI-first company | Department of Housing and Urban Development | 8 | 2026-10-28 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10927242.00 | 0.00 | 10927242.00 |
| Palantir | AI-first company | Department of Justice | 59 | 2026-09-29 | 8820973.86 | 11825304.46 | 1066255.60 | -69117.25 | 4625811.94 | 14280106.32 | 0.00 | 40549334.93 |
| Palantir | AI-first company | Department of State | 77 | 2026-12-10 | 0.00 | 10016235.00 | 15877617.00 | 28278847.00 | 47003792.68 | 77204750.13 | 3804372.98 | 182185614.79 |
| Palantir | AI-first company | Department of Transportation | 35 | 2026-12-14 | 5848191.00 | 9542728.00 | 9291170.00 | 11664604.05 | 19577041.96 | 22836674.13 | 214258.80 | 78974667.94 |
| Palantir | AI-first company | Department of Veterans Affairs | 25 | 2026-11-25 | 18760253.76 | 21633846.77 | 27233893.93 | 24806768.08 | 12317885.41 | 55701991.04 | 8245923.81 | 168700562.80 |
| Palantir | AI-first company | Department of the Treasury | 98 | 2026-11-05 | 19888660.29 | 14377473.02 | 21663778.77 | 24899355.10 | 71890798.94 | 50899233.51 | 4899521.50 | 208518821.13 |
| Palantir | AI-first company | General Services Administration | 98 | 2026-12-17 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 8046801.56 | 1908764.00 | 9955565.56 |
| Palantir | AI-first company | National Aeronautics and Space Administration | 4 | 2026-09-16 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 27516722.65 | 0.00 | 27516722.65 |
| Palantir | AI-first company | Securities and Exchange Commission | 6 | 2022-10-26 | 6555157.98 | 1058175.00 | -12000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 7601332.98 |
| Palantir | AI-first company | U.S. International Development Finance Corporation | 2 | 2026-07-10 | 0.00 | 0.00 | 0.00 | 0.00 | 7888965.54 | 8086189.68 | 0.00 | 15975155.22 |
| Perplexity | AI-first company | All agencies | 18 | 2026-11-24 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1613750.00 | 0.00 | 1613750.00 |
| Perplexity | AI-first company | General Services Administration | 17 | 2026-11-24 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1513750.00 | 0.00 | 1513750.00 |
| Perplexity | AI-first company | U.S. International Development Finance Corporation | 1 | 2026-06-09 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 100000.00 | 0.00 | 100000.00 |
| Scale AI | AI-first company | All agencies | 57 | 2026-09-14 | 749942.00 | 43367689.01 | 22565984.12 | 27288706.05 | 8201931.92 | 16964930.00 | 0.00 | 119139183.10 |
| Scale AI | AI-first company | Department of Defense | 57 | 2026-09-14 | 749942.00 | 43367689.01 | 22565984.12 | 27288706.05 | 8201931.92 | 16964930.00 | 0.00 | 119139183.10 |
| Shield AI | AI-first company | All agencies | 97 | 2026-11-02 | 800010.00 | 16734869.00 | 5979857.14 | 13077079.68 | 14147370.99 | 49257624.06 | 5158621.10 | 105155431.97 |
| Shield AI | AI-first company | Department of Defense | 67 | 2026-09-02 | 800010.00 | 16734869.00 | 5979857.14 | 225000.00 | 8489696.31 | 6413579.66 | 0.00 | 38643012.11 |
| Shield AI | AI-first company | Department of Homeland Security | 30 | 2026-11-02 | 0.00 | 0.00 | 0.00 | 12852079.68 | 5657674.68 | 42844044.40 | 5158621.10 | 66512419.86 |
| xAI | AI-first company | All agencies | 0 |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Amazon Web Services | Large company, all contracts | All agencies |  |  | 38728235.22 | 27282214.67 | 96805465.71 | 236699769.85 | 329669945.29 | 820907871.90 | 8657357.33 | 1558750859.97 |
| CoreWeave | Large company, all contracts | All agencies |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Google | Large company, all contracts | All agencies |  |  | 11117.94 | 4162.00 | 3858636.20 | 8355042.61 | 14114739.53 | 74844576.37 | 0.00 | 101188274.65 |
| Hugging Face | Large company, all contracts | All agencies |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| IBM | Large company, all contracts | All agencies |  |  | 1197199249.35 | 1058358111.32 | 1079972408.30 | 1304143506.51 | 1415029418.01 | 1200409404.48 | 192828275.61 | 7447940373.58 |
| Meta | Large company, all contracts | All agencies |  |  | 197500.00 | 271973.00 | 4681.11 | 0.00 | 7400.00 | 0.00 | 0.00 | 481554.11 |
| Microsoft | Large company, all contracts | All agencies |  |  | 406534061.71 | 470419913.38 | 498277449.83 | 518259109.89 | 525913947.66 | 680584583.05 | 17892257.50 | 3117881323.02 |
| Nvidia | Large company, all contracts | All agencies |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Oracle | Large company, all contracts | All agencies |  |  | 1006313368.34 | 2056719143.11 | 866362193.12 | 950072715.42 | 1070034858.61 | 2195844295.57 | 5909354.69 | 8151255928.86 |
