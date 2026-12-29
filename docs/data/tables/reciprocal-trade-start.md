# When the reciprocal trade agreements take effect

Table `reciprocal-trade-start` of Frontier Ledger. Roster as of 2026-11-26.

One row is: The entry terms and a dated status for one agreement.

Note: Status as described in the U.S. government report dated Nov. 11, 2026. A blank date means the cited report gives no effective date. The notices concern completion of domestic procedures.

- Rows: 10
- CSV: [reciprocal-trade-start.csv](reciprocal-trade-start.csv)
- Key: `partner`
- Shown on the site at: `#/analysis/chips-in-the-new-trade-deals`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| partner | string | Economy on the list. |
| signed | date | Signature date. |
| effective_article | string | Entry into force article. |
| trigger | string | Clock following completion notices, with allowance for an alternative date where explicit. |
| days | integer | Default number of days after the notices. Zero means on the last notification. |
| other_date | string | Express same-clause option to agree a different date. |
| entry_words | string | Effective date sentence. |
| rule_url | url | Official text at the entry article. |
| report | date | Date on the report by the United States. |
| paragraph | string | Paragraph in that report. |
| position | string | What that report says about the start. |
| report_url | url | United States report to the WTO at that partner. |
| qualification | string | Domestic action, related instrument or caution about status. |
| update_url | url | Additional record or the U.S. report. |

## Rows

All 10 rows.

