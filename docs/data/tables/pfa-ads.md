# Public First Action ads by member

Table `pfa-ads` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One ad record linked to a member in the published study of the nonprofit Public First Action.

Note: Count messages only where words_read is yes. Station labels and Meta records concern a member, so they can repeat across videos. The nonprofit is separate from the Public First super PAC. These rows are not spending amounts.

- Rows: 21
- CSV: [pfa-ads.csv](pfa-ads.csv)
- Key: `ad_id`
- Shown on the site at: `#/analysis/public-first-action-ads`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 21 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| ad_id | id | Video identifier or station label prefixed by the kind of item in the study. |
| title | string | Video title or station label as recorded in the published study. |
| member | string | Name of the member the study matched to the ad. |
| bioguide | id | Bioguide identifier of the named member, joining members.bioguide. |
| seat | string | Seat assigned by the study. A station label may differ from the district. |
| party | string | Member’s party in the study. R denotes Republican and D denotes Democrat. |
| words_read | string | Yes if the study transcribed the saved video, no if the words were unavailable. |
| what_it_asks | string | Study classification of the closing message. Words not read means no transcript, with no inference about the message. |
| first_day_seen | date | First date on the study’s records, which can differ from the date an ad first ran. |
| saved | string | Material available for the study. Video means the recording, page only means the video page, station label only means no saved video or page. |
| google_accounts | list | Google account names for the matched video, separated by a vertical bar. Blank means no match in the study. Accounts and sponsor disclosures can differ. |
| member_meta_ids | integer | Count of Meta library IDs naming this member. Zero means no matching ID in the study. Do not sum across videos of the same member. |
| member_tv_label | string | Station label for a buy associated with this member. A blank means no label in the member table. A label does not identify a specific video. |
| member_fec_title | string | Ad title from the FEC notice linked to this member. A blank means no matching notice in the study. |
| sponsor_as_named | string | Payment disclaimer from the closing frame, excluding the website. A blank means no saved recording. |
| saved_file_sha256 | id | Study checksum for the video or, where only a page was saved, that page. A station label alone has no file hash. |
| record | url | This ad item in the published study’s inventory at the cited revision. |

## Rows

All 21 rows.

