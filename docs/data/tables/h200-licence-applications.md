# H200 licence applications

Table `h200-licence-applications` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One licence application on the Commerce table of May 11, 2026.

Note: A status as of May 11, 2026, not later. The table gives no reasons. Its Value column is blacked out in every row and is not carried. RWA is not expanded on the table. The Bureau of Industry and Security spells out RWA as “returned without action” in its resubmission instructions for Block 10 (Part 748). <https://www.bis.gov/regulations/ear/748> Study record <https://github.com/kevinnbass/beijing-vs-its-labs/blob/ac48c44b3ee9593a116ec395c68bed8ff9a27301/OFFICIAL_RECORD.md>

- Rows: 54
- CSV: [h200-licence-applications.csv](h200-licence-applications.csv)
- Key: `row`
- Shown on the site at: `#/analysis/approved-not-shipped`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row | id | Key. The row's place in the Commerce table, 1 to 54, in page order as the committee's PDF prints it. |
| page | integer | Page of the committee's PDF (1 to 4) on which the row is printed. |
| date_submitted | date | Date Submitted column of the table: the day the export licence application was filed. |
| exporter | string | Exporter column as printed: Nvidia, AMD or Semsotai USA. |
| consignee | string | Consignee column as printed (the company or body the application names), at most 12 words. |
| chip_count | integer | Chip Count column: covered chips (Nvidia H200 or AMD MI325X) in the application. |
| status | string | Status column as printed: "Approved, not shipped", "RWA" (returned without action), "Submitted" or "Rejected". |
| location | string | Location column as printed: China, Malaysia, Indonesia or Thailand. |

## Rows

All 54 rows.

