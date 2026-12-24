# What no document shows about METR’s money

Table `metr-unknown` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One open question about METR's money, with what was searched and who could answer.

- Rows: 22
- CSV: [metr-unknown.csv](metr-unknown.csv)
- Key: `question`
- Shown on the site at: `#/safety/metr`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| question | string | The open question about METR's money. |
| what_was_searched | string | What was searched. |
| answer_found | string | What answer, if any, was found, with its limits. |
| who_could_answer | string | Who could answer. |
| research_wording | string | The question in the research's own wording, where it differs. |
| research_searched | string | What was searched in the research's own wording, where it differs. |

## Rows

All 22 rows.

| question | what_was_searched | answer_found | who_could_answer | research_wording | research_searched |
| --- | --- | --- | --- | --- | --- |
| Have Good Ventures or Coefficient Giving paid METR, directly or through another charity? | The saved tax returns that name METR or its tax number, the funder’s own grant list and earlier name searches of the IRS bulk files. Good Ventures’ return for the year to June 2025 was searched by name only, not opened. | None found. Limits: payments through a donor-advised fund or another charity would not show the payer; Good Ventures returns after June 2025 and Coefficient awards after Nov 25 2026 are not read. Open Philanthropy gave $10,000,000 to RAND for Canary (P21), which is paid to RAND. | Good Ventures Foundation; Coefficient Giving; METR (Schedule B is not public) | Has Good Ventures Foundation or Coefficient Giving (Open Philanthropy) paid METR? | 2026-12-17: the saved IRS e-file returns in metr_pull/irs/xml (102 files) for METR's name and EIN 99-1219864; only six returns name METR (ARC, Founders Pledge, SVCF, Vanguard Charitable, Longview USA, METR itself). Notes (leads, not re-run) report a scan of 3,132,327 returns 2022-2026 and Coefficient's grants index (Nov 25 2026, 3,067 records) with no METR award. The Good Ventures return for the year to June 2025 (object 202641359349102829) was scanned by name in the IRS bulk file (batch 2026_TEOS_XML_05A, no METR hit; the same scan found METRO names), not opened: it is not in the saved folder and returned 404 on 2026-12-17. |
| Whose money is behind the $4,000,000 from Vanguard Charitable and the smaller lines from donor funds? | The returns of Vanguard Charitable, Silicon Valley Community Foundation and Founders Pledge. They name no donor. | None: the return names no donor or account. | Vanguard Charitable; METR | Who stands behind Vanguard Charitable's $4,000,000 to METR (year to June 2025)? | 2026-12-17: Vanguard Charitable return 202621329349306657 (Schedule I line). |
| Who stands behind Silicon Valley Community Foundation's $20,000 (2024)? | 2026-12-17: SVCF 2024 return; SFF 2024 page; Tallinn's list. | The return names no donor. Tallinn's list has two $10,000 SFF-spec lines to METR in July 2024; the match is by amount and year only. SFF says it keeps a donor-advised fund at SVCF (lead, page not re-read). | SVCF; Survival and Flourishing Fund |  |  |
| Who stands behind Founders Pledge's $184,000 (2024)? | 2026-12-17: Founders Pledge 2024 return; Tallinn's list. | The return names no donor; Tallinn's own list has $184,000 to METR via FP-US on 2024-12-06 (amount, payee and year match). | Founders Pledge |  |  |
| Who gave most of the money METR reports? | METR’s return for 2024, its Washington filing for 2025, and the tax returns of every payer found that names METR. | METR reports $13,603,035 (2024 part-year) and $28,639,773 (2025, gross contributions from solicitations). Returns read show a cash transfer from ARC of $4,477,169 (P01; METR's own return gives $4,501,424, P04) and payments by other charities of $4,497,000 (P05 184,000; P06 20,000; P07 4,000,000; P08 173,000; P49 120,000). Vanguard Charitable's line falls in a year to June 2025. For the rest no public document names a payer. | METR (Schedule B, audited statements); IRS release of 2025 returns | Who paid the rest of METR's contributions (May 2024 to Dec 2025)? | 2026-12-17: METR 2024 return; Washington renewal for 2025; payers' returns above. |
| Who made the “around $71 million” in commitments of August 2026, and how much each? | METR’s funding update and its About page. Neither names a payer with an amount. | None: METR names supporters "over the years" without amounts or dates. | METR | Who made the "around $71 million" of commitments METR announced on Aug 14 2026, and in what amounts? | 2026-12-17: METR funding update; About page. |
| Where are the Anthropic shares Dustin Moskovitz gave away held? | Not re-searched this session (2026-12-17); notes (leads): Good Ventures Foundation 990-PF to June 2025 lists no Anthropic holding by name; a spokesperson said the stake went into an unnamed nonprofit in early 2025. | No document read this session names the holder. | Dustin Moskovitz and Cari Tuna; Good Ventures Foundation; Anthropic (its bylaws require board approval of transfers, per notes) |  |  |
| What is METR's share of EU contract 4500137790 (EUR 1,167,484)? | 2026-12-17: TED notice (ojeu copy) and EU Financial Transparency System 2025 file. | Not stated; FTS books the whole amount to EquiStamp Inc. | European Commission (DG CNECT); EquiStamp; METR |  |  |
| How much of the Project Canary money reached METR, and from whom? | METR’s post of October 2024, RAND’s Canary page, the funder’s page on its grant to RAND, and the IRS’s published files of tax returns, searched for Canary. Two returns for 2024 show money paid to RAND for Project Canary: $10,000,000 from Valhalla Foundation and $333,334 from High Tide Foundation. No document shows how much of it reached METR, or RAND paying METR. | METR said about $17 million of about $38 million would support its work. No return read shows a Canary donor paying METR, or RAND paying METR. Notes cite a later "a bit under $16m" (not opened). | METR; RAND; The Audacious Project | How much of the Audacious Project / Project Canary money reached METR, from whom and when? | 2026-12-17: METR post of Oct 9 2024; RAND Canary page; Open Philanthropy RAND page (archive copy); returns in irs/xml. |
| Were the SFF matching pledges ($428,000 to Sept 30 2026; $1,426,000 to Sept 30 2027) paid? | 2026-12-17: SFF 2025 and 2026 pages. | Not shown. | Survival and Flourishing Fund; METR |  |  |
| What did each supporter METR names (Jane Street individuals, Sijbrandij, Pew, Schmidt Sciences, LaCentra-Sumerlin, Astralis, Expa.org, AI Security Institute, Effektiv Spenden, four individuals) give, and when? | 2026-12-17: About page (2026-11-24 and 2026-12-10 copies); funding update. | No amounts. Packard's own page gives $350,000 (2026). Notes say LaCentra-Sumerlin's and Expa's returns read show no METR grant (leads). | METR; each supporter |  |  |
| What are the free model access and credits from each AI company worth? | METR’s posts on its security breach and on its OpenAI investigation. They give two estimates and no total by company. | Two estimates only; no company-by-company total. | METR; the companies | What is the value of free credits and model access from each AI company? | 2026-12-17: METR pages on security (unnamed developer, about $600,000) and the OpenAI investigation (about $400,000). |
| METR's Form 990 for 2025 and payers' returns for 2025 / fiscal 2026 | 2026-12-17: irs/xml folder holds none for METR for 2025. | Not yet public in the files read (notes: IRS released no batch after 2026 10A as of Dec 9 2026). | IRS; METR (6104(d) request) |  |  |
| How much of what Founders Pledge, SVCF, Vanguard Charitable, Fidelity, American Endowment Foundation and Effective Ventures paid ARC in 2022-2025 went to its evaluations team? | 2026-12-17: returns in irs/xml naming ARC (EIN 86-3605182). | Only SVCF 2023 ($1,401,000, matched to FLI's ARC Evals recommendation by amount) and Tallinn's $1,846,000 line ("ARC Evals Team") tie a payment to evaluations; other ARC lines state general purposes. | Alignment Research Center |  |  |
| Founders Pledge Patient Philanthropy Fund: amount to METR (notes: $5,393, Sept 2025) | 2026-12-17: saved PPF impact report 2025 (mp-c-5639a30d5d) has no text layer; no OCR used. | Not checked; left out of payments.csv. | Founders Pledge |  |  |
| Longview Emerging Challenges Fund 2025 report (notes: METR $450,000) | 2026-12-17: saved Longview fund pages (2026-11-24, 2026-12-11) do not name METR; the annual report itself was not found among saved pages. | Not checked; Longview USA's 2025 return shows $173,000 (P08). Whether the 450,000 includes it is not shown. | Longview Philanthropy |  |  |
| METR chief executive's comment that Audacious funding "ended up being a bit under $16m" (notes, LessWrong, Sept 2025) | 2026-12-17: saved LessWrong pages searched by address; no saved copy holding the comment text found. | Checked on 2026-12-17 by the site builder: Founders Pledge's 2023 return (202402359349100515) shows 1,846,000 to the Alignment Research Center, "GENERAL SUPPORT OF ARC EVALS TEAM" (P54). | METR |  |  |
| Founders Pledge return for 2023 (the year of Tallinn's $1,846,000 line for the ARC Evals Team) | 2026-12-17: returns in irs/xml naming ARC; none from Founders Pledge for 2023. | Not checked against a return. | Founders Pledge; IRS |  |  |
| Did Canary donors other than Open Philanthropy (Valhalla Foundation, High Tide Foundation and others named by RAND, per notes) pay RAND or METR? | 2026-12-17: not re-read this session. | Leads only (notes: Valhalla $10,000,000 and High Tide $333,334 to RAND in 2024). | RAND; the foundations |  |  |
| Were the Survival and Flourishing Fund recommendations of 2025 ($548,000) and 2026 ($2,201,000) paid? | 2026-12-17: the donor's live list (jaan.info), which ends at 2025-03-31; SVCF's 2025 return. | Not shown. SVCF's 2025 return has 120,000 to METR (P49), the amount of the 2025 speculation grant. | Survival and Flourishing Fund; Jaan Tallinn; METR |  |  |
| Do US federal awards or UK government contracts name METR? | 2026-12-17: USAspending (awards) and UK Contracts Finder, by name; a control name was found in each. | No hits for METR. | METR; the AI Security Institute |  |  |
| What does METR file with the California charity register? | Not searched. | Not known. | California Attorney General's registry |  |  |
