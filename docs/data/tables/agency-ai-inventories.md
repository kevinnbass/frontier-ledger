# AI inventories by agency and year

Table `agency-ai-inventories` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One agency in one year of the federal AI inventories, also where the agency is not in the file.

Note: A zero for an agency that is not in the file says nothing about its use of AI. The 2025 rules moved common office tools from own entries to a short form, so years are not fully comparable.

- Rows: 189
- CSV: [agency-ai-inventories.csv](agency-ai-inventories.csv)
- Key: `inventory_key`
- Shown on the site at: `#/analysis/agency-ai-use-cases`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| inventory_key | id | Agency code and year. |
| agency | string | Agency, under one name for all years. |
| agency_code | id | Short code of the agency. |
| year | year | Year of the inventory. |
| in_file | boolean | true where the consolidated files of that year hold the agency. |
| status | string | What the file holds, or why the agency is not in it. |
| ai_names | string | Which of seven AI names the agency’s inventory of that year prints, in its own entries or its short form. None of these where it prints none. Blank where the agency is not in the file. |
| entries | integer | Uses the agency described one by one. |
| named | integer | Those entries that name any company in the table of entries. |
| named_model | integer | Those entries that print a model name, OpenAI, Anthropic or xAI. |
| named_anthropic | integer | Those entries that print Claude or Anthropic. |
| named_openai | integer | Those entries that print ChatGPT, GPT with a version number or OpenAI. |
| named_gemini | integer | Those entries that print Gemini. |
| named_copilot | integer | Those entries that print Copilot for Microsoft’s assistant. |
| short_lines | integer | Lines of the agency’s short form marked as in use. The form exists for 2025 only. |
| short_named | integer | Those lines that name any company in the table of entries. |
| short_anthropic | integer | Those lines that name Claude or Anthropic. |
| url | url | The agency’s own page where the file’s notes give one, otherwise the consolidated file or the rule that exempts the agency. Blank where the agency is not in the file. |

## Rows

All 189 rows.

