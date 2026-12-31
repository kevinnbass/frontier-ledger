# Lawmakers who are first sponsors of state AI laws

Table `state-ai-law-lawmakers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One lawmaker who is first sponsor of a state law with a part on AI.

Note: First sponsor only: cosponsors and the sponsor of the same bill in the other chamber are not counted. Party is the one on the roster read, not checked for the day of each law.

- Rows: 300
- CSV: [state-ai-law-lawmakers.csv](state-ai-law-lawmakers.csv)
- Key: `lawmaker_id`
- Shown on the site at: `#/analysis/state-lawmakers-behind-ai-laws`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| lawmaker_id | id | Key of the lawmaker. |
| lawmaker | string | Name of the lawmaker. |
| state | string | State or territory. |
| party | string | Party on the roster read. |
| chamber | string | Chamber or chambers of the bills. |
| laws | integer | Listed laws attributed to the member, including provisional Delaware attributions. |
| laws_changing_own | integer | Of these, laws that change, add to or replace an earlier one of the same lawmaker. Looked for only among lawmakers with four or more laws; blank for the others. |
| years | string | First and last year in which the laws were made. Blank where the list has no day. |
| bills | string | Numbers of the bills. |
| card_label | string | Name, state and party as the picture prints them. |

## Rows

All 300 rows.

