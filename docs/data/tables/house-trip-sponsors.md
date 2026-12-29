# Who pays for House trips

Table `house-trip-sponsors` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One sponsor or program grouping for House trips since 2023: every technology sponsor counted, the largest of all kinds, and those near the line.

Note: counted says whether the sponsor’s trips are in house-technology-trips. The row All sponsors is the count after joining identified amendments in the Clerk’s files, not only of the sponsors listed.

- Rows: 41
- CSV: [house-trip-sponsors.csv](house-trip-sponsors.csv)
- Key: `sponsor`
- Shown on the site at: `#/analysis/technology-paid-trips`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| sponsor | string | Sponsor under one spelling, or a part of a university’s programs. |
| kind | string | Kind of sponsor. |
| counted | string | yes when its trips are in house-technology-trips. no for sponsors set beside them. Blank for the total. |
| why | string | Why the sponsor counts as a technology sponsor, or why not. |
| trips | number | Trips found since January 1, 2023, joining identified amendments. Possible repeats remain. |
| member_trips | number | Member trips from the Clerk’s folder unless corrected from a form. |
| staff_trips | number | Trips of staff. |
| offices | number | Members whose offices the Clerk lists for these trips. |
| first_trip | date | First day of the first trip. |
| last_trip | date | Latest indexed departure. The Dec. 22, 2026 entry is an error for Nov. 22, 2026. |

## Rows

All 41 rows.