| partner | signed | effective_article | trigger | days | other_date | entry_words | rule_url | report | paragraph | position | report_url | qualification | update_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Malaysia | 2025-10-26 | 7.2 | 60 days after notices or agreed date | 60 | Yes | This Agreement shall enter into force 60 days after the date on which the Parties have exchanged written notifications certifying completion of their applicable legal procedures or on such other date as the Parties may agree. | https://ustr.gov/sites/default/files/files/agreements/ARTs/MALAYSIA%20ART.pdf#page=9 | 2026-11-11 | 3.55 | Pending in U.S. report | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=39 | The trade minister called the agreement void in March and said in June that it remained unratified. The ministry described it as signed in November. | https://hansard.parlimen.gov.my/hansard/dewan-rakyat/2026-06-23 |
| Cambodia | 2025-10-26 | 7.5 | Last notice | 0 | No | This Agreement shall enter into force on the date of the last notification. | https://www.whitehouse.gov/briefings-statements/2025/10/agreement-between-the-united-states-of-america-and-the-kingdom-of-cambodia-on-reciprocal-trade/ | 2026-11-11 | 3.53 | Pending in U.S. report | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=39 | The U.S. report says Cambodia had already implemented its tariff commitments. | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=39 |
| El Salvador | 2026-01-29 | 7.7 | 5 days after notices or agreed date | 5 | Yes | This Agreement shall enter into force five (5) days after the date on which the Parties have notified each other in writing of the completion of their respective applicable legal procedures, or on such other date as the Parties may decide. | https://ustr.gov/sites/default/files/files/Press/Releases/2026/El%20Salvador%20Agreement%201.29%20FINAL.pdf#page=9 | 2026-11-11 | 3.10 | Pending in U.S. report | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=33 | U.S. report describes entry after legal procedures. | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=33 |
| Guatemala | 2026-01-30 | 7.7 | 30 days after notices or agreed date | 30 | Yes | This Agreement shall enter into force 30 days after the date on which the Parties have notified each other in writing of the completion of their respective applicable legal procedures, or on such other date as the Parties may decide. | https://ustr.gov/sites/default/files/files/Press/Releases/2026/Guatemala%20ART%201.30%20for%20posting%20CLEAN.pdf#page=9 | 2026-11-11 | 3.11 | Pending in U.S. report | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=33 | A December account in the government newspaper describes work on the commitments. | https://dca.gob.gt/noticias-guatemala-diario-centro-america/mineco-reporta-avances-a-un-ano-de-acuerdo-con-ee-uu/ |
| Argentina | 2026-02-05 | 6.7 | 60 days after notices or agreed date | 60 | Yes | This Agreement shall enter into force 60 days after the date on which the Parties have exchanged written notifications certifying completion of their applicable legal procedures or such other date as the Parties may agree. | https://ustr.gov/sites/default/files/files/Press/Releases/2026/US%20Argentina%20Revised%20ARTI.pdf#page=8 | 2026-11-11 | 3.1 | Pending in U.S. report | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=32 | Protocol article IV makes its own start conditional on the agreement taking effect. | https://ustr.gov/sites/default/files/files/Press/Releases/2026/US%20Argentina%20Protocol%20of%20Amendment%20ARTI.pdf |
| Bangladesh | 2026-02-09 | 6.6 | 60 days after notices or agreed date | 60 | Yes | This Agreement shall enter into force 60 days after the date on which the Parties have exchanged written notifications certifying completion of their applicable legal procedures or on such other date as the Parties may decide. | https://ustr.gov/sites/default/files/files/Press/Releases/2026/U.S.%20BGD%20Agreement%20on%20Reciprocal%20Trade%20Final%2009FEB2026%20LETTER.pdf#page=10 | 2026-11-11 | 3.38 | Pending in U.S. report | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=37 | U.S. report describes entry after legal procedures. | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=37 |
| Taiwan | 2026-02-12 | 7.5 | Day after last notice | 1 | No | This Agreement shall enter into force the day following the date of the last notification. | https://ustr.gov/sites/default/files/files/Press/Releases/2026/AIT-TECRO%20ART%20sanitized.pdf#page=33 | 2026-11-11 | 3.45 | Pending in U.S. report | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=38 | An earlier investment memorandum separately addresses chip tariffs. | https://ustr.gov/about/policy-offices/press-office/fact-sheets/2026/february/fact-sheet-us-taiwan-agreement-reciprocal-trade |
| Indonesia | 2026-02-19 | 7.5 | 90 days after notices or agreed date | 90 | Yes | This Agreement shall enter into force 90 days after the date on which the Parties have exchanged written notifications certifying completion of their applicable legal procedures or on such other date as the Parties may decide. | https://ustr.gov/sites/default/files/files/Press/Releases/2026/02.19.26%20US-IDN%20ART%20Full%20Agreement%20-%20US%20Final%20for%20Website%20sanitized.pdf#page=10 | 2026-11-11 | 3.54 | Pending in U.S. report | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=39 | The implementation statement records intent. The protocol ties its effective date to the agreement. | https://ustr.gov/sites/default/files/files/agreements/ARTs/Indonesia%20Protocol%20of%20Amendment.pdf |
| Ecuador | 2026-03-13 | 7.7 | 30 days after notices or agreed date | 30 | Yes | This Agreement shall enter into force 30 days after the date on which the Parties have notified each other in writing of the completion of their respective applicable legal procedures, or on such other date as the Parties may decide. | https://ustr.gov/sites/default/files/files/Press/Releases/2026/Ecuador%20Agreement.pdf#page=10 | 2026-11-11 | 3.9 | Pending in U.S. report | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=33 | The constitutional court found that some provisions would need changes before ratification. | https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/e2NhcnBldGE6J3RyYW1pdGUnLCB1dWlkOic1NDhiN2JmYS1kY2I5LTRmMTctOWI2Ni1iMzRhZTIxNmRjOGMucGRmJ30%3D#page=85 |
| Jordan | 2026-07-21 | 6.6 | 60 days after notices | 60 | No | This Agreement shall enter into force 60 days after the date on which the Parties have notified each other in writing of the completion of their respective applicable internal procedures required for the entry into force of this Agreement. | https://www.whitehouse.gov/briefings-statements/2026/07/agreement-between-the-united-states-of-america-and-the-hashemite-kingdom-of-jordan-on-reciprocal-trade/ | 2026-11-11 | 3.26 | Pending in U.S. report | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=35 | U.S. report describes entry after legal procedures. | https://www.wto.org/english/news_e/news_docs/G493.pdf#page=35 |
