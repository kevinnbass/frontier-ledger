# Long House bills compared with the act

Table `frontier-act-wording-baseline` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One long House bill sent to the Energy and Commerce Committee, with the eight-word runs it shares with the FRONTIER Act.

Note: Bills with at least 5,000 different eight-word runs, as introduced in the 119th Congress.

- Rows: 143
- CSV: [frontier-act-wording-baseline.csv](frontier-act-wording-baseline.csv)
- Key: `measure_id`
- Shown on the site at: `#/analysis/frontier-act-shared-wording`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| measure_id | id | Congress and bill, such as us-119-HR1768. |
| bill | string | Number of the bill. |
| title | string | Short title, or the start of the official title where there is none. |
| introduced | date | Day of introduction. |
| sequences | integer | Different runs of eight words in a row in this text. |
| shared_with_act | integer | Runs that also stand in the FRONTIER Act. |
| share_percent | number | Percent of the act’s eight-word runs that also stand in this bill. |
| share | string | The same share with its percent sign, for display. |
| url | url | Text of the bill as introduced. |

## Rows

All 143 rows.

| measure_id | bill | title | introduced | sequences | shared_with_act | share_percent | share | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-HR1768 | H.R. 1768 | Lower Costs for Everyday Americans Act | 2025-03-03 | 75159 | 98 | 0.93 | 0.93% | https://www.govinfo.gov/content/pkg/BILLS-119hr1768ih/html/BILLS-119hr1768ih.htm |
| us-119-HR9877 | H.R. 9877 | Health Equity and Accountability Act of 2026 | 2026-07-22 | 238986 | 94 | 0.89 | 0.89% | https://www.govinfo.gov/content/pkg/BILLS-119hr9877ih/html/BILLS-119hr9877ih.htm |
| us-119-HR7977 | H.R. 7977 | Energy Bills Relief Act | 2026-03-18 | 52787 | 61 | 0.58 | 0.58% | https://www.govinfo.gov/content/pkg/BILLS-119hr7977ih/html/BILLS-119hr7977ih.htm |
| us-119-HR7757 | H.R. 7757 | Kids Internet and Digital Safety Act | 2026-03-03 | 10270 | 60 | 0.57 | 0.57% | https://www.govinfo.gov/content/pkg/BILLS-119hr7757ih/html/BILLS-119hr7757ih.htm |
| us-119-HR8840 | H.R. 8840 | Fair Care Act of 2026 | 2026-05-14 | 61209 | 55 | 0.52 | 0.52% | https://www.govinfo.gov/content/pkg/BILLS-119hr8840ih/html/BILLS-119hr8840ih.htm |
| us-119-HR6337 | H.R. 6337 | Renewing Opportunity in the American Dream to Housing Act of 2025 | 2025-12-01 | 40222 | 53 | 0.50 | 0.50% | https://www.govinfo.gov/content/pkg/BILLS-119hr6337ih/html/BILLS-119hr6337ih.htm |
| us-119-HR10061 | H.R. 10061 | Wildfire Response and Readiness Act | 2026-08-06 | 31276 | 52 | 0.49 | 0.49% | https://www.govinfo.gov/content/pkg/BILLS-119hr10061ih/html/BILLS-119hr10061ih.htm |
| us-119-HR8014 | H.R. 8014 | Online Privacy Act of 2026 | 2026-03-19 | 22058 | 52 | 0.49 | 0.49% | https://www.govinfo.gov/content/pkg/BILLS-119hr8014ih/html/BILLS-119hr8014ih.htm |
| us-119-HR11424 | H.R. 11424 | Sam Graves Water Resources Development Act of 2026 | 2026-12-15 | 67015 | 47 | 0.44 | 0.44% | https://www.govinfo.gov/content/pkg/BILLS-119hr11424ih/html/BILLS-119hr11424ih.htm |
| us-119-HR8516 | H.R. 8516 | American Leadership in AI Act | 2026-04-27 | 23524 | 47 | 0.44 | 0.44% | https://www.govinfo.gov/content/pkg/BILLS-119hr8516ih/html/BILLS-119hr8516ih.htm |
| us-119-HR8413 | H.R. 8413 | Securing and Establishing Consumer Uniform Rights and Enforcement over Data Act | 2026-04-21 | 9429 | 46 | 0.44 | 0.44% | https://www.govinfo.gov/content/pkg/BILLS-119hr8413ih/html/BILLS-119hr8413ih.htm |
| us-119-HR10421 | H.R. 10421 | Transforming Education for the Future Act | 2026-09-16 | 56540 | 45 | 0.43 | 0.43% | https://www.govinfo.gov/content/pkg/BILLS-119hr10421ih/html/BILLS-119hr10421ih.htm |
| us-119-HR5301 | H.R. 5301 | Promoting Innovation in Pipeline Efficiency and Safety Act of 2025 | 2025-09-11 | 13509 | 44 | 0.42 | 0.42% | https://www.govinfo.gov/content/pkg/BILLS-119hr5301ih/html/BILLS-119hr5301ih.htm |
| us-119-HR6356 | H.R. 6356 | Artificial Intelligence Civil Rights Act of 2025 | 2025-12-02 | 9521 | 43 | 0.41 | 0.41% | https://www.govinfo.gov/content/pkg/BILLS-119hr6356ih/html/BILLS-119hr6356ih.htm |
| us-119-HR11321 | H.R. 11321 | Health Care Extenders and Improvement Act | 2026-12-10 | 41747 | 42 | 0.40 | 0.40% | https://www.govinfo.gov/content/pkg/BILLS-119hr11321ih/html/BILLS-119hr11321ih.htm |
| us-119-HR3816 | H.R. 3816 | Weather Research and Forecasting Innovation Reauthorization Act of 2025 | 2025-06-06 | 32569 | 42 | 0.40 | 0.40% | https://www.govinfo.gov/content/pkg/BILLS-119hr3816ih/html/BILLS-119hr3816ih.htm |
| us-119-HR3151 | H.R. 3151 | Shipbuilding and Harbor Infrastructure for Prosperity and Security for America Act of 2025 | 2025-05-01 | 42398 | 41 | 0.39 | 0.39% | https://www.govinfo.gov/content/pkg/BILLS-119hr3151ih/html/BILLS-119hr3151ih.htm |
| us-119-HR7329 | H.R. 7329 | Fighting for Reliable Energy and Ending Doubt for Open Markets Act | 2026-02-03 | 10350 | 39 | 0.37 | 0.37% | https://www.govinfo.gov/content/pkg/BILLS-119hr7329ih/html/BILLS-119hr7329ih.htm |
| us-119-HR8016 | H.R. 8016 | Forever Chemical Regulation and Accountability Act of 2026 | 2026-03-19 | 12949 | 39 | 0.37 | 0.37% | https://www.govinfo.gov/content/pkg/BILLS-119hr8016ih/html/BILLS-119hr8016ih.htm |
| us-119-HR11170 | H.R. 11170 | Protect College Sports Act of 2026 | 2026-11-30 | 24284 | 37 | 0.35 | 0.35% | https://www.govinfo.gov/content/pkg/BILLS-119hr11170ih/html/BILLS-119hr11170ih.htm |
| us-119-HR8078 | H.R. 8078 | Voter Empowerment Act of 2026 | 2026-03-25 | 36538 | 37 | 0.35 | 0.35% | https://www.govinfo.gov/content/pkg/BILLS-119hr8078ih/html/BILLS-119hr8078ih.htm |
| us-119-HR8308 | H.R. 8308 | Create Expedited Reviews to Transform American Infrastructure Now Act | 2026-04-15 | 5634 | 37 | 0.35 | 0.35% | https://www.govinfo.gov/content/pkg/BILLS-119hr8308ih/html/BILLS-119hr8308ih.htm |
| us-119-HR9211 | H.R. 9211 | Jewish American Security Act | 2026-06-09 | 5523 | 36 | 0.34 | 0.34% | https://www.govinfo.gov/content/pkg/BILLS-119hr9211ih/html/BILLS-119hr9211ih.htm |
| us-119-HR10857 | H.R. 10857 | Faster Clinical Trials Act | 2026-10-22 | 14111 | 35 | 0.33 | 0.33% | https://www.govinfo.gov/content/pkg/BILLS-119hr10857ih/html/BILLS-119hr10857ih.htm |
| us-119-HR7973 | H.R. 7973 | Momnibus Act | 2026-03-18 | 19731 | 35 | 0.33 | 0.33% | https://www.govinfo.gov/content/pkg/BILLS-119hr7973ih/html/BILLS-119hr7973ih.htm |
| us-119-HR11355 | H.R. 11355 | Raúl M. Grijalva and A. Donald McEachin Environmental Justice For All Act | 2026-12-10 | 17226 | 34 | 0.32 | 0.32% | https://www.govinfo.gov/content/pkg/BILLS-119hr11355ih/html/BILLS-119hr11355ih.htm |
| us-119-HR8541 | H.R. 8541 | Long-Term Care Workforce Support Act | 2026-04-28 | 41294 | 32 | 0.30 | 0.30% | https://www.govinfo.gov/content/pkg/BILLS-119hr8541ih/html/BILLS-119hr8541ih.htm |
| us-119-HR10015 | H.R. 10015 | Great American Healthcare Act | 2026-08-03 | 17533 | 31 | 0.29 | 0.29% | https://www.govinfo.gov/content/pkg/BILLS-119hr10015ih/html/BILLS-119hr10015ih.htm |
| us-119-HR11300 | H.R. 11300 | Horse Protection Improvement Act of 2026 | 2026-12-09 | 7147 | 31 | 0.29 | 0.29% | https://www.govinfo.gov/content/pkg/BILLS-119hr11300ih/html/BILLS-119hr11300ih.htm |
| us-119-HR1864 | H.R. 1864 | Risky Research Review Act | 2025-03-05 | 6406 | 31 | 0.29 | 0.29% | https://www.govinfo.gov/content/pkg/BILLS-119hr1864ih/html/BILLS-119hr1864ih.htm |
| us-119-HR5361 | H.R. 5361 | George Floyd Justice in Policing Act of 2025 | 2025-09-15 | 19168 | 31 | 0.29 | 0.29% | https://www.govinfo.gov/content/pkg/BILLS-119hr5361ih/html/BILLS-119hr5361ih.htm |
| us-119-HR8324 | H.R. 8324 | Great American Healthcare Plan | 2026-04-16 | 16892 | 31 | 0.29 | 0.29% | https://www.govinfo.gov/content/pkg/BILLS-119hr8324ih/html/BILLS-119hr8324ih.htm |
| us-119-HR185 | H.R. 185 | Responsible Legislating Act | 2025-01-03 | 25991 | 29 | 0.27 | 0.27% | https://www.govinfo.gov/content/pkg/BILLS-119hr185ih/html/BILLS-119hr185ih.htm |
| us-119-HR1923 | H.R. 1923 | Modernizing Wildfire Safety and Prevention Act of 2025 | 2025-03-06 | 7230 | 29 | 0.27 | 0.27% | https://www.govinfo.gov/content/pkg/BILLS-119hr1923ih/html/BILLS-119hr1923ih.htm |
| us-119-HR7314 | H.R. 7314 | Advancing Commonsense Policies Act | 2026-02-02 | 25992 | 29 | 0.27 | 0.27% | https://www.govinfo.gov/content/pkg/BILLS-119hr7314ih/html/BILLS-119hr7314ih.htm |
| us-119-HR7315 | H.R. 7315 | Advancing Policy Priorities Act | 2026-02-02 | 25992 | 29 | 0.27 | 0.27% | https://www.govinfo.gov/content/pkg/BILLS-119hr7315ih/html/BILLS-119hr7315ih.htm |
| us-119-HR9137 | H.R. 9137 | Protect College Sports Act of 2026 | 2026-06-04 | 14776 | 29 | 0.27 | 0.27% | https://www.govinfo.gov/content/pkg/BILLS-119hr9137ih/html/BILLS-119hr9137ih.htm |
| us-119-HR11546 | H.R. 11546 | Comprehensive Addiction Resources Emergency Act of 2026 | 2026-12-17 | 17259 | 28 | 0.26 | 0.26% | https://www.govinfo.gov/content/pkg/BILLS-119hr11546ih/html/BILLS-119hr11546ih.htm |
| us-119-HR3077 | H.R. 3077 | Agriculture Resilience Act of 2025 | 2025-04-29 | 28145 | 28 | 0.26 | 0.26% | https://www.govinfo.gov/content/pkg/BILLS-119hr3077ih/html/BILLS-119hr3077ih.htm |
| us-119-HR5220 | H.R. 5220 | Congressional Power of the Purse Act | 2025-09-09 | 8090 | 28 | 0.26 | 0.26% | https://www.govinfo.gov/content/pkg/BILLS-119hr5220ih/html/BILLS-119hr5220ih.htm |
| us-119-HR10906 | H.R. 10906 | Strong American Wood Act | 2026-10-22 | 7862 | 27 | 0.26 | 0.26% | https://www.govinfo.gov/content/pkg/BILLS-119hr10906ih/html/BILLS-119hr10906ih.htm |
| us-119-HR11101 | H.R. 11101 | Climate Resilience Workforce Act | 2026-11-19 | 18163 | 27 | 0.26 | 0.26% | https://www.govinfo.gov/content/pkg/BILLS-119hr11101ih/html/BILLS-119hr11101ih.htm |
| us-119-HR11602 | H.R. 11602 | Gun Violence Prevention and Community Safety Act of 2026 | 2026-12-21 | 32644 | 26 | 0.25 | 0.25% | https://www.govinfo.gov/content/pkg/BILLS-119hr11602ih/html/BILLS-119hr11602ih.htm |
| us-119-HR4856 | H.R. 4856 | Revitalizing America’s Housing Act | 2025-08-01 | 16183 | 26 | 0.25 | 0.25% | https://www.govinfo.gov/content/pkg/BILLS-119hr4856ih/html/BILLS-119hr4856ih.htm |
| us-119-HR9599 | H.R. 9599 | Strengthening the Exercise of Controls and Upgrading Requirements for Efficiency in 340B A | 2026-07-06 | 18742 | 26 | 0.25 | 0.25% | https://www.govinfo.gov/content/pkg/BILLS-119hr9599ih/html/BILLS-119hr9599ih.htm |
| us-119-HR1915 | H.R. 1915 | Stop the Cartels Act | 2025-03-06 | 5608 | 25 | 0.24 | 0.24% | https://www.govinfo.gov/content/pkg/BILLS-119hr1915ih/html/BILLS-119hr1915ih.htm |
| us-119-HR5537 | H.R. 5537 | Pipeline Accountability Act of 2025 | 2025-09-19 | 6844 | 25 | 0.24 | 0.24% | https://www.govinfo.gov/content/pkg/BILLS-119hr5537ih/html/BILLS-119hr5537ih.htm |
| us-119-HR5582 | H.R. 5582 | Patients Deserve Price Tags Act | 2025-09-26 | 10347 | 25 | 0.24 | 0.24% | https://www.govinfo.gov/content/pkg/BILLS-119hr5582ih/html/BILLS-119hr5582ih.htm |
| us-119-HR9830 | H.R. 9830 | Lawful Hemp Protection Act | 2026-07-22 | 8079 | 25 | 0.24 | 0.24% | https://www.govinfo.gov/content/pkg/BILLS-119hr9830ih/html/BILLS-119hr9830ih.htm |
| us-119-HR5442 | H.R. 5442 | Inspired to Serve Act of 2025 | 2025-09-17 | 28656 | 24 | 0.23 | 0.23% | https://www.govinfo.gov/content/pkg/BILLS-119hr5442ih/html/BILLS-119hr5442ih.htm |
| us-119-HR3001 | H.R. 3001 | Modernizing America with Rebuilding to Kickstart the Economy of the Twenty-first Century w | 2025-04-24 | 16029 | 23 | 0.22 | 0.22% | https://www.govinfo.gov/content/pkg/BILLS-119hr3001ih/html/BILLS-119hr3001ih.htm |
| us-119-HR5827 | H.R. 5827 | Modernizing America with Rebuilding to Kickstart the Economy of the Twenty-first Century w | 2025-10-24 | 16025 | 23 | 0.22 | 0.22% | https://www.govinfo.gov/content/pkg/BILLS-119hr5827ih/html/BILLS-119hr5827ih.htm |
| us-119-HR6636 | H.R. 6636 | To advance sensible priorities. | 2025-12-11 | 18964 | 23 | 0.22 | 0.22% | https://www.govinfo.gov/content/pkg/BILLS-119hr6636ih/html/BILLS-119hr6636ih.htm |
| us-119-HR9959 | H.R. 9959 | Green New Deal for Public Schools Act | 2026-07-27 | 9476 | 23 | 0.22 | 0.22% | https://www.govinfo.gov/content/pkg/BILLS-119hr9959ih/html/BILLS-119hr9959ih.htm |
| us-119-HR9962 | H.R. 9962 | Green New Deal for Health Act | 2026-07-27 | 14172 | 23 | 0.22 | 0.22% | https://www.govinfo.gov/content/pkg/BILLS-119hr9962ih/html/BILLS-119hr9962ih.htm |
| us-119-HR10924 | H.R. 10924 | Medicare for America Act of 2026 | 2026-10-29 | 24769 | 22 | 0.21 | 0.21% | https://www.govinfo.gov/content/pkg/BILLS-119hr10924ih/html/BILLS-119hr10924ih.htm |
| us-119-HR10923 | H.R. 10923 | Public Health and Research Reforms in Controlled Substances Act of 2026 | 2026-10-29 | 10724 | 21 | 0.20 | 0.20% | https://www.govinfo.gov/content/pkg/BILLS-119hr10923ih/html/BILLS-119hr10923ih.htm |
| us-119-HR2483 | H.R. 2483 | SUPPORT for Patients and Communities Reauthorization Act of 2025 | 2025-03-31 | 6216 | 21 | 0.20 | 0.20% | https://www.govinfo.gov/content/pkg/BILLS-119hr2483ih/html/BILLS-119hr2483ih.htm |
| us-119-HR3069 | H.R. 3069 | Medicare for All Act | 2025-04-29 | 18572 | 21 | 0.20 | 0.20% | https://www.govinfo.gov/content/pkg/BILLS-119hr3069ih/html/BILLS-119hr3069ih.htm |
| us-119-HR51 | H.R. 51 | Washington, D.C. Admission Act | 2025-01-03 | 12343 | 21 | 0.20 | 0.20% | https://www.govinfo.gov/content/pkg/BILLS-119hr51ih/html/BILLS-119hr51ih.htm |
| us-119-HR11153 | H.R. 11153 | Protecting Americans from All-Hazards Preparedness Act | 2026-11-24 | 7907 | 20 | 0.19 | 0.19% | https://www.govinfo.gov/content/pkg/BILLS-119hr11153ih/html/BILLS-119hr11153ih.htm |
| us-119-HR4649 | H.R. 4649 | Smart Cities and Communities Act of 2025 | 2025-07-23 | 5612 | 20 | 0.19 | 0.19% | https://www.govinfo.gov/content/pkg/BILLS-119hr4649ih/html/BILLS-119hr4649ih.htm |
| us-119-HR4896 | H.R. 4896 | Warehouse Worker Protection Act | 2025-08-05 | 8016 | 20 | 0.19 | 0.19% | https://www.govinfo.gov/content/pkg/BILLS-119hr4896ih/html/BILLS-119hr4896ih.htm |
| us-119-HR6613 | H.R. 6613 | Nuclear Plant Decommissioning Act of 2025 | 2025-12-11 | 5366 | 20 | 0.19 | 0.19% | https://www.govinfo.gov/content/pkg/BILLS-119hr6613ih/html/BILLS-119hr6613ih.htm |
| us-119-HR6637 | H.R. 6637 | Modernizing America with Rebuilding to Kickstart the Economy of the Twenty-first Century w | 2025-12-11 | 16351 | 20 | 0.19 | 0.19% | https://www.govinfo.gov/content/pkg/BILLS-119hr6637ih/html/BILLS-119hr6637ih.htm |
| us-119-HR10076 | H.R. 10076 | Lindsey O. Graham Sanctioning Russia and Iran Act of 2026 | 2026-08-10 | 8408 | 19 | 0.18 | 0.18% | https://www.govinfo.gov/content/pkg/BILLS-119hr10076ih/html/BILLS-119hr10076ih.htm |
| us-119-HR11020 | H.R. 11020 | Health and Human Services Workforce Visa Act | 2026-11-12 | 6774 | 19 | 0.18 | 0.18% | https://www.govinfo.gov/content/pkg/BILLS-119hr11020ih/html/BILLS-119hr11020ih.htm |
| us-119-HR11336 | H.R. 11336 | Pets Over Profits Act | 2026-12-10 | 8171 | 19 | 0.18 | 0.18% | https://www.govinfo.gov/content/pkg/BILLS-119hr11336ih/html/BILLS-119hr11336ih.htm |
| us-119-HR11453 | H.R. 11453 | Artificial Intelligence Safety Commission Act | 2026-12-15 | 5369 | 19 | 0.18 | 0.18% | https://www.govinfo.gov/content/pkg/BILLS-119hr11453ih/html/BILLS-119hr11453ih.htm |
| us-119-HR3990 | H.R. 3990 | Disaster Relief Medicaid Act | 2025-06-12 | 5805 | 19 | 0.18 | 0.18% | https://www.govinfo.gov/content/pkg/BILLS-119hr3990ih/html/BILLS-119hr3990ih.htm |
| us-119-HR9941 | H.R. 9941 | Right to IVF Act of 2026 | 2026-07-23 | 7016 | 19 | 0.18 | 0.18% | https://www.govinfo.gov/content/pkg/BILLS-119hr9941ih/html/BILLS-119hr9941ih.htm |
| us-119-HR3971 | H.R. 3971 | Domestic Workers Bill of Rights Act | 2025-06-12 | 18941 | 18 | 0.17 | 0.17% | https://www.govinfo.gov/content/pkg/BILLS-119hr3971ih/html/BILLS-119hr3971ih.htm |
| us-119-HR7029 | H.R. 7029 | Real Emergency Access for Aging and Disability Inclusion for Disasters Act | 2026-01-13 | 8729 | 18 | 0.17 | 0.17% | https://www.govinfo.gov/content/pkg/BILLS-119hr7029ih/html/BILLS-119hr7029ih.htm |
| us-119-HR8327 | H.R. 8327 | Communications, Video, and Technology Accessibility Act of 2026 | 2026-04-16 | 6768 | 18 | 0.17 | 0.17% | https://www.govinfo.gov/content/pkg/BILLS-119hr8327ih/html/BILLS-119hr8327ih.htm |
| us-119-HR10508 | H.R. 10508 | Revitalize Rural America Act | 2026-09-17 | 12887 | 17 | 0.16 | 0.16% | https://www.govinfo.gov/content/pkg/BILLS-119hr10508ih/html/BILLS-119hr10508ih.htm |
| us-119-HR5356 | H.R. 5356 | National Infrastructure Bank Act of 2025 | 2025-09-15 | 11452 | 17 | 0.16 | 0.16% | https://www.govinfo.gov/content/pkg/BILLS-119hr5356ih/html/BILLS-119hr5356ih.htm |
| us-119-HR6856 | H.R. 6856 | Peace Through Strength Against Russia Act of 2025 | 2025-12-18 | 8131 | 17 | 0.16 | 0.16% | https://www.govinfo.gov/content/pkg/BILLS-119hr6856ih/html/BILLS-119hr6856ih.htm |
| us-119-HR6900 | H.R. 6900 | American Affordability Act of 2025 | 2025-12-18 | 53944 | 17 | 0.16 | 0.16% | https://www.govinfo.gov/content/pkg/BILLS-119hr6900ih/html/BILLS-119hr6900ih.htm |
| us-119-HR8540 | H.R. 8540 | HCBS Access Act | 2026-04-28 | 12512 | 17 | 0.16 | 0.16% | https://www.govinfo.gov/content/pkg/BILLS-119hr8540ih/html/BILLS-119hr8540ih.htm |
| us-119-HR2087 | H.R. 2087 | Supporting Affordability and Fairness with Every Bet Act of 2025 | 2025-03-11 | 6935 | 16 | 0.15 | 0.15% | https://www.govinfo.gov/content/pkg/BILLS-119hr2087ih/html/BILLS-119hr2087ih.htm |
| us-119-HR6303 | H.R. 6303 | Community Access, Resources, and Empowerment for Moms Act | 2025-11-25 | 7916 | 16 | 0.15 | 0.15% | https://www.govinfo.gov/content/pkg/BILLS-119hr6303ih/html/BILLS-119hr6303ih.htm |
| us-119-HR8976 | H.R. 8976 | Women in Criminal Justice Reform Act | 2026-05-21 | 9198 | 16 | 0.15 | 0.15% | https://www.govinfo.gov/content/pkg/BILLS-119hr8976ih/html/BILLS-119hr8976ih.htm |
| us-119-HR9358 | H.R. 9358 | Improving the Lives of the American People Act | 2026-06-18 | 7893 | 16 | 0.15 | 0.15% | https://www.govinfo.gov/content/pkg/BILLS-119hr9358ih/html/BILLS-119hr9358ih.htm |
| us-119-HR9519 | H.R. 9519 | Social Security 2100 Act | 2026-06-29 | 14720 | 16 | 0.15 | 0.15% | https://www.govinfo.gov/content/pkg/BILLS-119hr9519ih/html/BILLS-119hr9519ih.htm |
| us-119-HR10048 | H.R. 10048 | Truth in Labeling Act of 2026 | 2026-08-06 | 5411 | 15 | 0.14 | 0.14% | https://www.govinfo.gov/content/pkg/BILLS-119hr10048ih/html/BILLS-119hr10048ih.htm |
| us-119-HR3626 | H.R. 3626 | International Nuclear Energy Act of 2025 | 2025-05-29 | 5276 | 15 | 0.14 | 0.14% | https://www.govinfo.gov/content/pkg/BILLS-119hr3626ih/html/BILLS-119hr3626ih.htm |
| us-119-HR6782 | H.R. 6782 | Public Health Air Quality Act of 2025 | 2025-12-17 | 8380 | 15 | 0.14 | 0.14% | https://www.govinfo.gov/content/pkg/BILLS-119hr6782ih/html/BILLS-119hr6782ih.htm |
| us-119-HR9693 | H.R. 9693 | Patients First Act of 2026 | 2026-07-15 | 7764 | 15 | 0.14 | 0.14% | https://www.govinfo.gov/content/pkg/BILLS-119hr9693ih/html/BILLS-119hr9693ih.htm |
| us-119-HR10803 | H.R. 10803 | Reimagining Safety Act | 2026-10-13 | 6889 | 14 | 0.13 | 0.13% | https://www.govinfo.gov/content/pkg/BILLS-119hr10803ih/html/BILLS-119hr10803ih.htm |
| us-119-HR11437 | H.R. 11437 | Comprehensive Dental Reform Act of 2026 | 2026-12-15 | 6175 | 14 | 0.13 | 0.13% | https://www.govinfo.gov/content/pkg/BILLS-119hr11437ih/html/BILLS-119hr11437ih.htm |
| us-119-HR11493 | H.R. 11493 | Buy Green Act of 2026 | 2026-12-16 | 5069 | 14 | 0.13 | 0.13% | https://www.govinfo.gov/content/pkg/BILLS-119hr11493ih/html/BILLS-119hr11493ih.htm |
| us-119-HR2945 | H.R. 2945 | Housing for All Act of 2025 | 2025-04-17 | 6955 | 14 | 0.13 | 0.13% | https://www.govinfo.gov/content/pkg/BILLS-119hr2945ih/html/BILLS-119hr2945ih.htm |
| us-119-HR3889 | H.R. 3889 | National Prescribed Fire Act of 2025 | 2025-06-10 | 5099 | 14 | 0.13 | 0.13% | https://www.govinfo.gov/content/pkg/BILLS-119hr3889ih/html/BILLS-119hr3889ih.htm |
| us-119-HR3942 | H.R. 3942 | Keeping Obstetrics Local Act | 2025-06-12 | 10665 | 14 | 0.13 | 0.13% | https://www.govinfo.gov/content/pkg/BILLS-119hr3942ih/html/BILLS-119hr3942ih.htm |
| us-119-HR3947 | H.R. 3947 | Easy Enrollment in Health Care Act | 2025-06-12 | 8465 | 14 | 0.13 | 0.13% | https://www.govinfo.gov/content/pkg/BILLS-119hr3947ih/html/BILLS-119hr3947ih.htm |
| us-119-HR5068 | H.R. 5068 | Marijuana Opportunity Reinvestment and Expungement Act | 2025-08-29 | 13018 | 14 | 0.13 | 0.13% | https://www.govinfo.gov/content/pkg/BILLS-119hr5068ih/html/BILLS-119hr5068ih.htm |
| us-119-HR5256 | H.R. 5256 | 340B Affording Care for Communities and Ensuring a Strong Safety-net Act | 2025-09-10 | 16013 | 14 | 0.13 | 0.13% | https://www.govinfo.gov/content/pkg/BILLS-119hr5256ih/html/BILLS-119hr5256ih.htm |
| us-119-HR9393 | H.R. 9393 | Lower Costs, More Transparency Act of 2026 | 2026-06-23 | 9683 | 14 | 0.13 | 0.13% | https://www.govinfo.gov/content/pkg/BILLS-119hr9393ih/html/BILLS-119hr9393ih.htm |
| us-119-HR10741 | H.R. 10741 | Free Child Care for America Act | 2026-10-05 | 21703 | 13 | 0.12 | 0.12% | https://www.govinfo.gov/content/pkg/BILLS-119hr10741ih/html/BILLS-119hr10741ih.htm |
| us-119-HR2851 | H.R. 2851 | Working for Immigrant Safety and Empowerment Act | 2025-04-10 | 8592 | 13 | 0.12 | 0.12% | https://www.govinfo.gov/content/pkg/BILLS-119hr2851ih/html/BILLS-119hr2851ih.htm |
| us-119-HR4317 | H.R. 4317 | Pharmacy Benefit Manager Reform Act of 2025 | 2025-07-10 | 13985 | 13 | 0.12 | 0.12% | https://www.govinfo.gov/content/pkg/BILLS-119hr4317ih/html/BILLS-119hr4317ih.htm |
| us-119-HR4357 | H.R. 4357 | Border Water Quality Restoration and Protection Act | 2025-07-10 | 6123 | 13 | 0.12 | 0.12% | https://www.govinfo.gov/content/pkg/BILLS-119hr4357ih/html/BILLS-119hr4357ih.htm |
| us-119-HR6918 | H.R. 6918 | Climate Pollution Standard and Community Investment Act of 2025 | 2025-12-19 | 24140 | 13 | 0.12 | 0.12% | https://www.govinfo.gov/content/pkg/BILLS-119hr6918ih/html/BILLS-119hr6918ih.htm |
| us-119-HR9759 | H.R. 9759 | Turn the Tide Act | 2026-07-16 | 5792 | 13 | 0.12 | 0.12% | https://www.govinfo.gov/content/pkg/BILLS-119hr9759ih/html/BILLS-119hr9759ih.htm |
| us-119-HR9645 | H.R. 9645 | Health Care Price Certainty for All Americans Act | 2026-07-13 | 12166 | 12 | 0.11 | 0.11% | https://www.govinfo.gov/content/pkg/BILLS-119hr9645ih/html/BILLS-119hr9645ih.htm |
| us-119-HR10917 | H.R. 10917 | Wildfire Emergency Act of 2026 | 2026-10-26 | 5507 | 11 | 0.10 | 0.10% | https://www.govinfo.gov/content/pkg/BILLS-119hr10917ih/html/BILLS-119hr10917ih.htm |
| us-119-HR4350 | H.R. 4350 | Unearth America’s Future Act | 2025-07-10 | 13229 | 11 | 0.10 | 0.10% | https://www.govinfo.gov/content/pkg/BILLS-119hr4350ih/html/BILLS-119hr4350ih.htm |
| us-119-HR6501 | H.R. 6501 | Bipartisan Health Insurance Affordability Act | 2025-12-09 | 9973 | 11 | 0.10 | 0.10% | https://www.govinfo.gov/content/pkg/BILLS-119hr6501ih/html/BILLS-119hr6501ih.htm |
| us-119-HR9401 | H.R. 9401 | Latonya Reeves Freedom Act of 2026 | 2026-06-23 | 5667 | 11 | 0.10 | 0.10% | https://www.govinfo.gov/content/pkg/BILLS-119hr9401ih/html/BILLS-119hr9401ih.htm |
| us-119-HR9934 | H.R. 9934 | Housing Building Occupancy Opportunities for Millions Act | 2026-07-23 | 6785 | 11 | 0.10 | 0.10% | https://www.govinfo.gov/content/pkg/BILLS-119hr9934ih/html/BILLS-119hr9934ih.htm |
| us-119-HR5511 | H.R. 5511 | Algorithmic Accountability Act of 2025 | 2025-09-19 | 6103 | 10 | 0.09 | 0.09% | https://www.govinfo.gov/content/pkg/BILLS-119hr5511ih/html/BILLS-119hr5511ih.htm |
| us-119-HR8069 | H.R. 8069 | Strategic Subsea Cables Act of 2026 | 2026-03-24 | 5162 | 10 | 0.09 | 0.09% | https://www.govinfo.gov/content/pkg/BILLS-119hr8069ih/html/BILLS-119hr8069ih.htm |
| us-119-HR8965 | H.R. 8965 | Security And Financial Empowerment for Survivors Act of 2026 | 2026-05-21 | 11637 | 10 | 0.09 | 0.09% | https://www.govinfo.gov/content/pkg/BILLS-119hr8965ih/html/BILLS-119hr8965ih.htm |
| us-119-HR6512 | H.R. 6512 | Putting Patients First Healthcare Freedom Act | 2025-12-09 | 14459 | 9 | 0.09 | 0.09% | https://www.govinfo.gov/content/pkg/BILLS-119hr6512ih/html/BILLS-119hr6512ih.htm |
| us-119-HR6703 | H.R. 6703 | Lower Health Care Premiums for All Americans Act | 2025-12-15 | 8044 | 9 | 0.09 | 0.09% | https://www.govinfo.gov/content/pkg/BILLS-119hr6703ih/html/BILLS-119hr6703ih.htm |
| us-119-HR8487 | H.R. 8487 | Ensuring Excellence in Mental Health Act | 2026-04-23 | 5120 | 9 | 0.09 | 0.09% | https://www.govinfo.gov/content/pkg/BILLS-119hr8487ih/html/BILLS-119hr8487ih.htm |
| us-119-HR3338 | H.R. 3338 | Modernizing America with Rebuilding to Kickstart the Economy of the Twenty-first Century w | 2025-05-13 | 10156 | 8 | 0.08 | 0.08% | https://www.govinfo.gov/content/pkg/BILLS-119hr3338ih/html/BILLS-119hr3338ih.htm |
| us-119-HR6575 | H.R. 6575 | CommonGround for Affordable Health Care Act | 2025-12-10 | 8290 | 8 | 0.08 | 0.08% | https://www.govinfo.gov/content/pkg/BILLS-119hr6575ih/html/BILLS-119hr6575ih.htm |
| us-119-HR9910 | H.R. 9910 | Health Over Wealth Act | 2026-07-23 | 6621 | 8 | 0.08 | 0.08% | https://www.govinfo.gov/content/pkg/BILLS-119hr9910ih/html/BILLS-119hr9910ih.htm |
| us-119-HR10280 | H.R. 10280 | 9–8–8 Implementation Act of 2026 | 2026-09-03 | 5431 | 7 | 0.07 | 0.07% | https://www.govinfo.gov/content/pkg/BILLS-119hr10280ih/html/BILLS-119hr10280ih.htm |
| us-119-HR11319 | H.R. 11319 | Get Toxic Substances Out of Schools Act of 2026 | 2026-12-10 | 5382 | 7 | 0.07 | 0.07% | https://www.govinfo.gov/content/pkg/BILLS-119hr11319ih/html/BILLS-119hr11319ih.htm |
| us-119-HR4714 | H.R. 4714 | End Polluter Welfare Act of 2025 | 2025-07-23 | 8925 | 7 | 0.07 | 0.07% | https://www.govinfo.gov/content/pkg/BILLS-119hr4714ih/html/BILLS-119hr4714ih.htm |
| us-119-HR694 | H.R. 694 | Restoring Trade Fairness Act | 2025-01-23 | 12749 | 7 | 0.07 | 0.07% | https://www.govinfo.gov/content/pkg/BILLS-119hr694ih/html/BILLS-119hr694ih.htm |
| us-119-HR6949 | H.R. 6949 | Upward Mobility Act of 2026 | 2026-01-06 | 5745 | 7 | 0.07 | 0.07% | https://www.govinfo.gov/content/pkg/BILLS-119hr6949ih/html/BILLS-119hr6949ih.htm |
| us-119-HR7212 | H.R. 7212 | Hemp Enforcement, Modernization, and Protection Act | 2026-01-22 | 7951 | 7 | 0.07 | 0.07% | https://www.govinfo.gov/content/pkg/BILLS-119hr7212ih/html/BILLS-119hr7212ih.htm |
| us-119-HR7966 | H.R. 7966 | Hospice Care Accountability, Reform, and Enforcement Act of 2026 | 2026-03-17 | 7496 | 7 | 0.07 | 0.07% | https://www.govinfo.gov/content/pkg/BILLS-119hr7966ih/html/BILLS-119hr7966ih.htm |
| us-119-HR8254 | H.R. 8254 | Water Access and Affordability Act | 2026-04-13 | 5196 | 7 | 0.07 | 0.07% | https://www.govinfo.gov/content/pkg/BILLS-119hr8254ih/html/BILLS-119hr8254ih.htm |
| us-119-HR7909 | H.R. 7909 | Medicare Expansion and Lowering Costs Now Act | 2026-03-12 | 5210 | 6 | 0.06 | 0.06% | https://www.govinfo.gov/content/pkg/BILLS-119hr7909ih/html/BILLS-119hr7909ih.htm |
| us-119-HR2120 | H.R. 2120 | Radiation Oncology Case Rate Value Based Program Act of 2025 | 2025-03-14 | 6427 | 5 | 0.05 | 0.05% | https://www.govinfo.gov/content/pkg/BILLS-119hr2120ih/html/BILLS-119hr2120ih.htm |
| us-119-HR3080 | H.R. 3080 | Health Care Fairness for All Act | 2025-04-29 | 16026 | 5 | 0.05 | 0.05% | https://www.govinfo.gov/content/pkg/BILLS-119hr3080ih/html/BILLS-119hr3080ih.htm |
| us-119-HR3415 | H.R. 3415 | Nurse Staffing Standards for Hospital Patient Safety and Quality Care Act of 2025 | 2025-05-14 | 6040 | 5 | 0.05 | 0.05% | https://www.govinfo.gov/content/pkg/BILLS-119hr3415ih/html/BILLS-119hr3415ih.htm |
| us-119-HR3742 | H.R. 3742 | Offshore Energy Modernization Act of 2025 | 2025-06-04 | 6537 | 5 | 0.05 | 0.05% | https://www.govinfo.gov/content/pkg/BILLS-119hr3742ih/html/BILLS-119hr3742ih.htm |
| us-119-HR6787 | H.R. 6787 | Clean Competition Act | 2025-12-17 | 8973 | 5 | 0.05 | 0.05% | https://www.govinfo.gov/content/pkg/BILLS-119hr6787ih/html/BILLS-119hr6787ih.htm |
| us-119-HR7767 | H.R. 7767 | Make Billionaires Pay Their Fair Share Act | 2026-03-03 | 20165 | 5 | 0.05 | 0.05% | https://www.govinfo.gov/content/pkg/BILLS-119hr7767ih/html/BILLS-119hr7767ih.htm |
| us-119-HR9816 | H.R. 9816 | Maximizing Outcomes for Moms through Medicaid Improvement and Enhancement of Services Act | 2026-07-21 | 5666 | 5 | 0.05 | 0.05% | https://www.govinfo.gov/content/pkg/BILLS-119hr9816ih/html/BILLS-119hr9816ih.htm |
| us-119-HR3378 | H.R. 3378 | Racehorse Health and Safety Act of 2025 | 2025-05-14 | 6419 | 4 | 0.04 | 0.04% | https://www.govinfo.gov/content/pkg/BILLS-119hr3378ih/html/BILLS-119hr3378ih.htm |
| us-119-HR11095 | H.R. 11095 | Developing Innovative Partnerships and Learning Opportunities that Motivate Achievement Ac | 2026-11-19 | 7902 | 3 | 0.03 | 0.03% | https://www.govinfo.gov/content/pkg/BILLS-119hr11095ih/html/BILLS-119hr11095ih.htm |
| us-119-HR12 | H.R. 12 | Women’s Health Protection Act of 2025 | 2025-06-24 | 5392 | 3 | 0.03 | 0.03% | https://www.govinfo.gov/content/pkg/BILLS-119hr12ih/html/BILLS-119hr12ih.htm |
| us-119-HR7333 | H.R. 7333 | Family Violence Prevention and Services Improvement Act of 2026 | 2026-02-03 | 12035 | 3 | 0.03 | 0.03% | https://www.govinfo.gov/content/pkg/BILLS-119hr7333ih/html/BILLS-119hr7333ih.htm |
| us-119-HR8375 | H.R. 8375 | Medicare Advantage Improvement Act of 2026 | 2026-04-20 | 5540 | 3 | 0.03 | 0.03% | https://www.govinfo.gov/content/pkg/BILLS-119hr8375ih/html/BILLS-119hr8375ih.htm |
| us-119-HR9837 | H.R. 9837 | Grants for Eliminating the Toxic Hazard of Environmental Lead in Our Towns Act of 2026 | 2026-07-22 | 14347 | 3 | 0.03 | 0.03% | https://www.govinfo.gov/content/pkg/BILLS-119hr9837ih/html/BILLS-119hr9837ih.htm |
| us-119-HR8890 | H.R. 8890 | Enhancing Clinical Laboratory Innovation and Access Act of 2026 | 2026-05-19 | 5429 | 2 | 0.02 | 0.02% | https://www.govinfo.gov/content/pkg/BILLS-119hr8890ih/html/BILLS-119hr8890ih.htm |
| us-119-HR893 | H.R. 893 | Working Families Housing Tax Credit Act | 2025-01-31 | 11953 | 2 | 0.02 | 0.02% | https://www.govinfo.gov/content/pkg/BILLS-119hr893ih/html/BILLS-119hr893ih.htm |
