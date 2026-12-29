# Ten AI companies on seven pages of members or partners

Table `tech-group-members` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of ten companies and one trade group’s page of members or partners, read on December 25, 2026.

Note: A page is the group’s own claim on that day. A company that is not shown may still be a member.

- Rows: 70
- CSV: [tech-group-members.csv](tech-group-members.csv)
- Key: `member_key`
- Shown on the site at: `#/analysis/tech-trade-groups-money-and-members`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| group_id | tech-groups | group_id | 70 | 0 |
| company | tech-group-companies | company | 70 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member_key | id | Group and company. |
| group_id | id | Short key of the group, as in tech-groups. |
| group | string | Name of the group. |
| company | string | One of ten large companies that make AI models or chips or run cloud computing. This site’s choice. |
| listed | string | Yes where the group’s member page shows the company. |
| page_name | string | What the page calls its list. Chamber of Progress calls the companies partners. |
| shown_as | string | How the page shows it: a name, a named logo, a logo file or a link. |
| words | string | The name, logo name, file name or link in the page’s code. Blank where the company is not shown. |
| page_url | url | The page. Where a list runs over several pages, the one that shows the company, or the first. |
| page_sha256 | string | Checksum of the saved copy of the page. |
| read_on | date | Day the page was read. |

## Rows

All 70 rows.

