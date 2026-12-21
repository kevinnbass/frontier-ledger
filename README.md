# Frontier Ledger

**[Open Frontier Ledger](https://kevinnbass.github.io/frontier-ledger/)**

Public records on the money, the people and the rules around frontier AI companies in Washington, each line with its source. The front page tells the story one point at a time, and each point opens its records. [Capitol Ledger](https://kevinnbass.github.io/frontier-ledger/#/congress) is the section on Congress.

Search for a member of Congress by name, state or district. Open a contribution to see the amount, date, reported donor and filing references. Use the topic filters in Anthropic and its network to browse [28 analyses](https://kevinnbass.github.io/frontier-ledger/#/analysis). Both sections also offer short studies below the gallery. The [industry overview](https://kevinnbass.github.io/frontier-ledger/#/industry) compares personal giving by employer and separates it from company donations. Browse [congressional hearings](https://kevinnbass.github.io/frontier-ledger/#/analysis/hearings-in-the-record) by date and committee, with links to the original records.

[Find a candidate](https://kevinnbass.github.io/frontier-ledger/#/federal?view=candidates) by name, state, district, party or FEC ID. The directory lists direct campaign entries only. It keeps personal gifts and AnthroPAC payments apart. The PAC series covers members through Nov. 23, 2026. Blank PAC figures mean outside that source. Office and party reflect the Nov. 26, 2026 snapshot. See each profile for the signed entries and original filings.

[Look up AnthroPAC payments by member](https://kevinnbass.github.io/frontier-ledger/#/federal?view=pac-members) or [browse other payees](https://kevinnbass.github.io/frontier-ledger/#/federal?view=pac-other). The PAC’s reports cover April 3 through Nov. 23, 2026. The member view separates campaign committees, leadership PACs and joint fundraisers after voids. A joint fundraiser may split a payment among participants. Only registered party committees count in the other payees’ party subtotals. Personal gifts stay separate.

[Compare independent spending by candidate](https://kevinnbass.github.io/frontier-ledger/#/patterns?view=spending) or [search the filing lines](https://kevinnbass.github.io/frontier-ledger/#/patterns?view=spending-lines). Each item links to the candidate named in the filing. Seat links identify the officeholder separately. [What counts](https://kevinnbass.github.io/frontier-ledger/#/patterns?view=spending-method) explains the original amounts, refunds, discrepancies and ranking exclusions.

[Search committee reports](https://kevinnbass.github.io/frontier-ledger/#/federal?view=periods) by filer name, FEC ID or file number. Receipts and disbursements come from the same Form 3 or 3X for the dates shown. The electronic archives span Jan. 1, 2025 through Dec. 9, 2026. Open a committee to see earlier periods, amendments, gaps and links to the filings. Keep these totals separate from gift lines, selected payments and ads. [Field definitions](docs/data/tables/committee-period-totals.md) distinguish filed zeros from unavailable pairs.

[Browse federal gifts](https://kevinnbass.github.io/frontier-ledger/#/federal) by giver, committee or line. This separate count covers personal gifts by people who list Anthropic as employer from Jan. 1, 2025, in reports received through Dec. 9, 2026. Each line links to the [gift study](https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/tree/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record) and its FEC source. Keep it separate from the member ledger. Use the signed amounts in `giving-lines` once, including adjustments.

| Explore | What you can do |
| --- | --- |
| [Capitol Ledger](https://kevinnbass.github.io/frontier-ledger/#/congress) | Start here for Congress: totals by source, top recipients and funding by state. |
| [Government](https://kevinnbass.github.io/frontier-ledger/#/government) | See which people around Anthropic held federal posts, and follow dated events and lobbying reports. |
| [People](https://kevinnbass.github.io/frontier-ledger/#/people) | Find one page for each person named in the tables. |
| [Members](https://kevinnbass.github.io/frontier-ledger/#/members) | Compare profiles and follow contributions to campaign committees. |
| [Bills](https://kevinnbass.github.io/frontier-ledger/#/bills) | Find AI and chip export bills since 2013, with sponsors, dates and status. |
| [Who could stop a release?](https://kevinnbass.github.io/frontier-ledger/#/release) | Read the bills, laws and rules that answer one question: could anyone in government stop or delay the first release of an AI model? |
| [Statements and staff](https://kevinnbass.github.io/frontier-ledger/#/statements) | Read what members have said about Anthropic. See staff moves and three privately funded trips. |
| [Organizations](https://kevinnbass.github.io/frontier-ledger/#/organizations) | Follow the records for 140 companies, nonprofits, public agencies, research groups and other organizations. |
| [AI safety funding](https://kevinnbass.github.io/frontier-ledger/#/safety) | Search the grants of one large funder and see its ties to Anthropic. |
| [Other funders](https://kevinnbass.github.io/frontier-ledger/#/safety/funders) | Search SFF, EA Funds and Manifund across causes. Each list keeps its own terms and scope. |
| [Chips and Nvidia](https://kevinnbass.github.io/frontier-ledger/#/chips) | Follow dated events on exports of advanced AI chips to China, each with its source, and the published studies they draw on. |
| [Committees](https://kevinnbass.github.io/frontier-ledger/#/committees) | See who serves on a panel and inspect the records behind its totals. |
| [Analysis](https://kevinnbass.github.io/frontier-ledger/#/analysis) | Explore how the picture changes by party, donor and fundraising channel. |
| [Records](https://kevinnbass.github.io/frontier-ledger/#/ledger) | Filter individual entries and trace refunds and adjustments. |
| [Download data](https://kevinnbass.github.io/frontier-ledger/#/data) | Get 175 CSV tables, their field guide and a printable directory. The same tables are plain files for programs and AI tools. |

The U.S.–China Economic and Security Review Commission’s [bulletin of October 7, 2020, page 3](https://www.uscc.gov/sites/default/files/2020-10/October_2020_Trade_Bulletin.pdf#page=3) explains “presumption of denial” in its discussion of SMIC. The [chip timeline](https://kevinnbass.github.io/frontier-ledger/#/chips) uses that account for context at E23 and E49. The phrase does not say how Commerce decided any individual application.

The [Commerce application sheet](https://kevinnbass.github.io/frontier-ledger/#/analysis/approved-not-shipped) uses RWA without expanding it. The [Bureau of Industry and Security’s instructions for Block 10, Part 748](https://www.bis.gov/regulations/ear/748) spell it out as “returned without action”. The [study record](https://github.com/kevinnbass/beijing-vs-its-labs/blob/ac48c44b3ee9593a116ec395c68bed8ff9a27301/OFFICIAL_RECORD.md) quotes the same instructions.

## Use it with an AI

Every table is also published as plain files that a chatbot or an AI agent can read without a browser. Give the tool this address and ask your question:

`https://kevinnbass.github.io/frontier-ledger/llms.txt`

That file lists every table, what each column means, how the tables join and where the counts stop. From there a tool can reach:

- [Members](https://kevinnbass.github.io/frontier-ledger/members/index.html): one plain page for each member of Congress on the roster, at `members/{member_key}.html`.
- [The catalog](https://kevinnbass.github.io/frontier-ledger/data/catalog.json): every table with its address, row count, SHA-256, key and joins, and every column with its type and meaning.
- Each table as CSV at `data/tables/{name}.csv`, with a page that explains it at `data/tables/{name}.md`.
- [All tables in one JSON file](https://kevinnbass.github.io/frontier-ledger/data/political-records.json). The rows keep the exact CSV text in column order. [A Python example](https://kevinnbass.github.io/frontier-ledger/data/README.md) reads a signed amount. The catalog’s `political_records` entry gives the size and SHA-256.
- [All tables in one SQLite file](https://kevinnbass.github.io/frontier-ledger/data/frontier-ledger.sqlite) and [in one ZIP](https://kevinnbass.github.io/frontier-ledger/data/frontier-ledger-data.zip).
- [How to read the tables](https://kevinnbass.github.io/frontier-ledger/data/README.md): the joins and the limits to read before adding anything up.

These files are made by the site's own build from the same rows as its pages, and a release is refused when they differ.

## New in the December 17, 2026 edition

- Search [601 bills](https://kevinnbass.github.io/frontier-ledger/#/bills). The list has 570 whose titles name AI or a use of it, such as deepfakes or chatbots, 22 on chip exports and the 41 named in lobbying reports for Anthropic. Some belong to more than one group. It comes from the government's own status files for every bill since 2013.
- See [who pays for AI safety work](https://kevinnbass.github.io/frontier-ledger/#/safety). Coefficient Giving, formerly Open Philanthropy, has awarded 639 grants for work on advanced AI, worth $1.12 billion. The pages show the people who have held roles at both it and Anthropic, the groups led by Anthropic's trustees, the 16 testing groups it has paid and [65 people](https://kevinnbass.github.io/frontier-ledger/#/safety/people) with roles on both sides.
- See [54 people around Anthropic](https://kevinnbass.github.io/frontier-ledger/#/government/people) who have held federal executive posts. Of these, 34 served in the White House and ten at the State Department.
- Follow [47 dated events](https://kevinnbass.github.io/frontier-ledger/#/government/timeline) between the company and the government, from contracts to the dispute with the Pentagon.
- Compare [the firms that lobby for Anthropic](https://kevinnbass.github.io/frontier-ledger/#/government/firms), the offices they reported contacting and the past posts their lobbyists list, with five other companies beside them.
- Read [158 statements](https://kevinnbass.github.io/frontier-ledger/#/statements) by 81 members about Anthropic, its models or its chief executive. Each one quotes and links to the original.
- See [22 joint letters](https://kevinnbass.github.io/frontier-ledger/#/letters) that name Anthropic, with all 194 signers.
- See [who worked for a member](https://kevinnbass.github.io/frontier-ledger/#/staff) before lobbying for Anthropic, and the [travel forms](https://kevinnbass.github.io/frontier-ledger/#/travel) for three trips whose sponsors include groups in the funding records.
- Compare the [Senate Banking hearing](https://kevinnbass.github.io/frontier-ledger/#/analysis/hearing) with the rest of the Senate. See which people the webcast captions identify and how refunds change the totals.
- [Trace nine chip bills](https://kevinnbass.github.io/frontier-ledger/#/analysis/chips) into a defense proposal and read [what lobbyists reported](https://kevinnbass.github.io/frontier-ledger/#/analysis/frontier) about the FRONTIER Act.
- Compare [state campaigns](https://kevinnbass.github.io/frontier-ledger/#/analysis/states), inspect [the 15 signatures on the Nvidia letter](https://kevinnbass.github.io/frontier-ledger/#/analysis/letter) or explore [the AI evaluation field](https://kevinnbass.github.io/frontier-ledger/#/analysis/evaluators).
- Look up a person’s career, service dates and related records. The [wider index](https://kevinnbass.github.io/frontier-ledger/#/network) covers 1,085 people and includes the members in the main directory. An index entry can have no counted transactions.

## Reading the numbers

The member directory uses the November 26, 2026 roster. Personal contributions by people listing Anthropic as their employer, AnthroPAC disbursements and contributions by lobbyists have separate totals and coverage periods.

Congressional panel totals describe money associated with members on each roster. A member can serve on several panels, so adding their totals would count some contributions more than once. A contribution alone cannot establish why a member acted.

The studies use different rosters and closing dates. For example, the [committee referral analysis](https://kevinnbass.github.io/frontier-ledger/#/analysis/commerce) uses a November 23 snapshot. The December 16 service history on a member’s profile does not change that roster. Each analysis links to the records and definitions behind it.

The [methodology](https://kevinnbass.github.io/frontier-ledger/#/methodology) explains the dates, matching decisions and limitations. The [contributions and posts study](https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/tree/4d38614a95f778aabb6dc822adfae0c09779f8a5) and [wider network study](https://github.com/kevinnbass/anthropic-network-money-congress/tree/1abad0ee86424e64b65364cd81906c026bd190f7) use different inclusion rules.

## Offline access

Download and extract the repository, then open `docs/index.html` in a browser. The [text directory](https://kevinnbass.github.io/frontier-ledger/directory.html) also works without JavaScript. External filing links require internet access.
