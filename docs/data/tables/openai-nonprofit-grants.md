# Grants of OpenAI’s nonprofit

Table `openai-nonprofit-grants` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One grant line to a U.S. organization in a return of OpenAI’s nonprofit.

Note: Grants to individuals and abroad are only in the table of returns.

- Rows: 242
- CSV: [openai-nonprofit-grants.csv](openai-nonprofit-grants.csv)
- Key: `grant_id`
- Shown on the site at: `#/analysis/openai-nonprofit-return`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| grant_id | id | Year and line of the list. |
| tax_year | year | Calendar year of the return. |
| recipient | string | Name of the organization as the return gives it. |
| city | string | City of the recipient’s address. |
| state | string | State of the recipient’s address. |
| ein | string | Tax number of the recipient. Blank where the return gives none. |
| amount_usd | usd | Cash granted in the year. One line can join several payments. |
| purpose | string | Purpose as filed. |
| names_ai | string | Yes if the purpose holds the word AI or artificial intelligence. |
| general_support | string | Yes if the purpose is general operating support. |
| return_url | url | The return, as the tax agency released it. |

## Rows

All 242 rows.

| grant_id | tax_year | recipient | city | state | ein | amount_usd | purpose | names_ai | general_support | return_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2023-001 | 2023 | AI to Benefit People | San Francisco | CA | 320518917 | 100000 | Democratic AI Inputs Grant | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-002 | 2023 | Center for AI Safety Inc | San Francisco | CA | 881751310 | 333333 | Research to ensure AI Safety | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-003 | 2023 | Creative Commons Corporation | Mountain View | CA | 043585301 | 50000 | Research Support | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-004 | 2023 | Duke University | Durham | NC | 560532129 | 333333 | Research AI Morality | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-005 | 2023 | Energize AI Inc | Cambridge | MA |  | 106000 | Democratic AI Inputs Grant | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-006 | 2023 | Harvard College | Boston | MA | 042103580 | 110000 | Democratic AI Inputs Grant | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-007 | 2023 | Inst for Meaning Alignment | Wayland | MA | 923753780 | 104000 | Democratic Fine-tuning Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-008 | 2023 | Khan Academy Inc | Mountain View | CA | 261544963 | 100000 | Khanmigo for School Districts | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-009 | 2023 | New York University | New York | NY | 135562308 | 395000 | Ethics & Journalism Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-010 | 2023 | Operation Hope Inc | Atlanta | GA | 954378084 | 250000 | Research AI Economic Opportunity | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-011 | 2023 | University of Illinois Fdn | St Urbana | IL | 376006007 | 110000 | Inclusive.AI Gifts | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-012 | 2023 | University of Michigan | Ann Arbor | MI | 386006309 | 110000 | Democratic AI Processes Grant | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2023-013 | 2023 | University of Washington | Seattle | WA | 943079432 | 108000 | Democratic AI Inputs Grant | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413189349309791_public.xml |
| 2024-001 | 2024 | Benefits Data Trust | Philadelphia | PA | 203455598 | 100000 | OpenAI Economic Opportunity Prize | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-002 | 2024 | Carnegie Mellon University | Pittsburgh | PA | 250969449 | 950000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-003 | 2024 | Center for AI Safety Inc | San Francisco | CA | 881751310 | 333333 | Research to ensure AI Safety | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-004 | 2024 | Cornell University | Ithaca | NY | 150532082 | 150000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-005 | 2024 | Digital Green Foundation | San Francisco | CA | 262418959 | 100000 | AI Small Scale Farming | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-006 | 2024 | EleutherAI | Washington | DC | 922215190 | 250000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-007 | 2024 | Harvard University | Cambridge | MA | 042103580 | 518000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-008 | 2024 | Khan Academy Inc | Mountain View | CA | 261544963 | 100000 | Khanmigo for School Districts | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-009 | 2024 | Meridian Prime Inc | Brooklyn | NY | 873119171 | 1000000 | AI Safety Fund | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-010 | 2024 | Operation Hope Inc | Los Angeles | CA | 954378084 | 500000 | Research AI Economic Opportunity | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-011 | 2024 | Princeton University | Princeton | NJ | 210634501 | 420000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-012 | 2024 | Recidiviz Inc | Oakland | CA | 852039256 | 50000 | OpenAI Foundation Day Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-013 | 2024 | Stanford University | Redwood City | CA | 941156365 | 524000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-014 | 2024 | Toyota Technological Inst | Chicago | IL | 364479457 | 230000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-015 | 2024 | Turnio PBC | Denver | CO |  | 500000 | LLMs for Education/Health/Economics | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-016 | 2024 | UC Berkeley | Berkeley | CA | 946002123 | 950000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-017 | 2024 | University of Michigan | Ann Arbor | MI | 386006309 | 102000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-018 | 2024 | University of Michigan | Ann Arbor | MI | 386006309 | 170000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-019 | 2024 | University of Pennsylvania | Philadelphia | PA | 231352685 | 150000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-020 | 2024 | University of Texas at Austin | Austin | TX | 746000203 | 180000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-021 | 2024 | University of Virginia | Charlottesville | VA | 546001796 | 200000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2024-022 | 2024 | Washington Univ St Louis | Missouri | MO | 430653611 | 133000 | Superalignment Research Grant | no | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202513219349328476_public.xml |
| 2025-001 | 2025 | 3 DOTS DOWNTOWN | STATE COLLEGE | PA | 834518375 | 40000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-002 | 2025 | 3STRANDS GLOBAL FOUNDATION | SACRAMENTO | CA | 274594317 | 400000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-003 | 2025 | ACCESSOS | SAN FRANCISCO | CA | 842489856 | 63000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-004 | 2025 | AFRICAN AMERICAN COMMUNITY SERVICES AGENCY | SAN JOSE | CA | 942494728 | 200000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-005 | 2025 | AFRO-AMERICAN CULTURAL CENTER INC | CHARLOTTE | NC | 561152286 | 250000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-006 | 2025 | ALL STAR CODE INC | NEW YORK | NY | 900954778 | 75000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-007 | 2025 | ALLIANCE FOR A BETTER COMMUNITY | LOS ANGELES | CA | 311760082 | 325000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-008 | 2025 | AMIGOS TOGETHER FOR KIDS INC | MIAMI | FL | 650361629 | 275000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-009 | 2025 | ARC OF MADISON COUNTY INC | HUNTSVILLE | AL | 630418986 | 462000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-010 | 2025 | BAINBRIDGE YOUTH SERVICES | BAINBRIDGE IS | WA | 237396474 | 67000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-011 | 2025 | BAY AREA VIDEO COALITION INC | SAN FRANCISCO | CA | 942403876 | 349000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-012 | 2025 | BE LOUD STUDIOS | NEW ORLEANS | LA | 833652865 | 47000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-013 | 2025 | BETTER YOUTH INC | LOS ANGELES | CA | 134166295 | 190000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-014 | 2025 | BIG BROTHERS BIG SISTERS OF SOUTHWEST IDAHO INC | BOISE | ID | 820349401 | 104000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-015 | 2025 | BLACK GIRLS DO ENGINEER CORPORATION | WEBSTER | TX | 842245146 | 70000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-016 | 2025 | BOSTON PROJECT MINISTRIES INC | DORCHESTER | MA | 043395307 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-017 | 2025 | BOYS & GIRLS CLUB OF FONTANA | FONTANA | CA | 330443344 | 75000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-018 | 2025 | BOYS & GIRLS CLUBS OF CHAVES & LINCOLN COUNTIES | RUIDOSO | NM | 270586442 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-019 | 2025 | BRIDGE BUILDERS FOUNDATION INC | LOS ANGELES | CA | 330846590 | 240000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-020 | 2025 | CALIFORNIA ASSOCIATION OF AFRICAN AMERICAN SUPERINTENDENTS AND ADMIN | GRANADA HILLS | CA | 263944470 | 330000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-021 | 2025 | CALIFORNIA BLACK WOMEN S COLLECTIVE EMPOWERMENT INSTITUTE | CARSON | CA | 882046704 | 155000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-022 | 2025 | C R L A FOUNDATION | SACRAMENTO | CA | 942800442 | 647000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-023 | 2025 | CAMAI COMMUNITY HEALTH CENTER INC | NAKNEK | AK | 113813698 | 275000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-024 | 2025 | CAPITAL B NEWS INC | NEW YORK | NY | 853905902 | 600000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-025 | 2025 | CAPITALISTS FOR SHARED INCOME | WALNUT CREEK | CA | 862516491 | 6000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-026 | 2025 | CENTER FOR ASIAN AMERICANS UNITED FOR SELF-EMPOWERMENT INC | LOS ANGELES | CA | 954458597 | 123000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-027 | 2025 | CENTER FOR COMMON GROUND | RICHMOND | VA | 824589218 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-028 | 2025 | CENTRAL VALLEY IMMIGRANT INTEGRATION COLLABORATIVE | FRESNO | CA | 830682400 | 140000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-029 | 2025 | CHARITY CULTURAL SERVICES CENTER | SAN FRANCISCO | CA | 942922453 | 100000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-030 | 2025 | CHICANO AWARENESS CENTER INC | OMAHA | NE | 237208431 | 120000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-031 | 2025 | CHILDRENS MUSEUM INC | BLOOMSBURG | PA | 232303460 | 68000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-032 | 2025 | CHINESE CULTURE FOUNDATION OF SAN FRANCISCO | SAN FRANCISCO | CA | 941688190 | 235000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-033 | 2025 | CITIZENS4COMMUNITY INC | SISTERS | OR | 811022094 | 18000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-034 | 2025 | CITY HEIGHTS COMMUNITY DEVELOPMENT CORPORATION | SAN DIEGO | CA | 953661177 | 150000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-035 | 2025 | CODE GIRLS UNITED | KALISPELL | MT | 831174058 | 80000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-036 | 2025 | COLLEGE DREAMS INC | GRANTS PASS | OR | 263161884 | 250000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-037 | 2025 | COLLEGE OF ADAPTIVE ARTS | SARATOGA | CA | 270342896 | 245000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-038 | 2025 | COMMONWEALTH PREVENTION ALLIANCE | PHILIPSBURG | PA | 232013068 | 19000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-039 | 2025 | COMMUN DENVER INC | DENVER | CO | 883021438 | 250000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-040 | 2025 | COMMUNITY INTERVENTIONS | BAKERSFIELD | CA | 854199206 | 57000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-041 | 2025 | COMUNIDADES ORGANIZANDO EL PODER Y LA ACCION LATINA COPAL EDUCATION | MINNEAPOLIS | MN | 831380358 | 350000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-042 | 2025 | COUNCIL OF COMMUNITY HOUSING ORGANIZATIONS | SAN FRANCISCO | CA | 943102891 | 30000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-043 | 2025 | CREATIVE GIRLS ROCK | NASHVILLE | TN | 842460498 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-044 | 2025 | CRESER CAPITAL FUND | SAUSALITO | CA | 853085043 | 114000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-045 | 2025 | CULTURESOURCE | DETROIT | MI | 261476029 | 500000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-046 | 2025 | DEFEND OUR HEALTH | PORTLAND | ME | 383791803 | 165000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-047 | 2025 | DELAWARE ALLIANCE FOR NONPROFIT ADVANCEMENT INC | WILMINGTON | DE | 222792474 | 201000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-048 | 2025 | DENT EDUCATION INC | BALTIMORE | MD | 820782182 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-049 | 2025 | DIAKONIA | COLORADO SPGS | CO | 272274120 | 77000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-050 | 2025 | DIBIA DREAM INC | MIAMI | FL | 471895077 | 150000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-051 | 2025 | DIGITAL DEMOCRACY INSTITUTE OF THE AMERICAS | WASHINGTON | DC | 932427105 | 107000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-052 | 2025 | DIGITAL JUSTICE LAB | LOS ANGELES | CA | 392751819 | 75000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-053 | 2025 | DIGITAL NEST INC | WATSONVILLE | CA | 465757256 | 427000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-054 | 2025 | DIVINE TRUTH UNITY FELLOWSHIP CHURCH | SAN BERNARDINO | CA | 330715010 | 200000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-055 | 2025 | DJM COMMUNITY OUTREACH NFP | FRANKFORT | IL | 990459374 | 15000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-056 | 2025 | DONALDINA CAMERON HOUSE | SAN FRANCISCO | CA | 941618605 | 139000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-057 | 2025 | DOTTIE ROSE FOUNDATION | CHARLOTTE | NC | 823830161 | 65000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-058 | 2025 | DREAMYARD PROJECT INC | BRONX | NY | 133759661 | 600000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-059 | 2025 | DUKE UNIVERSITY | DURHAM | NC | 560532129 | 333333 | MAKING MORAL AI RESEARCH TO INCORPORATE HUMAN MORAL JUDGMENTS INTO AI SYSTEMS AND REGULATE THEIR ACTIONS. | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-060 | 2025 | EAST HARRIS COUNTY EMPOWERMENT COUNCIL | HOUSTON | TX | 270377576 | 240000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-061 | 2025 | EDU FUTURO | ARLINGTON | VA | 541914671 | 400000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-062 | 2025 | EL RESCATE | LOS ANGELES | CA | 954307587 | 100000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-063 | 2025 | EL SOL NEIGHBORHOOD EDUCATIONAL CENTER | SAN BERNARDINO | CA | 330552297 | 600000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-064 | 2025 | ELLA BAKER INSTITUTE INC | BROOKLYN | NY | 873037131 | 52000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-065 | 2025 | EMERALD SOUTH ECONOMIC DEVELOPMENT COLLABORATIVE | CHICAGO | IL | 831478837 | 291000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-066 | 2025 | EPHRATA PUBLIC LIBRARY | EPHRATA | PA | 231635919 | 15000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-067 | 2025 | ERADICATE HATE GLOBAL SUMMIT | PITTSBURGH | PA | 922221894 | 300000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-068 | 2025 | ESQ APPRENTICE | OAKLAND | CA | 473060656 | 75000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-069 | 2025 | F Y EYE INC | NEW YORK | NY | 043815653 | 75000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-070 | 2025 | FABNEWPORT | NEWPORT | RI | 463237048 | 100000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-071 | 2025 | FAMILY ALLIANCE FOR COUNSELING TOOLS & RESOLUTION | SANTA CLARA | CA | 262177441 | 61000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-072 | 2025 | FIRST CONGREGATIONAL CHURCH | WESTFIELD | NJ | 221510211 | 58000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-073 | 2025 | FOOT SOLDIERS PARK INC | SELMA | AL | 861479452 | 250000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-074 | 2025 | FRANKLIN TOWNSHIP FOOD BANK | SOMERSET | NJ | 222406472 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-075 | 2025 | LATISHAS HOUSE FOUNDATION INC | WILLIAMSBURG | VA | 900949431 | 174000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-076 | 2025 | FUND FOR PUBLIC HOUSING INC | NEW YORK | NY | 474915755 | 650000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-077 | 2025 | GRACE-MAR SERVICES INC | CHARLOTTE | NC | 800235887 | 75000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-078 | 2025 | GROUNDSWELL COMMUNITY MURAL PROJECT INC | BROOKLYN | NY | 113427213 | 170000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-079 | 2025 | GRYPHON PLACE | KALAMAZOO | MI | 382808685 | 600000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-080 | 2025 | HEALTHY ARCHULETA INC | PAGOSA SPGS | CO | 872588549 | 78000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-081 | 2025 | HEARTLAND FORWARD | BENTONVILLE | AR | 842515642 | 429000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-082 | 2025 | HISPANAS ORGANIZED FOR POLITICAL EQUALITY-CALIFORNIA | LOS ANGELES | CA | 954718409 | 490000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-083 | 2025 | HISPANIC CENTER OF WESTERN MICHIGAN INC | GRAND RAPIDS | MI | 382265825 | 424000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-084 | 2025 | HOLLYWOOD 4WRD | LOS ANGELES | CA | 882448896 | 100000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-085 | 2025 | HOMEBOY ART ACADEMY INC | LOS ANGELES | CA | 861230263 | 199000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-086 | 2025 | IF PROJECT | SEATTLE | WA | 821848230 | 69000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-087 | 2025 | ILLINOIS PHILHARMONIC ORCHESTRA | PARK FOREST | IL | 363293300 | 40000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-088 | 2025 | INCOME MOVEMENT FOUNDATION | PORTLAND | OR | 850995395 | 100000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-089 | 2025 | INCOME TO SUPPORT ALL FOUNDATION | WASHINGTON | DC | 923252997 | 179000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-090 | 2025 | INK PEOPLE INC | EUREKA | CA | 943056179 | 460000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-091 | 2025 | INTERFAITH COMMUNITY HOUSING OF DELAWARE INC | WILMINGTON | DE | 510298556 | 177000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-092 | 2025 | INTERNATIONAL EXAMINER | SEATTLE | WA | 911131892 | 49000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-093 | 2025 | IOLA FOUNDATION | LOS ANGELES | CA | 261906629 | 190000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-094 | 2025 | BOSLER MEMORIAL LIBRARY | CARLISLE | PA | 231381007 | 9000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-095 | 2025 | JUST HARVEST EDUCATION FUND | PITTSBURGH | PA | 251555571 | 160000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-096 | 2025 | KESHET DANCE COMPANY | ALBUQUERQUE | NM | 850436623 | 175000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-097 | 2025 | KIDZNOTES | DURHAM | NC | 270446845 | 45000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-098 | 2025 | KULTIVATE LABS | SAN FRANCISCO | CA | 821081068 | 170000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-099 | 2025 | LA COCINA | FORT COLLINS | CO | 833592629 | 142000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-100 | 2025 | LEGAL AID SOCIETY OF SAN BERNARDINO | SAN BERNADINO | CA | 951997024 | 439000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-101 | 2025 | LIBERATED SUCCESS INC | BROOKLYN | NY | 852654866 | 25000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-102 | 2025 | LIGHTS CAMERA DISCOVER | TEMPE | AZ | 465004833 | 72000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-103 | 2025 | LITTLE BROTHERS FRIENDS OF THE ELDERLY - BOSTON INC | BOSTON | MA | 042681294 | 125000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-104 | 2025 | LOAVES FISHES & COMPUTERS INC | SALINAS | CA | 270187805 | 65000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-105 | 2025 | LONG BEACH JOURNALISM INITIATIVE INC | LONG BEACH | CA | 934121848 | 95000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-106 | 2025 | FOUNDATION FOR LOS ANGELES JOURNALISM | LOS ANGELES | CA | 882065705 | 170000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-107 | 2025 | MAKE A DAY FOUNDATION | COLUMBUS | OH | 823422637 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-108 | 2025 | MAKE PROJECTS | SAN DIEGO | CA | 883399336 | 80000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-109 | 2025 | MARTIN LUTHER KING JR CENTER FOR NON VIOLENT SOCIAL CHANGE INC | ATLANTA | GA | 581030989 | 500000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-110 | 2025 | MAUI ROOTS REBORN | KAHULUI | HI | 994100110 | 119000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-111 | 2025 | MCKINLEYVILLE COMMUNITY COLLABORATIVE | MCKINLEYVILLE | CA | 680445130 | 300000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-112 | 2025 | MEDIA ARTS CENTER SAN DIEGO | SAN DIEGO | CA | 330871577 | 200000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-113 | 2025 | MERGE OPPORTUNITIES INC | LONG BEACH | CA | 881698309 | 46000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-114 | 2025 | MERRICK COMMUNITY SERVICES | SAINT PAUL | MN | 410693851 | 460000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-115 | 2025 | MIDTOWN UTICA COMMUNITY CENTER | UTICA | NY | 471353432 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-116 | 2025 | MILE HIGH MINISTRIES | DENVER | CO | 840782214 | 90000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-117 | 2025 | MILPA | SALINAS | CA | 832137871 | 250000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-118 | 2025 | FILL MINISTRIES INC | CUMMING | GA | 462706835 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-119 | 2025 | MOCKINGBIRD SOCIETY | SEATTLE | WA | 912051340 | 383000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-120 | 2025 | MONGABAYORG CORPORATION | MENLO PARK | CA | 453714703 | 407000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-121 | 2025 | MOVEIUS CONTEMPORARY BALLET INC | WASHINGTON | DC | 462580700 | 84000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-122 | 2025 | MURALISM | VALLEY VILLAGE | CA | 831950137 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-123 | 2025 | NATIONAL CRIME VICTIM LAW INSTITUTE | PORTLAND | OR | 710879090 | 31000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-124 | 2025 | NATIONAL INSTITUTE FOR WORKERS RIGHTS | CONCORD | CA | 262270705 | 58000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-125 | 2025 | NATIVE AMERICAN JOURNALISTS ASSOCIATION | NORMAN | OK | 526105010 | 100000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-126 | 2025 | NAVIGATE THE MAZE TO ACHIEVEMENT | BROOKLYN | NY | 811566527 | 35000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-127 | 2025 | NEIGHBOR TO NEIGHBOR MINISTRIES | RALEIGH | NC | 562016457 | 120000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-128 | 2025 | NEUTRAL ZONE | ANN ARBOR | MI | 383407568 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-129 | 2025 | NORTHERN CALIFORNIA EDUCATIONAL TELEVISION ASSN INC | REDDING | CA | 941569300 | 120000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-130 | 2025 | NORTHERN NEVADA LITERACY COUNCIL | RENO | NV | 880208520 | 227000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-131 | 2025 | NYTAG INC | NEW YORK | NY | 811370263 | 75000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-132 | 2025 | ONE MEDIA | PORTLAND | OR | 934797624 | 43000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-133 | 2025 | ONLY7SECONDS | CHELAN | WA | 871356736 | 91000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-134 | 2025 | OPENHOUSE | SAN FRANCISCO | CA | 943337955 | 550000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-135 | 2025 | OREGON ENTREPRENEURS FORUM | PORTLAND | OR | 931058377 | 56000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-136 | 2025 | PAWSWITHCAUSE | LAKE STEVENS | WA | 842263128 | 27000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-137 | 2025 | PICO CALIFORNIA | LOS ANGELES | CA | 872249221 | 450000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-138 | 2025 | PLAYA VISTA JOB OPPORTUNITIES AND BUSINESS SERVICES | LOS ANGELES | CA | 954706948 | 273000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-139 | 2025 | PRO YOUTH AND FAMILIES INC | SACRAMENTO | CA | 942795430 | 540000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-140 | 2025 | PROGRAM FOR FEMALE OFFENDERS OF SOUTH CENTRAL PENNSYLVANIA INC | YORK | PA | 251580223 | 62000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-141 | 2025 | PROGRESS FOR GOOD INC | BROOKLYN | NY | 823293766 | 64000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-142 | 2025 | PROJECT EQUITY | OAKLAND | CA | 862938689 | 600000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-143 | 2025 | PUBLIC HEALTH ADVOCATES | DAVIS | CA | 954723901 | 445000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-144 | 2025 | RADIO BILINGUE INC | FRESNO | CA | 942472322 | 400000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-145 | 2025 | REACH OUT WEST END | UPLAND | CA | 952642747 | 750000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-146 | 2025 | READY TO SUCCEED | LOS ANGELES | CA | 832282113 | 500000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-147 | 2025 | REALITY CHANGERS | SAN DIEGO | CA | 263757305 | 257000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-148 | 2025 | RED HOOK ART PROJECT INC | BROOKLYN | NY | 266658925 | 72000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-149 | 2025 | RESTORE HOPE INC | LITTLE ROCK | AR | 811068852 | 698000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-150 | 2025 | RURAL OPPORTUNITY INSTITUTE | ROCKY MOUNT | NC | 991735506 | 160000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-151 | 2025 | SACRAMENTO YOUTH CENTER | SACRAMENTO | CA | 843656643 | 170000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-152 | 2025 | SAFE ORGANIZED SPACES RICHMOND | RICHMOND | CA | 862836343 | 160000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-153 | 2025 | SAN DIEGO PUBLIC LIBRARY FOUNDATION | SAN DIEGO | CA | 330959608 | 100000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-154 | 2025 | SAN FRANCISCO WOMENS CENTERS | SAN FRANCISCO | CA | 941730620 | 200000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-155 | 2025 | SEAL FUTURE FOUNDATION INC | NEW YORK | NY | 460565393 | 375000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-156 | 2025 | SERVICE TO SCHOOL | SAN FRANCISCO | CA | 463566678 | 85000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-157 | 2025 | SIGMA BETA XI INC | MORENO VALLEY | CA | 300779014 | 155000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-158 | 2025 | SIKH AMERICAN LEGAL DEFENSE AND EDUCATION FUND INC | WASHINGTON | DC | 043382840 | 150000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-159 | 2025 | SILENCE THE SHAME INC | ATLANTA | GA | 822004573 | 95000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-160 | 2025 | SISKIYOU COUNTY JOB COUNCIL | YREKA | CA | 770409029 | 85000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-161 | 2025 | SOCIAL CREATURES INC | BROOKLYN | NY | 851248669 | 59000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-162 | 2025 | SOCIAL ENTERPRISE GREENHOUSE | PROVIDENCE | RI | 260163730 | 170000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-163 | 2025 | SOCIAL JUSTICE LEARNING INSTITUTE INC | INGLEWOOD | CA | 263413373 | 419000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-164 | 2025 | SOURCE LGBT CENTER INC | VISALIA | CA | 811907707 | 250000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-165 | 2025 | SOUTH END COMMUNITY OUTREACH MINISTRIES SECOM | GRAND RAPIDS | MI | 383038706 | 15000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-166 | 2025 | SOVA INNOVATION HUB CORPORATION | SOUTH BOSTON | VA | 842208618 | 60000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-167 | 2025 | EAST BAY SPANISH SPEAKING CITIZENS FOUNDATION | OAKLAND | CA | 941628221 | 70000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-168 | 2025 | SPRINGBOARD TO OPPORTUNITIES | JACKSON | MS | 461917760 | 481000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-169 | 2025 | ST ANNS WAREHOUSE INC | BROOKLYN | NY | 112665242 | 50000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-170 | 2025 | STEM FROM DANCE | BROOKLYN | NY | 461793936 | 240000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-171 | 2025 | STEMARTS LAB | EL PRADO | NM | 850798517 | 36000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-172 | 2025 | SUICIDE PREVENTION COALITION OF EAGLE VALLEY | EAGLE | CO | 900996653 | 100000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-173 | 2025 | CENTER FOR ARTIFICIAL INTELLIGENCE SAFETY INC | SAN FRANCISCO | CA | 881751310 | 333334 | AI SAFETY RESEARCH ON POWER-SEEKING BEHAVIOR, AUTOMATED MORAL DECISION-MAKING, AND TROJAN-HORSE AGENTS. | yes | no | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-174 | 2025 | THE FORBES FUNDS | PITTSBURGH | PA | 251418095 | 209000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-175 | 2025 | THE GIVING KITCHEN INITIATIVE INC | ATLANTA | GA | 462176788 | 250000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-176 | 2025 | THEKELSEY | SAN FRANCISCO | CA | 842909645 | 310000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-177 | 2025 | THE KNOWLEDGE HOUSE FELLOWSHIP INC | BRONX | NY | 472747713 | 600000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-178 | 2025 | THE LIGHTHOUSE BLACK GIRL PROJECT | JACKSON | MS | 822064693 | 182000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-179 | 2025 | LUNAR FOUNDATION | AUSTIN | TX | 934154707 | 48000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-180 | 2025 | THE NATIONAL FEDERATION FOR JUST COMMUNITIES OF WESTERN NEW YORK | AMHERST | NY | 203185568 | 25000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-181 | 2025 | NEWS LITERACY PROJECT INC | WASHINGTON | DC | 274011343 | 500000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-182 | 2025 | STORIES OF US INC | NEW YORK | NY | 991508834 | 111000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-183 | 2025 | THE SYNOD OF THE COVENANT PRESBYTERIAN CHURCH USA | BLOOMFLD HLS | MI | 314423895 | 94000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-184 | 2025 | THEATRE SQUARED INC | FAYETTEVILLE | AR | 201016258 | 275000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-185 | 2025 | THREE RIVERS YOUNG PEOPLES ORCHESTRAS | PITTSBURGH | PA | 251286759 | 90000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-186 | 2025 | TOMORROWS LEADERS NYC | BROOKLYN | NY | 453943245 | 75000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-187 | 2025 | TRANSGENDER DISTRICT COMPANY | SAN FRANCISCO | CA | 922302661 | 137000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-188 | 2025 | TRIBAL EDUCATION DEPARTMENTS NATIONAL ASSEMBLY CO | OKLAHOMA CITY | OK | 200347239 | 225000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-189 | 2025 | TWO RIVER TIMES FOUNDATION | RED BANK | NJ | 863503437 | 150000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-190 | 2025 | UPSOLVE INC | BROOKLYN | NY | 821736267 | 360000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-191 | 2025 | URGENT INC | MIAMI | FL | 650516506 | 137000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-192 | 2025 | VALLEY INITIATIVE FOR DEVELOPMENT AND ADVANCEMENT | MERCEDES | TX | 742768931 | 250000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-193 | 2025 | VALLEY ONWARD | MERCED | CA | 853811059 | 95000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-194 | 2025 | VEGGIELUTION | SAN JOSE | CA | 272021333 | 300000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-195 | 2025 | VETERANS FOR ALL VOTERS | BRENTWOOD | MO | 861852155 | 158000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-196 | 2025 | VOICES OF PACIFIC ISLAND NATIONS VPIN | KINGSTON | WA | 472497194 | 36000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-197 | 2025 | WARRIORS & QUIET WATERS FOUNDATION | BOZEMAN | MT | 208837637 | 250000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-198 | 2025 | WELCOMING CENTER FOR NEW PENNSYLVANIANS | PHILADELPHIA | PA | 233001411 | 292000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-199 | 2025 | WOMEN OF COLOR ON THE MOVE | SACRAMENTO | CA | 471508649 | 25000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-200 | 2025 | WOMEN ON THE RISE GEORGIA | FAIRBURN | GA | 994304846 | 75000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-201 | 2025 | WOMENS ECONOMIC SELF-SUFFICIENCY TEAM CORP | ALBUQUERQUE | NM | 850367809 | 345000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-202 | 2025 | WORCESTER YOUTH CENTER INC | WORCESTER | MA | 043245867 | 150000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-203 | 2025 | YOUTH 2 LEADERS EDUCATION FOUNDATION | BAKERSFIELD | CA | 770398516 | 225000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-204 | 2025 | YOUTH ACTION PROGRAMS AND HOMES INC | NEW YORK | NY | 133203701 | 160000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-205 | 2025 | YOUTH LAW CENTER | SAN FRANCISCO | CA | 941715280 | 500000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-206 | 2025 | YOUTHBEAT | OAKLAND | CA | 992013083 | 120000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| 2025-207 | 2025 | YOUNG WOMENS CHRISTIAN ASSOCIATION OF PITTSBURGH | PITTSBURGH | PA | 250965639 | 275000 | GENERAL OPERATING SUPPORT | no | yes | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
