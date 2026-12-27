# No votes on AI bills, by member

Table `ai-no-votes-by-member` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member of the House who voted no on at least one AI or chip export bill.

Note: Votes on one whole bill only. Amendments, group votes and large bills with a section on AI are left out. Read voted_no beside votes_cast: members served for different numbers of these votes. The rolls give no reasons. The shortcut columns cover the votes of house-shortcut-votes-by-party on all subjects through June 11, 2026, counted from voteview.com. They hold six of the seven votes on AI and chip export bills. There no_pct leaves out votes of present; shortcut_no_pct here counts them as cast.

- Rows: 68
- CSV: [ai-no-votes-by-member.csv](ai-no-votes-by-member.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/ai-votes-by-party`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 58 | 10 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | Congressional Bioguide ID. |
| member_key | id | Member key used in this site’s addresses. Blank for people not on the roster. |
| member | string | Name of the member. |
| party | string | Party printed on the rolls. D means Democrat, R Republican. |
| state | string | State printed on the rolls. |
| voted_no | integer | Bills the member voted no on. |
| voted_yes | integer | Bills the member voted yes on. |
| votes_cast | integer | Votes the member cast on these bills. This is the base for voted_no. |
| did_not_vote | integer | Votes on these bills for which the roll lists the member as not voting. |
| shortcut_no | integer | No votes of the member in all House votes under the two-thirds shortcut, on any subject, from October 25, 2021 to June 11, 2026. |
| shortcut_votes_cast | integer | Votes the member cast in them: yes, no or present. |
| shortcut_no_pct | number | shortcut_no as a percent of shortcut_votes_cast, to one decimal. |
| no_on | string | Titles of the bills the member voted no on, newest first. |
| no_on_bills | string | Numbers of the same bills, in the same order. |

## Rows

All 68 rows.

| bioguide | member_key | member | party | state | voted_no | voted_yes | votes_cast | did_not_vote | shortcut_no | shortcut_votes_cast | shortcut_no_pct | no_on | no_on_bills |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M001184 | massie | Thomas Massie | R | KY | 5 | 0 | 5 | 2 | 391 | 627 | 62.4 | AI for Main Street Act; Remote Access Security Act; TAKE IT DOWN Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 5764; H.R. 2683; S. 146; S. 2551; H.R. 2989 |
| R000614 | roy | Chip Roy | R | TX | 5 | 1 | 6 | 1 | 386 | 656 | 58.8 | AI for Main Street Act; Remote Access Security Act; Consumer Safety Technology Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 5764; H.R. 2683; H.R. 1770; S. 2551; H.R. 2989 |
| N000190 | norman | Ralph Norman | R | SC | 4 | 2 | 6 | 1 | 330 | 638 | 51.7 | Remote Access Security Act; Consumer Safety Technology Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 2683; H.R. 1770; S. 2551; H.R. 2989 |
| P000605 | perry | Scott Perry | R | PA | 4 | 2 | 6 | 1 | 306 | 665 | 46.0 | AI for Main Street Act; Remote Access Security Act; Consumer Safety Technology Act; AI Training Act | H.R. 5764; H.R. 2683; H.R. 1770; S. 2551 |
| B001302 | biggs | Andy Biggs | R | AZ | 4 | 3 | 7 | 0 | 362 | 662 | 54.7 | Remote Access Security Act; Consumer Safety Technology Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 2683; H.R. 1770; S. 2551; H.R. 2989 |
| B000825 | boebert | Lauren Boebert | R | CO | 4 | 3 | 7 | 0 | 262 | 644 | 40.7 | Remote Access Security Act; Consumer Safety Technology Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 2683; H.R. 1770; S. 2551; H.R. 2989 |
| C001116 | clyde | Andrew S. Clyde | R | GA | 4 | 3 | 7 | 0 | 246 | 668 | 36.8 | AI for Main Street Act; Remote Access Security Act; Consumer Safety Technology Act; Financial Transparency Act of 2021 | H.R. 5764; H.R. 2683; H.R. 1770; H.R. 2989 |
| M001211 | miller-il | Mary E. Miller | R | IL | 4 | 3 | 7 | 0 | 192 | 616 | 31.2 | Remote Access Security Act; Consumer Safety Technology Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 2683; H.R. 1770; S. 2551; H.R. 2989 |
| B001316 | burlison | Eric Burlison | R | MO | 3 | 2 | 5 | 0 | 131 | 348 | 37.6 | Remote Access Security Act; Consumer Safety Technology Act; TAKE IT DOWN Act | H.R. 2683; H.R. 1770; S. 146 |
| G000565 | gosar | Paul A. Gosar | R | AZ | 3 | 2 | 5 | 2 | 277 | 636 | 43.6 | Remote Access Security Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 2683; S. 2551; H.R. 2989 |
| S001224 | self | Keith Self | R | TX | 3 | 2 | 5 | 0 | 134 | 361 | 37.1 | AI for Main Street Act; Remote Access Security Act; Consumer Safety Technology Act | H.R. 5764; H.R. 2683; H.R. 1770 |
| B001309 | burchett | Tim Burchett | R | TN | 3 | 3 | 6 | 1 | 219 | 666 | 32.9 | Remote Access Security Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 2683; S. 2551; H.R. 2989 |
| M001177 | mcclintock | Tom McClintock | R | CA | 3 | 3 | 6 | 1 | 166 | 657 | 25.3 | Consumer Safety Technology Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 1770; S. 2551; H.R. 2989 |
| S001214 | steube | W. Gregory Steube | R | FL | 3 | 3 | 6 | 1 | 195 | 629 | 31.0 | Remote Access Security Act; Consumer Safety Technology Act; AI Training Act | H.R. 2683; H.R. 1770; S. 2551 |
| C001118 | cline | Ben Cline | R | VA | 3 | 4 | 7 | 0 | 185 | 667 | 27.7 | Consumer Safety Technology Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 1770; S. 2551; H.R. 2989 |
| H001052 | harris | Andy Harris | R | MD | 3 | 4 | 7 | 0 | 246 | 650 | 37.8 | Consumer Safety Technology Act; AI Training Act; Financial Transparency Act of 2021 | H.R. 1770; S. 2551; H.R. 2989 |
| B001297 |  | Ken Buck | R | CO | 2 | 0 | 2 | 0 | 154 | 406 | 37.9 | AI Training Act; Financial Transparency Act of 2021 | S. 2551; H.R. 2989 |
| G000595 |  | Bob Good | R | VA | 2 | 0 | 2 | 0 | 255 | 530 | 48.1 | AI Training Act; Financial Transparency Act of 2021 | S. 2551; H.R. 2989 |
| G000596 |  | Marjorie Taylor Greene | R | GA | 2 | 2 | 4 | 0 | 294 | 590 | 49.8 | AI Training Act; Financial Transparency Act of 2021 | S. 2551; H.R. 2989 |
| B001317 | brecheen | Josh Brecheen | R | OK | 2 | 3 | 5 | 0 | 152 | 359 | 42.3 | Remote Access Security Act; Consumer Safety Technology Act | H.R. 2683; H.R. 1770 |
| C001129 | collins-ga | Mike Collins | R | GA | 2 | 3 | 5 | 0 | 66 | 360 | 18.3 | AI for Main Street Act; Consumer Safety Technology Act | H.R. 5764; H.R. 1770 |
| C001132 | crane | Elijah Crane | R | AZ | 2 | 3 | 5 | 0 | 151 | 358 | 42.2 | Remote Access Security Act; Consumer Safety Technology Act | H.R. 2683; H.R. 1770 |
| H001101 | harrigan | Pat Harrigan | R | NC | 2 | 3 | 5 | 0 | 29 | 126 | 23.0 | AI for Main Street Act; Consumer Safety Technology Act | H.R. 5764; H.R. 1770 |
| H001077 | higgins | Clay Higgins | R | LA | 2 | 3 | 5 | 2 | 199 | 649 | 30.7 | Remote Access Security Act; Financial Transparency Act of 2021 | H.R. 2683; H.R. 2989 |
| C001115 | cloud | Michael Cloud | R | TX | 2 | 4 | 6 | 1 | 231 | 660 | 35.0 | Remote Access Security Act; Consumer Safety Technology Act | H.R. 2683; H.R. 1770 |
| D000626 | davidson | Warren Davidson | R | OH | 2 | 5 | 7 | 0 | 177 | 656 | 27.0 | AI for Main Street Act; AI Training Act | H.R. 5764; S. 2551 |
| G000589 | gooden | Lance Gooden | R | TX | 2 | 5 | 7 | 0 | 151 | 667 | 22.6 | Consumer Safety Technology Act; AI Training Act | H.R. 1770; S. 2551 |
| M001212 | moore | Barry Moore | R | AL | 2 | 5 | 7 | 0 | 142 | 665 | 21.4 | Remote Access Security Act; AI Training Act | H.R. 2683; S. 2551 |
| R000103 |  | Matthew M. Rosendale, Sr. | R | MT | 1 | 0 | 1 | 1 | 284 | 536 | 53.0 | AI Training Act | S. 2551 |
| B001311 |  | Dan Bishop | R | NC | 1 | 1 | 2 | 0 | 176 | 502 | 35.1 | Financial Transparency Act of 2021 | H.R. 2989 |
| B001274 |  | Mo Brooks | R | AL | 1 | 1 | 2 | 0 | 123 | 297 | 41.4 | AI Training Act | S. 2551 |
| G000578 |  | Matt Gaetz | R | FL | 1 | 1 | 2 | 0 | 184 | 488 | 37.7 | AI Training Act | S. 2551 |
| G000552 |  | Louie Gohmert | R | TX | 1 | 1 | 2 | 0 | 144 | 297 | 48.5 | AI Training Act | S. 2551 |
| H001084 |  | Yvette Herrell | R | NM | 1 | 1 | 2 | 0 | 60 | 305 | 19.7 | Financial Transparency Act of 2021 | H.R. 2989 |
| H001071 |  | Jody B. Hice | R | GA | 1 | 1 | 2 | 0 | 133 | 291 | 45.7 | AI Training Act | S. 2551 |
| G000601 | goldman | Craig A. Goldman | R | TX | 1 | 2 | 3 | 2 | 8 | 127 | 6.3 | Consumer Safety Technology Act | H.R. 1770 |
| K000405 | knott | Brad Knott | R | NC | 1 | 2 | 3 | 2 | 20 | 127 | 15.7 | AI for Main Street Act | H.R. 5764 |
| D000634 | downing | Troy Downing | R | MT | 1 | 3 | 4 | 1 | 15 | 129 | 11.6 | Consumer Safety Technology Act | H.R. 1770 |
| E000246 | edwards | Chuck Edwards | R | NC | 1 | 3 | 4 | 1 | 15 | 353 | 4.2 | Consumer Safety Technology Act | H.R. 1770 |
| F000478 | fry | Russell Fry | R | SC | 1 | 3 | 4 | 1 | 44 | 368 | 12.0 | AI for Main Street Act | H.R. 5764 |
| L000596 | luna | Anna Paulina Luna | R | FL | 1 | 3 | 4 | 1 | 52 | 303 | 17.2 | Consumer Safety Technology Act | H.R. 1770 |
| M001218 | mccormick-ga | Richard McCormick | R | GA | 1 | 3 | 4 | 1 | 59 | 365 | 16.2 | Consumer Safety Technology Act | H.R. 1770 |
| T000165 | tiffany | Thomas P. Tiffany | R | WI | 1 | 3 | 4 | 3 | 140 | 607 | 23.1 | Financial Transparency Act of 2021 | H.R. 2989 |
| B001314 | bean | Aaron Bean | R | FL | 1 | 4 | 5 | 0 | 57 | 367 | 15.5 | Remote Access Security Act | H.R. 2683 |
| B001325 | biggs-sc | Sheri Biggs | R | SC | 1 | 4 | 5 | 0 | 32 | 130 | 24.6 | Remote Access Security Act | H.R. 2683 |
| F000246 | fallon | Pat Fallon | R | TX | 1 | 4 | 5 | 2 | 103 | 644 | 16.0 | Consumer Safety Technology Act | H.R. 1770 |
| F000484 | fine | Randy Fine | R | FL | 1 | 4 | 5 | 0 | 18 | 100 | 18.0 | Consumer Safety Technology Act | H.R. 1770 |
| G000603 | gill | Brandon Gill | R | TX | 1 | 4 | 5 | 0 | 25 | 126 | 19.8 | Consumer Safety Technology Act | H.R. 1770 |
| H001098 | hamadeh | Abraham J. Hamadeh | R | AZ | 1 | 4 | 5 | 0 | 12 | 127 | 9.4 | Consumer Safety Technology Act | H.R. 1770 |
| H001102 | harris-nc | Mark Harris | R | NC | 1 | 4 | 5 | 0 | 23 | 130 | 17.7 | Remote Access Security Act | H.R. 2683 |
| M001239 | mcguire | John J. McGuire III | R | VA | 1 | 4 | 5 | 0 | 18 | 121 | 14.9 | AI for Main Street Act | H.R. 5764 |
| P000622 | patronis | Jimmy Patronis | R | FL | 1 | 4 | 5 | 0 | 9 | 99 | 9.1 | Consumer Safety Technology Act | H.R. 1770 |
| S001228 | schmidt | Derek Schmidt | R | KS | 1 | 4 | 5 | 0 | 10 | 129 | 7.8 | Consumer Safety Technology Act | H.R. 1770 |
| T000481 | tlaib | Rashida Tlaib | D | MI | 1 | 4 | 5 | 2 | 84 | 660 | 12.7 | AI for Main Street Act | H.R. 5764 |
| A000375 | arrington | Jodey C. Arrington | R | TX | 1 | 5 | 6 | 1 | 103 | 623 | 16.5 | AI Training Act | S. 2551 |
| E000298 | estes | Ron Estes | R | KS | 1 | 5 | 6 | 1 | 100 | 640 | 15.6 | Consumer Safety Technology Act | H.R. 1770 |
| F000468 | fletcher | Lizzie Fletcher | D | TX | 1 | 5 | 6 | 1 | 30 | 647 | 4.6 | AI for Main Street Act | H.R. 5764 |
| W000187 | waters | Maxine Waters | D | CA | 1 | 5 | 6 | 1 | 56 | 637 | 8.8 | Consumer Safety Technology Act | H.R. 1770 |
| V000133 | vandrew | Jefferson Van Drew | R | NJ | 1 | 6 | 7 | 0 | 90 | 673 | 13.4 | AI Training Act | S. 2551 |
| G000587 | garcia-tx | Sylvia R. Garcia | D | TX | 1 | 6 | 7 | 0 | 47 | 659 | 7.1 | Consumer Safety Technology Act | H.R. 1770 |
| H001086 | harshbarger | Diana Harshbarger | R | TN | 1 | 6 | 7 | 0 | 153 | 672 | 22.8 | Remote Access Security Act | H.R. 2683 |
| J000289 | jordan | Jim Jordan | R | OH | 1 | 6 | 7 | 0 | 150 | 657 | 22.8 | AI Training Act | S. 2551 |
| J000302 | joyce-pa | John Joyce | R | PA | 1 | 6 | 7 | 0 | 104 | 676 | 15.4 | AI Training Act | S. 2551 |
| N000002 | nadler | Jerrold Nadler | D | NY | 1 | 6 | 7 | 0 | 27 | 652 | 4.1 | Consumer Safety Technology Act | H.R. 1770 |
| O000172 | ocasiocortez | Alexandria Ocasio-Cortez | D | NY | 1 | 6 | 7 | 0 | 70 | 662 | 10.6 | AI for Main Street Act | H.R. 5764 |
| S001183 | schweikert | David Schweikert | R | AZ | 1 | 6 | 7 | 0 | 89 | 673 | 13.2 | AI Training Act | S. 2551 |
| S001189 | scott-ga | Austin Scott | R | GA | 1 | 6 | 7 | 0 | 35 | 666 | 5.3 | Consumer Safety Technology Act | H.R. 1770 |
| S000344 | sherman | Brad Sherman | D | CA | 1 | 6 | 7 | 0 | 15 | 662 | 2.3 | Consumer Safety Technology Act | H.R. 1770 |
