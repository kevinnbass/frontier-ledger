# Pay of the people OpenAI’s nonprofit lists

Table `openai-nonprofit-pay` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One person listed in a return of OpenAI’s nonprofit, with pay from it and from related organizations.

Note: The returns do not split pay between board service and other work.

- Rows: 36
- CSV: [openai-nonprofit-pay.csv](openai-nonprofit-pay.csv)
- Key: `pay_id`
- Shown on the site at: `#/analysis/openai-nonprofit-return`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| pay_id | id | Year and line of the list. |
| tax_year | year | Calendar year of the return. |
| person | string | Name of the person as the return gives it. |
| title | string | Title as filed. |
| board_until | date | Last day on the board, where the title gives one. |
| from_nonprofit_usd | usd | Reportable pay from the nonprofit. |
| from_related_usd | usd | Reportable pay from related organizations. |
| other_usd | usd | Estimated other pay, such as benefits and deferred pay. |
| hours_nonprofit | number | Average hours a week for the nonprofit, as the return gives them. |
| hours_related | number | Average hours a week for related organizations, as the return gives them. |
| return_url | url | The return, as the tax agency released it. |

## Rows

All 36 rows.

| pay_id | tax_year | person | title | board_until | from_nonprofit_usd | from_related_usd | other_usd | hours_nonprofit | hours_related | return_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2023-01 | 2023 | Chris Clark | Sec/Tres |  | 50000 | 325000 | 22354 | 10 | 30 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-02 | 2023 | Ilya Sutskever | Director |  | 0 | 300000 | 22201 | 5 | 35 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-03 | 2023 | Greg Brockman | Director |  | 0 | 65000 | 20184 | 5 | 35 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-04 | 2023 | Sam Altman | Dir/Pres/CEO |  | 0 | 64957 | 11044 | 5 | 35 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-05 | 2023 | Emmett Shear | CEO |  | 3720 | 0 | 0 | 40 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-06 | 2023 | Reid Hoffman | Director |  | 0 | 0 | 0 | 3 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-07 | 2023 | Shivon Zilis | Director |  | 0 | 0 | 0 | 3 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-08 | 2023 | Will Hurd | Director |  | 0 | 0 | 0 | 3 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-09 | 2023 | Adam D'Angelo | Director |  | 0 | 0 | 0 | 3 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-10 | 2023 | Bret Taylor | Director/Chair |  | 0 | 0 | 0 | 3 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-11 | 2023 | Lawrence Summers | Director |  | 0 | 0 | 0 | 3 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-12 | 2023 | Tasha McCauley | Director |  | 0 | 0 | 0 | 3 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-13 | 2023 | Helen Toner | Director |  | 0 | 0 | 0 | 3 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2024-01 | 2024 | Gregory Brockman | Dir/Pres (Former) |  | 0 | 240176 | 24013 | 0 | 40 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-02 | 2024 | Chris Clark | Treas/Sec |  | 12933 | 166484 | 36604 | 10 | 30 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-03 | 2024 | Lawrence Summers | Director |  | 0 | 143702 | 0 | 5 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-04 | 2024 | Adam D'Angelo | Director |  | 0 | 140000 | 0 | 5 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-05 | 2024 | Susan Desmond-Hellmann | Director |  | 0 | 140000 | 0 | 5 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-06 | 2024 | Bret Taylor | Director |  | 0 | 140000 | 0 | 5 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-07 | 2024 | Nicole Seligman | Director |  | 0 | 127500 | 0 | 5 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-08 | 2024 | Fidji Simo | Director |  | 0 | 127500 | 0 | 5 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-09 | 2024 | Ilya Sutskever | Director (Former) |  | 0 | 108149 | 11389 | 0 | 5 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-10 | 2024 | Sam Altman | Dir/Pres/CEO |  | 0 | 65638 | 48036 | 5 | 35 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-11 | 2024 | Paul Nakasone | Director |  | 0 | 99030 | 0 | 5 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-12 | 2024 | Zico Kolter | Director |  | 0 | 53494 | 0 | 5 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2025-01 | 2025 | BRET TAYLOR | DIRECTOR/CHAIR |  | 0 | 360000 | 0 | 6 | 1 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-02 | 2025 | SAM ALTMAN | DIR/PRES/CEO |  | 0 | 384431 | 43537 | 5 | 35 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-03 | 2025 | ADAM DANGELO | DIRECTOR |  | 0 | 360000 | 0 | 7.5 | 1 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-04 | 2025 | ADEBAYO OGUNLESI | DIRECTOR |  | 0 | 239286 | 0 | 5.5 | 1 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-05 | 2025 | FIDJI SIMO | DIRECTOR (UNTIL 5/12/25) | 2025-05-12 | 0 | 640982 | 11518 | 2.5 | 21 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-06 | 2025 | LAWRENCE SUMMERS | DIRECTOR (UNTIL 11/19/25) | 2025-11-19 | 0 | 360735 | 0 | 6 | 0.5 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-07 | 2025 | NICOLE SELIGMAN | DIRECTOR |  | 0 | 335285 | 0 | 9 | 1 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-08 | 2025 | PAUL NAKASONE | DIRECTOR |  | 0 | 339710 | 0 | 7 | 1 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-09 | 2025 | SUSAN DESMOND-HELLMANN | DIRECTOR |  | 0 | 361215 | 0 | 5.5 | 1 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-10 | 2025 | ZICO KOLTER | DIRECTOR |  | 0 | 361674 | 0 | 9 | 0 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-11 | 2025 | GREGORY BROCKMAN | DIR/PRES (FORMER) |  | 0 | 325785 | 23613 | 0 | 40 | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
