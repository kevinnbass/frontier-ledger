# One funder, four fields

Table `funder-fields-compared` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of four fields in which Coefficient Giving, formerly Open Philanthropy, makes grants, with two measures of the groups it funds.

Note: The groups are few. No difference between AI and the other fields could be shown on either measure. A shared name on two returns is not proof of one person, and an award date is not a payment date.

- Rows: 4
- CSV: [funder-fields-compared.csv](funder-fields-compared.csv)
- Key: `field`
- Shown on the site at: `#/analysis/funder-fields-compared`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| field | string | Field of work, by the funder’s own labels. |
| names_on_list | integer | Names of grantees printed on the funder’s list in this field. |
| groups_counted | integer | U.S. nonprofits among them with a tax number, a second matching fact and a filed return. |
| new_groups | integer | Groups among them whose first tax return covers a year from 2015 on. |
| new_groups_early | integer | New groups with an award from this funder dated by the end of their first tax year. |
| early_share | number | new_groups_early divided by new_groups. |
| groups_with_board_list | integer | Groups with a list of directors and officers in a return for 2015 to 2024. |
| groups_sharing | integer | Groups that share a name on that list with another group of the same field, in tax years that overlap. |
| sharing_share | number | groups_sharing divided by groups_with_board_list. |
| sharing_without_related | integer | The same count without pairs that a return or address shows to be related bodies. |
| sharing_without_related_share | number | sharing_without_related divided by groups_with_board_list. |
| sharing_share_equal_sets | number | Average share in random sets of equal size, computed exactly over all sets. A larger field gives a group more others to share with. |
| equal_sets_percent | integer | The same average in whole percent. |
| equal_set_size | integer | Groups in each such set. |
| smallest_gap_early | integer | Gap to the AI groups in early_share, in percentage points, that samples of this size would show four times in five. 100 means that no gap would. Blank for AI. |
| smallest_gap_sharing | integer | The same for sharing_share. Blank for AI. |
| also_in_ai | integer | Groups of this field that are also counted under advanced AI. Blank for AI. |
| new_groups_early_names | string | Names behind new_groups_early, as on the funder’s list, separated by a bar. |
| new_groups_later_names | string | The other new groups. |
| groups_sharing_names | string | Names behind groups_sharing. |

## Rows

All 4 rows.

| field | names_on_list | groups_counted | new_groups | new_groups_early | early_share | groups_with_board_list | groups_sharing | sharing_share | sharing_without_related | sharing_without_related_share | sharing_share_equal_sets | equal_sets_percent | equal_set_size | smallest_gap_early | smallest_gap_sharing | also_in_ai | new_groups_early_names | new_groups_later_names | groups_sharing_names |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Advanced AI | 289 | 49 | 19 | 9 | 0.473684 | 49 | 26 | 0.530612 | 25 | 0.510204 | 0.405024 | 41 | 31 |  |  |  | Center for AI Safety \| Centre for the Governance of AI \| Constellation \| Convergent Research \| Eleuther AI \| FAR AI \| Forecasting Research Institute \| OpenMined \| SecureBio | Alignment Research Center \| Americans for Responsible Innovation \| Effective Institutions Project \| Inclusive Abundance Initiative \| Legal Priorities Project \| Palisade Research \| Responsible AI Collaborative \| Sage \| SeedAI \| Speculative Technologies | Alignment Research Center \| American Enterprise Institute \| Berkeley Existential Risk Initiative \| Bit by Bit Coding \| Carnegie Endowment for International Peace \| Center for a New American Security \| Center for Strategic and International Studies \| Centre for Effective Altruism \| Constellation \| Convergent Research \| Electronic Frontier Foundation \| Epoch \| FAR AI \| FutureHouse \| Longview Philanthropy \| Meridian \| OpenAI \| Ought \| RAND Corporation \| Redwood Research \| Responsible AI Collaborative \| Rethink Priorities \| SecureBio \| Speculative Technologies \| The Wilson Center \| World Economic Forum |
| Farm animal welfare | 264 | 61 | 14 | 10 | 0.714286 | 59 | 28 | 0.474576 | 20 | 0.338983 | 0.317518 | 32 | 31 | 49 | 27 | 3 | Animal Advocacy Careers \| Aquatic Life Institute \| Center for Policy and Animal Welfare \| Hive \| Legal Impact for Chickens \| Material Innovation Initiative \| Sharpen Strategy \| The Accountability Board \| The Good Food Institute \| The Greenfield Project | Animal Advocacy Africa \| Better Eating International \| Breakthrough Institute \| Fish Welfare Initiative | Animal Advocacy Africa \| Animal Charity Evaluators \| Animal Outlook \| Compassion in World Farming \| Crate Free USA \| Encompass \| Global Animal Partnership \| Global Aquaculture Alliance \| Hive \| Humane Society International \| Humane Society Legislative Fund \| Humane Society of the United States \| Legal Impact for Chickens \| Material Innovation Initiative \| Mercy For Animals \| Plant Based Foods Association \| Plant Based Foods Institute \| Rethink Charity \| Rethink Priorities \| Sentient Media \| The Center for Responsible Seafood \| The Good Food Institute \| The Humane League \| The Navigation Fund \| The Pollination Project \| Wild Animal Initiative \| World Animal Net \| World Animal Protection |
| Biosecurity and pandemics | 95 | 31 | 7 | 4 | 0.571429 | 31 | 17 | 0.548387 | 16 | 0.516129 | 0.548387 | 55 | 31 | 62 | 32 | 10 | Blueprint Biosecurity \| Convergent Research \| Mirror Biology Dialogues Fund \| SecureBio | Americans for Responsible Innovation \| Halcyon Futures \| Renaissance Philanthropy Fund | Altruistic Technology Labs \| American Society for Microbiology \| Berkeley Existential Risk Initiative \| Blueprint Biosecurity \| Bulletin of the Atomic Scientists \| Californians Against Pandemics \| Center for a New American Security \| Centre for Effective Altruism \| Convergent Research \| Council on Strategic Risks \| Halcyon Futures \| Longview Philanthropy \| Mirror Biology Dialogues Fund \| Nuclear Threat Initiative \| RAND Corporation \| Renaissance Philanthropy Fund \| SecureBio |
| Science and global health | 169 | 31 | 1 | 1 | 1.000000 | 31 | 11 | 0.354839 | 11 | 0.354839 | 0.354839 | 35 | 31 | 100 | 32 | 0 | 1Day Sooner |  | Broad Institute \| Clinton Health Access Initiative \| Engineers Without Borders International \| Engineers Without Borders USA \| Foundation for the National Institutes of Health \| International AIDS Vaccine Initiative \| International Vaccine Institute \| Jane Coffin Childs Memorial Fund \| Life Sciences Research Foundation \| Memorial Sloan-Kettering Cancer Center \| National Academy of Sciences |
