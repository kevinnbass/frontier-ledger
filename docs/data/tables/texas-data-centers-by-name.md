# Texas data centers by occupant

Table `texas-data-centers-by-name` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One name that stands as occupant in the Texas list, or was looked for there.

Note: Counted by the words a printed name begins with. Zero means the name is not printed in that role, not that the company uses no data center in Texas.

- Rows: 30
- CSV: [texas-data-centers-by-name.csv](texas-data-centers-by-name.csv)
- Key: `name_id`
- Shown on the site at: `#/analysis/texas-data-center-tax-breaks`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| name_id | id | Short key of the name. |
| name | string | Name that was counted or looked for. |
| words_searched | string | Words a name in the list must begin with to count, capital or small letters alike. |
| as_occupant | integer | Registrations in force that print the name as occupant. No registration counts for two names. |
| began_this_year | integer | Those of them that began in 2026. |
| in_any_role | integer | Registrations in force that print the name as occupant, owner or operator. These overlap: never add them. Blank for the last row. |
| ended | integer | Ended registrations that print the name as occupant. |
| names_printed | string | The occupant names of the entries in force, as printed. Names that stand only in ended entries are not among them. |

## Rows

All 30 rows.

| name_id | name | words_searched | as_occupant | began_this_year | in_any_role | ended | names_printed |
| --- | --- | --- | --- | --- | --- | --- | --- |
| oracle | Oracle | oracle | 26 | 1 | 26 | 0 | Oracle America Cloud Services LLC; Oracle America Cloud Services, LLC |
| ie-us-companies | IE US companies | ie us | 16 | 12 | 16 | 0 | IE US Development Holdings 7, Inc.; IE US Development Holdings 8 LLC; IE US Development Holdings I Inc.; IE US Development Holdings I, Inc.; IE US HARDWARE 1 INC.; IE US HARDWARE 3 LLC; IE US Hardware 1 Inc.; IE US Hardware 4 LLC; IE US Hardware 5 LLC; IE US Hardware 6 LLC |
| amazon | Amazon | amazon | 13 | 9 | 13 | 3 | Amazon Data Services Inc.; Amazon Data Services, Inc. |
| microsoft | Microsoft | microsoft | 13 | 1 | 13 | 2 | Microsoft Corporation |
| caldwell-valley-propco | Caldwell Valley Propco | caldwell valley | 10 | 10 | 10 | 0 | Caldwell Valley PropCo 2, LLC; Caldwell Valley Propco 1, LLC; Caldwell Valley Propco 2, LLC; Caldwell Valley Propco 3, LLC |
| google | Google | google | 10 | 7 | 20 | 0 | GOOGLE LLC; Google LLC; Google, LLC |
| coreweave | CoreWeave | coreweave | 9 | 1 | 9 | 0 | COREWEAVE, INC.; Coreweave Compute Acquisition Co V LLC; Coreweave, Inc. |
| design-llc | Design, LLC | design | 9 | 5 | 20 | 0 | Design LLC; Design, LLC |
| riot | Riot | riot | 6 | 2 | 6 | 0 | Riot Corsicana, LLC; Riot Platforms, Inc. |
| paile-llc | Paile LLC | paile | 5 | 4 | 5 | 0 | Paile LLC; Paile, LLC |
| poolside | Poolside | poolside | 5 | 4 | 5 | 0 | Poolside LF Phase 1 DC OPS, LLC; Poolside LF Phase 2 DC OPS, LLC; Poolside LF Phase 3 DC OPS LLC; Poolside LF Phase 4 DC OPS LLC; Poolside LF Phase 5 DC OPS LLC |
| the-constant-company | The Constant Company | the constant company | 4 | 4 | 4 | 0 | The Constant Company, LLC |
| txlco-medina-county-two | TXLCO Medina County Two | txlco | 4 | 4 | 4 | 0 | TXLCO Medina County Two, LLC |
| anthropic | Anthropic | anthropic | 3 | 1 | 3 | 0 | Anthropic, PBC |
| ddh-companies | DDH companies | ddh | 3 | 2 | 3 | 0 | DDH (North America) Inc.; DDH-LONESTAR-4, LLC; DDH-Lonestar-1, LLC |
| eagle-holdings | Eagle holdings | eagle | 3 | 3 | 3 | 0 | Eagle DFWD Holdings, LLC; Eagle DFWF I, LP; Eagle MAFA Holdings, LLC |
| east-prairie-ridge-holdings | East Prairie Ridge Holdings | east prairie ridge | 3 | 3 | 3 | 0 | East Prairie Ridge Holdings I, LLC |
| lancium | Lancium | lancium | 3 | 1 | 13 | 0 | Lancium LLC; Lancium Turkey LLC |
| linkedin | LinkedIn | linkedin | 3 | 1 | 3 | 0 | LinkedIn Corporation |
| polmer-llc | Polmer LLC | polmer | 3 | 2 | 3 | 0 | Polmer LLC |
| lambda | Lambda | lambda | 2 | 2 | 2 | 0 | Lambda Cloud Fund II MCI DAL, LLC; Lambda Procurement, LLC |
| nscale | Nscale | nscale | 1 | 1 | 1 | 0 | Nscale Ward County Borrower SPV, LLC |
| spacex | SpaceX | space exploration technologies | 1 | 1 | 1 | 0 | Space Exploration Technologies Corp. |
| tesla | Tesla | tesla | 1 | 0 | 1 | 1 | Tesla, Inc. |
| fluidstack | Fluidstack | fluidstack | 0 | 0 | 1 | 0 |  |
| meta | Meta | meta | 0 | 0 | 0 | 0 |  |
| nvidia | Nvidia | nvidia | 0 | 0 | 0 | 0 |  |
| openai | OpenAI | openai | 0 | 0 | 0 | 0 |  |
| xai | xAI | xai | 0 | 0 | 0 | 0 |  |
| all-others | All other names |  | 66 | 37 |  | 8 | 1000 Bolton Rd Owner, LLC; 1102 McKinzie LLC; 1242 McKinzie LLC; 3350 Marquis LP; Abilene DC 10, LLC; Abilene DC 9, LLC; American Bitcoin Operating LLC; Beacon Point DC 2 LLC; Beacon Point DC, LLC; Borden County DC, LLC; Chronoscale Corporation; Cipher Mining Technologies Inc.; Circe Monahans, LLC; Cirrascale Cloud Services, LLC; Comanche Cloud LLC; Core Scientific Inc.; Core42 Holding US LLC; Crux Cinco Tenant, LLC; Decennial TX, LLC; Dory Creek LLC; Downing Cloud LLC; EDC Austin, LLC; EdgeConnex MCN Austin Operations 7, LLC; Exorcise Athena, LLC; Fermi Equipment Holdco, LLC; Fort Blocks LLC; GN DC1, LLC; Ionic Digital Mining LLC; JS Data Center LLC; Jewett Data Solutions LLC; Lockhart Property LLC; Montera Infrastructure II, LLC; Nolan Ranch DC Owner LLC; OBOE LLC; Ocean Blockchain LLC; Orion DC I, LLC; Powerbridge LLC; Princeton ProjectCo LLC; RXT POWER, LLC; Rhodium Renewables LLC; Roadrunner Leap LLC; SDC DFWC, LP; SF HOUC, LLC; SF HOUH LLC; SI DFW02A, LLC; Scurry County DC, LLC; Soluna MB Kati 2 OPCO, LLC; State Farm Mutual Auto Ins. Co.; Stonewall DC Owner 1 LLC; Terisys LLC; U.S. Data Lone Star, Inc.; Vantage Data Centers TX41, LLC; Vantage Data Centers TX51, LLC; Vector Lightning, LLC; WTDM OZB LLC; Walnut Springs ProjectCo LLC; Wells Fargo Bank National Association; Wells Fargo Bank, NA; Whinstone US Inc.; Winner LLC d/b/a Ernst LLC; Yondr USA, LLC |
