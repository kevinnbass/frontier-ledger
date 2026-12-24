# House Intelligence session records

Table `house-intelligence-session-record` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One official House account of the closed hearing with Jensen Huang.

Note: The hearing calendar, the committee announcement and the chairman’s statement identify the session. The table gives no account of the proceedings. [Source at the cited revision](https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/MW4-house-intelligence-tiles/record.tsv).

- Rows: 3
- CSV: [house-intelligence-session-record.csv](house-intelligence-session-record.csv)
- Key: `key`
- Shown on the site at: `#/analysis/house-intelligence-session`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | The gifts study's source id for the page (S3, S4, S9). The key. |
| date | date | The date the page gives for what it records. |
| record | string | What the page is. |
| publisher | string | Who published the page. |
| states | string | Statement or calendar details from the cited official page. |
| url | url | The page's address. |
| saved_utc | string | When the saved copy was fetched (UTC), as the study or the saved copy records it. |
| sha256 | id | sha256 of the saved copy's bytes. |

## Rows

All 3 rows.

| key | date | record | publisher | states | url | saved_utc | sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S3 | 2026-12-10 | House committee calendar, event 119632 | U.S. House of Representatives | Hearing: Foreign CI Threats to Advanced U.S. Technology Companies (CLOSED); witness Mr. Jensen Huang | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=119632 | 2026-12-06T05:48:56Z | 882505b56f9bf5f549a3e587bbd157759892b85bdb6f3eff63abaaaf6063755f |
| S4 | 2026-12-04 | Committee's announcement | House Permanent Select Committee on Intelligence | is set to testify before the full Committee on Thursday, December 10 | https://intelligence.house.gov/2026/12/04/nvidias-jensen-huang-set-to-appear-for-classified-hearing-before-house-intel-committee-on-december-10/ | 2026-12-06T05:47:04Z | 8a50d64f346f68aa5fed720701295dbcaf5d53345aab21ef739b4e40a2e5d6db |
| S9 | 2026-12-10 | Chairman's statement after the session | House Permanent Select Committee on Intelligence | released the following statement after NVIDIA CEO Jensen Huang testified in a classified hearing before the committee | https://intelligence.house.gov/2026/12/10/chairman-crawford-statement-on-jensen-huang-testimony-before-house-intel-committee/ | 2026-12-11T00:20:49Z | f6048366a82292219e26c8621131b9a68e70372fb644fef2956ea176f08693f7 |