| lawmaker_id | lawmaker | state | party | chamber | laws | laws_changing_own | years | bills | card_label |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| maryland-katie-hester | Katie Hester | Maryland | Democratic | Senate | 8 | 1 | 2024 to 2026 | SB818, SB360, SB705, SB655, SB141, SB8, SB597, SB720 | Katie Hester, Maryland (D) |
| california-rebecca-bauer-kahan | Rebecca Bauer-Kahan | California | Democratic | Assembly | 7 | 0 | 2024 to 2026 | AB1836, AB1008, AB2885, AB621, AB1405, AB2504, AB1705 | Rebecca Bauer-Kahan, California (D) |
| california-marc-berman | Marc Berman | California | Democratic | Assembly | 7 | 2 | 2019 to 2026 | AB602, AB730, AB972, AB2655, AB1831, AB2876, AB686 | Marc Berman, California (D) |
| new-york-kristen-gonzalez | Kristen Gonzalez | New York | Democratic | Senate | 6 | 2 | 2024 to 2026 | S9678, S7543, S822, S7599, S8831, S9051 | Kristen Gonzalez, New York (D) |
| california-josh-becker | Josh Becker | California | Democratic | Senate | 5 | 1 | 2024 to 2026 | SB942, SB1120, SB1288, SB361, SB1000 | Josh Becker, California (D) |
| maine-amy-kuhn | Amy Kuhn | Maine | Democratic | House | 5 | 0 | 2025 to 2026 | LD1727, LD1944, LD517, LD2082, LD524 | Amy Kuhn, Maine (D) |
| texas-giovanni-capriglione | Giovanni Capriglione | Texas | Republican | House | 4 | 0 | 2023 to 2025 | HB2060, HB2818, HB3512, HB149 | Giovanni Capriglione, Texas (R) |
| utah-kirk-cullimore | Kirk Cullimore | Utah | Republican | Senate | 4 | 2 | 2024 to 2026 | SB149, SB332, SB226, SB256 | Kirk Cullimore, Utah (R) |
| illinois-jen-gong-gershowitz | Jen Gong-Gershowitz | Illinois | Democratic | House | 4 | 1 | 2023 to 2025 | HB2123, HB4762, HB4875, HB3178 | Jen Gong-Gershowitz, Illinois (D) |
| new-york-andrew-gounardes | Andrew Gounardes | New York | Democratic | Senate | 4 | 1 | 2025 to 2026 | S6953, S8828, S9408, S6954 | Andrew Gounardes, New York (D) |
| california-steve-padilla | Steve Padilla | California | Democratic | Senate | 4 | 2 | 2025 to 2026 | SB638, SB243, SB1119, SB867 | Steve Padilla, California (D) |
| california-gail-pellerin | Gail Pellerin | California | Democratic | Assembly | 4 | 2 | 2024 to 2026 | AB2839, AB723, AB502, AB2025 | Gail Pellerin, California (D) |
| colorado-robert-rodriguez | Robert Rodriguez | Colorado | Democratic | Senate | 4 | 2 | 2024 to 2026 | SB205, SB288, SB4, SB189 | Robert Rodriguez, Colorado (D) |
| illinois-jaime-andrade | Jaime Andrade | Illinois | Democratic | House | 3 |  | 2019 to 2024 | HB2557, HB53, HB3773 | Jaime Andrade, Illinois (D) |
| vermont-brian-cina | Brian Cina | Vermont | Democratic | House | 3 |  | 2018 to 2026 | H378, H410, H814 | Brian Cina, Vermont (D) |
| utah-ariel-defay | Ariel Defay | Utah | Republican | House | 3 |  | 2024 to 2026 | HB148, HB273, HB276 | Ariel Defay, Utah (R) |
| delaware-krista-griffith | Krista Griffith | Delaware | Democratic | House | 3 |  | 2024 to 2025 | HB333, HB353, HB16 | Krista Griffith, Delaware (D) |
| arkansas-stephen-meeks | Stephen Meeks | Arkansas | Republican | House | 3 |  | 2025 | HB1529, HB1958, HB1877 | Stephen Meeks, Arkansas (R) |
| washington-tina-orwall | Tina Orwall | Washington | Democratic | House, then Senate | 3 |  | 2024 to 2026 | HB1999, SB5395, SB5105 | Tina Orwall, Washington (D) |
| michigan-penelope-tsernoglou | Penelope Tsernoglou | Michigan | Democratic | House | 3 |  | 2023 to 2025 | HB5141, HB5144, HB4048 | Penelope Tsernoglou, Michigan (D) |
| california-aisha-wahab | Aisha Wahab | California | Democratic | Senate | 3 |  | 2024 | SB926, SB981, SB1381 | Aisha Wahab, California (D) |
| california-buffy-wicks | Buffy Wicks | California | Democratic | Assembly | 3 |  | 2025 to 2026 | AB853, AB1946, AB2713 | Buffy Wicks, California (D) |
| california-angelique-ashby | Angelique Ashby | California | Democratic | Senate | 2 |  | 2026 | SB1050, SB1111 | Angelique Ashby, California (D) |
| louisiana-regina-barrow | Regina Barrow | Louisiana | Democratic | Senate | 2 |  | 2026 | SB346, SB347 | Regina Barrow, Louisiana (D) |
| michigan-matt-bierlein | Matt Bierlein | Michigan | Republican | House | 2 |  | 2023 to 2025 | HB5143, HB4047 | Matt Bierlein, Michigan (R) |
| california-mia-bonta | Mia Bonta | California | Democratic | Assembly | 2 |  | 2025 to 2026 | AB489, AB1979 | Mia Bonta, California (D) |
| west-virginia-jarred-cannon | Jarred Cannon | West Virginia | Republican | House | 2 |  | 2024 to 2025 | HB5690, HB3187 | Jarred Cannon, West Virginia (R) |
| west-virginia-moore-capito | Moore Capito | West Virginia | Republican | House | 2 |  | 2021 to 2023 | HB2760, HB3214 | Moore Capito, West Virginia (R) |
| california-sabrina-cervantes | Sabrina Cervantes | California | Democratic | Senate | 2 |  | 2025 to 2026 | SB241, SB928 | Sabrina Cervantes, California (D) |
| north-dakota-josh-christy | Josh Christy | North Dakota | Republican | House | 2 |  | 2025 | HB1386, HB1448 | Josh Christy, North Dakota (R) |
| montana-jill-cohenour | Jill Cohenour | Montana | Democratic | House | 2 |  | 2025 | HB513, HB514 | Jill Cohenour, Montana (D) |
| hawaii-donovan-dela-cruz | Donovan Dela Cruz | Hawaii | Democratic | Senate | 2 |  | 2024 to 2025 | SB2284, SB742 | Donovan Dela Cruz, Hawaii (D) |
| rhode-island-lou-dipalma | Lou DiPalma | Rhode Island | Democratic | Senate | 2 |  | 2025 | SB1039, SB816 | Lou DiPalma, Rhode Island (D) |
| virginia-adam-ebbin | Adam Ebbin | Virginia | Democratic | Senate | 2 |  | 2019 to 2025 | SB1736, SB1053 | Adam Ebbin, Virginia (D) |
| illinois-mary-edly-allen | Mary Edly-Allen | Illinois | Democratic | Senate | 2 |  | 2023 to 2026 | SB382, SB315 | Mary Edly-Allen, Illinois (D) |
| mississippi-jill-ford | Jill Ford | Mississippi | Republican | House | 2 |  | 2024 to 2026 | HB1126, HB1723 | Jill Ford, Mississippi (R) |
| new-york-mike-gianaris | Mike Gianaris | New York | Democratic | Senate | 2 |  | 2025 | S8391, S8420 | Mike Gianaris, New York (D) |
| oklahoma-toni-hasenbeck | Toni Hasenbeck | Oklahoma | Republican | House | 2 |  | 2024 to 2025 | HB3642, HB1364 | Toni Hasenbeck, Oklahoma (R) |
| virginia-cliff-hayes | Cliff Hayes | Virginia | Democratic | House | 2 |  | 2025 to 2026 | HB1642, HB797 | Cliff Hayes, Virginia (D) |
| texas-joan-huffman | Joan Huffman | Texas | Republican | Senate | 2 |  | 2023 to 2025 | SB1361, SB1621 | Joan Huffman, Texas (R) |
| south-carolina-brad-hutto | Brad Hutto | South Carolina | Democratic | Senate | 2 |  | 2025 | S28, S29 | Brad Hutto, South Carolina (D) |
| california-jacqui-irwin | Jacqui Irwin | California | Democratic | Assembly | 2 |  | 2024 to 2025 | AB2013, AB979 | Jacqui Irwin, California (D) |
| colorado-junie-joseph | Junie Joseph | Colorado | Democratic | House | 2 |  | 2024 to 2026 | HB1147, HB1139 | Junie Joseph, Colorado (D) |
| maryland-cheryl-kagan | Cheryl Kagan | Maryland | Democratic | Senate | 2 |  | 2024 to 2026 | SB1068, SB114 | Cheryl Kagan, Maryland (D) |
| california-maggy-krell | Maggy Krell | California | Democratic | Assembly | 2 |  | 2025 to 2026 | AB316, AB1766 | Maggy Krell, California (D) |
| tennessee-mary-littleton | Mary Littleton | Tennessee | Republican | House | 2 |  | 2017 to 2024 | HB781, HB2163 | Mary Littleton, Tennessee (R) |
| california-jerry-mcnerney | Jerry McNerney | California | Democratic | Senate | 2 |  | 2026 | SB813, SB947 | Jerry McNerney, California (D) |
| south-carolina-weston-newton | Weston Newton | South Carolina | Republican | House | 2 |  | 2026 | H3431, H3049 | Weston Newton, South Carolina (R) |
| pennsylvania-tracy-pennycuick | Tracy Pennycuick | Pennsylvania | Republican | Senate | 2 |  | 2024 to 2025 | SB1213, SB649 | Tracy Pennycuick, Pennsylvania (R) |
| illinois-abdelnasser-rashid | Abdelnasser Rashid | Illinois | Democratic | House | 2 |  | 2023 to 2025 | HB3563, HB1859 | Abdelnasser Rashid, Illinois (D) |
| hawaii-karl-rhoads | Karl Rhoads | Hawaii | Democratic | Senate | 2 |  | 2021 to 2024 | SB309, SB2687 | Karl Rhoads, Hawaii (D) |
| arkansas-scott-richardson | Scott Richardson | Arkansas | Republican | House | 2 |  | 2025 | HB1071, HB1876 | Scott Richardson, Arkansas (R) |
| new-york-diane-j-savino | Diane J. Savino | New York | Democratic | Senate | 2 |  | 2019 to 2020 | S3971, S5959 | Diane J. Savino, New York (D) |
| rhode-island-joseph-solomon | Joseph Solomon | Rhode Island | Democratic | House | 2 |  | 2025 to 2026 | HB5985, HB8060 | Joseph Solomon, Rhode Island (D) |
| rhode-island-tina-spears | Tina Spears | Rhode Island | Democratic | House | 2 |  | 2026 | HB7349, HB7350 | Tina Spears, Rhode Island (D) |
| california-tom-umberg | Tom Umberg | California | Democratic | Senate | 2 |  | 2025 to 2026 | SB253, SB574 | Tom Umberg, California (D) |
| rhode-island-lori-urso | Lori Urso | Rhode Island | Democratic | Senate | 2 |  | 2026 | SB2195, SB2197 | Lori Urso, Rhode Island (D) |
| arizona-julie-willoughby | Julie Willoughby | Arizona | Republican | House | 2 |  | 2024 to 2025 | HB2241, HB2678 | Julie Willoughby, Arizona (R) |
| virginia-les-adams | Les Adams | Virginia | Republican | House | 1 |  | 2021 | HB2154 | Les Adams, Virginia (R) |
| california-dawn-addis | Dawn Addis | California | Democratic | Assembly | 1 |  | 2026 | AB1159 | Dawn Addis, California (D) |
| virginia-lashrecse-aird | Lashrecse Aird | Virginia | Democratic | Senate | 1 |  | 2024 | SB487 | Lashrecse Aird, Virginia (D) |
| tennessee-raumesh-akbari | Raumesh Akbari | Tennessee | Democratic | Senate | 1 |  | 2026 | SB1700 | Raumesh Akbari, Tennessee (D) |
| new-hampshire-debra-altschiller | Debra Altschiller | New Hampshire | Democratic | Senate | 1 |  | 2024 | SB564 | Debra Altschiller, New Hampshire (D) |
| georgia-jason-anavitarte | Jason Anavitarte | Georgia | Republican | Senate | 1 |  | 2026 | SB540 | Jason Anavitarte, Georgia (R) |
| florida-adam-anderson | Adam Anderson | Florida | Republican | House | 1 |  | 2025 | HB907 | Adam Anderson, Florida (R) |
| michigan-noah-arbit | Noah Arbit | Michigan | Democratic | House | 1 |  | 2023 | HB5145 | Noah Arbit, Michigan (D) |
| california-jesse-arreguin | Jesse Arreguín | California | Democratic | Senate | 1 |  | 2025 | SB524 | Jesse Arreguín, California (D) |
| virginia-alex-askew | Alex Askew | Virginia | Democratic | House | 1 |  | 2026 | HB171 | Alex Askew, Virginia (D) |
| rhode-island-jackie-baginski | Jackie Baginski | Rhode Island | Democratic | House | 1 |  | 2025 | HB5872 | Jackie Baginski, Rhode Island (D) |
| indiana-scott-baldwin | Scott Baldwin | Indiana | Republican | Senate | 1 |  | 2025 | SB5 | Scott Baldwin, Indiana (R) |
| puerto-rico-jamie-barlucea | Jamie Barlucea | Puerto Rico | New Progressive (Puerto Rico) | Senate | 1 |  | 2026 | PS441 | Jamie Barlucea, Puerto Rico |
| louisiana-mike-bayham | Mike Bayham | Louisiana | Republican | House | 1 |  | 2026 | HB639 | Mike Bayham, Louisiana (R) |
| illinois-christopher-belt | Christopher Belt | Illinois | Democratic | Senate | 1 |  | 2026 | SB2909 | Christopher Belt, Illinois (D) |
| louisiana-stephanie-berault | Stephanie Berault | Louisiana | Republican | House | 1 |  | 2026 | HB475 | Stephanie Berault, Louisiana (R) |
| vermont-daisy-berbeco | Daisy Berbeco | Vermont | Democratic | House | 1 |  | 2026 | H816 | Daisy Berbeco, Vermont (D) |
| puerto-rico-wilmer-reyes-berrios | Wilmer Reyes Berríos | Puerto Rico | New Progressive (Puerto Rico) | Senate | 1 |  | 2026 | PS622 | Wilmer Reyes Berríos, Puerto Rico |
| texas-salman-bhojani | Salman Bhojani | Texas | Democratic | House | 1 |  | 2025 | HB3133 | Salman Bhojani, Texas (D) |
| kentucky-amanda-bledsoe | Amanda Bledsoe | Kentucky | Republican | Senate | 1 |  | 2025 | SB4 | Amanda Bledsoe, Kentucky (R) |
| north-dakota-keith-boehm | Keith Boehm | North Dakota | Republican | Senate | 1 |  | 2025 | SB2278 | Keith Boehm, North Dakota (R) |
| washington-matt-boehnke | Matt Boehnke | Washington | Republican | Senate | 1 |  | 2026 | SB5886 | Matt Boehnke, Washington (R) |
| florida-lauren-book | Lauren Book | Florida | Democratic | Senate | 1 |  | 2022 | SB1798 | Lauren Book, Florida (D) |
| new-york-alex-bores | Alex Bores | New York | Democratic | Assembly | 1 |  | 2026 | A6578 | Alex Bores, New York (D) |
| nebraska-eliot-bostar | Eliot Bostar | Nebraska | Nonpartisan | Legislature (one chamber) | 1 |  | 2025 | LB77 | Eliot Bostar, Nebraska |
| florida-jennifer-bradley | Jennifer Bradley | Florida | Republican | Senate | 1 |  | 2024 | SB1680 | Jennifer Bradley, Florida (R) |
| utah-brady-brammer | Brady Brammer | Utah | Republican | House | 1 |  | 2024 | HB238 | Brady Brammer, Utah (R) |
| new-hampshire-angela-brennan | Angela Brennan | New Hampshire | Democratic | House | 1 |  | 2024 | HB1596 | Angela Brennan, New Hampshire (D) |
| colorado-jeff-bridges | Jeff Bridges | Colorado | Democratic | Senate | 1 |  | 2025 | SB240 | Jeff Bridges, Colorado (D) |
| utah-walt-brooks | Walt Brooks | Utah | Republican | House | 1 |  | 2024 | HB249 | Walt Brooks, Utah (R) |
| indiana-liz-brown | Liz Brown | Indiana | Republican | Senate | 1 |  | 2024 | SB150 | Liz Brown, Indiana (R) |
| california-isaac-bryan | Isaac Bryan | California | Democratic | Assembly | 1 |  | 2026 | AB1883 | Isaac Bryan, California (D) |
| colorado-janet-buckner | Janet Buckner | Colorado | Democratic | Senate | 1 |  | 2021 | SB169 | Janet Buckner, Colorado (D) |
| california-christopher-cabaldon | Christopher Cabaldon | California | Democratic | Senate | 1 |  | 2026 | SB1159 | Christopher Cabaldon, California (D) |
| california-lisa-calderon | Lisa Calderon | California | Democratic | Assembly | 1 |  | 2024 | AB3030 | Lisa Calderon, California (D) |
| washington-lisa-callan | Lisa Callan | Washington | Democratic | House | 1 |  | 2026 | HB2225 | Lisa Callan, Washington (D) |
| colorado-sean-camacho | Sean Camacho | Colorado | Democratic | House | 1 |  | 2026 | HB1263 | Sean Camacho, Colorado (D) |
| nevada-nicole-cannizzaro | Nicole Cannizzaro | Nevada | Democratic | Senate | 1 |  | 2025 | SB263 | Nicole Cannizzaro, Nevada (D) |
| california-wendy-carrillo | Wendy Carrillo | California | Democratic | Assembly | 1 |  | 2024 | AB2355 | Wendy Carrillo, California (D) |
| arizona-frank-carroll | Frank Carroll | Arizona | Republican | Senate | 1 |  | 2024 | SB1359 | Frank Carroll, Arizona (R) |
| south-dakota-jessica-castleberry | Jessica Castleberry | South Dakota | Republican | Senate | 1 |  | 2022 | SB120 | Jessica Castleberry, South Dakota (R) |
| new-mexico-gail-chasey | Gail Chasey | New Mexico | Democratic | House | 1 |  | 2024 | HB182 | Gail Chasey, New Mexico (D) |
| alabama-prince-chestnut | Prince Chestnut | Alabama | Democratic | House | 1 |  |  | HB172 | Prince Chestnut, Alabama (D) |
| north-dakota-cole-christensen | Cole Christensen | North Dakota | Republican | House | 1 |  | 2023 | HB1361 | Cole Christensen, North Dakota (R) |
| rhode-island-frank-ciccone | Frank Ciccone | Rhode Island | Democratic | Senate | 1 |  | 2022 | SB2083 | Frank Ciccone, Rhode Island (D) |
| north-dakota-david-clemens | David Clemens | North Dakota | Republican | Senate | 1 |  | 2025 | SB2186 | David Clemens, North Dakota (R) |
| louisiana-heather-cloud | Heather Cloud | Louisiana | Republican | Senate | 1 |  | 2026 | SB110 | Heather Cloud, Louisiana (R) |
| utah-clare-collard | Clare Collard | Utah | Democratic | House | 1 |  | 2022 | HB18 | Clare Collard, Utah (D) |
| alabama-terri-collins | Terri Collins | Alabama | Republican | House | 1 |  | 2025 | HB365 | Terri Collins, Alabama (R) |
| new-jersey-herb-conaway | Herb Conaway | New Jersey | Democratic | Assembly | 1 |  | 2025 | A3540 | Herb Conaway, New Jersey (D) |
| louisiana-patrick-connick | Patrick Connick | Louisiana | Republican | Senate | 1 |  | 2024 | SB6 | Patrick Connick, Louisiana (R) |
| new-hampshire-tom-cormen | Tom Cormen | New Hampshire | Democratic | House | 1 |  | 2024 | HB1688 | Tom Cormen, New Hampshire (D) |
| utah-paul-cutler | Paul Cutler | Utah | Republican | House | 1 |  | 2026 | HB320 | Paul Cutler, Utah (R) |
| oklahoma-kim-david | Kim David | Oklahoma | Republican | Senate | 1 |  | 2019 | SB100 | Kim David, Oklahoma (R) |
| north-carolina-ted-davis | Ted Davis | North Carolina | Republican | House | 1 |  | 2024 | HB591 | Ted Davis, North Carolina (R) |
| nebraska-wendy-deboer | Wendy DeBoer | Nebraska | Nonpartisan | Legislature (one chamber) | 1 |  | 2025 | LB371 | Wendy DeBoer, Nebraska |
| kentucky-stephanie-dietz | Stephanie Dietz | Kentucky | Republican | House | 1 |  | 2024 | HB207 | Stephanie Dietz, Kentucky (R) |
| california-diane-dixon | Diane Dixon | California | Republican | Assembly | 1 |  | 2026 | AB1651 | Diane Dixon, California (R) |
| georgia-clint-dixon | Clint Dixon | Georgia | Republican | Senate | 1 |  | 2026 | SB179 | Clint Dixon, Georgia (R) |
| new-mexico-meredith-dixon | Meredith Dixon | New Mexico | Democratic | House | 1 |  | 2025 | HB20 | Meredith Dixon, New Mexico (D) |
| california-bill-dodd | Bill Dodd | California | Democratic | Senate | 1 |  | 2024 | SB896 | Bill Dodd, California (D) |
| maine-jan-dodge | Jan Dodge | Maine | Democratic | House | 1 |  | 2026 | LD109 | Jan Dodge, Maine (D) |
| florida-wyman-duggan | Wyman Duggan | Florida | Republican | House | 1 |  | 2025 | HB1161 | Wyman Duggan, Florida (R) |
| virginia-tara-durant | Tara Durant | Virginia | Republican | Senate | 1 |  | 2024 | SB731 | Tara Durant, Virginia (R) |
| louisiana-rick-edmonds | Rick Edmonds | Louisiana | Republican | Senate | 1 |  | 2026 | SB42 | Rick Edmonds, Louisiana (R) |
| oregon-darcey-edwards | Darcey Edwards | Oregon | Republican | House | 1 |  | 2025 | HB3936 | Darcey Edwards, Oregon (R) |
| hawaii-brandon-elefante | Brandon Elefante | Hawaii | Democratic | Senate | 1 |  | 2026 | SB2135 | Brandon Elefante, Hawaii (D) |
| california-sade-elhawary | Sade Elhawary | California | Democratic | Assembly | 1 |  | 2026 | AB1331 | Sade Elhawary, California (D) |
| montana-janet-ellis | Janet Ellis | Montana | Democratic | Senate | 1 |  | 2025 | SB25 | Janet Ellis, Montana (D) |
| mississippi-jeremy-england | Jeremy England | Mississippi | Republican | Senate | 1 |  | 2024 | SB2577 | Jeremy England, Mississippi (R) |
| illinois-sara-feigenholtz | Sara Feigenholtz | Illinois | Democratic | Senate | 1 |  | 2025 | SB1507 | Sara Feigenholtz, Illinois (D) |
| maryland-brian-feldman | Brian Feldman | Maryland | Democratic | Senate | 1 |  | 2025 | SB294 | Brian Feldman, Maryland (D) |
| mississippi-kevin-felsher | Kevin Felsher | Mississippi | Republican | House | 1 |  | 2021 | HB633 | Kevin Felsher, Mississippi (R) |
| maryland-bill-ferguson | Bill Ferguson | Maryland | Democratic | Senate | 1 |  | 2026 | SB770 | Bill Ferguson, Maryland (D) |
| montana-john-fitzpatrick | John Fitzpatrick | Montana | Republican | House | 1 |  | 2025 | HB10 | John Fitzpatrick, Montana (R) |
| texas-pete-flores | Pete Flores | Texas | Republican | Senate | 1 |  | 2025 | SB20 | Pete Flores, Texas (R) |
| california-mike-fong | Mike Fong | California | Democratic | Assembly | 1 |  | 2026 | AB2392 | Mike Fong, California (D) |
| louisiana-bryan-fontenot | Bryan Fontenot | Louisiana | Republican | House | 1 |  | 2026 | HB119 | Bryan Fontenot, Louisiana (R) |
| new-mexico-doreen-gallegos | Doreen Gallegos | New Mexico | Democratic | House | 1 |  | 2025 | HB178 | Doreen Gallegos, New Mexico (D) |
| vermont-john-m-gannon | John M. Gannon | Vermont | Democratic | House | 1 |  | 2019 | H16 | John M. Gannon, Vermont (D) |
| virginia-jackie-glass | Jackie Glass | Virginia | Democratic | House | 1 |  | 2025 | HB2692 | Jackie Glass, Virginia (D) |
| california-lena-gonzalez | Lena Gonzalez | California | Democratic | Senate | 1 |  | 2022 | SB1216 | Lena Gonzalez, California (D) |
| texas-mary-gonzalez | Mary González | Texas | Democratic | House | 1 |  | 2025 | HB581 | Mary González, Texas (D) |
| kentucky-jim-gooch | Jim Gooch | Kentucky | Republican | House | 1 |  | 2018 | HB191 | Jim Gooch, Kentucky (R) |
| minnesota-david-gottfried | David Gottfried | Minnesota | Democratic | House | 1 |  | 2026 | HF3699 | David Gottfried, Minnesota (D) |
| west-virginia-amy-grady | Amy Grady | West Virginia | Republican | Senate | 1 |  | 2025 | SB198 | Amy Grady, West Virginia (R) |
| virginia-angelia-graves | Angelia Graves | Virginia | Democratic | Senate | 1 |  | 2026 | SB384 | Angelia Graves, Virginia (D) |
| new-hampshire-jeffrey-greeson | Jeffrey Greeson | New Hampshire | Republican | House | 1 |  | 2024 | HB1432 | Jeffrey Greeson, New Hampshire (R) |
| south-carolina-brandon-guffey | Brandon Guffey | South Carolina | Republican | House | 1 |  | 2026 | H4591 | Brandon Guffey, South Carolina (R) |
| texas-ryan-guillen | Ryan Guillen | Texas | Republican | House | 1 |  | 2023 | HB2700 | Ryan Guillen, Texas (R) |
| maryland-guy-guzzone | Guy Guzzone | Maryland | Democratic | Senate | 1 |  | 2019 | SB727 | Guy Guzzone, Maryland (D) |
| colorado-chris-hansen | Chris Hansen | Colorado | Democratic | Senate | 1 |  | 2022 | SB113 | Chris Hansen, Colorado (D) |
| minnesota-jess-hanson | Jess Hanson | Minnesota | Democratic | House | 1 |  | 2026 | HF1606 | Jess Hanson, Minnesota (D) |
| vermont-ruth-hardy | Ruth Hardy | Vermont | Democratic | Senate | 1 |  | 2026 | S23 | Ruth Hardy, Vermont (D) |
| utah-wayne-harper | Wayne Harper | Utah | Republican | Senate | 1 |  | 2024 | SB131 | Wayne Harper, Utah (R) |
| maryland-kevin-harris | Kevin Harris | Maryland | Democratic | House | 1 |  | 2024 | HB1390 | Kevin Harris, Maryland (D) |
| vermont-wendy-harrison | Wendy Harrison | Vermont | Democratic | Senate | 1 |  | 2025 | S69 | Wendy Harrison, Vermont (D) |
| tennessee-patsy-hazlewood | Patsy Hazlewood | Tennessee | Republican | House | 1 |  | 2024 | HB2325 | Patsy Hazlewood, Tennessee (R) |
| tennessee-joey-hensley | Joey Hensley | Tennessee | Republican | Senate | 1 |  | 2024 | SB1711 | Joey Hensley, Tennessee (R) |
| puerto-rico-jose-aponte-hernandez | José Aponte Hernández | Puerto Rico | New Progressive (Puerto Rico) | House | 1 |  | 2026 | PC824 | José Aponte Hernández, Puerto Rico |
| maryland-terri-hill | Terri Hill | Maryland | Democratic | House | 1 |  | 2025 | HB820 | Terri Hill, Maryland (D) |
| new-york-michelle-hinchey | Michelle Hinchey | New York | Democratic | Senate | 1 |  | 2023 | S1042 | Michelle Hinchey, New York (D) |
| texas-chuy-hinojosa | Chuy Hinojosa | Texas | Democratic | Senate | 1 |  | 2025 | SB441 | Chuy Hinojosa, Texas (D) |
| north-dakota-dawson-holle | Dawson Holle | North Dakota | Republican | House | 1 |  | 2025 | HB1429 | Dawson Holle, North Dakota (R) |
| oregon-paul-holvey | Paul Holvey | Oregon | Democratic | House | 1 |  | 2021 | HB3284 | Paul Holvey, Oregon (D) |
| new-york-brad-hoylman-sigal | Brad Hoylman-Sigal | New York | Democratic | Senate | 1 |  | 2024 | S9832 | Brad Hoylman-Sigal, New York (D) |
| missouri-brad-hudson | Brad Hudson | Missouri | Republican | Senate | 1 |  | 2026 | SB999 | Brad Hudson, Missouri (R) |
| texas-bryan-hughes | Bryan Hughes | Texas | Republican | Senate | 1 |  | 2019 | SB751 | Bryan Hughes, Texas (R) |
| hawaii-linda-ichiyama | Linda Ichiyama | Hawaii | Democratic | House | 1 |  | 2026 | HB1682 | Linda Ichiyama, Hawaii (D) |
| new-hampshire-dan-innis | Dan Innis | New Hampshire | Republican | Senate | 1 |  | 2025 | SB300 | Dan Innis, New Hampshire (R) |
| nevada-jovan-jackson | Jovan Jackson | Nevada | Democratic | Assembly | 1 |  | 2025 | AB406 | Jovan Jackson, Nevada (D) |
| nebraska-mike-jacobson | Mike Jacobson | Nebraska | Nonpartisan | Legislature (one chamber) | 1 |  | 2026 | LB525 | Mike Jacobson, Nebraska |
| wisconsin-andre-jacque | André Jacque | Wisconsin | Republican | Senate | 1 |  | 2025 | SB33 | André Jacque, Wisconsin (R) |
| wisconsin-jesse-james | Jesse James | Wisconsin | Republican | Senate | 1 |  | 2024 | SB314 | Jesse James, Wisconsin (R) |
| kentucky-d-j-johnson | D.J. Johnson | Kentucky | Republican | House | 1 |  | 2026 | HB366 | D.J. Johnson, Kentucky (R) |
| louisiana-mike-johnson | Mike Johnson | Louisiana | Republican | House | 1 |  | 2025 | HB178 | Mike Johnson, Louisiana (R) |
| mississippi-chris-johnson | Chris Johnson | Mississippi | Republican | Senate | 1 |  | 2026 | SB2294 | Chris Johnson, Mississippi (R) |
| texas-nathan-johnson | Nathan Johnson | Texas | Democratic | Senate | 1 |  | 2025 | SB2373 | Nathan Johnson, Texas (D) |
| utah-john-johnson | John Johnson | Utah | Republican | Senate | 1 |  | 2026 | SB319 | John Johnson, Utah (R) |
| maryland-anne-kaiser | Anne Kaiser | Maryland | Democratic | House | 1 |  | 2025 | HB738 | Anne Kaiser, Maryland (D) |
| california-ash-kalra | Ash Kalra | California | Democratic | Assembly | 1 |  | 2024 | AB2602 | Ash Kalra, California (D) |
| arizona-john-kavanagh | John Kavanagh | Arizona | Republican | Senate | 1 |  | 2025 | SB1295 | John Kavanagh, Arizona (R) |
| illinois-michael-kelly | Michael Kelly | Illinois | Democratic | House | 1 |  | 2026 | HB4843 | Michael Kelly, Illinois (D) |
| hawaii-jarrett-keohokalole | Jarrett Keohokalole | Hawaii | Democratic | Senate | 1 |  | 2026 | SB3001 | Jarrett Keohokalole, Hawaii (D) |
| georgia-kay-kirkpatrick | Kay Kirkpatrick | Georgia | Republican | Senate | 1 |  | 2026 | SB444 | Kay Kirkpatrick, Georgia (R) |
| rhode-island-jason-knight | Jason Knight | Rhode Island | Democratic | House | 1 |  | 2025 | HB5046 | Jason Knight, Rhode Island (D) |
| texas-lois-kolkhorst | Lois Kolkhorst | Texas | Republican | Senate | 1 |  | 2025 | SB1188 | Lois Kolkhorst, Texas (R) |
| arizona-alex-kolodin | Alex Kolodin | Arizona | Republican | House | 1 |  | 2024 | HB2394 | Alex Kolodin, Arizona (R) |
| wisconsin-scott-krug | Scott Krug | Wisconsin | Republican | Assembly | 1 |  | 2025 | AB456 | Scott Krug, Wisconsin (R) |
| utah-karen-kwan | Karen Kwan | Utah | Democratic | House | 1 |  | 2021 | HB193 | Karen Kwan, Utah (D) |
| rhode-island-matt-lamountain | Matt LaMountain | Rhode Island | Democratic | Senate | 1 |  | 2026 | SB3338 | Matt LaMountain, Rhode Island (D) |
| louisiana-mandie-landry | Mandie Landry | Louisiana | Democratic | House | 1 |  | 2026 | HB459 | Mandie Landry, Louisiana (D) |
| south-dakota-liz-larson | Liz Larson | South Dakota | Democratic | Senate | 1 |  | 2025 | SB164 | Liz Larson, South Dakota (D) |
| rhode-island-pam-lauria | Pam Lauria | Rhode Island | Democratic | Senate | 1 |  | 2026 | SB2570 | Pam Lauria, Rhode Island (D) |
| hawaii-mike-lee | Mike Lee | Hawaii | Democratic | House | 1 |  | 2026 | HB2137 | Mike Lee, Hawaii (D) |
| maryland-susan-c-lee | Susan C. Lee | Maryland | Democratic | Senate | 1 |  | 2019 | SB736 | Susan C. Lee, Maryland (D) |
| wyoming-jayme-lien | Jayme Lien | Wyoming | Republican | House | 1 |  | 2026 | HB102 | Jayme Lien, Wyoming (R) |
| maryland-lesley-lopez | Lesley Lopez | Maryland | Democratic | House | 1 |  | 2019 | HB1027 | Lesley Lopez, Maryland (D) |
| new-jersey-yvonne-lopez | Yvonne Lopez | New Jersey | Democratic | Assembly | 1 |  | 2026 | A3497 | Yvonne Lopez, New Jersey (D) |
| montana-kathy-love | Kathy Love | Montana | Republican | House | 1 |  | 2025 | HB82 | Kathy Love, Montana (R) |
| california-evan-low | Evan Low | California | Democratic | Assembly | 1 |  | 2024 | AB2905 | Evan Low, California (D) |
| tennessee-aron-maberry | Aron Maberry | Tennessee | Republican | House | 1 |  | 2025 | HB825 | Aron Maberry, Tennessee (R) |
| virginia-michelle-maldonado | Michelle Maldonado | Virginia | Democratic | House | 1 |  | 2025 | HB2124 | Michelle Maldonado, Virginia (D) |
| oregon-kevin-mannix | Kevin Mannix | Oregon | Republican | House | 1 |  | 2025 | HB2299 | Kevin Mannix, Oregon (R) |
| arizona-teresa-martinez | Teresa Martinez | Arizona | Republican | House | 1 |  | 2025 | HB2342 | Teresa Martinez, Arizona (R) |
| tennessee-becky-massey | Becky Massey | Tennessee | Republican | Senate | 1 |  | 2026 | SB1493 | Becky Massey, Tennessee (R) |
| indiana-julie-mcguire | Julie McGuire | Indiana | Republican | House | 1 |  | 2026 | HB1271 | Julie McGuire, Indiana (R) |
| utah-mike-mckell | Mike McKell | Utah | Republican | Senate | 1 |  | 2025 | SB271 | Mike McKell, Utah (R) |
| louisiana-patrick-mcmath | Patrick McMath | Louisiana | Republican | Senate | 1 |  | 2022 | SB426 | Patrick McMath, Louisiana (R) |
| arizona-j-d-mesnard | J.D. Mesnard | Arizona | Republican | Senate | 1 |  | 2025 | SB1462 | J.D. Mesnard, Arizona (R) |
| new-hampshire-david-meuse | David Meuse | New Hampshire | Democratic | House | 1 |  | 2024 | HB1319 | David Meuse, New Hampshire (D) |
| utah-ann-millner | Ann Millner | Utah | Republican | Senate | 1 |  | 2020 | SB96 | Ann Millner, Utah (R) |
| delaware-melissa-minor-brown | Melissa Minor-Brown | Delaware | Democratic | House | 1 |  | 2026 | HB191 | Melissa Minor-Brown, Delaware (D) |
| montana-braxton-mitchell | Braxton Mitchell | Montana | Republican | House | 1 |  | 2025 | HB178 | Braxton Mitchell, Montana (R) |
| alabama-parker-moore | Parker Moore | Alabama | Republican | House | 1 |  | 2024 | HB161 | Parker Moore, Alabama (R) |
| illinois-bob-morgan | Bob Morgan | Illinois | Democratic | House | 1 |  | 2025 | HB1806 | Bob Morgan, Illinois (D) |
| rhode-island-elaine-morgan | Elaine Morgan | Rhode Island | Republican | Senate | 1 |  | 2025 | SB136 | Elaine Morgan, Rhode Island (R) |
| utah-jefferson-moss | Jefferson Moss | Utah | Republican | House | 1 |  | 2025 | HB452 | Jefferson Moss, Utah (R) |
| new-jersey-raj-mukherji | Raj Mukherji | New Jersey | Democratic | Senate | 1 |  | 2024 | S3432 | Raj Mukherji, New Jersey (D) |
| indiana-sharon-negele | Sharon Negele | Indiana | Republican | House | 1 |  | 2024 | HB1047 | Sharon Negele, Indiana (R) |
| oregon-travis-nelson | Travis Nelson | Oregon | Democratic | House | 1 |  | 2025 | HB2748 | Travis Nelson, Oregon (D) |
| texas-jane-nelson | Jane Nelson | Texas | Republican | Senate | 1 |  | 2019 | SB64 | Jane Nelson, Texas (R) |
| georgia-mark-newton | Mark Newton | Georgia | Republican | House | 1 |  | 2023 | HB203 | Mark Newton, Georgia (R) |
| wisconsin-adam-neylon | Adam Neylon | Wisconsin | Republican | Assembly | 1 |  | 2024 | AB664 | Adam Neylon, Wisconsin (R) |
| oregon-daniel-nguyen | Daniel Nguyen | Oregon | Democratic | House | 1 |  | 2024 | HB4153 | Daniel Nguyen, Oregon (D) |
| washington-joe-nguyen | Joe Nguyen | Washington | Democratic | Senate | 1 |  | 2024 | SB5838 | Joe Nguyen, Washington (D) |
| rhode-island-bill-obrien | Bill O'Brien | Rhode Island | Democratic | House | 1 |  | 2022 | HB6654 | Bill O'Brien, Rhode Island (D) |
| indiana-julie-olthoff | Julie Olthoff | Indiana | Republican | House | 1 |  | 2024 | HB1133 | Julie Olthoff, Indiana (R) |
| alabama-arthur-orr | Arthur Orr | Alabama | Republican | Senate | 1 |  | 2026 | SB63 | Arthur Orr, Alabama (R) |
| mississippi-jansen-owen | Jansen Owen | Mississippi | Republican | House | 1 |  | 2025 | HB1308 | Jansen Owen, Mississippi (R) |
| texas-tan-parker | Tan Parker | Texas | Republican | Senate | 1 |  | 2025 | SB1964 | Tan Parker, Texas (R) |
| arizona-kevin-payne | Kevin Payne | Arizona | Republican | House | 1 |  | 2023 | HB2482 | Kevin Payne, Arizona (R) |
| virginia-stella-pekarsky | Stella Pekarsky | Virginia | Democratic | Senate | 1 |  | 2026 | SB394 | Stella Pekarsky, Virginia (D) |
| maryland-joseline-pena-melnyk | Joseline Peña-Melnyk | Maryland | Democratic | House | 1 |  | 2026 | HB1473 | Joseline Peña-Melnyk, Maryland (D) |
| california-akilah-weber-pierson | Akilah Weber Pierson | California | Democratic | Senate | 1 |  | 2026 | SB503 | Akilah Weber Pierson, California (D) |
| pennsylvania-nick-pisciottano | Nick Pisciottano | Pennsylvania | Democratic | Senate | 1 |  | 2026 | SB806 | Nick Pisciottano, Pennsylvania (D) |
| utah-stephanie-pitcher | Stephanie Pitcher | Utah | Democratic | Senate | 1 |  | 2025 | SB180 | Stephanie Pitcher, Utah (D) |
| tennessee-mark-pody | Mark Pody | Tennessee | Republican | Senate | 1 |  | 2026 | SB837 | Mark Pody, Tennessee (R) |
| georgia-alan-powell | Alan Powell | Georgia | Republican | House | 1 |  | 2024 | HB993 | Alan Powell, Georgia (R) |
| maryland-lily-qi | Lily Qi | Maryland | Democratic | House | 1 |  | 2023 | HB622 | Lily Qi, Maryland (D) |
| new-york-jessica-ramos | Jessica Ramos | New York | Democratic | Senate | 1 |  | 2024 | S7676 | Jessica Ramos, New York (D) |
| virginia-sam-rasoul | Sam Rasoul | Virginia | Democratic | House | 1 |  | 2026 | HB1186 | Sam Rasoul, Virginia (D) |
| florida-mike-redondo | Mike Redondo | Florida | Republican | House | 1 |  | 2025 | HB757 | Mike Redondo, Florida (R) |
| california-eloise-reyes | Eloise Reyes | California | Democratic | Senate | 1 |  | 2026 | SB951 | Eloise Reyes, California (D) |
| new-york-karines-reyes | Karines Reyes | New York | Democratic | Assembly | 1 |  | 2025 | A2249 | Karines Reyes, New York (D) |
| pennsylvania-nikki-rivera | Nikki Rivera | Pennsylvania | Democratic | House | 1 |  | 2026 | HB2474 | Nikki Rivera, Pennsylvania (D) |
| florida-alex-rizo | Alex Rizo | Florida | Republican | House | 1 |  | 2024 | HB919 | Alex Rizo, Florida (R) |
| illinois-janet-yang-rohr | Janet Yang Rohr | Illinois | Democratic | House | 1 |  | 2025 | HB3851 | Janet Yang Rohr, Illinois (D) |
| delaware-cyndie-romer | Cyndie Romer | Delaware | Democratic | House | 1 |  | 2024 | HB316 | Cyndie Romer, Delaware (D) |
| california-susan-rubio | Susan Rubio | California | Democratic | Senate | 1 |  | 2026 | SB1276 | Susan Rubio, California (D) |
| colorado-gretchen-rydin | Gretchen Rydin | Colorado | Democratic | House | 1 |  | 2026 | HB1195 | Gretchen Rydin, Colorado (D) |
| washington-cindy-ryu | Cindy Ryu | Washington | Democratic | House | 1 |  | 2025 | HB1205 | Cindy Ryu, Washington (D) |
| maryland-johnny-salling | Johnny Salling | Maryland | Republican | Senate | 1 |  | 2023 | SB226 | Johnny Salling, Maryland (R) |
| south-carolina-bill-sandifer | Bill Sandifer | South Carolina | Republican | House | 1 |  | 2024 | H4754 | Bill Sandifer, South Carolina (R) |
| puerto-rico-carmelo-rios-santiago | Carmelo Ríos Santiago | Puerto Rico | New Progressive (Puerto Rico) | Senate | 1 |  | 2026 | PS101 | Carmelo Ríos Santiago, Puerto Rico |
| north-dakota-bernie-satrom | Bernie Satrom | North Dakota | Republican | House | 1 |  | 2025 | HB1351 | Bernie Satrom, North Dakota (R) |
| north-dakota-mary-schneider | Mary Schneider | North Dakota | Democratic | House | 1 |  | 2025 | HB1410 | Mary Schneider, North Dakota (D) |
| texas-charles-schwertner | Charles Schwertner | Texas | Republican | Senate | 1 |  | 2025 | SB815 | Charles Schwertner, Texas (R) |
| minnesota-peggy-scott | Peggy Scott | Minnesota | Republican | House | 1 |  | 2026 | HF4138 | Peggy Scott, Minnesota (R) |
| oklahoma-ally-seifried | Ally Seifried | Oklahoma | Republican | Senate | 1 |  | 2026 | SB1734 | Ally Seifried, Oklahoma (R) |
| washington-clyde-shavers | Clyde Shavers | Washington | Democratic | House | 1 |  | 2026 | HB1170 | Clyde Shavers, Washington (D) |
| virginia-marcus-simon | Marcus Simon | Virginia | Democratic | House | 1 |  | 2019 | HB2678 | Marcus Simon, Virginia (D) |
| illinois-elgie-sims | Elgie Sims | Illinois | Democratic | Senate | 1 |  | 2025 | SB2655 | Elgie Sims, Illinois (D) |
| montana-laura-smith | Laura Smith | Montana | Democratic | Senate | 1 |  | 2025 | SB413 | Laura Smith, Montana (D) |
| indiana-ed-soliday | Ed Soliday | Indiana | Republican | House | 1 |  | 2025 | HB1601 | Ed Soliday, Indiana (R) |
| pennsylvania-jared-solomon | Jared Solomon | Pennsylvania | Democratic | House | 1 |  | 2024 | HB1304 | Jared Solomon, Pennsylvania (D) |
| north-dakota-ron-sorvaag | Ron Sorvaag | North Dakota | Republican | Senate | 1 |  | 2025 | SB2256 | Ron Sorvaag, North Dakota (R) |
| new-york-phil-steck | Phil Steck | New York | Democratic | Assembly | 1 |  | 2026 | A8022 | Phil Steck, New York (D) |
| minnesota-zack-stephenson | Zack Stephenson | Minnesota | Democratic | House | 1 |  | 2023 | HF1370 | Zack Stephenson, Minnesota (D) |
| louisiana-jeremy-stine | Jeremy Stine | Louisiana | Republican | Senate | 1 |  | 2023 | SB175 | Jeremy Stine, Louisiana (R) |
| wyoming-clark-stith | Clark Stith | Wyoming | Republican | House | 1 |  | 2021 | HB85 | Clark Stith, Wyoming (R) |
| nevada-jeff-stone | Jeff Stone | Nevada | Republican | Senate | 1 |  | 2025 | SB213 | Jeff Stone, Nevada (R) |
| new-jersey-stephen-m-sweeney | Stephen M. Sweeney | New Jersey | Democratic | Senate | 1 |  | 2022 | S2723 | Stephen M. Sweeney, New Jersey (D) |
| guam-telo-t-taitague | Telo T. Taitague | Guam | Republican | Legislature (one chamber) | 1 |  |  | 64-38 (COR) | Telo T. Taitague, Guam (R) |
| rhode-island-teresa-tanzi | Teresa Tanzi | Rhode Island | Democratic | House | 1 |  | 2026 | HB7538 | Teresa Tanzi, Rhode Island (D) |
| florida-john-temple | John Temple | Florida | Republican | House | 1 |  | 2024 | HB1361 | John Temple, Florida (R) |
| georgia-bruce-thompson | Bruce Thompson | Georgia | Republican | Senate | 1 |  | 2020 | SB337 | Bruce Thompson, Georgia (R) |
| colorado-brianna-titone | Brianna Titone | Colorado | Democratic | House | 1 |  | 2024 | HB1468 | Brianna Titone, Colorado (D) |
| illinois-doris-turner | Doris Turner | Illinois | Democratic | Senate | 1 |  | 2025 | SB1920 | Doris Turner, Illinois (D) |
| washington-javier-valdez | Javier Valdez | Washington | Democratic | Senate | 1 |  | 2023 | SB5152 | Javier Valdez, Washington (D) |
| alabama-jabo-waggoner | Jabo Waggoner | Alabama | Republican | Senate | 1 |  | 2021 | SB78 | Jabo Waggoner, Alabama (R) |
| tennessee-page-walley | Page Walley | Tennessee | Republican | Senate | 1 |  | 2026 | SB1580 | Page Walley, Tennessee (R) |
| nebraska-lynne-walz | Lynne Walz | Nebraska | Nonpartisan | Legislature (one chamber) | 1 |  | 2024 | LB1284 | Lynne Walz, Nebraska |
| california-chris-ward | Chris Ward | California | Democratic | Assembly | 1 |  | 2023 | AB302 | Chris Ward, California (D) |
| north-dakota-jonathan-warrey | Jonathan Warrey | North Dakota | Republican | House | 1 |  | 2025 | HB1167 | Jonathan Warrey, North Dakota (R) |
| south-dakota-david-wheeler | David Wheeler | South Dakota | Republican | Senate | 1 |  | 2024 | SB79 | David Wheeler, South Dakota (R) |
| tennessee-dawn-white | Dawn White | Tennessee | Republican | Senate | 1 |  | 2026 | SB677 | Dawn White, Tennessee (R) |
| california-scott-wiener | Scott Wiener | California | Democratic | Senate | 1 |  | 2025 | SB53 | Scott Wiener, California (D) |
| minnesota-melissa-wiklund | Melissa Wiklund | Minnesota | Democratic | Senate | 1 |  | 2026 | SF334 | Melissa Wiklund, Minnesota (D) |
| utah-ryan-wilcox | Ryan Wilcox | Utah | Republican | House | 1 |  | 2026 | HB44 | Ryan Wilcox, Utah (R) |
| mississippi-bart-williams | Bart Williams | Mississippi | Republican | Senate | 1 |  | 2025 | SB2426 | Bart Williams, Mississippi (R) |
| maryland-c-t-wilson | C.T. Wilson | Maryland | Democratic | House | 1 |  | 2025 | HB956 | C.T. Wilson, Maryland (D) |
| colorado-faith-winter | Faith Winter | Colorado | Democratic | Senate | 1 |  | 2024 | SB11 | Faith Winter, Colorado (D) |
| maryland-sarah-wolek | Sarah Wolek | Maryland | Democratic | House | 1 |  | 2025 | HB1316 | Sarah Wolek, Maryland (D) |
| alabama-matt-woods | Matt Woods | Alabama | Republican | House | 1 |  |  | HB168 | Matt Woods, Alabama (R) |
| oregon-aaron-woods | Aaron Woods | Oregon | Democratic | Senate | 1 |  | 2024 | SB1571 | Aaron Woods, Oregon (D) |
| south-carolina-chris-wooten | Chris Wooten | South Carolina | Republican | House | 1 |  | 2025 | H3058 | Chris Wooten, South Carolina (R) |
| tennessee-jeff-yarbro | Jeff Yarbro | Tennessee | Democratic | Senate | 1 |  | 2025 | SB1346 | Jeff Yarbro, Tennessee (D) |
| maryland-pat-young | Pat Young | Maryland | Democratic | House | 1 |  | 2022 | HB1205 | Pat Young, Maryland (D) |
| tennessee-jason-zachary | Jason Zachary | Tennessee | Republican | House | 1 |  | 2026 | HB1513 | Jason Zachary, Tennessee (R) |
| california-rick-zbur | Rick Zbur | California | Democratic | Assembly | 1 |  | 2026 | AB1609 | Rick Zbur, California (D) |
| montana-daniel-zolnikov | Daniel Zolnikov | Montana | Republican | Senate | 1 |  | 2025 | SB212 | Daniel Zolnikov, Montana (R) |
