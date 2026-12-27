# Ways to be allowed: medical devices with AI

Table `medical-ai-device-paths` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One way a device on the list was allowed.

Note: Days run from the day the FDA received the papers to its decision, waiting for the company included.

- Rows: 4
- CSV: [medical-ai-device-paths.csv](medical-ai-device-paths.csv)
- Key: `path`
- Shown on the site at: `#/analysis/medical-devices-with-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| path | string | Way to be allowed, in this site’s words. Changes to an older approval stand in a row of their own. |
| fda_name | string | The FDA’s name for it. |
| meaning | string | What it means, in one or two sentences. |
| devices | integer | Devices of the list. |
| decided_2025 | integer | Of these, decided in 2025. |
| median_days | integer | Middle value of the days from receipt to decision. |
| shortest_days | integer | Fewest days a decision took. |
| longest_days | integer | Most days a decision took. |

## Rows

All 4 rows.

| path | fda_name | meaning | devices | decided_2025 | median_days | shortest_days | longest_days |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Similar to an earlier device | 510(k) clearance | The company shows that the device is substantially equivalent to one already legally on the market: same intended use, and as safe and effective. | 1647 | 329 | 137 | 7 | 722 |
| New kind, low to moderate risk | De Novo | No device to compare it with is legally on the market. If general or special rules are enough to make it reasonably safe and effective, and its likely benefits outweigh its risks, the FDA sets up a new type of device. | 40 | 2 | 288 | 89 | 1136 |
| Full approval | Premarket approval | The most demanding path, for devices of the highest risk. The FDA reviews the evidence that the device is safe and effective. | 18 | 1 | 356 | 99 | 881 |
| Change to an older approval | Supplement to a premarket approval | The company already holds a full approval and tells the FDA of a change, such as a new design, a new label or a new step in the factory. | 4 | 3 | 118 | 29 | 214 |
