# Supporters of AI bills

Table `congress-ai-bill-groups` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One organization that supports at least three AI bills of the 119th Congress or opposes one.

Note: The search misses names, so the true counts are likely higher. Sponsors publish lists of supporters and seldom of opponents.

- Rows: 414
- CSV: [congress-ai-bill-groups.csv](congress-ai-bill-groups.csv)
- Key: `organization`
- Shown on the site at: `#/analysis/who-backs-ai-bills-in-congress`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| organization | string | Organization, spellings joined. |
| kind | string | Kind, for the organizations shown on the page. |
| bills_supported | integer | Measures with support found. Lists groups found supporting at least three measures or opposing one. |
| bills_praised | integer | Measures with praise found without explicit support. |
| bills_opposed | integer | Measures with opposition found to a version. A later switch to support takes precedence. |
| bill_numbers_supported | integer | Bill numbers under which its statements of support stand. One statement on both versions may stand under one number. |
| opposed_which | string | Titles of the bills opposed. |
| first_day | date | Day of its first dated statement with a side or praise. |
| last_day | date | Day of its newest dated statement with a side or praise. |

## Rows

All 414 rows.

| organization | kind | bills_supported | bills_praised | bills_opposed | bill_numbers_supported | opposed_which | first_day | last_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Public Citizen | Civil rights or consumer group | 19 | 4 | 4 | 23 | Comment Integrity and Management Act; KIDS Act; SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-02-05 | 2026-12-23 |
| Americans for Responsible Innovation | AI policy group | 17 | 4 | 1 | 24 | KIDS Act | 2025-03-25 | 2026-12-03 |
| Software & Information Industry Association | Tech trade group | 16 | 0 | 3 | 20 | GUARD Act; Kids Online Safety Act; NO FAKES Act of 2026 | 2025-04-07 | 2026-12-16 |
| American Federation of Teachers | Union | 14 | 0 | 3 | 19 | KIDS Act; SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-02-05 | 2026-12-23 |
| Information Technology Industry Council | Tech trade group | 14 | 1 | 0 | 17 |  | 2025-03-31 | 2026-07-23 |
| SAG-AFTRA | Union | 13 | 0 | 0 | 17 |  | 2025-03-06 | 2026-06-25 |
| Alliance for Secure AI | AI policy group | 13 | 2 | 1 | 13 | KIDS Act | 2025-11-19 | 2026-09-09 |
| Encode AI | AI policy group | 13 | 1 | 1 | 15 | KIDS Act | 2025-03-25 | 2026-12-18 |
| OpenAI | AI company | 13 | 1 | 0 | 18 |  | 2025-04-09 | 2026-12-16 |
| SeedAI | AI policy group | 12 | 1 | 0 | 14 |  | 2025-12-15 | 2026-07-23 |
| Consumer Federation of America | Civil rights or consumer group | 11 | 0 | 3 | 14 | KIDS Act; SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-07-23 | 2026-12-15 |
| Google | AI company | 11 | 2 | 0 | 15 |  | 2025-04-08 | 2026-12-16 |
| Authors Guild | Arts group | 9 | 0 | 0 | 9 |  | 2025-04-09 | 2026-12-21 |
| Microsoft | AI company | 9 | 1 | 0 | 13 |  | 2025-04-07 | 2026-12-23 |
| Public Knowledge | Civil rights or consumer group | 8 | 0 | 5 | 9 | GUARD Act; Kids Off Social Media Act; NO FAKES Act of 2025; NO FAKES Act of 2026; SANDBOX Act | 2025-06-10 | 2026-09-24 |
| Electronic Privacy Information Center | Civil rights or consumer group | 8 | 0 | 3 | 12 | SANDBOX Act; SECURE Data Act; Unleashing AI Innovation in Financial Services Act | 2025-09-22 | 2026-09-30 |
| Common Sense Media | Civil rights or consumer group | 8 | 0 | 1 | 10 | KIDS Act | 2025-03-25 | 2026-12-23 |
| National Center on Sexual Exploitation | Group against sexual exploitation | 8 | 0 | 1 | 11 | KIDS Act | 2025-04-07 | 2026-12-23 |
| Recording Academy | Arts group | 7 | 0 | 0 | 10 |  | 2025-04-07 | 2026-05-21 |
| Society of Composers & Lyricists | Arts group | 7 | 0 | 0 | 7 |  | 2025-04-10 | 2026-12-16 |
| Tech Oversight Project | Civil rights or consumer group | 7 | 0 | 2 | 9 | KIDS Act; SANDBOX Act | 2025-03-25 | 2026-12-15 |
| Open Markets Institute | Group against monopolies | 7 | 0 | 1 | 11 | SANDBOX Act | 2025-02-06 | 2026-12-10 |
| Bria | AI company | 7 | 0 | 0 | 7 |  | 2025-09-29 | 2026-07-23 |
| National Consumers League | Civil rights or consumer group | 7 | 0 | 0 | 10 |  | 2025-03-25 | 2026-08-25 |
| Consumer Action | Civil rights or consumer group | 6 | 0 | 2 | 6 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-05-08 | 2026-12-23 |
| Lawyers’ Committee for Civil Rights Under Law | Civil rights or consumer group | 6 | 0 | 1 | 9 | SANDBOX Act | 2025-08-06 | 2026-10-21 |
| AI Policy Network | AI policy group | 6 | 0 | 0 | 6 |  | 2026-04-29 | 2026-09-09 |
| American Association of Independent Music |  | 5 | 0 | 0 | 6 |  | 2025-04-09 | 2026-12-21 |
| American Society for Collective Rights Licensing |  | 6 | 0 | 0 | 6 |  | 2025-07-25 | 2026-07-23 |
| BSA, the software industry group | Tech trade group | 6 | 3 | 0 | 7 |  | 2025-03-31 | 2026-06-03 |
| Digital Progress Institute |  | 6 | 0 | 0 | 6 |  | 2025-02-05 | 2026-08-19 |
| Enough is Enough |  | 6 | 0 | 1 | 8 | KIDS Act | 2025-04-07 | 2026-07-01 |
| Fairplay | Civil rights or consumer group | 6 | 0 | 0 | 6 |  | 2025-05-14 | 2026-09-30 |
| Institute for Family Studies |  | 6 | 0 | 0 | 6 |  | 2025-04-07 | 2026-12-23 |
| Nashville Songwriters Association International |  | 6 | 0 | 0 | 7 |  | 2025-04-09 | 2026-05-21 |
| National Music Publishers Association |  | 5 | 0 | 0 | 6 |  | 2025-04-09 | 2026-05-21 |
| National Employment Law Project |  | 5 | 0 | 1 | 8 | SANDBOX Act | 2025-06-10 | 2026-09-24 |
| Parents RISE |  | 5 | 0 | 1 | 5 | KIDS Act | 2025-09-29 | 2026-10-01 |
| Street Grace |  | 5 | 0 | 1 | 7 | KIDS Act | 2025-04-07 | 2026-06-26 |
| AARP | Civil rights or consumer group | 5 | 0 | 0 | 6 |  | 2025-02-06 | 2026-06-29 |
| American Federation of Musicians |  | 4 | 0 | 0 | 4 |  | 2026-01-22 | 2026-05-21 |
| American Medical Association |  | 5 | 0 | 0 | 5 |  | 2026-05-20 | 2026-12-10 |
| American Psychological Association |  | 5 | 0 | 0 | 5 |  | 2025-04-07 | 2026-12-23 |
| Artist Rights Alliance |  | 4 | 0 | 0 | 5 |  | 2025-04-10 | 2026-12-21 |
| Bull Moose Project |  | 5 | 0 | 0 | 6 |  | 2025-01-28 | 2026-07-17 |
| Center for American Progress |  | 5 | 0 | 0 | 7 |  | 2025-04-07 | 2026-10-09 |
| Concerned Women for America Legislative Action Committee |  | 5 | 0 | 0 | 5 |  | 2025-02-05 | 2026-04-28 |
| David’s Legacy Foundation |  | 5 | 0 | 0 | 6 |  | 2025-02-05 | 2026-07-09 |
| Department for Professional Employees, AFL-CIO |  | 5 | 0 | 0 | 6 |  | 2025-04-09 | 2026-06-25 |
| FDD Action |  | 5 | 0 | 0 | 5 |  | 2025-12-11 | 2026-12-18 |
| Human Artistry Campaign |  | 5 | 0 | 0 | 8 |  | 2025-04-07 | 2026-05-21 |
| IBM |  | 5 | 0 | 0 | 8 |  | 2025-04-07 | 2026-07-23 |
| National Organization for Women |  | 5 | 0 | 0 | 5 |  | 2025-02-05 | 2025-12-08 |
| National Taxpayers Union |  | 4 | 0 | 0 | 4 |  | 2025-05-21 | 2026-09-15 |
| NETWORK Lobby for Catholic Social Justice |  | 5 | 0 | 0 | 9 |  | 2025-04-30 | 2026-10-21 |
| RAINN |  | 5 | 0 | 0 | 8 |  | 2025-03-06 | 2026-06-04 |
| Recording Industry Association of America |  | 5 | 0 | 0 | 7 |  | 2025-04-09 | 2026-05-21 |
| Songwriters Guild of America |  | 4 | 0 | 0 | 4 |  | 2025-04-10 | 2026-06-25 |
| Writers Guild of America East |  | 4 | 0 | 0 | 5 |  | 2025-12-02 | 2026-06-26 |
| Center for Democracy and Technology |  | 4 | 1 | 4 | 7 | NO FAKES Act of 2025; NO FAKES Act of 2026; SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-06-10 | 2026-06-18 |
| National Association of Consumer Advocates |  | 4 | 0 | 2 | 5 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-02 | 2026-09-30 |
| 3Strands Global Foundation |  | 4 | 0 | 1 | 5 | KIDS Act | 2025-04-07 | 2026-04-28 |
| All Girls Allowed |  | 4 | 0 | 1 | 4 | KIDS Act | 2025-10-15 | 2026-10-01 |
| Color Of Change |  | 4 | 0 | 1 | 7 | SANDBOX Act | 2025-07-24 | 2025-12-09 |
| Common Cause |  | 4 | 0 | 1 | 6 | SANDBOX Act | 2025-12-02 | 2026-07-27 |
| Communications Workers of America |  | 4 | 0 | 1 | 6 | Unleashing AI Innovation in Financial Services Act | 2025-07-30 | 2026-06-18 |
| InnovateEDU |  | 4 | 0 | 1 | 6 | KIDS Act | 2025-12-02 | 2026-09-24 |
| Issue One |  | 4 | 0 | 1 | 4 | KIDS Act | 2025-09-29 | 2026-08-08 |
| Leadership Conference on Civil and Human Rights |  | 4 | 0 | 1 | 7 | Unleashing AI Innovation in Financial Services Act | 2025-12-02 | 2026-10-26 |
| Mothers Against Media Addiction |  | 4 | 0 | 1 | 4 | KIDS Act | 2025-10-15 | 2026-12-23 |
| Paving the Way Foundation |  | 4 | 0 | 1 | 5 | KIDS Act | 2025-04-07 | 2026-08-04 |
| TechNet |  | 4 | 1 | 1 | 5 | NO FAKES Act of 2026 | 2025-04-08 | 2026-06-16 |
| Adobe |  | 4 | 1 | 0 | 5 |  | 2025-04-07 | 2026-12-16 |
| AFL-CIO | Union | 4 | 1 | 0 | 8 |  | 2025-07-24 | 2026-09-16 |
| America First Policy Institute |  | 4 | 0 | 0 | 4 |  | 2026-04-28 | 2026-12-23 |
| American Counseling Association |  | 4 | 0 | 0 | 4 |  | 2025-02-05 | 2026-12-23 |
| American Principles Project |  | 4 | 0 | 0 | 5 |  | 2025-04-07 | 2026-12-23 |
| Becca Schmill Foundation |  | 4 | 0 | 0 | 5 |  | 2025-04-07 | 2026-08-04 |
| IEEE-USA |  | 4 | 1 | 0 | 4 |  | 2025-08-01 | 2026-06-26 |
| Information Technology and Innovation Foundation |  | 4 | 1 | 0 | 6 |  | 2025-12-10 | 2026-05-29 |
| JED Foundation |  | 4 | 0 | 0 | 4 |  | 2025-10-15 | 2026-12-23 |
| Joyful Heart Foundation |  | 4 | 0 | 0 | 6 |  | 2025-03-06 | 2025-10-15 |
| KidsToo |  | 4 | 0 | 0 | 4 |  | 2025-02-05 | 2025-11-19 |
| Music Artists Coalition |  | 3 | 0 | 0 | 4 |  | 2026-02-10 | 2026-12-21 |
| National Association of Social Workers |  | 4 | 0 | 0 | 4 |  | 2025-02-05 | 2026-12-23 |
| National Association of Voice Actors |  | 4 | 0 | 0 | 5 |  | 2025-12-11 | 2026-06-25 |
| ParentsSOS |  | 4 | 0 | 0 | 4 |  | 2025-05-14 | 2026-08-04 |
| Songwriters Of North America |  | 3 | 0 | 0 | 3 |  | 2026-02-10 | 2026-05-21 |
| Television Academy |  | 4 | 0 | 0 | 5 |  | 2025-04-09 | 2026-05-20 |
| U.S. Chamber of Commerce |  | 4 | 1 | 0 | 6 |  | 2025-04-07 | 2025-11-21 |
| American Civil Liberties Union |  | 3 | 0 | 4 | 5 | KIDS Act; NO FAKES Act of 2025; NO FAKES Act of 2026; Unleashing AI Innovation in Financial Services Act | 2025-07-08 | 2026-06-29 |
| Americans for Financial Reform |  | 3 | 0 | 2 | 4 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-09 | 2026-12-15 |
| Center for Digital Democracy |  | 3 | 0 | 2 | 4 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-10-15 | 2026-12-23 |
| National Consumer Law Center |  | 3 | 0 | 2 | 4 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-04-30 | 2026-04-24 |
| Allies Against Slavery |  | 3 | 0 | 1 | 4 | KIDS Act | 2025-04-07 | 2026-12-23 |
| American Economic Liberties Project |  | 3 | 0 | 1 | 5 | Unleashing AI Innovation in Financial Services Act | 2025-07-23 | 2026-12-10 |
| ANEW Life International |  | 3 | 0 | 1 | 3 | KIDS Act | 2025-04-09 | 2026-06-26 |
| Coalition Against Trafficking in Women |  | 3 | 0 | 1 | 3 | KIDS Act | 2025-04-09 | 2026-06-26 |
| Demand Progress |  | 3 | 0 | 1 | 5 | KIDS Act | 2025-06-10 | 2026-06-26 |
| Exodus Cry |  | 3 | 0 | 1 | 3 | KIDS Act | 2025-04-09 | 2026-06-26 |
| Global Hope 365 |  | 3 | 0 | 1 | 3 | KIDS Act | 2025-04-09 | 2026-12-23 |
| Lynn’s Warriors |  | 3 | 0 | 1 | 4 | KIDS Act | 2025-04-07 | 2026-12-23 |
| NAACP |  | 3 | 0 | 1 | 4 | KIDS Act | 2025-10-15 | 2026-12-23 |
| National Nurses United |  | 3 | 0 | 1 | 4 | SANDBOX Act | 2025-10-09 | 2026-06-18 |
| NC Stop Human Trafficking |  | 3 | 0 | 1 | 3 | KIDS Act | 2025-04-09 | 2026-03-05 |
| Not On Our Watch Texas |  | 3 | 0 | 1 | 3 | KIDS Act | 2025-10-15 | 2026-07-09 |
| Nurses United Against Human Trafficking |  | 3 | 0 | 1 | 4 | KIDS Act | 2025-04-07 | 2026-12-23 |
| Porn Free Colorado |  | 3 | 0 | 1 | 4 | KIDS Act | 2025-04-07 | 2026-12-23 |
| Protect Young Eyes |  | 3 | 0 | 1 | 3 | KIDS Act | 2025-04-09 | 2026-12-23 |
| Rights4Girls |  | 3 | 0 | 1 | 4 | KIDS Act | 2025-04-07 | 2026-12-23 |
| Stop Trafficking Project |  | 3 | 0 | 1 | 3 | KIDS Act | 2025-04-09 | 2026-03-05 |
| Survivor Leader Network of San Diego |  | 3 | 0 | 1 | 4 | KIDS Act | 2025-04-07 | 2026-12-23 |
| Transparency Coalition |  | 3 | 0 | 1 | 3 | KIDS Act | 2025-09-29 | 2026-10-01 |
| UnidosUS |  | 3 | 0 | 1 | 4 | Unleashing AI Innovation in Financial Services Act | 2025-12-02 | 2026-10-09 |
| World Without Exploitation |  | 3 | 0 | 1 | 4 | KIDS Act | 2025-04-07 | 2026-06-26 |
| Writers Guild of America West |  | 3 | 0 | 1 | 3 | SANDBOX Act | 2025-12-09 | 2026-04-24 |
| Yellowstone Human Trafficking Task Force |  | 3 | 0 | 1 | 4 | KIDS Act | 2025-04-07 | 2026-12-23 |
| Young People’s Alliance |  | 3 | 0 | 1 | 4 | KIDS Act | 2025-06-10 | 2026-10-01 |
| Zoe Ministries |  | 3 | 0 | 1 | 3 | KIDS Act | 2025-04-09 | 2026-06-26 |
| AbolitionNC |  | 3 | 0 | 0 | 3 |  | 2025-04-09 | 2025-11-19 |
| Alliance for a Better Future |  | 3 | 1 | 0 | 4 |  | 2026-04-30 | 2026-12-14 |
| Alliance to End Human Trafficking |  | 3 | 0 | 0 | 3 |  | 2025-04-09 | 2025-11-19 |
| American Fintech Council |  | 4 | 0 | 0 | 4 |  | 2026-04-30 | 2026-05-13 |
| American Foundation for Suicide Prevention |  | 3 | 0 | 0 | 3 |  | 2026-07-27 | 2026-12-23 |
| American Psychological Association Services (APA Services) |  | 3 | 0 | 0 | 3 |  | 2025-04-09 | 2026-09-30 |
| American Society of Composers, Authors and Publishers |  | 3 | 0 | 0 | 4 |  | 2025-04-09 | 2026-05-20 |
| Black Music Action Coalition |  | 3 | 0 | 0 | 4 |  | 2026-02-10 | 2026-12-21 |
| Broadcast Music, Inc. |  | 3 | 0 | 0 | 3 |  | 2026-01-22 | 2026-06-18 |
| Bumble |  | 3 | 0 | 0 | 5 |  | 2025-04-07 | 2026-06-24 |
| Carnegie Mellon |  | 3 | 0 | 0 | 3 |  | 2025-09-10 | 2026-01-21 |
| Center for Health and Democracy |  | 3 | 0 | 0 | 3 |  | 2025-12-02 | 2026-10-19 |
| ChildFund International |  | 3 | 0 | 0 | 4 |  | 2025-04-07 | 2026-12-23 |
| Citizens for Decency |  | 3 | 0 | 0 | 4 |  | 2025-04-07 | 2026-12-23 |
| Clinical Social Work Association |  | 3 | 0 | 0 | 3 |  | 2025-10-15 | 2026-12-23 |
| Eating Disorders Coalition for Research, Policy, & Action |  | 3 | 0 | 0 | 3 |  | 2025-05-14 | 2026-09-30 |
| Free Press Action |  | 3 | 0 | 0 | 5 |  | 2025-12-02 | 2026-01-15 |
| Future of Life Institute |  | 3 | 0 | 0 | 3 |  | 2026-06-24 | 2026-07-23 |
| Futures Without Violence |  | 3 | 0 | 0 | 4 |  | 2025-04-09 | 2026-05-21 |
| Groundwork Collaborative |  | 3 | 1 | 0 | 5 |  | 2025-07-23 | 2026-12-10 |
| Heritage Action |  | 3 | 0 | 0 | 4 |  | 2025-04-07 | 2026-12-23 |
| Hive |  | 3 | 0 | 0 | 5 |  | 2025-04-08 | 2026-05-20 |
| Indiana University |  | 3 | 0 | 0 | 5 |  | 2026-03-05 | 2026-06-16 |
| International Alliance of Theatrical Stage Employees |  | 3 | 0 | 0 | 4 |  | 2026-02-11 | 2026-10-15 |
| Interparliamentary Taskforce on Human Trafficking |  | 3 | 0 | 0 | 4 |  | 2025-04-07 | 2026-04-28 |
| Jewish Federations of North America |  | 3 | 1 | 0 | 3 |  | 2025-12-18 | 2026-07-13 |
| Justice in Aging |  | 3 | 0 | 0 | 5 |  | 2025-04-30 | 2026-01-26 |
| Mental Health America |  | 3 | 0 | 0 | 3 |  | 2025-10-15 | 2026-12-23 |
| Meta |  | 3 | 0 | 0 | 4 |  | 2025-04-08 | 2026-03-11 |
| National Alliance to End Homelessness |  | 3 | 0 | 0 | 5 |  | 2025-07-10 | 2025-12-02 |
| National Alliance to End Sexual Violence |  | 3 | 0 | 0 | 5 |  | 2025-04-07 | 2026-06-16 |
| National Association of Broadcasters |  | 3 | 0 | 0 | 4 |  | 2025-04-09 | 2026-05-21 |
| National Association of Counties |  | 3 | 0 | 0 | 3 |  | 2025-04-07 | 2026-05-20 |
| National Decency Coalition |  | 3 | 0 | 0 | 5 |  | 2025-04-07 | 2026-07-21 |
| National Education Association |  | 3 | 0 | 0 | 5 |  | 2025-12-02 | 2026-12-23 |
| National Low Income Housing Coalition |  | 3 | 0 | 0 | 5 |  | 2025-04-30 | 2025-11-19 |
| National Partnership for Women & Families |  | 3 | 0 | 0 | 5 |  | 2025-07-24 | 2026-05-26 |
| Palo Alto Networks |  | 3 | 1 | 0 | 3 |  | 2025-08-01 | 2026-09-09 |
| Parents Television and Media Council |  | 3 | 0 | 0 | 4 |  | 2025-02-05 | 2025-10-15 |
| PauseAI US |  | 3 | 0 | 0 | 4 |  |  |  |
| Pearl at the Mailbox |  | 3 | 0 | 0 | 4 |  | 2025-04-07 | 2026-12-23 |
| Plan International USA |  | 3 | 0 | 0 | 4 |  | 2025-04-07 | 2025-11-19 |
| RAVEN |  | 3 | 0 | 0 | 5 |  | 2025-04-07 | 2025-10-15 |
| Sexual Violence Prevention Association |  | 3 | 0 | 0 | 6 |  | 2025-03-25 | 2026-06-04 |
| Talk More. Tech Less |  | 3 | 0 | 0 | 4 |  | 2025-04-07 | 2026-07-09 |
| Teamsters |  | 3 | 0 | 0 | 4 |  | 2025-12-02 | 2026-09-24 |
| Trevor Project |  | 3 | 0 | 0 | 5 |  | 2025-12-02 | 2026-09-30 |
| Center for Countering Digital Hate |  | 2 | 1 | 2 | 2 | KIDS Act; SANDBOX Act | 2025-10-15 | 2026-06-26 |
| National Action Network |  | 2 | 0 | 2 | 3 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-02 | 2026-10-09 |
| AFSCME |  | 2 | 0 | 1 | 2 | SANDBOX Act | 2025-12-09 | 2026-08-07 |
| American Association for Justice |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-09-29 | 2026-03-19 |
| American College of Physicians |  | 2 | 0 | 1 | 2 | Healthy Technology Act of 2025 | 2025-04-15 | 2026-09-30 |
| American Youth Association |  | 2 | 0 | 1 | 3 | KIDS Act | 2025-04-07 | 2026-06-26 |
| Anxious Generation Movement |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-10-15 | 2026-10-01 |
| Breaking Generational Cycles |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-10-15 | 2026-06-26 |
| Buckets Over Bullying |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-10-15 | 2026-07-09 |
| Center for AI and Digital Policy |  | 2 | 0 | 1 | 4 | KIDS Act | 2025-12-02 | 2026-06-09 |
| Chains Interrupted |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-04-07 | 2026-03-05 |
| Data & Society |  | 2 | 0 | 1 | 2 | Unleashing AI Innovation in Financial Services Act | 2025-07-24 | 2026-07-09 |
| Design It For Us |  | 2 | 0 | 1 | 3 | KIDS Act | 2025-06-10 | 2026-12-23 |
| Economic Policy Institute |  | 2 | 0 | 1 | 4 | SANDBOX Act | 2025-07-24 | 2025-12-09 |
| Erik’s Cause |  | 2 | 0 | 1 | 2 | KIDS Act | 2026-06-26 | 2026-12-23 |
| Food and Water Watch |  | 2 | 0 | 1 | 3 | SANDBOX Act | 2025-12-09 | 2026-07-23 |
| Future of Music Coalition |  | 1 | 0 | 1 | 1 | SANDBOX Act | 2025-12-09 | 2026-05-21 |
| Interfaith Center on Corporate Responsibility |  | 2 | 0 | 1 | 3 | SANDBOX Act | 2025-12-02 | 2025-12-09 |
| League of United Latin American Citizens |  | 2 | 0 | 1 | 3 | Unleashing AI Innovation in Financial Services Act | 2025-12-02 | 2026-01-26 |
| Marsh Law Firm |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-10-15 | 2026-03-05 |
| Mentari |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-04-07 | 2026-06-26 |
| National Children’s Alliance |  | 2 | 0 | 1 | 3 | KIDS Act | 2025-04-07 | 2026-06-26 |
| National Hispanic Media Coalition |  | 2 | 0 | 1 | 3 | Unleashing AI Innovation in Financial Services Act | 2025-12-02 | 2025-12-18 |
| National Women’s Law Center |  | 2 | 0 | 1 | 4 | SANDBOX Act | 2025-05-21 | 2025-12-09 |
| Natural Resources Defense Council |  | 2 | 0 | 1 | 3 | SANDBOX Act | 2025-12-09 | 2026-06-26 |
| Oxfam America |  | 2 | 0 | 1 | 3 | SANDBOX Act | 2025-12-02 | 2025-12-09 |
| Paradigm Shift Training and Consulting |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-04-09 | 2026-06-26 |
| Parents Who Fight |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-02-05 | 2026-12-23 |
| ParentsTogether Action |  | 2 | 0 | 1 | 2 | KIDS Act | 2026-03-05 | 2026-12-23 |
| Project STAND |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-04-09 | 2026-12-23 |
| Prostitution Research and Education |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-10-15 | 2026-03-05 |
| Protect All Children from Trafficking (PACT) |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-04-09 | 2026-12-23 |
| Resiliency Foundation |  | 2 | 0 | 1 | 3 | KIDS Act | 2025-04-07 | 2026-03-05 |
| Safe Exit Initiative |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-04-09 | 2026-06-26 |
| SC Legislative Roundtable |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-11-19 | 2026-12-23 |
| Shared Hope International |  | 2 | 0 | 1 | 3 | KIDS Act | 2025-04-07 | 2026-06-26 |
| Shield North Carolina |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-10-15 | 2026-07-09 |
| Southwest Florida Coalition Against Human Trafficking |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-04-09 | 2026-12-23 |
| Survivor Led Solutions |  | 2 | 0 | 1 | 3 | KIDS Act | 2025-04-07 | 2026-12-23 |
| TJP Advocacy |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-04-09 | 2026-06-26 |
| United Steelworkers |  | 2 | 0 | 1 | 3 | SANDBOX Act | 2025-12-02 | 2026-12-09 |
| Walk Her Home |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-04-09 | 2026-03-05 |
| Wired Human |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-05-14 | 2026-06-26 |
| Women Graduates USA |  | 2 | 0 | 1 | 2 | KIDS Act | 2025-04-09 | 2026-03-05 |
| NetChoice |  | 1 | 0 | 2 | 1 | KIDS Act; NO FAKES Act of 2026 | 2025-09-10 | 2026-06-30 |
| Coalition on Human Needs |  | 1 | 0 | 2 | 1 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-08 | 2025-12-10 |
| Economic Security Project Action |  | 1 | 0 | 2 | 2 | KIDS Act; Unleashing AI Innovation in Financial Services Act | 2025-05-15 | 2026-03-05 |
| Equal Rights Advocates |  | 1 | 0 | 2 | 1 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-08 | 2025-12-10 |
| Investor Alliance for Human Rights |  | 1 | 0 | 2 | 2 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-02 | 2025-12-10 |
| Oregon Consumer Justice |  | 1 | 0 | 2 | 1 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-09 | 2026-07-09 |
| Oregon Consumer League |  | 1 | 0 | 2 | 1 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-09 | 2026-07-09 |
| P Street Project |  | 1 | 0 | 2 | 1 | FRONTIER Act; Full AI Stack Export Promotion Act | 2025-07-23 | 2026-07-17 |
| Accountable.US |  | 1 | 0 | 1 | 1 | SANDBOX Act | 2025-02-06 | 2025-12-09 |
| Alexander Neville Foundation |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-12-23 |
| American Association of People with Disabilities |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-12-08 | 2026-03-05 |
| Arizona Anti-Trafficking Network |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-06-26 |
| Beauty from Ashes Ministry |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-06-26 |
| Campaign Against Human Trafficking |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-04-07 | 2026-03-05 |
| Center for Progressive Reform |  | 1 | 0 | 1 | 1 | SANDBOX Act | 2025-12-09 | 2026-04-24 |
| Consumer Reports |  | 1 | 0 | 1 | 1 | Unleashing AI Innovation in Financial Services Act | 2025-02-06 | 2025-12-10 |
| Devin J Norring Foundation |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-12-23 |
| Disability Rights Education and Defense Fund |  | 1 | 0 | 1 | 2 | KIDS Act | 2025-12-02 | 2026-03-05 |
| Emmy’s Champions |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-03-05 |
| Fight for the Future |  | 1 | 0 | 2 | 2 | NO FAKES Act of 2025; NO FAKES Act of 2026 | 2025-07-08 | 2026-06-16 |
| Foundation for Individual Rights and Expression |  | 1 | 0 | 1 | 1 | NO FAKES Act of 2026 | 2026-06-11 | 2026-06-16 |
| Guided Purposes |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-03-05 |
| Hickey Family Foundation |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-06-26 |
| Human Trafficking Prevention Alliance |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-06-26 |
| JUST LOVE Worldwide |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-06-26 |
| Kapor Center Advocacy |  | 1 | 0 | 1 | 2 | SANDBOX Act | 2025-12-02 | 2025-12-09 |
| League of Conservation Voters |  | 1 | 0 | 1 | 1 | SANDBOX Act | 2025-10-20 | 2026-04-24 |
| Less Than 3 |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-06-26 |
| LiveMore ScreenLess |  | 1 | 0 | 1 | 1 | KIDS Act | 2026-03-05 | 2026-12-23 |
| Love Never Fails |  | 1 | 0 | 1 | 2 | KIDS Act | 2025-04-07 | 2026-03-05 |
| National CAPACD- National Coalition for Asian Pacific American Community Development |  | 1 | 0 | 1 | 1 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2026-01-26 |
| National Criminal Justice Training Center of Fox Valley Technical College |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-11-19 | 2026-06-26 |
| National Fair Housing Alliance |  | 1 | 0 | 1 | 2 | Unleashing AI Innovation in Financial Services Act | 2025-04-30 | 2025-12-10 |
| National Parents Union |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-11-19 | 2026-06-26 |
| New Jersey Coalition Against Human Trafficking |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-03-05 |
| Phoenix Rising |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-11-19 | 2026-03-05 |
| Realized Potential |  | 1 | 0 | 1 | 1 | KIDS Act | 2026-03-05 | 2026-12-23 |
| Rescuing Hope |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-06-26 |
| Restore NYC |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-04-09 | 2026-03-05 |
| Safe House Project |  | 1 | 0 | 1 | 1 | KIDS Act | 2026-06-26 | 2026-12-23 |
| Seventh Generation Interfaith Coalition for Responsible Investment |  | 1 | 0 | 1 | 2 | Unleashing AI Innovation in Financial Services Act | 2025-12-02 | 2025-12-10 |
| Sierra Cares Foundation |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-04-09 | 2026-06-26 |
| Social Media Victims Law Center |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-09-29 | 2026-03-05 |
| TechTonic Justice |  | 1 | 0 | 1 | 1 | Unleashing AI Innovation in Financial Services Act | 2025-12-08 | 2025-12-10 |
| The Carson J. Bride Effect |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-11-19 | 2026-06-26 |
| The Value Alliance |  | 1 | 0 | 1 | 2 | SANDBOX Act | 2025-12-02 | 2025-12-09 |
| Union of Concerned Scientists |  | 1 | 0 | 1 | 2 | SANDBOX Act | 2025-12-09 | 2026-06-09 |
| United Abolitionists |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-03-05 |
| Victims2Survivors - US |  | 1 | 0 | 1 | 1 | KIDS Act | 2025-10-15 | 2026-03-05 |
| WE ACT for Environmental Justice |  | 1 | 0 | 1 | 1 | SANDBOX Act | 2025-12-09 | 2026-04-24 |
| Center for Justice & Democracy |  | 0 | 0 | 2 | 0 | KIDS Act; SANDBOX Act | 2025-12-09 | 2026-03-05 |
| Consumers for Auto Reliability and Safety |  | 0 | 0 | 2 | 0 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-09 | 2025-12-10 |
| Electronic Frontier Foundation |  | 0 | 0 | 3 | 0 | NO FAKES Act of 2025; NO FAKES Act of 2026; TAKE IT DOWN Act | 2025-02-25 | 2026-06-17 |
| HEAL (Health, Environment, Agriculture, Labor) Food Alliance |  | 0 | 0 | 2 | 0 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-09 | 2025-12-10 |
| Housing and Economic Rights Advocates |  | 0 | 0 | 2 | 0 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-09 | 2025-12-10 |
| Public Good Law Center |  | 0 | 0 | 2 | 0 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-09 | 2025-12-10 |
| R Street Institute |  | 0 | 0 | 1 | 0 | NO FAKES Act of 2026 | 2026-06-16 | 2026-06-16 |
| Tzedek DC |  | 0 | 0 | 2 | 0 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-09 | 2025-12-10 |
| Virginia Citizens Consumer Council |  | 0 | 0 | 2 | 0 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-09 | 2025-12-10 |
| Woodhull Freedom Foundation |  | 0 | 0 | 3 | 0 | KIDS Act; NO FAKES Act of 2025; NO FAKES Act of 2026 | 2025-07-08 | 2026-06-16 |
| Woodstock Institute |  | 0 | 0 | 2 | 0 | SANDBOX Act; Unleashing AI Innovation in Financial Services Act | 2025-12-09 | 2025-12-10 |
| 20/20 Vision |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| 24th Century Education |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| 350 Triangle |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| AI Now Institute |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| All4Ed |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Alliance to Counter Crime Online |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| American Association of Family and Consumer Science |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| American Bird Conservancy |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| American College of Physician Services |  | 0 | 0 | 1 | 0 | Healthy Technology Act of 2025 | 2025-10-20 | 2025-10-20 |
| Appalachian Voices |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2026-01-15 | 2026-01-15 |
| AWK Survivor Advocate Attorneys |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Azul Esperanza |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Blue Rising |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Bodhi’s Moon |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Bondage2Freedom |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Brooklyn Cooperative Federal Credit Union |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| CA Alliance for Consumer Education |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| CA Survivor Coalition |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| California Advocates for Nursing Home Reform |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| California Initiative for Technology and Democracy |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| California Survivor Coalition |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| CAMEO Network |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Center for Economic Integrity |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Center for Independence of the Disabled, New York |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Child First Policy Center |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| CHILD USA |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Children’s Advocacy Institute |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Children’s Justice International |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Citizen Action of New York |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Clean Elections Texas |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Climate Hawks Vote |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Coalition Against Racism |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Coalition for Sensible Safeguards |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Computer & Communications Industry Association |  | 0 | 2 | 1 | 0 | NO FAKES Act of 2026 | 2025-08-01 | 2026-06-16 |
| Consumer Watchdog |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| DC Consumer Rights Coalition |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Delaware Community Reinvestment Action Council |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Dominion Ridge Group |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Earthjustice |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Economic Action Maryland Fund |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Edith’s House |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| EdTech Law Center |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Endangered Species Coalition |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| EQuip Our Kids! |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Fly With Both Wings |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Friends of the Earth US |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Georgia Watch |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Giskan Solotaroff & Anderson |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Global Emancipation Network |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Got4titude |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Government Information Watch |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Great Lakes Wildlife Alliance |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Guardian Tech Alliance |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Guardrails Action |  | 0 | 0 | 1 | 0 | FRONTIER Act |  |  |
| Heat Initiative |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-06-26 |
| Hip Hop Caucus |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| HMS: Have More Safety |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Honey Brown Hope Foundation |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-06-26 |
| Housing Action Illinois |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Impact Fund |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| In Our Backyard |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| International Protection Alliance |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Janet, Janet & Suggs |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Justice Restoration Center |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Law Office of Patricia M. Pastor |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Law Office of Tamara Farrar |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Legal Action Chicago |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Legal Aid Center of Southern Nevada |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Less Than 3 Foundation |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Levy Konigsberg |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| MAP Ann Arbor |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Metropolitan Interfaith Council on Affordable Housing |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Michigan Parent Alliance for Safe Schools |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| MindShiftED Parent Institute |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Minnesota Family Council |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| NAACP Legal Defense and Educational Fund |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| National Association of Consumer Advocates, Ohio State Chapter |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| National Community Reinvestment Coalition |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| National Parents Union Action Fund |  | 0 | 0 | 1 | 0 | KIDS Act |  |  |
| NC Environmental Justice Network |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| New Economy Project |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| New York Legal Assistance Group |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| New Yorkers for Responsible Lending |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| NH Traffick Free Coalition |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-06-26 |
| NJ Appleseed Public Interest Law Center |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| No More Johns |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Not Just Us |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Ocean Conservation Research |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Ok to Delay Hoboken |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| On Our On 2 Feet |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Open Intelligence Foundation |  | 0 | 0 | 1 | 0 | TRACE Act | 2026-12-12 | 2026-12-12 |
| Organization for Transformative Works |  | 0 | 0 | 2 | 0 | NO FAKES Act of 2025; NO FAKES Act of 2026 | 2025-07-08 | 2026-06-16 |
| OSAI Defense |  | 0 | 0 | 1 | 0 | TRACE Act |  |  |
| Outdoor Alliance |  | 0 | 0 | 1 | 0 | American Voices in Federal Lands Act | 2025-12-16 | 2025-12-16 |
| Parent Coalition for Student Privacy |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Parent Impact |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-06-26 |
| People Power United |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Piedmont Environmental Alliance |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Progressive Leadership Alliance of Nevada |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| ProofGen |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Protect Democracy United |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Protect Us Kids Foundation |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Proxyware |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Pulse Arts |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Racial Justice Investing Coalition |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Sacred Stewardship |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| SafeWork Washington |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Saniah’s Story |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| SC Appleseed Legal Justice Center |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| ScreenStrong |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Sentry Insurance Company |  | 0 | 0 | 1 | 0 | PAID Act |  |  |
| Society of Native Nations |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| South Carolina Appleseed Legal Justice Center |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| South Carolina Family First |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| South Carolina Federation of Republican Women |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Speaking of Social |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Stand.earth |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Stop The Wait RI |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Strong Economy For All Coalition |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Texas Appleseed |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Texas Watch |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| The Future of Free Speech |  | 0 | 0 | 1 | 0 | NO FAKES Act of 2026 | 2026-06-16 | 2026-06-16 |
| The Set Free Movement |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Third Act NJ |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| UltraViolet Action |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Unite for Safe Social Media |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Untrafficked |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Utah Parents United |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| Virginia Poverty Law Center |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| Wake Equity & Justice Coalition |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-06-26 | 2026-06-26 |
| We Rise, USA |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| West Pinellas NOW |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Western Center on Law and Poverty |  | 0 | 0 | 1 | 0 | Unleashing AI Innovation in Financial Services Act | 2025-12-10 | 2025-12-10 |
| William E. Morris Institute for Justice |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| WithYou Foundation |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| World Freedom Network |  | 0 | 0 | 1 | 0 | KIDS Act | 2026-03-05 | 2026-03-05 |
| Wyoming Wildlife Advocates |  | 0 | 0 | 1 | 0 | SANDBOX Act | 2025-12-09 | 2025-12-09 |
| Consumer Bankers Association |  | 3 | 0 | 0 | 3 |  | 2026-05-13 | 2026-05-13 |
| America’s Credit Unions |  | 3 | 0 | 0 | 3 |  | 2026-05-13 | 2026-05-13 |
| Independent Community Bankers of America |  | 3 | 0 | 0 | 3 |  | 2025-09-03 | 2026-05-11 |
| U.S. Conference of Catholic Bishops |  | 0 | 0 | 1 | 0 | KIDS Act |  |  |
| Copia Institute |  | 0 | 0 | 1 | 0 | NO FAKES Act of 2025 | 2025-07-08 | 2025-07-08 |
| Defending Rights & Dissent |  | 0 | 0 | 1 | 0 | NO FAKES Act of 2025 | 2025-07-08 | 2025-07-08 |
