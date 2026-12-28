# Statements for chip export bills and later votes

Table `chip-bill-praise-and-votes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One statement by a House member for a chip export bill, with the member’s votes on two bills in December 2026.

Note: A joint statement by three chairmen has one row for each of them.

- Rows: 27
- CSV: [chip-bill-praise-and-votes.csv](chip-bill-praise-and-votes.csv)
- Key: `statement_id`
- Shown on the site at: `#/analysis/chip-bill-words-and-votes`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | chip-bill-speakers | bioguide | 27 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| statement_id | id | Member, day and bill. |
| bioguide | id | Bioguide identifier of the member. |
| member | string | Name of the member. |
| party | string | Party in the House Clerk’s record. |
| bills | string | Bill or bills the statement is about. The joint statement also names the Remote Access Security Act. |
| said_on | date | Day of the statement or release. |
| words | string | The words, exactly as the record prints them. |
| spoken_by | string | the member, the member’s office, or joint statement. |
| about_the_bill | string | yes where the words judge or recommend the bill; no where they speak of the aim in a release about it. |
| vote_dec16 | string | Vote on H.R. 11244, the yearly defense bill, on Dec. 16, 2026: yes, no or not voting. |
| vote_dec21 | string | Vote on S. 6088, the chip export bill, on Dec. 21, 2026: yes, no or not voting. |
| source_url | url | Address of the record that holds the words. |

## Rows

All 27 rows.

