# Large first share sales and SEC staff letters

Table `sec-letters-listings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One first share sale of $1 billion or more since January 2025, with the SEC staff letters on file.

Note: A company without letters on file may still have received some.

- Rows: 25
- CSV: [sec-letters-listings.csv](sec-letters-listings.csv)
- Key: `company`
- Shown on the site at: `#/analysis/sec-letters-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Short name of the company. |
| business | string | What it sells, in this site’s words. |
| ai_center | string | yes if the prospectus puts AI at the center of the business, else no. |
| own_words | string | Exact words of the prospectus on the business. Blank where nothing is near the line. |
| reason | string | Why AI is not at the center. Blank if it is. |
| prospectus_day | date | Day of the final prospectus. |
| raised_usd | integer | Price to the public times shares, in dollars, without extra shares for the banks. |
| letters | integer | Staff letters with comments in the public file, up to that day. |
| comments | integer | Numbered comments in them. |
| first_letter | date | Day of the first letter. Blank if none is on file. |
| last_letter | date | Day of the last letter. Blank if none is on file. |
| public_since | date | Latest date of the letters’ files on the SEC’s server. Blank if none is on file. |
| url | url | The final prospectus. |

## Rows

All 25 rows.

| company | business | ai_center | own_words | reason | prospectus_day | raised_usd | letters | comments | first_letter | last_letter | public_since | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Circle | Digital dollars | no |  | another business | 2025-06-05 | 1054000000 | 6 | 150 | 2024-02-27 | 2025-04-11 | 2025-07-24 | https://www.sec.gov/Archives/edgar/data/1876042/000119312525135795/d737521d424b4.htm |
| Anthropic | AI models | yes | the responsible development and maintenance of advanced AI |  | 2026-11-19 | 81340000000 | 6 | 133 | 2026-06-26 | 2026-11-06 | 2026-12-23 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm |
| Klarna | Payments | no | the next-generation commerce network | AI is a tool of the business | 2025-09-10 | 1372450960 | 11 | 119 | 2024-12-11 | 2025-09-05 | 2026-01-15 | https://www.sec.gov/Archives/edgar/data/2003292/000200329225000052/klarnagroupplc424b4.htm |
| SpaceX | Rockets, satellite internet and AI | yes | the integrated hardware and software infrastructure of the future across space, connectivity, and AI |  | 2026-06-12 | 74999999925 | 4 | 96 | 2026-04-24 | 2026-06-02 | 2026-07-13 | https://www.sec.gov/Archives/edgar/data/1181412/000162828026042639/spaceexplorationtechnologi.htm |
| Bullish | Crypto exchange | no |  | another business | 2025-08-13 | 1110000000 | 5 | 56 | 2025-02-13 | 2025-07-16 | 2025-12-19 | https://www.sec.gov/Archives/edgar/data/1872195/000110465925077583/tm2421409-32_424b4.htm |
| Forgent | Electrical equipment | no | electrical distribution equipment used in data centers, the power grid | AI is a reason for demand | 2026-02-06 | 1512000000 | 4 | 50 | 2025-09-05 | 2026-01-15 | 2026-12-21 | https://www.sec.gov/Archives/edgar/data/2080126/000119312526040029/d890989d424b4.htm |
| NIQ | Data on what shoppers buy | no | artificial intelligence and machine learning (“AI”)-powered technology platform | AI is a tool for the data it sells | 2025-07-24 | 1050000000 | 4 | 45 | 2025-03-12 | 2025-07-21 | 2025-09-05 | https://www.sec.gov/Archives/edgar/data/2054696/000119312525163597/d906383d424b4.htm |
| CoreWeave | Computing centers for AI | yes | the software and software intelligence needed to manage complex AI infrastructure at scale |  | 2025-03-31 | 1500000000 | 4 | 41 | 2025-01-13 | 2025-03-13 | 2025-05-15 | https://www.sec.gov/Archives/edgar/data/1769628/000119312525067651/d899798d424b4.htm |
| SailPoint | Software that controls who may log in | no | artificial intelligence (“AI”) agents | AI agents are among the accounts it manages | 2025-02-14 | 1380000000 | 3 | 31 | 2024-10-10 | 2025-02-11 | 2025-03-13 | https://www.sec.gov/Archives/edgar/data/2030781/000119312525026566/d906470d424b4.htm |
| Madison Air | Air systems | no |  | another business | 2026-04-17 | 2232692316 | 2 | 30 | 2026-01-27 | 2026-02-23 | 2026-10-22 | https://www.sec.gov/Archives/edgar/data/2098430/000119312526160250/project_breathe_form_424.htm |
| Fervo Energy | Heat from the earth | no |  | another business | 2026-05-14 | 1890000000 | 4 | 30 | 2026-01-27 | 2026-05-07 | 2026-12-17 | https://www.sec.gov/Archives/edgar/data/1853868/000162828026034849/fervoenergy-424b4.htm |
| Venture Global | Liquefied gas | no |  | another business | 2025-01-24 | 1750000000 | 3 | 25 | 2024-09-05 | 2024-12-05 | 2025-02-21 | https://www.sec.gov/Archives/edgar/data/2007855/000119312525012218/d146310d424b4.htm |
| BETA Technologies | Electric aircraft | no |  | another business | 2025-11-04 | 1014999994 | 1 | 22 | 2025-08-08 | 2025-08-08 | 2026-04-28 | https://www.sec.gov/Archives/edgar/data/1784570/000119312525265029/d89594d424b4.htm |
| Figma | Design software | no | a single, connected, AI-powered platform | AI is a feature of the software it sells | 2025-07-31 | 1218923640 | 3 | 17 | 2025-05-09 | 2025-07-15 | 2025-09-25 | https://www.sec.gov/Archives/edgar/data/1579878/000162828025037014/figma424b4.htm |
| SK hynix | Memory chips | no | one of the world’s largest memory semiconductor companies | its description of itself names memory chips, not AI | 2026-07-10 | 26507100000 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2120882/000119312526299963/d32785d424b4.htm |
| Medline | Medical supplies | no |  | another business | 2025-12-18 | 6264999978 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2046386/000119312525323742/d77351d424b4.htm |
| Cerebras | Chips and computers for AI | yes | We are building the fastest AI infrastructure in the world |  | 2026-05-14 | 5550000000 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2021728/000162828026035214/cerebras-424b4.htm |
| INNIO | Gas engines | no | Our reciprocating gas engines convert gaseous fuels | AI is a reason for demand | 2026-06-04 | 2430000000 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2109150/000119312526256992/liberty_-_424b4.htm |
| Blackstone Digital Infrastructure | Buildings for data centers | no | acquiring and owning mission-critical data center assets | it owns buildings, not computers | 2026-05-15 | 1750000000 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2100161/000119312526225090/d52761d424b4.htm |
| Bending Spoons | Buys and runs apps | no |  | another business | 2026-07-01 | 1681159435 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2004711/000110465926079884/tm2613674-14_424b4.htm |
| Quantinuum | Quantum computers | no | Quantum computing is a fundamentally different approach | quantum computers are its product | 2026-06-05 | 1680000000 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2110105/000162828026041003/quantinuum-424b4.htm |
| Arxis | Parts for aircraft and electronics | no |  | another business | 2026-04-16 | 1134000000 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2093536/000119312526159369/d81728d424b4.htm |
| Csquare | Space in data centers | no | enterprise digital infrastructure platform | it rents space and power | 2026-07-16 | 1050000000 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2105398/000110465926084293/tm264837-15_424b4.htm |
| X-Energy | Nuclear reactors | no | a leading designer of advanced nuclear reactor technology | AI is a reason for demand | 2026-04-27 | 1017857157 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2088896/000110465926049515/tm2527015-22_424b4.htm |
| Jersey Mike’s | Sandwich shops | no |  | another business | 2026-07-31 | 1000000003 | 0 | 0 |  |  |  | https://www.sec.gov/Archives/edgar/data/2127043/000119312526326453/project_70_424b4.htm |
