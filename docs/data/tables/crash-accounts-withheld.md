# Crash accounts withheld as business information

Table `crash-accounts-withheld` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company and one kind of system.

Note: Counts reports, not crashes. The agency’s mark does not mean that it has ruled on the company’s claim.

- Rows: 84
- CSV: [crash-accounts-withheld.csv](crash-accounts-withheld.csv)
- Key: `system_company`
- Shown on the site at: `#/analysis/driverless-car-crash-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| system_company | id | Kind of system and company. |
| system | string | Driver assistance: a person must watch the road at all times. Driverless: the system does the whole task of driving. |
| company | string | Company that sent the reports. Two companies can report one crash. |
| reports | integer | Reports, each counted once in its newest version in these files. |
| withheld | integer | Reports in which the whole account of the crash is withheld as confidential business information, also where words that tell nothing of the crash are left. |
| part_withheld | integer | Reports in which a part of the account is withheld so, be it a sentence or only a reference number. |
| given | integer | Reports with a text and nothing in it withheld as business information. A few only point to another report. |
| no_text | integer | Reports with an empty account. |
| withheld_earlier_given_now | integer | Reports whose account was once wholly withheld in an earlier version and is not in the newest. |
| reports_new_rule | integer | Of the reports, those in the file for the rule since June 16, 2025. |
| withheld_new_rule | integer | Of these, with the whole account withheld. |
| marked_death | integer | Reports that mark a death. |
| injury_not_known | integer | Reports that say injuries are not known, or leave the field empty. |
| received_through | date | Last day on which the agency received a report in these files. |

## Rows

All 84 rows.

| system_company | system | company | reports | withheld | part_withheld | given | no_text | withheld_earlier_given_now | reports_new_rule | withheld_new_rule | marked_death | injury_not_known | received_through |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Driver assistance: Tesla | Driver assistance | Tesla | 4988 | 4987 | 0 | 0 | 1 | 0 | 2739 | 2738 | 70 | 4704 | 2026-11-16 |
| Driver assistance: General Motors | Driver assistance | General Motors | 192 | 0 | 0 | 192 | 0 | 0 | 146 | 0 | 3 | 91 | 2026-11-16 |
| Driver assistance: Honda | Driver assistance | Honda | 120 | 0 | 1 | 119 | 0 | 0 | 7 | 0 | 1 | 33 | 2026-11-16 |
| Driver assistance: Ford | Driver assistance | Ford | 84 | 5 | 1 | 78 | 0 | 0 | 54 | 0 | 3 | 40 | 2026-11-16 |
| Driver assistance: Subaru | Driver assistance | Subaru | 69 | 21 | 40 | 8 | 0 | 44 | 20 | 8 | 1 | 1 | 2026-11-16 |
| Driver assistance: Toyota | Driver assistance | Toyota | 40 | 0 | 3 | 37 | 0 | 0 | 10 | 0 | 0 | 24 | 2026-11-16 |
| Driver assistance: BMW | Driver assistance | BMW | 35 | 33 | 2 | 0 | 0 | 0 | 14 | 14 | 0 | 2 | 2026-11-16 |
| Driver assistance: Kia | Driver assistance | Kia | 27 | 0 | 7 | 20 | 0 | 0 | 14 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Hyundai | Driver assistance | Hyundai | 23 | 0 | 0 | 23 | 0 | 0 | 12 | 0 | 0 | 10 | 2026-11-16 |
| Driver assistance: Nissan | Driver assistance | Nissan | 22 | 0 | 0 | 22 | 0 | 0 | 8 | 0 | 1 | 11 | 2026-11-16 |
| Driver assistance: Mercedes-Benz | Driver assistance | Mercedes-Benz | 21 | 0 | 8 | 13 | 0 | 3 | 8 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Rivian | Driver assistance | Rivian | 21 | 0 | 0 | 21 | 0 | 0 | 5 | 0 | 0 | 9 | 2026-11-16 |
| Driver assistance: Lucid | Driver assistance | Lucid | 13 | 13 | 0 | 0 | 0 | 0 | 4 | 4 | 0 | 8 | 2026-11-16 |
| Driver assistance: Chrysler | Driver assistance | Chrysler | 8 | 8 | 0 | 0 | 0 | 0 | 4 | 4 | 0 | 1 | 2026-11-16 |
| Driver assistance: Daimler Trucks | Driver assistance | Daimler Trucks | 8 | 0 | 7 | 1 | 0 | 0 | 3 | 0 | 0 | 2 | 2026-11-16 |
| Driver assistance: Volkswagen | Driver assistance | Volkswagen | 8 | 0 | 1 | 7 | 0 | 0 | 1 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: comma.ai | Driver assistance | comma.ai | 8 | 0 | 0 | 8 | 0 | 0 | 8 | 0 | 1 | 5 | 2026-11-16 |
| Driver assistance: Nvidia | Driver assistance | Nvidia | 5 | 0 | 0 | 5 | 0 | 0 | 3 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Volvo | Driver assistance | Volvo | 4 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 0 | 1 | 2026-11-16 |
| Driver assistance: Aptiv | Driver assistance | Aptiv | 3 | 1 | 0 | 2 | 0 | 0 | 0 | 0 | 1 | 1 | 2026-11-16 |
| Driver assistance: Navistar | Driver assistance | Navistar | 3 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 2 | 2026-11-16 |
| Driver assistance: Mobileye | Driver assistance | Mobileye | 2 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 2026-11-16 |
| Driver assistance: Latitude AI | Driver assistance | Latitude AI | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Maserati | Driver assistance | Maserati | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Mazda | Driver assistance | Mazda | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Nuro | Driver assistance | Nuro | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Polestar | Driver assistance | Polestar | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Pony.ai | Driver assistance | Pony.ai | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Porsche | Driver assistance | Porsche | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: VinFast | Driver assistance | VinFast | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Waymo | Driver assistance | Waymo | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 2026-11-16 |
| Driver assistance: Wayve | Driver assistance | Wayve | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Waymo | Driverless | Waymo | 2724 | 0 | 117 | 2607 | 0 | 1 | 1608 | 0 | 3 | 40 | 2026-11-16 |
| Driverless: Zoox | Driverless | Zoox | 193 | 0 | 2 | 191 | 0 | 0 | 99 | 0 | 0 | 11 | 2026-11-16 |
| Driverless: Cruise | Driverless | Cruise | 155 | 1 | 143 | 11 | 0 | 0 | 0 | 0 | 0 | 5 | 2026-11-16 |
| Driverless: General Motors | Driverless | General Motors | 149 | 0 | 0 | 149 | 0 | 0 | 0 | 0 | 0 | 6 | 2026-11-16 |
| Driverless: Transdev | Driverless | Transdev | 140 | 1 | 5 | 134 | 0 | 0 | 0 | 0 | 0 | 5 | 2026-11-16 |
| Driverless: Avride | Driverless | Avride | 94 | 0 | 0 | 94 | 0 | 0 | 91 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Tesla | Driverless | Tesla | 66 | 0 | 0 | 66 | 0 | 15 | 66 | 0 | 0 | 2 | 2026-11-16 |
| Driverless: May Mobility | Driverless | May Mobility | 51 | 0 | 0 | 51 | 0 | 0 | 23 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Motional | Driverless | Motional | 30 | 0 | 14 | 16 | 0 | 0 | 16 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Aurora | Driverless | Aurora | 26 | 0 | 0 | 26 | 0 | 0 | 9 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Paccar | Driverless | Paccar | 21 | 0 | 0 | 21 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Argo AI | Driverless | Argo AI | 20 | 10 | 7 | 3 | 0 | 1 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Ford | Driverless | Ford | 17 | 8 | 7 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Nuro | Driverless | Nuro | 17 | 0 | 0 | 17 | 0 | 0 | 9 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Beep | Driverless | Beep | 14 | 0 | 1 | 13 | 0 | 0 | 4 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Hyundai | Driverless | Hyundai | 14 | 1 | 6 | 7 | 0 | 0 | 1 | 1 | 0 | 0 | 2026-11-16 |
| Driverless: WeRide | Driverless | WeRide | 13 | 0 | 0 | 13 | 0 | 0 | 1 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Kodiak | Driverless | Kodiak | 8 | 0 | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Pony.ai | Driverless | Pony.ai | 8 | 0 | 0 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Mercedes-Benz | Driverless | Mercedes-Benz | 7 | 1 | 0 | 6 | 0 | 2 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Toyota | Driverless | Toyota | 7 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: EasyMile | Driverless | EasyMile | 5 | 4 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Mobileye | Driverless | Mobileye | 5 | 0 | 4 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Moia | Driverless | Moia | 5 | 0 | 0 | 5 | 0 | 0 | 5 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Volkswagen | Driverless | Volkswagen | 5 | 0 | 1 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Gatik | Driverless | Gatik | 4 | 0 | 0 | 4 | 0 | 0 | 4 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Torc | Driverless | Torc | 4 | 0 | 4 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Apollo (Baidu) | Driverless | Apollo (Baidu) | 3 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Apple | Driverless | Apple | 3 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Daimler Trucks | Driverless | Daimler Trucks | 3 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: PlusAI | Driverless | PlusAI | 3 | 0 | 1 | 2 | 0 | 0 | 2 | 0 | 0 | 1 | 2026-11-16 |
| Driverless: Stack AV | Driverless | Stack AV | 3 | 0 | 2 | 1 | 0 | 0 | 3 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: VinFast | Driverless | VinFast | 3 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Waabi | Driverless | Waabi | 3 | 0 | 3 | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Ghost Autonomy | Driverless | Ghost Autonomy | 2 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Navistar | Driverless | Navistar | 2 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 2026-11-16 |
| Driverless: Nvidia | Driverless | Nvidia | 2 | 0 | 0 | 2 | 0 | 1 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Oxbotica | Driverless | Oxbotica | 2 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Robotic Research | Driverless | Robotic Research | 2 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Ambarella | Driverless | Ambarella | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: AutoX | Driverless | AutoX | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Bosch | Driverless | Bosch | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Bot Auto | Driverless | Bot Auto | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Chrysler | Driverless | Chrysler | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: First Transit | Driverless | First Transit | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Kia | Driverless | Kia | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Local Motors | Driverless | Local Motors | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Lucid | Driverless | Lucid | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 2026-11-16 |
| Driverless: Navya | Driverless | Navya | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Ohmio | Driverless | Ohmio | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: TuSimple | Driverless | TuSimple | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
| Driverless: Volvo | Driverless | Volvo | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2026-11-16 |
