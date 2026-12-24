# EA Funds · recommendations

Table `ea-funds-grants` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One public recommendation in the EA Funds download across all fund labels.

Note: The file spans 2017 Q1 through 2026 Q2 and multiple causes, including in the Long-Term Future Fund. Publication may lag. The issuer gives no individual payment date or payment status. Preserve both infrastructure names and the separate 2022 Q4 rounds.

- Rows: 1694
- CSV: [ea-funds-grants.csv](ea-funds-grants.csv)
- Key: `id`
- Shown on the site at: `#/safety/funders?source=ea-funds`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| id | id | Site key built from the issuer ID. Legacy bracketed values use addon-N in this key. |
| funder | string | EA Funds, the issuer of the recommendation list. |
| program | string | Fund label in the download. Both infrastructure names remain separate. |
| kind | string | Grant recommendation as described by the issuer. Payment status is unreported. |
| date | year | Year of the recommendation round. No payment day is supplied. |
| recipient | string | Grantee as listed in the download, retaining joint and anonymous labels. |
| project | string | Full published description, including embedded line breaks and any conditions. |
| amount | string | Recommended amount as exact decimal text, in the currency shown by EA Funds. |
| currency | string | USD, the unit used in both layouts of the issuer’s database. |
| note | string | Published round and caution about payment status. |
| url | url | Address of the public CSV containing this recommendation. |
| locator | string | One-based CSV record after the header and issuer ID. Embedded line breaks affect physical line numbers. |
| round | string | Original round label. The extra 2022 Q4 round retains its suffix. |
| source_id | id | Identifier as printed by the issuer, including legacy brackets. |
| highlighted | string | Issuer highlight marker, 1 when present and blank otherwise. |
| database_url | url | EA Funds public Grants Database page. |

## Rows

First 20 of 1694 rows. The whole table is the CSV.

