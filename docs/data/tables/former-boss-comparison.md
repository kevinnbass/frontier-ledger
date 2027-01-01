# Gifts to former bosses and to others

Table `former-boss-comparison` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One comparison of gifts to former bosses with gifts to others.

Note: The share of the comparison rows is the average over the ties, so it is not with_gift divided by possible.

- Rows: 11
- CSV: [former-boss-comparison.csv](former-boss-comparison.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/lobbyists-who-give-to-former-bosses`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Group and kind. |
| bosses | string | All, Republicans or Democrats, by the party of the former boss. |
| kind | string | former, peers, state, popular or lobbyists. |
| compared | string | What the row counts, in words. |
| ties | integer | Ties in the row. For state only those where such another member exists. |
| with_gift | integer | Pairs of a lobbyist and a member with at least one gift. |
| possible | integer | All such pairs. |
| share | number | Share with a gift, from zero to one. Except for former, the average over the ties. |
| median_usd | usd | Middle sum of the ties with a gift. Blank for the comparison rows. |
| counted_as | string | How the share is made, in words. |

## Rows

All 11 rows.

| row_id | bosses | kind | compared | ties | with_gift | possible | share | median_usd | counted_as |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| all-former | All | former | A former boss | 432 | 225 | 432 | 0.520833 | 3500.00 | 225 of 432 ties |
| all-peers | All | peers | Another member, same party and chamber | 432 | 4486 | 58577 | 0.104507 |  | average over 432 ties |
| all-state | All | state | Another member, same party, chamber and state | 411 | 368 | 3095 | 0.176536 |  | average over 411 ties |
| all-popular | All | popular | The ten members of that party and chamber with the most givers on this list | 432 | 1024 | 4302 | 0.237037 |  | average over 432 ties |
| all-lobbyists | All | lobbyists | The same boss, from the other lobbyists | 432 | 7173 | 65608 | 0.109243 |  | average over 432 ties |
| republicans-former | Republicans | former | A former boss | 207 | 117 | 207 | 0.565217 | 4750.00 | 117 of 207 ties |
| republicans-peers | Republicans | peers | Another member, same party and chamber | 207 | 1883 | 27532 | 0.108143 |  | average over 207 ties |
| republicans-lobbyists | Republicans | lobbyists | The same boss, from the other lobbyists | 207 | 3941 | 31140 | 0.126939 |  | average over 207 ties |
| democrats-former | Democrats | former | A former boss | 223 | 108 | 223 | 0.484305 | 3000.00 | 108 of 223 ties |
| democrats-peers | Democrats | peers | Another member, same party and chamber | 223 | 2603 | 31043 | 0.102068 |  | average over 223 ties |
| democrats-lobbyists | Democrats | lobbyists | The same boss, from the other lobbyists | 223 | 3232 | 34444 | 0.093797 |  | average over 223 ties |
