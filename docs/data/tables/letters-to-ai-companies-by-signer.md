# Letters to AI companies, by signer

Table `letters-to-ai-companies-by-signer` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One letter to a company and one member of Congress its table entry names as a signer.

Note: The entry names the leading signers, not all of them, so a member can have signed more letters. signer_count is the number of all signers. member_key and bioguide are blank for people not on the roster.

- Rows: 277
- CSV: [letters-to-ai-companies-by-signer.csv](letters-to-ai-companies-by-signer.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/letters-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 273 | 0 |
| letter_id | letters-to-ai-companies | letter_id | 277 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Letter and place of the name in it. |
| letter_id | id | Key in letters-to-ai-companies. |
| day | date | Date of the letter. |
| bioguide | id | Congressional Bioguide ID. Blank for people not on the roster. |
| member_key | id | Member key used in this site’s addresses. Blank for people not on the roster. |
| member | string | Name on the roster. Blank for people not on it. |
| printed_name | string | Name as letters-to-ai-companies prints it. |
| companies | list | Companies that got the letter, separated by semicolons. |
| asks_about_ai | string | Whether the letter asks about AI. |
| subject | string | Subject of the letter. |
| asks | string | What the letter asks. |
| answer | string | What is known of an answer. |
| signer_count | integer | Number of all signers. |
| letter_url | url | Address of the letter itself. |

## Rows

First 20 of 277 rows. The whole table is the CSV.

| row_id | letter_id | day | bioguide | member_key | member | printed_name | companies | asks_about_ai | subject | asks | answer | signer_count | letter_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2023-03-21-bennet/1 | 2023-03-21-bennet | 2023-03-21 | B001267 | bennet | Michael F. Bennet | Michael Bennet | Google; Meta; Microsoft; OpenAI; Snap | yes | Children and chatbots | How chatbots are made safe for young users | None found | 1 | https://www.bennet.senate.gov/wp-content/uploads/2024/08/cache-files-8-f-8f63fe07-10a4-42a6-b776-5ecbe327a1d3-dae9c8f17cca8adba24c311ab76a4872-bennet-generative-ai-and-youth-safety-letter-final.pdf |
| 2023-04-26-warner/1 | 2023-04-26-warner | 2023-04-26 | W000805 | warner | Mark R. Warner | Mark Warner | Anthropic; Apple; Google; Meta; Microsoft; Midjourney; OpenAI; Percipient.ai; Scale AI; Stability AI | yes | Safety tests and security | How AI models are secured against attack and misuse | None found | 1 | https://www.warner.senate.gov/public/_cache/files/6/a/6a3c18f1-af82-4192-b419-888c1aacdc15/1753530559E4BD96D6599371A6387246.ai-letter---combined---final.pdf |
| 2023-06-06-blumenthal/1 | 2023-06-06-blumenthal | 2023-06-06 | B001277 | blumenthal | Richard Blumenthal | Richard Blumenthal | Meta | yes | Safety tests and security | How the LLaMA model leaked and what risks were weighed | None found | 2 | https://www.blumenthal.senate.gov/imo/media/doc/06062023metallamamodelleakletter.pdf |
| 2023-06-06-blumenthal/2 | 2023-06-06-blumenthal | 2023-06-06 | H001089 | hawley | Josh Hawley | Josh Hawley | Meta | yes | Safety tests and security | How the LLaMA model leaked and what risks were weighed | None found | 2 | https://www.blumenthal.senate.gov/imo/media/doc/06062023metallamamodelleakletter.pdf |
| 2023-06-20-klobuchar/1 | 2023-06-20-klobuchar | 2023-06-20 | K000367 | klobuchar | Amy Klobuchar | Amy Klobuchar | Google; Meta; xAI and X | yes | Elections | How platforms prepare for AI fakes after staff cuts | None found | 3 | https://www.klobuchar.senate.gov/public/_cache/files/a/8/a88fb4cc-351c-415f-a33a-3a7c09898359/1E75A9EB0203419E35677A8DDC694B1E.6222023-letter.pdf |
| 2023-06-20-klobuchar/2 | 2023-06-20-klobuchar | 2023-06-20 | D000563 | durbin | Richard J. Durbin | Dick Durbin | Google; Meta; xAI and X | yes | Elections | How platforms prepare for AI fakes after staff cuts | None found | 3 | https://www.klobuchar.senate.gov/public/_cache/files/a/8/a88fb4cc-351c-415f-a33a-3a7c09898359/1E75A9EB0203419E35677A8DDC694B1E.6222023-letter.pdf |
| 2023-06-20-klobuchar/3 | 2023-06-20-klobuchar | 2023-06-20 | W000800 | welch | Peter Welch | Peter Welch | Google; Meta; xAI and X | yes | Elections | How platforms prepare for AI fakes after staff cuts | None found | 3 | https://www.klobuchar.senate.gov/public/_cache/files/a/8/a88fb4cc-351c-415f-a33a-3a7c09898359/1E75A9EB0203419E35677A8DDC694B1E.6222023-letter.pdf |
| 2023-06-29-bennet/1 | 2023-06-29-bennet | 2023-06-29 | B001267 | bennet | Michael F. Bennet | Michael Bennet | Anthropic; Google; Meta; Microsoft; Midjourney; OpenAI; Stability AI; TikTok and ByteDance; xAI and X | yes | Elections | How AI-made content is labeled | None found | 1 | https://www.bennet.senate.gov/wp-content/uploads/2024/08/cache-files-4-2-42c8ac03-aa41-4570-a757-0700148d25c7-1db726029a12a033ebd029c2cb63b2e2-ai-disclosure-letter-final.pdf |
| 2023-08-08-warner/1 | 2023-08-08-warner | 2023-08-08 | W000805 | warner | Mark R. Warner | Mark Warner | Google | yes | Harm to users | How a medical chatbot is used in hospitals | None found | 1 | https://www.warner.senate.gov/wp-content/uploads/media/doc/8.7.23%20Letter%20to%20Google%20on%20Med-PaLM%202.pdf |
| 2023-08-10-warner/1 | 2023-08-10-warner | 2023-08-10 | W000805 | warner | Mark R. Warner | Mark Warner | Google; OpenAI; Snap | yes | Harm to users | A plan to stop chatbots from promoting eating disorders | None found | 1 | https://www.warner.senate.gov/newsroom/press-releases/warner-presses-ai-companies-to-stop-promoting-eating-disorders/ |
| 2023-08-16-warner/1 | 2023-08-16-warner | 2023-08-16 | W000805 | warner | Mark R. Warner | Mark Warner | Amazon; Anthropic; Apple; Databricks; Google; Inflection AI; Meta; Microsoft; Midjourney; Mistral AI; OpenAI; Scale AI; Stability AI | yes | Safety tests and security | Whether companies keep or join the voluntary AI safety commitments | None found | 1 | https://www.warner.senate.gov/public/_cache/files/2/e/2e76e3e2-4165-40b3-8ffc-096ae9691492/837F11BCC0DE260CB9BA181FE21AF51C.ai-security-commitments-letters.pdf |
| 2023-09-13-markey/1 | 2023-09-13-markey | 2023-09-13 | M000133 | markey | Edward J. Markey | Edward Markey | Amazon; Anthropic; Google; IBM; Inflection AI; Meta; Microsoft; OpenAI; Scale AI | yes | Jobs and workers | Pay and conditions of the workers who label AI data | None found | 8 | https://www.markey.senate.gov/imo/media/doc/letter_to_artificial_intelligence_companies_on_data_worker_labor_conditions_-_091323pdf1.pdf |
| 2023-09-13-markey/2 | 2023-09-13-markey | 2023-09-13 | J000298 | jayapal | Pramila Jayapal | Pramila Jayapal | Amazon; Anthropic; Google; IBM; Inflection AI; Meta; Microsoft; OpenAI; Scale AI | yes | Jobs and workers | Pay and conditions of the workers who label AI data | None found | 8 | https://www.markey.senate.gov/imo/media/doc/letter_to_artificial_intelligence_companies_on_data_worker_labor_conditions_-_091323pdf1.pdf |
| 2023-09-27-markey/1 | 2023-09-27-markey | 2023-09-27 | M000133 | markey | Edward J. Markey | Edward Markey | Meta | yes | Children and chatbots | A pause on chatbots for young users | Public | 1 | https://markey.senate.gov/download/letter-to-meta-on-ai-chatbots_-september-2023pdf?download=1 |
| 2023-10-05-klobuchar/1 | 2023-10-05-klobuchar | 2023-10-05 | K000367 | klobuchar | Amy Klobuchar | Amy Klobuchar | Meta; xAI and X | yes | Elections | How AI-made political ads are handled | None found | 2 | https://www.klobuchar.senate.gov/public/index.cfm/2023/10/klobuchar-and-clarke-ask-meta-and-x-how-they-will-address-ai-generated-political-advertisements-on-their-platforms |
| 2023-10-05-klobuchar/2 | 2023-10-05-klobuchar | 2023-10-05 | C001067 | clarke | Yvette D. Clarke | Yvette Clarke | Meta; xAI and X | yes | Elections | How AI-made political ads are handled | None found | 2 | https://www.klobuchar.senate.gov/public/index.cfm/2023/10/klobuchar-and-clarke-ask-meta-and-x-how-they-will-address-ai-generated-political-advertisements-on-their-platforms |
| 2023-10-18-klobuchar/1 | 2023-10-18-klobuchar | 2023-10-18 | K000367 | klobuchar | Amy Klobuchar | Amy Klobuchar | Amazon | yes | Elections | How Alexa stops repeating false election claims | None found | 2 | https://www.klobuchar.senate.gov/public/_cache/files/e/f/ef494f41-a217-4369-9d44-b46ec197e04a/199FA3677F2FDDCD273B0CD131781EFE.101923-letter.pdf |
| 2023-10-18-klobuchar/2 | 2023-10-18-klobuchar | 2023-10-18 | M001206 | morelle | Joseph D. Morelle | Joseph Morelle | Amazon | yes | Elections | How Alexa stops repeating false election claims | None found | 2 | https://www.klobuchar.senate.gov/public/_cache/files/e/f/ef494f41-a217-4369-9d44-b46ec197e04a/199FA3677F2FDDCD273B0CD131781EFE.101923-letter.pdf |
| 2023-11-08-kilmer/1 | 2023-11-08-kilmer | 2023-11-08 |  |  |  | Derek Kilmer | Adobe; Amazon; Anthropic; Google; Inflection AI; Meta; Microsoft; Midjourney; OpenAI; Snap; TikTok and ByteDance; xAI and X | yes | Sexual images and deepfakes | How deceptive AI images and video are found and labeled | None found | 30 | https://newdemocratcoalition.house.gov/imo/media/doc/ndc_ai_letter.pdf |
| 2023-11-08-kilmer/2 | 2023-11-08-kilmer | 2023-11-08 |  |  |  | Ann McLane Kuster | Adobe; Amazon; Anthropic; Google; Inflection AI; Meta; Microsoft; Midjourney; OpenAI; Snap; TikTok and ByteDance; xAI and X | yes | Sexual images and deepfakes | How deceptive AI images and video are found and labeled | None found | 30 | https://newdemocratcoalition.house.gov/imo/media/doc/ndc_ai_letter.pdf |
