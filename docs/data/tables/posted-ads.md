# Outside ads

Table `posted-ads` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One counted outside ad line by committee and side, or (for Alaska) one spending line that names the campaign.

- Rows: 4645
- CSV: [posted-ads.csv](posted-ads.csv)
- Key: none (no set of columns is different in every row)
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| set | id | Key of the set of cards posted on X that this row belongs to (one person per set); several keys are joined by a comma and a space. |
| committee_id | id | ID of the filer that reported the ad line: an FEC committee id, an FEC id of a non-committee filer (C9..., form F5), or a California filer id (form F496, Becerra set); blank on spending lines that name the campaign. |
| committee | string | Name of the filer that reported the line (a committee, another FEC filer, a California filer, or the outside group on a spending line that names the campaign). |
| side | string | For, against, not stated, or names the campaign. |
| candidate | string | The candidate named. |
| amount_usd | usd | Amount of the ad line as filed. |
| date | date | Date of the line. |
| form | string | Form type of the report the line is on, as filed: FEC forms such as F3XN, F24N or F5, or California form F496 for the Becerra set; blank on spending lines that name the campaign. |
| filing | id | Number of the filing the line is on: an FEC file number, or a California filing number for the Becerra set (form F496). |
| line | string | Line number in the report. |
| name_as_filed | string | The candidate's name as filed. |
| candidate_id | id | The candidate or committee id written on the line for the person the ad names, as filed (usually an FEC candidate id, sometimes a committee id); blank where none is written. |
| payee | string | Payee of a spending line that names the campaign. |
| purpose | string | Purpose of that spending line. |
| origin | string | The research file, and line where given, from which the site read this row (a path in the research record, not an address on this site). |

## Rows

First 20 of 4645 rows. The whole table is the CSV.

| set | committee_id | committee | side | candidate | amount_usd | date | form | filing | line | name_as_filed | candidate_id | payee | purpose | origin |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ossoff | C00004036 | SEIU COPE (SERVICE EMPLOYEES INTERNATIONAL UNION COMMITTEE ON POLITICAL EDUCATION) | for | Ossoff | 8094.00 | 2026-10-01 | F3XA | 2059509 | 1852 | OSSOFF, JONATHAN | S8GA00180 |  |  |  |
| ossoff | C00004036 | SEIU COPE (SERVICE EMPLOYEES INTERNATIONAL UNION COMMITTEE ON POLITICAL EDUCATION) | for | Ossoff | 2730.00 | 2026-10-07 | F3XA | 2059509 | 1853 | OSSOFF, JONATHAN | S8GA00180 |  |  |  |
| ossoff | C00004036 | SEIU COPE (SERVICE EMPLOYEES INTERNATIONAL UNION COMMITTEE ON POLITICAL EDUCATION) | for | Ossoff | 1452.50 | 2026-10-20 | F3XN | 2059516 | 256 | OSSOFF, JONATHAN | S8GA00180 |  |  |  |
| ossoff | C00004036 | SEIU COPE (SERVICE EMPLOYEES INTERNATIONAL UNION COMMITTEE ON POLITICAL EDUCATION) | for | Ossoff | 12712.50 | 2026-10-21 | F3XN | 2059516 | 257 | OSSOFF, JONATHAN | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 193.22 | 2026-10-15 | F3XN | 2056083 | 10623 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 150.97 | 2026-10-16 | F3XN | 2056083 | 10631 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 150.97 | 2026-10-17 | F3XN | 2056083 | 10639 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 150.97 | 2026-10-18 | F3XN | 2056083 | 10647 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 326.78 | 2026-10-19 | F3XN | 2056083 | 10655 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 191.15 | 2026-10-20 | F3XN | 2056083 | 10663 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 184.64 | 2026-10-21 | F3XN | 2056083 | 10671 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 186.39 | 2026-10-22 | F3XN | 2056083 | 10679 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 402.09 | 2026-10-23 | F3XN | 2056083 | 10687 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 600.00 | 2026-10-24 | F3XN | 2056083 | 10708 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 600.00 | 2026-10-25 | F3XN | 2056083 | 10742 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 589.61 | 2026-10-26 | F3XN | 2056083 | 10776 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00032979 | D.R.I.V.E. - DEM, REP, IND VOTER ED (THE PAC OF THE INT'L BRHD OF TEAMSTERS) | for | Ossoff | 428.85 | 2026-10-27 | F3XN | 2056083 | 10809 | OSSOFF, T. Jonathan | S8GA00180 |  |  |  |
| ossoff | C00418897 | VOTEVETS | for | Ossoff | 2617.17 | 2026-11-01 | F3XN | 2053089 | 6973 | OSSOFF, T. | S8GA00180 |  |  |  |
| ossoff | C00418897 | VOTEVETS | for | Ossoff | 7244.84 | 2026-10-26 | F3XN | 2053089 | 7003 | OSSOFF, T. | S8GA00180 |  |  |  |
| ossoff | C00418897 | VOTEVETS | for | Ossoff | 2922.58 | 2026-10-29 | F3XN | 2053089 | 7015 | OSSOFF, T. | S8GA00180 |  |  |  |
