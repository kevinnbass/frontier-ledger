# Tests of Trump’s Nvidia trades

Table `trump-nvidia-trade-tests` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of days in one test: how many had a trade of Nvidia in President Trump’s accounts nearby.

Note: Read each row for decisions beside the row of the same test for weekdays. Rows with part = variation change one choice of the main test.

- Rows: 29
- CSV: [trump-nvidia-trade-tests.csv](trump-nvidia-trade-tests.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/trump-nvidia-trades-and-chip-decisions`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Key of the test and the group. |
| part | string | main or variation. |
| test | string | The test in words. |
| trades_counted | string | any, purchase, or above $500,000. |
| window_days | integer | Length of the window in days. 0 is the day itself. |
| days_of | string | The days tested. |
| label | string | Test and days in short. |
| days_with_trade | integer | Days with such a trade in the window. |
| days | integer | Number of days tested. |
| share | number | days_with_trade over days. |
| share_words | string | The share in whole percent. |
| of_ten | number | The share as days in ten. |
| first_day | date | First day tested. |
| last_day | date | Last day tested. |
| above_usd | usd | Trades above this amount only. Blank for all trades. |
| chance | number | For decisions: how often so many or more would have a trade if as many days were drawn at random, with the share of the weekdays. Rough, since trades and decisions come in groups. |
| stands_out_from | integer | For decisions: the smallest count that chance would reach less than one time in twenty. Blank if none. |
| note | string | What the variation changes. |

## Rows

All 29 rows.

| row_id | part | test | trades_counted | window_days | days_of | label | days_with_trade | days | share | share_words | of_ten | first_day | last_day | above_usd | chance | stands_out_from | note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| any-7-decisions | main | A trade within seven days, before or after | any | 7 | chip decisions | Within a week, chip decisions | 19 | 21 | 0.9048 | 90% | 9.0 | 2025-02-11 | 2026-07-10 |  | 0.757198 |  |  |
| any-7-weekdays | main | A trade within seven days, before or after | any | 7 | all weekdays | Within a week, all weekdays | 394 | 429 | 0.9184 | 92% | 9.2 | 2025-01-27 | 2026-09-17 |  |  |  |  |
| any-3-decisions | main | A trade within three days, before or after | any | 3 | chip decisions | Within three days, chip decisions | 16 | 21 | 0.7619 | 76% | 7.6 | 2025-02-11 | 2026-07-10 |  | 0.234632 | 18 |  |
| any-3-weekdays | main | A trade within three days, before or after | any | 3 | all weekdays | Within three days, all weekdays | 284 | 429 | 0.6620 | 66% | 6.6 | 2025-01-27 | 2026-09-17 |  |  |  |  |
| any-0-decisions | main | A trade on the day itself | any | 0 | chip decisions | On the day itself, chip decisions | 4 | 21 | 0.1905 | 19% | 1.9 | 2025-02-11 | 2026-07-10 |  | 0.706873 | 9 |  |
| any-0-weekdays | main | A trade on the day itself | any | 0 | all weekdays | On the day itself, all weekdays | 94 | 429 | 0.2191 | 22% | 2.2 | 2025-01-27 | 2026-09-17 |  |  |  |  |
| any-1before-decisions | main | A trade on the day before | any | 1 | chip decisions | On the day before, chip decisions | 5 | 21 | 0.2381 | 24% | 2.4 | 2025-02-11 | 2026-07-10 |  | 0.279919 | 8 |  |
| any-1before-weekdays | main | A trade on the day before | any | 1 | all weekdays | On the day before, all weekdays | 73 | 429 | 0.1702 | 17% | 1.7 | 2025-01-27 | 2026-09-17 |  |  |  |  |
| any-before-decisions | main | A trade in the seven days before | any | 7 | chip decisions | In the week before, chip decisions | 15 | 21 | 0.7143 | 71% | 7.1 | 2025-02-11 | 2026-07-10 |  | 0.482346 | 19 |  |
| any-before-weekdays | main | A trade in the seven days before | any | 7 | all weekdays | In the week before, all weekdays | 293 | 429 | 0.6830 | 68% | 6.8 | 2025-01-27 | 2026-09-17 |  |  |  |  |
| any-after-decisions | main | A trade in the seven days after | any | 7 | chip decisions | In the week after, chip decisions | 17 | 21 | 0.8095 | 81% | 8.1 | 2025-02-11 | 2026-07-10 |  | 0.145038 | 19 |  |
| any-after-weekdays | main | A trade in the seven days after | any | 7 | all weekdays | In the week after, all weekdays | 291 | 429 | 0.6783 | 68% | 6.8 | 2025-01-27 | 2026-09-17 |  |  |  |  |
| buy-before-decisions | main | A purchase in the seven days before | purchase | 7 | chip decisions | Purchase in the week before, chip decisions | 14 | 21 | 0.6667 | 67% | 6.7 | 2025-02-11 | 2026-07-10 |  | 0.362631 | 17 |  |
| buy-before-weekdays | main | A purchase in the seven days before | purchase | 7 | all weekdays | Purchase in the week before, all weekdays | 259 | 429 | 0.6037 | 60% | 6.0 | 2025-01-27 | 2026-09-17 |  |  |  |  |
| big-7-decisions | main | A trade above $500,000 within seven days, before or after | above $500,000 | 7 | chip decisions | Above $500,000, within a week, chip decisions | 10 | 21 | 0.4762 | 48% | 4.8 | 2025-02-11 | 2026-07-10 | 500000 | 0.724759 | 16 |  |
| big-7-weekdays | main | A trade above $500,000 within seven days, before or after | above $500,000 | 7 | all weekdays | Above $500,000, within a week, all weekdays | 222 | 429 | 0.5175 | 52% | 5.2 | 2025-01-27 | 2026-09-17 | 500000 |  |  |  |
| big-before-decisions | main | A trade above $500,000 in the seven days before | above $500,000 | 7 | chip decisions | Above $500,000, in the week before, chip decisions | 3 | 21 | 0.1429 | 14% | 1.4 | 2025-02-11 | 2026-07-10 | 500000 | 0.958460 | 10 |  |
| big-before-weekdays | main | A trade above $500,000 in the seven days before | above $500,000 | 7 | all weekdays | Above $500,000, in the week before, all weekdays | 120 | 429 | 0.2797 | 28% | 2.8 | 2025-01-27 | 2026-09-17 | 500000 |  |  |  |
| big-after-decisions | main | A trade above $500,000 in the seven days after | above $500,000 | 7 | chip decisions | Above $500,000, in the week after, chip decisions | 6 | 21 | 0.2857 | 29% | 2.9 | 2025-02-11 | 2026-07-10 | 500000 | 0.529123 | 10 |  |
| big-after-weekdays | main | A trade above $500,000 in the seven days after | above $500,000 | 7 | all weekdays | Above $500,000, in the week after, all weekdays | 117 | 429 | 0.2727 | 27% | 2.7 | 2025-01-27 | 2026-09-17 | 500000 |  |  |  |
| v-post | variation | A trade within seven days, before or after | any | 7 | Ten decisions of an earlier public post | Ten decisions of an earlier public post | 9 | 10 | 0.9000 | 90% | 9.0 | 2025-04-09 | 2026-07-10 |  |  |  | The list before it was searched again by the rule of this page. |
| v-h200 | variation | A trade within seven days, before or after | any | 7 | Main list, H200 rule on its first day in force | Main list, H200 rule on its first day in force | 18 | 21 | 0.8571 | 86% | 8.6 | 2025-02-11 | 2026-07-10 |  |  |  | The rule was filed on Jan. 13, 2026, and took effect on Jan. 15. |
| v-diffusion | variation | A trade within seven days, before or after | any | 7 | Main list, end of the diffusion rule on the day the plan was confirmed | Main list, end of the diffusion rule on the day the plan was confirmed | 19 | 21 | 0.9048 | 90% | 9.0 | 2025-02-11 | 2026-07-10 |  |  |  | Confirmed on May 7, 2025, announced on May 13. |
| v-h20 | variation | A trade within seven days, before or after | any | 7 | Main list, H20 license on the day Nvidia made it public | Main list, H20 license on the day Nvidia made it public | 19 | 21 | 0.9048 | 90% | 9.0 | 2025-02-11 | 2026-07-10 |  |  |  | Nvidia was told on April 9, 2025, and reported it on April 15. |
| v-papers | variation | A trade within seven days, before or after | any | 7 | Main list without spoken words | Main list without spoken words | 15 | 17 | 0.8824 | 88% | 8.8 | 2025-02-11 | 2026-07-10 |  |  |  | Without four steps known from words of the President alone. |
| v-wider | variation | A trade within seven days, before or after | any | 7 | Main and wider list | Main and wider list | 28 | 33 | 0.8485 | 85% | 8.5 | 2025-02-11 | 2026-07-10 |  |  |  | With blacklist rules, chip plants in China, the rule on half-owned firms, a trade action on Chinese chips, and orders and trade deals on many goods. |
| v-all | variation | A trade within seven days, before or after | any | 7 | All steps in the table, the left out ones too | All steps in the table, the left out ones too | 43 | 50 | 0.8600 | 86% | 8.6 | 2025-01-27 | 2026-07-15 |  |  |  | With talk that set no rate, a threat, an inquiry and repeats. |
| v-market | variation | A trade within seven days, before or after | any | 7 | Days on which Nvidia’s stock traded | Days on which Nvidia’s stock traded | 379 | 413 | 0.9177 | 92% | 9.2 | 2025-01-27 | 2026-09-17 |  |  |  | Weekdays without market holidays. |
| v-period | variation | A trade within seven days, before or after | any | 7 | Weekdays from the first to the last decision of the main list | Weekdays from the first to the last decision of the main list | 334 | 369 | 0.9051 | 91% | 9.1 | 2025-02-11 | 2026-07-10 |  |  |  |  |
