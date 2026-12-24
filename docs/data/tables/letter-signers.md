# Signers of letters and statements

Table `letter-signers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One signer of one joint letter or statement.

Note: Match letter-signers to joint-letters on letter_id. Count distinct signers by bioguide. Join to members only where november_roster is true.

- Rows: 348
- CSV: [letter-signers.csv](letter-signers.csv)
- Key: `letter_id`, `bioguide`
- Shown on the site at: `#/letters`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| letter_id | joint-letters | letter_id | 348 | 0 |
| bioguide | members | bioguide | 343 | 5 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| letter_id | id | Identifier for the letter or statement. Match to joint-letters.letter_id. |
| date | date | Date of the letter or statement. |
| bioguide | id | The signer’s Bioguide ID, including signers outside the November roster. |
| member_key | id | The site's short key for the member, used in the address of the member's page (#/member/<key>). |
| member | string | The signer's name. |
| state | string | Two-letter postal code of the state the member represents. |
| seat | string | The member's seat on the November 26, 2026 roster: state and district for representatives (AL-04), state and Senate class for senators (CA-S3). |
| chamber | string | The chamber the member sits in: House or Senate. |
| party | string | The member's party letter: D, R or I. |
| november_roster | boolean | Whether the signer is on the November 26, 2026 roster. Off that roster, the row retains the signer’s Bioguide ID and name and leaves member_key, state, seat, chamber and party blank. |

## Rows

All 348 rows.

| letter_id | date | bioguide | member_key | member | state | seat | chamber | party | november_roster |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| meeks-china-dialogue-20260918 | 2026-09-18 | M001137 | meeks | Gregory W. Meeks | NY | NY-05 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | B001287 | bera | Ami Bera | CA | CA-06 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | J000305 | jacobs | Sara Jacobs | CA | CA-51 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | K000400 | kamlagerdove | Sydney Kamlager-Dove | CA | CA-37 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | C001091 | castro | Joaquin Castro | TX | TX-20 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | J000309 | jackson | Jonathan L. Jackson | IL | IL-01 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | M000312 | mcgovern | James P. McGovern | MA | MA-02 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | L000582 | lieu | Ted Lieu | CA | CA-36 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | A000380 | amo | Gabe Amo | RI | RI-01 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | S000344 | sherman | Brad Sherman | CA | CA-32 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | S001211 | stanton | Greg Stanton | AZ | AZ-04 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | M001241 | min | Dave Min | CA | CA-47 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | C001131 | casar | Greg Casar | TX | TX-35 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | O000176 | olszewski | Johnny Olszewski, Jr. | MD | MD-02 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | E000299 | escobar | Veronica Escobar | TX | TX-16 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | C001059 | costa | Jim Costa | CA | CA-21 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | W000797 | schultz | Debbie Wasserman Schultz | FL | FL-25 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | A000381 | ansari | Yassamin Ansari | AZ | AZ-03 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | S001190 | schneider | Bradley Scott Schneider | IL | IL-10 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | T000468 | titus | Dina Titus | NV | NV-01 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | M001188 | meng | Grace Meng | NY | NY-06 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | M001238 | mcbride | Sarah McBride | DE | DE-00 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | M000687 | mfume | Kweisi Mfume | MD | MD-07 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | B001292 | beyer | Donald S. Beyer, Jr. | VA | VA-08 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | M001237 | rivet | Kristen McDonald Rivet | MI | MI-08 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | S001221 | scholten | Hillary J. Scholten | MI | MI-03 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | W000830 | whitesides | George Whitesides | CA | CA-27 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | S001205 | scanlon | Mary Gay Scanlon | PA | PA-05 | House | D | true |
| meeks-china-dialogue-20260918 | 2026-09-18 | N000147 |  | Eleanor Holmes Norton |  |  |  |  | false |
| liccardo-johnson-recess-20260915 | 2026-09-15 | L000607 | liccardo | Sam T. Liccardo | CA | CA-16 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | W000830 | whitesides | George Whitesides | CA | CA-27 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | T000482 | trahan | Lori Trahan | MA | MA-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | L000582 | lieu | Ted Lieu | CA | CA-36 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | L000590 | lee | Susie Lee | NV | NV-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S001211 | stanton | Greg Stanton | AZ | AZ-04 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001238 | mcbride | Sarah McBride | DE | DE-00 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | W000831 | walkinshaw | James R. Walkinshaw | VA | VA-11 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001223 | magaziner | Seth Magaziner | RI | RI-02 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | L000593 | levin | Mike Levin | CA | CA-49 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | C001069 | courtney | Joe Courtney | CT | CT-02 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | T000487 | tokuda | Jill N. Tokuda | HI | HI-02 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | K000389 | khanna | Ro Khanna | CA | CA-17 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | T000460 | thompson-ca | Mike Thompson | CA | CA-04 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S001230 | subramanyam | Suhas Subramanyam | VA | VA-10 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | H001068 | huffman | Jared Huffman | CA | CA-02 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | W000788 | williams | Nikema Williams | GA | GA-05 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | H001094 | hoyle | Val T. Hoyle | OR | OR-04 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001241 | min | Dave Min | CA | CA-47 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | G000604 | goodlander | Maggie Goodlander | NH | NH-02 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | H001085 | houlahan | Chrissy Houlahan | PA | PA-06 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | A000381 | ansari | Yassamin Ansari | AZ | AZ-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | T000491 | tran | Derek Tran | CA | CA-45 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001227 | mcclellan | Jennifer L. McClellan | VA | VA-04 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | O000176 | olszewski | Johnny Olszewski, Jr. | MD | MD-02 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | D000623 | desaulnier | Mark DeSaulnier | CA | CA-10 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | R000305 | ross | Deborah K. Ross | NC | NC-02 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S001218 | stansbury | Melanie A. Stansbury | NM | NM-01 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | E000299 | escobar | Veronica Escobar | TX | TX-16 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | B001300 | barragan | Nanette Diaz Barragán | CA | CA-44 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | E000301 | elfreth | Sarah Elfreth | MD | MD-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S001205 | scanlon | Mary Gay Scanlon | PA | PA-05 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | L000557 | larson | John B. Larson | CT | CT-01 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | J000309 | jackson | Jonathan L. Jackson | IL | IL-01 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | G000599 | goldman-ny | Daniel S. Goldman | NY | NY-10 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S001226 | salinas | Andrea Salinas | OR | OR-06 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | V000136 | vasquez | Gabe Vasquez | NM | NM-02 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | L000601 | landsman | Greg Landsman | OH | OH-01 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | G000606 | grijalva | Adelita S. Grijalva | AZ | AZ-07 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | D000635 | dexter | Maxine Dexter | OR | OR-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S000344 | sherman | Brad Sherman | CA | CA-32 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001232 | delaney | April McClain Delaney | MD | MD-06 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | D000629 | davids | Sharice Davids | KS | KS-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | K000400 | kamlagerdove | Sydney Kamlager-Dove | CA | CA-37 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S001231 | simon | Lateefah Simon | CA | CA-12 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | P000620 | pettersen | Brittany Pettersen | CO | CO-07 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | T000472 | takano | Mark Takano | CA | CA-39 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | F000483 | friedman | Laura Friedman | CA | CA-30 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | P000613 | panetta | Jimmy Panetta | CA | CA-19 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | B001315 | budzinski | Nikki Budzinski | IL | IL-13 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | L000273 | fernandez | Teresa Leger Fernandez | NM | NM-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S001221 | scholten | Hillary J. Scholten | MI | MI-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | V000131 | veasey | Marc A. Veasey | TX | TX-33 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001237 | rivet | Kristen McDonald Rivet | MI | MI-08 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | D000530 | deluzio | Christopher R. Deluzio | PA | PA-17 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001220 | mcgarvey | Morgan McGarvey | KY | KY-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | C001112 | carbajal | Salud O. Carbajal | CA | CA-24 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | C001091 | castro | Joaquin Castro | TX | TX-20 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | A000380 | amo | Gabe Amo | RI | RI-01 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | D000617 | delbene | Suzan K. DelBene | WA | WA-01 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | C001119 | craig | Angie Craig | MN | MN-02 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | L000606 | latimer | George Latimer | NY | NY-16 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | C001110 | correa | J. Luis Correa | CA | CA-46 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | Q000023 | quigley | Mike Quigley | IL | IL-05 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | F000454 | foster | Bill Foster | IL | IL-11 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | C001123 | cisneros | Gilbert Ray Cisneros, Jr. | CA | CA-31 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | P000608 | peters | Scott H. Peters | CA | CA-50 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | B001326 | bynum | Janelle S. Bynum | OR | OR-05 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | F000477 | foushee | Valerie P. Foushee | NC | NC-04 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | G000586 | garcia | Jesús G. "Chuy" García | IL | IL-04 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | L000562 | lynch | Stephen F. Lynch | MA | MA-08 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | C001072 | carson | André Carson | IN | IN-07 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | K000391 | krishnamoorthi | Raja Krishnamoorthi | IL | IL-08 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001231 | mannion | John W. Mannion | NY | NY-22 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | D000624 | dingell | Debbie Dingell | MI | MI-06 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | B001285 | brownley | Julia Brownley | CA | CA-26 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | G000583 | gottheimer | Josh Gottheimer | NJ | NJ-05 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001225 | mullin | Kevin Mullin | CA | CA-15 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001245 | menefee | Christian D. Menefee | TX | TX-18 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | I000058 | ivey | Glenn Ivey | MD | MD-04 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | B001287 | bera | Ami Bera | CA | CA-06 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S001216 | schrier | Kim Schrier | WA | WA-08 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | T000488 | thanedar | Shri Thanedar | MI | MI-13 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001234 | morrison | Kelly Morrison | MN | MN-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | H001047 | himes | James A. Himes | CT | CT-04 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | P000621 | pou | Nellie Pou | NJ | NJ-09 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001143 | mccollum | Betty McCollum | MN | MN-04 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | R000620 | rivas | Luz M. Rivas | CA | CA-29 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | G000598 | garcia-ca | Robert Garcia | CA | CA-42 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | B001278 | bonamici | Suzanne Bonamici | OR | OR-01 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | D000197 | degette | Diana DeGette | CO | CO-01 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M000687 | mfume | Kweisi Mfume | MD | MD-07 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | V000138 | vindman | Eugene Simon Vindman | VA | VA-07 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | P000597 | pingree | Chellie Pingree | ME | ME-01 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | D000216 | delauro | Rosa L. DeLauro | CT | CT-03 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | C001121 | crow | Jason Crow | CO | CO-06 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S001225 | sorensen | Eric Sorensen | IL | IL-17 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | B001292 | beyer | Donald S. Beyer, Jr. | VA | VA-08 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001246 | mejia | Analilia Mejia | NJ | NJ-11 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | K000402 | kennedy-ny | Timothy M. Kennedy | NY | NY-26 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | S001156 | sanchez | Linda T. Sánchez | CA | CA-38 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | M001188 | meng | Grace Meng | NY | NY-06 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | G000553 | green | Al Green | TX | TX-09 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | T000193 | thompson | Bennie G. Thompson | MS | MS-02 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | P000197 | pelosi | Nancy Pelosi | CA | CA-11 | House | D | true |
| liccardo-johnson-recess-20260915 | 2026-09-15 | N000147 |  | Eleanor Holmes Norton |  |  |  |  | false |
| liccardo-johnson-recess-20260915 | 2026-09-15 | H001103 |  | Pablo José Hernández |  |  |  |  | false |
| beyer-leadership-20260915 | 2026-09-15 | B001292 | beyer | Donald S. Beyer, Jr. | VA | VA-08 | House | D | true |
| beyer-leadership-20260915 | 2026-09-15 | O000019 | obernolte | Jay Obernolte | CA | CA-23 | House | R | true |
| beyer-leadership-20260915 | 2026-09-15 | T000482 | trahan | Lori Trahan | MA | MA-03 | House | D | true |
| beyer-leadership-20260915 | 2026-09-15 | L000582 | lieu | Ted Lieu | CA | CA-36 | House | D | true |
| beyer-leadership-20260915 | 2026-09-15 | F000472 | franklin | Scott Franklin | FL | FL-18 | House | R | true |
| beyer-leadership-20260915 | 2026-09-15 | J000305 | jacobs | Sara Jacobs | CA | CA-51 | House | D | true |
| beyer-leadership-20260915 | 2026-09-15 | A000380 | amo | Gabe Amo | RI | RI-01 | House | D | true |
| beyer-leadership-20260915 | 2026-09-15 | F000477 | foushee | Valerie P. Foushee | NC | NC-04 | House | D | true |
| beyer-leadership-20260915 | 2026-09-15 | F000466 | fitzpatrick | Brian K. Fitzpatrick | PA | PA-01 | House | R | true |
| beyer-leadership-20260915 | 2026-09-15 | E000299 | escobar | Veronica Escobar | TX | TX-16 | House | D | true |
| warnock-warsh-20260812 | 2026-08-12 | W000790 | warnock | Raphael G. Warnock | GA | GA-S3 | Senate | D | true |
| warnock-warsh-20260812 | 2026-08-12 | W000817 | warren | Elizabeth Warren | MA | MA-S1 | Senate | D | true |
| warnock-warsh-20260812 | 2026-08-12 | K000394 | kim | Andy Kim | NJ | NJ-S1 | Senate | D | true |
| warnock-warsh-20260812 | 2026-08-12 | B001303 | bluntrochester | Lisa Blunt Rochester | DE | DE-S1 | Senate | D | true |
| warnock-warsh-20260812 | 2026-08-12 | V000128 | vanhollen | Chris Van Hollen | MD | MD-S3 | Senate | D | true |
| warnock-warsh-20260812 | 2026-08-12 | R000122 | reed | Jack Reed | RI | RI-S2 | Senate | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | C001131 | casar | Greg Casar | TX | TX-35 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | R000617 | ramirez | Delia C. Ramirez | IL | IL-03 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | T000481 | tlaib | Rashida Tlaib | MI | MI-12 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | C001130 | crockett | Jasmine Crockett | TX | TX-30 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | M001227 | mcclellan | Jennifer L. McClellan | VA | VA-04 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | A000381 | ansari | Yassamin Ansari | AZ | AZ-03 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | C001091 | castro | Joaquin Castro | TX | TX-20 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | G000606 | grijalva | Adelita S. Grijalva | AZ | AZ-07 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | G000586 | garcia | Jesús G. "Chuy" García | IL | IL-04 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | F000477 | foushee | Valerie P. Foushee | NC | NC-04 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | M000312 | mcgovern | James P. McGovern | MA | MA-02 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | G000587 | garcia-tx | Sylvia R. Garcia | TX | TX-29 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | K000389 | khanna | Ro Khanna | CA | CA-17 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | B001318 | balint | Becca Balint | VT | VT-00 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | M001232 | delaney | April McClain Delaney | MD | MD-06 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | L000602 | lee-pa | Summer L. Lee | PA | PA-12 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | V000081 | velazquez | Nydia M. Velázquez | NY | NY-07 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | L000562 | lynch | Stephen F. Lynch | MA | MA-08 | House | D | true |
| casar-johnson-hearings-20260810 | 2026-08-10 | N000147 |  | Eleanor Holmes Norton |  |  |  |  | false |
| casar-anthropic-20260810 | 2026-08-10 | C001131 | casar | Greg Casar | TX | TX-35 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | M001163 | matsui | Doris O. Matsui | CA | CA-07 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | M001227 | mcclellan | Jennifer L. McClellan | VA | VA-04 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | A000381 | ansari | Yassamin Ansari | AZ | AZ-03 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | C001091 | castro | Joaquin Castro | TX | TX-20 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | G000606 | grijalva | Adelita S. Grijalva | AZ | AZ-07 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | G000586 | garcia | Jesús G. "Chuy" García | IL | IL-04 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | F000477 | foushee | Valerie P. Foushee | NC | NC-04 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | M000312 | mcgovern | James P. McGovern | MA | MA-02 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | G000587 | garcia-tx | Sylvia R. Garcia | TX | TX-29 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | R000617 | ramirez | Delia C. Ramirez | IL | IL-03 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | F000454 | foster | Bill Foster | IL | IL-11 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | K000389 | khanna | Ro Khanna | CA | CA-17 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | B001318 | balint | Becca Balint | VT | VT-00 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | R000579 | ryan | Patrick Ryan | NY | NY-18 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | M001232 | delaney | April McClain Delaney | MD | MD-06 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | J000309 | jackson | Jonathan L. Jackson | IL | IL-01 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | L000602 | lee-pa | Summer L. Lee | PA | PA-12 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | V000081 | velazquez | Nydia M. Velázquez | NY | NY-07 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | C001130 | crockett | Jasmine Crockett | TX | TX-30 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | J000298 | jayapal | Pramila Jayapal | WA | WA-07 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | L000562 | lynch | Stephen F. Lynch | MA | MA-08 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | S001231 | simon | Lateefah Simon | CA | CA-12 | House | D | true |
| casar-anthropic-20260810 | 2026-08-10 | A000380 | amo | Gabe Amo | RI | RI-01 | House | D | true |
| gillibrand-schiff-model-access-20260803 | 2026-08-03 | G000555 | gillibrand | Kirsten E. Gillibrand | NY | NY-S1 | Senate | D | true |
| gillibrand-schiff-model-access-20260803 | 2026-08-03 | S001150 | schiff | Adam B. Schiff | CA | CA-S1 | Senate | D | true |
| gillibrand-schiff-model-access-20260803 | 2026-08-03 | W000805 | warner | Mark R. Warner | VA | VA-S2 | Senate | D | true |
| gillibrand-schiff-model-access-20260803 | 2026-08-03 | C001088 | coons | Christopher A. Coons | DE | DE-S2 | Senate | D | true |
| gillibrand-schiff-model-access-20260803 | 2026-08-03 | K000377 | kelly | Mark Kelly | AZ | AZ-S3 | Senate | D | true |
| gillibrand-kelly-chatbots-20260729 | 2026-07-29 | G000555 | gillibrand | Kirsten E. Gillibrand | NY | NY-S1 | Senate | D | true |
| gillibrand-kelly-chatbots-20260729 | 2026-07-29 | K000377 | kelly | Mark Kelly | AZ | AZ-S3 | Senate | D | true |
| liccardo-obernolte-commerce-20260618 | 2026-06-18 | L000607 | liccardo | Sam T. Liccardo | CA | CA-16 | House | D | true |
| liccardo-obernolte-commerce-20260618 | 2026-06-18 | O000019 | obernolte | Jay Obernolte | CA | CA-23 | House | R | true |
| liccardo-obernolte-commerce-20260618 | 2026-06-18 | F000472 | franklin | Scott Franklin | FL | FL-18 | House | R | true |
| liccardo-obernolte-commerce-20260618 | 2026-06-18 | L000582 | lieu | Ted Lieu | CA | CA-36 | House | D | true |
| lawler-gottheimer-election-20260513 | 2026-05-13 | L000599 | lawler | Michael Lawler | NY | NY-17 | House | R | true |
| lawler-gottheimer-election-20260513 | 2026-05-13 | G000583 | gottheimer | Josh Gottheimer | NJ | NJ-05 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | L000566 | latta | Robert E. Latta | OH | OH-05 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | M001163 | matsui | Doris O. Matsui | CA | CA-07 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | O000019 | obernolte | Jay Obernolte | CA | CA-23 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | L000582 | lieu | Ted Lieu | CA | CA-36 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | M001224 | moran | Nathaniel Moran | TX | TX-01 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | M001194 | moolenaar | John R. Moolenaar | MI | MI-02 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | K000389 | khanna | Ro Khanna | CA | CA-17 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | B001257 | bilirakis | Gus M. Bilirakis | FL | FL-12 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | F000454 | foster | Bill Foster | IL | IL-11 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | F000480 | fong | Vince Fong | CA | CA-20 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | G000583 | gottheimer | Josh Gottheimer | NJ | NJ-05 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | B001323 | begich | Nicholas J. Begich III | AK | AK-00 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | W000830 | whitesides | George Whitesides | CA | CA-27 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | M001215 | millermeeks | Mariannette Miller-Meeks | IA | IA-01 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | B001307 | baird | James R. Baird | IN | IN-04 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | R000619 | rulli | Michael A. Rulli | OH | OH-06 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | S001216 | schrier | Kim Schrier | WA | WA-08 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | H001090 | harder | Josh Harder | CA | CA-09 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | H001101 | harrigan | Pat Harrigan | NC | NC-10 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | C001103 | carter-ga | Earl L. "Buddy" Carter | GA | GA-01 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | W000814 | weber | Randy K. Weber, Sr. | TX | TX-14 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | T000482 | trahan | Lori Trahan | MA | MA-03 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | H001093 | houchin | Erin Houchin | IN | IN-09 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | V000131 | veasey | Marc A. Veasey | TX | TX-33 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | H001099 | haridopolos | Mike Haridopolos | FL | FL-08 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | B001306 | balderson | Troy Balderson | OH | OH-12 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | B001292 | beyer | Donald S. Beyer, Jr. | VA | VA-08 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | B001278 | bonamici | Suzanne Bonamici | OR | OR-01 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | F000478 | fry | Russell Fry | SC | SC-07 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | J000305 | jacobs | Sara Jacobs | CA | CA-51 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | F000482 | fedorchak | Julie Fedorchak | ND | ND-00 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | D000624 | dingell | Debbie Dingell | MI | MI-06 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | F000483 | friedman | Laura Friedman | CA | CA-30 | House | D | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | P000609 | palmer | Gary J. Palmer | AL | AL-06 | House | R | true |
| latta-matsui-oncd-20260513 | 2026-05-13 | K000391 | krishnamoorthi | Raja Krishnamoorthi | IL | IL-08 | House | D | true |
| grassley-banks-espionage-20260429 | 2026-04-29 | B001299 | banks | Jim Banks | IN | IN-S1 | Senate | R | true |
| grassley-banks-espionage-20260429 | 2026-04-29 | G000386 | grassley | Chuck Grassley | IA | IA-S3 | Senate | R | true |
| whitesides-houlahan-hegseth-20260422 | 2026-04-22 | W000830 | whitesides | George Whitesides | CA | CA-27 | House | D | true |
| whitesides-houlahan-hegseth-20260422 | 2026-04-22 | H001085 | houlahan | Chrissy Houlahan | PA | PA-06 | House | D | true |
| warner-dod-safeguards-20260325 | 2026-03-25 | W000805 | warner | Mark R. Warner | VA | VA-S2 | Senate | D | true |
| warner-dod-safeguards-20260325 | 2026-03-25 | C001088 | coons | Christopher A. Coons | DE | DE-S2 | Senate | D | true |
| warner-dod-safeguards-20260325 | 2026-03-25 | G000555 | gillibrand | Kirsten E. Gillibrand | NY | NY-S1 | Senate | D | true |
| warner-dod-safeguards-20260325 | 2026-03-25 | K000384 | kaine | Tim Kaine | VA | VA-S1 | Senate | D | true |
| warner-dod-safeguards-20260325 | 2026-03-25 | K000377 | kelly | Mark Kelly | AZ | AZ-S3 | Senate | D | true |
| warner-dod-safeguards-20260325 | 2026-03-25 | S001208 | slotkin | Elissa Slotkin | MI | MI-S1 | Senate | D | true |
| warren-kim-dpa-statement-20260225 | 2026-02-25 | W000817 | warren | Elizabeth Warren | MA | MA-S1 | Senate | D | true |
| warren-kim-dpa-statement-20260225 | 2026-02-25 | K000394 | kim | Andy Kim | NJ | NJ-S1 | Senate | D | true |
| hassan-hawley-scams-20251211 | 2025-12-11 | H001076 | hassan | Margaret Wood Hassan | NH | NH-S3 | Senate | D | true |
| hassan-hawley-scams-20251211 | 2025-12-11 | H001089 | hawley | Josh Hawley | MO | MO-S1 | Senate | R | true |
| hassan-ernst-cairncross-20251202 | 2025-12-02 | H001076 | hassan | Margaret Wood Hassan | NH | NH-S3 | Senate | D | true |
| hassan-ernst-cairncross-20251202 | 2025-12-02 | E000295 | ernst | Joni Ernst | IA | IA-S2 | Senate | R | true |
| matsui-ndaa-20251126 | 2025-11-26 | M001163 | matsui | Doris O. Matsui | CA | CA-07 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | L000582 | lieu | Ted Lieu | CA | CA-36 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | M001232 | delaney | April McClain Delaney | MD | MD-06 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | R000620 | rivas | Luz M. Rivas | CA | CA-29 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | B001292 | beyer | Donald S. Beyer, Jr. | VA | VA-08 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | C001067 | clarke | Yvette D. Clarke | NY | NY-09 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | J000305 | jacobs | Sara Jacobs | CA | CA-51 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | R000617 | ramirez | Delia C. Ramirez | IL | IL-03 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | M001227 | mcclellan | Jennifer L. McClellan | VA | VA-04 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | K000389 | khanna | Ro Khanna | CA | CA-17 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | M001225 | mullin | Kevin Mullin | CA | CA-15 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | B001313 | brown | Shontel M. Brown | OH | OH-11 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | S001216 | schrier | Kim Schrier | WA | WA-08 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | K000400 | kamlagerdove | Sydney Kamlager-Dove | CA | CA-37 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | B001296 | boyle | Brendan F. Boyle | PA | PA-02 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | P000197 | pelosi | Nancy Pelosi | CA | CA-11 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | C001080 | chu | Judy Chu | CA | CA-28 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | T000481 | tlaib | Rashida Tlaib | MI | MI-12 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | M001143 | mccollum | Betty McCollum | MN | MN-04 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | A000381 | ansari | Yassamin Ansari | AZ | AZ-03 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | P000617 | pressley | Ayanna Pressley | MA | MA-07 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | M000312 | mcgovern | James P. McGovern | MA | MA-02 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | J000298 | jayapal | Pramila Jayapal | WA | WA-07 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | T000482 | trahan | Lori Trahan | MA | MA-03 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | N000188 | norcross | Donald Norcross | NJ | NJ-01 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | F000483 | friedman | Laura Friedman | CA | CA-30 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | F000454 | foster | Bill Foster | IL | IL-11 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | V000081 | velazquez | Nydia M. Velázquez | NY | NY-07 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | D000197 | degette | Diana DeGette | CO | CO-01 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | L000601 | landsman | Greg Landsman | OH | OH-01 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | L000562 | lynch | Stephen F. Lynch | MA | MA-08 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | C001117 | casten | Sean Casten | IL | IL-06 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | F000477 | foushee | Valerie P. Foushee | NC | NC-04 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | T000469 | tonko | Paul Tonko | NY | NY-20 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | G000599 | goldman-ny | Daniel S. Goldman | NY | NY-10 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | T000468 | titus | Dina Titus | NV | NV-01 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | C001119 | craig | Angie Craig | MN | MN-02 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | O000176 | olszewski | Johnny Olszewski, Jr. | MD | MD-02 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | F000468 | fletcher | Lizzie Fletcher | TX | TX-07 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | C001131 | casar | Greg Casar | TX | TX-35 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | D000631 | dean | Madeleine Dean | PA | PA-04 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | R000305 | ross | Deborah K. Ross | NC | NC-02 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | B001278 | bonamici | Suzanne Bonamici | OR | OR-01 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | D000624 | dingell | Debbie Dingell | MI | MI-06 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | S001145 | schakowsky | Janice D. Schakowsky | IL | IL-09 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | B001318 | balint | Becca Balint | VT | VT-00 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | D000096 | davis-il | Danny K. Davis | IL | IL-07 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | G000587 | garcia-tx | Sylvia R. Garcia | TX | TX-29 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | E000301 | elfreth | Sarah Elfreth | MD | MD-03 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | M001241 | min | Dave Min | CA | CA-47 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | R000599 | ruiz | Raul Ruiz | CA | CA-25 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | C001123 | cisneros | Gilbert Ray Cisneros, Jr. | CA | CA-31 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | D000635 | dexter | Maxine Dexter | OR | OR-03 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | C001125 | carter | Troy A. Carter | LA | LA-02 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | P000607 | pocan | Mark Pocan | WI | WI-02 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | C001136 | conaway | Herbert C. Conaway, Jr. | NJ | NJ-03 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | S001200 | soto | Darren Soto | FL | FL-09 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | L000606 | latimer | George Latimer | NY | NY-16 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | H001094 | hoyle | Val T. Hoyle | OR | OR-04 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | A000380 | amo | Gabe Amo | RI | RI-01 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | M001234 | morrison | Kelly Morrison | MN | MN-03 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | G000586 | garcia | Jesús G. "Chuy" García | IL | IL-04 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | B001287 | bera | Ami Bera | CA | CA-06 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | M001226 | menendez | Robert Menendez | NJ | NJ-08 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | E000296 | evans | Dwight Evans | PA | PA-03 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | S001223 | sykes | Emilia Strong Sykes | OH | OH-13 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | S001218 | stansbury | Melanie A. Stansbury | NM | NM-01 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | O000172 | ocasiocortez | Alexandria Ocasio-Cortez | NY | NY-14 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | S000344 | sherman | Brad Sherman | CA | CA-32 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | D000530 | deluzio | Christopher R. Deluzio | PA | PA-17 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | S001156 | sanchez | Linda T. Sánchez | CA | CA-38 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | K000385 | kelly-il | Robin L. Kelly | IL | IL-02 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | M001223 | magaziner | Seth Magaziner | RI | RI-02 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | T000460 | thompson-ca | Mike Thompson | CA | CA-04 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | G000559 | garamendi | John Garamendi | CA | CA-08 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | W000788 | williams | Nikema Williams | GA | GA-05 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | T000488 | thanedar | Shri Thanedar | MI | MI-13 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | J000288 | johnson-ga | Henry C. "Hank" Johnson, Jr. | GA | GA-04 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | M001188 | meng | Grace Meng | NY | NY-06 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | S001221 | scholten | Hillary J. Scholten | MI | MI-03 | House | D | true |
| matsui-ndaa-20251126 | 2025-11-26 | N000147 |  | Eleanor Holmes Norton |  |  |  |  | false |
| cassidy-hawley-anthropic-20250930 | 2025-09-30 | C001075 | cassidy | Bill Cassidy | LA | LA-S2 | Senate | R | true |
| cassidy-hawley-anthropic-20250930 | 2025-09-30 | H001089 | hawley | Josh Hawley | MO | MO-S1 | Senate | R | true |
| warren-wyden-microsoft-openai-20250407 | 2025-04-07 | W000817 | warren | Elizabeth Warren | MA | MA-S1 | Senate | D | true |
| warren-wyden-microsoft-openai-20250407 | 2025-04-07 | W000779 | wyden | Ron Wyden | OR | OR-S3 | Senate | D | true |
| warren-wyden-google-anthropic-20250407 | 2025-04-07 | W000817 | warren | Elizabeth Warren | MA | MA-S1 | Senate | D | true |
| warren-wyden-google-anthropic-20250407 | 2025-04-07 | W000779 | wyden | Ron Wyden | OR | OR-S3 | Senate | D | true |
| hickenlooper-thune-ostp-20230912 | 2023-09-12 | H000273 | hickenlooper | John W. Hickenlooper | CO | CO-S2 | Senate | D | true |
| hickenlooper-thune-ostp-20230912 | 2023-09-12 | T000250 | thune | John Thune | SD | SD-S3 | Senate | R | true |
