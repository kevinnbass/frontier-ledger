# What OpenAI’s nonprofit holds

Table `openai-nonprofit-holdings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One thing the OpenAI Foundation held at the end of 2025, with its amount on the books and in the notes.

Note: Amounts on the books and estimates in the notes are two kinds of figure. They are not to be added.

- Rows: 3
- CSV: [openai-nonprofit-holdings.csv](openai-nonprofit-holdings.csv)
- Key: `holding`
- Shown on the site at: `#/analysis/openai-nonprofit-return`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| holding | id | What the nonprofit holds. |
| book_usd | usd | Amount in total assets on the books of the return. |
| booked_at | string | How the amount was set. |
| note_usd | usd | Estimate in a note of the return. Rounded there. Blank where no note gives one. |
| note_value | string | The same estimate in words. |
| first_value_usd | usd | Value of the warrant when it was first booked in 2025. |
| gain_usd | usd | Rise in the value of the warrant by the end of 2025. |
| company_assets_share_usd | usd | Share of the assets of OpenAI Group that the return gives for the nonprofit. Not a value of the shares. |
| return_words | string | Exact words of the return. |
| company_words | string | Exact words of OpenAI’s page on its structure. |
| place | string | Where in the return. |
| day | date | Day of the amounts. |
| return_url | url | The return, as the tax agency released it. |

## Rows

All 3 rows.

| holding | book_usd | booked_at | note_usd | note_value | first_value_usd | gain_usd | company_assets_share_usd | return_words | company_words | place | day | return_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shares in OpenAI | 0 | cost | 140200000000 | $140.2 billion |  |  | 150142617612 | THE FOUNDATION'S SHARES OF CLASS N COMMON STOCK, CLASS A COMMON STOCK, AND SERIES A-1 PREFERRED STOCK IN THE PBC ARE CARRIED AT A COST BASIS OF ZERO, REFLECTING THAT NO CONSIDERATION WAS PAID BY THE FOUNDATION TO ACQUIRE ITS INTEREST. AS OF DECEMBER 31, 2025, THE ESTIMATED FAIR MARKET VALUE OF THE INVESTMENT WAS $140.2 BILLION. | the OpenAI Foundation holds a 26% equity stake in OpenAI Group, worth approximately $130B based on OpenAI Group’s current valuation. In addition to this 26% stake, the OpenAI Foundation also holds a warrant | Schedule D, Part VII and its note | 2025-12-31 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| Warrant for more shares | 26830000000 | estimated market value | 26800000000 | $26.8 billion | 23330000000 | 3500000000 |  | A WARRANT EXERCISABLE FOR ADDITIONAL PBC CLASS A COMMON STOCK IF THE PBC REACHES A VALUATION MILESTONE AT EXPIRATION. AS OF DECEMBER 31, 2025, THE ESTIMATED FAIR VALUE OF THE OPENAI FOUNDATION WARRANT WAS $26.8B USING THE BLACK-SCHOLES OPTION-PRICING MODEL. | If OpenAI Group’s share price increases greater than tenfold after 15 years, the OpenAI Foundation will receive significant additional equity. | Schedule D, Part VII and Schedule O, note on Part X, line 12 | 2025-12-31 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| Everything else | 19869634 | mostly cash |  | no estimate |  |  |  |  |  | Part X | 2025-12-31 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
