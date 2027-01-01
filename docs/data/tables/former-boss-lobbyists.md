# Lobbyists with a former boss in Congress

Table `former-boss-lobbyists` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One lobbyist with at least one former boss who sits in Congress.

Note: Includes the lobbyists who reported no gift.

- Rows: 347
- CSV: [former-boss-lobbyists.csv](former-boss-lobbyists.csv)
- Key: `lobbyist`
- Shown on the site at: `#/analysis/lobbyists-who-give-to-former-bosses`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| lobbyist | string | Name of the lobbyist as filed. |
| former_bosses | string | Members for whom the lobbyist once worked. |
| ties | integer | Number of these members. |
| gave_to_former_boss | string | yes where a gift to at least one of them was found. |
| former_boss_usd | usd | Sum of the gifts to former bosses. |
| gave_outside_joint_funds | string | yes where at least one gift to a former boss went to a fund that is not a joint fund. |
| members_given | integer | Sitting members to whom the lobbyist gave, former bosses included. |
| all_members_usd | usd | Sum of the gifts to sitting members. |
| most_to | string | Who got the largest sum: former boss, other member, equal, or nobody where no gift was found. |
| gave_while_named | string | yes where a gift to a former boss falls between the first and last quarter in which the companies’ reports name the lobbyist. |
| companies | string | Companies and groups whose lobbying reports name this person since 2021. |
| first_quarter | string | First quarter in which such a report names this person. |
| last_quarter | string | Last quarter in which such a report names this person. |

## Rows

All 347 rows.

