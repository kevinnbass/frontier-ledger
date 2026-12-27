# Task forces and councils on AI

Table `state-ai-bodies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One task force, council, commission or other group on AI that a state made by law or by a governor’s order since 2019.

Note: A floor: an order that no list names is missing. Groups made by a resolution, by a legislature without a law or by an agency are left out.

- Rows: 45
- CSV: [state-ai-bodies.csv](state-ai-bodies.csv)
- Key: `body_id`
- Shown on the site at: `#/analysis/state-ai-task-forces`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| body_id | id | Short key of the body: letters of the state and the year it was made. |
| state | string | State that made the group. |
| body | string | Name of the body, or what it is for where the text gives no name. |
| made_by | string | Law, or Governor’s order. |
| instrument | string | Number of the law or order. |
| made_on | date | Day the law was signed or became law, or the day of the order. For Massachusetts (2024) the text is the order that replaced the first a day later. |
| tech_seat | string | Must: the text requires at least one member from the technology or AI industry, that is a company, its trade group or a person who works there. Allowed only: the text lets one be named. No: it does neither. Not read: the text could not be opened. |
| worker_seat | string | The same for a union, someone tied to one, or a person who speaks for workers. Teachers count only where a union names them. |
| consumer_seat | string | The same for a group or person that speaks for consumers. |
| ai_business_seat | string | The same for a business, its trade group or a business person that knows or uses AI. Such a member need not come from a tech company. |
| none_of_three | string | Yes: the text was read and requires no member from the tech industry, for workers or for consumers. |
| members_named | string | Whether an official paper that prints the names of the members was found. The table does not repeat the names. |
| members_url | url | Address of that paper. |
| text_url | url | Address of the law or order, read on Dec. 24, 2026; those of Oklahoma, Kentucky (2022) and Massachusetts (2020) a day later. Oklahoma’s is a law school’s copy of the state’s code, since the state’s own file does not open. Texas’s laws of 2023 and HB 149 of 2025 were read in the text of a Senate committee, not the final one. |

## Rows

All 45 rows.

