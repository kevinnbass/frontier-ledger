# What states post of letters

Table `ai-law-papers-by-state` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state and what it posts of the papers people hand in to lawmakers.

Note: Only states with a law whose words on AI changed. Where the pages did not open to this site’s program, the row says so.

- Rows: 42
- CSV: [ai-law-papers-by-state.csv](ai-law-papers-by-state.csv)
- Key: `state`
- Shown on the site at: `#/analysis/who-asked-for-the-change`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| state | string | State whose legislature it is. |
| posts | string | Posts the papers; Posts them in part; Names and sides only; or Nothing this site could see. |
| what_we_saw | string | What the state’s pages held when read on Dec. 24, 2026. |
| laws_changed | integer | Laws whose words on AI changed. |
| with_a_paper | integer | Of these, laws with a paper. |
| example_url | url | A page that shows it. |

## Rows

All 42 rows.

| state | posts | what_we_saw | laws_changed | with_a_paper | example_url |
| --- | --- | --- | --- | --- | --- |
| Colorado | Posts the papers | Hearing summaries with the papers handed in. | 11 | 5 | https://leg.colorado.gov/summary_attachments/39650/download |
| Connecticut | Posts the papers | Every letter to a committee, by bill. | 4 | 4 | https://www.cga.ct.gov/2023/JFR/S/PDF/2023SB-01103-R00GL-JFR.PDF |
| Hawaii | Posts the papers | Every letter, by hearing; committee reports repeat requests. | 8 | 7 | https://www.capitol.hawaii.gov/sessions/session2026/testimony/HB2137_HD1_TESTIMONY_CPC_02-18-26_.PDF |
| Kansas | Posts the papers | Testimony by bill. | 3 | 1 | https://kslegislature.gov/b2025_26/committees/testimony/pdf/?apn=b2025_26/year2/house/committees/ctte_h_jud_1/testimony/published/ctte_h_jud_1_20260127_22_testimony.html |
| Maine | Posts the papers | Testimony by bill. | 3 | 1 | https://www.mainelegislature.org/legis/bills/getTestimonyDoc.asp?id=197452 |
| Maryland | Posts the papers | Every letter, by hearing. | 12 | 6 | https://mgaleg.maryland.gov/mgawebsite/Legislation/WitnessSignup/SB0141?ys=2026RS |
| Nevada | Posts the papers | Minutes with papers and proposed amendments. | 3 | 2 | https://www.leg.state.nv.us/Session/83rd2025/Bills/AB/AB73.pdf |
| North Dakota | Posts the papers | Testimony by bill; the full history of a bill adds minutes and papers missing from that list. | 5 | 3 | https://ndlegis.gov/sites/default/files/resource/69-2025/library/hb1167.pdf |
| Oregon | Posts the papers | Testimony and proposed amendments with “Requested by”. | 4 | 3 | https://olis.oregonlegislature.gov/liz/2024R1/Downloads/ProposedAmendment/25770 |
| Vermont | Posts the papers | Letters of witnesses among the committee papers, often with the words proposed. | 6 | 4 | https://legislature.vermont.gov/bill/print/2026/H.816/witnesses |
| Wisconsin | Posts the papers | Hearing materials, some as scans. | 1 | 0 | https://docs.legis.wisconsin.gov/misc/lc/hearing_testimony_and_materials/2023/ab664/ab0664_2024_01_09.pdf |
| California | Posts them in part | Committee analyses quote letters and sometimes say what the author agreed to; the letters themselves go only to committees and authors. | 55 | 31 | https://calegislation.lc.ca.gov/Advocates/faces/faq.xhtml |
| Delaware | Posts them in part | Minutes; some written comments. | 3 | 1 | https://legis.delaware.gov/BillDetail?LegislationId=141933 |
| Minnesota | Posts them in part | Letters stand among committee papers, not by bill. | 2 | 0 | https://www.house.mn.gov/comm/docs/YYVPevBlvEquhCRnK8wLpQ.pdf |
| Nebraska | Posts them in part | Word-for-word records of hearings, not letters. | 3 | 0 | https://nebraskalegislature.gov/FloorDocs/109/PDF/Transcripts/Banking/2025-02-10.pdf |
| New Mexico | Posts them in part | Requests of state offices in full (agency analyses); no letters of others. | 1 | 1 | https://www.nmlegis.gov/Sessions/24%20Regular/AgencyAnalysis/HB0182_305.pdf |
| Virginia | Posts them in part | Public comments to the House, some with letters; none for the Senate. The state prints a governor's own changes. | 6 | 0 | https://hodspeak.house.virginia.gov/meetings/20300/public_comments |
| Washington | Posts them in part | Bill reports sum up what each side said, without names for each request. | 6 | 2 | https://lawfilesext.leg.wa.gov/biennium/2025-26/Htm/Bill%20Reports/Senate/5395-S2.E%20SBR%20FBR%2026.htm |
| Arizona | Names and sides only | Every registered position, no text. | 5 | 0 | https://apps.azleg.gov/api/BillPosition/?id=122&billStatusId=72996&verifyUser=false |
| Florida | Names and sides only | Staff analyses do not name who asked; meeting logs name speakers. | 3 | 0 | https://www.flsenate.gov/Committees/DownloadMeetingDocument/7882 |
| Idaho | Names and sides only | Minutes: names, sides, short words. | 2 | 0 | https://legislature.idaho.gov/wp-content/uploads/sessioninfo/2026/standingcommittees/260220_ssta_0800AM-Minutes.pdf |
| Illinois | Names and sides only | Slips name witnesses and their side by bill, as an earlier search noted; the site did not answer this site’s program, so none was seen. | 14 | 1 | https://ilga.gov |
| Iowa | Names and sides only | Sign-ups for public hearings and lobbyists' sides. | 2 | 0 | https://www.legis.iowa.gov/committees/publicHearings?action=viewMeetingSignups&meetingID=42557 |
| Louisiana | Names and sides only | House minutes of 2023 and 2024 name speakers and sides, no requests; cards stay in the committee's records. None for 2025 and 2026. | 10 | 0 | https://house.louisiana.gov/H_CmteRecordRolCallVotes/Minutes/2024/INS%20MINUTES%20040424.pdf |
| Michigan | Names and sides only | House analyses list positions. | 2 | 0 | https://legislature.mi.gov/documents/2023-2024/billanalysis/House/pdf/2023-HLA-5141-6D54E9B1.pdf |
| South Dakota | Names and sides only | Minutes: names and sides. | 2 | 0 | https://mylrc.sdlegislature.gov/api/Documents/65366.pdf |
| Texas | Names and sides only | Witness lists; the site did not answer this site’s program. | 1 | 0 | https://capitol.texas.gov/tlodocs/89R/witlistbill/html/SB01964H.htm |
| Utah | Names and sides only | Minutes: names and sides; now and then a handout. | 7 | 0 | https://le.utah.gov/interim/2026/html/00000663.htm |
| Alabama | Nothing this site could see | The committee pages show rules, members and video; the bill pages open only as a program, not seen. | 3 | 0 | https://alison.legislature.state.al.us/committees/house |
| Georgia | Nothing this site could see | The pages open only as a program; not seen. | 3 | 0 | https://www.legis.ga.gov |
| Indiana | Nothing this site could see | The pages open only as a program; not seen. | 5 | 0 | https://iga.in.gov/legislative/2025/bills/house/1296/details |
| Kentucky | Nothing this site could see | No list of witnesses by bill. | 1 | 0 | https://apps.legislature.ky.gov/record/25RS/sb4.html |
| Mississippi | Nothing this site could see | No list of witnesses. | 1 | 0 | https://billstatus.ls.state.ms.us/documents/2024/pdf/HB/1100-1199/HB1126PS.pdf |
| Montana | Nothing this site could see | The pages open only as a program; not seen, though testimony is said to be kept there. A group's own site held the letter found. | 2 | 1 |  |
| New Jersey | Nothing this site could see | Committee statements say what changed, not who asked. The State Library's file prints a governor's own changes. | 3 | 0 | https://repo.njstatelib.org//bitstreams/b2c951f8-5f1e-474e-a567-ec7897b82a3a/download |
| New York | Nothing this site could see | The sponsor's memo only; letters stand on the groups' own sites. | 11 | 2 | https://www.nysenate.gov/legislation/bills/2025/S9051 |
| North Carolina | Nothing this site could see | No testimony posted. | 1 | 0 | https://www.ncleg.gov/BillLookUp/2025/S988 |
| Pennsylvania | Nothing this site could see | No testimony by bill; House hearings are filed by hearing. | 3 | 0 | https://www.palegis.us/legislation/bills/2025/sb293 |
| South Carolina | Nothing this site could see | Committee pages show video and some handouts; no letters by bill. | 5 | 0 | https://www.scstatehouse.gov/sess126_2025-2026/bills/28 |
| Tennessee | Nothing this site could see | A bill page shows texts, amendments, cost notes, votes and video; no witnesses. | 5 | 0 | https://wapp.capitol.tn.gov/apps/BillInfo/Default?BillNumber=SB1493&GA=114 |
| West Virginia | Nothing this site could see | No testimony posted. | 3 | 0 | https://www.wvlegislature.gov/legisdocs/chamber/2023/RS/com_amends/hb3214%20s%20t_i%20am%20_1%203-6%20adopted.htm |
| Wyoming | Nothing this site could see | A group's own site held the letter found. | 1 | 1 | https://www.wyoleg.gov/2026/Digest/HB0102.pdf |
