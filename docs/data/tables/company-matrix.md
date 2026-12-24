# The six signatories

Table `company-matrix` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One organization and one of the six signatory companies, with the study's result.

Note: The six-company study tests direct links. It cannot establish the independence of an evaluation.

- Rows: 258
- CSV: [company-matrix.csv](company-matrix.csv)
- Key: `organization_id`, `signatory`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 258 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| organization_id | id | Organization key. |
| organization | string | Name of the organization. |
| group | string | The study's class for the organization: evaluator, adjacent, government and similar. |
| signatory | string | The signatory company tested for a direct link. |
| as_of | date | Date the result is as of (2026-10-09). |
| result | string | The study's result: documented, no match, or a word such as not public or not reached. |
| rows | integer | Number of supporting rows the study found for the link; 0 where the result is no match; blank where records are not public or the source was not reached. |

## Rows

All 258 rows.

| organization_id | organization | group | signatory | as_of | result | rows |
| --- | --- | --- | --- | --- | --- | --- |
| epoch | Epoch AI | evaluator | Anthropic | 2026-10-09 | documented | 3 |
| epoch | Epoch AI | evaluator | Google | 2026-10-09 | documented | 4 |
| epoch | Epoch AI | evaluator | OpenAI | 2026-10-09 | documented | 10 |
| epoch | Epoch AI | evaluator | Meta | 2026-10-09 | documented | 1 |
| epoch | Epoch AI | evaluator | Nvidia | 2026-10-09 | documented | 1 |
| epoch | Epoch AI | evaluator | xAI | 2026-10-09 | documented | 2 |
| lmarena | LMArena | adjacent | Anthropic | 2026-10-09 | documented | 2 |
| lmarena | LMArena | adjacent | Google | 2026-10-09 | documented | 13 |
| lmarena | LMArena | adjacent | OpenAI | 2026-10-09 | documented | 4 |
| lmarena | LMArena | adjacent | Meta | 2026-10-09 | documented | 3 |
| lmarena | LMArena | adjacent | Nvidia | 2026-10-09 | documented | 3 |
| lmarena | LMArena | adjacent | xAI | 2026-10-09 | documented | 4 |
| mlcommons | MLCommons | evaluator | Anthropic | 2026-10-09 | documented | 5 |
| mlcommons | MLCommons | evaluator | Google | 2026-10-09 | documented | 139 |
| mlcommons | MLCommons | evaluator | OpenAI | 2026-10-09 | documented | 10 |
| mlcommons | MLCommons | evaluator | Meta | 2026-10-09 | documented | 109 |
| mlcommons | MLCommons | evaluator | Nvidia | 2026-10-09 | documented | 118 |
| mlcommons | MLCommons | evaluator | xAI | 2026-10-09 | documented | 1 |
| princetonhal | Princeton Holistic Agent Leaderboard | evaluator | Anthropic | 2026-10-09 | documented | 2 |
| princetonhal | Princeton Holistic Agent Leaderboard | evaluator | Google | 2026-10-09 | documented | 22 |
| princetonhal | Princeton Holistic Agent Leaderboard | evaluator | OpenAI | 2026-10-09 | documented | 7 |
| princetonhal | Princeton Holistic Agent Leaderboard | evaluator | Meta | 2026-10-09 | documented | 4 |
| princetonhal | Princeton Holistic Agent Leaderboard | evaluator | Nvidia | 2026-10-09 | documented | 2 |
| princetonhal | Princeton Holistic Agent Leaderboard | evaluator | xAI | 2026-10-09 | documented | 2 |
| rand | RAND Corporation | evaluator | Anthropic | 2026-10-09 | documented | 13 |
| rand | RAND Corporation | evaluator | Google | 2026-10-09 | documented | 8 |
| rand | RAND Corporation | evaluator | OpenAI | 2026-10-09 | documented | 4 |
| rand | RAND Corporation | evaluator | Meta | 2026-10-09 | documented | 1 |
| rand | RAND Corporation | evaluator | Nvidia | 2026-10-09 | documented | 3 |
| rand | RAND Corporation | evaluator | xAI | 2026-10-09 | documented | 1 |
| scale | Scale AI / SEAL | evaluator | Anthropic | 2026-10-09 | documented | 2 |
| scale | Scale AI / SEAL | evaluator | Google | 2026-10-09 | documented | 22 |
| scale | Scale AI / SEAL | evaluator | OpenAI | 2026-10-09 | documented | 10 |
| scale | Scale AI / SEAL | evaluator | Meta | 2026-10-09 | documented | 39 |
| scale | Scale AI / SEAL | evaluator | Nvidia | 2026-10-09 | documented | 4 |
| scale | Scale AI / SEAL | evaluator | xAI | 2026-10-09 | documented | 5 |
| stanfordnlp | Stanford NLP | evaluator | Anthropic | 2026-10-09 | documented | 10 |
| stanfordnlp | Stanford NLP | evaluator | Google | 2026-10-09 | documented | 33 |
| stanfordnlp | Stanford NLP | evaluator | OpenAI | 2026-10-09 | documented | 15 |
| stanfordnlp | Stanford NLP | evaluator | Meta | 2026-10-09 | documented | 29 |
| stanfordnlp | Stanford NLP | evaluator | Nvidia | 2026-10-09 | documented | 11 |
| stanfordnlp | Stanford NLP | evaluator | xAI | 2026-10-09 | documented | 2 |
| caisi | US CAISI | government | Anthropic | 2026-10-09 | documented | 18 |
| caisi | US CAISI | government | Google | 2026-10-09 | documented | 4 |
| caisi | US CAISI | government | OpenAI | 2026-10-09 | documented | 11 |
| caisi | US CAISI | government | Meta | 2026-10-09 | documented | 1 |
| caisi | US CAISI | government | Nvidia | 2026-10-09 | documented | 2 |
| caisi | US CAISI | government | xAI | 2026-10-09 | documented | 1 |
| accenture | Accenture | evaluator | Anthropic | 2026-10-09 | documented | 18 |
| accenture | Accenture | evaluator | Google | 2026-10-09 | documented | 6 |
| accenture | Accenture | evaluator | OpenAI | 2026-10-09 | documented | 2 |
| accenture | Accenture | evaluator | Meta | 2026-10-09 | documented | 9 |
| accenture | Accenture | evaluator | Nvidia | 2026-10-09 | documented | 2 |
| accenture | Accenture | evaluator | xAI | 2026-10-09 | not public |  |
| cais | Center for AI Safety | evaluator | Anthropic | 2026-10-09 | documented | 3 |
| cais | Center for AI Safety | evaluator | Google | 2026-10-09 | documented | 5 |
| cais | Center for AI Safety | evaluator | OpenAI | 2026-10-09 | documented | 6 |
| cais | Center for AI Safety | evaluator | Meta | 2026-10-09 | documented | 3 |
| cais | Center for AI Safety | evaluator | Nvidia | 2026-10-09 | not reached |  |
| cais | Center for AI Safety | evaluator | xAI | 2026-10-09 | documented | 5 |
| cip | Collective Intelligence Project | evaluator | Anthropic | 2026-10-09 | documented | 12 |
| cip | Collective Intelligence Project | evaluator | Google | 2026-10-09 | documented | 10 |
| cip | Collective Intelligence Project | evaluator | OpenAI | 2026-10-09 | documented | 7 |
| cip | Collective Intelligence Project | evaluator | Meta | 2026-10-09 | documented | 5 |
| cip | Collective Intelligence Project | evaluator | Nvidia | 2026-10-09 | documented | 1 |
| cip | Collective Intelligence Project | evaluator | xAI | 2026-10-09 | no match | 0 |
| deloitte | Deloitte | evaluator | Anthropic | 2026-10-09 | documented | 1 |
| deloitte | Deloitte | evaluator | Google | 2026-10-09 | documented | 4 |
| deloitte | Deloitte | evaluator | OpenAI | 2026-10-09 | documented | 1 |
| deloitte | Deloitte | evaluator | Meta | 2026-10-09 | documented | 4 |
| deloitte | Deloitte | evaluator | Nvidia | 2026-10-09 | documented | 5 |
| deloitte | Deloitte | evaluator | xAI | 2026-10-09 | no match | 0 |
| farai | FAR.AI | evaluator | Anthropic | 2026-10-09 | documented | 13 |
| farai | FAR.AI | evaluator | Google | 2026-10-09 | documented | 23 |
| farai | FAR.AI | evaluator | OpenAI | 2026-10-09 | documented | 13 |
| farai | FAR.AI | evaluator | Meta | 2026-10-09 | documented | 9 |
| farai | FAR.AI | evaluator | Nvidia | 2026-10-09 | documented | 1 |
| farai | FAR.AI | evaluator | xAI | 2026-10-09 | no match | 0 |
| grayswan | Gray Swan AI | evaluator | Anthropic | 2026-10-09 | documented | 3 |
| grayswan | Gray Swan AI | evaluator | Google | 2026-10-09 | documented | 3 |
| grayswan | Gray Swan AI | evaluator | OpenAI | 2026-10-09 | documented | 11 |
| grayswan | Gray Swan AI | evaluator | Meta | 2026-10-09 | documented | 5 |
| grayswan | Gray Swan AI | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| grayswan | Gray Swan AI | evaluator | xAI | 2026-10-09 | documented | 2 |
| haizelabs | Haize Labs | evaluator | Anthropic | 2026-10-09 | documented | 4 |
| haizelabs | Haize Labs | evaluator | Google | 2026-10-09 | documented | 1 |
| haizelabs | Haize Labs | evaluator | OpenAI | 2026-10-09 | documented | 2 |
| haizelabs | Haize Labs | evaluator | Meta | 2026-10-09 | documented | 2 |
| haizelabs | Haize Labs | evaluator | Nvidia | 2026-10-09 | documented | 1 |
| haizelabs | Haize Labs | evaluator | xAI | 2026-10-09 | not public |  |
| huggingface | Hugging Face Open Alignment | evaluator | Anthropic | 2026-10-09 | documented | 5 |
| huggingface | Hugging Face Open Alignment | evaluator | Google | 2026-10-09 | documented | 15 |
| huggingface | Hugging Face Open Alignment | evaluator | OpenAI | 2026-10-09 | documented | 5 |
| huggingface | Hugging Face Open Alignment | evaluator | Meta | 2026-10-09 | documented | 14 |
| huggingface | Hugging Face Open Alignment | evaluator | Nvidia | 2026-10-09 | documented | 17 |
| huggingface | Hugging Face Open Alignment | evaluator | xAI | 2026-10-09 | no match | 0 |
| irregular | Irregular | evaluator | Anthropic | 2026-10-09 | documented | 3 |
| irregular | Irregular | evaluator | Google | 2026-10-09 | documented | 6 |
| irregular | Irregular | evaluator | OpenAI | 2026-10-09 | documented | 11 |
| irregular | Irregular | evaluator | Meta | 2026-10-09 | documented | 3 |
| irregular | Irregular | evaluator | Nvidia | 2026-10-09 | documented | 1 |
| irregular | Irregular | evaluator | xAI | 2026-10-09 | not public |  |
| metr | METR | evaluator | Anthropic | 2026-10-09 | documented | 29 |
| metr | METR | evaluator | Google | 2026-10-09 | documented | 12 |
| metr | METR | evaluator | OpenAI | 2026-10-09 | documented | 34 |
| metr | METR | evaluator | Meta | 2026-10-09 | documented | 4 |
| metr | METR | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| metr | METR | evaluator | xAI | 2026-10-09 | documented | 2 |
| securebio | SecureBio | evaluator | Anthropic | 2026-10-09 | documented | 7 |
| securebio | SecureBio | evaluator | Google | 2026-10-09 | documented | 2 |
| securebio | SecureBio | evaluator | OpenAI | 2026-10-09 | documented | 7 |
| securebio | SecureBio | evaluator | Meta | 2026-10-09 | documented | 3 |
| securebio | SecureBio | evaluator | Nvidia | 2026-10-09 | not public |  |
| securebio | SecureBio | evaluator | xAI | 2026-10-09 | documented | 2 |
| transluce | Transluce | evaluator | Anthropic | 2026-10-09 | documented | 2 |
| transluce | Transluce | evaluator | Google | 2026-10-09 | documented | 12 |
| transluce | Transluce | evaluator | OpenAI | 2026-10-09 | documented | 8 |
| transluce | Transluce | evaluator | Meta | 2026-10-09 | documented | 10 |
| transluce | Transluce | evaluator | Nvidia | 2026-10-09 | documented | 1 |
| transluce | Transluce | evaluator | xAI | 2026-10-09 | no match | 0 |
| aiuc | AIUC | adjacent | Anthropic | 2026-10-09 | documented | 1 |
| aiuc | AIUC | adjacent | Google | 2026-10-09 | documented | 2 |
| aiuc | AIUC | adjacent | OpenAI | 2026-10-09 | no match | 0 |
| aiuc | AIUC | adjacent | Meta | 2026-10-09 | documented | 1 |
| aiuc | AIUC | adjacent | Nvidia | 2026-10-09 | documented | 1 |
| aiuc | AIUC | adjacent | xAI | 2026-10-09 | no match | 0 |
| apollo | Apollo Research | evaluator | Anthropic | 2026-10-09 | documented | 4 |
| apollo | Apollo Research | evaluator | Google | 2026-10-09 | documented | 5 |
| apollo | Apollo Research | evaluator | OpenAI | 2026-10-09 | documented | 21 |
| apollo | Apollo Research | evaluator | Meta | 2026-10-09 | documented | 1 |
| apollo | Apollo Research | evaluator | Nvidia | 2026-10-09 | not public |  |
| apollo | Apollo Research | evaluator | xAI | 2026-10-09 | not public |  |
| euaio | EU AI Office | government | Anthropic | 2026-10-09 | documented | 3 |
| euaio | EU AI Office | government | Google | 2026-10-09 | documented | 6 |
| euaio | EU AI Office | government | OpenAI | 2026-10-09 | documented | 10 |
| euaio | EU AI Office | government | Meta | 2026-10-09 | documented | 3 |
| euaio | EU AI Office | government | Nvidia | 2026-10-09 | not reached |  |
| euaio | EU AI Office | government | xAI | 2026-10-09 | not reached |  |
| faculty | Faculty | evaluator | Anthropic | 2026-10-09 | documented | 8 |
| faculty | Faculty | evaluator | Google | 2026-10-09 | documented | 6 |
| faculty | Faculty | evaluator | OpenAI | 2026-10-09 | documented | 2 |
| faculty | Faculty | evaluator | Meta | 2026-10-09 | documented | 2 |
| faculty | Faculty | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| faculty | Faculty | evaluator | xAI | 2026-10-09 | no match | 0 |
| govai | GovAI | evaluator | Anthropic | 2026-10-09 | documented | 5 |
| govai | GovAI | evaluator | Google | 2026-10-09 | documented | 18 |
| govai | GovAI | evaluator | OpenAI | 2026-10-09 | documented | 17 |
| govai | GovAI | evaluator | Meta | 2026-10-09 | documented | 1 |
| govai | GovAI | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| govai | GovAI | evaluator | xAI | 2026-10-09 | no match | 0 |
| palisade | Palisade Research | evaluator | Anthropic | 2026-10-09 | documented | 2 |
| palisade | Palisade Research | evaluator | Google | 2026-10-09 | documented | 2 |
| palisade | Palisade Research | evaluator | OpenAI | 2026-10-09 | documented | 2 |
| palisade | Palisade Research | evaluator | Meta | 2026-10-09 | documented | 1 |
| palisade | Palisade Research | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| palisade | Palisade Research | evaluator | xAI | 2026-10-09 | no match | 0 |
| ukaisi | UK AI Security Institute | government | Anthropic | 2026-10-09 | documented | 11 |
| ukaisi | UK AI Security Institute | government | Google | 2026-10-09 | documented | 17 |
| ukaisi | UK AI Security Institute | government | OpenAI | 2026-10-09 | documented | 18 |
| ukaisi | UK AI Security Institute | government | Meta | 2026-10-09 | documented | 4 |
| ukaisi | UK AI Security Institute | government | Nvidia | 2026-10-09 | no match | 0 |
| ukaisi | UK AI Security Institute | government | xAI | 2026-10-09 | no match | 0 |
| arc | ARC | evaluator | Anthropic | 2026-10-09 | documented | 20 |
| arc | ARC | evaluator | Google | 2026-10-09 | documented | 1 |
| arc | ARC | evaluator | OpenAI | 2026-10-09 | documented | 8 |
| arc | ARC | evaluator | Meta | 2026-10-09 | no match | 0 |
| arc | ARC | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| arc | ARC | evaluator | xAI | 2026-10-09 | no match | 0 |
| averi | AVERI | evaluator | Anthropic | 2026-10-09 | documented | 4 |
| averi | AVERI | evaluator | Google | 2026-10-09 | documented | 6 |
| averi | AVERI | evaluator | OpenAI | 2026-10-09 | documented | 10 |
| averi | AVERI | evaluator | Meta | 2026-10-09 | no match | 0 |
| averi | AVERI | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| averi | AVERI | evaluator | xAI | 2026-10-09 | no match | 0 |
| openmined | OpenMined | adjacent | Anthropic | 2026-10-09 | documented | 7 |
| openmined | OpenMined | adjacent | Google | 2026-10-09 | documented | 15 |
| openmined | OpenMined | adjacent | OpenAI | 2026-10-09 | no match | 0 |
| openmined | OpenMined | adjacent | Meta | 2026-10-09 | documented | 7 |
| openmined | OpenMined | adjacent | Nvidia | 2026-10-09 | no match | 0 |
| openmined | OpenMined | adjacent | xAI | 2026-10-09 | no match | 0 |
| redwood | Redwood Research | evaluator | Anthropic | 2026-10-09 | documented | 26 |
| redwood | Redwood Research | evaluator | Google | 2026-10-09 | documented | 4 |
| redwood | Redwood Research | evaluator | OpenAI | 2026-10-09 | documented | 7 |
| redwood | Redwood Research | evaluator | Meta | 2026-10-09 | not reached |  |
| redwood | Redwood Research | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| redwood | Redwood Research | evaluator | xAI | 2026-10-09 | no match | 0 |
| saferai | SaferAI | evaluator | Anthropic | 2026-10-09 | documented | 1 |
| saferai | SaferAI | evaluator | Google | 2026-10-09 | documented | 3 |
| saferai | SaferAI | evaluator | OpenAI | 2026-10-09 | documented | 1 |
| saferai | SaferAI | evaluator | Meta | 2026-10-09 | no match | 0 |
| saferai | SaferAI | evaluator | Nvidia | 2026-10-09 | not public |  |
| saferai | SaferAI | evaluator | xAI | 2026-10-09 | no match | 0 |
| cesia | CeSIA | evaluator | Anthropic | 2026-10-09 | documented | 1 |
| cesia | CeSIA | evaluator | Google | 2026-10-09 | documented | 1 |
| cesia | CeSIA | evaluator | OpenAI | 2026-10-09 | no match | 0 |
| cesia | CeSIA | evaluator | Meta | 2026-10-09 | no match | 0 |
| cesia | CeSIA | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| cesia | CeSIA | evaluator | xAI | 2026-10-09 | no match | 0 |
| meridianlabs | Meridian Labs | evaluator | Anthropic | 2026-10-09 | documented | 4 |
| meridianlabs | Meridian Labs | evaluator | Google | 2026-10-09 | not reached |  |
| meridianlabs | Meridian Labs | evaluator | OpenAI | 2026-10-09 | not reached |  |
| meridianlabs | Meridian Labs | evaluator | Meta | 2026-10-09 | documented | 1 |
| meridianlabs | Meridian Labs | evaluator | Nvidia | 2026-10-09 | not reached |  |
| meridianlabs | Meridian Labs | evaluator | xAI | 2026-10-09 | not reached |  |
| signaturescience | Signature Science | evaluator | Anthropic | 2026-10-09 | documented | 1 |
| signaturescience | Signature Science | evaluator | Google | 2026-10-09 | no match | 0 |
| signaturescience | Signature Science | evaluator | OpenAI | 2026-10-09 | documented | 4 |
| signaturescience | Signature Science | evaluator | Meta | 2026-10-09 | no match | 0 |
| signaturescience | Signature Science | evaluator | Nvidia | 2026-10-09 | not public |  |
| signaturescience | Signature Science | evaluator | xAI | 2026-10-09 | no match | 0 |
| wik | WIK-Consult | evaluator | Anthropic | 2026-10-09 | no match | 0 |
| wik | WIK-Consult | evaluator | Google | 2026-10-09 | documented | 1 |
| wik | WIK-Consult | evaluator | OpenAI | 2026-10-09 | no match | 0 |
| wik | WIK-Consult | evaluator | Meta | 2026-10-09 | documented | 2 |
| wik | WIK-Consult | evaluator | Nvidia | 2026-10-09 | not public |  |
| wik | WIK-Consult | evaluator | xAI | 2026-10-09 | not public |  |
| wavestone | Wavestone | evaluator | Anthropic | 2026-10-09 | documented | 1 |
| wavestone | Wavestone | evaluator | Google | 2026-10-09 | documented | 1 |
| wavestone | Wavestone | evaluator | OpenAI | 2026-10-09 | no match | 0 |
| wavestone | Wavestone | evaluator | Meta | 2026-10-09 | no match | 0 |
| wavestone | Wavestone | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| wavestone | Wavestone | evaluator | xAI | 2026-10-09 | no match | 0 |
| equistamp | EquiStamp | evaluator | Anthropic | 2026-10-09 | no match | 0 |
| equistamp | EquiStamp | evaluator | Google | 2026-10-09 | documented | 1 |
| equistamp | EquiStamp | evaluator | OpenAI | 2026-10-09 | no match | 0 |
| equistamp | EquiStamp | evaluator | Meta | 2026-10-09 | no match | 0 |
| equistamp | EquiStamp | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| equistamp | EquiStamp | evaluator | xAI | 2026-10-09 | no match | 0 |
| lne | LNE | evaluator | Anthropic | 2026-10-09 | no match | 0 |
| lne | LNE | evaluator | Google | 2026-10-09 | no match | 0 |
| lne | LNE | evaluator | OpenAI | 2026-10-09 | no match | 0 |
| lne | LNE | evaluator | Meta | 2026-10-09 | documented | 1 |
| lne | LNE | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| lne | LNE | evaluator | xAI | 2026-10-09 | no match | 0 |
| capgemini | Capgemini Consulting | evaluator | Anthropic | 2026-10-09 | no match | 0 |
| capgemini | Capgemini Consulting | evaluator | Google | 2026-10-09 | no match | 0 |
| capgemini | Capgemini Consulting | evaluator | OpenAI | 2026-10-09 | no match | 0 |
| capgemini | Capgemini Consulting | evaluator | Meta | 2026-10-09 | no match | 0 |
| capgemini | Capgemini Consulting | evaluator | Nvidia | 2026-10-09 | no match | 0 |
| capgemini | Capgemini Consulting | evaluator | xAI | 2026-10-09 | no match | 0 |
| nemesys | Nemesys Insights | evaluator | Anthropic | 2026-10-09 | no match | 0 |
| nemesys | Nemesys Insights | evaluator | Google | 2026-10-09 | no match | 0 |
| nemesys | Nemesys Insights | evaluator | OpenAI | 2026-10-09 | not public |  |
| nemesys | Nemesys Insights | evaluator | Meta | 2026-10-09 | no match | 0 |
| nemesys | Nemesys Insights | evaluator | Nvidia | 2026-10-09 | not public |  |
| nemesys | Nemesys Insights | evaluator | xAI | 2026-10-09 | not public |  |
| tno | TNO | evaluator | Anthropic | 2026-10-09 | no match | 0 |
| tno | TNO | evaluator | Google | 2026-10-09 | no match | 0 |
| tno | TNO | evaluator | OpenAI | 2026-10-09 | no match | 0 |
| tno | TNO | evaluator | Meta | 2026-10-09 | no match | 0 |
| tno | TNO | evaluator | Nvidia | 2026-10-09 | not public |  |
| tno | TNO | evaluator | xAI | 2026-10-09 | no match | 0 |
| technopolis | Technopolis | evaluator | Anthropic | 2026-10-09 | no match | 0 |
| technopolis | Technopolis | evaluator | Google | 2026-10-09 | no match | 0 |
| technopolis | Technopolis | evaluator | OpenAI | 2026-10-09 | no match | 0 |
| technopolis | Technopolis | evaluator | Meta | 2026-10-09 | no match | 0 |
| technopolis | Technopolis | evaluator | Nvidia | 2026-10-09 | not public |  |
| technopolis | Technopolis | evaluator | xAI | 2026-10-09 | not public |  |