| body_id | state | body | made_by | instrument | made_on | tech_seat | worker_seat | consumer_seat | ai_business_seat | none_of_three | members_named | members_url | text_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| al21 | Alabama | Alabama Council on Advanced Technology and Artificial Intelligence | Law | Act 2021-344 (SB 78) | 2021-04-29 | No | No | No | No | Yes | Not found |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2021RS/PrintFiles/SB78-Enr.pdf |
| al24 | Alabama | Governor’s Task Force on Generative Artificial Intelligence | Governor’s order | Executive Order 738 | 2024-02-08 | No | No | No | No | Yes | Printed | https://governor.alabama.gov/assets/2025/03/GenAI-TaskForce-Report_Final_20250321.pdf | https://governor.alabama.gov/assets/2024/02/EO-738-Artificial-Intelligence.pdf |
| ca24 | California | Working group on AI in public schools | Law | SB 1288, Chapter 893 of 2024 | 2024-09-28 | No | No | No | Must | Yes | Printed | https://www.cde.ca.gov/ci/pl/aiincalifornia.asp | https://downloads.leginfo.legislature.ca.gov/pubinfo_2023.zip (member BILL_VERSION_TBL_20456.lob, bill version 20230SB128892CHP) |
| ca25 | California | CalCompute consortium | Law | SB 53, Chapter 138 of 2025 | 2025-09-29 | No | Must | No | No | No | Not found |  | https://downloads.leginfo.legislature.ca.gov/pubinfo_2025.zip (member BILL_VERSION_TBL_8965.lob, bill version 20250SB5390CHP) |
| ca26a | California | Working groups on independent verification of AI | Law | SB 813 of 2026 | 2026-09-09 | Must | No | No | No | No | Not found |  | https://downloads.leginfo.legislature.ca.gov/pubinfo_2025.zip (member BILL_VERSION_TBL_18606.lob, bill version 20250SB81389CHP) |
| ca26b | California | Working group on generative AI at public colleges | Law | AB 2392, Chapter 855 of 2026 | 2026-09-30 | No | Must | No | No | No | Not found |  | https://downloads.leginfo.legislature.ca.gov/pubinfo_2025.zip (member BILL_VERSION_TBL_19252.lob, bill version 20250AB239293CHP) |
| co22 | Colorado | Task Force for the Consideration of Facial Recognition Services | Law | SB 22-113 | 2022-06-08 | No | No | Must | Must | No | Printed | https://leg.colorado.gov/sites/default/files/images/2023_annual_report.pdf | https://leg.colorado.gov/sites/default/files/2022a_113_signed.pdf |
| co24 | Colorado | Artificial Intelligence Impact Task Force | Law | HB 24-1468 | 2024-06-06 | Must | Must | Must | Must | No | Printed | https://leg.colorado.gov/sites/default/files/images/report_and_recommendations_5.pdf | https://leg.colorado.gov/sites/default/files/2024a_1468_signed.pdf |
| ct23 | Connecticut | Artificial Intelligence Working Group (2023) | Law | Public Act 23-16 (SB 1103) | 2023-06-07 | Must | No | No | Must | No | Printed | https://www.cga.ct.gov/gl/tfs/20230720_Task%20Force%20to%20study%20A.I.,%20and%20develop%20an%20A.I.%20bill%20of%20rights/membership.pdf | https://www.cga.ct.gov/2023/ACT/PA/PDF/2023PA-00016-R00SB-01103-PA.PDF |
| ct26 | Connecticut | Artificial intelligence working group (2026) | Law | Public Act 26-15 (SB 5) | 2026-05-27 | Must | Must | No | Must | No | Not found |  | https://www.cga.ct.gov/2026/ACT/PA/PDF/2026PA-00015-R00SB-00005-PA.PDF |
| de24 | Delaware | Delaware Artificial Intelligence Commission | Law | HB 333, 84 Del. Laws, c. 307 | 2024-07-17 | No | No | No | Must | Yes | Printed in part | https://ai.delaware.gov/wp-content/blogs.dir/229/files/sites/229/2025/12/Delaware-AI-Commission-Final-Report-12.31.24.pdf | https://legis.delaware.gov/json/BillDetail/GenerateHtmlDocumentSessionLaw?sessionLawId=140866&docTypeId=13&sessionLawName=chp307 |
| fl24 | Florida | Government Technology Modernization Council | Law | SB 1680, Chapter 2024-118 | 2024-04-26 | No | No | No | No | Yes | Not found |  | https://flsenate.gov/Session/Bill/2024/1680/BillText/er/HTML |
| il23 | Illinois | Generative AI and Natural Language Processing Task Force | Law | HB 3563, Public Act 103-0451 | 2023-08-04 | No | Must | No | No | No | Printed | https://doit.illinois.gov/content/dam/soi/en/web/doit/meetings/ai-taskforce/reports/2024-gen-ai-task-force-report.pdf | https://www.ilga.gov/documents/legislation/103/HB/10300HB3563enr.htm |
| il26 | Illinois | Illinois Artificial Intelligence Cabinet | Governor’s order | Executive Order 2026-07 | 2026-09-22 | No | No | No | No | Yes | Not found |  | https://www.illinois.gov/government/executive-orders/executive-order.executive-order-2026-07.2026.html |
| in24 | Indiana | Artificial Intelligence Task Force | Law | SEA 150 of 2024 | 2024-03-13 | Must | No | No | No | No | Printed | https://www.kriegdevault.com/uploads/ai-task-force-final-report-2024.pdf | https://iga.in.gov/pdf-documents/123/2024/senate/bills/SB0150/SB0150.06.ENRH.pdf |
| ky22 | Kentucky | Working group on facial recognition technology | Law | SB 176, Acts Chapter 147 of 2022 | 2022-04-08 | No | No | No | No | Yes | Printed | https://justice.ky.gov/Boards-Commissions/facialrec/Pages/members.aspx | https://apps.legislature.ky.gov/law/acts/22RS/documents/0147.pdf |
| ky25 | Kentucky | Artificial Intelligence Governance Committee | Law | SB 4, Acts Chapter 66 of 2025 | 2025-03-24 | No | No | No | No | Yes | Not found |  | https://apps.legislature.ky.gov/law/acts/25RS/documents/0066.pdf |
| me24 | Maine | Maine Artificial Intelligence Task Force | Governor’s order | Order of Dec. 20, 2024 | 2024-12-20 | No | Must | Must | No | No | Site refused or did not answer |  | https://www.maine.gov/governor/mills/index.php/official_documents/executive-orders/2024-12-order-establishing-maine-artificial-intelligence-task |
| md24 | Maryland | Governor’s Artificial Intelligence Subcabinet | Governor’s order | Executive Order 01.01.2024.02, then SB 818, Chapter 496 of 2024 | 2024-01-08 | No | No | No | No | Yes | Offices only, named in the text |  | https://governor.maryland.gov/media/741 |
| md25 | Maryland | Workgroup on Artificial Intelligence Implementation | Law | HB 956, Chapter 105 of 2025 | 2025-04-22 | Must | Must | Must | Must | No | Printed | https://msa.maryland.gov/msa/mdmanual/26excom/html/02ai.html | http://mgaleg.maryland.gov/2025RS/Chapters_noln/CH_105_hb0956e.pdf |
| md26 | Maryland | Maryland AI Education Collaborative | Law | SB 720, Chapter 634 of 2026 | 2026-05-26 | No | Must | No | No | No | Printed in part | https://www.msa.maryland.gov/msa/mdmanual/26excom/html/02aied.html | http://mgaleg.maryland.gov/2026RS/Chapters_noln/CH_634_sb0720e.pdf |
| ma20 | Massachusetts | Special commission on government use of facial recognition technology | Law | Chapter 253 of the Acts of 2020, Section 105 | 2020-12-31 | No | No | No | No | Yes | Printed | https://malegislature.gov/Bills/193/HD4265.pdf | https://malegislature.gov/Laws/SessionLaws/Acts/2020/Chapter253 |
| ma24 | Massachusetts | Artificial Intelligence Strategic Task Force | Governor’s order | Executive Order 628, replaced a day later by Executive Order 629 | 2024-02-14 | No | Must | No | No | No | Printed | https://www.mass.gov/news/governor-healey-signs-executive-order-establishing-artificial-intelligence-ai-strategic-task-force | https://www.mass.gov/executive-orders/no-629-establishing-an-artificial-intelligence-strategic-task-force |
| ms25 | Mississippi | Artificial Intelligence Regulation (AIR) Task Force | Law | SB 2426 of 2025 | 2025-03-18 | No | No | No | Allowed only | Yes | Printed | https://www.peer.ms.gov/sites/default/files/2026-01/AIRTF_FInal_011326.pdf | http://billstatus.ls.state.ms.us/documents/2025/html/SB/2400-2499/SB2426SG.htm |
| nj23 | New Jersey | Artificial Intelligence Task Force | Governor’s order | Executive Order 346 | 2023-10-10 | No | No | No | No | Yes | Printed in part | https://www.nj.gov/governor_murphy/news/news/562024/approved/20241112b.shtml | https://nj.gov/infobank/eo/056murphy/pdf/EO-346.pdf |
| ny19 | New York | New York State Artificial Intelligence, Robotics and Automation Commission | Law | S 3971-B, Chapter 110 of 2019 | 2019-07-24 | No | No | No | No | Yes | Not found |  | http://legislation.nysenate.gov/pdf/bills/2019/S3971B |
| nc25 | North Carolina | North Carolina AI Leadership Council | Governor’s order | Executive Order 24 | 2025-09-02 | No | No | Must | Must | No | Printed | https://it.nc.gov/news/press-releases/2025/11/06/north-carolina-launches-ai-leadership-council-drive-innovation-and-advance-trustworthy-artificial | https://governor.nc.gov/executive-order-no-24-advancing-trustworthy-artificial-intelligence-benefits-all-north-carolinians |
| ok23 | Oklahoma | Governor’s Task Force on Emerging Technologies | Governor’s order | Executive Order 2023-24 | 2023-09-25 | No | No | No | No | Yes | Printed | https://oklahoma.gov/content/dam/ok/en/governor/documents/Task%20Force%20Emerging%20Technologies%20AI%20Strategy%20for%20State%20Agencies%20in%20OK.pdf | https://www.law.cornell.edu/regulations/oklahoma/OAC-1-2023-24 |
| or23 | Oregon | State Government Artificial Intelligence Advisory Council | Governor’s order | Executive Order 23-26 | 2023-11-28 | No | No | No | No | Yes | Printed | https://www.oregon.gov/eis/Documents/SG%20AI%20Final%20Recommended%20Action%20Plan%2020250211.pdf | https://www.oregon.gov/gov/eo/eo-23-26.pdf |
| or24 | Oregon | Task Force on Artificial Intelligence | Law | HB 4153, Chapter 44 of 2024 | 2024-03-27 | No | No | Must | No | No | Printed | https://olis.oregonlegislature.gov/liz/2023I1/Downloads/CommitteeMeetingDocument/287623 | https://olis.oregonlegislature.gov/liz/2024R1/Downloads/MeasureDocument/HB4153/Enrolled |
| pa23 | Pennsylvania | Generative AI Governing Board | Governor’s order | Executive Order 2023-19 | 2023-09-20 | No | No | No | No | Yes | Offices only, named in the text |  | https://www.pa.gov/content/dam/copapwp-pagov/en/oa/documents/policies/eo/2023-19.pdf |
| ri24 | Rhode Island | AI Task Force | Governor’s order | Executive Order 24-06 | 2024-02-29 | No | No | No | No | Yes | Printed in part | https://etss.ri.gov/sites/g/files/xkgbur466/files/2026-01/Final-Rhode-Island-AI-Action-Plan-Report-2026-01-26.pdf | https://governor.ri.gov/sites/g/files/xkgbur236/files/2024-02/Executive-Order-24-06.pdf |
| tn24 | Tennessee | Tennessee Artificial Intelligence Advisory Council | Law | HB 2325, Public Chapter 988 | 2024-05-21 | Allowed only | No | No | No | Yes | Printed in part | https://www.tn.gov/content/dam/tn/finance/aicouncil/documents/TN%20AI%20Advisory%20Council%20Action%20Plan%20-%20November%202025.pdf | https://publications.tnsosfiles.com/acts/113/pub/pc0988.pdf |
| tx23 | Texas | Artificial Intelligence Advisory Council | Law | HB 2060 of 2023 | 2023-06-13 | No | No | No | No | Yes | Site refused or did not answer |  | http://capitol.texas.gov/tlodocs/88R/billtext/html/HB02060S.HTM |
| tx25a | Texas | Public Sector Artificial Intelligence Systems Advisory Board | Law | SB 1964 of 2025 | 2025-06-20 | No | No | No | No | Yes | Site refused or did not answer |  | https://web.archive.org/web/2026id_/https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01964F.HTM |
| tx25b | Texas | Texas Artificial Intelligence Council | Law | HB 149 of 2025 | 2025-06-22 | No | No | No | No | Yes | Not found |  | http://capitol.texas.gov/tlodocs/89R/billtext/html/HB00149S.HTM |
| vt22 | Vermont | Artificial Intelligence Advisory Council | Law | H.410, Act 132 of 2022 | 2022-05-24 | No | No | No | No | Yes | Printed in part | https://legislature.vermont.gov/assets/Legislative-Reports/2025-AI-Report-Final.pdf | https://legislature.vermont.gov/Documents/2022/Docs/ACTS/ACT132/ACT132%20As%20Enacted.pdf |
| vt26 | Vermont | Vermont AI Economic Taskforce | Governor’s order | Executive Order 04-26 | 2026-05-18 | Must | Must | No | No | No | Printed | https://governor.vermont.gov/press-release/governor-phil-scott-announces-members-vermont-ai-economic-taskforce | https://governor.vermont.gov/sites/scott/files/documents/Establishing%20the%20Vermont%20AI%20Economic%20Taskforce%20-%20EO%2004-26.pdf |
| va24 | Virginia | Artificial Intelligence Task Force (2024) | Governor’s order | Executive Order 30 | 2024-01-18 | No | No | No | No | Yes | Not found |  | http://register.dls.virginia.gov/vol40/iss13/v40i13.pdf |
| va25 | Virginia | Work group on synthetic digital content | Law | SB 1053 and HB 2124, Chapter 407 of 2025 | 2025-03-24 | Must | No | No | No | No | Printed in part | https://rga.lis.virginia.gov/Published/2026/RD109 | https://lis.blob.core.windows.net/files/1074289.HTML |
| va26 | Virginia | AI Task Force (2026) | Governor’s order | Executive Order 22 (2026) | 2026-09-18 | No | No | No | No | Yes | Not found |  | https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf |
| wa21 | Washington | Automated decision-making systems work group | Law | Budget act, Chapter 334 of 2021 | 2021-05-18 | No | No | No | No | Yes | Printed in part | https://cybersecurity.wa.gov/sites/default/files/2023-12/ADS%20AI%20Risk%20Webinar%20Final%209-29-22.pdf | https://lawfilesext.leg.wa.gov/biennium/2021-22/Htm/Bills/Session%20Laws/Senate/5092-S.SL.htm |
| wa24 | Washington | Artificial Intelligence Task Force | Law | SB 5838, Chapter 163 of 2024 | 2024-03-18 | Must | Must | No | No | No | Printed | https://www.atg.wa.gov/aitaskforce | http://lawfilesext.leg.wa.gov/Biennium/2023-24/Htm/Bills/Senate%20Passed%20Legislature/5838-S2.PL.htm |
| wv24 | West Virginia | West Virginia Task Force on Artificial Intelligence | Law | HB 5690, Chapter 43 of 2024 | 2024-03-27 | Must | No | No | No | No | Not found |  | https://www.wvlegislature.gov/Bill_Status/bills_text.cfm?billdoc=hb5690%20enr.htm&yr=2024&sesstype=RS&i=5690 |
| wi23 | Wisconsin | Governor’s Task Force on Workforce and Artificial Intelligence | Governor’s order | Executive Order 211 | 2023-08-23 | Allowed only | Allowed only | No | No | Yes | Printed | https://dwd.wisconsin.gov/ai-task-force/members | https://docs.legis.wisconsin.gov/document/executiveorders/2023/211.pdf |
