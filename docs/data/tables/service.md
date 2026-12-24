# Congressional service

Table `service` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One term of congressional service by one person.

Note: Blank end dates mean no end recorded by 2026-12-16.

- Rows: 3485
- CSV: [service.csv](service.csv)
- Key: `bioguide`, `start`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | network-index | id | 3485 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | Bioguide ID of the person. |
| name | string | The person's name. |
| seat | string | The seat held in this term. |
| chamber | string | House or Senate. |
| start | date | Start date of the term. |
| end | date | End date of the term; blank means no end recorded by 2026-12-16. |
| how | string | How the seat was won, where special: appointment or special-election. |
| as_of | date | Date the service record is current to. |
| source | url | Address of the source. |

## Rows

First 20 of 3485 rows. The whole table is the CSV.

| bioguide | name | seat | chamber | start | end | how | as_of | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A000040 | John Adams | NY-08 | House | 1883-12-03 | 1885-03-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000040 | John Adams | NY-07 | House | 1885-12-07 | 1887-03-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000055 | Robert B. Aderholt | AL-04 | House | 1997-01-07 | 1999-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000055 | Robert B. Aderholt | AL-04 | House | 1999-01-06 | 2003-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000055 | Robert B. Aderholt | AL-04 | House | 2003-01-07 | 2005-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000055 | Robert B. Aderholt | AL-04 | House | 2005-01-04 | 2007-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000055 | Robert B. Aderholt | AL-04 | House | 2007-01-04 | 2009-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000055 | Robert B. Aderholt | AL-04 | House | 2009-01-06 | 2011-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000055 | Robert B. Aderholt | AL-04 | House | 2011-01-05 | 2015-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000055 | Robert B. Aderholt | AL-04 | House | 2015-01-06 |  |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000121 | George Allen | VA-07 | House | 1991-11-12 | 1993-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000121 | George Allen | VA | Senate | 2001-01-03 | 2007-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000148 | Jake Auchincloss | MA-04 | House | 2021-01-03 |  |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000360 | Lamar Alexander | TN | Senate | 2003-01-07 | 2009-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000360 | Lamar Alexander | TN | Senate | 2009-01-06 | 2015-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000360 | Lamar Alexander | TN | Senate | 2015-01-06 | 2021-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000362 | Jason Altmire | PA-04 | House | 2007-01-04 | 2009-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000362 | Jason Altmire | PA-04 | House | 2009-01-06 | 2011-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000362 | Jason Altmire | PA-04 | House | 2011-01-05 | 2013-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
| A000363 | Michael Arcuri | NY-24 | House | 2007-01-04 | 2009-01-03 |  | 2026-12-16 | https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f |
