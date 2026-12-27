# Medical devices with AI by year

Table `medical-ai-devices-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of FDA decisions on the devices of the list.

Note: 2026 is counted through Sept. 30. The columns on other devices cover 2016 to 2025.

- Rows: 32
- CSV: [medical-ai-devices-by-year.csv](medical-ai-devices-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/medical-devices-with-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Year of the decision. |
| through | date | Last day counted. |
| devices | integer | Devices of the list decided in the year. |
| similar_to_earlier | integer | Of these, cleared as similar to an earlier device. |
| new_kind | integer | Of these, allowed as a new kind. |
| full_approval | integer | Of these, with full approval. |
| approval_change | integer | Of these, changes to an older approval. |
| on_scans | integer | Of these, scanners, X-ray machines and software for scans. Devices of other groups that also read scans are not counted, so there may be more. |
| listed_two_paths | integer | Devices of the list among all clearances and new kinds of the year in the FDA’s file. 2016 to 2025 only. |
| listed_with_recall | integer | Of these, named by number in a recall. Only the number field counts; two more are named in the description of a product. |
| other_two_paths | integer | All other clearances and new kinds of the year in the same file. |
| other_similar | integer | Of these others, cleared as similar to an earlier device. |
| other_with_recall | integer | Of these others, named by number in a recall. Only the number field counts. |
| listed_at_other_rate | number | How many of listed_two_paths would be named in a recall at the rate of the others in the same year. |

## Rows

All 32 rows.

| year | through | devices | similar_to_earlier | new_kind | full_approval | approval_change | on_scans | listed_two_paths | listed_with_recall | other_two_paths | other_similar | other_with_recall | listed_at_other_rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1995 | 1995-12-31 | 2 | 0 | 0 | 2 | 0 | 0 |  |  |  |  |  |  |
| 1996 | 1996-12-31 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |
| 1997 | 1997-12-31 | 1 | 1 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |
| 1998 | 1998-12-31 | 2 | 0 | 0 | 2 | 0 | 2 |  |  |  |  |  |  |
| 1999 | 1999-12-31 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |
| 2000 | 2000-12-31 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |
| 2001 | 2001-12-31 | 2 | 1 | 0 | 1 | 0 | 1 |  |  |  |  |  |  |
| 2002 | 2002-12-31 | 1 | 0 | 0 | 1 | 0 | 1 |  |  |  |  |  |  |
| 2003 | 2003-12-31 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |
| 2004 | 2004-12-31 | 1 | 1 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |
| 2005 | 2005-12-31 | 1 | 1 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |
| 2006 | 2006-12-31 | 1 | 0 | 0 | 1 | 0 | 0 |  |  |  |  |  |  |
| 2007 | 2007-12-31 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |
| 2008 | 2008-12-31 | 5 | 5 | 0 | 0 | 0 | 2 |  |  |  |  |  |  |
| 2009 | 2009-12-31 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |
| 2010 | 2010-12-31 | 2 | 2 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |
| 2011 | 2011-12-31 | 3 | 2 | 0 | 1 | 0 | 1 |  |  |  |  |  |  |
| 2012 | 2012-12-31 | 5 | 4 | 0 | 1 | 0 | 2 |  |  |  |  |  |  |
| 2013 | 2013-12-31 | 4 | 3 | 1 | 0 | 0 | 0 |  |  |  |  |  |  |
| 2014 | 2014-12-31 | 6 | 5 | 1 | 0 | 0 | 5 |  |  |  |  |  |  |
| 2015 | 2015-12-31 | 6 | 6 | 0 | 0 | 0 | 1 |  |  |  |  |  |  |
| 2016 | 2016-12-31 | 18 | 17 | 0 | 1 | 0 | 11 | 17 | 1 | 2939 | 2913 | 370 | 2.14 |
| 2017 | 2017-12-31 | 27 | 23 | 2 | 2 | 0 | 16 | 25 | 3 | 3176 | 3147 | 380 | 2.99 |
| 2018 | 2018-12-31 | 65 | 58 | 7 | 0 | 0 | 40 | 65 | 4 | 2997 | 2960 | 296 | 6.42 |
| 2019 | 2019-12-31 | 80 | 80 | 0 | 0 | 0 | 48 | 80 | 5 | 2838 | 2816 | 264 | 7.44 |
| 2020 | 2020-12-31 | 114 | 113 | 1 | 0 | 0 | 95 | 114 | 12 | 2811 | 2786 | 251 | 10.18 |
| 2021 | 2021-12-31 | 129 | 122 | 6 | 1 | 0 | 104 | 128 | 12 | 2895 | 2871 | 189 | 8.36 |
| 2022 | 2022-12-31 | 162 | 160 | 1 | 1 | 0 | 133 | 161 | 18 | 3051 | 3030 | 161 | 8.50 |
| 2023 | 2023-12-31 | 226 | 219 | 6 | 1 | 0 | 172 | 225 | 22 | 3122 | 3081 | 163 | 11.75 |
| 2024 | 2024-12-31 | 235 | 225 | 9 | 0 | 1 | 180 | 234 | 12 | 2895 | 2857 | 127 | 10.27 |
| 2025 | 2025-12-31 | 335 | 329 | 2 | 1 | 3 | 248 | 331 | 12 | 2894 | 2869 | 98 | 11.21 |
| 2026 | 2026-09-30 | 276 | 270 | 4 | 2 | 0 | 195 |  |  |  |  |  |  |
