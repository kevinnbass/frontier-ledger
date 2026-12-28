# Versions of AI bills

Table `ai-bill-prints` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One version of a bill or resolution that names AI in at least one of its versions.

Note: Versions only: single amendments, adopted or failed, are left out. Text struck out in a print of Congress is not counted, by the marks in the official file. Days are those of the step that made the version, from a table read against the records; a blank day is not proven. Where the order of the versions is proven, each row adds up: ai_sentences of the version before, plus came_in, came_back, had_no_ai_word, from_earlier_sentences and older_law, less went_out, lost_ai_word and into_other_sentences, is ai_sentences. Where it is not proven these columns are blank.

- Rows: 7736
- CSV: [ai-bill-prints.csv](ai-bill-prints.csv)
- Key: `print_key`
- Shown on the site at: `#/bill-text`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bill_key | state-ai-measures | measure_key | 6178 | 1558 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| print_key | id | Bill and place of the version in the order. |
| bill_key | string | Key of the bill: place, session and number. |
| version_as_labeled | string | The version as the legislature labels it. |
| day | date | Day of the step that made the version. Blank if not proven. |
| step | string | The step in plain words, this site’s own label: introduced, committee, committee print (a version a committee wrote and the chamber did not adopt), floor, conference, amended, passed (as passed; also for bills that were vetoed), law (the text that became law), or first (the first version this site holds; its step is not known). |
| first_public | date | An earlier day on which the same words were filed or posted. |
| ai_sentences | integer | Sentences in this version that name AI; can be 0. |
| came_in | integer | AI sentences less than half like any one sentence of an earlier version, measured in groups of three words. |
| changed | integer | AI sentences at least half like one earlier AI sentence, measured in groups of three words, and not the same. They stood before and stand after, so they do not change the total. |
| went_out | integer | AI sentences of the version before that are gone without a changed successor. |
| came_back | integer | AI sentences that stood in an earlier version, were missing from the one before, and stand here again. |
| had_no_ai_word | integer | AI sentences that stood in the bill before without a word on AI. |
| from_earlier_sentences | integer | AI sentences built from sentences the bill already had, cut or joined in another way. |
| older_law | integer | AI sentences that an older act has, or that may be older law because the texts do not show struck words. |
| lost_ai_word | integer | AI sentences of the version before that stand here without a word on AI. |
| into_other_sentences | integer | AI sentences of the version before whose words now stand in other sentences. |
| text_url | url | The text, or for California the bill’s official page, which shows all versions: choose the date there. |

## Rows

First 20 of 7736 rows. The whole table is the CSV.

| print_key | bill_key | version_as_labeled | day | step | first_public | ai_sentences | came_in | changed | went_out | came_back | had_no_ai_word | from_earlier_sentences | older_law | lost_ai_word | into_other_sentences | text_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ak-20232024-HB107\|1 | ak-20232024-HB107 | HB 107 | 2023-03-13 | introduced |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0107A |
| ak-20232024-HB107\|2 | ak-20232024-HB107 | CSHB 107(JUD) | 2024-05-02 | committee |  | 2 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0107B |
| ak-20232024-HB129\|1 | ak-20232024-HB129 | HB 129 | 2023-03-22 | introduced |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0129A |
| ak-20232024-HB129\|2 | ak-20232024-HB129 | CSHB 129(STA) | 2023-04-28 | committee |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0129B |
| ak-20232024-HB129\|3 | ak-20232024-HB129 | CSHB 129(JUD) | 2024-01-18 | committee |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0129C |
| ak-20232024-HB129\|4 | ak-20232024-HB129 | SCS CSHB 129(STA) | 2024-05-03 | committee |  | 7 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0129D |
| ak-20232024-HB129\|5 | ak-20232024-HB129 | SCS CSHB 129(FIN) | 2024-05-14 | committee |  | 12 | 12 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0129E |
| ak-20232024-HB129\|6 | ak-20232024-HB129 | SCS CSHB 129(FIN) am S | 2024-05-15 | floor |  | 13 | 1 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0129F |
| ak-20232024-HB271\|1 | ak-20232024-HB271 | HB 271 | 2024-01-16 | introduced |  | 1 |  |  |  |  |  |  |  |  |  | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0271A |
| ak-20232024-HB306\|1 | ak-20232024-HB306 | HB 306 | 2024-02-02 | introduced |  | 16 |  |  |  |  |  |  |  |  |  | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0306A |
| ak-20232024-HB352\|1 | ak-20232024-HB352 | HB 352 | 2024-02-20 | introduced |  | 1 |  |  |  |  |  |  |  |  |  | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0352A |
| ak-20232024-HB358\|1 | ak-20232024-HB358 | HB 358 | 2024-02-20 | introduced |  | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0358A |
| ak-20232024-HB358\|2 | ak-20232024-HB358 | CSHB 358(JUD) | 2024-04-08 | committee |  | 10 | 10 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0358B |
| ak-20232024-HB358\|3 | ak-20232024-HB358 | CSHB 358(2d JUD) | 2024-05-02 | committee |  | 10 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0358C |
| ak-20232024-HB358\|4 | ak-20232024-HB358 | SCS CSHB 358(JUD) | 2024-05-13 | committee |  | 12 | 4 | 7 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=HB0358D |
| ak-20232024-SB177\|1 | ak-20232024-SB177 | SB 177 | 2024-01-16 | introduced |  | 16 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=SB0177A |
| ak-20232024-SB177\|2 | ak-20232024-SB177 | CSSB 177(STA) | 2024-04-24 | committee |  | 21 | 9 | 9 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=SB0177B |
| ak-20232024-SB262\|1 | ak-20232024-SB262 | SB 262 | 2024-04-02 | introduced |  | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=SB0262A |
| ak-20232024-SB262\|2 | ak-20232024-SB262 | CSSB 262(STA) | 2024-04-24 | committee |  | 16 | 12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/33?Hsid=SB0262B |
| ak-20232024-SCR28\|1 | ak-20232024-SCR28 | SCR 28 | 2024-05-13 | introduced |  | 3 |  |  |  |  |  |  |  |  |  | https://www.akleg.gov/basis/Bill/Text/33?Hsid=SCR028A |
