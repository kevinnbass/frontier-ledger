# Shared wording with the FRONTIER Act

Table `frontier-act-shared-wording` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One text compared with the FRONTIER Act as introduced, at one length of word run.

Note: Shared wording shows no authorship. Shares are shares of the act’s runs, not of the other text’s.

- Rows: 15
- CSV: [frontier-act-shared-wording.csv](frontier-act-shared-wording.csv)
- Key: `comparison_id`
- Shown on the site at: `#/analysis/frontier-act-shared-wording`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| comparison_id | id | The other text and the length of the word run. |
| text_key | string | Short key of the other text. |
| card_label | string | Short name of the other text for the picture. |
| other_text | string | Title of the other text, such as Anthropic’s Advanced AI Framework. |
| publisher | string | Who published or introduced the other text. |
| text_date | string | Date of the other text; year and month only where it prints no day. |
| date_shown | string | The same date in words. |
| date_basis | string | Where the date comes from. |
| words_in_a_row | integer | Length of each run in words. After NFKC normalization and lowercasing use runs of a–z and 0–9, dropping numbers without letters. |
| act_sequences | integer | Different runs of this length in the act. |
| other_sequences | integer | Different runs of this length in the other text. |
| shared | integer | Runs found in both texts. Among 11,477 other House bills with introduced XML in the files of Dec. 23, 2026, H.R. 11244 shares the most. |
| share_percent | number | Percent of the act’s different runs that also stand in the other text, to two decimals. For the draft at eight words the share is 21.12% without section headings and paragraph letters, 17.47% when words split at line ends are left apart, 23.72% when numbers count as words and 19.70% when capitals, punctuation and numbers are kept. |
| share | string | The same share with its percent sign, for display. |
| share_rounded | string | The same share in whole percent, for headlines: under 1% where it is smaller, none where no run is shared. |
| act_introduced | date | Day the act was introduced. A newer draft released on Dec. 16, 2026, is not compared. |
| other_url | url | Address of the other text. |
| act_url | url | Address of the act. |

## Rows

All 15 rows.