| lobbyist | former_bosses | ties | gave_to_former_boss | former_boss_usd | gave_outside_joint_funds | members_given | all_members_usd | most_to | gave_while_named | companies | first_quarter | last_quarter |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ABBEY OVERLAND | Joni Ernst | 1 | no | 0.00 | no | 1 | 500.00 | other member | no | Amazon; Palantir | 2022 Q4 | 2026 Q3 |
| ADAM HECHAVARRIA | Todd Young | 1 | yes | 1000.00 | yes | 12 | 11041.20 | other member | yes | Americans for Responsible Innovation; Intel | 2021 Q1 | 2026 Q3 |
| AISLING MCDONOUGH | Brian Schatz | 1 | no | 0.00 | no | 5 | 5500.00 | other member | no | Meta | 2025 Q1 | 2025 Q4 |
| ALEXANDER PERKINS | Ron Wyden | 1 | no | 0.00 | no | 33 | 27850.00 | other member | no | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2021 Q2 | 2026 Q3 |
| ALEXANDER SILBEY | James E. Clyburn | 1 | no | 0.00 | no | 110 | 997000.00 | other member | no | Palantir | 2021 Q1 | 2023 Q2 |
| ALEXIS AAFEDT | John Hoeven | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Amazon | 2024 Q3 | 2026 Q3 |
| ALLEN SOUZA | Mike Johnson | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Palantir | 2024 Q1 | 2024 Q2 |
| ALLEN L. THOMPSON III | Bennie G. Thompson | 1 | no | 0.00 | no | 24 | 44300.00 | other member | no | Intel | 2021 Q1 | 2026 Q2 |
| ALLISON FEIKES | Susan M. Collins | 1 | no | 0.00 | no | 4 | 1270.00 | other member | no | Palantir | 2021 Q3 | 2022 Q1 |
| ALYENE MLINAR | John Barrasso; Steve Scalise | 2 | yes | 16500.00 | yes | 5 | 18000.00 | former boss | yes | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2023 Q4 | 2026 Q3 |
| AMIRAH SALAAM | André Carson | 1 | yes | 100.00 | yes | 3 | 3500.00 | other member | no | Microsoft | 2021 Q3 | 2022 Q3 |
| AMY SWONGER | Mitch McConnell | 1 | yes | 8300.00 | yes | 46 | 100900.00 | other member | yes | Anduril; Palantir; Salesforce; SpaceX | 2021 Q2 | 2025 Q4 |
| ANDERSON R HEIMAN | Ron Wyden | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Amazon; Google; Microsoft | 2021 Q1 | 2022 Q1 |
| ANDERSON HELTON | Roger F. Wicker | 1 | no | 0.00 | no | 2 | 1000.00 | other member | no | Amazon; Apple; Meta | 2025 Q1 | 2026 Q3 |
| ANDREW FLICK | Jim Costa; Seth Moulton | 2 | yes | 500.00 | yes | 20 | 8550.00 | other member | yes | AMD; Palantir; Scale AI | 2025 Q1 | 2026 Q3 |
| ANDREW JONES | Ben Ray Luján | 1 | yes | 8000.00 | yes | 64 | 50000.00 | former boss | yes | Amazon; Apple | 2021 Q1 | 2024 Q3 |
| ANDREW OKUYIGA | Lloyd Doggett | 1 | no | 0.00 | no | 5 | 4650.00 | other member | no | Amazon | 2021 Q1 | 2022 Q3 |
| ANDREW CARR PALMER | Charles J. ”Chuck” Fleischmann | 1 | no | 0.00 | no | 19 | 37650.00 | other member | no | Amazon | 2021 Q1 | 2026 Q1 |
| ANDREW USYK | Kirsten E. Gillibrand | 1 | no | 0.00 | no | 41 | 61000.00 | other member | no | Nvidia; Palantir | 2025 Q3 | 2026 Q3 |
| ANGELA EBINER | Alex Padilla; Zoe Lofgren | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | Intel | 2021 Q1 | 2021 Q1 |
| ANNA YU HEGRENESS | Richard Blumenthal | 1 | no | 0.00 | no | 1 | 500.00 | other member | no | Google | 2021 Q4 | 2026 Q1 |
| ANNE GAYMAN | Lisa Murkowski | 1 | no | 0.00 | no | 1 | 500.00 | other member | no | Microsoft | 2023 Q1 | 2024 Q2 |
| ANNE KIERIG | Richard J. Durbin | 1 | no | 0.00 | no | 1 | 250.00 | other member | no | Amazon | 2021 Q2 | 2022 Q2 |
| ANNE MACMILLAN | Nancy Pelosi | 1 | yes | 3900.00 | yes | 98 | 156604.37 | other member | yes | Apple; SpaceX | 2021 Q1 | 2026 Q3 |
| ANNE WALL | Richard J. Durbin | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Google | 2024 Q1 | 2024 Q2 |
| ANNIE WOLF | Pete Sessions; Steve Scalise | 2 | yes | 12500.00 | yes | 1 | 12500.00 | former boss | yes | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2024 Q3 | 2026 Q3 |
| APRIL JONES | Amy Klobuchar | 1 | yes | 1000.00 | yes | 12 | 16600.00 | other member | yes | Apple | 2021 Q4 | 2026 Q3 |
| ARI GIOVENCO | Mike Thompson | 1 | yes | 1000.00 | yes | 4 | 2500.00 | former boss | yes | Amazon | 2021 Q1 | 2026 Q3 |
| ARI ZIMMERMAN | John R. Carter | 1 | yes | 2550.00 | yes | 19 | 21450.00 | other member | yes | Palantir | 2023 Q4 | 2024 Q2 |
| ARIEL MARSHALL | Jeanne Shaheen | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Scale AI | 2025 Q4 | 2026 Q3 |
| ARSHI SIDDIQUI | Nancy Pelosi | 1 | no | 0.00 | no | 70 | 280400.00 | other member | no | Apple; Center for AI Safety Action Fund; Salesforce | 2021 Q4 | 2026 Q3 |
| ARTHUR DENNIS SIDNEY | Henry C. ”Hank” Johnson, Jr. | 1 | yes | 4050.00 | yes | 3 | 4550.00 | former boss | yes | AMD | 2022 Q2 | 2025 Q3 |
| ASHLI SCOTT PALMER | James E. Clyburn | 1 | yes | 11000.00 | yes | 16 | 45850.00 | other member | yes | Oracle | 2022 Q1 | 2026 Q3 |
| AUSTIN HIGGINBOTHAM | Mark Alford; Pat Fallon; Ralph Norman | 3 | no | 0.00 | no | 0 | 0.00 | nobody | no | Anthropic | 2026 Q1 | 2026 Q3 |
| BENJAMIN MERKEL | Patty Murray | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Anthropic | 2026 Q1 | 2026 Q3 |
| BENJAMIN NAPIER | Steve Scalise | 1 | yes | 2500.00 | no | 1 | 2500.00 | former boss | yes | Andreessen Horowitz | 2025 Q2 | 2026 Q3 |
| BERNIE ROBINSON | James P. McGovern | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Oracle | 2021 Q1 | 2021 Q2 |
| BRADLEY HAYES | Tommy Tuberville | 1 | no | 0.00 | no | 2 | 1500.00 | other member | no | Intel; Oracle | 2025 Q4 | 2026 Q3 |
| BRANDON FITZGERALD WEBB | Robin L. Kelly | 1 | yes | 150.00 | yes | 8 | 7400.00 | other member | yes | Amazon | 2021 Q1 | 2026 Q3 |
| BRANDT ANDERSON | Jim Banks; Ted Cruz; Todd Young | 3 | yes | 6625.00 | yes | 43 | 37825.00 | former boss | yes | Nvidia; Palantir | 2023 Q4 | 2026 Q3 |
| BRENDAN DUNN | Mitch McConnell | 1 | yes | 3300.00 | yes | 56 | 266450.00 | other member | yes | Amazon | 2022 Q2 | 2026 Q3 |
| BRETT BAKER | Chuck Grassley; Mike Crapo | 2 | yes | 6500.00 | yes | 57 | 84150.00 | other member | yes | Oracle | 2022 Q2 | 2026 Q3 |
| BRIAN GREER | Charles E. Schumer | 1 | yes | 5500.00 | yes | 59 | 155991.00 | other member | yes | Intel; Oracle; Palantir | 2021 Q1 | 2023 Q3 |
| BRIAN THOMAS MCGUIRE | Mitch McConnell | 1 | yes | 8600.00 | yes | 46 | 69600.00 | former boss | yes | Palantir | 2023 Q4 | 2024 Q3 |
| BRIAN MCKEON | Jeanne Shaheen | 1 | no | 0.00 | no | 8 | 2550.00 | other member | no | Oracle; Salesforce | 2021 Q1 | 2021 Q3 |
| BRIANNE MILLER | James E. Risch | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Anthropic | 2026 Q3 | 2026 Q3 |
| BRITTAN SPECHT | Tom McClintock | 1 | no | 0.00 | no | 3 | 2000.00 | other member | no | AMD; Center for AI Safety Action Fund; Microsoft | 2024 Q4 | 2026 Q3 |
| BRITTANY JOHNSON HERNANDEZ | Steve Cohen | 1 | yes | 1000.00 | yes | 45 | 57666.67 | other member | no | Google | 2021 Q4 | 2023 Q4 |
| CARMENCITA WHONDER | Charles E. Schumer | 1 | no | 0.00 | no | 2 | 1000.00 | other member | no | Palantir | 2023 Q4 | 2024 Q3 |
| CAROLINE CANFIELD | Jerry Moran | 1 | yes | 19150.00 | no | 18 | 58900.00 | former boss | yes | Oracle | 2024 Q3 | 2026 Q3 |
| CATHERINE EDMONSON | Henry Cuellar | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Amazon; Palantir; SpaceX | 2021 Q1 | 2022 Q3 |
| CATLIN O'NEILL | Nancy Pelosi | 1 | no | 0.00 | no | 2 | 750.00 | other member | no | Microsoft | 2022 Q2 | 2026 Q3 |
| CEDRIC GRANT | Hakeem S. Jeffries | 1 | yes | 1500.00 | yes | 31 | 24400.00 | other member | yes | Amazon; Meta; Palantir | 2023 Q2 | 2026 Q3 |
| CHARLES CARITHERS | Bennie G. Thompson | 1 | yes | 2250.00 | yes | 26 | 34800.00 | other member | yes | Google; Palantir; Scale AI | 2023 Q2 | 2026 Q3 |
| CHARLES SYDNOR | Joe Wilson; John Boozman | 2 | yes | 15500.00 | yes | 30 | 64300.00 | former boss | yes | Intel; Oracle | 2021 Q1 | 2026 Q1 |
| CHARLES TRUXAL | Kat Cammack; Morgan Luttrell; Scott Franklin | 3 | no | 0.00 | no | 0 | 0.00 | nobody | no | Salesforce | 2026 Q3 | 2026 Q3 |
| CHONYA DAVIS-JOHNSON | Joyce Beatty; Troy A. Carter | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | Meta; Microsoft | 2025 Q1 | 2026 Q3 |
| CHRISTINA MCGARRY DAVID | Mario Diaz-Balart | 1 | yes | 1500.00 | yes | 1 | 1500.00 | former boss | no | Palantir | 2023 Q3 | 2024 Q2 |
| CHRISTOPHER BRINSON | Mike Rogers | 1 | no | 0.00 | no | 18 | 37387.37 | other member | no | SpaceX | 2025 Q1 | 2026 Q3 |
| CHRISTOPHER GILLOTT | Bill Cassidy | 1 | yes | 4500.00 | yes | 12 | 18500.00 | former boss | yes | Google; Palantir | 2021 Q1 | 2025 Q2 |
| CHRISTOPHER HODGSON | Steve Scalise | 1 | yes | 29100.00 | no | 48 | 88100.00 | former boss | yes | AMD; Anduril; Google; Scale AI | 2022 Q1 | 2026 Q3 |
| CHRISTOPHER JAVENS | Chuck Grassley | 1 | yes | 7800.00 | yes | 25 | 86653.00 | other member | yes | Amazon; Apple | 2021 Q1 | 2026 Q3 |
| CHRISTOPHER RANDLE | Hakeem S. Jeffries | 1 | no | 0.00 | no | 16 | 31400.00 | other member | no | Meta | 2021 Q1 | 2026 Q3 |
| CHRISTY WOODRUFF | Mike Lee | 1 | no | 0.00 | no | 1 | 1000.00 | other member | no | Google | 2022 Q4 | 2026 Q3 |
| CLARE CHMIEL | Doris O. Matsui | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Amazon | 2023 Q1 | 2023 Q2 |
| COLLEEN BELL | Richard Blumenthal | 1 | yes | 1000.00 | yes | 7 | 8000.00 | other member | yes | Apple | 2023 Q1 | 2025 Q1 |
| CONOR CARNEY | John W. Rose | 1 | no | 0.00 | no | 18 | 28000.00 | other member | no | Meta | 2026 Q3 | 2026 Q3 |
| CORNELIUS LANE MCGRATH II | Jerry Moran | 1 | yes | 4500.00 | no | 11 | 15000.00 | former boss | yes | Apple | 2022 Q2 | 2026 Q3 |
| COURTNEY TEMPLE | Thom Tillis | 1 | no | 0.00 | no | 2 | 1250.00 | other member | no | Meta | 2021 Q1 | 2025 Q2 |
| CURTIS PHILIP | Bill Cassidy; Chuck Grassley | 2 | no | 0.00 | no | 25 | 27500.00 | other member | no | Amazon | 2024 Q4 | 2026 Q3 |
| CYRUS ARTZ | Mike Johnson; Virginia Foxx | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | SpaceX | 2026 Q2 | 2026 Q3 |
| DANA JAMAL THOMPSON | Maxine Waters | 1 | yes | 11400.00 | yes | 60 | 154583.34 | other member | yes | Google; Palantir | 2021 Q1 | 2026 Q3 |
| DANIEL CHEEVER | Todd Young | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Intel | 2025 Q1 | 2026 Q3 |
| DANIEL GOMEZ | Deb Fischer | 1 | no | 0.00 | no | 1 | 100.00 | other member | no | Google | 2025 Q1 | 2026 Q3 |
| DANIEL KIDERA | Charles E. Schumer | 1 | no | 0.00 | no | 2 | 4000.00 | other member | no | Meta | 2021 Q1 | 2025 Q1 |
| DANIEL SMITH | Cory A. Booker | 1 | no | 0.00 | no | 3 | 1250.00 | other member | no | Google | 2026 Q2 | 2026 Q3 |
| DAO NGUYEN | Adam B. Schiff | 1 | yes | 3500.00 | yes | 57 | 54555.00 | former boss | yes | Google; Scale AI | 2022 Q1 | 2024 Q4 |
| DARREN ACHORD | Steve Scalise | 1 | no | 0.00 | no | 1 | 500.00 | other member | no | Amazon; Google | 2021 Q1 | 2026 Q3 |
| DAVID CASTAGNETTI | Edward J. Markey | 1 | yes | 1000.00 | yes | 7 | 7050.00 | other member | no | Anduril; IBM | 2021 Q1 | 2021 Q4 |
| DAVID H. K. EATON | Joyce Beatty | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | IBM | 2021 Q1 | 2021 Q1 |
| DAVID ALEXANDER MARTEN | Maria Cantwell | 1 | yes | 6600.00 | yes | 5 | 11867.75 | former boss | yes | Microsoft | 2023 Q2 | 2026 Q3 |
| DAVID NATONSKI | Gregory F. Murphy | 1 | no | 0.00 | no | 6 | 2250.00 | other member | no | Microsoft | 2022 Q4 | 2024 Q3 |
| DAVID PAUL PELUSO | Gus M. Bilirakis | 1 | yes | 12600.00 | yes | 23 | 59750.00 | other member | yes | Americans for Responsible Innovation; Anthropic; Google; Intel | 2021 Q1 | 2026 Q3 |
| DAVID SCHWIETERT | John Thune | 1 | yes | 1750.00 | yes | 19 | 15750.00 | other member | no | OpenAI | 2025 Q4 | 2025 Q4 |
| DAVID SHAHOULIAN | Zoe Lofgren | 1 | yes | 250.00 | yes | 2 | 1250.00 | other member | yes | Intel; Nvidia | 2021 Q4 | 2026 Q2 |
| DAVID R THOMAS | Zoe Lofgren | 1 | yes | 12005.00 | yes | 83 | 169964.25 | former boss | yes | AMD; Andreessen Horowitz; Anduril; Databricks; IBM; Meta; Scale AI | 2021 Q1 | 2026 Q3 |
| DAVID WEINBERG | Gary C. Peters | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Google | 2026 Q3 | 2026 Q3 |
| DEAN AGUILLEN | Nancy Pelosi | 1 | no | 0.00 | no | 50 | 120950.00 | other member | no | Meta | 2021 Q1 | 2024 Q1 |
| DONALD KENT | Frank D. Lucas; Ron Johnson | 2 | yes | 1000.00 | yes | 24 | 38800.00 | other member | yes | Google; Nvidia; Oracle | 2021 Q1 | 2026 Q3 |
| DOUG SCHWARTZ | John Thune | 1 | yes | 18500.00 | yes | 34 | 85500.00 | former boss | yes | Encode AI | 2026 Q1 | 2026 Q3 |
| DOUGLASS CALIDAS | Amy Klobuchar | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Americans for Responsible Innovation | 2024 Q1 | 2026 Q3 |
| DREW GRIFFIN | Robert E. Latta | 1 | yes | 11100.00 | yes | 41 | 80950.00 | former boss | yes | Apple; Palantir | 2023 Q1 | 2026 Q2 |
| DUSTIN TODD | Paul Tonko | 1 | yes | 1000.00 | yes | 3 | 2500.00 | equal | no | Amazon | 2021 Q1 | 2022 Q3 |
| EARL SCOTT FLOOD | Robin L. Kelly; Terri A. Sewell | 2 | yes | 1000.00 | yes | 1 | 1000.00 | former boss | yes | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2025 Q4 | 2026 Q3 |
| EBONY SIMPSON | Al Green; Henry C. ”Hank” Johnson, Jr. | 2 | yes | 2000.00 | yes | 24 | 25750.00 | other member | yes | Meta; Microsoft | 2021 Q1 | 2026 Q3 |
| ELANA BROITMAN | Kirsten E. Gillibrand | 1 | yes | 6000.00 | yes | 14 | 22750.00 | former boss | yes | Google | 2025 Q1 | 2026 Q3 |
| ELIZABETH BENNETT | Andy Barr; Brett Guthrie; Mitch McConnell | 3 | yes | 5000.00 | yes | 29 | 20050.00 | former boss | yes | Oracle | 2021 Q3 | 2023 Q1 |
| ELIZABETH TEED GRIFFIN | Bruce Westerman | 1 | yes | 4000.00 | yes | 22 | 18850.00 | former boss | no | Scale AI | 2024 Q1 | 2024 Q1 |
| ELIZABETH T MURRAY | Mike Thompson; Steny H. Hoyer | 2 | yes | 2000.00 | yes | 32 | 61100.00 | other member | no | Amazon | 2023 Q1 | 2025 Q3 |
| ELIZABETH GREY STANLEY | Charles E. Schumer; Joseph D. Morelle | 2 | yes | 2500.00 | yes | 43 | 49450.00 | other member | yes | Oracle | 2022 Q1 | 2026 Q3 |
| ELIZABETH THOMPSON | John Garamendi | 1 | yes | 1000.00 | yes | 1 | 1000.00 | former boss | yes | Palantir | 2023 Q1 | 2024 Q2 |
| ELLEN SCHRANTZ | Darrell Issa | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Amazon | 2021 Q1 | 2022 Q3 |
| EMILY KATHRINE LAVERY | Tim Scott | 1 | yes | 2500.00 | yes | 4 | 4000.00 | former boss | no | Google | 2024 Q4 | 2026 Q2 |
| EMILY H MURRY | Ken Calvert | 1 | no | 0.00 | no | 39 | 100550.00 | other member | no | Amazon | 2023 Q1 | 2026 Q3 |
| ERIC ZULKOSKY | Steve Scalise | 1 | yes | 40000.00 | no | 39 | 117000.00 | former boss | yes | Apple; Microsoft; Oracle | 2021 Q1 | 2025 Q2 |
| ERIN VAN GULICK ADRIAN | Maria Cantwell | 1 | yes | 1000.00 | yes | 1 | 1000.00 | former boss | yes | Intel | 2021 Q1 | 2026 Q3 |
| ERSKINE W WELLS | Roger F. Wicker | 1 | yes | 23800.00 | yes | 66 | 189400.00 | former boss | yes | Databricks; Nvidia | 2025 Q3 | 2026 Q3 |
| EVAN GIESEMANN | Mark Pocan; Terri A. Sewell | 2 | yes | 750.00 | yes | 4 | 1750.00 | equal | no | IBM | 2024 Q2 | 2024 Q2 |
| FLYNN RICO-JOHNSON | Amy Klobuchar; Doris O. Matsui | 2 | yes | 500.00 | yes | 1 | 500.00 | former boss | yes | Nvidia | 2025 Q3 | 2026 Q3 |
| FRED HUMPHRIES | Sanford D. Bishop, Jr. | 1 | yes | 3000.00 | yes | 64 | 173260.00 | other member | yes | Microsoft | 2021 Q1 | 2026 Q3 |
| GEORGE Z. HULL | Zoe Lofgren | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Apple | 2021 Q1 | 2026 Q3 |
| GLADYS BARCENA | Linda T. Sánchez | 1 | yes | 500.00 | yes | 3 | 1500.00 | equal | yes | Google | 2022 Q3 | 2026 Q3 |
| GORDON HUNTER BATES | Mitch McConnell | 1 | yes | 8300.00 | yes | 77 | 220650.00 | other member | no | OpenAI | 2025 Q1 | 2025 Q1 |
| GREGORY M LOUER | Marsha Blackburn | 1 | yes | 3000.00 | yes | 6 | 6000.00 | former boss | yes | Intel | 2024 Q1 | 2024 Q4 |
| GREGORY SUNSTRUM | Debbie Dingell | 1 | no | 0.00 | no | 24 | 9750.00 | other member | no | Nvidia | 2025 Q3 | 2026 Q3 |
| HAZEN CLAY MARSHALL | Mitch McConnell | 1 | yes | 7600.00 | yes | 55 | 115275.00 | other member | yes | Google | 2021 Q3 | 2026 Q3 |
| HEATHER MCHUGH | Charles E. Schumer; Nydia M. Velázquez | 2 | yes | 3300.00 | yes | 30 | 91430.00 | other member | no | Oracle | 2022 Q1 | 2026 Q3 |
| HELEN TOLAR | John Boozman | 1 | yes | 8250.00 | yes | 24 | 25750.00 | former boss | yes | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2021 Q1 | 2026 Q3 |
| HOLLI PANDOL | J. French Hill | 1 | yes | 3500.00 | yes | 1 | 3500.00 | former boss | no | Anthropic | 2026 Q3 | 2026 Q3 |
| IAN RAYDER | Debbie Wasserman Schultz | 1 | yes | 3000.00 | yes | 36 | 25500.00 | former boss | yes | Intel; Oracle | 2021 Q1 | 2026 Q3 |
| ISRAEL S KLEIN | Charles E. Schumer; Edward J. Markey | 2 | yes | 12200.00 | yes | 91 | 266697.30 | other member | yes | Intel; Oracle | 2021 Q1 | 2026 Q3 |
| IVELISSE ALEXANDRA PORROA-GARCIA | Raul Ruiz | 1 | yes | 3250.00 | yes | 19 | 9550.00 | former boss | yes | Cohere; Google | 2023 Q3 | 2026 Q3 |
| JACK WILKINSON | J. French Hill | 1 | yes | 10250.00 | yes | 1 | 10250.00 | former boss | yes | Amazon | 2025 Q3 | 2026 Q1 |
| JACOB L. TRIOLO | Todd Young | 1 | yes | 15000.00 | yes | 27 | 150642.00 | other member | no | Apple | 2024 Q2 | 2024 Q2 |
| JACOBUS VREEBURG | Elise M. Stefanik | 1 | no | 0.00 | no | 9 | 9000.00 | other member | no | Anthropic; Apple | 2025 Q3 | 2026 Q3 |
| JAKOB JOHNSEN | Harold Rogers | 1 | yes | 750.00 | yes | 6 | 3000.00 | former boss | yes | IBM | 2025 Q1 | 2026 Q3 |
| JAMES TYLER GRIMM | Darrell Issa; Jim Jordan | 2 | yes | 6000.00 | no | 18 | 47500.00 | other member | yes | Apple; OpenAI; Palantir | 2025 Q1 | 2026 Q3 |
| JAMES JOCHUM | Chuck Grassley | 1 | yes | 3000.00 | yes | 4 | 5000.00 | former boss | yes | Google | 2021 Q1 | 2025 Q4 |
| JAMES MILAM JOHNSON | Cindy Hyde-Smith; Steve Scalise | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | Salesforce | 2026 Q2 | 2026 Q2 |
| JAMES WILLIAMS | John Thune | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Anthropic; Apple | 2026 Q2 | 2026 Q3 |
| JAMIE JONES MILLER | Robert J. Wittman | 1 | yes | 250.00 | yes | 1 | 250.00 | former boss | yes | Google | 2021 Q1 | 2021 Q4 |
| JARED KERSEY POWELL | Laurel M. Lee | 1 | no | 0.00 | no | 7 | 5750.00 | other member | no | Anthropic | 2025 Q2 | 2026 Q3 |
| JA'RON SMITH | Tim Scott | 1 | yes | 5000.00 | yes | 11 | 17553.57 | equal | no | Microsoft | 2024 Q1 | 2025 Q1 |
| JASON KANTER | Jack Reed; Rosa L. DeLauro | 2 | yes | 1500.00 | yes | 3 | 2050.00 | former boss | yes | IBM | 2022 Q2 | 2025 Q1 |
| JASON YAWORSKE | Warren Davidson | 1 | no | 0.00 | no | 1 | 500.00 | other member | no | AMD; Center for AI Safety Action Fund; Microsoft | 2024 Q4 | 2026 Q3 |
| JEFF BJORNSTAD | Adam Smith; Patty Murray; Rick Larsen | 3 | yes | 51750.00 | yes | 72 | 190991.41 | former boss | yes | Oracle | 2022 Q2 | 2022 Q4 |
| JEFFREY GARY | Maria Cantwell | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Amazon | 2022 Q2 | 2022 Q3 |
| JEFFREY SCOTT NANCE | Steny H. Hoyer | 1 | no | 0.00 | no | 7 | 6250.00 | other member | no | Oracle | 2021 Q4 | 2026 Q3 |
| JEFFREY SHAPIRO | Adrian Smith | 1 | yes | 14500.00 | yes | 38 | 101250.00 | other member | yes | Meta; Microsoft | 2021 Q1 | 2026 Q3 |
| JENNIFER BROWN | Charles E. Schumer | 1 | no | 0.00 | no | 12 | 19600.00 | other member | no | Andreessen Horowitz | 2025 Q1 | 2026 Q3 |
| JENNIFER HAYNES | Bill Cassidy; Darrell Issa; John Kennedy; Joni Ernst | 4 | no | 0.00 | no | 2 | 2000.00 | other member | no | Apple; Hugging Face | 2024 Q4 | 2026 Q3 |
| JENNIFER STEWART | Gregory W. Meeks | 1 | yes | 5000.00 | yes | 58 | 280400.00 | other member | yes | Meta; Microsoft | 2021 Q1 | 2026 Q3 |
| JENNIFER STORIPAN | Joyce Beatty | 1 | no | 0.00 | no | 20 | 8396.00 | other member | no | Microsoft | 2021 Q1 | 2022 Q4 |
| JENNIFER TREUTEL | Amy Klobuchar | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Palantir | 2023 Q3 | 2023 Q4 |
| JESSICA CALIO | Michael R. Turner; Virginia Foxx | 2 | no | 0.00 | no | 11 | 21950.00 | other member | no | Anduril | 2025 Q3 | 2026 Q3 |
| JESSICA MARTINEZ | Frank Pallone, Jr.; Marc A. Veasey; Martin Heinrich | 3 | yes | 250.00 | yes | 3 | 2250.00 | other member | no | Amazon; Google; Salesforce | 2021 Q4 | 2023 Q1 |
| JESUS AARON HERNANDEZ | Jack Reed | 1 | yes | 750.00 | yes | 3 | 1450.00 | former boss | yes | Amazon | 2021 Q1 | 2026 Q3 |
| JIMMY PEACOCK | Ashley Hinson; Eric Schmitt | 2 | yes | 8000.00 | yes | 20 | 26000.00 | former boss | yes | AMD; Anduril; Google | 2025 Q3 | 2026 Q3 |
| JOE ELLIS | Max L. Miller | 1 | yes | 2500.00 | no | 3 | 4500.00 | former boss | no | Databricks | 2025 Q4 | 2026 Q2 |
| JOEL MILLER | Brett Guthrie | 1 | yes | 5500.00 | yes | 7 | 14800.00 | former boss | yes | Microsoft | 2022 Q2 | 2024 Q4 |
| JOHN BOHANAN | Steny H. Hoyer | 1 | yes | 25905.00 | yes | 15 | 58705.00 | former boss | no | Anduril | 2026 Q3 | 2026 Q3 |
| JOHN BRANSCOME | Amy Klobuchar | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Meta | 2021 Q4 | 2026 Q3 |
| JOHN MULLIGAN | Adam Smith | 1 | yes | 3500.00 | yes | 31 | 32250.00 | other member | yes | Microsoft | 2021 Q1 | 2024 Q4 |
| JOHN NOONAN | Tom Cotton | 1 | no | 0.00 | no | 1 | 520.52 | other member | no | Palantir | 2024 Q1 | 2025 Q4 |
| JOHN REISING | Austin Scott; Steve Scalise | 2 | yes | 3500.00 | yes | 37 | 28250.00 | former boss | yes | Nvidia; Palantir | 2025 Q1 | 2026 Q3 |
| JOLEEN RIVERA | Kirsten E. Gillibrand | 1 | no | 0.00 | no | 6 | 2700.00 | other member | no | Amazon | 2022 Q4 | 2026 Q3 |
| JON ADAME | Marsha Blackburn | 1 | no | 0.00 | no | 2 | 1500.00 | other member | no | AMD; Andreessen Horowitz; Anduril; Databricks; IBM; Meta; Scale AI | 2025 Q2 | 2026 Q3 |
| JONATHAN VAN BUREN | Erin Houchin; Todd Young | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | Scale AI | 2025 Q4 | 2026 Q3 |
| JONATHAN SUMNER HALE | Maria Cantwell | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Americans for Responsible Innovation | 2025 Q4 | 2026 Q3 |
| JONATHAN HILER | Tom Cotton | 1 | no | 0.00 | no | 35 | 70450.00 | other member | no | Amazon; Andreessen Horowitz; Apple; OpenAI; Oracle; Palantir; SpaceX | 2021 Q1 | 2026 Q3 |
| JONATHAN PYATT | Debbie Wasserman Schultz | 1 | yes | 1000.00 | yes | 27 | 24750.00 | other member | yes | OpenAI | 2025 Q2 | 2026 Q3 |
| JORDAN MONTGOMERY HAAS | Henry Cuellar | 1 | no | 0.00 | no | 5 | 1200.00 | other member | no | Intel | 2021 Q4 | 2026 Q3 |
| JORDAN STOICK | Roger F. Wicker; Shelley Moore Capito | 2 | yes | 1000.00 | yes | 16 | 22000.00 | other member | no | Encode AI | 2026 Q3 | 2026 Q3 |
| JOSE BORJON | Henry Cuellar; Ruben Gallego; Vicente Gonzalez | 3 | yes | 26500.00 | yes | 67 | 188535.00 | former boss | yes | Amazon; IBM; Microsoft; OpenAI; Salesforce | 2021 Q1 | 2026 Q3 |
| JOSEPH BARTLETT | Elise M. Stefanik | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Google | 2026 Q3 | 2026 Q3 |
| JOSEPH EDWARD BROWN III | John Boozman; Shelley Moore Capito | 2 | yes | 500.00 | yes | 1 | 500.00 | former boss | yes | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2025 Q3 | 2026 Q3 |
| JOSEPH EAVES | Paul Tonko | 1 | yes | 3000.00 | yes | 5 | 4700.00 | former boss | yes | Microsoft | 2021 Q1 | 2024 Q1 |
| JOSEPH G. FAWKNER | Carol D. Miller | 1 | yes | 4500.00 | yes | 6 | 8500.00 | former boss | yes | Amazon | 2026 Q1 | 2026 Q2 |
| JOSEPH J HACK | Deb Fischer | 1 | yes | 500.00 | yes | 21 | 31050.00 | other member | no | Microsoft | 2023 Q4 | 2023 Q4 |
| JOSEPH GARY LAI | Roger F. Wicker | 1 | yes | 23300.00 | yes | 46 | 156925.00 | former boss | yes | Andreessen Horowitz; Nvidia | 2025 Q1 | 2026 Q3 |
| JOSEPH ORLANDO | Frank Pallone, Jr.; Janice D. Schakowsky | 2 | yes | 7500.00 | yes | 12 | 12490.00 | former boss | yes | Amazon; Palantir | 2025 Q1 | 2026 Q3 |
| JOSH ALTMAN | Jon Ossoff | 1 | no | 0.00 | no | 2 | 400.00 | other member | no | Anduril | 2025 Q3 | 2026 Q3 |
| JOSH ARNOLD | Cynthia M. Lummis; Jim Jordan | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | Andreessen Horowitz | 2025 Q1 | 2026 Q3 |
| JUAN J. RANGEL | Linda T. Sánchez | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Microsoft | 2021 Q1 | 2021 Q1 |
| JULIE EDDY ROKALA | Doris O. Matsui | 1 | yes | 26000.00 | yes | 37 | 108850.00 | former boss | yes | Intel | 2021 Q1 | 2023 Q4 |
| JUSTIN MATURO | Derek Tran; Mark Takano | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | Anthropic | 2026 Q1 | 2026 Q3 |
| JUSTIN OSWALD | Grace Meng | 1 | yes | 2000.00 | yes | 24 | 14000.00 | former boss | yes | OpenAI | 2024 Q1 | 2026 Q3 |
| JUSTIN SOK | Jason Smith | 1 | yes | 14925.00 | yes | 33 | 67050.00 | former boss | yes | Amazon | 2024 Q2 | 2025 Q4 |
| K. SCOTT RAAB | Mitch McConnell | 1 | yes | 1000.00 | yes | 10 | 11500.00 | other member | no | Andreessen Horowitz | 2026 Q2 | 2026 Q3 |
| KAADE WALLACE | Amy Klobuchar; Betty McCollum | 2 | no | 0.00 | no | 16 | 7435.00 | other member | no | Amazon; Apple | 2024 Q3 | 2026 Q3 |
| KARA VAN STRALEN | Cory A. Booker; Margaret Wood Hassan; Mike Levin | 3 | no | 0.00 | no | 6 | 2500.00 | other member | no | Google | 2023 Q1 | 2024 Q2 |
| KATE LYNCH | John B. Larson | 1 | yes | 6250.00 | yes | 25 | 22500.00 | former boss | yes | Intel; Oracle | 2021 Q3 | 2026 Q2 |
| KATELYN CONNER BUNNING | Mitch McConnell | 1 | yes | 4000.00 | yes | 14 | 17000.00 | equal | yes | Scale AI | 2023 Q4 | 2023 Q4 |
| KATHERINE BONNER | Lloyd Smucker | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Amazon | 2026 Q1 | 2026 Q3 |
| KATHERINE SCOLLARD MONGE | Nancy Pelosi | 1 | no | 0.00 | no | 22 | 20750.00 | other member | no | Amazon; Apple; Meta | 2023 Q4 | 2026 Q3 |
| KATHRYN CHRISTENSEN MILLS | Zoe Lofgren | 1 | yes | 11600.00 | yes | 44 | 56982.72 | former boss | yes | Amazon; Microsoft | 2021 Q1 | 2024 Q4 |
| KATHRYN WISE | Vern Buchanan | 1 | yes | 9500.00 | yes | 39 | 87333.36 | other member | yes | Google; Palantir | 2021 Q1 | 2026 Q3 |
| KATY NAZARETOVA | Rick Larsen | 1 | no | 0.00 | no | 1 | 250.00 | other member | no | Microsoft | 2021 Q4 | 2026 Q3 |
| KEENAN AUSTIN REED | Frederica S. Wilson | 1 | no | 0.00 | no | 27 | 51325.00 | other member | no | Amazon | 2024 Q4 | 2026 Q3 |
| KEITH CASTALDO | Kirsten E. Gillibrand | 1 | yes | 3500.00 | yes | 23 | 28000.00 | other member | no | Palantir | 2026 Q2 | 2026 Q3 |
| KEITH STERN | James P. McGovern; Katherine M. Clark; Nancy Pelosi | 3 | yes | 500.00 | yes | 25 | 13050.00 | other member | no | Scale AI | 2026 Q1 | 2026 Q2 |
| KELLEY HUDAK | Steve Scalise | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Intel | 2021 Q1 | 2022 Q2 |
| KICHELLE WEBSTER | Alma S. Adams | 1 | no | 0.00 | no | 3 | 1250.00 | other member | no | Meta; Microsoft | 2021 Q2 | 2024 Q4 |
| KRISTEN BAUTZ | Debbie Wasserman Schultz | 1 | yes | 250.00 | yes | 22 | 14100.00 | other member | no | Intel | 2023 Q1 | 2026 Q3 |
| KRISTINA DUNKLIN | David G. Valadao | 1 | yes | 6901.00 | yes | 25 | 33901.00 | former boss | yes | SpaceX | 2021 Q1 | 2023 Q3 |
| KYLE SIMMONS | Mitch McConnell | 1 | yes | 6000.00 | yes | 18 | 33300.00 | former boss | yes | Google | 2021 Q1 | 2026 Q1 |
| LANDON STROPKO | Cynthia M. Lummis | 1 | yes | 8800.00 | yes | 50 | 128700.00 | other member | yes | Palantir | 2021 Q1 | 2022 Q1 |
| LARRY CALHOUN | Frank D. Lucas; Kat Cammack | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | Google | 2026 Q1 | 2026 Q3 |
| LATRICE POWELL | Bennie G. Thompson; Emanuel Cleaver; Nancy Pelosi | 3 | yes | 8000.00 | yes | 18 | 37050.00 | other member | yes | Meta | 2026 Q1 | 2026 Q3 |
| LAUREN PAGE FLYNN | John Kennedy | 1 | no | 0.00 | no | 22 | 12000.00 | other member | no | Palantir | 2025 Q1 | 2025 Q2 |
| LAUREN SOLTANI RUBIN | Suzan K. DelBene | 1 | yes | 1500.00 | yes | 10 | 6875.00 | former boss | yes | IBM; Microsoft | 2024 Q2 | 2026 Q3 |
| LEA FISHER SULKALA | Linda T. Sánchez | 1 | yes | 12500.00 | yes | 13 | 65550.00 | other member | yes | Oracle | 2022 Q1 | 2026 Q3 |
| LESLIE ZELENKO | Mark Pocan; Tammy Baldwin | 2 | yes | 3775.00 | yes | 18 | 10525.00 | former boss | yes | Americans for Responsible Innovation; Anthropic | 2024 Q1 | 2026 Q3 |
| LIAM MCENROE | Christopher Murphy | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Google | 2025 Q3 | 2026 Q2 |
| LINDLEY SHERER | Elise M. Stefanik | 1 | yes | 6200.00 | yes | 33 | 47200.00 | former boss | yes | Anduril; Palantir; Salesforce | 2021 Q2 | 2026 Q3 |
| LINDSEY LEDWIN | Susan M. Collins | 1 | yes | 7000.00 | yes | 25 | 54562.50 | other member | yes | Microsoft | 2021 Q1 | 2026 Q3 |
| LINDSEY SEIDMAN | Shelley Moore Capito | 1 | yes | 500.00 | yes | 12 | 13250.00 | other member | no | Amazon | 2026 Q3 | 2026 Q3 |
| LOGAN LAWRENCE HOLLERS | Debbie Wasserman Schultz; Jeff Merkley | 2 | yes | 5000.00 | yes | 47 | 43724.00 | former boss | yes | Apple; Palantir | 2021 Q2 | 2026 Q3 |
| LUCAS WALLWORK | Gregory F. Murphy | 1 | no | 0.00 | no | 16 | 22250.00 | other member | no | Apple | 2025 Q1 | 2026 Q3 |
| LUCIA PANZA | Charles E. Schumer | 1 | no | 0.00 | no | 25 | 21290.00 | other member | no | Amazon; Cohere; CoreWeave; Salesforce | 2021 Q1 | 2026 Q3 |
| LUKE ALBEE | Mark R. Warner | 1 | yes | 7900.00 | yes | 21 | 36700.00 | former boss | yes | Meta | 2021 Q1 | 2026 Q3 |
| MADISON STRADER ARCANGELI | Adam Smith | 1 | yes | 11300.00 | yes | 24 | 48450.00 | former boss | yes | Microsoft | 2021 Q1 | 2026 Q3 |
| MADISON SMITH | John Cornyn; Roger Williams | 2 | yes | 7000.00 | yes | 7 | 14350.00 | former boss | yes | Amazon | 2021 Q1 | 2023 Q4 |
| MALLOY MCDANIEL | Mitch McConnell | 1 | yes | 6800.00 | yes | 46 | 234125.00 | other member | yes | Google; Intel; Meta; Microsoft | 2021 Q1 | 2026 Q3 |
| MARC NUMEDAHL | Rick Larsen | 1 | yes | 7000.00 | yes | 16 | 34750.00 | other member | yes | Google; Salesforce | 2021 Q1 | 2026 Q3 |
| MARGARET FRANKEL | David McCormick | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Anduril | 2026 Q2 | 2026 Q3 |
| MARIAH SIXKILLER | Maria Cantwell; Steny H. Hoyer | 2 | yes | 1000.00 | yes | 5 | 4450.00 | other member | yes | Microsoft | 2021 Q1 | 2022 Q3 |
| MARISSA SERAFINO | Jeanne Shaheen | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Intel | 2024 Q1 | 2024 Q4 |
| MARK GRUMAN | Kevin Cramer | 1 | no | 0.00 | no | 1 | 1000.00 | other member | no | Amazon | 2026 Q2 | 2026 Q3 |
| MARTHA BEATRICE MILLER | Ted Cruz; Warren Davidson | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | Microsoft | 2023 Q1 | 2024 Q2 |
| MARTIN REISER | Steve Scalise | 1 | yes | 51000.00 | yes | 27 | 130000.00 | former boss | yes | Intel | 2025 Q1 | 2026 Q3 |
| MARY DEE BEAL | Austin Scott | 1 | yes | 2000.00 | yes | 37 | 44800.00 | other member | yes | Intel | 2023 Q3 | 2024 Q4 |
| MATT BRAVO | Steve Scalise | 1 | yes | 50000.00 | yes | 29 | 124150.00 | former boss | yes | Google; Intel; Meta | 2021 Q1 | 2026 Q3 |
| MATTHEW C HASKINS | Richard Hudson | 1 | no | 0.00 | no | 4 | 2500.00 | other member | no | Amazon; Anduril | 2021 Q1 | 2026 Q3 |
| MATTHEW LEE JOHNSON | John Cornyn | 1 | yes | 33900.00 | yes | 32 | 127200.00 | former boss | yes | Intel; Oracle | 2021 Q1 | 2026 Q3 |
| MATTHEW PLASTER | Shelley Moore Capito | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Microsoft; xAI | 2023 Q3 | 2026 Q1 |
| MATTHEW JOSEPH SCHUCK | Jason Smith | 1 | yes | 1250.00 | yes | 7 | 4557.55 | former boss | yes | Apple | 2026 Q1 | 2026 Q3 |
| MAX FRANKEL | Mike Quigley | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Apple | 2022 Q1 | 2023 Q2 |
| MAXWELL HUNTLEY | Jack Bergman; John Kennedy; Robert J. Wittman | 3 | yes | 1000.00 | yes | 12 | 5250.00 | equal | yes | Nvidia; Palantir | 2024 Q3 | 2026 Q3 |
| MCKENZIE BRICE | Margaret Wood Hassan | 1 | yes | 2000.00 | yes | 6 | 4000.00 | former boss | yes | Anduril; IBM | 2021 Q1 | 2022 Q1 |
| MEGAN HAUCK MARSHALL | Mitch McConnell | 1 | yes | 10000.00 | yes | 45 | 145950.00 | other member | no | Palantir | 2026 Q1 | 2026 Q3 |
| MEGAN MILAM | Michael K. Simpson | 1 | no | 0.00 | no | 4 | 1750.00 | other member | no | Anduril | 2021 Q1 | 2026 Q3 |
| MEGHAN TAIRA | Charles E. Schumer; Diana DeGette | 2 | no | 0.00 | no | 3 | 3000.00 | other member | no | Oracle | 2025 Q2 | 2026 Q3 |
| MELISSA MUELLER | Lloyd Doggett; Richard E. Neal | 2 | yes | 8850.00 | yes | 46 | 38200.04 | former boss | yes | Meta | 2021 Q2 | 2023 Q2 |
| MICHAEL CALCAGNI | Michael R. Turner | 1 | yes | 1000.00 | yes | 1 | 1000.00 | former boss | yes | Anduril | 2025 Q1 | 2026 Q3 |
| MICHAEL CHAPPELL | Roger F. Wicker | 1 | yes | 10600.00 | yes | 63 | 228000.00 | other member | yes | Anthropic; Apple; Microsoft; Oracle | 2021 Q1 | 2026 Q3 |
| MICHAEL FLEISCHMAN | Grace Meng | 1 | yes | 1500.00 | yes | 2 | 2000.00 | former boss | yes | OpenAI | 2024 Q3 | 2026 Q3 |
| MICHAEL HIGDON | Harold Rogers | 1 | yes | 12000.00 | yes | 36 | 152300.00 | other member | yes | Oracle | 2021 Q4 | 2026 Q3 |
| MICHAEL LONG | Nancy Pelosi | 1 | yes | 1000.00 | yes | 23 | 20040.00 | other member | no | Google | 2022 Q2 | 2026 Q3 |
| MICHAEL DAVID REED | Bonnie Watson Coleman | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Andreessen Horowitz | 2025 Q2 | 2026 Q3 |
| MICHAEL ROBINSON | Harold Rogers | 1 | yes | 24050.00 | yes | 19 | 88850.00 | former boss | yes | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2021 Q1 | 2026 Q3 |
| MICHAEL ROGERS | Frank Pallone, Jr.; Jack Reed | 2 | yes | 22500.00 | yes | 13 | 33750.00 | former boss | yes | Google | 2026 Q2 | 2026 Q3 |
| MICHAEL ALEXANDER WILLIAMS | Lucy McBath | 1 | yes | 3500.00 | yes | 13 | 19500.00 | other member | yes | Oracle | 2022 Q4 | 2023 Q1 |
| MICHAELEEN EARLE CROWELL | Bernard Sanders | 1 | no | 0.00 | no | 11 | 18500.00 | other member | no | Google | 2021 Q1 | 2026 Q3 |
| MIGUEL MENDOZA | Mario Diaz-Balart | 1 | yes | 6000.00 | yes | 4 | 7250.00 | former boss | yes | Amazon | 2021 Q1 | 2026 Q3 |
| MIKE MCKAY | Gregory W. Meeks | 1 | yes | 3000.00 | yes | 107 | 498864.94 | other member | yes | Palantir | 2021 Q1 | 2023 Q3 |
| MISHA LEHRER | Christopher Murphy | 1 | yes | 1500.00 | yes | 1 | 1500.00 | former boss | no | Google | 2026 Q1 | 2026 Q3 |
| MIYA PATEL | Joe Neguse | 1 | no | 0.00 | no | 41 | 76900.00 | other member | no | Google | 2021 Q1 | 2026 Q3 |
| MJ KENNY | Richard J. Durbin | 1 | yes | 9000.00 | yes | 32 | 41150.00 | former boss | yes | Americans for Responsible Innovation; Anthropic; Intel | 2021 Q1 | 2026 Q3 |
| MOLLY ABBOUD | Deb Fischer | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | AMD | 2026 Q1 | 2026 Q3 |
| MOLLY FROMM | Darrell Issa | 1 | yes | 1000.00 | yes | 10 | 8000.00 | other member | yes | Nvidia; Oracle | 2025 Q2 | 2026 Q3 |
| MONICA POPP | John Cornyn | 1 | yes | 25250.00 | yes | 64 | 223822.22 | former boss | yes | Google | 2021 Q3 | 2026 Q3 |
| NADEAM ELSHAMI | Janice D. Schakowsky; Nancy Pelosi; Richard J. Durbin | 3 | yes | 7800.00 | yes | 51 | 78100.00 | other member | yes | Nvidia; Oracle | 2021 Q1 | 2026 Q3 |
| NARDA MARISA JONES | Maria Cantwell | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Americans for Responsible Innovation | 2025 Q4 | 2026 Q3 |
| NAVEEN PARMAR | Amy Klobuchar; John W. Hickenlooper; Lloyd Doggett; Nydia M. Velázquez | 4 | yes | 1000.00 | no | 25 | 14250.00 | other member | yes | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2024 Q3 | 2026 Q3 |
| NEIL MCKIERNAN | Joe Courtney; John B. Larson; Linda T. Sánchez | 3 | yes | 2000.00 | yes | 6 | 4250.00 | former boss | yes | Amazon; SpaceX | 2023 Q4 | 2026 Q3 |
| NICHOLAS DEVEREUX | Mark R. Warner | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Google | 2026 Q2 | 2026 Q3 |
| NICOLE HERMAN | John Thune | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | OpenAI | 2026 Q3 | 2026 Q3 |
| NOAH KOWALSKI | Kirsten E. Gillibrand | 1 | no | 0.00 | no | 62 | 142300.00 | other member | no | Anduril; SpaceX | 2021 Q1 | 2024 Q2 |
| OLIVIA KURTZ | Susan M. Collins | 1 | yes | 6900.00 | yes | 17 | 23550.00 | former boss | yes | Google | 2023 Q1 | 2026 Q3 |
| OSCAR THOMAS RAMIREZ | Al Green | 1 | yes | 3500.00 | yes | 64 | 295684.00 | other member | yes | Google; Palantir | 2021 Q1 | 2026 Q3 |
| PARKER H. POLING | Steve Scalise | 1 | yes | 2000.00 | no | 27 | 26600.00 | other member | yes | Meta; SpaceX | 2021 Q1 | 2023 Q1 |
| PATRICK ARLANTICO | Roger Williams; Ted Cruz | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | Intel | 2022 Q3 | 2024 Q4 |
| PATRICK FLOOD | Don Bacon | 1 | no | 0.00 | no | 13 | 11000.00 | other member | no | Anduril; Google; Scale AI | 2025 Q3 | 2026 Q3 |
| PATRICK SATALIN | Peter Welch | 1 | no | 0.00 | no | 2 | 300.00 | other member | no | Palantir | 2023 Q4 | 2024 Q4 |
| PAUL CHARLES NEMETZ | Josh Gottheimer | 1 | no | 0.00 | no | 2 | 1500.00 | other member | no | Salesforce | 2024 Q2 | 2026 Q3 |
| PAUL POTEET | John Thune | 1 | yes | 11900.00 | yes | 23 | 44695.51 | former boss | yes | Apple | 2021 Q1 | 2026 Q3 |
| PAUL SASS | Sam Graves | 1 | yes | 22150.00 | yes | 32 | 70900.00 | former boss | yes | Intel | 2023 Q1 | 2023 Q2 |
| PETER FISE | Jeanne Shaheen | 1 | yes | 2250.00 | yes | 8 | 17750.00 | other member | yes | Amazon | 2023 Q1 | 2026 Q3 |
| PETER HENRY | Dan Sullivan | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Oracle | 2022 Q2 | 2024 Q2 |
| PIERRE WHATLEY | Raphael G. Warnock | 1 | no | 0.00 | no | 2 | 1000.00 | other member | no | Intel | 2022 Q1 | 2022 Q2 |
| RACHEL LIPSEY | Paul Tonko | 1 | no | 0.00 | no | 22 | 24750.00 | other member | no | SpaceX | 2025 Q1 | 2026 Q3 |
| RACHEL RATHORE | Robert E. Latta | 1 | yes | 250.00 | yes | 1 | 250.00 | former boss | no | Amazon | 2025 Q3 | 2026 Q3 |
| RACHEL STAUFFER | Diana DeGette | 1 | yes | 1000.00 | yes | 1 | 1000.00 | former boss | yes | Andreessen Horowitz | 2023 Q2 | 2026 Q1 |
| REGINALD BABIN | Charles E. Schumer | 1 | yes | 1875.00 | yes | 20 | 11700.00 | former boss | yes | Center for AI Safety Action Fund; Microsoft; OpenAI; Salesforce | 2024 Q1 | 2026 Q3 |
| RILEY STAMPER | Bill Hagerty | 1 | yes | 2000.00 | no | 1 | 2000.00 | former boss | yes | Amazon | 2025 Q1 | 2025 Q4 |
| RITIKA ROBERTSON | Ron Johnson | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Meta | 2021 Q1 | 2026 Q3 |
| ROB SEIDMAN | Marsha Blackburn | 1 | yes | 2000.00 | yes | 3 | 4250.00 | former boss | yes | Apple | 2021 Q1 | 2026 Q3 |
| ROBERT DIZNOFF | Jeanne Shaheen | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Amazon | 2021 Q1 | 2021 Q2 |
| ROBIN COLWELL | Tim Scott | 1 | yes | 1000.00 | yes | 18 | 32000.00 | other member | no | Intel | 2026 Q2 | 2026 Q3 |
| ROSEMARY GUTIERREZ | Maria Cantwell | 1 | yes | 1250.00 | yes | 12 | 5650.00 | former boss | yes | AMD; Andreessen Horowitz; Anduril; Databricks; IBM; Meta; Scale AI | 2021 Q2 | 2026 Q3 |
| RUSSELL THOMASSON | John Cornyn | 1 | yes | 26000.00 | yes | 16 | 39000.00 | former boss | yes | Intel | 2021 Q2 | 2023 Q4 |
| RYAN BERGER | Joni Ernst | 1 | yes | 9300.00 | yes | 21 | 32300.00 | former boss | yes | Americans for Responsible Innovation; Anthropic; Oracle | 2021 Q1 | 2026 Q3 |
| RYAN CARNEY | Bryan Steil | 1 | yes | 1000.00 | yes | 6 | 2550.00 | former boss | no | Amazon | 2025 Q1 | 2025 Q3 |
| RYAN DIFFLEY | Robert B. Aderholt | 1 | yes | 750.00 | yes | 3 | 1250.00 | former boss | yes | Oracle | 2025 Q2 | 2026 Q3 |
| RYAN PATRICK DOHERTY | Christopher A. Coons | 1 | yes | 1500.00 | no | 1 | 1500.00 | former boss | no | Salesforce | 2026 Q3 | 2026 Q3 |
| RYAN MCCONAGHY | Charles E. Schumer | 1 | yes | 4805.00 | yes | 12 | 20805.00 | former boss | no | CoreWeave | 2023 Q3 | 2023 Q3 |
| SALIM ALAMEDDIN | John Cornyn | 1 | yes | 2000.00 | yes | 18 | 13750.00 | other member | yes | Cohere; CoreWeave; Google; Salesforce | 2021 Q1 | 2026 Q3 |
| SAM OLSWANGER | Daniel Webster | 1 | no | 0.00 | no | 78 | 336950.00 | other member | no | Amazon; Microsoft; OpenAI | 2021 Q1 | 2026 Q3 |
| SAMANTHA DYBAS | Darin LaHood | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Google | 2022 Q2 | 2026 Q3 |
| SAMANTHA MCLEAN | Ted Cruz | 1 | yes | 2700.00 | yes | 7 | 12950.00 | other member | yes | AMD; CoreWeave; SpaceX | 2023 Q1 | 2026 Q3 |
| SARAH BADAWI | Bernard Sanders | 1 | no | 0.00 | no | 1 | 1750.00 | other member | no | AMD | 2021 Q3 | 2026 Q3 |
| SARAH ROGERS BURKE | Jason Smith; Mark E. Amodei | 2 | yes | 7000.00 | yes | 5 | 12500.00 | former boss | yes | Amazon; Anthropic | 2025 Q1 | 2026 Q3 |
| SARAH MOXLEY | Michael T. McCaul | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Apple; Oracle | 2026 Q1 | 2026 Q3 |
| SARAH SCHMIDT | John Thune | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Palantir | 2022 Q4 | 2023 Q1 |
| SARAH STEVENSON | Roger F. Wicker | 1 | yes | 500.00 | yes | 2 | 750.00 | former boss | yes | Amazon | 2022 Q3 | 2026 Q3 |
| SASHA BERNHARD HERNANDEZ | Maria Cantwell; Suzan K. DelBene | 2 | yes | 3000.00 | yes | 15 | 13500.00 | former boss | yes | Google; Palantir | 2021 Q2 | 2026 Q3 |
| SCOTT J. GELBMAN | Charles E. Schumer | 1 | no | 0.00 | no | 48 | 38681.00 | other member | no | Amazon | 2025 Q3 | 2026 Q3 |
| SCOTT RIPLINGER | Mike Crapo | 1 | yes | 28300.00 | no | 35 | 72050.00 | former boss | yes | Microsoft | 2021 Q1 | 2025 Q1 |
| SCOTT WEATHERS | Diana DeGette; Julia Brownley | 2 | no | 0.00 | no | 0 | 0.00 | nobody | no | Americans for Responsible Innovation | 2025 Q2 | 2026 Q2 |
| SEAN BRADY | Vern Buchanan | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2026 Q3 | 2026 Q3 |
| SEAN TAYLOR CALLAHAN | Mazie K. Hirono | 1 | no | 0.00 | no | 12 | 6500.00 | other member | no | Oracle | 2021 Q2 | 2021 Q4 |
| SEAN EDWARD DUGGAN | Martin Heinrich | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Anduril | 2021 Q3 | 2026 Q3 |
| SEAN MCLEAN | Marsha Blackburn; Ted Cruz | 2 | yes | 6700.00 | yes | 14 | 31075.00 | other member | yes | Amazon | 2023 Q4 | 2026 Q3 |
| SEAN RICHARDSON | Amy Klobuchar | 1 | no | 0.00 | no | 30 | 38010.00 | other member | no | Nvidia | 2022 Q4 | 2026 Q3 |
| SEAN SWEENEY | Mark R. Warner | 1 | no | 0.00 | no | 1 | 1000.00 | other member | no | Google | 2026 Q1 | 2026 Q3 |
| SHELLY MARC | Kirsten E. Gillibrand | 1 | no | 0.00 | no | 5 | 2750.00 | other member | no | Meta | 2022 Q1 | 2026 Q3 |
| SHEYLA MARIMON | Steven Horsford | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | SpaceX | 2026 Q3 | 2026 Q3 |
| SIERRA KELLEY-CHUNG | Steven Horsford | 1 | no | 0.00 | no | 1 | 200.00 | other member | no | Apple | 2025 Q1 | 2026 Q3 |
| SONIA GILL | Charles E. Schumer; Richard J. Durbin | 2 | no | 0.00 | no | 4 | 6500.00 | other member | no | Meta | 2022 Q4 | 2026 Q3 |
| STACEY LEAVANDOSKY | Zoe Lofgren | 1 | yes | 4500.00 | yes | 16 | 18960.00 | former boss | yes | Amazon; Apple | 2024 Q3 | 2026 Q3 |
| STACEY ROLLAND | Nancy Pelosi | 1 | no | 0.00 | no | 12 | 13300.00 | other member | no | AMD; CoreWeave; Oracle | 2021 Q1 | 2024 Q2 |
| STACY RICH | Patty Murray | 1 | yes | 7400.00 | yes | 37 | 54900.00 | former boss | yes | AMD; Google; Microsoft; Palantir; Scale AI | 2021 Q3 | 2026 Q3 |
| STEPHANIE DOHERTY | Mark R. Warner | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Google | 2025 Q4 | 2026 Q3 |
| STEPHEN THOMAS VOLJAVEC | Marsha Blackburn; Vern Buchanan | 2 | no | 0.00 | no | 2 | 750.00 | other member | no | Cohere; Salesforce | 2025 Q2 | 2026 Q3 |
| STEVE HARO | Martin Heinrich | 1 | yes | 9100.00 | yes | 59 | 74550.00 | former boss | yes | Anduril; IBM | 2021 Q1 | 2022 Q1 |
| STEVEN PFRANG | Darin LaHood | 1 | yes | 11850.00 | yes | 57 | 109375.00 | former boss | yes | Nvidia | 2025 Q3 | 2026 Q3 |
| SUDAFI HENRY | Emanuel Cleaver; Steny H. Hoyer | 2 | yes | 15300.00 | yes | 60 | 217600.00 | other member | yes | Meta; Oracle | 2021 Q1 | 2026 Q3 |
| SUSAN SWEAT | Roger F. Wicker | 1 | yes | 28100.00 | yes | 54 | 147500.00 | former boss | yes | Anduril; Google; Microsoft | 2021 Q1 | 2026 Q1 |
| SUSAN S ZOOK | Mike Crapo | 1 | yes | 16500.00 | yes | 20 | 49050.00 | former boss | yes | Meta | 2021 Q1 | 2026 Q3 |
| SYDNEY PAUL | Gary C. Peters | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Andreessen Horowitz; Meta | 2021 Q1 | 2026 Q3 |
| THEODORE TANZER | John Thune; Roger F. Wicker | 2 | yes | 250.00 | yes | 12 | 14082.03 | other member | no | Apple; Salesforce | 2025 Q1 | 2025 Q4 |
| THOMAS STORY | Richard Blumenthal | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Google | 2022 Q1 | 2023 Q3 |
| TIMOTHY A MOLINO | Amy Klobuchar | 1 | yes | 1000.00 | yes | 69 | 188295.00 | other member | yes | Meta; Microsoft; Nvidia | 2021 Q1 | 2026 Q3 |
| TODD WEBSTER | Christopher A. Coons; Patty Murray | 2 | yes | 31500.00 | yes | 79 | 286014.00 | former boss | yes | Anduril; Google; Microsoft; Scale AI | 2021 Q1 | 2026 Q3 |
| TONY SAMP | Martin Heinrich | 1 | yes | 6250.00 | yes | 3 | 7000.00 | former boss | yes | OpenAI | 2023 Q4 | 2026 Q3 |
| TROY CLAIR | Steny H. Hoyer | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Amazon | 2021 Q1 | 2021 Q2 |
| TUCKER KNOTT | Ted Budd | 1 | no | 0.00 | no | 4 | 2000.00 | other member | no | Amazon | 2026 Q1 | 2026 Q3 |
| TYLER JENSEN | Adam Smith | 1 | yes | 1500.00 | yes | 6 | 4500.00 | former boss | no | Palantir | 2024 Q1 | 2025 Q4 |
| VALERIE HENRY | Mike Crapo | 1 | no | 0.00 | no | 1 | 750.00 | other member | no | Meta | 2021 Q3 | 2025 Q4 |
| VANESSA VALDEZ | Jon Ossoff | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Microsoft | 2023 Q1 | 2026 Q2 |
| VARUN JAIN | Sheldon Whitehouse | 1 | no | 0.00 | no | 0 | 0.00 | nobody | no | Amazon | 2025 Q4 | 2026 Q3 |
| VEN NERALLA | Pramila Jayapal | 1 | no | 0.00 | no | 53 | 47100.00 | other member | no | Amazon; Apple | 2023 Q1 | 2026 Q3 |
| VICTORIA D FLOOD | Shelley Moore Capito | 1 | yes | 10250.00 | yes | 15 | 18250.00 | former boss | yes | AMD; Andreessen Horowitz; Anduril; IBM | 2021 Q2 | 2025 Q1 |
| VIRGILIO BARRERA | Martin Heinrich | 1 | yes | 8100.00 | yes | 18 | 22278.58 | former boss | yes | Intel | 2023 Q1 | 2023 Q4 |
| WILL COURTNEY | David Kustoff | 1 | yes | 1500.00 | yes | 6 | 6000.00 | former boss | no | CoreWeave | 2026 Q3 | 2026 Q3 |
| WILLIAM DUNHAM | Tom McClintock | 1 | yes | 250.00 | yes | 26 | 27250.00 | other member | yes | Palantir | 2023 Q4 | 2024 Q2 |
| WILLIAM HOLLIER | Mike Crapo | 1 | yes | 7300.00 | yes | 15 | 35892.68 | former boss | yes | Meta; Microsoft | 2021 Q1 | 2026 Q3 |
| WILLIAM PIPER | Mitch McConnell | 1 | yes | 10800.00 | yes | 22 | 68500.00 | former boss | yes | Apple; Microsoft; Oracle | 2021 Q1 | 2025 Q4 |
| WILLIAM SMITH | Harold Rogers | 1 | yes | 15750.00 | yes | 58 | 121501.77 | former boss | yes | Anduril; Microsoft; Scale AI | 2021 Q1 | 2026 Q3 |
| YASMIN NELSON | Cory A. Booker | 1 | no | 0.00 | no | 4 | 2600.00 | other member | no | Intel | 2024 Q1 | 2024 Q1 |
| ZACH DEATHERAGE | Ashley Hinson; Elise M. Stefanik; Steve Womack | 3 | yes | 6000.00 | yes | 2 | 6000.00 | former boss | yes | OpenAI | 2026 Q1 | 2026 Q1 |
| ZACHARY ISAKOWITZ | Michael T. McCaul | 1 | no | 0.00 | no | 1 | 500.00 | other member | no | Nvidia | 2025 Q3 | 2026 Q3 |
| ZACHARY LAVEN | David Schweikert | 1 | yes | 3000.00 | yes | 4 | 12750.00 | other member | yes | Google; Palantir | 2022 Q4 | 2026 Q3 |
| ZACHARY MALLOVE | Patty Murray | 1 | yes | 6150.00 | yes | 20 | 19900.00 | former boss | yes | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2021 Q3 | 2026 Q3 |
| ZACHARY K OSTRO | Robin L. Kelly | 1 | yes | 1000.00 | yes | 15 | 16250.00 | other member | yes | Amazon; Americans for Responsible Innovation; Meta | 2022 Q4 | 2026 Q3 |
| ZEPHRANIE BUETOW | Angela D. Alsobrooks; Gary C. Peters | 2 | no | 0.00 | no | 2 | 1000.00 | other member | no | Oracle | 2026 Q1 | 2026 Q3 |