| id | funder | program | kind | date | recipient | project | amount | currency | note | url | locator | round | source_id | highlighted | database_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ea-funds-rec6rcTbCtpvrkGF3 | EA Funds | Long-Term Future Fund | Grant recommendation | 2026 | Katherine (Katie) Dammer | Top-up: Funding on PhD tuition | 10000 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 1 after header, id rec6rcTbCtpvrkGF3 | 2026 Q2 | rec6rcTbCtpvrkGF3 |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recm20jMjAHE4SozN | EA Funds | Long-Term Future Fund | Grant recommendation | 2026 | Timothy Parker | Research on AI safety | 1000 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 2 after header, id recm20jMjAHE4SozN | 2026 Q2 | recm20jMjAHE4SozN |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recw7NrDjUfeUlUl4 | EA Funds | Long-Term Future Fund | Grant recommendation | 2026 | George Mason University | Research on AI safety | 157410 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 3 after header, id recw7NrDjUfeUlUl4 | 2026 Q2 | recw7NrDjUfeUlUl4 |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recNP6zRcxPu0L1nb | EA Funds | Long-Term Future Fund | Grant recommendation | 2026 | WOMEN WHO DO DATA | Research on talent and mentorship in AI safety | 48510 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 4 after header, id recNP6zRcxPu0L1nb | 2026 Q2 | recNP6zRcxPu0L1nb |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recMGOLZadg79pMUO | EA Funds | Animal Welfare Fund | Grant recommendation | 2026 | Veterinarians for Animal Welfare Initiative (VAWI) | Education and training on cage free egg farming in Nigeria | 58000 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 5 after header, id recMGOLZadg79pMUO | 2026 Q2 | recMGOLZadg79pMUO |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recPkfinBoW3aSUfL | EA Funds | Long-Term Future Fund | Grant recommendation | 2026 | AI Safety UAE | Education and training in AI safety | 13500 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 6 after header, id recPkfinBoW3aSUfL | 2026 Q2 | recPkfinBoW3aSUfL |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recTZPTQMcHQ91WKr | EA Funds | Animal Welfare Fund | Grant recommendation | 2026 | Animal Interseccional | Work to secure cage free corporate commitments in Argentina | 19800 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 7 after header, id recTZPTQMcHQ91WKr | 2026 Q2 | recTZPTQMcHQ91WKr |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recW8Dv06pangFTt5 | EA Funds | Long-Term Future Fund | Grant recommendation | 2026 | Emily Marais | Direct work in AI safety | 6255 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 8 after header, id recW8Dv06pangFTt5 | 2026 Q2 | recW8Dv06pangFTt5 |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recR6t3y83dLS4vwx | EA Funds | Animal Welfare Fund | Grant recommendation | 2026 | Kangan Upadhye | Advocacy and policy work to improve animal welfare in the Global South | 6600 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 9 after header, id recR6t3y83dLS4vwx | 2026 Q2 | recR6t3y83dLS4vwx |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recGvh8j3Cuv5Dr01 | EA Funds | Animal Welfare Fund | Grant recommendation | 2026 | Animal Charity Evaluators (ACE) | Outreach work to grow donations toward effective animal charities | 20000 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 10 after header, id recGvh8j3Cuv5Dr01 | 2026 Q2 | recGvh8j3Cuv5Dr01 |  | https://funds.effectivealtruism.org/grants |
| ea-funds-rec4Wo8XuBY42132I | EA Funds | Animal Welfare Fund | Grant recommendation | 2026 | Vale Research | Coordinated research programs for neglected animal interventions | 776486.87 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 11 after header, id rec4Wo8XuBY42132I | 2026 Q2 | rec4Wo8XuBY42132I |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recBcJixFCvxuwLq9 | EA Funds | Animal Welfare Fund | Grant recommendation | 2026 | ReFED | Direct work on food waste interventions and improving animal welfare | 52113 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 12 after header, id recBcJixFCvxuwLq9 | 2026 Q2 | recBcJixFCvxuwLq9 |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recrBfcAesYS6doeC | EA Funds | Animal Welfare Fund | Grant recommendation | 2026 | AVA International | Community building and advocacy towards improving farmed animal welfare | 935000 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 13 after header, id recrBfcAesYS6doeC | 2026 Q2 | recrBfcAesYS6doeC |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recmSuZnRep6SiFoE | EA Funds | Animal Welfare Fund | Grant recommendation | 2026 | Animal Welfare Observatory | Direct work on improving animal welfare for neglected species | 165000 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 14 after header, id recmSuZnRep6SiFoE | 2026 Q2 | recmSuZnRep6SiFoE |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recD6D3iOVAo0J6Ji | EA Funds | Animal Welfare Fund | Grant recommendation | 2026 | AGORA | Community building and advocacy towards improving farmed animal welfare | 35000 | USD | 2026 Q2. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 15 after header, id recD6D3iOVAo0J6Ji | 2026 Q2 | recD6D3iOVAo0J6Ji |  | https://funds.effectivealtruism.org/grants |
| ea-funds-rec7WTl209umpQXlu | EA Funds | Long-Term Future Fund | Grant recommendation | 2026 | Coleman Snell | Research grant | 23920 | USD | 2026 Q1. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 16 after header, id rec7WTl209umpQXlu | 2026 Q1 | rec7WTl209umpQXlu |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recpTSxxtXv123Yab | EA Funds | Long-Term Future Fund | Grant recommendation | 2026 | Itay Yona | Community building and research on AI safety | 45000 | USD | 2026 Q1. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 17 after header, id recpTSxxtXv123Yab | 2026 Q1 | recpTSxxtXv123Yab |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recYfrxgxnYXlefRn | EA Funds | Long-Term Future Fund | Grant recommendation | 2026 | Lise du Buisson | Grant for work towards AI safety research and policy | 8023 | USD | 2026 Q1. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 18 after header, id recYfrxgxnYXlefRn | 2026 Q1 | recYfrxgxnYXlefRn |  | https://funds.effectivealtruism.org/grants |
| ea-funds-recPoYotC4KH4ruOF | EA Funds | EA Infrastructure Fund | Grant recommendation | 2026 | Effective Altruism Finland ry | Grant to create community infrastructure for EA Finland | 6430 | USD | 2026 Q1. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 19 after header, id recPoYotC4KH4ruOF | 2026 Q1 | recPoYotC4KH4ruOF |  | https://funds.effectivealtruism.org/grants |
| ea-funds-rec4nwlKTv7RBWZk5 | EA Funds | EA Infrastructure Fund | Grant recommendation | 2026 | Yield & Spread | 6 mo. marketing support to scale pledge-taking in the personal finance world & establish sustainable revenue for the organization | 33019 | USD | 2026 Q1. EA Funds lists recommendations. Payment status is unreported. | https://funds.effectivealtruism.org/api/grants | CSV record 20 after header, id rec4nwlKTv7RBWZk5 | 2026 Q1 | rec4nwlKTv7RBWZk5 |  | https://funds.effectivealtruism.org/grants |