| sponsor | kind | counted | why | trips | member_trips | staff_trips | offices | first_trip | last_trip |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Consumer Technology Association | Trade group | yes | Trade group of consumer electronics companies; it runs the CES trade show. | 169 | 1 | 168 | 82 | 2023-01-04 | 2026-01-07 |
| Stanford University, programs on AI and technology | University program | yes | Boot camps on AI and one fellowship on emerging technology. The program was read from the forms. | 66 | 0 | 66 | 56 | 2023-08-05 | 2026-08-10 |
| Information Technology and Innovation Foundation | Policy group | yes | Policy group on technology and innovation. | 52 | 3 | 49 | 41 | 2023-05-31 | 2026-09-08 |
| Software.org: the BSA Foundation | Foundation | yes | Software.org, the BSA Foundation. | 45 | 0 | 45 | 32 | 2023-10-11 | 2026-07-08 |
| MIT, seminars on AI | University program | yes | Two seminars on AI for staff. The program was read from the forms. | 39 | 0 | 39 | 38 | 2025-04-16 | 2026-03-31 |
| Innovative Future Collective | Policy group | yes | Nonprofit that says on the form its aim is to help Congress understand AI. | 35 | 0 | 35 | 32 | 2025-06-16 | 2026-07-07 |
| Women’s High Tech Coalition | Trade group | yes | Coalition of women in high technology that says on the form it holds tours on technology policy. | 32 | 0 | 32 | 27 | 2023-05-07 | 2026-10-21 |
| Technology Policy Institute | Policy group | yes | Policy group on technology and communications. | 24 | 0 | 24 | 12 | 2023-08-19 | 2026-08-16 |
| Aspen Institute and Center for Responsible Innovation | Policy group | yes | A conference on AI for members. The form lists the center as an added sponsor of Aspen’s trip. | 19 | 19 | 0 | 19 | 2025-05-23 | 2025-05-27 |
| Microsoft | Company | yes | Software company. | 18 | 0 | 18 | 16 | 2024-04-24 | 2026-10-07 |
| ITI Institute | Trade group | yes | Institute of ITI, the trade group of information technology companies. | 16 | 0 | 16 | 16 | 2026-05-25 | 2026-10-06 |
| Institute for Progress, with Stanford University | Policy group | yes | Policy group on innovation. The two programs were on biosecurity. | 12 | 0 | 12 | 12 | 2023-08-06 | 2023-08-07 |
| SeedAI | Policy group | yes | Nonprofit on AI; the trip was to a test of AI systems. | 5 | 0 | 5 | 4 | 2023-08-11 | 2023-08-11 |
| Entertainment Software Association | Trade group | yes | Trade group of video game companies. | 3 | 0 | 3 | 2 | 2026-04-27 | 2026-04-27 |
| Fathom | Policy group | yes | Policy group on AI. | 3 | 0 | 3 | 3 | 2025-01-07 | 2025-01-07 |
| Anno.ai and Dunlevy Aerospace | Company | yes | Anno.ai is an AI company; the forms name a second company, Dunlevy Aerospace. | 2 | 0 | 2 | 2 | 2025-08-20 | 2025-08-20 |
| Oracle | Company | yes | Software and cloud company. | 1 | 0 | 1 | 1 | 2026-10-13 | 2026-10-13 |
| Congressional Institute | Largest of all kinds | no | One of the largest sponsors of all kinds. | 1166 | 0 | 1166 | 233 | 2023-05-03 | 2026-08-12 |
| Center Forward | Largest of all kinds | no | One of the largest sponsors of all kinds. | 516 | 31 | 485 | 197 | 2023-03-31 | 2026-10-14 |
| Conservative Partnership Institute | Largest of all kinds | no | One of the largest sponsors of all kinds. | 335 | 61 | 274 | 81 | 2023-02-02 | 2026-10-21 |
| Indexed under American Israel Education Foundation | Largest of all kinds | no | Excludes the trip filed under Stanford. | 293 | 124 | 169 | 185 | 2023-02-18 | 2026-08-08 |
| Aspen Institute, other conferences | Largest of all kinds | no | One of the largest sponsors of all kinds. Its conference on AI stands apart. | 234 | 217 | 17 | 121 | 2023-02-19 | 2026-10-03 |
| Global Women’s Innovation Network | Women in business | no | Its trips cover many subjects, technology among them. | 211 | 0 | 211 | 90 | 2023-02-13 | 2026-12-13 |
| Clean Fuels Alliance Foundation and partners | Largest of all kinds | no | One of the largest sponsors of all kinds. | 159 | 0 | 159 | 104 | 2023-04-12 | 2026-09-17 |
| United Nations Foundation | Largest of all kinds | no | One of the largest sponsors of all kinds. | 153 | 46 | 107 | 87 | 2023-03-26 | 2026-12-12 |
| Third Way Foundation | Largest of all kinds | no | One of the largest sponsors of all kinds. | 151 | 4 | 147 | 88 | 2023-03-16 | 2026-10-10 |
| Stanford University, other programs | University program | no | General policy fellowships, wildfire, biotechnology, health devices and the budget. | 99 | 0 | 99 | 72 | 2023-04-02 | 2026-08-23 |
| NCTA, the Internet and Television Association | Networks and media | no | Trade group of cable companies. | 51 | 0 | 51 | 30 | 2023-06-26 | 2026-10-08 |
| Foundation for Rural Service | Networks and media | no | Foundation of rural phone companies. | 41 | 0 | 41 | 36 | 2023-08-15 | 2026-08-11 |
| MIT, seminars on energy | University program | no | Three seminars on energy and climate. | 37 | 0 | 37 | 33 | 2023-10-10 | 2026-04-08 |
| Healthcare Information and Management Systems Society | Health | no | Its field is health records and care. | 34 | 0 | 34 | 19 | 2023-04-17 | 2026-03-09 |
| American Innovation Project | Digital money | no | Its agenda is mostly on digital money. | 18 | 15 | 3 | 16 | 2025-08-20 | 2026-08-19 |
| National Association of Broadcasters | Networks and media | no | Trade group of radio and television stations. | 12 | 0 | 12 | 8 | 2023-04-16 | 2026-04-19 |
| Interactive Advertising Bureau | Networks and media | no | Trade group of online advertising. | 10 | 0 | 10 | 9 | 2024-02-21 | 2024-02-21 |
| CTIA | Networks and media | no | Trade group of wireless phone companies. | 7 | 0 | 7 | 7 | 2023-09-25 | 2024-10-07 |
| Future Forum Foundation | Other | no | A tour of Austin on many subjects, AI among them. | 7 | 0 | 7 | 7 | 2026-10-07 | 2026-10-07 |
| Bitcoin Policy Institute | Digital money | no | Its subject is digital money. | 2 | 0 | 2 | 1 | 2026-07-17 | 2026-07-17 |
| Zipline International | Other | no | Delivery by drone. | 2 | 0 | 2 | 2 | 2023-02-24 | 2023-02-24 |
| Kisaco Research | Other | no | A conference on trade secrets. | 1 | 0 | 1 | 1 | 2025-09-15 | 2025-09-15 |
| Listed under Stanford, form names another sponsor | Error in the list | no | The form shows a trip to Israel paid by the American Israel Education Foundation. | 1 | 1 | 0 | 1 | 2023-08-05 | 2023-08-05 |
| All sponsors | Total |  | All trips in the Clerk’s files that began on January 1, 2023 or later. | 6997 | 1247 | 5750 | 512 | 2023-01-04 | 2026-12-22 |