| member_key | group_id | group | company | listed | page_name | shown_as | words | page_url | page_sha256 | read_on |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| iti-amazon | iti | Information Technology Industry Council | Amazon | Yes | ITI Members | name | Amazon | https://www.itic.org/iti-members/ | bd618cf9d628a8eb6e70d69b58e1e8bbe3eebb610f0c2115ed04eb31431f07b9 | 2026-12-25 |
| iti-google | iti | Information Technology Industry Council | Google | Yes | ITI Members | name | Google | https://www.itic.org/iti-members/ | bd618cf9d628a8eb6e70d69b58e1e8bbe3eebb610f0c2115ed04eb31431f07b9 | 2026-12-25 |
| iti-openai | iti | Information Technology Industry Council | OpenAI | Yes | ITI Members | name | OpenAI | https://www.itic.org/iti-members/ | bd618cf9d628a8eb6e70d69b58e1e8bbe3eebb610f0c2115ed04eb31431f07b9 | 2026-12-25 |
| iti-meta | iti | Information Technology Industry Council | Meta | Yes | ITI Members | name | Meta | https://www.itic.org/iti-members/ | bd618cf9d628a8eb6e70d69b58e1e8bbe3eebb610f0c2115ed04eb31431f07b9 | 2026-12-25 |
| iti-apple | iti | Information Technology Industry Council | Apple | Yes | ITI Members | name | Apple | https://www.itic.org/iti-members/ | bd618cf9d628a8eb6e70d69b58e1e8bbe3eebb610f0c2115ed04eb31431f07b9 | 2026-12-25 |
| iti-nvidia | iti | Information Technology Industry Council | Nvidia | Yes | ITI Members | name | NVIDIA | https://www.itic.org/iti-members/ | bd618cf9d628a8eb6e70d69b58e1e8bbe3eebb610f0c2115ed04eb31431f07b9 | 2026-12-25 |
| iti-microsoft | iti | Information Technology Industry Council | Microsoft | Yes | ITI Members | name | Microsoft | https://www.itic.org/iti-members/ | bd618cf9d628a8eb6e70d69b58e1e8bbe3eebb610f0c2115ed04eb31431f07b9 | 2026-12-25 |
| iti-ibm | iti | Information Technology Industry Council | IBM | Yes | ITI Members | name | IBM | https://www.itic.org/iti-members/ | bd618cf9d628a8eb6e70d69b58e1e8bbe3eebb610f0c2115ed04eb31431f07b9 | 2026-12-25 |
| iti-anthropic | iti | Information Technology Industry Council | Anthropic | No | ITI Members |  |  | https://www.itic.org/iti-members/ | bd618cf9d628a8eb6e70d69b58e1e8bbe3eebb610f0c2115ed04eb31431f07b9 | 2026-12-25 |
| iti-xai | iti | Information Technology Industry Council | xAI | No | ITI Members |  |  | https://www.itic.org/iti-members/ | bd618cf9d628a8eb6e70d69b58e1e8bbe3eebb610f0c2115ed04eb31431f07b9 | 2026-12-25 |
| dcc-amazon | dcc | Data Center Coalition | Amazon | Yes | DCC Members | AWS link | https://aws.amazon.com/ | https://www.datacentercoalition.org/members | d8aae084187d55f2156d6dab40d3238edaee65bf5a25d49bd4914be08a65be6c | 2026-12-25 |
| dcc-google | dcc | Data Center Coalition | Google | Yes | DCC Members | link | https://about.google/ | https://www.datacentercoalition.org/members | d8aae084187d55f2156d6dab40d3238edaee65bf5a25d49bd4914be08a65be6c | 2026-12-25 |
| dcc-openai | dcc | Data Center Coalition | OpenAI | Yes | DCC Members | link | https://openai.com/ | https://www.datacentercoalition.org/members | d8aae084187d55f2156d6dab40d3238edaee65bf5a25d49bd4914be08a65be6c | 2026-12-25 |
| dcc-meta | dcc | Data Center Coalition | Meta | Yes | DCC Members | link | https://about.meta.com/metaverse/ | https://www.datacentercoalition.org/members | d8aae084187d55f2156d6dab40d3238edaee65bf5a25d49bd4914be08a65be6c | 2026-12-25 |
| dcc-apple | dcc | Data Center Coalition | Apple | No | DCC Members |  |  | https://www.datacentercoalition.org/members | d8aae084187d55f2156d6dab40d3238edaee65bf5a25d49bd4914be08a65be6c | 2026-12-25 |
| dcc-nvidia | dcc | Data Center Coalition | Nvidia | No | DCC Members |  |  | https://www.datacentercoalition.org/members | d8aae084187d55f2156d6dab40d3238edaee65bf5a25d49bd4914be08a65be6c | 2026-12-25 |
| dcc-microsoft | dcc | Data Center Coalition | Microsoft | Yes | DCC Members | link | https://www.microsoft.com/en-us | https://www.datacentercoalition.org/members | d8aae084187d55f2156d6dab40d3238edaee65bf5a25d49bd4914be08a65be6c | 2026-12-25 |
| dcc-ibm | dcc | Data Center Coalition | IBM | No | DCC Members |  |  | https://www.datacentercoalition.org/members | d8aae084187d55f2156d6dab40d3238edaee65bf5a25d49bd4914be08a65be6c | 2026-12-25 |
| dcc-anthropic | dcc | Data Center Coalition | Anthropic | Yes | DCC Members | link | https://www.anthropic.com/ | https://www.datacentercoalition.org/members | d8aae084187d55f2156d6dab40d3238edaee65bf5a25d49bd4914be08a65be6c | 2026-12-25 |
| dcc-xai | dcc | Data Center Coalition | xAI | No | DCC Members |  |  | https://www.datacentercoalition.org/members | d8aae084187d55f2156d6dab40d3238edaee65bf5a25d49bd4914be08a65be6c | 2026-12-25 |
| sia-amazon | sia | Semiconductor Industry Association | Amazon | No | Members |  |  | https://www.semiconductors.org/about/members/ | 7acae8a0609b787530e76ddcc7781235aac91b64848c5de84d3849722cc9eb8c | 2026-12-25 |
| sia-google | sia | Semiconductor Industry Association | Google | No | Members |  |  | https://www.semiconductors.org/about/members/ | 7acae8a0609b787530e76ddcc7781235aac91b64848c5de84d3849722cc9eb8c | 2026-12-25 |
| sia-openai | sia | Semiconductor Industry Association | OpenAI | No | Members |  |  | https://www.semiconductors.org/about/members/ | 7acae8a0609b787530e76ddcc7781235aac91b64848c5de84d3849722cc9eb8c | 2026-12-25 |
| sia-meta | sia | Semiconductor Industry Association | Meta | No | Members |  |  | https://www.semiconductors.org/about/members/ | 7acae8a0609b787530e76ddcc7781235aac91b64848c5de84d3849722cc9eb8c | 2026-12-25 |
| sia-apple | sia | Semiconductor Industry Association | Apple | No | Members |  |  | https://www.semiconductors.org/about/members/ | 7acae8a0609b787530e76ddcc7781235aac91b64848c5de84d3849722cc9eb8c | 2026-12-25 |
| sia-nvidia | sia | Semiconductor Industry Association | Nvidia | Yes | Members | logo name | NVIDIA | https://www.semiconductors.org/about/members/ | 7acae8a0609b787530e76ddcc7781235aac91b64848c5de84d3849722cc9eb8c | 2026-12-25 |
| sia-microsoft | sia | Semiconductor Industry Association | Microsoft | No | Members |  |  | https://www.semiconductors.org/about/members/ | 7acae8a0609b787530e76ddcc7781235aac91b64848c5de84d3849722cc9eb8c | 2026-12-25 |
| sia-ibm | sia | Semiconductor Industry Association | IBM | Yes | Members | logo name | IBM | https://www.semiconductors.org/about/members/ | 7acae8a0609b787530e76ddcc7781235aac91b64848c5de84d3849722cc9eb8c | 2026-12-25 |
| sia-anthropic | sia | Semiconductor Industry Association | Anthropic | No | Members |  |  | https://www.semiconductors.org/about/members/ | 7acae8a0609b787530e76ddcc7781235aac91b64848c5de84d3849722cc9eb8c | 2026-12-25 |
| sia-xai | sia | Semiconductor Industry Association | xAI | No | Members |  |  | https://www.semiconductors.org/about/members/ | 7acae8a0609b787530e76ddcc7781235aac91b64848c5de84d3849722cc9eb8c | 2026-12-25 |
| technet-amazon | technet | TechNet | Amazon | Yes | Members | logo file | Amazon@2x.jpg | https://www.technet.org/our-story/members/ | 99feb31c054b59a86d985c75b3c71d2345d09e157d40858b3b64278deadb5648 | 2026-12-25 |
| technet-google | technet | TechNet | Google | Yes | Members | logo file | 588172509f8029312b089058_Google_200.png | https://www.technet.org/our-story/members/page/2/ | a9978b9979401ca74a0da8699a73eec875f8ab655c0418180b16059e7768dc48 | 2026-12-25 |
| technet-openai | technet | TechNet | OpenAI | Yes | Members | logo file | openai-lockup-1200x326.png | https://www.technet.org/our-story/members/page/3/ | 222262ca9ff10aafed45e01f85422227d2a9c7823060321d449e03399103f3ce | 2026-12-25 |
| technet-meta | technet | TechNet | Meta | Yes | Members | logo file | 61929d67d37aa91b2bd28ba1_MetaLogo.jpg | https://www.technet.org/our-story/members/page/3/ | 222262ca9ff10aafed45e01f85422227d2a9c7823060321d449e03399103f3ce | 2026-12-25 |
| technet-apple | technet | TechNet | Apple | Yes | Members | logo file | Apple@2x.jpg | https://www.technet.org/our-story/members/ | 99feb31c054b59a86d985c75b3c71d2345d09e157d40858b3b64278deadb5648 | 2026-12-25 |
| technet-nvidia | technet | TechNet | Nvidia | Yes | Members | logo file | nvidia-logo-vert-1200x675.png | https://www.technet.org/our-story/members/page/3/ | 222262ca9ff10aafed45e01f85422227d2a9c7823060321d449e03399103f3ce | 2026-12-25 |
| technet-microsoft | technet | TechNet | Microsoft | No | Members |  |  | https://www.technet.org/our-story/members/ | 99feb31c054b59a86d985c75b3c71d2345d09e157d40858b3b64278deadb5648 | 2026-12-25 |
| technet-ibm | technet | TechNet | IBM | No | Members |  |  | https://www.technet.org/our-story/members/ | 99feb31c054b59a86d985c75b3c71d2345d09e157d40858b3b64278deadb5648 | 2026-12-25 |
| technet-anthropic | technet | TechNet | Anthropic | Yes | Members | logo file | logo_anthropic-1-1200x135.png | https://www.technet.org/our-story/members/ | 99feb31c054b59a86d985c75b3c71d2345d09e157d40858b3b64278deadb5648 | 2026-12-25 |
| technet-xai | technet | TechNet | xAI | No | Members |  |  | https://www.technet.org/our-story/members/ | 99feb31c054b59a86d985c75b3c71d2345d09e157d40858b3b64278deadb5648 | 2026-12-25 |
| ccia-amazon | ccia | Computer & Communications Industry Association | Amazon | Yes | Members | logo name | Logo for Amazon | https://ccianet.org/about/members/ | b0483ed2d6e8a34df5b145ae629064b5dafe4c0f41b3aaf9fb36bd92225bd92d | 2026-12-25 |
| ccia-google | ccia | Computer & Communications Industry Association | Google | Yes | Members | logo name | Logo for Google | https://ccianet.org/about/members/ | b0483ed2d6e8a34df5b145ae629064b5dafe4c0f41b3aaf9fb36bd92225bd92d | 2026-12-25 |
| ccia-openai | ccia | Computer & Communications Industry Association | OpenAI | No | Members |  |  | https://ccianet.org/about/members/ | b0483ed2d6e8a34df5b145ae629064b5dafe4c0f41b3aaf9fb36bd92225bd92d | 2026-12-25 |
| ccia-meta | ccia | Computer & Communications Industry Association | Meta | Yes | Members | logo name | Logo for Meta | https://ccianet.org/about/members/ | b0483ed2d6e8a34df5b145ae629064b5dafe4c0f41b3aaf9fb36bd92225bd92d | 2026-12-25 |
| ccia-apple | ccia | Computer & Communications Industry Association | Apple | Yes | Members | logo name | Logo for Apple | https://ccianet.org/about/members/ | b0483ed2d6e8a34df5b145ae629064b5dafe4c0f41b3aaf9fb36bd92225bd92d | 2026-12-25 |
| ccia-nvidia | ccia | Computer & Communications Industry Association | Nvidia | No | Members |  |  | https://ccianet.org/about/members/ | b0483ed2d6e8a34df5b145ae629064b5dafe4c0f41b3aaf9fb36bd92225bd92d | 2026-12-25 |
| ccia-microsoft | ccia | Computer & Communications Industry Association | Microsoft | No | Members |  |  | https://ccianet.org/about/members/ | b0483ed2d6e8a34df5b145ae629064b5dafe4c0f41b3aaf9fb36bd92225bd92d | 2026-12-25 |
| ccia-ibm | ccia | Computer & Communications Industry Association | IBM | No | Members |  |  | https://ccianet.org/about/members/ | b0483ed2d6e8a34df5b145ae629064b5dafe4c0f41b3aaf9fb36bd92225bd92d | 2026-12-25 |
| ccia-anthropic | ccia | Computer & Communications Industry Association | Anthropic | No | Members |  |  | https://ccianet.org/about/members/ | b0483ed2d6e8a34df5b145ae629064b5dafe4c0f41b3aaf9fb36bd92225bd92d | 2026-12-25 |
| ccia-xai | ccia | Computer & Communications Industry Association | xAI | No | Members |  |  | https://ccianet.org/about/members/ | b0483ed2d6e8a34df5b145ae629064b5dafe4c0f41b3aaf9fb36bd92225bd92d | 2026-12-25 |
| chamber-of-progress-amazon | chamber-of-progress | Chamber of Progress | Amazon | Yes | Partners | name | Amazon | https://progresschamber.org/partners/ | b3e6c56b297471145917421eeb2c5ff7f3609782acb7729fe2e0a06901cfe259 | 2026-12-25 |
| chamber-of-progress-google | chamber-of-progress | Chamber of Progress | Google | Yes | Partners | name | Google | https://progresschamber.org/partners/ | b3e6c56b297471145917421eeb2c5ff7f3609782acb7729fe2e0a06901cfe259 | 2026-12-25 |
| chamber-of-progress-openai | chamber-of-progress | Chamber of Progress | OpenAI | Yes | Partners | name | OpenAI | https://progresschamber.org/partners/ | b3e6c56b297471145917421eeb2c5ff7f3609782acb7729fe2e0a06901cfe259 | 2026-12-25 |
| chamber-of-progress-meta | chamber-of-progress | Chamber of Progress | Meta | No | Partners |  |  | https://progresschamber.org/partners/ | b3e6c56b297471145917421eeb2c5ff7f3609782acb7729fe2e0a06901cfe259 | 2026-12-25 |
| chamber-of-progress-apple | chamber-of-progress | Chamber of Progress | Apple | Yes | Partners | name | Apple | https://progresschamber.org/partners/ | b3e6c56b297471145917421eeb2c5ff7f3609782acb7729fe2e0a06901cfe259 | 2026-12-25 |
| chamber-of-progress-nvidia | chamber-of-progress | Chamber of Progress | Nvidia | No | Partners |  |  | https://progresschamber.org/partners/ | b3e6c56b297471145917421eeb2c5ff7f3609782acb7729fe2e0a06901cfe259 | 2026-12-25 |
| chamber-of-progress-microsoft | chamber-of-progress | Chamber of Progress | Microsoft | No | Partners |  |  | https://progresschamber.org/partners/ | b3e6c56b297471145917421eeb2c5ff7f3609782acb7729fe2e0a06901cfe259 | 2026-12-25 |
| chamber-of-progress-ibm | chamber-of-progress | Chamber of Progress | IBM | No | Partners |  |  | https://progresschamber.org/partners/ | b3e6c56b297471145917421eeb2c5ff7f3609782acb7729fe2e0a06901cfe259 | 2026-12-25 |
| chamber-of-progress-anthropic | chamber-of-progress | Chamber of Progress | Anthropic | No | Partners |  |  | https://progresschamber.org/partners/ | b3e6c56b297471145917421eeb2c5ff7f3609782acb7729fe2e0a06901cfe259 | 2026-12-25 |
| chamber-of-progress-xai | chamber-of-progress | Chamber of Progress | xAI | No | Partners |  |  | https://progresschamber.org/partners/ | b3e6c56b297471145917421eeb2c5ff7f3609782acb7729fe2e0a06901cfe259 | 2026-12-25 |
| netchoice-amazon | netchoice | NetChoice | Amazon | Yes | Association Members | logo name | Amazon | https://netchoice.org/about/ | 5f7fce74ecc3713e9a773f75c4798ba328c217735b2c2a16df89e4529aa95c8c | 2026-12-25 |
| netchoice-google | netchoice | NetChoice | Google | Yes | Association Members | logo name | Google | https://netchoice.org/about/ | 5f7fce74ecc3713e9a773f75c4798ba328c217735b2c2a16df89e4529aa95c8c | 2026-12-25 |
| netchoice-openai | netchoice | NetChoice | OpenAI | Yes | Association Members | logo name | OpenAI | https://netchoice.org/about/ | 5f7fce74ecc3713e9a773f75c4798ba328c217735b2c2a16df89e4529aa95c8c | 2026-12-25 |
| netchoice-meta | netchoice | NetChoice | Meta | Yes | Association Members | logo name | Meta | https://netchoice.org/about/ | 5f7fce74ecc3713e9a773f75c4798ba328c217735b2c2a16df89e4529aa95c8c | 2026-12-25 |
| netchoice-apple | netchoice | NetChoice | Apple | No | Association Members |  |  | https://netchoice.org/about/ | 5f7fce74ecc3713e9a773f75c4798ba328c217735b2c2a16df89e4529aa95c8c | 2026-12-25 |
| netchoice-nvidia | netchoice | NetChoice | Nvidia | No | Association Members |  |  | https://netchoice.org/about/ | 5f7fce74ecc3713e9a773f75c4798ba328c217735b2c2a16df89e4529aa95c8c | 2026-12-25 |
| netchoice-microsoft | netchoice | NetChoice | Microsoft | No | Association Members |  |  | https://netchoice.org/about/ | 5f7fce74ecc3713e9a773f75c4798ba328c217735b2c2a16df89e4529aa95c8c | 2026-12-25 |
| netchoice-ibm | netchoice | NetChoice | IBM | No | Association Members |  |  | https://netchoice.org/about/ | 5f7fce74ecc3713e9a773f75c4798ba328c217735b2c2a16df89e4529aa95c8c | 2026-12-25 |
| netchoice-anthropic | netchoice | NetChoice | Anthropic | No | Association Members |  |  | https://netchoice.org/about/ | 5f7fce74ecc3713e9a773f75c4798ba328c217735b2c2a16df89e4529aa95c8c | 2026-12-25 |
| netchoice-xai | netchoice | NetChoice | xAI | Yes | Association Members | logo name | xAI | https://netchoice.org/about/ | 5f7fce74ecc3713e9a773f75c4798ba328c217735b2c2a16df89e4529aa95c8c | 2026-12-25 |
