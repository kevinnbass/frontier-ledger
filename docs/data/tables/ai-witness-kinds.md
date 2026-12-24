# Kinds of witnesses at AI and chip hearings

Table `ai-witness-kinds` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of organization among the witnesses at hearings on AI or chips.

Note: Only counted hearings. One hearing can have several kinds, so the hearings of different kinds must not be added.

- Rows: 13
- CSV: [ai-witness-kinds.csv](ai-witness-kinds.csv)
- Key: `kind`
- Shown on the site at: `#/analysis/who-testifies-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| kind | string | Kind of organization used in the witness table. |
| label | string | The kind in the plural, for pages and pictures. |
| definition | string | What the kind covers. |
| witnesses_listed | integer | Witness listings of this kind at counted hearings. A person counts once at each hearing. |
| hearings | integer | Counted hearings with at least one witness of this kind. |
| organizations | integer | Different organizations of this kind at counted hearings. |

## Rows

All 13 rows.

| kind | label | definition | witnesses_listed | hearings | organizations |
| --- | --- | --- | --- | --- | --- |
| think tank or nonprofit | Think tanks and nonprofits | A research group, advocacy group, professional body, nonprofit hospital or other nonprofit | 154 | 103 | 91 |
| other company | Other companies | A business that is neither an AI developer nor a chip company | 135 | 84 | 110 |
| university | Universities | A university or college, or a center or health system that is part of one | 126 | 92 | 61 |
| federal agency | Federal agencies | A department, agency, commission or laboratory of the federal government, including those of Congress | 80 | 37 | 29 |
| trade association | Trade associations | A group that speaks for member companies or an industry | 52 | 42 | 34 |
| AI developer | AI developers | A company that trains and releases its own general AI models | 33 | 29 | 10 |
| individual | Individuals | A person listed by own work, own experience or a former post only | 31 | 26 | 0 |
| state or local government | State and local governments | A state, county or city office, or a public school district | 14 | 13 | 14 |
| law firm | Law firms | A firm that practices law | 11 | 10 | 11 |
| other | Unions and foreign bodies | A labor union, or a foreign or international public body | 10 | 9 | 10 |
| not classified | Not classified | The page lists no organization, or the record does not settle its kind | 9 | 7 | 5 |
| chip company | Chip companies | A company that designs or makes chips or the machines that make them | 7 | 7 | 5 |
| AI testing or safety group | AI testing groups | A group that tests AI models or works on their safety | 2 | 1 | 2 |
