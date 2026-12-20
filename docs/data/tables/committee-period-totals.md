# Whole receipts and disbursements by filing period

Table `committee-period-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One filer and the period on its latest report for those dates, or one row with blank amounts when the archive has no such period for that filer.

Note: FEC electronic archives from January 1, 2025 through December 9, 2026. Each pair covers the full dates shown, including earlier starts for periods ending in 2025. The two amounts cover the whole committee, including whatever transfers it reported. Never add them to each other, to individual gifts or ads, or across linked committees. Blank amounts are unavailable. A filing gap alone does not show that a report was due. Read only the period fields. Keep selected transactions and cumulative amounts separate. A date overlap identifies a period only. Use the original report citations for individual gifts.

- Rows: 6267
- CSV: [committee-period-totals.csv](committee-period-totals.csv)
- Key: `period_key`
- Shown on the site at: `#/federal?view=periods`
- All tables: [llms.txt](../../llms.txt). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| committee_id | giving-recipients | recipient_id | 5146 | 1121 |
| committee_id | recipients | committee_id | 4165 | 2102 |
| committee_id | outside-committees | committee_id | 127 | 6140 |
| committee_id | signals-committees | committee_id | 79 | 6188 |
| committee_id | giving-candidates | committee_id | 2849 | 3418 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| period_key | id | Filer ID with the exact period dates, or an unavailable suffix for a coverage note. |
| committee_id | id | FEC filer ID. For Public First Action Inc. this identifies an electioneering filer. |
| committee | string | Name in the November 26, 2026 FEC committee master. See filed_name for the report. |
| role | string | Committee, filing intermediary only, or electioneering filer. A filer may act for someone else. |
| status | string | Reported gives a full signed pair. Unavailable means the archive lacks a qualifying pair. |
| coverage_from | date | First date covered by this report. A full period may begin before 2025. |
| coverage_through | date | Last date covered by this report. It varies by committee. |
| receipts_usd | usd | Signed total receipts for these dates, including all sources the committee reports. |
| disbursements_usd | usd | Signed total disbursements for the same dates. Voids can result in a negative amount. |
| last_period | integer | 1 for the latest covered dates of this filer, 0 for earlier dates, blank if unavailable. |
| note | string | Coverage, amendment, sign or filing qualification. Absence alone says nothing about a duty to file. |
| filed_name | string | Committee name in the selected form record. |
| form | id | Electronic form code. N indicates an original, A an amendment and T a termination. |
| report_code | id | Report code in the selected Form 3 or Form 3X. |
| report_type | string | Meaning of that report code. Year-end reports still use only the period fields. |
| file_number | id | FEC file number of the selected version for these dates. |
| archive_day | date | First daily archive containing this version. The exact receipt time may differ. |
| filing_url | url | Original electronic filing. The form follows the HDR record on physical line 2. |
| report_url | url | FEC browser view of this version of the report. |
| format_version | id | FEC electronic layout version on the header. |
| receipts_field | integer | Field number starting at 1 on line 2. Form 3 uses 46, Form 3X uses 24. |
| disbursements_field | integer | Field number starting at 1 on line 2. Form 3 uses 57, Form 3X uses 26. |
| original_file | id | Original FEC file number for this period. An amendment refers to it in its header. |
| amendment_number | integer | Selected amendment sequence number or 0 for an original. |
| version_files | list | All observed file numbers for these dates, in order. Only the last supplies the pair. A vertical bar separates values. |
| version_numbers | list | Amendment sequence corresponding to version_files. Zero denotes the original. A vertical bar separates values. |
| version_forms | list | Filed forms in version order, including any change from Form 3 to Form 3X. A vertical bar separates values. |
| version_codes | list | Filed report codes in version order. A vertical bar separates values. |
| version_days | list | First daily archive for each version in version order. A vertical bar separates values. |
| skipped_amendments | list | Intermediate sequence numbers absent from these archives. No version is imputed. A vertical bar separates values. |
| gap_from | date | First uncovered day between the preceding report and this report, where applicable. |
| gap_through | date | Last uncovered day immediately before this report, where applicable. |
| context_files | list | When period totals are unavailable, other submissions in the archive for this filer. A vertical bar separates values. |
| context_forms | list | Filed forms for context_files. These supply no period totals. A vertical bar separates values. |
| context_days | list | First daily archive for each context filing, in the same order. A vertical bar separates values. |
| context_urls | list | Direct FEC electronic filings for those context documents, in the same order. A vertical bar separates values. |
| committee_type | id | Filer type from the November 26, 2026 committee master. It may have changed across reports. |
| master_line | integer | One-based line in cm.txt from the November 26, 2026 FEC committee master. |
| appears_in | list | Site sources for this ID. Giving-lines means filer. Giving-recipients means receiver or holder. A vertical bar separates values. |
| archive_through | date | Last daily FEC electronic filing archive checked. Paper filings are outside this series. |
| committee_url | url | FEC profile for the filer ID in the 2026 cycle. |
| filings_url | url | FEC filing index for the filer. Live listings can change after this edition. |

