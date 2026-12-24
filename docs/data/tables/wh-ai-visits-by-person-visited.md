# White House meetings by person visited

Table `wh-ai-visits-by-person-visited` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One person visited, as the logs name them, with the confirmed meetings.

Note: Every counted meeting has one person visited, so the meetings column adds up to all meetings. The person visited need not be the only official present, and is often an aide who made the booking.

- Rows: 83
- CSV: [wh-ai-visits-by-person-visited.csv](wh-ai-visits-by-person-visited.csv)
- Key: `visited`
- Shown on the site at: `#/analysis/white-house-ai-visits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| visited | string | Person visited, as logged, in one spelling. |
| visited_job | string | Job or jobs held then. Blank if no source on file shows one. |
| visited_job_source | url | Source for the latest of those jobs. |
| meetings | integer | Confirmed meetings the visitors came to. |
| organizations | integer | Organizations whose people came. |
| first_meeting | date | Date of the first of these meetings. |
| last_meeting | date | Date of the last of these meetings. |

## Rows

All 83 rows.

| visited | visited_job | visited_job_source | meetings | organizations | first_meeting | last_meeting |
| --- | --- | --- | --- | --- | --- | --- |
| Tarun Chhabra | Deputy Assistant to the President and Coordinator for Technology and National Security | https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2024/09/12/readout-of-white-house-roundtable-on-u-s-leadership-in-ai-infrastructure/ | 21 | 9 | 2021-10-19 | 2024-08-26 |
| Anne Neuberger | Deputy National Security Advisor for Cyber and Emerging Technology | https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2021/07/06/readout-of-deputy-national-security-advisor-for-cyber-and-emerging-technology-anne-neubergers-meeting-with-bipartisan-u-s-conference-of-mayors/ | 13 | 6 | 2021-05-24 | 2024-05-23 |
| Lael Brainard | Assistant to the President and Director of the National Economic Council | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 9 | 5 | 2023-04-19 | 2024-06-20 |
| Ben Buchanan | Special Advisor for Artificial Intelligence | https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2024/09/12/readout-of-white-house-roundtable-on-u-s-leadership-in-ai-infrastructure/ | 6 | 5 | 2023-05-19 | 2024-08-21 |
| Katharine Reilly | Advisor to the Chief of Staff | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 6 | 4 | 2023-05-31 | 2024-03-14 |
| Maher Bitar |  |  | 5 | 4 | 2023-03-09 | 2024-07-25 |
| Jake Sullivan | Assistant to the President for National Security Affairs | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 4 | 4 | 2023-03-02 | 2024-06-10 |
| Jordan Finkelstein | Chief of Staff for the Senior Advisor; Special Assistant to the President and Chief of Staff to the Senior Advisor to the President | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 4 | 2 | 2022-06-02 | 2024-02-07 |
| Joshua Schenk | Policy Advisor to the Deputy Chief of Staff | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 4 | 12 | 2023-07-21 | 2024-05-01 |
| Kimberly Lang |  |  | 4 | 3 | 2021-07-12 | 2022-12-07 |
| Nicole Fasano |  |  | 4 | 3 | 2023-01-24 | 2024-06-20 |
| Saif Khan |  |  | 4 | 1 | 2021-07-13 | 2023-03-09 |
| Arati Prabhakar | Assistant to the President and Director of OSTP | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/10/OSTP-Staff-List_October-2023.pdf | 3 | 7 | 2023-05-04 | 2024-07-23 |
| John Podesta | Senior Advisor to the President for Clean Energy Innovation and Implementation | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 3 | 2 | 2023-02-27 | 2023-05-09 |
| Tantum Collins |  |  | 3 | 3 | 2023-12-06 | 2024-02-09 |
| The President | President |  | 3 | 6 | 2021-08-25 | 2023-06-23 |
| Alia Schechter | Advisor to the Counselor to the President | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/2024-July-1-Report-to-Congress.pdf | 2 | 2 | 2024-02-26 | 2024-04-30 |
| Amos Hochstein |  |  | 2 | 2 | 2024-05-14 | 2024-08-06 |
| Charles Tahan |  |  | 2 | 1 | 2021-05-26 | 2023-10-19 |
| Elizabeth Kelly | Special Assistant to the President for Economic Policy | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/07/July-1-2022-Report-Final.pdf | 2 | 2 | 2022-12-01 | 2023-12-20 |
| Hana Hall | Special Assistant to the Director of the Office of Public Engagement | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 2 | 1 | 2023-10-03 | 2024-01-18 |
| Jon Finer |  |  | 2 | 2 | 2023-05-17 | 2023-09-14 |
| Mariana Adame | Advisor to the Counselor to the President | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 2 | 1 | 2022-09-22 | 2023-09-08 |
| Michael Plancarte |  |  | 2 | 3 | 2024-02-06 | 2024-02-21 |
| Nina Srivastava | Advisor to the Chief of Staff | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/07/July-1-2022-Report-Final.pdf | 2 | 2 | 2022-12-14 | 2023-04-26 |
| Peter Harrell | Special Assistant to the President and Senior Director for International Economics and Competitiveness | https://bidenwhitehouse.archives.gov/wp-content/uploads/2021/07/July-1-2021-Report-Final.pdf | 2 | 2 | 2022-03-30 | 2022-04-06 |
| Rebecca Lissner |  |  | 2 | 2 | 2024-03-20 | 2024-07-31 |
| Susan Rice | Assistant to the President and Domestic Policy Advisor | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/07/July-1-2022-Report-Final.pdf | 2 | 2 | 2023-03-30 | 2023-04-24 |
| Alexander Newcome |  |  | 1 | 1 | 2023-04-21 | 2023-04-21 |
| Analia Mireles-Beuze |  |  | 1 | 1 | 2022-07-21 | 2022-07-21 |
| Andrew Johnson |  |  | 1 | 1 | 2024-03-13 | 2024-03-13 |
| Asad Ramzanali | Chief of Staff | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/10/OSTP-Staff-List_October-2023.pdf | 1 | 1 | 2024-05-02 | 2024-05-02 |
| Ben Ward |  |  | 1 | 1 | 2023-10-11 | 2023-10-11 |
| Brian Scott |  |  | 1 | 1 | 2021-11-02 | 2021-11-02 |
| Caitlin Durkovich |  |  | 1 | 1 | 2024-02-26 | 2024-02-26 |
| Cara Mumford |  |  | 1 | 1 | 2024-07-17 | 2024-07-17 |
| Cedric Richmond | Assistant to the President and Senior Advisor to the President and Director of the Office of Public Engagement | https://bidenwhitehouse.archives.gov/wp-content/uploads/2021/07/July-1-2021-Report-Final.pdf | 1 | 1 | 2021-12-08 | 2021-12-08 |
| Charlotte Butash | Policy Advisor | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/07/July-1-2022-Report-Final.pdf | 1 | 1 | 2022-05-10 | 2022-05-10 |
| Corey Stambaugh |  |  | 1 | 2 | 2021-10-05 | 2021-10-05 |
| Dakota Nunweiler |  |  | 1 | 1 | 2024-04-11 | 2024-04-11 |
| Daleep Singh |  |  | 1 | 1 | 2022-04-14 | 2022-04-14 |
| Elena Crespo |  |  | 1 | 1 | 2024-03-01 | 2024-03-01 |
| Elise Cagnard | Special Assistant to the Senior Advisor to the President for International Climate Policy | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/2024-July-1-Report-to-Congress.pdf | 1 | 1 | 2024-05-16 | 2024-05-16 |
| Evelyn Larsen |  |  | 1 | 1 | 2024-05-22 | 2024-05-22 |
| Frank Smith |  |  | 1 | 1 | 2024-07-30 | 2024-07-30 |
| Gabriela Giro | Confidential Assistant | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/10/OSTP-Staff-List_October-2023.pdf | 1 | 1 | 2023-11-08 | 2023-11-08 |
| Geoffrey Gertz |  |  | 1 | 3 | 2023-09-19 | 2023-09-19 |
| Gina McCarthy |  |  | 1 | 1 | 2021-10-28 | 2021-10-28 |
| Greggory Haggray | Public Engagement Coordinator | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/2024-July-1-Report-to-Congress.pdf | 1 | 1 | 2024-06-17 | 2024-06-17 |
| Hannah Suh |  |  | 1 | 1 | 2024-03-15 | 2024-03-15 |
| Jacob Braun |  |  | 1 | 1 | 2024-01-22 | 2024-01-22 |
| Jana Plat | Senior Advisor for Public Engagement | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 1 | 1 | 2023-03-14 | 2023-03-14 |
| Jennifer Kaplan | Senior Advisor to the Director of Public Engagement | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 1 | 1 | 2023-10-12 | 2023-10-12 |
| Jing Qu | Chief of Staff for the Senior Advisor and the Office of Speechwriting | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/07/July-1-2022-Report-Final.pdf | 1 | 1 | 2022-07-28 | 2022-07-28 |
| Joel Parriott | Assistant Director for Federal Research and Development (R&D) | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/10/OSTP-Staff-List_October-2023.pdf | 1 | 1 | 2023-07-11 | 2023-07-11 |
| Joshua Baron |  |  | 1 | 1 | 2024-02-01 | 2024-02-01 |
| Joshua Geltzer | Deputy Counsel to the President and Legal Advisor to the National Security Council | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/2024-July-1-Report-to-Congress.pdf | 1 | 1 | 2023-05-18 | 2023-05-18 |
| Juschelle McLaurin |  |  | 1 | 1 | 2023-04-20 | 2023-04-20 |
| Kamran Kara-Pabani | Advisor to the Chief of Staff | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/2024-July-1-Report-to-Congress.pdf | 1 | 1 | 2024-02-21 | 2024-02-21 |
| Kevin Ballen | Advisor to the Director of the National Economic Council | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/2024-July-1-Report-to-Congress.pdf | 1 | 1 | 2024-03-07 | 2024-03-07 |
| Kurt Campbell |  |  | 1 | 1 | 2021-05-27 | 2021-05-27 |
| Leah Milhander |  |  | 1 | 1 | 2024-04-11 | 2024-04-11 |
| Lynne Parker |  |  | 1 | 1 | 2022-04-07 | 2022-04-07 |
| Madeline Strasser | Special Assistant to the Chief of Staff | https://bidenwhitehouse.archives.gov/wp-content/uploads/2021/07/July-1-2021-Report-Final.pdf | 1 | 1 | 2021-09-20 | 2021-09-20 |
| Maya James | Special Assistant for Cabinet Affairs | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 1 | 1 | 2023-03-16 | 2023-03-16 |
| Michael Negron | Special Assistant to the President for Economic Policy | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 1 | 1 | 2023-07-25 | 2023-07-25 |
| Michael Tam |  |  | 1 | 1 | 2022-01-18 | 2022-01-18 |
| Mira Rapp-Hooper |  |  | 1 | 1 | 2024-08-19 | 2024-08-19 |
| Monica Gorman | Special Assistant to the President for Manufacturing and Industrial Policy | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 1 | 1 | 2023-05-24 | 2023-05-24 |
| Nik Marda | Chief of Staff of the Technology Division | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/10/OSTP-Staff-List_October-2023.pdf | 1 | 1 | 2023-05-18 | 2023-05-18 |
| Patrick Sullivan |  |  | 1 | 1 | 2024-01-09 | 2024-01-09 |
| Rahul Gupta |  |  | 1 | 1 | 2023-06-20 | 2023-06-20 |
| Rexford Booth |  |  | 1 | 1 | 2022-04-12 | 2022-04-12 |
| Rose Joyce |  |  | 1 | 1 | 2024-02-02 | 2024-02-02 |
| Ryan Harper | Special Assistant to the President and White House Coordinator for Chips Implementation and Investment | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/2024-July-1-Report-to-Congress.pdf | 1 | 1 | 2023-10-25 | 2023-10-25 |
| Samantha Payne |  |  | 1 | 1 | 2024-02-26 | 2024-02-26 |
| Shawn Bennett |  |  | 1 | 1 | 2023-09-18 | 2023-09-18 |
| Sofia Carratala | Policy Advisor | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/July-1-2023-Report-Final-Version.pdf | 1 | 1 | 2023-09-14 | 2023-09-14 |
| Stephonn Alcorn | Associate Director for Racial Justice and Equity | https://bidenwhitehouse.archives.gov/wp-content/uploads/2021/07/July-1-2021-Report-Final.pdf | 1 | 1 | 2021-09-08 | 2021-09-08 |
| Steve Ricchetti |  |  | 1 | 1 | 2021-08-25 | 2021-08-25 |
| Tess DeBlanc-Knowles |  |  | 1 | 1 | 2022-04-14 | 2022-04-14 |
| Tim Maurer |  |  | 1 | 1 | 2023-03-28 | 2023-03-28 |
| Tom Wright |  |  | 1 | 1 | 2024-07-15 | 2024-07-15 |