| statement_id | bioguide | member | party | bills | said_on | words | spoken_by | about_the_bill | vote_dec16 | vote_dec21 | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F000454-2025-05-15-c-s-a | F000454 | Bill Foster | Democrat | Chip Security Act | 2025-05-15 | I’m proud to lead the effort on this bipartisan legislation, which is an important step in protecting our exports | the member | yes | no | yes | https://huizenga.house.gov/news/documentsingle.aspx?DocumentID=404076 |
| H001058-2025-05-15-c-s-a | H001058 | Bill Huizenga | Republican | Chip Security Act | 2025-05-15 | The Chips Security Act is a bipartisan solution that strengthens our ability to protect American interests as well as our technological advances. | the member | yes | yes | yes | https://huizenga.house.gov/news/documentsingle.aspx?DocumentID=404076 |
| K000391-2025-05-15-c-s-a | K000391 | Raja Krishnamoorthi | Democrat | Chip Security Act | 2025-05-15 | This bipartisan legislation will help ensure our most advanced technologies don’t end up in the wrong hands | the member | yes | no | yes | https://huizenga.house.gov/news/documentsingle.aspx?DocumentID=404076 |
| M001194-2025-06-25-c-s-a | M001194 | John R. Moolenaar | Republican | Chip Security Act | 2025-06-25 | That is why I have introduced, along with many others, the Chip Security Act to require location verification on advanced AI chips | the member | yes | yes | yes | https://docs.house.gov/meetings/ZS/ZS00/20250625/118428/HHRG-119-ZS00-Transcript-20250625.pdf |
| C001087-2025-12-19-a-o-a | C001087 | Eric A. "Rick" Crawford | Republican | AI OVERWATCH Act | 2025-12-19 | I am proud to join my colleague Chairman Mast in introducing this legislation vital to the future stability and security of not just the United States but the globe. | the member | yes | yes | yes | https://foreignaffairs.house.gov/news/press-releases/chairman-mast-introduces-ai-overwatch-act-to-secure-america-s-technological-dominance |
| H001058-2025-12-19-a-o-a | H001058 | Bill Huizenga | Republican | AI OVERWATCH Act | 2025-12-19 | AI OVERWATCH ensures America—not China—wins the race for AI dominance | the member | yes | yes | yes | https://foreignaffairs.house.gov/news/press-releases/chairman-mast-introduces-ai-overwatch-act-to-secure-america-s-technological-dominance |
| K000397-2025-12-19-a-o-a | K000397 | Young Kim | Republican | AI OVERWATCH Act | 2025-12-19 | The AI OVERWATCH Act adds an essential layer of congressional oversight of powerful dual-use chips | the member | yes | yes | yes | https://foreignaffairs.house.gov/news/press-releases/chairman-mast-introduces-ai-overwatch-act-to-secure-america-s-technological-dominance |
| L000585-2025-12-19-a-o-a | L000585 | Darin LaHood | Republican | AI OVERWATCH Act | 2025-12-19 | We must take every necessary precaution to ensure these chips do not fall into the hands of those who seek to use AI to undermine the United States | the member | no | yes | yes | https://foreignaffairs.house.gov/news/press-releases/chairman-mast-introduces-ai-overwatch-act-to-secure-america-s-technological-dominance |
| M001199-2025-12-19-a-o-a | M001199 | Brian J. Mast | Republican | AI OVERWATCH Act | 2025-12-19 | The AI OVERWATCH Act ensures Congress has oversight over the sale of advanced AI chips to adversary nations | the member | yes | yes | yes | https://foreignaffairs.house.gov/news/press-releases/chairman-mast-introduces-ai-overwatch-act-to-secure-america-s-technological-dominance |
| S001224-2025-12-19-a-o-a | S001224 | Keith Self | Republican | AI OVERWATCH Act | 2025-12-19 | These chips should and will stay in the United States. | the member | no | yes | yes | https://foreignaffairs.house.gov/news/press-releases/chairman-mast-introduces-ai-overwatch-act-to-secure-america-s-technological-dominance |
| M001194-2026-01-21-a-o-a | M001194 | John R. Moolenaar | Republican | AI OVERWATCH Act | 2026-01-21 | The passage of this legislation out of committee is a critical step toward protecting America’s technological edge | the member | yes | yes | yes | https://chinaselectcommittee.house.gov/media/press-releases/house-committee-passes-legislation-protecting-american-technology |
| M001194-2026-03-26-c-s-a | M001194 | John R. Moolenaar | Republican | Chip Security Act | 2026-03-26 | The Chip Security Act will make it harder to steal from us, and it will protect American jobs and industry. | the member | yes | yes | yes | https://chinaselectcommittee.house.gov/media/press-releases/house-committee-passes-chip-security-act |
| M001199-2026-03-26-c-s-a | M001199 | Brian J. Mast | Republican | Chip Security Act | 2026-03-26 | If we're going to export advanced AI chips, we need confidence that they don’t end up in the hands of the Chinese military. | the member | no | yes | yes | https://foreignaffairs.house.gov/news/press-releases/chairman-mast-hfac-advances-chip-security-act |
| B001322-2026-04-03-m-a | B001322 | Michael Baumgartner | Republican | MATCH Act | 2026-04-03 | I introduced the MATCH Act to ensure that America and our allies move in lockstep to close these gaps | the member | yes | yes | yes | https://chinaselectcommittee.house.gov/media/press-releases/moolenaar-cosponsors-bipartisan-bill-to-tighten-controls-on-high-tech-chipmaking-equipment |
| G000592-2026-04-03-m-a | G000592 | Jared F. Golden | Democrat | MATCH Act | 2026-04-03 | I’m proud to be a part of a bipartisan coalition supporting the MATCH Act | the member | yes | no | yes | https://chinaselectcommittee.house.gov/media/press-releases/moolenaar-cosponsors-bipartisan-bill-to-tighten-controls-on-high-tech-chipmaking-equipment |
| G000604-2026-04-03-m-a | G000604 | Maggie Goodlander | Democrat | MATCH Act | 2026-04-03 | Our bipartisan MATCH Act is about closing dangerous loopholes that China is exploiting | the member | yes | no | yes | https://chinaselectcommittee.house.gov/media/press-releases/moolenaar-cosponsors-bipartisan-bill-to-tighten-controls-on-high-tech-chipmaking-equipment |
| H001058-2026-04-03-m-a | H001058 | Bill Huizenga | Republican | MATCH Act | 2026-04-03 | The bipartisan MATCH Act advances the security, economic prosperity, and technological leadership of the United States | the member | yes | yes | yes | https://chinaselectcommittee.house.gov/media/press-releases/moolenaar-cosponsors-bipartisan-bill-to-tighten-controls-on-high-tech-chipmaking-equipment |
| L000599-2026-04-03-m-a | L000599 | Michael Lawler | Republican | MATCH Act | 2026-04-03 | This legislation helps protect American innovation, secure our supply chains, and ensures a level playing field with our allies | the member | yes | yes | yes | https://chinaselectcommittee.house.gov/media/press-releases/moolenaar-cosponsors-bipartisan-bill-to-tighten-controls-on-high-tech-chipmaking-equipment |
| M001194-2026-04-03-m-a | M001194 | John R. Moolenaar | Republican | MATCH Act | 2026-04-03 | There is an urgent need to pass this bipartisan legislation and protect our advantage in chip making | the member | yes | yes | yes | https://chinaselectcommittee.house.gov/media/press-releases/moolenaar-cosponsors-bipartisan-bill-to-tighten-controls-on-high-tech-chipmaking-equipment |
| M001218-2026-04-03-m-a | M001218 | Richard McCormick | Republican | MATCH Act | 2026-04-03 | The MATCH Act is about closing those gaps and making sure our allies stand shoulder-to-shoulder with us | the member | yes | yes | not voting | https://chinaselectcommittee.house.gov/media/press-releases/moolenaar-cosponsors-bipartisan-bill-to-tighten-controls-on-high-tech-chipmaking-equipment |
| M001231-2026-04-03-m-a | M001231 | John W. Mannion | Democrat | MATCH Act | 2026-04-03 | The MATCH Act safeguards the tools, technology, jobs, and know-how that will keep the United States ahead of China | the member | yes | no | yes | https://chinaselectcommittee.house.gov/media/press-releases/moolenaar-cosponsors-bipartisan-bill-to-tighten-controls-on-high-tech-chipmaking-equipment |
| S001229-2026-04-03-m-a | S001229 | Jefferson Shreve | Republican | MATCH Act | 2026-04-03 | The bipartisan MATCH Act brings the United States and our partners into alignment | the member | yes | yes | yes | https://chinaselectcommittee.house.gov/media/press-releases/moolenaar-cosponsors-bipartisan-bill-to-tighten-controls-on-high-tech-chipmaking-equipment |
| M001199-2026-04-22-m-a | M001199 | Brian J. Mast | Republican | MATCH Act | 2026-04-22 | This bill would address one of the gravest issues we face today | the member | yes | yes | yes | https://foreignaffairs.house.gov/news/press-releases/chairman-mast-hfac-advances-match-act |
| K000391-2026-09-23-a-o-a | K000391 | Raja Krishnamoorthi | Democrat | AI OVERWATCH Act | 2026-09-23 | He urged Congress to adopt the AI Overwatch Act | the member’s office | yes | no | yes | https://krishnamoorthi.house.gov/media/press-releases/krishnamoorthi-presses-ai-experts-extinction-risk-china-chip-loopholes-and |
| C001087-2026-11-12-a-o-a-c-s-a-a-m-a | C001087 | Eric A. "Rick" Crawford | Republican | AI OVERWATCH Act, Chip Security Act and MATCH Act | 2026-11-12 | Congress must immediately pass the AI OVERWATCH Act, Chip Security Act, MATCH Act, and Remote Access Security Act in the NDAA | joint statement | yes | yes | yes | https://chinaselectcommittee.house.gov/media/press-releases/chairmen-moolenaar-mast-and-crawford-send-second-request-to-jensen-huang-and-nvidia-to-brief-congress |
| M001194-2026-11-12-a-o-a-c-s-a-a-m-a | M001194 | John R. Moolenaar | Republican | AI OVERWATCH Act, Chip Security Act and MATCH Act | 2026-11-12 | Congress must immediately pass the AI OVERWATCH Act, Chip Security Act, MATCH Act, and Remote Access Security Act in the NDAA | joint statement | yes | yes | yes | https://chinaselectcommittee.house.gov/media/press-releases/chairmen-moolenaar-mast-and-crawford-send-second-request-to-jensen-huang-and-nvidia-to-brief-congress |
| M001199-2026-11-12-a-o-a-c-s-a-a-m-a | M001199 | Brian J. Mast | Republican | AI OVERWATCH Act, Chip Security Act and MATCH Act | 2026-11-12 | Congress must immediately pass the AI OVERWATCH Act, Chip Security Act, MATCH Act, and Remote Access Security Act in the NDAA | joint statement | yes | yes | yes | https://chinaselectcommittee.house.gov/media/press-releases/chairmen-moolenaar-mast-and-crawford-send-second-request-to-jensen-huang-and-nvidia-to-brief-congress |
