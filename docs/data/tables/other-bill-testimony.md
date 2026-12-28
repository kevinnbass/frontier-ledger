# Witnesses who asked for a named bill on another subject

Table `other-bill-testimony` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One witness at a searched AI or chip hearing who asked Congress to pass a named bill that is not in the table ai-bills.

Note: These requests are not in the count of requests for AI bills.

- Rows: 11
- CSV: [other-bill-testimony.csv](other-bill-testimony.csv)
- Key: `request_id`
- Shown on the site at: `#/analysis/witnesses-who-asked-for-a-bill`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| request_id | ai-hearing-witnesses | witness_key | 11 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| request_id | id | Key of the hearing and the witness in ai-hearing-witnesses. |
| witness | string | Name of the witness. |
| organization | string | Organization the witness spoke for. |
| subject | string | What the bills are about, in a word or two. |
| date | date | Day of the hearing. |
| committee | string | Committee that held the hearing, in short form. |
| hearing | string | Title of the hearing. |
| bills | string | The named bill or bills. |
| form | string | aloud or in writing. |
| words | string | The words, exactly as the record prints them. |
| source_url | url | Address of the record that holds the words. |

## Rows

All 11 rows.

| request_id | witness | organization | subject | date | committee | hearing | bills | form | words | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2021-07-16-house-financial-services#1 | Jeremy Grant | Better Identity Coalition | digital identity | 2021-07-16 | House Financial Services | Task Force on Artificial Intelligence: I Am Who I Say I Am: Verifying Identity while Preserving Privacy in the Digital Age | Improving Digital Identity Act (H.R. 4258) | aloud | passing the Improving Digital Identity Act is where we should start | https://www.govinfo.gov/content/pkg/CHRG-117hhrg45386/html/CHRG-117hhrg45386.htm |
| 2021-12-09-senate-commerce#1 | Jessica J. González | Free Press Action | sale of personal data | 2021-12-09 | Senate Commerce | Disrupting Dangerous Algorithms: Addressing the Harms of Persuasive Technology | Fourth Amendment Is Not For Sale Act (S. 1265) | in writing | Passing The Fourth Amendment Is Not for Sale Act would be an excellent start on preventing platforms and data brokers from selling people's personal information to law enforcement and intelligence agencies without a warrant or any other court oversight. | https://www.govinfo.gov/content/pkg/CHRG-117shrg53136/html/CHRG-117shrg53136.htm |
| 2022-03-28-senate-commerce#4 | Glenn Stevens | MICHauto | chips | 2022-03-28 | Senate Commerce | Made in America: The Future of Automotive Innovation and Semiconductor Chips | CHIPS Act, FABS Act, Investing in Domestic Semiconductor Manufacturing Act and Securing Semiconductor Supply Chain Act | aloud | We urge the lawmakers and the community to further extend and commit the approval of the CHIPS Act, but also the FABS Act, the Investing in Domestic Semiconductor Manufacturing Act, and the Securing Semiconductor Supply Chain Act. | https://www.govinfo.gov/content/pkg/CHRG-117shrg54920/html/CHRG-117shrg54920.htm |
| 2022-05-13-house-financial-services#2 | Melanie Hall | Montana Division of Banking and Financial Institutions | bank supervision | 2022-05-13 | House Financial Services | Task Force on Artificial Intelligence: Keeping Up with the Codes – Using AI for Effective RegTech | H.R. 2270 | aloud | State regulators would urge passage of H.R. 2270, which would allow greater coordination and information sharing between the Federal and State regulators on third-party service provider exams. | https://www.govinfo.gov/content/pkg/CHRG-117hhrg47880/html/CHRG-117hhrg47880.htm |
| 2024-01-10-senate-judiciary#2 | Curtis LeGeyt | National Association of Broadcasters | news publishers | 2024-01-10 | Senate Judiciary | Oversight of A.I.: The Future of Journalism | Journalism Competition and Preservation Act | aloud | Frankly, the most meaningful thing that Congress could do tomorrow to address some of these stresses on local newsrooms is to pass that piece of legislation | https://www.govinfo.gov/content/pkg/CHRG-118shrg57061/html/CHRG-118shrg57061.htm |
| 2025-05-21-senate-judiciary#1 | Martina McBride | A singer | copies of voices and looks | 2025-05-21 | Senate Judiciary | The Good, the Bad, and the Ugly: AI-Generated Deepfakes in 2025 | NO FAKES Act (S. 1367) | aloud | that is what the NO FAKES Act will help to accomplish. I urge you to pass the bill now. | https://www.govinfo.gov/content/pkg/CHRG-119shrg61677/html/CHRG-119shrg61677.htm |
| 2026-02-04-senate-commerce#3 | Jeff Farrah | Autonomous Vehicle Industry Association | driverless cars | 2026-02-04 | Senate Commerce | Hit the Road, Mac: The Future of Self-Driving Cars | AV Accessibility Act | in writing | Congress should support access to AVs for people with disabilities by passing the AV Accessibility Act. | https://www.govinfo.gov/content/pkg/CHRG-119shrg64347/html/CHRG-119shrg64347.htm |
| 2026-03-17-house-homeland-security#2 | Matthew Malchano | Boston Dynamics | robots | 2026-03-17 | House Homeland Security | DeepSeek and Unitree Robotics: Examining the National Security Risks of PRC Artificial Intelligence, Robotics, and Autonomous Technologies and Building a Secure U.S. Technology Base | National Robotics Commission Act (H.R. 7334) | aloud | The recently-introduced National Robotics Commission Act, H.R. 7334, would kick-start the process of developing such a strategy. We urge Congress to pass this bill. | https://www.govinfo.gov/content/pkg/CHRG-119hhrg64201/html/CHRG-119hhrg64201.htm |
| 2026-07-14-house-small-business#1 | Jordan Crenshaw | U.S. Chamber of Commerce | privacy | 2026-07-14 | House Small Business | AI on Main Street: How AI is Shaping the Future of Small Business | SECURE Data Act (H.R. 8413) | aloud | Congress should pass the Secure Data Act. | https://www.govinfo.gov/content/pkg/CHRG-119hhrg64242/html/CHRG-119hhrg64242.htm |
| 2026-07-29-senate-aging#3 | Paul Benda | American Bankers Association | scams in advertising | 2026-07-29 | Senate Aging | The AI Deception Machine: Deepfakes, Chatbots, and the New Frontier of Senior Fraud | SCAM Act (S. 3774) | aloud | We urge Congress to enact the Scam Act | https://www.govinfo.gov/content/pkg/CHRG-119shrg64451/html/CHRG-119shrg64451.htm |
| 2026-07-30-senate-commerce#1 | Jonathan Spalter | USTelecom | broadband | 2026-07-30 | Senate Commerce | Intelligent Networks: Powering Artificial Intelligence and Transforming Communications | CLOSE THE GAP Act (S. 4561), Broadband and Telecommunications RAIL Act (S. 3268) and Accelerating Broadband Permits Act (S. 4448) | in writing | Pass the CLOSE THE GAP Act (S. 4561). | https://www.govinfo.gov/content/pkg/CHRG-119shrg65509/html/CHRG-119shrg65509.htm |
