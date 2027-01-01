# Gifts to the members of the new Congress

Table `new-congress-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of the 535 members of the Congress that begins on January 3, 2027, with gifts from people at seven companies.

Note: The people gave, not the companies. Joint fundraising committees are left out. A zero means no gift was found in the filings read. The table employer-gifts-by-member has the members of the Congress before, with one name and ZIP code as one giver.

- Rows: 535
- CSV: [new-congress-gifts.csv](new-congress-gifts.csv)
- Key: `candidate_id`
- Shown on the site at: `#/analysis/new-congress-first-day-gifts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 409 | 115 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member | string | Member of the Congress that begins on Jan. 3, 2027, as the House Clerk’s list of Dec. 17, 2026 or the Senate prints the name. |
| candidate_id | id | FEC candidate ID. |
| bioguide | id | Biographical Directory ID. Blank for senators who have none yet. |
| chamber | string | House or Senate. |
| state | string | Postal code of the state. |
| district | string | House district. Blank for the Senate, 00 for a state with one seat. |
| party | string | Democrat, Republican or independent. |
| status | string | Returning, New, Back after a gap, Moved from the House, or Took the seat in late 2026. |
| seat | string | Chamber, seat, party and status in one line. |
| companies | integer | Number of the seven companies whose people gave to the member. |
| anthropic_usd | usd | Gifts from people who name Anthropic as employer to the member’s own campaign and leadership PAC, after refunds. |
| anthropic_givers | integer | Number of those people. One last and first name is one person. |
| anthropic_first | date | Day of the first of these gifts. |
| anthropic_last | date | Day of the last of these gifts. |
| anthropic_who | string | The number of people and the two days in one line. |
| openai_usd | usd | Gifts from people who name OpenAI as employer to the member’s own campaign and leadership PAC, after refunds. |
| openai_givers | integer | Number of those people. One last and first name is one person. |
| openai_first | date | Day of the first of these gifts. |
| openai_last | date | Day of the last of these gifts. |
| openai_who | string | The number of people and the two days in one line. |
| google_usd | usd | Gifts from people who name Google as employer to the member’s own campaign and leadership PAC, after refunds. |
| google_givers | integer | Number of those people. One last and first name is one person. |
| google_first | date | Day of the first of these gifts. |
| google_last | date | Day of the last of these gifts. |
| google_who | string | The number of people and the two days in one line. |
| microsoft_usd | usd | Gifts from people who name Microsoft as employer to the member’s own campaign and leadership PAC, after refunds. |
| microsoft_givers | integer | Number of those people. One last and first name is one person. |
| microsoft_first | date | Day of the first of these gifts. |
| microsoft_last | date | Day of the last of these gifts. |
| microsoft_who | string | The number of people and the two days in one line. |
| meta_usd | usd | Gifts from people who name Meta as employer to the member’s own campaign and leadership PAC, after refunds. |
| meta_givers | integer | Number of those people. One last and first name is one person. |
| meta_first | date | Day of the first of these gifts. |
| meta_last | date | Day of the last of these gifts. |
| meta_who | string | The number of people and the two days in one line. |
| nvidia_usd | usd | Gifts from people who name Nvidia as employer to the member’s own campaign and leadership PAC, after refunds. |
| nvidia_givers | integer | Number of those people. One last and first name is one person. |
| nvidia_first | date | Day of the first of these gifts. |
| nvidia_last | date | Day of the last of these gifts. |
| nvidia_who | string | The number of people and the two days in one line. |
| amazon_usd | usd | Gifts from people who name Amazon as employer to the member’s own campaign and leadership PAC, after refunds. |
| amazon_givers | integer | Number of those people. One last and first name is one person. |
| amazon_first | date | Day of the first of these gifts. |
| amazon_last | date | Day of the last of these gifts. |
| amazon_who | string | The number of people and the two days in one line. |
| anthropic_one_day_usd | usd | The part of anthropic_usd that one person gave on Nov. 13, 2026. |
| anthropic_without_one_day_usd | usd | anthropic_usd without that person’s gifts of that day. |
| anthropic_without_one_person_usd | usd | anthropic_usd without any gift of that person. |
| candidate_url | url | The candidate’s page at the Federal Election Commission. |

