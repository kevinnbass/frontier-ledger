# How far each employer’s people reached

Table `employers-member-reach` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of the 21 employers, with the members its people reached at any amount and at $200, $1,000 and $3,500 or more.

Note: Personal gifts dated Jan. 1, 2025 or later, in filings received through Dec. 9, 2026, after matched refunds. Each is the giver’s own money. The employer match is that of WG2, the source of giving-by-employer. A gift that two reports print counts once, and refunds the study missed or took off twice are corrected, as in counted_once_usd there. A member counts at a line when gifts from the employer’s people to the member’s own committees come to that much in all, after refunds. The lines are this site’s choice. A giver is one name, ZIP code and state as filed, so one person can count twice. five_names_usd leaves out ZIP code and state, so one person with two addresses counts once and two people of one name count as one. ten_largest_percent is the share of members_usd that went to the ten members who received the most, rounded to a whole percent. all_giving_usd is the employer’s counted_once_usd in giving-by-employer.

- Rows: 21
- CSV: [employers-member-reach.csv](employers-member-reach.csv)
- Key: `employer_key`
- Shown on the site at: `#/analysis/employers-by-member`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| largest_member_key | members | member_key | 21 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| employer | string | Company the giver’s filing names, as in giving-by-employer. |
| employer_key | id | Short key of the employer in the study. |
| members_reached | integer | Members whose own committees have a net gift above zero from the employer’s people. |
| members_200 | integer | Members whose own committees have net gifts of $200 or more in all from the employer’s people. |
| members_1000 | integer | Members whose own committees have net gifts of $1,000 or more in all from the employer’s people. |
| members_3500 | integer | Members whose own committees have net gifts of $3,500 or more in all from the employer’s people. |
| place_1000 | integer | Place among the 21 employers by members_1000. Equal counts share a place. |
| members_usd | usd | Net gifts to those committees. |
| ten_largest_usd | usd | Part of members_usd that went to the ten members who received the most. |
| ten_largest_percent | integer | ten_largest_usd as a whole percent of members_usd. |
| givers | integer | Names, each with one ZIP code and state as filed, with a net gift above zero to a member in members_reached. |
| givers_200 | integer | The same for the members in members_200. |
| givers_1000 | integer | The same for the members in members_1000. |
| givers_3500 | integer | The same for the members in members_3500. |
| five_names_usd | usd | Net gifts of the five largest givers, counted by last and first name alone. |
| five_names_percent | integer | five_names_usd as a whole percent of members_usd. |
| median_gift_usd | usd | Middle amount of the gift lines to members’ own committees, before refunds. |
| largest_member | string | Member who received the most. |
| largest_member_key | id | The site’s key for that member. |
| largest_member_usd | usd | What that member’s committees received. |
| all_giving_usd | usd | All federal giving by the employer’s people, each gift once: counted_once_usd in giving-by-employer. |

## Rows

All 21 rows.

