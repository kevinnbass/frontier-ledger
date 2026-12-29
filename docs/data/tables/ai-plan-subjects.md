# Subjects of the asks

Table `ai-plan-subjects` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of seven subjects, with the companies and groups that ask for something on it.

Note: Counted from ai-plan-letter-subjects. The words on where the letters stand are this site’s.

- Rows: 7
- CSV: [ai-plan-subjects.csv](ai-plan-subjects.csv)
- Key: `subject`
- Shown on the site at: `#/analysis/what-ai-companies-asked-the-white-house`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| subject | string | One of seven subjects. |
| companies_asking | integer | Companies that ask for something on it. |
| company_names | string | Names of those companies. |
| companies_not_asking | string | Companies in whose letters no ask on it was found. |
| groups_asking | integer | Groups that ask for something on it. |
| group_names | string | Names of those groups. |
| where_they_stand | string | What they want, in this site’s words. |

## Rows

All 7 rows.

| subject | companies_asking | company_names | companies_not_asking | groups_asking | group_names | where_they_stand |
| --- | --- | --- | --- | --- | --- | --- |
| One federal rule | 5 | OpenAI, Google, Meta, IBM, Andreessen Horowitz | Anthropic, Microsoft, Amazon | 0 |  | The five want state laws on AI kept in check or set aside. Amazon calls the differing state laws a difficulty and asks for nothing on them. |
| Export controls | 4 | OpenAI, Anthropic, Google, IBM | Meta, Microsoft, Amazon, Andreessen Horowitz | 1 | Future of Life Institute | They pull apart. Anthropic wants stronger controls on chips, and limits on certain model weights. IBM wants controls to cover hardware, not model weights. OpenAI wants caps by country dropped so that more can be sold to trusted countries, and strict controls kept on China. Google wants controls that do not put U.S. companies at a disadvantage. Meta warns against controls on open source models. |
| Copyright and training | 6 | OpenAI, Google, Meta, Microsoft, IBM, Andreessen Horowitz | Anthropic, Amazon | 1 | News/Media Alliance | The six want the law kept, or made clear, on the side of training on others’ works. The news publishers want licenses for them. |
| Energy and permits | 7 | OpenAI, Anthropic, Google, Meta, Microsoft, Amazon, Andreessen Horowitz | IBM | 2 | National Education Association, Future of Life Institute | The seven want more power or faster permits. The Future of Life Institute would tie privileged grid access to verifiable safeguards against foreign theft. |
| Government use | 7 | OpenAI, Anthropic, Google, Meta, Microsoft, Amazon, IBM | Andreessen Horowitz | 0 |  | The seven want AI used more in government. Meta wants open source AI preferred, Amazon wants commercial clouds first, IBM shared platforms. |
| Tests of models | 7 | OpenAI, Anthropic, Google, Meta, Amazon, IBM, Andreessen Horowitz | Microsoft | 3 | National Education Association, Leadership Conference on Civil and Human Rights, Future of Life Institute | Six want the government to help test models or set standards for tests. OpenAI, Google and Amazon want this voluntary. Anthropic says tests should be required if there is evidence of critical risks to national security. IBM asks that no audits by outsiders be required. The Leadership Conference asks that audits for bias be required. |
| Work and jobs | 8 | OpenAI, Anthropic, Google, Meta, Microsoft, Amazon, IBM, Andreessen Horowitz | None | 3 | National Education Association, Leadership Conference on Civil and Human Rights, Future of Life Institute | Seven want training in AI skills. Anthropic wants the effects on the economy tracked. |