| inventory_key | agency | agency_code | year | in_file | status | ai_names | entries | named | named_model | named_anthropic | named_openai | named_gemini | named_copilot | short_lines | short_named | short_anthropic | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CPPBSD-2023 | Committee for Purchase From People Who Are Blind or Significantly Disabled | CPPBSD | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| CPPBSD-2024 | Committee for Purchase From People Who Are Blind or Significantly Disabled | CPPBSD | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| CPPBSD-2025 | Committee for Purchase From People Who Are Blind or Significantly Disabled | CPPBSD | 2025 | true | Short form only | Copilot | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 8 | 8 | 0 | https://www.abilityone.gov/ai.html |
| CFTC-2023 | Commodity Futures Trading Commission | CFTC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| CFTC-2024 | Commodity Futures Trading Commission | CFTC | 2024 | true | Own entries | None of these | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| CFTC-2025 | Commodity Futures Trading Commission | CFTC | 2025 | true | Own entries | None of these | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.cftc.gov/ai |
| CFPB-2023 | Consumer Financial Protection Bureau | CFPB | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| CFPB-2024 | Consumer Financial Protection Bureau | CFPB | 2024 | true | Own entries | None of these | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| CFPB-2025 | Consumer Financial Protection Bureau | CFPB | 2025 | false | Told the Office of Management and Budget it uses no AI |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.consumerfinance.gov/ai/ |
| CSOSA-2023 | Court Services and Offender Supervision Agency | CSOSA | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| CSOSA-2024 | Court Services and Offender Supervision Agency | CSOSA | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| CSOSA-2025 | Court Services and Offender Supervision Agency | CSOSA | 2025 | true | Short form only | Copilot; ChatGPT or OpenAI | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 16 | 15 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| USDA-2023 | Department of Agriculture | USDA | 2023 | true | Own entries | None of these | 39 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| USDA-2024 | Department of Agriculture | USDA | 2024 | true | Own entries | None of these | 89 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| USDA-2025 | Department of Agriculture | USDA | 2025 | true | Own entries | Copilot | 162 | 11 | 0 | 0 | 0 | 0 | 1 | 9 | 5 | 0 | https://www.usda.gov/ai/inventory |
| DOC-2023 | Department of Commerce | DOC | 2023 | true | Own entries | None of these | 49 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| DOC-2024 | Department of Commerce | DOC | 2024 | true | Own entries | Copilot; ChatGPT or OpenAI | 57 | 9 | 2 | 0 | 2 | 0 | 3 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| DOC-2025 | Department of Commerce | DOC | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini; Claude; Palantir; Llama or Meta | 223 | 19 | 8 | 2 | 3 | 4 | 4 | 8 | 7 | 0 | https://www.commerce.gov/about/policies/artificial-intelligence-use-cases-inventory |
| DOD-2023 | Department of Defense | DOD | 2023 | false | Exempt from the reporting rule |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/README.md |
| DOD-2024 | Department of Defense | DOD | 2024 | false | Exempt from the reporting rule |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/README.md |
| DOD-2025 | Department of Defense | DOD | 2025 | false | Exempt from the reporting rule |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/README.md |
| ED-2023 | Department of Education | ED | 2023 | true | Own entries | None of these | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| ED-2024 | Department of Education | ED | 2024 | true | Own entries | None of these | 54 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| ED-2025 | Department of Education | ED | 2025 | true | Own entries | None of these | 56 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.ed.gov/about/ed-overview/artificial-intelligence-ai-guidance |
| DOE-2023 | Department of Energy | DOE | 2023 | true | Own entries | None of these | 178 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| DOE-2024 | Department of Energy | DOE | 2024 | true | Own entries | Copilot; ChatGPT or OpenAI | 79 | 30 | 7 | 0 | 7 | 0 | 3 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| DOE-2025 | Department of Energy | DOE | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini; Claude; Palantir; Grok or xAI | 340 | 119 | 36 | 3 | 26 | 6 | 20 | 19 | 8 | 3 | https://www.energy.gov/cet/doe-ai-use-case-inventory |
| HHS-2023 | Department of Health and Human Services | HHS | 2023 | true | Own entries | ChatGPT or OpenAI | 157 | 3 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| HHS-2024 | Department of Health and Human Services | HHS | 2024 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini; Claude; Palantir | 271 | 53 | 21 | 1 | 20 | 1 | 2 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| HHS-2025 | Department of Health and Human Services | HHS | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini; Claude; Palantir; Llama or Meta; Grok or xAI | 447 | 62 | 18 | 1 | 16 | 0 | 5 | 20 | 18 | 5 | https://www.hhs.gov/programs/topic-sites/ai/use-cases/index.html |
| DHS-2023 | Department of Homeland Security | DHS | 2023 | true | Own entries | None of these | 41 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| DHS-2024 | Department of Homeland Security | DHS | 2024 | true | Own entries | ChatGPT or OpenAI; Llama or Meta | 183 | 6 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| DHS-2025 | Department of Homeland Security | DHS | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini; Claude; Palantir; Llama or Meta | 238 | 22 | 11 | 2 | 9 | 1 | 0 | 12 | 9 | 0 | https://www.dhs.gov/publication/ai-use-case-inventory-library |
| HUD-2023 | Department of Housing and Urban Development | HUD | 2023 | true | Own entries | None of these | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| HUD-2024 | Department of Housing and Urban Development | HUD | 2024 | true | Own entries | None of these | 6 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| HUD-2025 | Department of Housing and Urban Development | HUD | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI | 11 | 3 | 2 | 0 | 2 | 0 | 1 | 8 | 7 | 0 | https://www.hud.gov/ai |
| DOJ-2023 | Department of Justice | DOJ | 2023 | true | Own entries | None of these | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| DOJ-2024 | Department of Justice | DOJ | 2024 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini; Palantir | 240 | 22 | 5 | 0 | 4 | 1 | 2 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| DOJ-2025 | Department of Justice | DOJ | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Palantir | 314 | 33 | 6 | 0 | 6 | 0 | 2 | 0 | 0 | 0 | https://www.justice.gov/ai/ai-inventory |
| DOL-2023 | Department of Labor | DOL | 2023 | true | Own entries | None of these | 18 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| DOL-2024 | Department of Labor | DOL | 2024 | true | Own entries | Copilot; ChatGPT or OpenAI; Llama or Meta | 70 | 19 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| DOL-2025 | Department of Labor | DOL | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini; Claude | 41 | 7 | 2 | 0 | 2 | 0 | 0 | 12 | 8 | 2 | https://www.dol.gov/agencies/oasam/centers-offices/ocio/ai-inventory |
| STATE-2023 | Department of State | STATE | 2023 | true | Own entries | None of these | 31 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| STATE-2024 | Department of State | STATE | 2024 | true | Own entries | ChatGPT or OpenAI | 51 | 2 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| STATE-2025 | Department of State | STATE | 2025 | true | Own entries | ChatGPT or OpenAI; Gemini; Claude; Palantir | 60 | 11 | 3 | 0 | 3 | 0 | 0 | 13 | 9 | 6 | https://www.state.gov/artificial-intelligence/ |
| DOT-2023 | Department of Transportation | DOT | 2023 | true | Own entries | ChatGPT or OpenAI | 14 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| DOT-2024 | Department of Transportation | DOT | 2024 | true | Own entries | ChatGPT or OpenAI; Palantir | 66 | 2 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| DOT-2025 | Department of Transportation | DOT | 2025 | true | Own entries | ChatGPT or OpenAI; Gemini; Palantir | 70 | 4 | 2 | 0 | 1 | 1 | 0 | 9 | 5 | 0 | https://catalog-beta.data.gov/dataset/department-of-transportation-inventory-of-artificial-intelligence-use-cases |
| VA-2023 | Department of Veterans Affairs | VA | 2023 | true | Own entries | None of these | 40 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| VA-2024 | Department of Veterans Affairs | VA | 2024 | true | Own entries | Copilot; ChatGPT or OpenAI; Llama or Meta | 229 | 20 | 6 | 0 | 5 | 0 | 2 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| VA-2025 | Department of Veterans Affairs | VA | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Claude; Llama or Meta | 367 | 13 | 7 | 1 | 5 | 0 | 0 | 9 | 3 | 0 | https://department.va.gov/ai/ai-use-case-inventory/ |
| VAOIG-2023 | Department of Veterans Affairs, Office of Inspector General | VAOIG | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| VAOIG-2024 | Department of Veterans Affairs, Office of Inspector General | VAOIG | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| VAOIG-2025 | Department of Veterans Affairs, Office of Inspector General | VAOIG | 2025 | true | Short form only | Copilot; ChatGPT or OpenAI | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7 | 4 | 0 | https://vaoig.gov/ai |
| DOI-2023 | Department of the Interior | DOI | 2023 | true | Own entries | None of these | 38 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| DOI-2024 | Department of the Interior | DOI | 2024 | true | Own entries | ChatGPT or OpenAI | 180 | 9 | 6 | 0 | 6 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| DOI-2025 | Department of the Interior | DOI | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Claude | 247 | 10 | 3 | 0 | 3 | 0 | 1 | 7 | 5 | 1 | https://www.doi.gov/ai/use-case-inventory |
| TREAS-2023 | Department of the Treasury | TREAS | 2023 | true | Own entries | None of these | 14 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| TREAS-2024 | Department of the Treasury | TREAS | 2024 | true | Own entries | Copilot; Gemini; Palantir; Llama or Meta | 54 | 11 | 2 | 0 | 0 | 1 | 3 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| TREAS-2025 | Department of the Treasury | TREAS | 2025 | true | Own entries | None of these | 129 | 0 | 0 | 0 | 0 | 0 | 0 | 16 | 0 | 0 | https://home.treasury.gov/policy-issues/financial-markets-financial-institutions-and-fiscal-service/treasury-and-artificial-intelligence |
| EAC-2023 | Election Assistance Commission | EAC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| EAC-2024 | Election Assistance Commission | EAC | 2024 | true | Own entries | Copilot | 2 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| EAC-2025 | Election Assistance Commission | EAC | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini; Claude; Grok or xAI | 4 | 2 | 2 | 2 | 2 | 2 | 2 | 15 | 12 | 8 | https://www.eac.gov/AI |
| EPA-2023 | Environmental Protection Agency | EPA | 2023 | true | Own entries | None of these | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| EPA-2024 | Environmental Protection Agency | EPA | 2024 | true | Own entries | Copilot; ChatGPT or OpenAI | 17 | 2 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| EPA-2025 | Environmental Protection Agency | EPA | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI | 29 | 4 | 2 | 0 | 2 | 0 | 0 | 14 | 12 | 0 | https://www.epa.gov/data/ai-use-case-inventory |
| EEOC-2023 | Equal Employment Opportunity Commission | EEOC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| EEOC-2024 | Equal Employment Opportunity Commission | EEOC | 2024 | true | Own entries | None of these | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| EEOC-2025 | Equal Employment Opportunity Commission | EEOC | 2025 | false | List still to come |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| EXIM-2023 | Export-Import Bank of the United States | EXIM | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| EXIM-2024 | Export-Import Bank of the United States | EXIM | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| EXIM-2025 | Export-Import Bank of the United States | EXIM | 2025 | true | Short form only | Copilot | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 16 | 15 | 0 | https://exim.gov/ai-inventory |
| FCA-2023 | Farm Credit Administration | FCA | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FCA-2024 | Farm Credit Administration | FCA | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FCA-2025 | Farm Credit Administration | FCA | 2025 | true | Own entries | None of these | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 10 | 0 | 0 | https://www.fca.gov/required-notices/fcas-use-of-artificial-intelligence |
| FCC-2023 | Federal Communications Commission | FCC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FCC-2024 | Federal Communications Commission | FCC | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FCC-2025 | Federal Communications Commission | FCC | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI | 6 | 2 | 1 | 0 | 1 | 0 | 1 | 7 | 7 | 0 | https://www.fcc.gov/ai |
| FDIC-2023 | Federal Deposit Insurance Corporation | FDIC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FDIC-2024 | Federal Deposit Insurance Corporation | FDIC | 2024 | true | Own entries | None of these | 55 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| FDIC-2025 | Federal Deposit Insurance Corporation | FDIC | 2025 | true | Own entries | Copilot; Llama or Meta | 50 | 3 | 1 | 0 | 0 | 0 | 0 | 14 | 7 | 0 | https://www.fdic.gov/ai |
| FERC-2023 | Federal Energy Regulatory Commission | FERC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FERC-2024 | Federal Energy Regulatory Commission | FERC | 2024 | true | Own entries | None of these | 4 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| FERC-2025 | Federal Energy Regulatory Commission | FERC | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI | 6 | 2 | 0 | 0 | 0 | 0 | 0 | 8 | 6 | 0 | https://www.ferc.gov/media/ai-use-case-inventory |
| FHFA-2023 | Federal Housing Finance Agency | FHFA | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FHFA-2024 | Federal Housing Finance Agency | FHFA | 2024 | true | Own entries | None of these | 18 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| FHFA-2025 | Federal Housing Finance Agency | FHFA | 2025 | true | Own entries | Copilot | 16 | 1 | 0 | 0 | 0 | 0 | 0 | 7 | 4 | 0 | https://www.fhfa.gov/data/artificial-intelligence-use-case-inventory |
| FLRA-2023 | Federal Labor Relations Authority | FLRA | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FLRA-2024 | Federal Labor Relations Authority | FLRA | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FLRA-2025 | Federal Labor Relations Authority | FLRA | 2025 | true | Short form only | Copilot; ChatGPT or OpenAI; Gemini | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 10 | 9 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| FMC-2023 | Federal Maritime Commission | FMC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FMC-2024 | Federal Maritime Commission | FMC | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FMC-2025 | Federal Maritime Commission | FMC | 2025 | false | Told the Office of Management and Budget it uses no AI |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.fmc.gov/about/strategies-budgets-and-performance/artificial-intelligence-ai/ |
| FRB-2023 | Federal Reserve Board | FRB | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FRB-2024 | Federal Reserve Board | FRB | 2024 | true | Own entries | None of these | 50 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| FRB-2025 | Federal Reserve Board | FRB | 2025 | true | Own entries | None of these | 38 | 0 | 0 | 0 | 0 | 0 | 0 | 10 | 0 | 0 | https://www.federalreserve.gov/AI-use-case-inventory.htm |
| FRTIB-2023 | Federal Retirement Thrift Investment Board | FRTIB | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FRTIB-2024 | Federal Retirement Thrift Investment Board | FRTIB | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FRTIB-2025 | Federal Retirement Thrift Investment Board | FRTIB | 2025 | false | Two entries on its page, not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://www.frtib.gov/data/ai_inventory/ |
| FTC-2023 | Federal Trade Commission | FTC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| FTC-2024 | Federal Trade Commission | FTC | 2024 | true | Own entries | ChatGPT or OpenAI | 6 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| FTC-2025 | Federal Trade Commission | FTC | 2025 | true | Own entries | Copilot | 16 | 7 | 0 | 0 | 0 | 0 | 1 | 10 | 7 | 0 | https://www.ftc.gov/ai |
| GSA-2023 | General Services Administration | GSA | 2023 | true | Own entries | None of these | 12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| GSA-2024 | General Services Administration | GSA | 2024 | true | Own entries | Gemini | 24 | 6 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| GSA-2025 | General Services Administration | GSA | 2025 | true | Own entries | Copilot; Gemini; Claude; Llama or Meta | 49 | 2 | 1 | 0 | 0 | 1 | 0 | 12 | 9 | 1 | https://www.gsa.gov/technology/government-it-initiatives/artificial-intelligence/2025-gsa-ai-use-case-inventory |
| IC-2023 | Intelligence agencies | IC | 2023 | false | Exempt from the reporting rule |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/README.md |
| IC-2024 | Intelligence agencies | IC | 2024 | false | Exempt from the reporting rule |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/README.md |
| IC-2025 | Intelligence agencies | IC | 2025 | false | Exempt from the reporting rule |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/README.md |
| UDALL-2023 | Morris K. Udall and Stewart L. Udall Foundation | UDALL | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| UDALL-2024 | Morris K. Udall and Stewart L. Udall Foundation | UDALL | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| UDALL-2025 | Morris K. Udall and Stewart L. Udall Foundation | UDALL | 2025 | true | Short form only | Copilot | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 2 | 0 | https://udall.gov/ai |
| NASA-2023 | National Aeronautics and Space Administration | NASA | 2023 | true | Own entries | ChatGPT or OpenAI | 33 | 3 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| NASA-2024 | National Aeronautics and Space Administration | NASA | 2024 | true | Own entries | None of these | 18 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| NASA-2025 | National Aeronautics and Space Administration | NASA | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini; Claude | 425 | 15 | 4 | 2 | 1 | 1 | 1 | 13 | 10 | 0 | https://www.nasa.gov/ai-inventory/ |
| NARA-2023 | National Archives and Records Administration | NARA | 2023 | true | Own entries | None of these | 5 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| NARA-2024 | National Archives and Records Administration | NARA | 2024 | true | Own entries | None of these | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| NARA-2025 | National Archives and Records Administration | NARA | 2025 | true | Own entries | Gemini | 14 | 2 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | https://www.archives.gov/ai |
| NCUA-2023 | National Credit Union Administration | NCUA | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NCUA-2024 | National Credit Union Administration | NCUA | 2024 | true | Own entries | None of these | 16 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| NCUA-2025 | National Credit Union Administration | NCUA | 2025 | true | Own entries | None of these | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 14 | 0 | 0 | https://ncua.gov/ai |
| NEA-2023 | National Endowment for the Arts | NEA | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NEA-2024 | National Endowment for the Arts | NEA | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NEA-2025 | National Endowment for the Arts | NEA | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 15 | 12 | 0 | https://www.arts.gov/ai |
| NEH-2023 | National Endowment for the Humanities | NEH | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NEH-2024 | National Endowment for the Humanities | NEH | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NEH-2025 | National Endowment for the Humanities | NEH | 2025 | true | Short form only | Copilot; ChatGPT or OpenAI | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 8 | 8 | 0 | https://www.neh.gov/ai-notice |
| NIGC-2023 | National Indian Gaming Commission | NIGC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NIGC-2024 | National Indian Gaming Commission | NIGC | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NIGC-2025 | National Indian Gaming Commission | NIGC | 2025 | true | Own entries | Copilot | 5 | 1 | 0 | 0 | 0 | 0 | 1 | 3 | 1 | 0 | https://www.nigc.gov/nigc-and-artificial-intelligence/ |
| NLRB-2023 | National Labor Relations Board | NLRB | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NLRB-2024 | National Labor Relations Board | NLRB | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NLRB-2025 | National Labor Relations Board | NLRB | 2025 | true | Short form only | Copilot | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7 | 7 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| NSF-2023 | National Science Foundation | NSF | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NSF-2024 | National Science Foundation | NSF | 2024 | true | Own entries | ChatGPT or OpenAI | 16 | 4 | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| NSF-2025 | National Science Foundation | NSF | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Llama or Meta | 17 | 8 | 3 | 0 | 2 | 0 | 1 | 0 | 0 | 0 | https://www.nsf.gov/policies/ai |
| NTSB-2023 | National Transportation Safety Board | NTSB | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NTSB-2024 | National Transportation Safety Board | NTSB | 2024 | true | Own entries | None of these | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| NTSB-2025 | National Transportation Safety Board | NTSB | 2025 | true | Own entries | Copilot | 4 | 1 | 0 | 0 | 0 | 0 | 0 | 14 | 9 | 0 | https://www.ntsb.gov/Pages/data.aspx |
| NRC-2023 | Nuclear Regulatory Commission | NRC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NRC-2024 | Nuclear Regulatory Commission | NRC | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| NRC-2025 | Nuclear Regulatory Commission | NRC | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini | 4 | 2 | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | https://www.nrc.gov/ai/internally-focused |
| OSHRC-2023 | Occupational Safety and Health Review Commission | OSHRC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| OSHRC-2024 | Occupational Safety and Health Review Commission | OSHRC | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| OSHRC-2025 | Occupational Safety and Health Review Commission | OSHRC | 2025 | true | Own entries | None of these | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 5 | 4 | 0 | https://www.oshrc.gov/ai/ |
| OPM-2023 | Office of Personnel Management | OPM | 2023 | true | Own entries | None of these | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| OPM-2024 | Office of Personnel Management | OPM | 2024 | true | Own entries | Copilot; ChatGPT or OpenAI | 2 | 2 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| OPM-2025 | Office of Personnel Management | OPM | 2025 | true | Short form only | Copilot; ChatGPT or OpenAI; Grok or xAI | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 4 | 2 | 0 | https://www.opm.gov/ai/ |
| OSC-2023 | Office of Special Counsel | OSC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| OSC-2024 | Office of Special Counsel | OSC | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| OSC-2025 | Office of Special Counsel | OSC | 2025 | true | Own entries | Copilot | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 6 | 5 | 0 | https://www.osc.gov/resources/ai/ |
| PBGC-2023 | Pension Benefit Guaranty Corporation | PBGC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| PBGC-2024 | Pension Benefit Guaranty Corporation | PBGC | 2024 | true | Own entries | None of these | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| PBGC-2025 | Pension Benefit Guaranty Corporation | PBGC | 2025 | true | Own entries | Copilot | 17 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 3 | 0 | https://www.pbgc.gov/about/information-technology/artificial-intelligence |
| PRC-2023 | Postal Regulatory Commission | PRC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| PRC-2024 | Postal Regulatory Commission | PRC | 2024 | true | Own entries | None of these | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| PRC-2025 | Postal Regulatory Commission | PRC | 2025 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| PT-2023 | Presidio Trust | PT | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| PT-2024 | Presidio Trust | PT | 2024 | true | Own entries | None of these | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| PT-2025 | Presidio Trust | PT | 2025 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| SEC-2023 | Securities and Exchange Commission | SEC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| SEC-2024 | Securities and Exchange Commission | SEC | 2024 | true | Own entries | None of these | 28 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| SEC-2025 | Securities and Exchange Commission | SEC | 2025 | true | Own entries | Copilot | 60 | 3 | 0 | 0 | 0 | 0 | 0 | 13 | 7 | 0 | https://www.sec.gov/ai |
| SBA-2023 | Small Business Administration | SBA | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| SBA-2024 | Small Business Administration | SBA | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| SBA-2025 | Small Business Administration | SBA | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI; Gemini; Claude | 34 | 16 | 10 | 1 | 8 | 5 | 5 | 17 | 9 | 0 | https://www.sba.gov/about-sba/open-government/ai-inventory |
| SSA-2023 | Social Security Administration | SSA | 2023 | true | Own entries | None of these | 14 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| SSA-2024 | Social Security Administration | SSA | 2024 | true | Own entries | None of these | 23 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| SSA-2025 | Social Security Administration | SSA | 2025 | true | Own entries | Copilot; ChatGPT or OpenAI | 33 | 10 | 5 | 0 | 5 | 0 | 1 | 0 | 0 | 0 | https://www.ssa.gov/ai |
| STB-2023 | Surface Transportation Board | STB | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| STB-2024 | Surface Transportation Board | STB | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| STB-2025 | Surface Transportation Board | STB | 2025 | true | Own entries | Copilot | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 9 | 7 | 0 | https://www.stb.gov/ai/ |
| TVA-2023 | Tennessee Valley Authority | TVA | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| TVA-2024 | Tennessee Valley Authority | TVA | 2024 | true | Own entries | None of these | 39 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| TVA-2025 | Tennessee Valley Authority | TVA | 2025 | true | Own entries | Copilot | 59 | 7 | 0 | 0 | 0 | 0 | 2 | 10 | 10 | 0 | https://www.tva.com/information/tva-ai-use-case-inventory |
| USAGM-2023 | United States Agency for Global Media | USAGM | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| USAGM-2024 | United States Agency for Global Media | USAGM | 2024 | true | Own entries | Copilot; ChatGPT or OpenAI | 8 | 2 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| USAGM-2025 | United States Agency for Global Media | USAGM | 2025 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| USAID-2023 | United States Agency for International Development | USAID | 2023 | true | Own entries | None of these | 14 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2023_consolidated_ai_inventory_raw.csv |
| USAID-2024 | United States Agency for International Development | USAID | 2024 | true | Own entries | Llama or Meta | 137 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| USAID-2025 | United States Agency for International Development | USAID | 2025 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| USCCR-2023 | United States Commission on Civil Rights | USCCR | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| USCCR-2024 | United States Commission on Civil Rights | USCCR | 2024 | true | Own entries | Copilot | 2 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| USCCR-2025 | United States Commission on Civil Rights | USCCR | 2025 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| USITC-2023 | United States International Trade Commission | USITC | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| USITC-2024 | United States International Trade Commission | USITC | 2024 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| USITC-2025 | United States International Trade Commission | USITC | 2025 | true | Short form only | Copilot | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 12 | 10 | 0 | https://www.usitc.gov/ai |
| USTDA-2023 | United States Trade and Development Agency | USTDA | 2023 | false | Not in the consolidated file |  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| USTDA-2024 | United States Trade and Development Agency | USTDA | 2024 | true | Own entries | None of these | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| USTDA-2025 | United States Trade and Development Agency | USTDA | 2025 | true | Short form only | Copilot | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 1 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