| row | page | date_submitted | exporter | consignee | chip_count | status | location |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 2025-12-16 | Nvidia | Alibaba Group | 75000 | Approved, not shipped | China |
| 2 | 1 | 2025-12-09 | Nvidia | Beijing Bytedance Technology Co. Ltd. | 75000 | Approved, not shipped | China |
| 3 | 1 | 2025-12-22 | AMD | Beijing Zitiao Network Technology Co., Ltd., a wholly owned subsidiary of ByteDance | 75000 | Approved, not shipped | China |
| 4 | 1 | 2025-12-23 | Nvidia | Ubiquant Investment (Beijing) Co., Ltd. | 8660 | Approved, not shipped | China |
| 5 | 1 | 2025-12-19 | Nvidia | Tencent Technology (Shenzhen) Co. Ltd. | 75000 | Approved, not shipped | China |
| 6 | 1 | 2025-12-19 | Nvidia | Jingdong(JD) | 41300 | Approved, not shipped | China |
| 7 | 1 | 2025-12-21 | Nvidia | Beijing Didi Infinity Technology and Development Co. Ltd. | 24780 | Approved, not shipped | China |
| 8 | 1 | 2025-12-22 | AMD | Oriental Power Holdings Limited, a wholly owned subsidiary of Tencent Holdings Limited | 75000 | Approved, not shipped | China |
| 9 | 1 | 2025-12-24 | Nvidia | Shanghai Mihoyo Tianming Technology Co., Ltd. | 57810 | Approved, not shipped | China |
| 10 | 1 | 2025-12-27 | Nvidia | Shanghai Yovole Cloud Computing Co., Ltd. | 4250 | Approved, not shipped | China |
| 11 | 2 | 2025-12-28 | Nvidia | VNET Group Limited | 75000 | Approved, not shipped | China |
| 12 | 2 | 2025-12-30 | Nvidia | Li Auto Inc. | 8260 | Approved, not shipped | China |
| 13 | 2 | 2025-12-27 | Nvidia | Linkwise Digital Tech | 75000 | Approved, not shipped | China |
| 14 | 2 | 2026-04-16 | Nvidia | Nvidia | 8 | Approved, not shipped | China |
| 15 | 2 | 2026-03-16 | Nvidia | Tesla (Shanghai) | 4000 | Approved, not shipped | China |
| 16 | 2 | 2026-03-16 | Nvidia | BYD | 4000 | Approved, not shipped | China |
| 17 | 2 | 2026-03-16 | Nvidia | Shanghai Jiatang | 4000 | Approved, not shipped | China |
| 18 | 2 | 2026-03-16 | Nvidia | Great Wall Motor | 4800 | Approved, not shipped | China |
| 19 | 2 | 2026-03-10 | Nvidia | Baidu | 43000 | Approved, not shipped | China |
| 20 | 2 | 2026-03-09 | AMD | Kuaishou | 75000 | Approved, not shipped | China |
| 21 | 2 | 2026-03-09 | AMD | Beijing DiDi | 75000 | Approved, not shipped | China |
| 22 | 2 | 2025-12-23 | Nvidia | Alibaba | 10450 | RWA | China |
| 23 | 2 | 2026-03-09 | AMD | JD.Com | 75000 | RWA | China |
| 24 | 2 | 2026-03-09 | AMD | Huaxia | 75000 | RWA | China |
| 25 | 2 | 2026-02-06 | Nvidia | Alibaba Group | 610000 | RWA | China |
| 26 | 2 | 2025-12-11 | Nvidia | Bytedance System SDN BHD | 508000 | RWA | Malaysia |
| 27 | 3 | 2025-12-13 | Nvidia | PT Byteplus Technologies Indonesia | 203000 | RWA | Indonesia |
| 28 | 3 | 2025-12-15 | Nvidia | Alibaba Cloud | 50500 | RWA | Malaysia |
| 29 | 3 | 2025-12-15 | Nvidia | Alibaba Cloud | 203000 | RWA | Malaysia |
| 30 | 3 | 2025-12-19 | Nvidia | TikTok (System) Thailand Ltd. | 154000 | RWA | Thailand |
| 31 | 3 | 2026-03-09 | AMD | UCloud | 75000 | Rejected | China |
| 32 | 3 | 2026-03-09 | AMD | Kingsoft | 75000 | Submitted | China |
| 33 | 3 | 2026-03-16 | Nvidia | High-Flyer Asset Management (Zhejiang) Co., Ltd. | 75000 | Submitted | China |
| 34 | 3 | 2026-03-16 | Nvidia | Redbook Technology Limited | 40800 | Submitted | China |
| 35 | 3 | 2026-03-16 | Nvidia | Nio | 4800 | Submitted | China |
| 36 | 3 | 2026-03-17 | Nvidia | Geely | 2280 | Submitted | China |
| 37 | 3 | 2026-03-17 | Nvidia | Mingshi | 1160 | Submitted | China |
| 38 | 3 | 2026-03-17 | Nvidia | Syscloud | 2280 | Submitted | China |
| 39 | 3 | 2026-03-17 | Nvidia | Funde Holding | 75000 | Submitted | China |
| 40 | 3 | 2026-03-18 | Nvidia | Kuaishou | 40800 | Submitted | China |
| 41 | 3 | 2026-03-18 | Nvidia | Meituan | 75000 | Submitted | China |
| 42 | 3 | 2026-04-06 | Nvidia | New Century Lettall Data Service Co., Ltd. | 40800 | Submitted | China |
| 43 | 3 | 2026-04-14 | Nvidia | Chongqing Afari Intelligent Drive Co., Ltd. | 8160 | Submitted | China |
| 44 | 3 | 2026-04-14 | Nvidia | Shanghai Yanfu Investments, LLC | 8360 | Submitted | China |
| 45 | 4 | 2026-04-14 | Nvidia | Intelliture Technology (Beijing) Co., Ltd. | 4176 | Submitted | China |
| 46 | 4 | 2026-04-15 | Nvidia | Beijing Huapin Borui Network Technology Co., Ltd | 10200 | Submitted | China |
| 47 | 4 | 2026-04-06 | Nvidia | The Hong Kong University of Science and Technology, Clear Water Bay, Kowloon | 12240 | Submitted | China |
| 48 | 4 | 2026-04-06 | Nvidia | Guangzhou FCloud Technology Co. Ltd. | 41776 | Submitted | China |
| 49 | 4 | 2026-04-06 | Nvidia | Chiyi (Beijing) Technology Co., Ltd. | 8360 | Submitted | China |
| 50 | 4 | 2025-12-23 | Nvidia | Yi Tunnel Sandstar | 41300 | Submitted | China |
| 51 | 4 | 2026-01-05 | Semsotai USA | Sharetronic Data Technology Co, Ltd. | 150 | Submitted | China |
| 52 | 4 | 2026-01-23 | Semsotai USA | Sharetronic Data Technology Co, Ltd. | 32000 | Submitted | China |
| 53 | 4 | 2026-02-27 | Semsotai USA | Sharetronic Data Technology Co, Ltd. | 200 | Submitted | China |
| 54 | 4 | 2026-03-23 | Semsotai USA | Sharetronic Data Technology Co, Ltd. | 500 | Submitted | China |