| comparison_id | text_key | card_label | other_text | publisher | text_date | date_shown | date_basis | words_in_a_row | act_sequences | other_sequences | shared | share_percent | share | share_rounded | act_introduced | other_url | act_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| draft-6 | draft | June discussion draft | Great American Artificial Intelligence Act of 2026, discussion draft | Rep. Obernolte for himself and Rep. Trahan | 2026-06-02 | June 2, 2026 | day printed on every page | 6 | 10189 | 32767 | 2888 | 28.34 | 28.34% | 28% | 2026-07-23 | https://trahan.house.gov/uploadedfiles/the_great_american_ai_act_discussion_draft.pdf | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| draft-8 | draft | June discussion draft | Great American Artificial Intelligence Act of 2026, discussion draft | Rep. Obernolte for himself and Rep. Trahan | 2026-06-02 | June 2, 2026 | day printed on every page | 8 | 10574 | 34441 | 2556 | 24.17 | 24.17% | 24% | 2026-07-23 | https://trahan.house.gov/uploadedfiles/the_great_american_ai_act_discussion_draft.pdf | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| draft-10 | draft | June discussion draft | Great American Artificial Intelligence Act of 2026, discussion draft | Rep. Obernolte for himself and Rep. Trahan | 2026-06-02 | June 2, 2026 | day printed on every page | 10 | 10768 | 35445 | 2284 | 21.21 | 21.21% | 21% | 2026-07-23 | https://trahan.house.gov/uploadedfiles/the_great_american_ai_act_discussion_draft.pdf | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| framework-6 | framework | Anthropic’s framework | Anthropic’s Advanced AI Framework | Anthropic | 2026-06 | June 2026 | month printed on the document | 6 | 10189 | 5169 | 30 | 0.29 | 0.29% | under 1% | 2026-07-23 | https://www-cdn.anthropic.com/files/4zrzovbb/website/0a58d567024a8b448ff15158ebc3625328dfcc1f.pdf | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| framework-8 | framework | Anthropic’s framework | Anthropic’s Advanced AI Framework | Anthropic | 2026-06 | June 2026 | month printed on the document | 8 | 10574 | 5191 | 17 | 0.16 | 0.16% | under 1% | 2026-07-23 | https://www-cdn.anthropic.com/files/4zrzovbb/website/0a58d567024a8b448ff15158ebc3625328dfcc1f.pdf | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| framework-10 | framework | Anthropic’s framework | Anthropic’s Advanced AI Framework | Anthropic | 2026-06 | June 2026 | month printed on the document | 10 | 10768 | 5196 | 7 | 0.07 | 0.07% | under 1% | 2026-07-23 | https://www-cdn.anthropic.com/files/4zrzovbb/website/0a58d567024a8b448ff15158ebc3625328dfcc1f.pdf | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| transparency-6 | transparency | Anthropic’s transparency proposal | Proposed Frontier Model Transparency Framework | Anthropic | 2025-07-07 | July 7, 2025 | day of the company’s article about it | 6 | 10189 | 423 | 0 | 0.00 | 0.00% | none | 2026-07-23 | https://assets.claude.com/19cc4bf9eb6a94f9762ac67368f3322cf82b09fe.pdf | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| transparency-8 | transparency | Anthropic’s transparency proposal | Proposed Frontier Model Transparency Framework | Anthropic | 2025-07-07 | July 7, 2025 | day of the company’s article about it | 8 | 10574 | 421 | 0 | 0.00 | 0.00% | none | 2026-07-23 | https://assets.claude.com/19cc4bf9eb6a94f9762ac67368f3322cf82b09fe.pdf | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| transparency-10 | transparency | Anthropic’s transparency proposal | Proposed Frontier Model Transparency Framework | Anthropic | 2025-07-07 | July 7, 2025 | day of the company’s article about it | 10 | 10768 | 419 | 0 | 0.00 | 0.00% | none | 2026-07-23 | https://assets.claude.com/19cc4bf9eb6a94f9762ac67368f3322cf82b09fe.pdf | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| hr11244-6 | hr11244 | Yearly defense bill | National Defense Authorization Act for Fiscal Year 2027 (H.R. 11244) | Rep. Rogers | 2026-12-08 | Dec. 8, 2026 | day of introduction | 6 | 10189 | 470715 | 331 | 3.25 | 3.25% | 3% | 2026-07-23 | https://www.govinfo.gov/content/pkg/BILLS-119hr11244ih/html/BILLS-119hr11244ih.htm | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| hr11244-8 | hr11244 | Yearly defense bill | National Defense Authorization Act for Fiscal Year 2027 (H.R. 11244) | Rep. Rogers | 2026-12-08 | Dec. 8, 2026 | day of introduction | 8 | 10574 | 513104 | 161 | 1.52 | 1.52% | 2% | 2026-07-23 | https://www.govinfo.gov/content/pkg/BILLS-119hr11244ih/html/BILLS-119hr11244ih.htm | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| hr11244-10 | hr11244 | Yearly defense bill | National Defense Authorization Act for Fiscal Year 2027 (H.R. 11244) | Rep. Rogers | 2026-12-08 | Dec. 8, 2026 | day of introduction | 10 | 10768 | 537355 | 90 | 0.84 | 0.84% | under 1% | 2026-07-23 | https://www.govinfo.gov/content/pkg/BILLS-119hr11244ih/html/BILLS-119hr11244ih.htm | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| hr1768-6 | hr1768 | Long bill, same committee | Lower Costs for Everyday Americans Act (H.R. 1768) | Rep. Pallone | 2025-03-03 | March 3, 2025 | day of introduction | 6 | 10189 | 69735 | 186 | 1.83 | 1.83% | 2% | 2026-07-23 | https://www.govinfo.gov/content/pkg/BILLS-119hr1768ih/html/BILLS-119hr1768ih.htm | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| hr1768-8 | hr1768 | Highest of 143 long bills | Lower Costs for Everyday Americans Act (H.R. 1768) | Rep. Pallone | 2025-03-03 | March 3, 2025 | day of introduction | 8 | 10574 | 75159 | 98 | 0.93 | 0.93% | under 1% | 2026-07-23 | https://www.govinfo.gov/content/pkg/BILLS-119hr1768ih/html/BILLS-119hr1768ih.htm | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
| hr1768-10 | hr1768 | Long bill, same committee | Lower Costs for Everyday Americans Act (H.R. 1768) | Rep. Pallone | 2025-03-03 | March 3, 2025 | day of introduction | 10 | 10768 | 78598 | 53 | 0.49 | 0.49% | under 1% | 2026-07-23 | https://www.govinfo.gov/content/pkg/BILLS-119hr1768ih/html/BILLS-119hr1768ih.htm | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm |
