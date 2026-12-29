# Donor groups

Table `donors` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One donor group the study counts: an Anthropic employee, AnthroPAC, or a lobbyist named for Anthropic.

Note: A donor group can hold several spellings of one person's name as filed, so count people by donor_key, not by name.

- Rows: 133
- CSV: [donors.csv](donors.csv)
- Key: `donor_key`
- Shown on the site at: `#/donors`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| donor_key | id | The site's key for the donor group, used in the address of the donor page. |
| name | string | The donor's name as the site shows it. |
| source | string | Series the donor belongs to: Employees, AnthroPAC or Lobbyists. |
| source_group | id | The research grouping key the study counts the donor under. |
| as_filed | list | Every spelling of the donor's name on the filings, separated by a vertical bar. |
| firm | list | For lobbyists, the registrant or registrants that named the person, separated by a vertical bar. |
| members_net_positive | integer | Number of members to whom this donor's net giving is above zero. |
| records | integer | Number of contributions rows for this donor. |
| net_usd | usd | Net total of this donor's entries in the contributions table, refunds subtracted; the donor's own money. |

## Rows

All 133 rows.

| donor_key | name | source | source_group | as_filed | firm | members_net_positive | records | net_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e-kingsland-neerav | Neerav Kingsland | Employees | KINGSLAND,NEERAV | KINGSLAND, NEERAV \| Kingsland, Neerav |  | 9 | 9 | 28900.00 |
| e-mueller-jared | Jared Mueller | Employees | MUELLER,JARED | MUELLER, JARED \| Mueller, Jared |  | 3 | 5 | 5250.00 |
| l-142229 | Ryan Dattilo | Lobbyists | 142229 | RYAN DATTILO | AQUIA GROUP INC. | 26 | 44 | 59000.00 |
| l-96834 | Jed Nicholas Bhuta | Lobbyists | 96834 | JED NICHOLAS BHUTA | TOWER 19 | 39 | 71 | 49800.00 |
| l-69148 | Stoney Burke | Lobbyists | 69148 | STONEY BURKE | AQUIA GROUP INC. | 56 | 106 | 148941.02 |
| e-bowman-samuel | Samuel Bowman | Employees | BOWMAN,SAMUEL | BOWMAN, SAMUEL \| BOWMAN, SAMUEL R. \| Bowman, Samuel |  | 19 | 24 | 91799.00 |
| l-145627 | Austin Agrella | Lobbyists | 145627 | AUSTIN AGRELLA | AQUIA GROUP INC. | 1 | 1 | 250.00 |
| e-paine-daniel | Daniel Paine | Employees | PAINE,DANIEL | PAINE, DANIEL THOMPSON |  | 4 | 4 | 560.00 |
| e-getten-thomas | Thomas Getten | Employees | GETTEN,THOMAS | GETTEN, THOMAS |  | 1 | 1 | 100.00 |
| e-thompsonpaine-d | D Thompson Paine | Employees | THOMPSONPAINE,D | THOMPSON PAINE, D |  | 1 | 1 | 500.00 |
| e-earle-katherine | Katherine Earle | Employees | EARLE,KATHERINE | EARLE, KATHERINE \| Earle, Katherine |  | 1 | 3 | 8600.00 |
| e-heck-sarah | Sarah Heck | Employees | HECK,SARAH | HECK, SARAH |  | 1 | 1 | 500.00 |
| e-krieger-michel | Michel Krieger | Employees | KRIEGER,MICHEL | KRIEGER, MICHEL \| Krieger, Michel |  | 1 | 2 | 8500.00 |
| e-worth-lura | Lura Worth | Employees | WORTH,LURA | WORTH, LURA |  | 1 | 1 | 250.00 |
| e-ho-andrew | Andrew Ho | Employees | HO,ANDREW | HO, ANDREW |  | 3 | 3 | 75.00 |
| e-harley-sarah | Sarah Harley | Employees | HARLEY,SARAH | HARLEY, SARAH |  | 1 | 1 | 27.00 |
| e-gardnerprice-delia | Delia Gardner-Price | Employees | GARDNERPRICE,DELIA | GARDNER-PRICE, DELIA |  | 5 | 8 | 360.00 |
| e-kernion-jackson | Jackson Kernion | Employees | KERNION,JACKSON | Kernion, Jackson |  | 1 | 1 | 250.00 |
| e-lofgren-peter | Peter Lofgren | Employees | LOFGREN,PETER | LOFGREN, PETER \| Lofgren, Peter \| Logren, Peter \| "LOFGREN", "PETER" \| LOFGREN, PETER A. \| LOFGREN, "PETER" |  | 93 | 124 | 770623.00 |
| e-tulek-cagdas | Cagdas Tulek | Employees | TULEK,CAGDAS | TULEK, CAGDAS |  | 3 | 5 | 105.00 |
| l-151193 | Sarah Rogers Burke | Lobbyists | 151193 | SARAH ROGERS BURKE | AQUIA GROUP INC. | 6 | 9 | 17500.00 |
| e-bost-kim | Kim Bost | Employees | BOST,KIM | BOST, KIM |  | 1 | 1 | 50.00 |
| e-parrott-nathaniel | Nathaniel Parrott | Employees | PARROTT,NATHANIEL | PARROTT, NATHANIEL |  | 1 | 1 | 100.00 |
| e-wang-corry | Corry Wang | Employees | WANG,CORRY | WANG, CORRY |  | 5 | 6 | 500.00 |
| e-jensen-kate | Kate Jensen | Employees | JENSEN,KATE | Jensen, Kate |  | 1 | 2 | 7000.00 |
| e-bills-steven | Steven Bills | Employees | BILLS,STEVEN | Bills, Steven \| BILLS, STEVEN |  | 69 | 127 | 570500.00 |
| e-hollman-daisy | Daisy Hollman | Employees | HOLLMAN,DAISY | Hollman, Daisy |  | 1 | 2 | 7000.00 |
| e-bleich-jeffrey | Jeffrey Bleich | Employees | BLEICH,JEFFREY | Bleich, Jeff |  | 1 | 1 | 2500.00 |
| e-thomas-drake | Drake Thomas | Employees | THOMAS,DRAKE | THOMAS, DRAKE \| Thomas, Drake \| Drake, Thomas |  | 11 | 16 | 68500.00 |
| e-ziegler-daniel | Daniel Ziegler | Employees | ZIEGLER,DANIEL | ZIEGLER, DANIEL \| Ziegler, Daniel \| "ZIEGLER", "DANIEL" \| DANIEL, ZIEGLER \| ZIEGLE, DANIEL \| ZIEGLER, "DANIEL" |  | 69 | 98 | 602500.00 |
| e-lin-tao | Tao Lin | Employees | LIN,TAO | Lin, Tao \| LIN, TAO \| "LIN", "TAO" \| Roa Lin, Tao \| ROA LIN, TAO |  | 39 | 66 | 279074.12 |
| l-151129 | Jared Kersey Powell | Lobbyists | 151129 | JARED KERSEY POWELL | ANTHROPIC | 7 | 7 | 5750.00 |
| l-148927 | Alberto Enrique Martinez | Lobbyists | 148927 | ALBERTO ENRIQUE MARTINEZ | CONTINENTAL STRATEGY, LLC | 4 | 4 | 6500.00 |
| e-markov-todor | Todor Markov | Employees | MARKOV,TODOR | Markov, Todor \| MARKOV, TODOR |  | 64 | 95 | 455500.00 |
| l-150286 | Patrick Clifton | Lobbyists | 150286 | PATRICK CLIFTON | FIERCE GOVERNMENT RELATIONS | 11 | 15 | 19600.00 |
| l-62605 | William Kirk Blalock | Lobbyists | 62605 | WILLIAM KIRK BLALOCK | FIERCE GOVERNMENT RELATIONS | 18 | 21 | 54200.00 |
| l-62662 | Michael Chappell | Lobbyists | 62662 | MICHAEL CHAPPELL | FIERCE GOVERNMENT RELATIONS | 17 | 19 | 15000.00 |
| l-152778 | Jacobus Vreeburg | Lobbyists | 152778 | JACOBUS VREEBURG | FIERCE GOVERNMENT RELATIONS | 12 | 16 | 11535.71 |
| e-leike-jan | Jan Leike | Employees | LEIKE,JAN | Leike, Jan \| LEIKE, JAN |  | 20 | 26 | 115500.00 |
| e-smith-paul | Paul Smith | Employees | SMITH,PAUL | SMITH, PAUL |  | 1 | 1 | 100.00 |
| l-61343 | Kirsten Chadwick | Lobbyists | 61343 | KIRSTEN CHADWICK | FIERCE GOVERNMENT RELATIONS | 43 | 83 | 117250.00 |
| l-150036 | Paul Calkins Jr | Lobbyists | 150036 | PAUL CALKINS JR | CONTINENTAL STRATEGY, LLC | 1 | 1 | 500.00 |
| l-154914 | Adrian Smith Jewett | Lobbyists | 154914 | ADRIAN SMITH JEWETT | THORN RUN PARTNERS | 8 | 8 | 11000.00 |
| l-45200 | Lori Denham | Lobbyists | 45200 | LORI DENHAM | KOUNTOUPES DENHAM CARR & REID, LLC | 3 | 3 | 2000.00 |
| l-64036 | Stuart Chapman | Lobbyists | 64036 | STUART CHAPMAN | THORN RUN PARTNERS | 21 | 26 | 30500.00 |
| e-escamilla-miguel | Miguel Escamilla | Employees | ESCAMILLA,MIGUEL | ESCAMILLA, MIGUEL |  | 1 | 1 | 25.00 |
| e-wonnacott-andrew | Andrew Wonnacott | Employees | WONNACOTT,ANDREW | WONNACOTT, ANDREW \| Wonnacott, Andrew |  | 2 | 3 | 5005.00 |
| l-61342 | Kate Hull | Lobbyists | 61342 | KATE HULL | FIERCE GOVERNMENT RELATIONS | 16 | 17 | 29500.00 |
| l-23462 | Tracy Spicer | Lobbyists | 23462 | TRACY SPICER | AVENUE SOLUTIONS | 13 | 15 | 29000.00 |
| e-payne-susan | Susan Payne | Employees | PAYNE,SUSAN | PAYNE, SUSAN |  | 1 | 1 | 50.00 |
| e-kleiman-alex | Alex Kleiman | Employees | KLEIMAN,ALEX | KLEIMAN, ALEX |  | 1 | 1 | 66.67 |
| e-orr-david | David Orr | Employees | ORR,DAVID | Orr, David \| ORR, DAVID |  | 16 | 17 | 48000.00 |
| e-lee-raphael | Raphael Lee | Employees | LEE,RAPHAEL | Lee, Raphael |  | 11 | 11 | 64111.11 |
| l-114736 | Carlos Trujillo | Lobbyists | 114736 | CARLOS TRUJILLO | CONTINENTAL STRATEGY, LLC | 4 | 6 | 7500.00 |
| e-sudirgo-monique | Monique Sudirgo | Employees | SUDIRGO,MONIQUE | SUDIRGO, MONIQUE |  | 1 | 1 | 15.00 |
| e-mihaylov-todor | Todor Mihaylov | Employees | MIHAYLOV,TODOR | Mihaylov, Todor \| MIHAYLOV, TODOR |  | 3 | 6 | 27500.00 |
| l-10838 | Amy Tejral | Lobbyists | 10838 | AMY TEJRAL | AVENUE SOLUTIONS | 19 | 26 | 39500.00 |
| l-144880 | Leslie Zelenko | Lobbyists | 144880 | LESLIE ZELENKO | KOUNTOUPES DENHAM CARR & REID, LLC | 15 | 16 | 7750.00 |
| l-63195 | Jordan A Lacrosse | Lobbyists | 63195 | JORDAN A LACROSSE | AVENUE SOLUTIONS | 2 | 2 | 1000.00 |
| l-65212 | Andy Keiser | Lobbyists | 65212 | ANDY KEISER | NAVIGATORS GLOBAL LLC (FORMERLY DC NAVIGATORS, LLC) | 14 | 15 | 22000.00 |
| l-68975 | Sarah (beatty) Rogers | Lobbyists | 68975 | SARAH (BEATTY) ROGERS | NAVIGATORS GLOBAL LLC (FORMERLY DC NAVIGATORS, LLC) | 7 | 7 | 4500.00 |
| l-32310 | Christopher C Cox | Lobbyists | 32310 | CHRISTOPHER C COX | NAVIGATORS GLOBAL LLC (FORMERLY DC NAVIGATORS, LLC) | 20 | 27 | 30702.00 |
| l-70770 | Mj Kenny | Lobbyists | 70770 | MJ KENNY | KOUNTOUPES DENHAM CARR & REID, LLC | 9 | 10 | 6250.00 |
| l-65360 | Brian Ballard | Lobbyists | 65360 | BRIAN BALLARD | BALLARD PARTNERS | 4 | 4 | 10500.00 |
| l-142331 | Lisa Kountoupes | Lobbyists | 142331 | LISA KOUNTOUPES | KOUNTOUPES DENHAM CARR & REID, LLC | 32 | 38 | 53000.00 |
| l-70436 | Ryan Berger | Lobbyists | 70436 | RYAN BERGER | NAVIGATORS GLOBAL LLC (FORMERLY DC NAVIGATORS, LLC) | 5 | 5 | 10000.00 |
| l-65365 | Sylvester Lukis | Lobbyists | 65365 | SYLVESTER LUKIS | BALLARD PARTNERS | 1 | 1 | 1000.00 |
| e-bricken-trenton | Trenton Bricken | Employees | BRICKEN,TRENTON | BRICKEN, TRENTON \| Bricken, Trenton |  | 13 | 19 | 87000.00 |
| e-chen-brian | Brian Chen | Employees | CHEN,BRIAN | CHEN, BRIAN \| Chen, Brian |  | 32 | 37 | 213500.00 |
| l-65235 | David Paul Peluso | Lobbyists | 65235 | DAVID PAUL PELUSO | KOUNTOUPES DENHAM CARR & REID, LLC | 4 | 4 | 4500.00 |
| e-jones-andrew | Andrew Jones | Employees | JONES,ANDREW | Jones, Andrew \| JONES, ANDREW |  | 7 | 9 | 45500.00 |
| e-denison-carson | Carson Denison | Employees | DENISON,CARSON | Denison, Carson \| DENISON, CARSON \| "DENISON", "CARSON" |  | 27 | 38 | 284300.00 |
| e-templeton-adly | Adly Templeton | Employees | TEMPLETON,ADLY | Templeton, Adly |  | 22 | 33 | 132500.00 |
| e-gupta-rishi | Rishi Gupta | Employees | GUPTA,RISHI | GUPTA, RISHI \| Gupta, Rishi \| "GUPTA", "RISHI" |  | 27 | 36 | 265500.00 |
| e-hubinger-evan | Evan Hubinger | Employees | HUBINGER,EVAN | Hubinger, Evan |  | 23 | 32 | 193000.00 |
| e-sills-ian | Ian Sills | Employees | SILLS,IAN | SILLS, IAN |  | 1 | 1 | 10.00 |
| e-johnston-scott | Scott Johnston | Employees | JOHNSTON,SCOTT | JOHNSTON, SCOTT \| Johnston, Scott \| "JOHNSTON", "SCOTT" |  | 24 | 32 | 206000.00 |
| e-edwardsappell-elizabeth | Elizabeth Edwards-Appell | Employees | EDWARDSAPPELL,ELIZABETH | EDWARDS-APPELL, ELIZABETH \| Edwards-Appell, Elizabeth \| EdwardsAppell, Elizabeth \| EDWARDSAPPELL, ELIZABETH \| "EDWARDS-APPELL", "ELIZABETH" \| APPELL, ELIZABETH EDWARDS \| APPELL, ELIZABETH \| EDWARDS, APPELL ELIZABETH \| Edwards Appell, Elizabeth |  | 26 | 38 | 205563.22 |
| e-maxwell-timothy | Timothy Maxwell | Employees | MAXWELL,TIMOTHY | Maxwell, Timothy \| MAXWELL, TIMOTHY |  | 20 | 27 | 128500.00 |
| e-saunders-william | William Saunders | Employees | SAUNDERS,WILLIAM | Saunders, William |  | 38 | 43 | 183300.00 |
| e-joseph-nicholas | Nicholas Joseph | Employees | JOSEPH,NICHOLAS | Joseph, Nicholas |  | 7 | 13 | 45500.00 |
| e-ehrlich-jacob | Jacob Ehrlich | Employees | EHRLICH,JACOB | EHRLICH, JACOB \| Ehrlich, Jacob \| "EHRLICH", "JACOB" |  | 19 | 26 | 427111.57 |
| e-thamkul-janel | Janel Thamkul | Employees | THAMKUL,JANEL | Thamkul, Janel |  | 1 | 1 | 500.00 |
| e-evans-monty | Monty Evans | Employees | EVANS,MONTY | EVANS, MONTY \| Evans, Monty |  | 9 | 10 | 76500.00 |
| e-merrill-nicholas | Nicholas Merrill | Employees | MERRILL,NICHOLAS | MERRILL, NICK \| "MERRILL", "NICHOLAS" |  | 2 | 3 | 18500.00 |
| e-dempsey-henry | Henry Dempsey | Employees | DEMPSEY,HENRY | Dempsey, Henry |  | 1 | 1 | 250.00 |
| e-jimenez-sophia | Sophia Jimenez | Employees | JIMENEZ,SOPHIA | JIMENEZ, SOPHIA |  | 1 | 2 | 25.00 |
| e-weinberg-gavin | Gavin Weinberg | Employees | WEINBERG,GAVIN | Weinberg, Gavin |  | 1 | 1 | 1000.00 |
| e-callahan-andrew | Andrew Callahan | Employees | CALLAHAN,ANDREW | Callahan, Andrew \| CALLAHAN, ANDREW |  | 25 | 30 | 229500.00 |
| e-liddell-christopher | Christopher Liddell | Employees | LIDDELL,CHRISTOPHER | Liddell, Christopher |  | 1 | 1 | 3500.00 |
| e-lucy-michael | Michael Lucy | Employees | LUCY,MICHAEL | Lucy, Michael \| LUCY, MICHAEL |  | 11 | 16 | 91900.00 |
| e-sohldickstein-jascha | Jascha Sohl-Dickstein | Employees | SOHLDICKSTEIN,JASCHA | SOHLDICKSTEIN, JASCHA \| Sohl-Dickstein, Jascha \| Sohldicks,  Jascha \| SohlDickstein, Jascha \| SOHL-DICKSTEIN, JASCHA |  | 13 | 14 | 108000.00 |
| e-nordby-ross | Ross Nordby | Employees | NORDBY,ROSS | Nordby, Ross \| NORDBY, ROSS |  | 19 | 19 | 139500.00 |
| e-aldous-sally | Sally Aldous | Employees | ALDOUS,SALLY | ALDOUS, SALLY |  | 1 | 1 | 100.00 |
| e-reynoldshaertle-saul | Saul Reynoldshaertle | Employees | REYNOLDSHAERTLE,SAUL | Reynolds-Haertle, Saul \| Reynolds Haertle, Saul \| REYNOLDSHAERTLE, SAUL |  | 5 | 5 | 26643.56 |
| e-clinton-jason | Jason Clinton | Employees | CLINTON,JASON | CLINTON, JASON |  | 2 | 2 | 10500.00 |
| e-goldmanwetzler-jacob | Jacob Goldman-Wetzler | Employees | GOLDMANWETZLER,JACOB | Goldman-Wetzler, Jacob |  | 8 | 10 | 47000.00 |
| anthropac | AnthroPAC | AnthroPAC | C00946111 | AnthroPAC |  | 88 | 109 | 220000.00 |
| e-hurlimann-sylvia | Sylvia Hurlimann | Employees | HURLIMANN,SYLVIA | Hurlimann, Sylvia \| "HURLIMANN", "SYLVIA" \| HURLIMANN, SYLVIA \| HURLIMANN, SYLVI |  | 13 | 17 | 128300.00 |
| e-fish-kyle | Kyle Fish | Employees | FISH,KYLE | Fish, Kyle |  | 6 | 7 | 40500.00 |
| e-sinclair-adeline | Adeline Sinclair | Employees | SINCLAIR,ADELINE | Sinclair, Adeline |  | 1 | 1 | 1000.00 |
| e-bell-matt | Matt Bell | Employees | BELL,MATT | Bell, Matt \| Bell, Matthew |  | 12 | 13 | 69722.23 |
| e-jermyn-adam | Adam Jermyn | Employees | JERMYN,ADAM | "JERMYN", "ADAM" \| JERMYN, ADAM \| Jermyn, Adam |  | 11 | 15 | 78000.00 |
| e-thompson-madeleine | Madeleine Thompson | Employees | THOMPSON,MADELEINE | THOMPSON, MADELEINE \| Thompson, Madeleine |  | 23 | 33 | 186500.00 |
| e-collins-brendan | Brendan Collins | Employees | COLLINS,BRENDAN | COLLINS, BRENDAN \| Collins, Brendan |  | 7 | 8 | 74700.00 |
| e-shields-dylan | Dylan Shields | Employees | SHIELDS,DYLAN | SHIELDS, DYLAN |  | 1 | 2 | 8500.00 |
| e-goldberg-landon | Landon Goldberg | Employees | GOLDBERG,LANDON | Goldberg, Landon |  | 1 | 1 | 3500.00 |
| e-brown-thomas | Thomas Brown | Employees | BROWN,THOMAS | BROWN, THOMAS \| BROWN, THOMAS B \| Brown, Thomas \| Brown, Tom |  | 10 | 10 | 106500.00 |
| e-sellitto-michael | Michael Sellitto | Employees | SELLITTO,MICHAEL | "SELLITTO", "MICHAEL" \| SELLITTO, MICHAEL |  | 1 | 3 | 16000.00 |
| e-ballinger-thomas | Thomas Ballinger | Employees | BALLINGER,THOMAS | Ballinger, Thomas |  | 4 | 4 | 15500.00 |
| e-librande-jordan | Jordan Librande | Employees | LIBRANDE,JORDAN | Librande, Jordan |  | 7 | 7 | 51500.00 |
| e-norell-thomas | Thomas Norell | Employees | NORELL,THOMAS | Norell, Thomas \| NORELL, THOMAS |  | 11 | 16 | 68500.00 |
| e-klein-jacob | Jacob Klein | Employees | KLEIN,JACOB | Klein, Jacob \| KLEIN, JACOB |  | 6 | 6 | 1700.00 |
| e-kornblith-simon | Simon Kornblith | Employees | KORNBLITH,SIMON | Kornblith, Simon |  | 1 | 1 | 1000.00 |
| e-aschenbrenner-avital | Avital Aschenbrenner | Employees | ASCHENBRENNER,AVITAL | Aschenbrenner, Avital |  | 1 | 1 | 2826.50 |
| e-sachan-kshitij | Kshitij Sachan | Employees | SACHAN,KSHITIJ | Sachan, Kshitij |  | 10 | 12 | 46500.00 |
| e-jandali-abdul | Abdul Jandali | Employees | JANDALI,ABDUL | Jandali, Abdul Rahman |  | 1 | 3 | 3500.00 |
| e-hydrie-alexander | Alexander Hydrie | Employees | HYDRIE,ALEXANDER | HYDRIE, ALEXANDER \| Hydrie, Alexander |  | 6 | 8 | 32500.00 |
| e-krieger-mike | Mike Krieger | Employees | KRIEGER,MIKE | Krieger, Mike |  | 1 | 1 | 5000.00 |
| e-wong-christopher | Christopher Wong | Employees | WONG,CHRISTOPHER | Wong, Christopher \| WONG, CHRISTOPHER |  | 2 | 2 | 600.00 |
| e-roberts-josiah | Josiah Roberts | Employees | ROBERTS,JOSIAH | ROBERTS, JOSIAH \| Roberts, Josiah |  | 2 | 2 | 8000.00 |
| e-lee-zakery | Zakery Lee | Employees | LEE,ZAKERY | Lee, Zakery |  | 1 | 1 | 5000.00 |
| e-huang-sihao | Sihao Huang | Employees | HUANG,SIHAO | HUANG, SIHAO \| Huang, Sihao |  | 2 | 2 | 750.00 |
| e-jones-andrew-2 | Andrew Jones | Employees | JONES,ANDREW#2 | JONES, ANDREW LAWRENCE |  | 1 | 1 | 100000.00 |
| e-burns-collin | Collin Burns | Employees | BURNS,COLLIN | BURNS, COLLIN \| Burns, Collin |  | 2 | 2 | 7000.00 |
| e-lewenstein-joel | Joel Lewenstein | Employees | LEWENSTEIN,JOEL | LEWENSTEIN, JOEL |  | 1 | 1 | 192.31 |
| e-raible-rebecca | Rebecca Raible | Employees | RAIBLE,REBECCA | Raible, Rebecca |  | 4 | 4 | 24000.00 |
| e-surraco-francesca | Francesca Surraco | Employees | SURRACO,FRANCESCA | SURRACO, FRANCESCA |  | 1 | 1 | 25.00 |
| e-judd-david | David Judd | Employees | JUDD,DAVID | Judd, David |  | 7 | 7 | 24500.00 |
| e-othman-dlshad | Dlshad Othman | Employees | OTHMAN,DLSHAD | OTHMAN, DLSHAD |  | 1 | 1 | 100.00 |
| e-hardy-rob | Rob Hardy | Employees | HARDY,ROB | HARDY, ROB |  | 1 | 1 | 50.00 |
| e-dorfman-eleanor | Eleanor Dorfman | Employees | DORFMAN,ELEANOR | DORFMAN, ELEANOR |  | 1 | 1 | 50.00 |
| e-updegrove-laura | Laura Updegrove | Employees | UPDEGROVE,LAURA | Updegrove, Laura |  | 1 | 1 | 500.00 |
