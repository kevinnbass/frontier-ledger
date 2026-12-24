# Event payments by payee

Table `ai-company-event-payees` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payee of the event payments, with the amounts by year.

Note: Spellings of one payee are joined. The last year covers only the first half.

- Rows: 80
- CSV: [ai-company-event-payees.csv](ai-company-event-payees.csv)
- Key: `payee_id`
- Shown on the site at: `#/analysis/ai-company-event-payments`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| payee_id | id | Short key of the payee. |
| payee | string | Payee, with spellings of one name joined. |
| payee_kind | string | Kind of payee: Black, Hispanic or Asian American congressional group; other congressional group; group named for a member; other nonprofit or party; event company or vendor. This site’s grouping, by name. The first kind includes the Congressional Hispanic Leadership Institute and payments filed to a caucus itself. |
| usd_2021 | usd | Amount for 2021. |
| usd_2022 | usd | Amount for 2022. |
| usd_2023 | usd | Amount for 2023. |
| usd_2024 | usd | Amount for 2024. |
| usd_2025 | usd | Amount for 2025. |
| usd_2026_first_half | usd | Amount for January to June 2026. |
| total_usd | usd | Sum of the years shown. |
| payments | integer | Number of payment lines. |
| companies | integer | Number of companies that reported a payment. |
| company_names | list | Those companies, largest sum first, separated by a semicolon. |

## Rows

All 80 rows.