## Rows

First 20 of 535 rows. The whole table is the CSV.

| member | candidate_id | bioguide | chamber | state | district | party | status | seat | companies | anthropic_usd | anthropic_givers | anthropic_first | anthropic_last | anthropic_who | openai_usd | openai_givers | openai_first | openai_last | openai_who | google_usd | google_givers | google_first | google_last | google_who | microsoft_usd | microsoft_givers | microsoft_first | microsoft_last | microsoft_who | meta_usd | meta_givers | meta_first | meta_last | meta_who | nvidia_usd | nvidia_givers | nvidia_first | nvidia_last | nvidia_who | amazon_usd | amazon_givers | amazon_first | amazon_last | amazon_who | anthropic_one_day_usd | anthropic_without_one_day_usd | anthropic_without_one_person_usd | candidate_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Scott Wiener | H8CA11116 | W000834 | House | CA | 11 | Democrat | New | House, CA-11, Democrat, new | 7 | 225829.00 | 50 | 2025-10-22 | 2026-11-13 | 50 people, Oct. 22, 2025, to Nov. 13, 2026 | 93859.70 | 22 | 2025-10-14 | 2026-10-30 | 22 people, Oct. 14, 2025, to Oct. 30, 2026 | 108193.43 | 75 | 2025-06-29 | 2026-11-07 | 75 people, June 29, 2025, to Nov. 7, 2026 | 16925.00 | 10 | 2025-12-23 | 2026-10-24 | 10 people, Dec. 23, 2025, to Oct. 24, 2026 | 37052.00 | 24 | 2025-11-03 | 2026-10-25 | 24 people, Nov. 3, 2025, to Oct. 25, 2026 | 1860.00 | 6 | 2025-10-22 | 2026-09-27 | 6 people, Oct. 22, 2025, to Sept. 27, 2026 | 2047.00 | 8 | 2025-10-22 | 2026-11-10 | 8 people, Oct. 22, 2025, to Nov. 10, 2026 | 7000.00 | 218829.00 | 211829.00 | https://www.fec.gov/data/candidate/H8CA11116/?cycle=2026 |
| Manny Rutinel | H6CO08013 | R000623 | House | CO | 08 | Democrat | New | House, CO-8, Democrat, new | 7 | 213387.82 | 47 | 2025-01-27 | 2026-11-13 | 47 people, Jan. 27, 2025, to Nov. 13, 2026 | 50426.59 | 14 | 2025-01-27 | 2026-09-30 | 14 people, Jan. 27, 2025, to Sept. 30, 2026 | 82612.35 | 101 | 2025-01-27 | 2026-11-02 | 101 people, Jan. 27, 2025, to Nov. 2, 2026 | 5319.06 | 41 | 2025-01-27 | 2026-11-20 | 41 people, Jan. 27, 2025, to Nov. 20, 2026 | 12972.73 | 27 | 2025-01-27 | 2026-10-25 | 27 people, Jan. 27, 2025, to Oct. 25, 2026 | 5132.63 | 15 | 2025-02-01 | 2026-11-03 | 15 people, Feb. 1, 2025, to Nov. 3, 2026 | 3414.33 | 95 | 2025-01-27 | 2026-11-22 | 95 people, Jan. 27, 2025, to Nov. 22, 2026 | 7000.00 | 206387.82 | 199387.82 | https://www.fec.gov/data/candidate/H6CO08013/?cycle=2026 |
| Ben Ray Luján | S0NM00058 | L000570 | Senate | NM |  | Democrat | Returning | Senate, NM, Democrat, returning | 5 | 84500.00 | 12 | 2026-08-27 | 2026-10-23 | 12 people, Aug. 27, 2026, to Oct. 23, 2026 | 0.00 | 0 |  |  |  | 7499.00 | 6 | 2025-03-03 | 2026-10-22 | 6 people, March 3, 2025, to Oct. 22, 2026 | 18070.00 | 14 | 2025-03-02 | 2026-03-01 | 14 people, March 2, 2025, to March 1, 2026 | 3509.00 | 2 | 2025-03-04 | 2026-10-21 | 2 people, March 4, 2025, to Oct. 21, 2026 | 0.00 | 0 |  |  |  | 97.00 | 7 | 2025-03-03 | 2026-10-14 | 7 people, March 3, 2025, to Oct. 14, 2026 | 0.00 | 84500.00 | 81000.00 | https://www.fec.gov/data/candidate/S0NM00058/?cycle=2026 |
| Jay Obernolte | H0CA08135 | O000019 | House | CA | 23 | Republican | Returning | House, CA-23, Republican, returning | 5 | 76400.74 | 18 | 2025-11-03 | 2026-10-02 | 18 people, Nov. 3, 2025, to Oct. 2, 2026 | 3500.00 | 1 | 2026-10-27 | 2026-10-27 | 1 person, Oct. 27, 2026 | 3500.00 | 1 | 2025-05-31 | 2025-05-31 | 1 person, May 31, 2025 | 2500.00 | 1 | 2026-10-01 | 2026-10-01 | 1 person, Oct. 1, 2026 | 500.00 | 1 | 2025-12-09 | 2025-12-09 | 1 person, Dec. 9, 2025 | 0.00 | 0 |  |  |  | 0.00 | 0 |  |  |  | 0.00 | 76400.74 | 76400.74 | https://www.fec.gov/data/candidate/H0CA08135/?cycle=2026 |
| Adam Smith | H6WA09025 | S000510 | House | WA | 09 | Democrat | Returning | House, WA-9, Democrat, returning | 6 | 70000.00 | 8 | 2026-02-07 | 2026-05-07 | 8 people, Feb. 7, 2026, to May 7, 2026 | 5000.00 | 1 | 2026-04-17 | 2026-04-17 | 1 person, April 17, 2026 | 7030.00 | 2 | 2025-06-04 | 2026-05-06 | 2 people, June 4, 2025, to May 6, 2026 | 52217.00 | 37 | 2025-01-23 | 2026-11-12 | 37 people, Jan. 23, 2025, to Nov. 12, 2026 | 7260.00 | 3 | 2025-02-04 | 2026-08-21 | 3 people, Feb. 4, 2025, to Aug. 21, 2026 | 0.00 | 0 |  |  |  | 6764.00 | 14 | 2025-04-01 | 2026-10-30 | 14 people, April 1, 2025, to Oct. 30, 2026 | 0.00 | 70000.00 | 70000.00 | https://www.fec.gov/data/candidate/H6WA09025/?cycle=2026 |
| Frank Pallone, Jr. | H8NJ03073 | P000034 | House | NJ | 06 | Democrat | Returning | House, NJ-6, Democrat, returning | 4 | 68300.00 | 10 | 2025-10-09 | 2026-10-15 | 10 people, Oct. 9, 2025, to Oct. 15, 2026 | 0.00 | 0 |  |  |  | 8750.00 | 3 | 2025-08-21 | 2026-09-07 | 3 people, Aug. 21, 2025, to Sept. 7, 2026 | 7000.00 | 1 | 2026-03-01 | 2026-03-01 | 1 person, March 1, 2026 | 3500.00 | 1 | 2026-10-14 | 2026-10-14 | 1 person, Oct. 14, 2026 | 0.00 | 0 |  |  |  | 0.00 | 0 |  |  |  | 0.00 | 68300.00 | 65000.00 | https://www.fec.gov/data/candidate/H8NJ03073/?cycle=2026 |
| Mark R. Warner | S6VA00093 | W000805 | Senate | VA |  | Democrat | Returning | Senate, VA, Democrat, returning | 7 | 68100.00 | 11 | 2025-10-10 | 2026-10-24 | 11 people, Oct. 10, 2025, to Oct. 24, 2026 | 1000.00 | 1 | 2026-06-04 | 2026-06-04 | 1 person, June 4, 2026 | 44187.50 | 15 | 2025-01-29 | 2026-05-06 | 15 people, Jan. 29, 2025, to May 6, 2026 | 910.00 | 7 | 2025-03-25 | 2026-09-29 | 7 people, March 25, 2025, to Sept. 29, 2026 | 530.00 | 2 | 2025-09-20 | 2026-10-23 | 2 people, Sept. 20, 2025, to Oct. 23, 2026 | 4285.00 | 3 | 2025-01-31 | 2026-10-07 | 3 people, Jan. 31, 2025, to Oct. 7, 2026 | 17000.00 | 39 | 2025-02-06 | 2026-10-05 | 39 people, Feb. 6, 2025, to Oct. 5, 2026 | 0.00 | 68100.00 | 68100.00 | https://www.fec.gov/data/candidate/S6VA00093/?cycle=2026 |
| Margaret Wood Hassan | S6NH00091 | H001076 | Senate | NH |  | Democrat | Returning | Senate, NH, Democrat, returning | 6 | 64500.00 | 9 | 2025-06-07 | 2026-09-17 | 9 people, June 7, 2025, to Sept. 17, 2026 | 0.00 | 0 |  |  |  | 614.36 | 6 | 2025-01-11 | 2026-07-15 | 6 people, Jan. 11, 2025, to July 15, 2026 | 5075.00 | 5 | 2025-12-03 | 2026-08-27 | 5 people, Dec. 3, 2025, to Aug. 27, 2026 | 2135.00 | 3 | 2025-01-01 | 2026-01-27 | 3 people, Jan. 1, 2025, to Jan. 27, 2026 | 7.50 | 1 | 2025-05-30 | 2025-05-30 | 1 person, May 30, 2025 | 230.00 | 6 | 2025-05-20 | 2026-07-14 | 6 people, May 20, 2025, to July 14, 2026 | 0.00 | 64500.00 | 64500.00 | https://www.fec.gov/data/candidate/S6NH00091/?cycle=2026 |
| Peggy Flanagan | S6MN00440 |  | Senate | MN |  | Democrat | New | Senate, MN, Democrat, new | 7 | 63600.00 | 14 | 2026-07-23 | 2026-10-24 | 14 people, July 23, 2026, to Oct. 24, 2026 | 4200.00 | 3 | 2026-09-01 | 2026-10-29 | 3 people, Sept. 1, 2026, to Oct. 29, 2026 | 23503.37 | 68 | 2025-02-20 | 2026-11-11 | 68 people, Feb. 20, 2025, to Nov. 11, 2026 | 4430.41 | 37 | 2025-02-21 | 2026-11-02 | 37 people, Feb. 21, 2025, to Nov. 2, 2026 | 10370.00 | 19 | 2025-03-25 | 2026-10-29 | 19 people, March 25, 2025, to Oct. 29, 2026 | 9823.50 | 9 | 2025-03-04 | 2026-10-29 | 9 people, March 4, 2025, to Oct. 29, 2026 | 6152.42 | 61 | 2025-02-20 | 2026-11-18 | 61 people, Feb. 20, 2025, to Nov. 18, 2026 | 0.00 | 63600.00 | 56600.00 | https://www.fec.gov/data/candidate/S6MN00440/?cycle=2026 |
| Brian Schatz | S4HI00136 | S001194 | Senate | HI |  | Democrat | Returning | Senate, HI, Democrat, returning | 5 | 62500.00 | 10 | 2025-08-28 | 2026-07-08 | 10 people, Aug. 28, 2025, to July 8, 2026 | 0.00 | 0 |  |  |  | 100.00 | 1 | 2025-02-03 | 2025-02-03 | 1 person, Feb. 3, 2025 | 9375.00 | 7 | 2025-01-01 | 2026-03-24 | 7 people, Jan. 1, 2025, to March 24, 2026 | 0.00 | 0 |  |  |  | 7.70 | 1 | 2025-02-04 | 2025-02-04 | 1 person, Feb. 4, 2025 | 150.00 | 2 | 2025-02-03 | 2025-02-04 | 2 people, Feb. 3, 2025, to Feb. 4, 2025 | 0.00 | 62500.00 | 62500.00 | https://www.fec.gov/data/candidate/S4HI00136/?cycle=2026 |
| Mike Rounds | S4SD00049 | R000605 | Senate | SD |  | Republican | Returning | Senate, SD, Republican, returning | 6 | 61600.00 | 10 | 2025-07-26 | 2026-06-01 | 10 people, July 26, 2025, to June 1, 2026 | 3500.00 | 1 | 2025-03-31 | 2025-03-31 | 1 person, March 31, 2025 | 49400.00 | 11 | 2025-08-04 | 2025-11-19 | 11 people, Aug. 4, 2025, to Nov. 19, 2025 | 7000.00 | 1 | 2026-03-01 | 2026-03-01 | 1 person, March 1, 2026 | 2082.03 | 1 | 2026-03-31 | 2026-03-31 | 1 person, March 31, 2026 | 0.00 | 0 |  |  |  | 2.40 | 3 | 2025-02-16 | 2026-05-18 | 3 people, Feb. 16, 2025, to May 18, 2026 | 0.00 | 61600.00 | 61600.00 | https://www.fec.gov/data/candidate/S4SD00049/?cycle=2026 |
| Jack Reed | S6RI00163 | R000122 | Senate | RI |  | Democrat | Returning | Senate, RI, Democrat, returning | 5 | 58500.00 | 8 | 2026-02-17 | 2026-06-22 | 8 people, Feb. 17, 2026, to June 22, 2026 | 0.00 | 0 |  |  |  | 7000.00 | 1 | 2025-11-19 | 2026-07-22 | 1 person, Nov. 19, 2025, to July 22, 2026 | 7000.00 | 1 | 2025-09-27 | 2025-09-27 | 1 person, Sept. 27, 2025 | 9500.00 | 12 | 2026-02-05 | 2026-04-06 | 12 people, Feb. 5, 2026, to April 6, 2026 | 0.00 | 0 |  |  |  | 550.00 | 2 | 2025-03-24 | 2026-01-26 | 2 people, March 24, 2025, to Jan. 26, 2026 | 0.00 | 58500.00 | 58500.00 | https://www.fec.gov/data/candidate/S6RI00163/?cycle=2026 |
| Bill Foster | H8IL14067 | F000454 | House | IL | 11 | Democrat | Returning | House, IL-11, Democrat, returning | 3 | 56500.00 | 7 | 2026-02-26 | 2026-10-20 | 7 people, Feb. 26, 2026, to Oct. 20, 2026 | 1000.00 | 1 | 2026-03-10 | 2026-03-10 | 1 person, March 10, 2026 | 200.00 | 1 | 2025-09-20 | 2025-09-20 | 1 person, Sept. 20, 2025 | 0.00 | 0 |  |  |  | 0.00 | 0 |  |  |  | 0.00 | 0 |  |  |  | 0.00 | 0 |  |  |  | 0.00 | 56500.00 | 56500.00 | https://www.fec.gov/data/candidate/H8IL14067/?cycle=2026 |
| Josh Turek | S6IA00298 |  | Senate | IA |  | Democrat | New | Senate, IA, Democrat, new | 7 | 55991.67 | 22 | 2026-01-17 | 2026-11-01 | 22 people, Jan. 17, 2026, to Nov. 1, 2026 | 15620.24 | 9 | 2025-11-15 | 2026-10-22 | 9 people, Nov. 15, 2025, to Oct. 22, 2026 | 101044.17 | 224 | 2025-08-12 | 2026-11-23 | 224 people, Aug. 12, 2025, to Nov. 23, 2026 | 12020.11 | 124 | 2025-08-12 | 2026-11-04 | 124 people, Aug. 12, 2025, to Nov. 4, 2026 | 11383.23 | 73 | 2025-08-12 | 2026-11-08 | 73 people, Aug. 12, 2025, to Nov. 8, 2026 | 15650.75 | 36 | 2025-08-12 | 2026-11-03 | 36 people, Aug. 12, 2025, to Nov. 3, 2026 | 13854.28 | 182 | 2025-08-12 | 2026-11-07 | 182 people, Aug. 12, 2025, to Nov. 7, 2026 | 0.00 | 55991.67 | 52491.67 | https://www.fec.gov/data/candidate/S6IA00298/?cycle=2026 |
| Jennifer L. McClellan | H4VA04066 | M001227 | House | VA | 04 | Democrat | Returning | House, VA-4, Democrat, returning | 4 | 54500.00 | 9 | 2026-08-04 | 2026-10-01 | 9 people, Aug. 4, 2026, to Oct. 1, 2026 | 0.00 | 0 |  |  |  | 8500.00 | 1 | 2026-08-05 | 2026-08-05 | 1 person, Aug. 5, 2026 | 2000.00 | 2 | 2025-02-11 | 2025-07-19 | 2 people, Feb. 11, 2025, to July 19, 2025 | 0.00 | 0 |  |  |  | 0.00 | 0 |  |  |  | 730.00 | 5 | 2025-02-14 | 2026-08-25 | 5 people, Feb. 14, 2025, to Aug. 25, 2026 | 0.00 | 54500.00 | 54500.00 | https://www.fec.gov/data/candidate/H4VA04066/?cycle=2026 |
| Shelley Moore Capito | S4WV00159 | C001047 | Senate | WV |  | Republican | Returning | Senate, WV, Republican, returning | 5 | 54000.00 | 8 | 2026-04-13 | 2026-05-11 | 8 people, April 13, 2026, to May 11, 2026 | 0.00 | 0 |  |  |  | 5500.00 | 2 | 2026-01-31 | 2026-08-05 | 2 people, Jan. 31, 2026, to Aug. 5, 2026 | 4500.00 | 2 | 2026-10-27 | 2026-10-27 | 2 people, Oct. 27, 2026 | 5500.00 | 2 | 2026-09-23 | 2026-10-15 | 2 people, Sept. 23, 2026, to Oct. 15, 2026 | 0.00 | 0 |  |  |  | 20261.80 | 15 | 2026-02-18 | 2026-10-27 | 15 people, Feb. 18, 2026, to Oct. 27, 2026 | 0.00 | 54000.00 | 54000.00 | https://www.fec.gov/data/candidate/S4WV00159/?cycle=2026 |
| Ted Lieu | H4CA33119 | L000582 | House | CA | 36 | Democrat | Returning | House, CA-36, Democrat, returning | 5 | 54000.00 | 7 | 2025-06-13 | 2026-05-27 | 7 people, June 13, 2025, to May 27, 2026 | 8000.00 | 2 | 2025-09-18 | 2026-10-20 | 2 people, Sept. 18, 2025, to Oct. 20, 2026 | 10780.00 | 4 | 2025-01-08 | 2026-11-08 | 4 people, Jan. 8, 2025, to Nov. 8, 2026 | 5100.00 | 3 | 2026-02-12 | 2026-03-14 | 3 people, Feb. 12, 2026, to March 14, 2026 | 50.00 | 1 | 2026-02-14 | 2026-02-14 | 1 person, Feb. 14, 2026 | 0.00 | 0 |  |  |  | 0.00 | 0 |  |  |  | 0.00 | 54000.00 | 54000.00 | https://www.fec.gov/data/candidate/H4CA33119/?cycle=2026 |
| Chris Pappas | S6NH00141 | P000614 | Senate | NH |  | Democrat | Moved from the House | Senate, NH, Democrat, moved from the House | 7 | 50450.00 | 14 | 2026-04-04 | 2026-11-02 | 14 people, April 4, 2026, to Nov. 2, 2026 | 7999.98 | 7 | 2026-07-21 | 2026-10-29 | 7 people, July 21, 2026, to Oct. 29, 2026 | 29420.16 | 130 | 2025-01-19 | 2026-11-23 | 130 people, Jan. 19, 2025, to Nov. 23, 2026 | 4330.41 | 53 | 2025-05-09 | 2026-11-04 | 53 people, May 9, 2025, to Nov. 4, 2026 | 5744.01 | 36 | 2025-09-17 | 2026-11-09 | 36 people, Sept. 17, 2025, to Nov. 9, 2026 | 9079.63 | 23 | 2025-08-22 | 2026-11-05 | 23 people, Aug. 22, 2025, to Nov. 5, 2026 | 15628.26 | 96 | 2025-01-22 | 2026-11-09 | 96 people, Jan. 22, 2025, to Nov. 9, 2026 | 0.00 | 50450.00 | 46950.00 | https://www.fec.gov/data/candidate/S6NH00141/?cycle=2026 |
| Raphael G. Warnock | S0GA00559 | W000790 | Senate | GA |  | Democrat | Returning | Senate, GA, Democrat, returning | 7 | 50000.00 | 10 | 2026-10-06 | 2026-11-22 | 10 people, Oct. 6, 2026, to Nov. 22, 2026 | 5000.00 | 1 | 2026-10-12 | 2026-10-12 | 1 person, Oct. 12, 2026 | 3827.78 | 25 | 2025-01-08 | 2026-11-22 | 25 people, Jan. 8, 2025, to Nov. 22, 2026 | 3270.00 | 12 | 2025-01-09 | 2026-11-14 | 12 people, Jan. 9, 2025, to Nov. 14, 2026 | 85.00 | 3 | 2026-07-16 | 2026-10-17 | 3 people, July 16, 2026, to Oct. 17, 2026 | 2275.00 | 3 | 2025-03-20 | 2026-08-25 | 3 people, March 20, 2025, to Aug. 25, 2026 | 533.09 | 27 | 2025-01-13 | 2026-11-16 | 27 people, Jan. 13, 2025, to Nov. 16, 2026 | 0.00 | 50000.00 | 50000.00 | https://www.fec.gov/data/candidate/S0GA00559/?cycle=2026 |
| Adam B. Schiff | S4CA00555 | S001150 | Senate | CA |  | Democrat | Returning | Senate, CA, Democrat, returning | 7 | 49500.00 | 9 | 2025-11-18 | 2026-09-22 | 9 people, Nov. 18, 2025, to Sept. 22, 2026 | 10500.00 | 4 | 2025-11-24 | 2026-09-22 | 4 people, Nov. 24, 2025, to Sept. 22, 2026 | 6291.00 | 23 | 2025-01-29 | 2026-10-29 | 23 people, Jan. 29, 2025, to Oct. 29, 2026 | 1325.50 | 26 | 2025-02-06 | 2026-11-17 | 26 people, Feb. 6, 2025, to Nov. 17, 2026 | 60.00 | 4 | 2025-05-09 | 2025-08-13 | 4 people, May 9, 2025, to Aug. 13, 2025 | 4931.50 | 7 | 2025-01-14 | 2026-11-14 | 7 people, Jan. 14, 2025, to Nov. 14, 2026 | 1621.00 | 50 | 2025-01-07 | 2026-11-22 | 50 people, Jan. 7, 2025, to Nov. 22, 2026 | 0.00 | 49500.00 | 46000.00 | https://www.fec.gov/data/candidate/S4CA00555/?cycle=2026 |