## Rows

First 20 of 6267 rows. The whole table is the CSV.

| period_key | committee_id | committee | role | status | coverage_from | coverage_through | receipts_usd | disbursements_usd | last_period | note | filed_name | form | report_code | report_type | file_number | archive_day | filing_url | report_url | format_version | receipts_field | disbursements_field | original_file | amendment_number | version_files | version_numbers | version_forms | version_codes | version_days | skipped_amendments | gap_from | gap_through | context_files | context_forms | context_days | context_urls | committee_type | master_line | appears_in | archive_through | committee_url | filings_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C00000935-2025-01-01-2025-01-31 | C00000935 | DCCC | Committee | reported | 2025-01-01 | 2025-01-31 | 9162047.36 | 8926505.03 | 0 |  | DCCC | F3XN | M2 | February monthly | 1878025 | 2025-02-20 | https://docquery.fec.gov/dcdev/posted/1878025.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1878025/ | 8.4 | 24 | 26 | 1878025 | 0 | 1878025 | 0 | F3XN | M2 | 2025-02-20 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-02-01-2025-02-28 | C00000935 | DCCC | Committee | reported | 2025-02-01 | 2025-02-28 | 11115515.36 | 8909071.69 | 0 |  | DCCC | F3XN | M3 | March monthly | 1882037 | 2025-03-20 | https://docquery.fec.gov/dcdev/posted/1882037.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1882037/ | 8.4 | 24 | 26 | 1882037 | 0 | 1882037 | 0 | F3XN | M3 | 2025-03-20 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-03-01-2025-03-31 | C00000935 | DCCC | Committee | reported | 2025-03-01 | 2025-03-31 | 16618323.66 | 9485535.89 | 0 |  | DCCC | F3XA | M4 | April monthly | 1986417 | 2026-06-23 | https://docquery.fec.gov/dcdev/posted/1986417.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1986417/ | 8.5 | 24 | 26 | 1889398 | 1 | 1889398\|1986417 | 0\|1 | F3XN\|F3XA | M4\|M4 | 2025-04-18\|2026-06-23 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-04-01-2025-04-30 | C00000935 | DCCC | Committee | reported | 2025-04-01 | 2025-04-30 | 8150171.44 | 9045920.90 | 0 |  | DCCC | F3XA | M5 | May monthly | 1986424 | 2026-06-23 | https://docquery.fec.gov/dcdev/posted/1986424.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1986424/ | 8.5 | 24 | 26 | 1893574 | 1 | 1893574\|1986424 | 0\|1 | F3XN\|F3XA | M5\|M5 | 2025-05-20\|2026-06-23 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-05-01-2025-05-31 | C00000935 | DCCC | Committee | reported | 2025-05-01 | 2025-05-31 | 8343608.77 | 9170015.95 | 0 |  | DCCC | F3XA | M6 | June monthly | 2040687 | 2026-10-23 | https://docquery.fec.gov/dcdev/posted/2040687.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/2040687/ | 8.5 | 24 | 26 | 1896868 | 2 | 1896868\|1986430\|2040687 | 0\|1\|2 | F3XN\|F3XA\|F3XA | M6\|M6\|M6 | 2025-06-20\|2026-06-23\|2026-10-23 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-06-01-2025-06-30 | C00000935 | DCCC | Committee | reported | 2025-06-01 | 2025-06-30 | 12659388.77 | 5026870.44 | 0 |  | DCCC | F3XA | M7 | July monthly | 1986436 | 2026-06-23 | https://docquery.fec.gov/dcdev/posted/1986436.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1986436/ | 8.5 | 24 | 26 | 1904863 | 1 | 1904863\|1986436 | 0\|1 | F3XN\|F3XA | M7\|M7 | 2025-07-18\|2026-06-23 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-07-01-2025-07-31 | C00000935 | DCCC | Committee | reported | 2025-07-01 | 2025-07-31 | 7593745.96 | 6904556.04 | 0 |  | DCCC | F3XN | M8 | August monthly | 1912551 | 2025-08-20 | https://docquery.fec.gov/dcdev/posted/1912551.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1912551/ | 8.4 | 24 | 26 | 1912551 | 0 | 1912551 | 0 | F3XN | M8 | 2025-08-20 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-08-01-2025-08-31 | C00000935 | DCCC | Committee | reported | 2025-08-01 | 2025-08-31 | 7127358.89 | 6403864.59 | 0 |  | DCCC | F3XN | M9 | September monthly | 1916089 | 2025-09-19 | https://docquery.fec.gov/dcdev/posted/1916089.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1916089/ | 8.5 | 24 | 26 | 1916089 | 0 | 1916089 | 0 | F3XN | M9 | 2025-09-19 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-09-01-2025-09-30 | C00000935 | DCCC | Committee | reported | 2025-09-01 | 2025-09-30 | 11506802.62 | 6034471.67 | 0 |  | DCCC | F3XA | M10 | October monthly | 1925354 | 2025-11-18 | https://docquery.fec.gov/dcdev/posted/1925354.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1925354/ | 8.5 | 24 | 26 | 1923048 | 1 | 1923048\|1925354 | 0\|1 | F3XN\|F3XA | M10\|M10 | 2025-10-20\|2025-11-18 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-10-01-2025-10-31 | C00000935 | DCCC | Committee | reported | 2025-10-01 | 2025-10-31 | 7597728.13 | 7383643.23 | 0 |  | DCCC | F3XN | M11 | November monthly | 1926420 | 2025-11-20 | https://docquery.fec.gov/dcdev/posted/1926420.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1926420/ | 8.5 | 24 | 26 | 1926420 | 0 | 1926420 | 0 | F3XN | M11 | 2025-11-20 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-11-01-2025-11-30 | C00000935 | DCCC | Committee | reported | 2025-11-01 | 2025-11-30 | 5058488.51 | 5677026.51 | 0 |  | DCCC | F3XN | M12 | December monthly | 1929479 | 2025-12-19 | https://docquery.fec.gov/dcdev/posted/1929479.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1929479/ | 8.5 | 24 | 26 | 1929479 | 0 | 1929479 | 0 | F3XN | M12 | 2025-12-19 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2025-12-01-2025-12-31 | C00000935 | DCCC | Committee | reported | 2025-12-01 | 2025-12-31 | 10420095.14 | 7381050.58 | 0 |  | DCCC | F3XN | YE | Year-end | 1940622 | 2026-01-30 | https://docquery.fec.gov/dcdev/posted/1940622.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/1940622/ | 8.5 | 24 | 26 | 1940622 | 0 | 1940622 | 0 | F3XN | YE | 2026-01-30 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2026-01-01-2026-01-31 | C00000935 | DCCC | Committee | reported | 2026-01-01 | 2026-01-31 | 10075483.07 | 7764840.25 | 0 |  | DCCC | F3XA | M2 | February monthly | 2012652 | 2026-09-17 | https://docquery.fec.gov/dcdev/posted/2012652.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/2012652/ | 8.5 | 24 | 26 | 1949664 | 1 | 1949664\|2012652 | 0\|1 | F3XN\|F3XA | M2\|M2 | 2026-02-20\|2026-09-17 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2026-02-01-2026-02-28 | C00000935 | DCCC | Committee | reported | 2026-02-01 | 2026-02-28 | 13730075.38 | 7894768.26 | 0 |  | DCCC | F3XA | M3 | March monthly | 2012655 | 2026-09-17 | https://docquery.fec.gov/dcdev/posted/2012655.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/2012655/ | 8.5 | 24 | 26 | 1955634 | 1 | 1955634\|2012655 | 0\|1 | F3XN\|F3XA | M3\|M3 | 2026-03-20\|2026-09-17 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2026-03-01-2026-03-31 | C00000935 | DCCC | Committee | reported | 2026-03-01 | 2026-03-31 | 21488720.45 | 8957792.12 | 0 |  | DCCC | F3XA | M4 | April monthly | 2040700 | 2026-10-23 | https://docquery.fec.gov/dcdev/posted/2040700.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/2040700/ | 8.5 | 24 | 26 | 1970216 | 3 | 1970216\|1970601\|2012360\|2040700 | 0\|1\|2\|3 | F3XN\|F3XA\|F3XA\|F3XA | M4\|M4\|M4\|M4 | 2026-04-20\|2026-04-21\|2026-09-16\|2026-10-23 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2026-04-01-2026-04-30 | C00000935 | DCCC | Committee | reported | 2026-04-01 | 2026-04-30 | 10744890.19 | 7778138.92 | 0 |  | DCCC | F3XA | M5 | May monthly | 2012361 | 2026-09-16 | https://docquery.fec.gov/dcdev/posted/2012361.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/2012361/ | 8.5 | 24 | 26 | 1977917 | 1 | 1977917\|2012361 | 0\|1 | F3XN\|F3XA | M5\|M5 | 2026-05-20\|2026-09-16 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2026-05-01-2026-05-31 | C00000935 | DCCC | Committee | reported | 2026-05-01 | 2026-05-31 | 10240928.83 | 10144656.33 | 0 |  | DCCC | F3XA | M6 | June monthly | 2040710 | 2026-10-23 | https://docquery.fec.gov/dcdev/posted/2040710.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/2040710/ | 8.5 | 24 | 26 | 1985014 | 2 | 1985014\|2012365\|2040710 | 0\|1\|2 | F3XN\|F3XA\|F3XA | M6\|M6\|M6 | 2026-06-18\|2026-09-16\|2026-10-23 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2026-06-01-2026-06-30 | C00000935 | DCCC | Committee | reported | 2026-06-01 | 2026-06-30 | 16464536.51 | 10439364.38 | 0 |  | DCCC | F3XA | M7 | July monthly | 2012366 | 2026-09-16 | https://docquery.fec.gov/dcdev/posted/2012366.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/2012366/ | 8.5 | 24 | 26 | 2000691 | 1 | 2000691\|2012366 | 0\|1 | F3XN\|F3XA | M7\|M7 | 2026-07-20\|2026-09-16 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2026-07-01-2026-07-31 | C00000935 | DCCC | Committee | reported | 2026-07-01 | 2026-07-31 | 12322692.54 | 11154753.52 | 0 |  | DCCC | F3XA | M8 | August monthly | 2012660 | 2026-09-17 | https://docquery.fec.gov/dcdev/posted/2012660.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/2012660/ | 8.5 | 24 | 26 | 2008968 | 1 | 2008968\|2012660 | 0\|1 | F3XN\|F3XA | M8\|M8 | 2026-08-20\|2026-09-17 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
| C00000935-2026-08-01-2026-08-31 | C00000935 | DCCC | Committee | reported | 2026-08-01 | 2026-08-31 | 11962677.76 | 16187756.70 | 0 |  | DCCC | F3XN | M9 | September monthly | 2013581 | 2026-09-18 | https://docquery.fec.gov/dcdev/posted/2013581.fec | https://docquery.fec.gov/cgi-bin/forms/C00000935/2013581/ | 8.5 | 24 | 26 | 2013581 | 0 | 2013581 | 0 | F3XN | M9 | 2026-09-18 |  |  |  |  |  |  |  | Y | 7 | anthropac-other-payments\|giving-lines\|giving-recipients | 2026-12-09 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | https://www.fec.gov/data/filings/?committee_id=C00000935 |