| payee_id | payee | payee_kind | usd_2021 | usd_2022 | usd_2023 | usd_2024 | usd_2025 | usd_2026_first_half | total_usd | payments | companies | company_names |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cbcf | Congressional Black Caucus Foundation | Black, Hispanic or Asian American congressional group | 1775000.00 | 1160000.00 | 1485000.00 | 1959413.00 | 1410000.00 | 195000.00 | 7984413.00 | 39 | 6 | Amazon; Meta; Google; Apple; Microsoft; OpenAI |
| chci | Congressional Hispanic Caucus Institute | Black, Hispanic or Asian American congressional group | 875000.00 | 1110000.00 | 1411700.00 | 995000.00 | 1220000.00 | 105000.00 | 5716700.00 | 43 | 6 | Amazon; Meta; Google; Microsoft; Apple; OpenAI |
| apaics | Asian Pacific American Institute for Congressional Studies | Black, Hispanic or Asian American congressional group | 0.00 | 810000.00 | 0.00 | 75000.00 | 455000.00 | 75000.00 | 1415000.00 | 8 | 4 | Amazon; Google; OpenAI; Meta |
| iri | International Republican Institute | other nonprofit or party | 455000.00 | 5000.00 | 260000.00 | 50000.00 | 0.00 | 60000.00 | 830000.00 | 11 | 5 | Meta; Google; Microsoft; Oracle; Apple |
| chli | Congressional Hispanic Leadership Institute | Black, Hispanic or Asian American congressional group | 105000.00 | 180000.00 | 140000.00 | 180000.00 | 120000.00 | 100000.00 | 825000.00 | 18 | 3 | Amazon; Google; Apple |
| cbc-institute | Congressional Black Caucus Institute | Black, Hispanic or Asian American congressional group | 156250.00 | 10000.00 | 150000.00 | 352500.00 | 100000.00 | 0.00 | 768750.00 | 16 | 4 | Google; Amazon; Apple; Microsoft |
| chc-as-filed | Congressional Hispanic Caucus (as filed) | Black, Hispanic or Asian American congressional group | 0.00 | 0.00 | 205000.00 | 0.00 | 210000.00 | 0.00 | 415000.00 | 3 | 1 | Google |
| gold-house | Gold House Foundation | other nonprofit or party | 0.00 | 0.00 | 90000.00 | 159000.00 | 106500.00 | 0.00 | 355500.00 | 4 | 1 | Meta |
| advoc8 | Advoc8 | event company or vendor | 0.00 | 0.00 | 0.00 | 0.00 | 294235.93 | 0.00 | 294235.93 | 1 | 1 | Meta |
| national-consumers-league | National Consumers League | other nonprofit or party | 15000.00 | 215000.00 | 0.00 | 5000.00 | 0.00 | 0.00 | 235000.00 | 4 | 2 | Google; Meta |
| congressional-club | Congressional Club Museum and Foundation | other congressional group | 25000.00 | 25000.00 | 25000.00 | 25000.00 | 25000.00 | 50000.00 | 175000.00 | 7 | 2 | Oracle; Microsoft |
| national-ace | National ACE | other nonprofit or party | 0.00 | 50000.00 | 75000.00 | 0.00 | 50000.00 | 0.00 | 175000.00 | 3 | 1 | Meta |
| mavericks | Mavericks | other nonprofit or party | 0.00 | 15000.00 | 25000.00 | 50000.00 | 75000.00 | 0.00 | 165000.00 | 4 | 1 | Meta |
| cbc-as-filed | Congressional Black Caucus (as filed) | Black, Hispanic or Asian American congressional group | 0.00 | 0.00 | 150000.00 | 0.00 | 0.00 | 0.00 | 150000.00 | 1 | 1 | Google |
| clyburn-foundation | James E. Clyburn Scholarship and Research Foundation | group named for a member | 35000.00 | 35000.00 | 20000.00 | 15000.00 | 20000.00 | 20000.00 | 145000.00 | 11 | 2 | Microsoft; Amazon |
| unidosus | UnidosUS | other nonprofit or party | 0.00 | 0.00 | 60000.00 | 0.00 | 75000.00 | 0.00 | 135000.00 | 2 | 1 | Google |
| republican-party-of-kentucky-building-fund | Republican Party of Kentucky Building Fund | other nonprofit or party | 0.00 | 0.00 | 100000.00 | 0.00 | 25000.00 | 0.00 | 125000.00 | 2 | 1 | Microsoft |
| internet-education-foundation | Internet Education Foundation | other nonprofit or party | 0.00 | 30000.00 | 0.00 | 30000.00 | 60000.00 | 0.00 | 120000.00 | 3 | 1 | Meta |
| ace-foundation | ACE Foundation | other nonprofit or party | 0.00 | 110000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 110000.00 | 1 | 1 | Google |
| congressional-institute | Congressional Institute | other congressional group | 0.00 | 27500.00 | 30000.00 | 20000.00 | 32500.00 | 0.00 | 110000.00 | 4 | 1 | Meta |
| national-action-network | National Action Network | other nonprofit or party | 0.00 | 10000.00 | 0.00 | 50000.00 | 50000.00 | 0.00 | 110000.00 | 3 | 2 | Meta; Google |
| sandy-hook-promise-foundation | Sandy Hook Promise Foundation | other nonprofit or party | 0.00 | 35000.00 | 25000.00 | 25000.00 | 25000.00 | 0.00 | 110000.00 | 5 | 2 | Meta; Google |
| multiple-vendors | Multiple Vendors | event company or vendor | 0.00 | 0.00 | 107413.15 | 0.00 | 0.00 | 0.00 | 107413.15 | 1 | 1 | Apple |
| congressional-award-foundation | Congressional Award Foundation | other congressional group | 0.00 | 35000.00 | 35000.00 | 35000.00 | 0.00 | 0.00 | 105000.00 | 3 | 1 | Meta |
| league-of-united-latin-american-citizens | League of United Latin American Citizens | other nonprofit or party | 0.00 | 105000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 105000.00 | 1 | 1 | Google |
| john-f-kennedy-center-for-the-performing-arts | John F. Kennedy Center for the Performing Arts | other nonprofit or party | 0.00 | 0.00 | 0.00 | 0.00 | 100000.00 | 0.00 | 100000.00 | 1 | 1 | Anduril |
| public-knowledge | Public Knowledge | other nonprofit or party | 0.00 | 0.00 | 0.00 | 0.00 | 100000.00 | 0.00 | 100000.00 | 1 | 1 | Meta |
| senate-working-group | Senate Working Group | other congressional group | 0.00 | 0.00 | 50000.00 | 50000.00 | 0.00 | 0.00 | 100000.00 | 2 | 1 | Meta |
| sustainable-energy-and-environment-coalition-institute | Sustainable Energy and Environment Coalition Institute | other congressional group | 0.00 | 0.00 | 0.00 | 0.00 | 50000.00 | 50000.00 | 100000.00 | 2 | 1 | Apple |
| with-honor-action | With Honor Action | other nonprofit or party | 0.00 | 0.00 | 100000.00 | 0.00 | 0.00 | 0.00 | 100000.00 | 1 | 1 | Google |
| equality-california | Equality California | other nonprofit or party | 0.00 | 75000.00 | 0.00 | 15000.00 | 0.00 | 0.00 | 90000.00 | 2 | 1 | Meta |
| american-ireland-fund | American Ireland Fund | other nonprofit or party | 0.00 | 10000.00 | 25000.00 | 25000.00 | 25000.00 | 0.00 | 85000.00 | 4 | 1 | Meta |
| congressional-sports-for-charity | Congressional Sports for Charity | other congressional group | 0.00 | 15000.00 | 15000.00 | 25000.00 | 25000.00 | 0.00 | 80000.00 | 4 | 1 | Meta |
| congressional-management-foundation | Congressional Management Foundation | other congressional group | 0.00 | 10000.00 | 0.00 | 0.00 | 35000.00 | 25000.00 | 70000.00 | 4 | 2 | Google; OpenAI |
| haddad-media | Haddad Media | event company or vendor | 0.00 | 0.00 | 0.00 | 0.00 | 40000.00 | 25000.00 | 65000.00 | 2 | 1 | Meta |
| ucc-media-justice | United Church of Christ media ministry | other nonprofit or party | 0.00 | 0.00 | 15000.00 | 30000.00 | 15000.00 | 0.00 | 60000.00 | 4 | 2 | Meta; Google |
| asian-americans-advancing-justice | Asian Americans Advancing Justice | other nonprofit or party | 0.00 | 25000.00 | 25000.00 | 0.00 | 0.00 | 0.00 | 50000.00 | 2 | 1 | Meta |
| naacp-empowerment-programs | NAACP Empowerment Programs | other nonprofit or party | 0.00 | 0.00 | 50000.00 | 0.00 | 0.00 | 0.00 | 50000.00 | 1 | 1 | Google |
| national-urban-league | National Urban League | other nonprofit or party | 0.00 | 0.00 | 0.00 | 50000.00 | 0.00 | 0.00 | 50000.00 | 1 | 1 | Meta |
| washington-international-trade-foundation | Washington International Trade Foundation | other nonprofit or party | 0.00 | 0.00 | 0.00 | 35000.00 | 10000.00 | 0.00 | 45000.00 | 4 | 1 | Meta |
| san-francisco-consumer-action | San Francisco Consumer Action | other nonprofit or party | 20000.00 | 0.00 | 20000.00 | 0.00 | 0.00 | 0.00 | 40000.00 | 2 | 1 | Meta |
| capitol-historical-society | U.S. Capitol Historical Society | other congressional group | 0.00 | 15000.00 | 0.00 | 0.00 | 5000.00 | 20000.00 | 40000.00 | 5 | 2 | Google; Microsoft |
| warehouse-productions | Warehouse Productions | event company or vendor | 0.00 | 0.00 | 0.00 | 0.00 | 40000.00 | 0.00 | 40000.00 | 1 | 1 | Meta |
| taste-of-the-south | Taste of the South | other nonprofit or party | 0.00 | 27500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 27500.00 | 1 | 1 | Meta |
| american-enterprise-institute | American Enterprise Institute | other nonprofit or party | 0.00 | 0.00 | 0.00 | 0.00 | 25000.00 | 0.00 | 25000.00 | 1 | 1 | Meta |
| easter-seals-serving-dc-md-va | Easter Seals Serving DC, MD, VA | other nonprofit or party | 0.00 | 0.00 | 0.00 | 25000.00 | 0.00 | 0.00 | 25000.00 | 1 | 1 | Meta |
| international-foundation-for-electoral-systems | International Foundation for Electoral Systems | other nonprofit or party | 0.00 | 25000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 25000.00 | 1 | 1 | Microsoft |
| mccain-institute | McCain Institute | group named for a member | 0.00 | 0.00 | 0.00 | 25000.00 | 0.00 | 0.00 | 25000.00 | 1 | 1 | Amazon |
| the-center-for-u-s-global-leadership | The Center for U.S. Global Leadership | other nonprofit or party | 0.00 | 0.00 | 0.00 | 25000.00 | 0.00 | 0.00 | 25000.00 | 1 | 1 | Meta |
| the-recording-academy | The Recording Academy | other nonprofit or party | 0.00 | 0.00 | 25000.00 | 0.00 | 0.00 | 0.00 | 25000.00 | 1 | 1 | Amazon |
| women-s-congressional-policy-institute | Women’s Congressional Policy Institute | other congressional group | 25000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 25000.00 | 1 | 1 | Meta |
| federal-communications-bar-association | Federal Communications Bar Association | other nonprofit or party | 0.00 | 20000.00 | 0.00 | 0.00 | 4795.00 | 0.00 | 24795.00 | 4 | 2 | Meta; Google |
| american-friends-of-lubavitch | American Friends of Lubavitch | other nonprofit or party | 0.00 | 0.00 | 18000.00 | 0.00 | 0.00 | 5000.00 | 23000.00 | 2 | 1 | Meta |
| latino-leadership-alliance | Latino Leadership Alliance | other nonprofit or party | 20000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 20000.00 | 1 | 1 | Google |
| congressional-women-s-softball-game | Congressional Women’s Softball Game | other congressional group | 0.00 | 15000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 15000.00 | 1 | 1 | Meta |
| national-women-s-law-center | National Women’s Law Center | other nonprofit or party | 0.00 | 0.00 | 0.00 | 15000.00 | 0.00 | 0.00 | 15000.00 | 1 | 1 | Google |
| project-heal | Project Heal | other nonprofit or party | 0.00 | 0.00 | 15000.00 | 0.00 | 0.00 | 0.00 | 15000.00 | 1 | 1 | Meta |
| tabor-100 | Tabor 100 | other nonprofit or party | 0.00 | 15000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 15000.00 | 1 | 1 | Meta |
| women-s-congressional-staff-foundation | Women’s Congressional Staff Foundation | other congressional group | 15000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 15000.00 | 1 | 1 | Meta |
| asian-americans-for-community-involvement | Asian Americans for Community Involvement | other nonprofit or party | 0.00 | 10000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 1 | 1 | Google |
| chirla-coalition-for-humane-immigrant-rights | CHIRLA Coalition for Humane Immigrant Rights | other nonprofit or party | 10000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 1 | 1 | Meta |
| coco-b-productions | Coco B. Productions | event company or vendor | 0.00 | 0.00 | 0.00 | 10000.00 | 0.00 | 0.00 | 10000.00 | 1 | 1 | OpenAI |
| global-down-syndrome-foundation | Global Down Syndrome Foundation | other nonprofit or party | 0.00 | 10000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 1 | 1 | Meta |
| greater-wichita-partnership | Greater Wichita Partnership | other nonprofit or party | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 0.00 | 10000.00 | 1 | 1 | Oracle |
| los-angeles-business-council | Los Angeles Business Council | other nonprofit or party | 0.00 | 0.00 | 0.00 | 10000.00 | 0.00 | 0.00 | 10000.00 | 1 | 1 | Google |
| march-on | March On! | other nonprofit or party | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 0.00 | 10000.00 | 1 | 1 | Google |
| montana-on-the-rise-economic-summit | Montana "On the Rise" Economic Summit | other nonprofit or party | 0.00 | 10000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 1 | 1 | Meta |
| dragos | Dragos | event company or vendor | 0.00 | 0.00 | 7962.87 | 0.00 | 0.00 | 0.00 | 7962.87 | 1 | 1 | Amazon |
| the-fund-for-american-studies | The Fund for American Studies | other nonprofit or party | 0.00 | 0.00 | 0.00 | 0.00 | 7500.00 | 0.00 | 7500.00 | 1 | 1 | Meta |
| disability-rights-california | Disability Rights California | other nonprofit or party | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 1 | 1 | Google |
| root-stem-catering | Root & Stem Catering | event company or vendor | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 1 | 1 | Apple |
| windows-catering | Windows Catering | event company or vendor | 0.00 | 3484.62 | 0.00 | 0.00 | 0.00 | 0.00 | 3484.62 | 1 | 1 | Apple |
| national-federation-of-the-blind | National Federation of the Blind | other nonprofit or party | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 | 2500.00 | 1 | 1 | Google |
| wyoming-congressional-award | Wyoming Congressional Award | other congressional group | 0.00 | 2500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 1 | 1 | Meta |
| county-of-san-mateo | County of San Mateo | other nonprofit or party | 0.00 | 0.00 | 1000.00 | 0.00 | 1000.00 | 0.00 | 2000.00 | 2 | 1 | Meta |
| duke-s-grocery | Duke’s Grocery | event company or vendor | 0.00 | 2000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 1 | 1 | Apple |
| gravatt-productions | Gravatt Productions | event company or vendor | 1800.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1800.00 | 1 | 1 | Microsoft |
| citizens-budget-commission | Citizens Budget Commission | other nonprofit or party | 1000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 1 | 1 | Google |
| san-mateo-county-veteran-s-commission | San Mateo County Veteran’s Commission | other nonprofit or party | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 1 | 1 | Google |
| silicon-valley-leadership-group | Silicon Valley Leadership Group | other nonprofit or party | 0.00 | 250.00 | 0.00 | 0.00 | 0.00 | 0.00 | 250.00 | 1 | 1 | Google |
