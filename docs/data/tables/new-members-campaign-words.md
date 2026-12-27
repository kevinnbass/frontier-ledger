# What new members wrote on AI

Table `new-members-campaign-words` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One new member of Congress and one subject: AI, data centers or children online.

Note: The words are quoted from the member’s campaign site. No words found is the result of a search on one day, not a view. Passages about gifts, stocks or outside spending are left out.

- Rows: 354
- CSV: [new-members-campaign-words.csv](new-members-campaign-words.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/new-members-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| candidate_id | new-members-campaign-sites | candidate_id | 354 | 0 |
| bioguide | members | bioguide | 0 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Candidate ID and subject. |
| member | string | Member as the House Clerk’s or the Senate’s list prints the name. |
| candidate_id | id | FEC candidate ID. |
| party | string | Democrat or Republican. |
| chamber | string | House or Senate. |
| seat | string | State and office, with the district number for the House. |
| subject | string | AI, Data centers or Children online. |
| result | string | Words found, No words found, Only in words about money, Only in words of others, or Site not read. |
| about | string | Whether the passage tells of the member’s own plan, view or record, or of an opponent, or names the subject in passing. |
| words | string | Passage of the site, word for word. |
| more_words | string | A second passage of the same site, where one was needed. |
| place | string | Kind of page on which the passage stands. |
| page_url | url | Page with the passage. |
| more_url | url | Page with the second passage. |
| pause | string | For data centers: yes when the passage calls for a pause or moratorium. |
| power_costs | string | For data centers: yes when the passage speaks of the cost of power or of utility bills. |
| note | string | Why no words are shown. |
| site | url | First page of the campaign site. |
| pages_read | integer | Pages of the site that were saved and searched. |
| searched | date | Day on which the site was saved and searched. |
| sha256 | id | Fingerprint of the saved page with the passage. |
| bioguide | id | Congressional Bioguide ID, once the member is on this site’s roster. Blank until then. |
| member_key | id | Member key used in this site’s addresses, once the member is on the roster. Blank until then. |

## Rows

First 20 of 354 rows. The whole table is the CSV.

| row_id | member | candidate_id | party | chamber | seat | subject | result | about | words | more_words | place | page_url | more_url | pause | power_costs | note | site | pages_read | searched | sha256 | bioguide | member_key |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| h4az01194-ai | Amish Shah | H4AZ01194 | Democrat | House | Arizona House, district 1 | AI | Words found | An opponent | The Trump Administration has made Arizona’s water challenges harder by cutting Arizona's share of the Colorado River, withholding federal funding for water infrastructure, and pushing AI companies to build water-hungry data centers in the desert. |  | Issue page | https://www.amishforarizona.com/issues |  |  |  |  | https://www.amishforarizona.com/ | 18 | 2026-12-24 | 55b3e0495471a3d6a5d12c97be4db5f5c3faec27b2bebcbbddfdfb1091006633 |  |  |
| h4az01194-dc | Amish Shah | H4AZ01194 | Democrat | House | Arizona House, district 1 | Data centers | Words found | Own plan, view or record | And he will work to stop data centers from being built in our district, unlike his opponent who wants to build them here. |  | Issue page | https://www.amishforarizona.com/issues |  | no | no |  | https://www.amishforarizona.com/ | 18 | 2026-12-24 | 55b3e0495471a3d6a5d12c97be4db5f5c3faec27b2bebcbbddfdfb1091006633 |  |  |
| h4az01194-kids | Amish Shah | H4AZ01194 | Democrat | House | Arizona House, district 1 | Children online | No words found |  |  |  |  |  |  |  |  | No words found on the campaign site, searched on Dec. 24, 2026. | https://www.amishforarizona.com/ | 18 | 2026-12-24 |  |  |  |
| h6az05265-ai | Mark Lamb | H6AZ05265 | Republican | House | Arizona House, district 5 | AI | Words found | Own plan, view or record | I am not opposed to data centers, artificial intelligence or technological investment. I support responsible economic growth that benefits Arizona. |  | Own article | https://marklamb.us/post/arizona-shouldnt-pay-price-big-tech-data-centers |  |  |  |  | https://marklamb.us/ | 104 | 2026-12-24 | 564b1fa515a1888f44282de0c83010e329d810d3c0ba50511b9da2d5ebca386c |  |  |
| h6az05265-dc | Mark Lamb | H6AZ05265 | Republican | House | Arizona House, district 5 | Data centers | Words found | Own plan, view or record | I am not opposed to data centers, artificial intelligence or technological investment. I support responsible economic growth that benefits Arizona. | Those expenses should not be shifted onto families and small businesses through higher utility bills or taxes. Growth should pay for growth. | Own article | https://marklamb.us/post/arizona-shouldnt-pay-price-big-tech-data-centers | https://marklamb.us/post/arizona-shouldnt-pay-price-big-tech-data-centers | no | yes |  | https://marklamb.us/ | 104 | 2026-12-24 | 564b1fa515a1888f44282de0c83010e329d810d3c0ba50511b9da2d5ebca386c |  |  |
| h6az05265-kids | Mark Lamb | H6AZ05265 | Republican | House | Arizona House, district 5 | Children online | Words found | Own plan, view or record | He suggested that social media and broader cultural influences may be contributing to declining respect for authority and poor decision-making among some youth. |  | Own article | https://marklamb.us/post/mark-lamb-border-security-public-safety-chris-baker-show |  |  |  |  | https://marklamb.us/ | 104 | 2026-12-24 | 0b2256a0c2146ed934422b2893732ba8edb5f183e232112171d9316d5d73ba1b |  |  |
| h6az06099-ai | JoAnna Mendoza | H6AZ06099 | Democrat | House | Arizona House, district 6 | AI | No words found |  |  |  |  |  |  |  |  | No words found on the campaign site, searched on Dec. 24, 2026. | https://www.joannamendoza.com/ | 66 | 2026-12-24 |  |  |  |
| h6az06099-dc | JoAnna Mendoza | H6AZ06099 | Democrat | House | Arizona House, district 6 | Data centers | Words found | Own plan, view or record | As new industries like data centers expand, JoAnna will fight to make sure that these industries bring their own energy and don’t drive up costs for Arizonans. Her priority will be to keep utility costs from rising, protect workers and consumers, and safeguard our limited water supply. |  | Issue page | https://www.joannamendoza.com/issues/water-energy-climate-security/ |  | no | yes |  | https://www.joannamendoza.com/ | 66 | 2026-12-24 | f34acf2d93b4b44a33f8f850f6d67c5a20a4a31352e2f8571d4c463d1cd15eb3 |  |  |
| h6az06099-kids | JoAnna Mendoza | H6AZ06099 | Democrat | House | Arizona House, district 6 | Children online | No words found |  |  |  |  |  |  |  |  | No words found on the campaign site, searched on Dec. 24, 2026. | https://www.joannamendoza.com/ | 66 | 2026-12-24 |  |  |  |
| h6ca01269-ai | Mike McGuire | H6CA01269 | Democrat | House | California House, district 1 | AI | No words found |  |  |  |  |  |  |  |  | No words found on the campaign site, searched on Dec. 24, 2026. | https://www.votemikemcguire.com/ | 23 | 2026-12-24 |  |  |  |
| h6ca01269-dc | Mike McGuire | H6CA01269 | Democrat | House | California House, district 1 | Data centers | No words found |  |  |  |  |  |  |  |  | No words found on the campaign site, searched on Dec. 24, 2026. | https://www.votemikemcguire.com/ | 23 | 2026-12-24 |  |  |  |
| h6ca01269-kids | Mike McGuire | H6CA01269 | Democrat | House | California House, district 1 | Children online | No words found |  |  |  |  |  |  |  |  | No words found on the campaign site, searched on Dec. 24, 2026. | https://www.votemikemcguire.com/ | 23 | 2026-12-24 |  |  |  |
| h6ca04222-ai | Eric Jones | H6CA04222 | Democrat | House | California House, district 4 | AI | Words found | Own plan, view or record | Artificial intelligence is going to reshape every part of our lives, whether we’re ready or not. It’s here, and the rest of the world is racing ahead. Standing still isn’t an option. What matters now is that we regulate it, standardize it, build it responsibly, and protect people while we do. |  | Issue page | https://www.ericjones.us/priorities/protect-our-future/make-big-tech-build-responsibly |  |  |  |  | https://www.ericjones.us/ | 77 | 2026-12-24 | 4cbbeb87584b7618e80b316a6a22b0ed3d80f43ddefe6269c50ebcb71c81ee3f |  |  |
| h6ca04222-dc | Eric Jones | H6CA04222 | Democrat | House | California House, district 4 | Data centers | Words found | Own plan, view or record | I’ll fight for a moratorium on new data centers in California, so we stop letting them strain our grid, drain our water, and drive up your bills. |  | Issue page | https://www.ericjones.us/priorities/protect-our-future/make-big-tech-build-responsibly |  | yes | yes |  | https://www.ericjones.us/ | 77 | 2026-12-24 | 4cbbeb87584b7618e80b316a6a22b0ed3d80f43ddefe6269c50ebcb71c81ee3f |  |  |
| h6ca04222-kids | Eric Jones | H6CA04222 | Democrat | House | California House, district 4 | Children online | Words found | Own plan, view or record | I’ll fight for a national standard keeping kids off addictive social media and AI products until 16. |  | Issue page | https://www.ericjones.us/priorities/protect-our-future/keep-kids-safe-online |  |  |  |  | https://www.ericjones.us/ | 77 | 2026-12-24 | 10358932d38e3e52c81a1ee1fb884fd55cff2b423cb290de5cae0e6569ac61a1 |  |  |
| h6ca03158-ai | Richard J. Pan | H6CA03158 | Democrat | House | California House, district 6 | AI | No words found |  |  |  |  |  |  |  |  | No words found on the campaign site, searched on Dec. 24, 2026. | https://drpanforcongress.com/ | 121 | 2026-12-24 |  |  |  |
| h6ca03158-dc | Richard J. Pan | H6CA03158 | Democrat | House | California House, district 6 | Data centers | No words found |  |  |  |  |  |  |  |  | No words found on the campaign site, searched on Dec. 24, 2026. | https://drpanforcongress.com/ | 121 | 2026-12-24 |  |  |  |
| h6ca03158-kids | Richard J. Pan | H6CA03158 | Democrat | House | California House, district 6 | Children online | No words found |  |  |  |  |  |  |  |  | No words found on the campaign site, searched on Dec. 24, 2026. | https://drpanforcongress.com/ | 121 | 2026-12-24 |  |  |  |
| h8ca11116-ai | Scott Wiener | H8CA11116 | Democrat | House | California House, district 11 | AI | Words found | Own plan, view or record | AI is the most transformative technology in human history, and it deserves leadership that matches that moment. Scott will fight for smart governance that keeps America ahead without leaving safety and our workforce behind. |  | Issue page | https://www.scottwiener.com/priorities |  |  |  |  | https://www.scottwiener.com/ | 28 | 2026-12-24 | 444902d368559327feec67ebac5a91bf7508f6a73b767ede335f15dfac644471 |  |  |
| h8ca11116-dc | Scott Wiener | H8CA11116 | Democrat | House | California House, district 11 | Data centers | Words found | Own plan, view or record | Federal standards to ensure that ratepayers pay not one dime more for electricity or water because of AI data centers. |  | Issue page | https://www.scottwiener.com/tech-policy |  | no | yes |  | https://www.scottwiener.com/ | 28 | 2026-12-24 | 44a955c9873772dfe5d0d2db2f09b59478140e518d0828614d36b4dd5b4b1566 |  |  |
