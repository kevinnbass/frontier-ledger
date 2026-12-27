# AI bills stopped by an objection

Table `senate-ai-bills-refused` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI bill that an objection stopped on the Senate floor since 2023, with what happened since.

Note: refused counts requests, not senators. days_to_passage runs from the first objection to the day the same bill passed the Senate. next_bill is the bill of the same name in the next Congress.

- Rows: 8
- CSV: [senate-ai-bills-refused.csv](senate-ai-bills-refused.csv)
- Key: `bill_id`
- Shown on the site at: `#/analysis/ai-bills-blocked-on-the-senate-floor`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bill_id | id | Congress and bill. |
| bill | string | Number of the bill. |
| name | string | Short name used on the card. |
| title | string | Short title, or its subject in plain words where it has none. |
| about | string | What the bill would do, in short. |
| refused | integer | Requests that met an objection. |
| first_refused | date | Day of the first. |
| last_refused | date | Day of the last. |
| asked_by | string | Senator who asked, with party and state. |
| objected_by | string | Senator who objected, with party and state. |
| passed_senate | date | Day this bill passed the Senate later. Blank if it did not. |
| days_to_passage | integer | Days from the first objection to that day. |
| next_bill | string | Bill of the same name in the next Congress that passed the Senate. |
| next_bill_law | date | Day that one became law. |
| since_then | string | What happened after the objection, in short. |
| as_of | date | Last day of the Record that was read. |
| bill_url | url | Page of the bill at the Library of Congress. |

## Rows

All 8 rows.

| bill_id | bill | name | title | about | refused | first_refused | last_refused | asked_by | objected_by | passed_senate | days_to_passage | next_bill | next_bill_law | since_then | as_of | bill_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 118-s-1993 | S. 1993 | Lawsuits over generative AI | Bill to waive section 230 immunity for generative AI | Let people sue over harm from generative AI, without the shield websites have for what users post | 1 | 2023-12-13 | 2023-12-13 | Josh Hawley (R-MO) | Ted Cruz (R-TX) |  |  |  |  | Never left committee | 2026-12-21 | https://www.congress.gov/bill/118th-congress/senate-bill/1993 |
| 118-s-3696 | S. 3696 | DEFIANCE Act | DEFIANCE Act of 2024 | Let victims of sexual deepfakes sue | 1 | 2024-06-12 | 2024-06-12 | Richard J. Durbin (D-IL) | Cynthia M. Lummis (R-WY) | 2024-07-23 | 41 | S. 1837 |  | Passed the Senate 41 days later. No House vote | 2026-12-21 | https://www.congress.gov/bill/118th-congress/senate-bill/3696 |
| 118-s-2770 | S. 2770 | Ban on election deepfakes | Protect Elections from Deceptive AI Act | Ban knowingly spreading deceptive AI-made images, audio or video, other than satire, to sway a federal election or raise money | 1 | 2024-07-31 | 2024-07-31 | Amy Klobuchar (D-MN) | Deb Fischer (R-NE) |  |  |  |  | No vote in the full Senate | 2026-12-21 | https://www.congress.gov/bill/118th-congress/senate-bill/2770 |
| 118-s-3875 | S. 3875 | AI notice on political ads | AI Transparency in Elections Act of 2024 | Require a notice on political ads that use images, audio or video made or materially altered with AI | 1 | 2024-07-31 | 2024-07-31 | Amy Klobuchar (D-MN) | Deb Fischer (R-NE) |  |  |  |  | No vote in the full Senate | 2026-12-21 | https://www.congress.gov/bill/118th-congress/senate-bill/3875 |
| 118-s-4569 | S. 4569 | TAKE IT DOWN Act | TAKE IT DOWN Act | Make it a crime to publish intimate images without consent, AI-made ones too, and have online platforms remove them on request | 2 | 2024-09-25 | 2024-09-25 | Ted Cruz (R-TX) | Cory A. Booker (D-NJ) | 2024-12-03 | 69 | S. 146 | 2025-05-19 | Passed the Senate 69 days later. A new bill became law in 2025 | 2026-12-21 | https://www.congress.gov/bill/118th-congress/senate-bill/4569 |
| 119-s-5417 | S. 5417 | AI Emergency Button Act | AI Emergency Button Act | Require that a person can shut down an advanced AI system | 1 | 2026-09-16 | 2026-09-16 | John Kennedy (R-LA) | Rand Paul (R-KY) |  |  |  |  | Still in committee | 2026-12-21 | https://www.congress.gov/bill/119th-congress/senate-bill/5417 |
| 119-s-5576 | S. 5576 | AI Risk Management and Security Act | Artificial Intelligence Risk Management and Security Act of 2026 | Set up a safety board to propose binding standards for makers of the most advanced AI | 1 | 2026-09-29 | 2026-09-29 | Mark R. Warner (D-VA) | Ted Cruz (R-TX) |  |  |  |  | Still in committee | 2026-12-21 | https://www.congress.gov/bill/119th-congress/senate-bill/5576 |
| 119-s-4591 | S. 4591 | NO FAKES Act | NO FAKES Act of 2026 | Give people a right over AI-made copies of their voice and likeness, with exceptions such as news and satire | 3 | 2026-09-30 | 2026-12-16 | Marsha Blackburn (R-TN) | Ted Cruz (R-TX) |  |  |  |  | No vote in the full Senate yet | 2026-12-21 | https://www.congress.gov/bill/119th-congress/senate-bill/4591 |
