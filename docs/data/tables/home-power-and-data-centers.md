# Home power prices in states with many and with few data centers

Table `home-power-and-data-centers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of states and one first year.

Note: The same states are sorted in two ways. The rise is that of the middle state, not an average.

- Rows: 24
- CSV: [home-power-and-data-centers.csv](home-power-and-data-centers.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/home-power-prices-and-data-centers`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Group and first year. |
| start_year | year | First year compared; the second is always 2026. |
| group | string | Which states the row puts together. |
| sorted_by | string | Share of power or Number of data centers. |
| states | integer | States in the group. |
| middle_rise_pct | number | Rise of the home price in the middle state (median), in percent. |
| middle_rise_shown | string | The same in whole percent. |
| general_rise_shown | string | Rise of the consumer price index in the same time. |
| faster_than_prices | integer | States where the home price rose more than the index. |
| middle_commercial_shown | string | Change of the commercial use in the middle state (median). |
| members | list | The states of the group. |

## Rows

All 24 rows.

| row_id | start_year | group | sorted_by | states | middle_rise_pct | middle_rise_shown | general_rise_shown | faster_than_prices | middle_commercial_shown | members |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| share-high-2019 | 2019 | Data centers use over 5% of the state’s power | Share of power | 14 | 28.8 | 29% | 30% | 7 | +31% | Arizona \| Georgia \| Illinois \| Iowa \| Nebraska \| Nevada \| New Jersey \| North Dakota \| Oregon \| Texas \| Utah \| Virginia \| Washington \| Wyoming |
| share-low-2019 | 2019 | Data centers use 5% or less | Share of power | 34 | 35.1 | 35% | 30% | 25 | +3% | Alabama \| Arkansas \| California \| Colorado \| Connecticut \| Delaware \| Florida \| Idaho \| Indiana \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Minnesota \| Mississippi \| Missouri \| Montana \| New Hampshire \| New Mexico \| New York \| North Carolina \| Ohio \| Oklahoma \| Pennsylvania \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Vermont \| West Virginia \| Wisconsin |
| sites-most-2019 | 2019 | The states listed with the most data centers | Number of data centers | 16 | 40.9 | 41% | 30% | 13 | +5% | Arizona \| California \| Connecticut \| Florida \| Georgia \| Illinois \| Minnesota \| New Jersey \| New York \| North Carolina \| Ohio \| Oregon \| Pennsylvania \| Texas \| Virginia \| Washington |
| sites-other-2019 | 2019 | All other states | Number of data centers | 34 | 32.3 | 32% | 30% | 20 | +3% | Alabama \| Alaska \| Arkansas \| Colorado \| Delaware \| Hawaii \| Idaho \| Indiana \| Iowa \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Mississippi \| Missouri \| Montana \| Nebraska \| Nevada \| New Hampshire \| New Mexico \| North Dakota \| Oklahoma \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Utah \| Vermont \| West Virginia \| Wisconsin \| Wyoming |
| share-high-2020 | 2020 | Data centers use over 5% of the state’s power | Share of power | 14 | 27.6 | 28% | 28% | 7 | +37% | Arizona \| Georgia \| Illinois \| Iowa \| Nebraska \| Nevada \| New Jersey \| North Dakota \| Oregon \| Texas \| Utah \| Virginia \| Washington \| Wyoming |
| share-low-2020 | 2020 | Data centers use 5% or less | Share of power | 34 | 33.6 | 34% | 28% | 24 | +9% | Alabama \| Arkansas \| California \| Colorado \| Connecticut \| Delaware \| Florida \| Idaho \| Indiana \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Minnesota \| Mississippi \| Missouri \| Montana \| New Hampshire \| New Mexico \| New York \| North Carolina \| Ohio \| Oklahoma \| Pennsylvania \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Vermont \| West Virginia \| Wisconsin |
| sites-most-2020 | 2020 | The states listed with the most data centers | Number of data centers | 16 | 39.0 | 39% | 28% | 13 | +13% | Arizona \| California \| Connecticut \| Florida \| Georgia \| Illinois \| Minnesota \| New Jersey \| New York \| North Carolina \| Ohio \| Oregon \| Pennsylvania \| Texas \| Virginia \| Washington |
| sites-other-2020 | 2020 | All other states | Number of data centers | 34 | 30.9 | 31% | 28% | 19 | +10% | Alabama \| Alaska \| Arkansas \| Colorado \| Delaware \| Hawaii \| Idaho \| Indiana \| Iowa \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Mississippi \| Missouri \| Montana \| Nebraska \| Nevada \| New Hampshire \| New Mexico \| North Dakota \| Oklahoma \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Utah \| Vermont \| West Virginia \| Wisconsin \| Wyoming |
| share-high-2021 | 2021 | Data centers use over 5% of the state’s power | Share of power | 14 | 25.9 | 26% | 24% | 9 | +31% | Arizona \| Georgia \| Illinois \| Iowa \| Nebraska \| Nevada \| New Jersey \| North Dakota \| Oregon \| Texas \| Utah \| Virginia \| Washington \| Wyoming |
| share-low-2021 | 2021 | Data centers use 5% or less | Share of power | 34 | 28.8 | 29% | 24% | 27 | +7% | Alabama \| Arkansas \| California \| Colorado \| Connecticut \| Delaware \| Florida \| Idaho \| Indiana \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Minnesota \| Mississippi \| Missouri \| Montana \| New Hampshire \| New Mexico \| New York \| North Carolina \| Ohio \| Oklahoma \| Pennsylvania \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Vermont \| West Virginia \| Wisconsin |
| sites-most-2021 | 2021 | The states listed with the most data centers | Number of data centers | 16 | 39.3 | 39% | 24% | 13 | +9% | Arizona \| California \| Connecticut \| Florida \| Georgia \| Illinois \| Minnesota \| New Jersey \| New York \| North Carolina \| Ohio \| Oregon \| Pennsylvania \| Texas \| Virginia \| Washington |
| sites-other-2021 | 2021 | All other states | Number of data centers | 34 | 25.9 | 26% | 24% | 24 | +8% | Alabama \| Alaska \| Arkansas \| Colorado \| Delaware \| Hawaii \| Idaho \| Indiana \| Iowa \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Mississippi \| Missouri \| Montana \| Nebraska \| Nevada \| New Hampshire \| New Mexico \| North Dakota \| Oklahoma \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Utah \| Vermont \| West Virginia \| Wisconsin \| Wyoming |
| share-high-2022 | 2022 | Data centers use over 5% of the state’s power | Share of power | 14 | 20.2 | 20% | 14% | 10 | +24% | Arizona \| Georgia \| Illinois \| Iowa \| Nebraska \| Nevada \| New Jersey \| North Dakota \| Oregon \| Texas \| Utah \| Virginia \| Washington \| Wyoming |
| share-low-2022 | 2022 | Data centers use 5% or less | Share of power | 34 | 19.8 | 20% | 14% | 24 | +5% | Alabama \| Arkansas \| California \| Colorado \| Connecticut \| Delaware \| Florida \| Idaho \| Indiana \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Minnesota \| Mississippi \| Missouri \| Montana \| New Hampshire \| New Mexico \| New York \| North Carolina \| Ohio \| Oklahoma \| Pennsylvania \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Vermont \| West Virginia \| Wisconsin |
| sites-most-2022 | 2022 | The states listed with the most data centers | Number of data centers | 16 | 27.7 | 28% | 14% | 13 | +8% | Arizona \| California \| Connecticut \| Florida \| Georgia \| Illinois \| Minnesota \| New Jersey \| New York \| North Carolina \| Ohio \| Oregon \| Pennsylvania \| Texas \| Virginia \| Washington |
| sites-other-2022 | 2022 | All other states | Number of data centers | 34 | 18.8 | 19% | 14% | 22 | +5% | Alabama \| Alaska \| Arkansas \| Colorado \| Delaware \| Hawaii \| Idaho \| Indiana \| Iowa \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Mississippi \| Missouri \| Montana \| Nebraska \| Nevada \| New Hampshire \| New Mexico \| North Dakota \| Oklahoma \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Utah \| Vermont \| West Virginia \| Wisconsin \| Wyoming |
| share-high-2023 | 2023 | Data centers use over 5% of the state’s power | Share of power | 14 | 16.8 | 17% | 9% | 12 | +18% | Arizona \| Georgia \| Illinois \| Iowa \| Nebraska \| Nevada \| New Jersey \| North Dakota \| Oregon \| Texas \| Utah \| Virginia \| Washington \| Wyoming |
| share-low-2023 | 2023 | Data centers use 5% or less | Share of power | 34 | 13.4 | 13% | 9% | 30 | +4% | Alabama \| Arkansas \| California \| Colorado \| Connecticut \| Delaware \| Florida \| Idaho \| Indiana \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Minnesota \| Mississippi \| Missouri \| Montana \| New Hampshire \| New Mexico \| New York \| North Carolina \| Ohio \| Oklahoma \| Pennsylvania \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Vermont \| West Virginia \| Wisconsin |
| sites-most-2023 | 2023 | The states listed with the most data centers | Number of data centers | 16 | 17.2 | 17% | 9% | 14 | +9% | Arizona \| California \| Connecticut \| Florida \| Georgia \| Illinois \| Minnesota \| New Jersey \| New York \| North Carolina \| Ohio \| Oregon \| Pennsylvania \| Texas \| Virginia \| Washington |
| sites-other-2023 | 2023 | All other states | Number of data centers | 34 | 13.5 | 14% | 9% | 29 | +5% | Alabama \| Alaska \| Arkansas \| Colorado \| Delaware \| Hawaii \| Idaho \| Indiana \| Iowa \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Mississippi \| Missouri \| Montana \| Nebraska \| Nevada \| New Hampshire \| New Mexico \| North Dakota \| Oklahoma \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Utah \| Vermont \| West Virginia \| Wisconsin \| Wyoming |
| share-high-2024 | 2024 | Data centers use over 5% of the state’s power | Share of power | 14 | 9.5 | 10% | 6% | 12 | +12% | Arizona \| Georgia \| Illinois \| Iowa \| Nebraska \| Nevada \| New Jersey \| North Dakota \| Oregon \| Texas \| Utah \| Virginia \| Washington \| Wyoming |
| share-low-2024 | 2024 | Data centers use 5% or less | Share of power | 34 | 11.1 | 11% | 6% | 28 | +4% | Alabama \| Arkansas \| California \| Colorado \| Connecticut \| Delaware \| Florida \| Idaho \| Indiana \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Minnesota \| Mississippi \| Missouri \| Montana \| New Hampshire \| New Mexico \| New York \| North Carolina \| Ohio \| Oklahoma \| Pennsylvania \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Vermont \| West Virginia \| Wisconsin |
| sites-most-2024 | 2024 | The states listed with the most data centers | Number of data centers | 16 | 8.8 | 9% | 6% | 12 | +5% | Arizona \| California \| Connecticut \| Florida \| Georgia \| Illinois \| Minnesota \| New Jersey \| New York \| North Carolina \| Ohio \| Oregon \| Pennsylvania \| Texas \| Virginia \| Washington |
| sites-other-2024 | 2024 | All other states | Number of data centers | 34 | 10.5 | 11% | 6% | 30 | +4% | Alabama \| Alaska \| Arkansas \| Colorado \| Delaware \| Hawaii \| Idaho \| Indiana \| Iowa \| Kansas \| Kentucky \| Louisiana \| Maine \| Maryland \| Massachusetts \| Michigan \| Mississippi \| Missouri \| Montana \| Nebraska \| Nevada \| New Hampshire \| New Mexico \| North Dakota \| Oklahoma \| Rhode Island \| South Carolina \| South Dakota \| Tennessee \| Utah \| Vermont \| West Virginia \| Wisconsin \| Wyoming |
