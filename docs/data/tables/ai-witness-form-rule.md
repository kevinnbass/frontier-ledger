# What House witnesses must disclose

Table `ai-witness-form-rule` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One passage of the House rule on what witnesses disclose, or one question of a committee’s form.

Note: Exact words.

- Rows: 4
- CSV: [ai-witness-form-rule.csv](ai-witness-form-rule.csv)
- Key: `key`
- Shown on the site at: `#/analysis/foreign-money-in-ai-witness-forms`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Short name of the passage. |
| subject | string | What the passage is about. |
| words | string | Exact words of the rule or of the form. |
| place | string | Place in the rules, or item, witness and day of the form. |
| url | url | The rules of the House, or the form. |

## Rows

All 4 rows.

| key | subject | words | place | url |
| --- | --- | --- | --- | --- |
| who | Who must disclose, and what | (B) In the case of a witness appearing in a non-governmental capacity, a written statement of proposed testimony shall include— (i) a curriculum vitae; (ii) a disclosure of any Federal grants or contracts, or contracts, grants, or payments originating with a foreign government, received during the past 36 months by the witness or by an entity represented by the witness and related to the subject matter of the hearing; and (iii) a disclosure of whether the witness is a fiduciary (including, but not limited to, a director, officer, advisor, or resident agent) of any organization or entity that has an interest in the subject matter of the hearing. | Rule XI, clause 2(g)(5)(B) | https://rules.house.gov/sites/evo-subsites/rules.house.gov/files/documents/houserules119thupdated.pdf |
| amounts | Amounts and countries | (C) The disclosure referred to in subdivision (B)(ii) shall include— (i) the amount and source of each Federal grant (or subgrant thereof) or contract (or subcontract thereof) related to the subject matter of the hearing; and (ii) the amount and country of origin of any payment or contract related to the subject matter of the hearing originating with a foreign government. | Rule XI, clause 2(g)(5)(C) | https://rules.house.gov/sites/evo-subsites/rules.house.gov/files/documents/houserules119thupdated.pdf |
| form-date | One form of the Energy and Commerce Committee: money since a fixed date | Please list any Federal grants or contracts, or contracts or payments originating with a foreign government, that you or the entity(ies) you represent have received on or after January 1, 2020. Only grants, contracts, or payments related to the subject matter of the hearing must be listed. | Item 5, form of Jim Shea, June 4, 2025 | https://docs.house.gov/meetings/IF/IF16/20250604/118333/HHRG-119-IF16-TTF-SheaJ-20250604.pdf |
| form-china | Form of the Select Committee on China: whose foreign money | Please list any payments or grants from a foreign government, foreign political party, or agent thereof within the past 36 months to any entity from which you receive compensation of more than $10,000/year. | Item 6, form of Jack Clark, June 25, 2025 | https://docs.house.gov/meetings/ZS/ZS00/20250625/118428/HHRG-119-ZS00-TTF-ClarkJ-20250625.pdf |
