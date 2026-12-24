# Lobbying firms in two states

Table `state-ai-lobbying-firms` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One lobbying firm paid by one company or group in one state.

Note: The fees are part of the payer’s total and are never added to it. New York’s reports include lobbying of cities.

- Rows: 135
- CSV: [state-ai-lobbying-firms.csv](state-ai-lobbying-firms.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/california-ai-lobbying`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 70 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | State, company and firm. |
| state | string | State the report was filed in. New York’s reports include city lobbying. |
| company | string | Company or group that paid. |
| company_kind | string | Kind, as in the table of reports. |
| organization_id | id | Key of the paying organization on this site, where it has a page. |
| firm | string | Lobbying firm, as the newest report names it. |
| first_period | string | First period with a payment. |
| last_period | string | Last period with a payment. |
| periods_paid | integer | Periods with a payment. |
| fees_usd | usd | Fees and expenses paid, as the company reported them. Part of its total. |
| last_report_url | url | Newest report with a payment to the firm. |

## Rows

All 135 rows.

| row_key | state | company | company_kind | organization_id | firm | first_period | last_period | periods_paid | fees_usd | last_report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CA\|Alliance for Trust in AI\|VENABLE | California | Alliance for Trust in AI | Trade association |  | Venable LLP | 2024 Q2 | 2025 Q3 | 4 | 15235.50 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3088064&amendid=0 |
| CA\|Amazon\|CAMPBELL STRATEGY ADVOCACY | California | Amazon | Technology company | amazon | CAMPBELL STRATEGY & ADVOCACY | 2021 Q1 | 2025 Q4 | 20 | 969202.60 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3108689&amendid=0 |
| CA\|Amazon\|CALIFORNIA ADVISORS | California | Amazon | Technology company | amazon | CALIFORNIA ADVISORS LLC | 2021 Q1 | 2024 Q4 | 16 | 921132.60 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3011609&amendid=0 |
| CA\|Amazon\|PINNACLE ADVOCACY | California | Amazon | Technology company | amazon | PINNACLE ADVOCACY LLC | 2021 Q1 | 2026 Q3 | 22 | 870100.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3226042&amendid=0 |
| CA\|Amazon\|CARTER WETCH ASSOCIATES | California | Amazon | Technology company | amazon | CARTER WETCH & ASSOCIATES | 2021 Q1 | 2025 Q1 | 17 | 720000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3042032&amendid=1 |
| CA\|Amazon\|BALLARD PARTNERS | California | Amazon | Technology company | amazon | BALLARD PARTNERS | 2024 Q2 | 2026 Q3 | 10 | 620000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3226042&amendid=0 |
| CA\|Amazon\|SUMMIT ADVOCACY | California | Amazon | Technology company | amazon | Summit Advocacy | 2025 Q2 | 2026 Q3 | 6 | 380000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3226042&amendid=0 |
| CA\|Amazon\|BOOT ADVOCACY | California | Amazon | Technology company | amazon | BOOT ADVOCACY | 2024 Q3 | 2026 Q3 | 8 | 368096.66 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3226042&amendid=0 |
| CA\|Amazon\|ACTUM | California | Amazon | Technology company | amazon | ACTUM LLC | 2025 Q1 | 2026 Q3 | 7 | 315000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3226042&amendid=0 |
| CA\|Amazon\|CAPITOL ADVOCACY | California | Amazon | Technology company | amazon | CAPITOL ADVOCACY LLC | 2024 Q2 | 2024 Q4 | 3 | 205000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3011609&amendid=0 |
| CA\|Amazon\|SEASIDE ADVOCACY | California | Amazon | Technology company | amazon | Seaside Advocacy LLC (previously California Advisors) | 2025 Q1 | 2025 Q1 | 1 | 40000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3042032&amendid=1 |
| CA\|AMD\|NIEMELA PAPPAS ASSOCIATES | California | AMD | Technology company |  | Niemela, Pappas and Associates | 2021 Q1 | 2026 Q3 | 23 | 502500.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3220414&amendid=0 |
| CA\|Andreessen Horowitz\|AXIOM ADVISORS GROUP | California | Andreessen Horowitz | Investment firm |  | AXIOM ADVISORS GROUP LLC | 2024 Q2 | 2026 Q3 | 10 | 669750.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3227951&amendid=0 |
| CA\|Andreessen Horowitz\|BROWNSTEIN HYATT FARBER SCHRECK | California | Andreessen Horowitz | Investment firm |  | BROWNSTEIN HYATT FARBER SCHRECK, LLP | 2023 Q1 | 2023 Q2 | 2 | 75000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2830878&amendid=0 |
| CA\|Andreessen Horowitz\|FERNANDEZ JENSEN KIMMELSHUE GOVERNMENT AFFAIRS | California | Andreessen Horowitz | Investment firm |  | FERNANDEZ JENSEN KIMMELSHUE GOVERNMENT AFFAIRS | 2026 Q2 | 2026 Q3 | 2 | 75000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3227951&amendid=0 |
| CA\|Anthropic\|NIEMELA PAPPAS ASSOCIATES | California | Anthropic | AI company | anthropic | Niemela, Pappas and Associates | 2025 Q1 | 2026 Q3 | 7 | 270000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3224307&amendid=0 |
| CA\|Apple\|CALIFORNIA ADVOCATES | California | Apple | Technology company |  | California Advocates, Inc. | 2021 Q1 | 2026 Q3 | 23 | 786844.36 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3228248&amendid=0 |
| CA\|Center for AI Safety Action Fund\|TRATTENPRICE | California | Center for AI Safety Action Fund | Policy group | caisaf | TrattenPrice | 2024 Q2 | 2024 Q2 | 1 | 13000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2936813&amendid=0 |
| CA\|Center for AI Safety Action Fund\|TRATTENPRICE CONSULTING | California | Center for AI Safety Action Fund | Policy group | caisaf | TRATTENPRICE CONSULTING | 2024 Q3 | 2024 Q3 | 1 | 6500.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2980888&amendid=0 |
| CA\|Chamber of Progress\|BROWNSTEIN HYATT FARBER SCHRECK | California | Chamber of Progress | Trade association |  | Brownstein Hyatt Farber Schreck | 2024 Q2 | 2026 Q3 | 10 | 405000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3214892&amendid=0 |
| CA\|Chamber of Progress\|LEAH BARROS | California | Chamber of Progress | Trade association |  | Leah Barros, LLC | 2023 Q1 | 2024 Q1 | 5 | 150000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2913409&amendid=0 |
| CA\|Coalition for AI Nonprofit Integrity\|NIELSEN MERKSAMER PARRINELLO GROSS LEONI | California | Coalition for AI Nonprofit Integrity | Policy group |  | NIELSEN MERKSAMER PARRINELLO GROSS & LEONI LLP | 2025 Q4 | 2025 Q4 | 1 | 85212.16 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3103431&amendid=0 |
| CA\|Economic Security Project Action\|KBH ADVOCACY | California | Economic Security Project Action | Policy group |  | KBH ADVOCACY | 2021 Q1 | 2025 Q1 | 17 | 181400.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3042564&amendid=0 |
| CA\|Economic Security Project Action\|TRATTENPRICE CONSULTING | California | Economic Security Project Action | Policy group |  | TRATTENPRICE CONSULTING | 2025 Q2 | 2026 Q3 | 6 | 135000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3226423&amendid=0 |
| CA\|Economic Security Project Action\|ARI ARI KAGAN | California | Economic Security Project Action | Policy group |  | Ari Ari Kagan | 2024 Q2 | 2024 Q4 | 3 | 96720.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3010891&amendid=0 |
| CA\|Encode\|TRATTENPRICE CONSULTING | California | Encode | Policy group | encode | TRATTENPRICE CONSULTING | 2025 Q2 | 2026 Q3 | 6 | 346500.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3227277&amendid=0 |
| CA\|Fathom Action Fund (earlier Meridian Governance)\|HEYWORTH GOVERNMENT AFFAIRS | California | Fathom Action Fund (earlier Meridian Governance) | Policy group |  | HEYWORTH GOVERNMENT AFFAIRS | 2025 Q2 | 2026 Q3 | 6 | 216000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3218360&amendid=0 |
| CA\|Fathom AI\|RAPIER ROCHA | California | Fathom AI | Policy group |  | Rapier Rocha LLC | 2026 Q2 | 2026 Q3 | 2 | 85000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3218390&amendid=0 |
| CA\|Google\|KP PUBLIC AFFAIRS | California | Google | Technology company | google | KP Public Affairs | 2021 Q3 | 2026 Q3 | 19 | 2498148.55 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3227206&amendid=0 |
| CA\|Google\|KATE BELL STRATEGIES | California | Google | Technology company | google | Kate Bell Strategies | 2021 Q1 | 2026 Q3 | 23 | 611000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3227206&amendid=0 |
| CA\|Google\|STRATEGIC CONSULTING OF RACHELLE CHONG | California | Google | Technology company | google | Strategic Consulting of Rachelle Chong | 2021 Q3 | 2023 Q1 | 7 | 170000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2809672&amendid=1 |
| CA\|Google\|GOLDEN INSIGHT ADVOCACY | California | Google | Technology company | google | Golden Insight and Advocacy | 2026 Q3 | 2026 Q3 | 1 | 20000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3227206&amendid=0 |
| CA\|Google\|CAPITOL ADVOCACY | California | Google | Technology company | google | Capitol Advocacy, LLC | 2021 Q1 | 2021 Q1 | 1 | 18000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2579228&amendid=0 |
| CA\|Google\|RXN GROUP | California | Google | Technology company | google | RXN Group | 2024 Q3 | 2024 Q3 | 1 | 10000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2980152&amendid=1 |
| CA\|IBM\|GOLDEN BRIDGE STRATEGIES | California | IBM | Technology company |  | Golden Bridge Strategies LLC | 2023 Q2 | 2024 Q4 | 7 | 178650.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3011248&amendid=0 |
| CA\|IBM\|KAHN SOARES CONWAY | California | IBM | Technology company |  | Kahn, Soares, & Conway, LLP | 2021 Q1 | 2024 Q4 | 16 | 174740.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3011248&amendid=0 |
| CA\|IBM\|BOOT ADVOCACY | California | IBM | Technology company |  | Boot Advocacy | 2025 Q1 | 2026 Q3 | 7 | 140000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3220519&amendid=0 |
| CA\|IBM\|BALANCE PUBLIC RELATIONS STRATEGIC SOLUTIONS | California | IBM | Technology company |  | Balance Public Relations & Strategic Solutions Inc. | 2022 Q1 | 2023 Q2 | 6 | 136000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2826322&amendid=1 |
| CA\|Intel\|MANATT PHELPS PHILLIPS | California | Intel | Technology company |  | MANATT PHELPS & PHILLIPS LLP | 2021 Q1 | 2026 Q3 | 18 | 607200.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3223358&amendid=0 |
| CA\|Meta\|AXIOM ADVISORS | California | Meta | Technology company | meta | Axiom Advisors | 2021 Q3 | 2026 Q3 | 18 | 1807174.11 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3223445&amendid=0 |
| CA\|Meta\|PUBLIC POLICY ADVOCATES | California | Meta | Technology company | meta | Public Policy Advocates, LLC | 2022 Q3 | 2026 Q3 | 14 | 1475312.79 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3223445&amendid=0 |
| CA\|Meta\|FERNANDEZ JENSEN KIMMELSHUE GOVERNMENT AFFAIRS | California | Meta | Technology company | meta | Fernandez Jensen Kimmelshue Government Affairs | 2023 Q3 | 2026 Q3 | 11 | 1168000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3223445&amendid=0 |
| CA\|Meta\|FERNANDEZ CERVANTES GOVERNMENT AFFAIRS | California | Meta | Technology company | meta | Fernandez Cervantes Government Affairs | 2021 Q2 | 2023 Q2 | 8 | 480000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2827714&amendid=0 |
| CA\|Meta\|CAPITOL ADVOCACY | California | Meta | Technology company | meta | Capitol Advocacy, LLC | 2021 Q3 | 2022 Q4 | 6 | 243638.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2780465&amendid=0 |
| CA\|Meta\|CALIFORNIA STRATEGIES ADVOCACY | California | Meta | Technology company | meta | California Strategies & Advocacy LLC | 2026 Q2 | 2026 Q3 | 2 | 180000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3223445&amendid=0 |
| CA\|Meta\|STEPHANIE ROBERSON STRATEGIES | California | Meta | Technology company | meta | Stephanie Roberson Strategies LLC | 2026 Q2 | 2026 Q3 | 2 | 160000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3223445&amendid=0 |
| CA\|Meta\|COBLENTZ PATCH DUFFY BASS | California | Meta | Technology company | meta | Coblentz Patch Duffy & Bass | 2021 Q4 | 2021 Q4 | 1 | 66491.25 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2643590&amendid=0 |
| CA\|Meta\|CALIFORNIA ADVISORS | California | Meta | Technology company | meta | California Advisors, LLC | 2021 Q1 | 2021 Q1 | 1 | 28000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2578312&amendid=2 |
| CA\|Microsoft\|SACRAMENTO ADVOCATES | California | Microsoft | Technology company | microsoft | Sacramento Advocates Inc. | 2021 Q1 | 2026 Q3 | 22 | 1009682.73 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3218361&amendid=0 |
| CA\|Microsoft\|GRIDWELL CONSULTING | California | Microsoft | Technology company | microsoft | Gridwell Consulting | 2023 Q4 | 2024 Q4 | 4 | 163500.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3004389&amendid=0 |
| CA\|Microsoft\|HUA NANI ADVOCATES | California | Microsoft | Technology company | microsoft | Hua Nani Advocates, LLC | 2023 Q2 | 2024 Q1 | 4 | 137500.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2910810&amendid=0 |
| CA\|Microsoft\|DEVEAU BURR GROUP | California | Microsoft | Technology company | microsoft | DEVEAU BURR GROUP, LLC | 2026 Q1 | 2026 Q3 | 3 | 96500.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3225808&amendid=0 |
| CA\|OpenAI\|DEVEAU BURR GROUP | California | OpenAI | AI company | openai | DeVeau Burr Group LLC | 2024 Q2 | 2026 Q3 | 10 | 410412.84 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3221205&amendid=0 |
| CA\|Oracle\|MANATT PHELPS PHILLIPS | California | Oracle | Technology company |  | MANATT, PHELPS & PHILLIPS, LLP | 2021 Q1 | 2024 Q4 | 13 | 810000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3007065&amendid=0 |
| CA\|Oracle\|CAPITOL ADVOCACY | California | Oracle | Technology company |  | CAPITOL ADVOCACY, LLC | 2025 Q1 | 2026 Q3 | 7 | 500000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3225944&amendid=0 |
| CA\|Salesforce\|NIEMELA PAPPAS ASSOCIATES | California | Salesforce | Technology company |  | Niemela, Pappas and Associates | 2021 Q1 | 2026 Q3 | 23 | 693250.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3219617&amendid=0 |
| CA\|Secure AI Project\|CAPITOL CONNECTION | California | Secure AI Project | Policy group |  | CAPITOL CONNECTION | 2025 Q2 | 2026 Q3 | 6 | 270000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3228468&amendid=0 |
| CA\|SpaceX\|CAPITOL STRATEGIES GROUP | California | SpaceX | Technology company |  | CAPITOL STRATEGIES GROUP, INC. | 2021 Q1 | 2026 Q3 | 23 | 828000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3227671&amendid=0 |
| CA\|TechNet\|SHAW YODER ANTWIH SCHMELZER LANGE | California | TechNet | Trade association |  | Shaw Yoder Antwih Schmelzer & Lange, Inc. | 2022 Q2 | 2026 Q3 | 17 | 434333.30 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3218891&amendid=0 |
| CA\|TechNet\|STRATEGIES 360 | California | TechNet | Trade association |  | Strategies 360, Inc. | 2021 Q1 | 2023 Q4 | 12 | 314000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2871182&amendid=0 |
| CA\|TechNet\|DEVEAU BURR GROUP | California | TechNet | Trade association |  | Deveau Burr Group, LLC | 2024 Q1 | 2026 Q3 | 11 | 310651.97 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3218891&amendid=0 |
| CA\|Y Combinator\|PLATINUM ADVISORS | California | Y Combinator | Investment firm |  | PLATINUM ADVISORS, LLC | 2024 Q3 | 2026 Q3 | 9 | 316522.58 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3225972&amendid=0 |
| NY\|Amazon\|YOSWEIN NEW YORK | New York | Amazon | Technology company | amazon | YOSWEIN NEW YORK, INC. | 2021 H1 | 2026 H1 | 11 | 1362000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829597 |
| NY\|Amazon\|MIRRAM GROUP | New York | Amazon | Technology company | amazon | MIRRAM GROUP LLC | 2021 H1 | 2026 H1 | 11 | 1270200.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829597 |
| NY\|Amazon\|WHITEMAN OSTERMAN HANNA | New York | Amazon | Technology company | amazon | WHITEMAN OSTERMAN & HANNA LLP | 2021 H1 | 2026 H1 | 11 | 657000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829597 |
| NY\|Amazon\|SHEPPARD MULLIN RICHTER HAMPTON | New York | Amazon | Technology company | amazon | SHEPPARD MULLIN RICHTER & HAMPTON LLP | 2024 H1 | 2026 H1 | 5 | 363224.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829597 |
| NY\|Amazon\|CAPITOL STRATEGIES GROUP | New York | Amazon | Technology company | amazon | CAPITOL STRATEGIES GROUP, LLC. | 2023 H2 | 2026 H1 | 6 | 240000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829597 |
| NY\|Amazon\|FEATHERSTONHAUGH WILEY CLYNE | New York | Amazon | Technology company | amazon | FEATHERSTONHAUGH, WILEY & CLYNE, LLP | 2021 H1 | 2023 H2 | 6 | 240000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=544713 |
| NY\|Amazon\|MERCURY PUBLIC AFFAIRS | New York | Amazon | Technology company | amazon | MERCURY PUBLIC AFFAIRS LLC | 2021 H1 | 2023 H2 | 6 | 208000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=544713 |
| NY\|Amazon\|FEATHERSTONHAUGH CLYNE MCCARDLE | New York | Amazon | Technology company | amazon | FEATHERSTONHAUGH, CLYNE & MCCARDLE, LLP | 2024 H1 | 2025 H2 | 4 | 180000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=775742 |
| NY\|Amazon\|FEATHERSTONHAUGH MCCARDLE | New York | Amazon | Technology company | amazon | FEATHERSTONHAUGH & MCCARDLE, LLP | 2026 H1 | 2026 H1 | 1 | 45000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829597 |
| NY\|Amazon\|B2GNY GROUP | New York | Amazon | Technology company | amazon | B2GNY GROUP LLC | 2026 H1 | 2026 H1 | 1 | 12000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829597 |
| NY\|Andreessen Horowitz\|JENKINS PATRICK B ASSOCIATES | New York | Andreessen Horowitz | Investment firm |  | JENKINS, PATRICK B. & ASSOCIATES | 2025 H1 | 2026 H1 | 3 | 135000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=827261 |
| NY\|Andreessen Horowitz\|PARKSIDE GROUP | New York | Andreessen Horowitz | Investment firm |  | THE PARKSIDE GROUP LLC | 2025 H1 | 2026 H1 | 3 | 130000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=827261 |
| NY\|Anthropic\|LONG POINT STRATEGIC ADVISORS | New York | Anthropic | AI company | anthropic | LONG POINT STRATEGIC ADVISORS, INC. | 2025 H2 | 2026 H1 | 2 | 90000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=830518 |
| NY\|Anthropic\|LONDON HOUSE | New York | Anthropic | AI company | anthropic | LONDON HOUSE LLC | 2026 H1 | 2026 H1 | 1 | 12500.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=830518 |
| NY\|Apple\|ROFFE GROUP OF ROBINSONCOLE | New York | Apple | Technology company |  | The Roffe Group of Robinson+Cole | 2022 H1 | 2026 H1 | 9 | 495000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=817747 |
| NY\|Apple\|ROFFE GROUP | New York | Apple | Technology company |  | THE ROFFE GROUP P.C. | 2021 H1 | 2021 H2 | 2 | 108000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=346152 |
| NY\|Chamber of Progress\|J STRATEGIES | New York | Chamber of Progress | Trade association |  | J STRATEGIES INC. | 2021 H2 | 2022 H1 | 2 | 92000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=382780 |
| NY\|Chamber of Progress\|MIRRAM GROUP | New York | Chamber of Progress | Trade association |  | MIRRAM GROUP LLC | 2026 H1 | 2026 H1 | 1 | 60000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=804065 |
| NY\|Chamber of Progress\|NAPLES STRATEGIES | New York | Chamber of Progress | Trade association |  | Naples Strategies, LLC | 2025 H2 | 2026 H1 | 2 | 30000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=804065 |
| NY\|Databricks\|BROWN WEINRAUB ADVISORS | New York | Databricks | Technology company |  | BROWN & WEINRAUB ADVISORS, LLC | 2023 H2 | 2026 H1 | 6 | 107452.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=826587 |
| NY\|Future of Life Institute\|LIM CONSULTING SERVICES | New York | Future of Life Institute | Policy group | fli | Lim Consulting Services LLC | 2025 H2 | 2025 H2 | 1 | 134174.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=782245 |
| NY\|Future of Life Institute\|SURVEILLANCE TECHNOLOGY OVERSIGHT PROJECT | New York | Future of Life Institute | Policy group | fli | SURVEILLANCE TECHNOLOGY OVERSIGHT PROJECT, INC. | 2025 H2 | 2025 H2 | 1 | 57416.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=782245 |
| NY\|Google\|LOCUST STREET GROUP | New York | Google | Technology company | google | LOCUST STREET GROUP | 2021 H1 | 2026 H1 | 7 | 1056600.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829583 |
| NY\|Google\|KASIRER | New York | Google | Technology company | google | KASIRER LLC | 2021 H1 | 2026 H1 | 11 | 992500.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=811762 |
| NY\|Google\|BOLTON ST JOHNS | New York | Google | Technology company | google | BOLTON-ST. JOHNS, LLC | 2021 H1 | 2026 H1 | 11 | 660000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829583 |
| NY\|Google\|JENKINS PATRICK B ASSOCIATES | New York | Google | Technology company | google | JENKINS, PATRICK B. & ASSOCIATES | 2021 H2 | 2026 H1 | 8 | 366000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829583 |
| NY\|Google\|BROWN WEINRAUB ADVISORS | New York | Google | Technology company | google | BROWN & WEINRAUB ADVISORS, LLC | 2024 H1 | 2026 H1 | 5 | 240000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=811762 |
| NY\|Google\|BROWN WEINRAUB | New York | Google | Technology company | google | BROWN & WEINRAUB, PLLC | 2021 H1 | 2023 H2 | 6 | 232000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=544191 |
| NY\|Google\|RED LAND STRATEGY | New York | Google | Technology company | google | RED LAND STRATEGY INC. | 2021 H1 | 2023 H1 | 5 | 180000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=498308 |
| NY\|Google\|HAYES INITIATIVE | New York | Google | Technology company | google | THE HAYES INITIATIVE LLC | 2025 H1 | 2025 H2 | 2 | 110423.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=784352 |
| NY\|Google\|GREENBERG TRAURIG | New York | Google | Technology company | google | GREENBERG TRAURIG, LLP | 2026 H1 | 2026 H1 | 1 | 40000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=829583 |
| NY\|IBM\|BROWN WEINRAUB | New York | IBM | Technology company |  | BROWN & WEINRAUB, PLLC | 2021 H1 | 2023 H2 | 6 | 480000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=546138 |
| NY\|IBM\|HOLLIS PUBLIC AFFAIRS | New York | IBM | Technology company |  | HOLLIS PUBLIC AFFAIRS, INC. | 2023 H1 | 2026 H1 | 7 | 400000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=820160 |
| NY\|IBM\|BROWN WEINRAUB ADVISORS | New York | IBM | Technology company |  | BROWN & WEINRAUB ADVISORS, LLC | 2024 H1 | 2026 H1 | 5 | 368000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=820160 |
| NY\|IBM\|STATEWIDE PUBLIC AFFAIRS | New York | IBM | Technology company |  | STATEWIDE PUBLIC AFFAIRS, INC. | 2024 H1 | 2026 H1 | 5 | 367000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=820160 |
| NY\|IBM\|HILL GOSDECK MCGRAW | New York | IBM | Technology company |  | HILL, GOSDECK & MCGRAW, LLC | 2021 H1 | 2023 H2 | 6 | 220002.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=546138 |
| NY\|IBM\|OSTROFF ASSOCIATES | New York | IBM | Technology company |  | OSTROFF ASSOCIATES, INC. | 2022 H1 | 2022 H1 | 1 | 28000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=376935 |
| NY\|IBM\|CAPITAL HEALTH CONSULTING | New York | IBM | Technology company |  | CAPITAL HEALTH CONSULTING, LLC | 2026 H1 | 2026 H1 | 1 | 6333.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=820160 |
| NY\|IBM\|REID MCNALLY SAVAGE | New York | IBM | Technology company |  | REID MCNALLY AND SAVAGE | 2021 H1 | 2021 H1 | 1 | 5000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=268166 |
| NY\|Intel\|FONTAS ADVISORS NY | New York | Intel | Technology company |  | FONTAS ADVISORS NY LLC | 2021 H2 | 2022 H2 | 3 | 111000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=542962 |
| NY\|Intel\|EAS MJ | New York | Intel | Technology company |  | EAS-MJ LLC | 2024 H1 | 2024 H1 | 1 | 13750.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=632870 |
| NY\|Intel\|NORTHEAST GOVERNMENT CONSULTING | New York | Intel | Technology company |  | NORTHEAST GOVERNMENT CONSULTING, LLC | 2021 H1 | 2021 H2 | 2 | 12000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=539901 |
| NY\|Meta\|HOLLIS PUBLIC AFFAIRS | New York | Meta | Technology company | meta | HOLLIS PUBLIC AFFAIRS, INC. | 2022 H1 | 2025 H2 | 8 | 762500.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=772604 |
| NY\|Meta\|HILL GOSDECK MCGRAW | New York | Meta | Technology company | meta | HILL, GOSDECK & MCGRAW, LLC | 2021 H1 | 2022 H2 | 4 | 192000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=440330 |
| NY\|Meta\|BLUEJACKET STRATEGIES | New York | Meta | Technology company | meta | Bluejacket Strategies | 2024 H2 | 2026 H1 | 4 | 180000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=813142 |
| NY\|Meta\|BROWN WEINRAUB ADVISORS | New York | Meta | Technology company | meta | BROWN & WEINRAUB ADVISORS, LLC | 2025 H1 | 2026 H1 | 3 | 177400.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=813142 |
| NY\|Meta\|DAVIDOFF HUTCHER CITRON | New York | Meta | Technology company | meta | DAVIDOFF HUTCHER & CITRON, LLP. | 2021 H1 | 2021 H2 | 2 | 95000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=339929 |
| NY\|Microsoft\|PARKSIDE GROUP | New York | Microsoft | Technology company | microsoft | THE PARKSIDE GROUP LLC | 2021 H1 | 2026 H1 | 11 | 444750.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=818228 |
| NY\|Microsoft\|GREENBERG TRAURIG | New York | Microsoft | Technology company | microsoft | GREENBERG TRAURIG, LLP | 2021 H1 | 2025 H2 | 10 | 387500.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=774278 |
| NY\|Microsoft\|HOLLIS PUBLIC AFFAIRS | New York | Microsoft | Technology company | microsoft | HOLLIS PUBLIC AFFAIRS, INC. | 2024 H1 | 2026 H1 | 5 | 290000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=818228 |
| NY\|Microsoft\|SHENKER RUSSO CLARK | New York | Microsoft | Technology company | microsoft | SHENKER RUSSO & CLARK LLP | 2022 H1 | 2024 H2 | 6 | 264000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=687323 |
| NY\|Microsoft\|CATALYST GOVERNMENT RELATIONS | New York | Microsoft | Technology company | microsoft | Catalyst Government Relations, LLC | 2025 H1 | 2026 H1 | 3 | 154000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=818228 |
| NY\|Microsoft\|CARNEVALE CONSULTING | New York | Microsoft | Technology company | microsoft | CARNEVALE CONSULTING, LLC | 2021 H1 | 2025 H2 | 10 | 139500.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=774278 |
| NY\|Microsoft\|PARK STRATEGIES | New York | Microsoft | Technology company | microsoft | PARK STRATEGIES, LLC | 2021 H2 | 2024 H1 | 6 | 128000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=630143 |
| NY\|OpenAI\|BOLTON ST JOHNS | New York | OpenAI | AI company | openai | BOLTON-ST. JOHNS, LLC | 2024 H2 | 2026 H1 | 4 | 224790.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=813161 |
| NY\|Oracle\|BOLTON ST JOHNS | New York | Oracle | Technology company |  | BOLTON-ST. JOHNS, LLC | 2023 H1 | 2026 H1 | 7 | 690000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=813216 |
| NY\|Oracle\|FONTAS ADVISORS NY | New York | Oracle | Technology company |  | FONTAS ADVISORS NY LLC | 2024 H1 | 2026 H1 | 5 | 300000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=813216 |
| NY\|Oracle\|MANATT PHELPS PHILLIPS | New York | Oracle | Technology company |  | MANATT, PHELPS & PHILLIPS, LLP | 2021 H1 | 2023 H1 | 5 | 285000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=485513 |
| NY\|Oracle\|RG GROUP | New York | Oracle | Technology company |  | RG GROUP | 2021 H1 | 2023 H1 | 5 | 174000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=485513 |
| NY\|Oracle\|RED LAND STRATEGY | New York | Oracle | Technology company |  | RED LAND STRATEGY INC. | 2021 H1 | 2023 H1 | 4 | 90000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=485513 |
| NY\|Salesforce\|BROWN WEINRAUB | New York | Salesforce | Technology company |  | BROWN & WEINRAUB, PLLC | 2021 H1 | 2023 H2 | 6 | 811666.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=544358 |
| NY\|Salesforce\|BROWN WEINRAUB ADVISORS | New York | Salesforce | Technology company |  | BROWN & WEINRAUB ADVISORS, LLC | 2024 H1 | 2026 H1 | 5 | 325500.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=819029 |
| NY\|Salesforce\|GREENBERG TRAURIG | New York | Salesforce | Technology company |  | GREENBERG TRAURIG, LLP | 2021 H1 | 2024 H1 | 7 | 277500.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=716513 |
| NY\|Salesforce\|OSTROFF ASSOCIATES | New York | Salesforce | Technology company |  | OSTROFF ASSOCIATES, INC. | 2024 H1 | 2026 H1 | 5 | 208000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=819029 |
| NY\|Salesforce\|COJO STRATEGIES | New York | Salesforce | Technology company |  | Cojo Strategies LLC | 2024 H1 | 2026 H1 | 5 | 145000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=819029 |
| NY\|Salesforce\|JMG STRATEGIES | New York | Salesforce | Technology company |  | JMG STRATEGIES INC. | 2024 H1 | 2025 H1 | 3 | 40000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=753532 |
| NY\|Secure AI Project\|ODONNELL ASSOCIATES | New York | Secure AI Project | Policy group |  | O'Donnell & Associates, LLC | 2025 H1 | 2026 H1 | 3 | 142500.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=830852 |
| NY\|Tech:NYC\|SKDKNICKERBOCKER | New York | Tech:NYC | Trade association |  | SKDKNICKERBOCKER LLC | 2024 H1 | 2024 H2 | 2 | 275000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=708078 |
| NY\|Tech:NYC\|BOLTON ST JOHNS | New York | Tech:NYC | Trade association |  | BOLTON-ST. JOHNS, LLC | 2021 H1 | 2023 H2 | 6 | 217000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=543284 |
| NY\|Tech:NYC\|KLINE PUBLIC STRATEGIES | New York | Tech:NYC | Trade association |  | KLINE PUBLIC STRATEGIES LLC | 2024 H1 | 2026 H1 | 5 | 192000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=819958 |
| NY\|Tech:NYC\|LONG POINT STRATEGIC ADVISORS | New York | Tech:NYC | Trade association |  | LONG POINT STRATEGIC ADVISORS, INC. | 2025 H1 | 2026 H1 | 3 | 114000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=819958 |
| NY\|Tech:NYC\|ALBANY STRATEGIC ADVISORS | New York | Tech:NYC | Trade association |  | ALBANY STRATEGIC ADVISORS, LLC | 2024 H1 | 2025 H1 | 3 | 78000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=742363 |
| NY\|TechNet\|ALBANY STRATEGIC ADVISORS | New York | TechNet | Trade association |  | ALBANY STRATEGIC ADVISORS, LLC | 2021 H1 | 2026 H1 | 11 | 399000.00 | https://data.ny.gov/resource/qym9-xzj6.json?form_submission_id=812626 |
