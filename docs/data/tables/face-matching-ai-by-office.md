# AI tools that match faces, by office

Table `face-matching-ai-by-office` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One office, with its AI tools that match faces in the lists for 2024 and 2025.

Note: Entries, not separate systems.

- Rows: 11
- CSV: [face-matching-ai-by-office.csv](face-matching-ai-by-office.csv)
- Key: `office`
- Shown on the site at: `#/analysis/government-ai-that-matches-faces`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| office | string | Name of the office that has the tools. |
| agency | string | Department or agency. |
| tools_2024 | integer | Tools that match faces in the 2024 lists. |
| tools_2025 | integer | Tools that match faces in the newest 2025 lists. |
| in_use | integer | Of those of 2025, in use. |
| high_impact | integer | Of those of 2025, called high impact, in use or planned. |
| all_five | integer | Of those of 2025, with all five checks reported as done. |

## Rows

All 11 rows.

| office | agency | tools_2024 | tools_2025 | in_use | high_impact | all_five |
| --- | --- | --- | --- | --- | --- | --- |
| Customs and Border Protection | Homeland Security | 9 | 13 | 12 | 9 | 9 |
| Immigration and Customs Enforcement | Homeland Security | 4 | 6 | 6 | 5 | 5 |
| FBI | Justice | 4 | 4 | 4 | 4 | 0 |
| Marshals Service | Justice | 2 | 3 | 2 | 2 | 0 |
| Transportation Security Administration | Homeland Security | 2 | 2 | 2 | 2 | 2 |
| Agriculture Department security office | Agriculture | 1 | 1 | 1 | 1 | 0 |
| Citizenship and Immigration Services | Homeland Security | 1 | 1 | 1 | 1 | 1 |
| Food and Drug Administration | Health and Human Services | 0 | 1 | 1 | 0 | 0 |
| Homeland Security, whole department | Homeland Security | 1 | 1 | 1 | 0 | 0 |
| Login.gov | General Services Administration | 1 | 1 | 1 | 0 | 0 |
| Secret Service | Homeland Security | 1 | 1 | 1 | 1 | 1 |
