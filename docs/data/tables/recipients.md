# Recipient directory

Table `recipients` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One recipient of the ledger's entries: an FEC committee, or an LD-203 payee kept under its name on the disclosure.

Note: Rows are recipient keys, not a count of different committees: an LD-203 payee kept under its name can be the same committee as an FEC row.

- Rows: 752
- CSV: [recipients.csv](recipients.csv)
- Key: `recipient_key`
- Shown on the site at: `#/recipients`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| recipient_key | id | Key of the recipient: its FEC committee ID, or an ld- key for an LD-203 payee with no FEC ID. |
| name | string | The recipient's name as the site shows it. |
| committee_id | id | FEC committee ID; blank for LD-203 payees kept under the name on the disclosure. |
| aliases | list | Every name the recipient appears under in the filings, separated by a vertical bar. |
| kind | string | Kind of committee: campaign committee, joint fundraising committee, leadership PAC and similar. |
| records | integer | Number of contributions rows with this recipient_key, including refunds and reversals. |
| members | list | Members credited through this recipient, separated by a vertical bar. |
| employee_net_usd | usd | Net employee gifts through this recipient, refunds subtracted. |
| pac_net_usd | usd | Net AnthroPAC disbursements through this recipient, voids subtracted. |
| lobbyist_net_usd | usd | Net personal gifts of lobbyists named for Anthropic through this recipient. |

## Rows

First 20 of 752 rows. The whole table is the CSV.

| recipient_key | name | committee_id | aliases | kind | records | members | employee_net_usd | pac_net_usd | lobbyist_net_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C00765164 | Alex Padilla for Senate | C00765164 | ALEX PADILLA FOR SENATE \| Alex Padilla For Senate | campaign committee | 4 | Alex Padilla | 2950.00 | 0.00 | 0.00 |
| C00787812 | Nikki for Congress | C00787812 | NIKKI FOR CONGRESS | campaign committee | 1 | Nikki Budzinski | 1000.00 | 0.00 | 0.00 |
| ld-097edac7ba6250 | Buckeye Victory Fund |  | BUCKEYE VICTORY FUND |  | 2 | Jim Jordan | 0.00 | 0.00 | 3000.00 |
| ld-f163aebcd28b30 | Shri for Congress |  | SHRI FOR CONGRESS |  | 1 | Shri Thanedar | 0.00 | 0.00 | 500.00 |
| ld-36ef80d8c48be3 | Thomas Massie for Congress |  | THOMAS MASSIE FOR CONGRESS |  | 2 | Thomas Massie | 0.00 | 0.00 | 1500.00 |
| ld-46d8679487e384 | Pfluger for Congress |  | PFLUGER FOR CONGRESS |  | 2 | August Pfluger | 0.00 | 0.00 | 5000.00 |
| ld-484fadb7cc7fad | Bera for Congress |  | BERA FOR CONGRESS |  | 2 | Ami Bera | 0.00 | 0.00 | 1000.00 |
| ld-a51641e48df77a | Nathaniel Moran for Congress |  | NATHANIEL MORAN FOR CONGRESS |  | 3 | Nathaniel Moran | 0.00 | 0.00 | 2000.00 |
| ld-b90b299755c27d | Pete Aguilar for Congress |  | PETE AGUILAR FOR CONGRESS |  | 3 | Pete Aguilar | 0.00 | 0.00 | 3750.00 |
| ld-505164cea7f98d | Stand With Sanchez |  | STAND WITH SANCHEZ |  | 3 | Linda T. Sánchez | 0.00 | 0.00 | 4500.00 |
| ld-b26ce00706be4d | Scott Fitzgerald for Congress |  | SCOTT FITZGERALD FOR CONGRESS |  | 2 | Scott Fitzgerald | 0.00 | 0.00 | 1500.00 |
| ld-9ac01cee4b98f0 | Team Lahood |  | TEAM LAHOOD |  | 1 | Darin LaHood | 0.00 | 0.00 | 1500.00 |
| ld-16c2a136791bb5 | Barrasso for Senate |  | BARRASSO FOR SENATE |  | 1 | John Barrasso | 0.00 | 0.00 | 1000.00 |
| ld-4c79d104dd9e4f | Crenshaw for Congress |  | CRENSHAW FOR CONGRESS |  | 1 | Dan Crenshaw | 0.00 | 0.00 | 500.00 |
| ld-a0f3e77862aeb7 | Obernolte for Congress |  | OBERNOLTE FOR CONGRESS |  | 2 | Jay Obernolte | 0.00 | 0.00 | 1000.00 |
| ld-94b50ebf14f234 | Banks for Congress |  | BANKS FOR CONGRESS |  | 2 | Jim Banks | 0.00 | 0.00 | 1000.00 |
| ld-3a717714a47b65 | Calvert for Congress |  | CALVERT FOR CONGRESS |  | 2 | Ken Calvert | 0.00 | 0.00 | 2000.00 |
| ld-ec54c56bcee185 | Team Hill |  | TEAM HILL |  | 1 | J. French Hill | 0.00 | 0.00 | 500.00 |
| ld-7deab3819c2189 | Britt for Senate |  | BRITT FOR SENATE |  | 3 | Katie Boyd Britt | 0.00 | 0.00 | 4300.00 |
| ld-9c6622d0ebcded | Martin Heinrich for Senate |  | MARTIN HEINRICH FOR SENATE |  | 3 | Martin Heinrich | 0.00 | 0.00 | 3000.00 |