| ad_id | title | member | bioguide | seat | party | words_read | what_it_asks | first_day_seen | saved | google_accounts | member_meta_ids | member_tv_label | member_fec_title | sponsor_as_named | saved_file_sha256 | record |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| video w8TuJK0RxyU | New Jersey Families Come Before Big Tech's Bottom Line | Josh Gottheimer | G000583 | NJ-05 | D | yes | asks viewers to tell the member to stand strong | 2026-02-19 | video | Jobs and Democracy PAC | 2 |  |  | PAID FOR BY PUBLIC FIRST ACTION, INC. | 62813003d113fc2cea6c9e52e9570c9942454c48dd8ac6de9f9da95a241b4f89 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L2 |
| video FltEIR1mV9k | Budzinski Fights for Central IL | Nikki Budzinski | B001315 | IL-13 | D | yes | thanks the member | 2026-03-05 | video | Public First | 1 |  | Budzinski Fight for Central IL | Paid for by Public First Action | 7d42e222e587c86f019a978bc9a6e0ef64d1bdf52a07b9bd70e3f67268d6f5f3 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L3 |
| video YAvb748Gwes | Josh Hawley Putting Americans First | Josh Hawley | H001089 | MO-S1 | R | yes | thanks the member | 2026-07-09 | video | Public First Action Inc | 0 | MO- Hawley |  | PAID FOR BY PUBLIC FIRST ACTION | 8e2f6d40c62debcfbaafa0f3e5c066c27be6f5f57623fdb8f2c79f92bdfbd7c1 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L4 |
| video cDn6zeNX8L0 | Tom Cotton Leading on Chip Export Controls | Tom Cotton | C001095 | AR-S2 | R | yes | asks viewers to tell the member to keep going | 2026-07-09 | video | Public First Action Inc | 0 | AR-Cotton |  | PAID FOR BY PUBLIC FIRST ACTION | 8499b5e5e79e762ed69f2e5a324c9affcb799bcce1831ab2944b3a9d2c98e5d8 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L5 |
| video twHM9DlQaDg | Byron Donalds Protecting Kids from AI | Byron Donalds | D000032 | FL-19 | R | yes | asks viewers to tell the member to keep going | 2026-07-09 | video | Public First Action Inc | 0 | FL-Donalds |  | PAID FOR BY PUBLIC FIRST ACTION | 1d67299fb64c2da70e21cc3dae53ca1ac33961c5bf02ac5c3eba7531afe54cbb | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L6 |
| video 52TSa714nAo | Nathaniel Moran Putting Americans First | Nathaniel Moran | M001224 | TX-01 | R | yes | thanks the member | 2026-07-09 | video | Public First Action Inc | 0 | TX-01 |  | PAID FOR BY PUBLIC FIRST ACTION | 6a4ea153ba6e895ce04170408aa726873dbe39fcea37b16934460e48ed3b9cf6 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L7 |
| video s4Mh11lgQJ4 | Brian Mast Is Fighting to Keep Advanced Chips From Our Enemies | Brian J. Mast | M001199 | FL-21 | R | yes | asks viewers to tell the member to keep going | 2026-08-03 | video | Public First Action Inc | 0 | FL-21 |  | PAID FOR BY PUBLIC FIRST ACTION | eb3ca9aafc02f319b44285ec307e879c9c225b0e7f4b68f9005d5d65017fd338 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L8 |
| video 04IQfiDu76I | Moolenaar is Fighting | John R. Moolenaar | M001194 | MI-02 | R | yes | asks viewers to tell the member to keep going | 2026-08-03 | video | Public First Action Inc | 0 | MI-02 |  | PAID FOR BY PUBLIC FIRST ACTION | f596bca4ff5eccdb2525176670e7af38022719151221594a34f2994c34d018ee | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L9 |
| video 2xUbVNq2mGE | Rogers is Fighting | Mike Rogers | R000575 | AL-03 | R | yes | asks viewers to tell the member to keep going | 2026-08-03 | video | Public First Action Inc | 0 | AL-03 |  | PAID FOR BY PUBLIC FIRST ACTION | 3b97676b4a3bad759f2973f496cbdb4d092b382f1f5203da916fbf5f747d2b6e | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L10 |
| video UToAg458Mxs | Shreve is Fighting | Jefferson Shreve | S001229 | IN-06 | R | yes | asks viewers to tell the member to keep going | 2026-08-03 | video | Public First Action Inc | 0 |  |  | PAID FOR BY PUBLIC FIRST ACTION | bf3ab53d35a6ff176508bd1b6fda844f8e07c4cdefe645a9fa5d4e29304e9d90 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L11 |
| video TVI2eMWUcQI | Davidson is Fighting | Warren Davidson | D000626 | OH-08 | R | yes | asks viewers to tell the member to keep going | 2026-08-03 | video | Public First Action Inc | 0 | OH-08 |  | PAID FOR BY PUBLIC FIRST ACTION | bc6705cee42d78997c7fd1ca08cf43e08ff3add242c2ce5a9549270c151ec7d4 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L12 |
| video YfvhX6SBvX4 | Biggs is Fighting | Sheri Biggs | B001325 | SC-03 | R | yes | asks viewers to tell the member to keep going | 2026-08-03 | video | Public First Action Inc | 0 | SC-03 |  | PAID FOR BY PUBLIC FIRST ACTION | 1d4f7c2d24a297e5faf2ede2b386d38ba8826e4692abb58991dae4a58ebfc5ad | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L13 |
| video GSFrrsYiBvY | Baird is Fighting | James R. Baird | B001307 | IN-04 | R | yes | asks viewers to tell the member to keep going | 2026-08-03 | video | Public First Action Inc | 0 | IN-04 |  | PAID FOR BY PUBLIC FIRST ACTION | 030dfd00908e4d00879b4e2ff615636289952716635f1ec836e9a8cc0730e5a5 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L14 |
| video B-dm0Ve7jMY | Hamadeh is Fighting | Abraham J. Hamadeh | H001098 | AZ-08 | R | yes | asks viewers to tell the member to keep going | 2026-08-03 | video | Public First Action Inc | 0 | AZ-08 |  | PAID FOR BY PUBLIC FIRST ACTION | 4a7fa3fe6256a4dc69584b3c28de5697293f1cd68a2a05cd12c67b9d9ae8e040 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L15 |
| video zftaNoGe7lc | Garbarino Gets It | Andrew R. Garbarino | G000597 | NY-02 | R | yes | asks viewers to tell the member to keep going | 2026-08-03 | video | Public First Action Inc | 0 | NY-02 |  | PAID FOR BY PUBLIC FIRST ACTION | c5536abdfbed0e99dac07029916b336e0c4edb91fd5e6a52cda6a15f6eb2fd24 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L16 |
| video eCai6TPGdw8 | Kennedy is Fighting | Mike Kennedy | K000403 | UT-03 | R | yes | asks viewers to tell the member to keep going | 2026-08-03 | video | Public First Action Inc | 0 | UT-04 |  | PAID FOR BY PUBLIC FIRST ACTION | c1b7479c0d004f994e7d86bb247bf72e214a0abecc880ff042c1040cd60a6cf2 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L17 |
| video 5WNebcd0MpI | Smith is Fighting | Christopher H. Smith | S000522 | NJ-04 | R | yes | asks viewers to tell the member to keep going | 2026-08-04 | video | Public First Action Inc | 0 | NJ-04 |  | PAID FOR BY PUBLIC FIRST ACTION | e660aecc1f1fdb034e402920cbea3b7a315a9113f8ea0e8c9ae1ecafd87ec52d | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L18 |
| video Azq70xMs6L4 | Call Moody | Ashley Moody | M001244 | FL-S3 | R | yes | asks viewers to tell the member to keep going | 2026-08-18 | video | Public First Action Inc | 0 | FL-Moody |  | PAID FOR BY PUBLIC FIRST ACTION | 268c54f0f60a6f6100abd61dbe423e559c0c501c67378a0fe5c1116438bb7e61 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L19 |
| video M4n8sDy9VQ4 | Thanking Sen. Blackburn for leading on the Kids Online Safety Act (KOSA) and TRUMP America AI Act | Marsha Blackburn | B001243 | TN-S1 | R | no | words not read | 2026-02-11 | page only |  | 0 |  |  |  | 4bb0726039b5f4b2c5b4366cb5e8d9bc2f6b85f37bd50f80174ecd378f88039f | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L20 |
| video dyEMCQ0oduE | Ashley Moody Fighting Back | Ashley Moody | M001244 | FL-S3 | R | no | words not read | 2026-07-13 | page only |  | 0 | FL-Moody |  |  | 8cc78f0c4b14dd10a0f710ccee3774f1f2b385671dedf55e1a682e41a7c2f01d | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L21 |
| TV label IN-Banks | IN-Banks | Jim Banks | B001299 | IN-S1 | R | no | words not read | 2026-09-30 | station label only |  | 0 | IN-Banks |  |  |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/PF1-public-first-actions-ads-the-members-named-and-the-asks/tables/ads.tsv#L22 |