| employer | employer_key | members_reached | members_200 | members_1000 | members_3500 | place_1000 | members_usd | ten_largest_usd | ten_largest_percent | givers | givers_200 | givers_1000 | givers_3500 | five_names_usd | five_names_percent | median_gift_usd | largest_member | largest_member_key | largest_member_usd | all_giving_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OpenAI | openai | 79 | 73 | 52 | 34 | 14 | 225198.05 | 89749.98 | 40 | 74 | 70 | 57 | 51 | 107800.00 | 48 | 300.00 | Ro Khanna | khanna | 23500.00 | 26526891.02 |
| Anthropic | anthropic | 170 | 165 | 161 | 154 | 2 | 3200180.06 | 663900.74 | 21 | 106 | 104 | 102 | 101 | 1428787.12 | 45 | 3500.00 | Ben Ray Luján | lujan | 84500.00 | 17444661.48 |
| Google | google | 280 | 214 | 168 | 119 | 1 | 1697544.19 | 721699.27 | 43 | 2553 | 2531 | 2480 | 2368 | 411149.93 | 24 | 20.00 | Ro Khanna | khanna | 201151.50 | 10297082.10 |
| JPMorgan Chase | jpmorgan_chase | 221 | 133 | 85 | 44 | 7 | 573513.16 | 270154.12 | 47 | 1209 | 1157 | 1073 | 957 | 157731.85 | 28 | 20.00 | Mark R. Warner | warner | 41535.00 | 5671982.18 |
| Boeing | boeing | 288 | 124 | 57 | 22 | 12 | 335054.24 | 162169.72 | 48 | 1632 | 1596 | 1436 | 1244 | 59200.00 | 18 | 10.00 | Jon Ossoff | ossoff | 27940.08 | 4909526.57 |
| Microsoft | microsoft | 243 | 160 | 115 | 79 | 3 | 911247.41 | 331655.19 | 36 | 1857 | 1837 | 1766 | 1683 | 374203.57 | 41 | 20.00 | Adam Smith | smith | 52217.00 | 4758275.54 |
| Lockheed Martin | lockheed_martin | 230 | 114 | 58 | 17 | 11 | 385510.89 | 256390.52 | 67 | 973 | 932 | 845 | 677 | 68003.00 | 18 | 15.00 | Roger F. Wicker | wicker | 49500.00 | 4424227.26 |
| Amazon | amazon | 334 | 188 | 104 | 40 | 4 | 678370.67 | 284326.45 | 42 | 4128 | 4053 | 3855 | 3520 | 127062.75 | 19 | 10.00 | Alexandria Ocasio-Cortez | ocasiocortez | 52632.77 | 4144402.76 |
| Goldman Sachs | goldman_sachs | 111 | 94 | 71 | 41 | 10 | 505684.65 | 254222.12 | 50 | 131 | 117 | 109 | 93 | 154800.00 | 31 | 500.00 | Mark R. Warner | warner | 98400.00 | 3150220.50 |
| Walmart | walmart | 321 | 140 | 54 | 15 | 13 | 274107.59 | 133016.40 | 49 | 2879 | 2792 | 2522 | 1963 | 31782.93 | 12 | 5.00 | Jon Ossoff | ossoff | 24898.53 | 2959231.71 |
| AT&T | att | 289 | 154 | 86 | 30 | 6 | 478601.75 | 242939.58 | 51 | 1714 | 1666 | 1531 | 1313 | 164880.49 | 34 | 10.00 | Mark R. Warner | warner | 73132.20 | 2721527.91 |
| Apple | apple | 232 | 152 | 87 | 41 | 5 | 564732.40 | 291382.97 | 52 | 1879 | 1859 | 1792 | 1676 | 108813.46 | 19 | 12.50 | Jon Ossoff | ossoff | 69519.98 | 2672138.34 |
| Nvidia | nvidia | 142 | 78 | 51 | 14 | 15 | 246909.11 | 147196.23 | 60 | 360 | 340 | 309 | 288 | 85457.50 | 35 | 25.00 | Jon Ossoff | ossoff | 30112.90 | 2492040.02 |
| Meta | meta | 178 | 136 | 81 | 37 | 8 | 437521.92 | 193094.79 | 44 | 1086 | 1057 | 1010 | 930 | 99328.13 | 23 | 25.00 | Alexandria Ocasio-Cortez | ocasiocortez | 39110.00 | 2200871.30 |
| Comcast | comcast | 191 | 109 | 75 | 32 | 9 | 418065.70 | 211215.07 | 51 | 735 | 688 | 631 | 499 | 169580.00 | 41 | 15.00 | John W. Hickenlooper | hickenlooper | 38688.00 | 2010324.44 |
| AMD | amd | 79 | 41 | 24 | 8 | 19 | 105836.89 | 72499.56 | 69 | 195 | 178 | 146 | 68 | 69662.06 | 66 | 25.00 | Raja Krishnamoorthi | krishnamoorthi | 17550.00 | 1520179.30 |
| Pfizer | pfizer | 137 | 64 | 29 | 7 | 18 | 105547.56 | 59736.08 | 57 | 513 | 477 | 431 | 311 | 27325.00 | 26 | 25.00 | Jon Ossoff | ossoff | 11640.12 | 1218442.04 |
| Intel | intel | 155 | 72 | 43 | 11 | 16 | 163023.22 | 82439.00 | 51 | 664 | 640 | 598 | 492 | 55990.00 | 34 | 15.00 | Alexandria Ocasio-Cortez | ocasiocortez | 14169.17 | 985600.66 |
| Broadcom | broadcom | 142 | 61 | 30 | 16 | 17 | 166744.19 | 97641.79 | 59 | 319 | 293 | 249 | 206 | 57275.00 | 34 | 25.00 | Sam T. Liccardo | liccardo | 16250.00 | 910334.21 |
| Qualcomm | qualcomm | 91 | 40 | 20 | 9 | 20 | 91839.73 | 62032.53 | 68 | 203 | 182 | 162 | 84 | 33735.00 | 37 | 20.00 | Alex Padilla | padilla | 17160.00 | 764499.37 |
| Micron | micron | 57 | 15 | 5 | 1 | 21 | 26246.79 | 22540.97 | 86 | 92 | 70 | 32 | 3 | 17475.00 | 67 | 10.00 | Ro Khanna | khanna | 13650.00 | 257016.34 |
