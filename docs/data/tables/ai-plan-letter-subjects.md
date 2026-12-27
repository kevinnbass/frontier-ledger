# Subjects in each letter

Table `ai-plan-letter-subjects` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One letter and one of seven subjects, with the words that ask for something on it.

Note: No ask found means that none was found in the whole letter. Words are one example, not all the letter says.

- Rows: 84
- CSV: [ai-plan-letter-subjects.csv](ai-plan-letter-subjects.csv)
- Key: `cell_id`
- Shown on the site at: `#/analysis/what-ai-companies-asked-the-white-house`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| letter | ai-plan-letters | letter | 84 | 0 |
| subject | ai-plan-subjects | subject | 84 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| cell_id | id | Letter and subject. |
| letter | string | Company or group that wrote. |
| side | string | company or group. |
| subject | string | One of seven subjects. |
| position | string | Asks; Mentions, no ask; or No ask found. |
| words | string | Exact words on the subject. |
| page | integer | Page of the letter’s file. |
| page_url | url | The letter at that page. |

## Rows

All 84 rows.

| cell_id | letter | side | subject | position | words | page | page_url |
| --- | --- | --- | --- | --- | --- | --- | --- |
| openai-one-federal-rule | OpenAI | company | One federal rule | Asks | Guarantee that state-based legislation does not undermine America’s innovation lead on AI. | 6 | https://files.nitrd.gov/90-fr-9088/OpenAI-RFI-2025.pdf#page=6 |
| anthropic-one-federal-rule | Anthropic | company | One federal rule | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/Anthropic-AI-RFI-2025.pdf |
| google-one-federal-rule | Google | company | One federal rule | Asks | The Administration should ensure that the U.S. avoids a fragmented regulatory environment that would slow the development of AI, including by supporting federal preemption of state-level laws that affect frontier AI models. | 5 | https://files.nitrd.gov/90-fr-9088/Google-RFI-2025.pdf#page=5 |
| meta-one-federal-rule | Meta | company | One federal rule | Asks | Support federal preemption of state laws that conflict with the Administration’s pro-innovation agenda. | 11 | https://files.nitrd.gov/90-fr-9088/Meta-AI-RFI-2025.pdf#page=11 |
| microsoft-one-federal-rule | Microsoft | company | One federal rule | Mentions, no ask | To ensure that consumers are protected and have full confidence in new AI systems, it is critical that Congress pass a comprehensive federal privacy law. | 8 | https://files.nitrd.gov/90-fr-9088/Microsoft-AI-RFI-2025.pdf#page=8 |
| amazon-one-federal-rule | Amazon | company | One federal rule | Mentions, no ask | One emerging area of regulatory difficulty that could impede the competitiveness of U.S. industry is the growing patchwork of approaches to AI regulation across the U.S. states | 6 | https://files.nitrd.gov/90-fr-9088/Amazon-AI-RFI-2025.pdf#page=6 |
| ibm-one-federal-rule | IBM | company | One federal rule | Asks | Collaborate with Congress to advance legislation that preempts the emerging patchwork of state legislation on AI. | 1 | https://files.nitrd.gov/90-fr-9088/Ryan-Hagemann-IBM-AI-RFI-2025.pdf#page=1 |
| a16z-one-federal-rule | Andreessen Horowitz | company | One federal rule | Asks | The Administration, therefore, should work with Congress to pass legislation that creates a national AI model market and preempts state-specific restrictions on model development | 5 | https://files.nitrd.gov/90-fr-9088/AHCapitalManagement-AI-RFI-2025.pdf#page=5 |
| nea-one-federal-rule | National Education Association | group | One federal rule | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/NEA-AI-RFI-2025.pdf |
| civil-one-federal-rule | Leadership Conference on Civil and Human Rights | group | One federal rule | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/AI-RFI-2025-1351.pdf |
| news-one-federal-rule | News/Media Alliance | group | One federal rule | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/NewsMediaAlliance-AI-RFI-2025.pdf |
| fli-one-federal-rule | Future of Life Institute | group | One federal rule | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/FLI-AI-RFI-2025.pdf |
| openai-export-controls | OpenAI | company | Export controls | Asks | To expand market share in Tier I countries, American commercial diplomacy policy should: … Revise the existing export control rules to eliminate country caps on compute. | 8 | https://files.nitrd.gov/90-fr-9088/OpenAI-RFI-2025.pdf#page=8 |
| anthropic-export-controls | Anthropic | company | Export controls | Asks | To prevent advanced AI models and AI infrastructure from being acquired by adversaries, we strongly recommend the administration strengthen export controls on computational resources and implement appropriate export restrictions on certain model weights. | 4 | https://files.nitrd.gov/90-fr-9088/Anthropic-AI-RFI-2025.pdf#page=4 |
| google-export-controls | Google | company | Export controls | Asks | The government will need to craft export controls carefully to avoid creating undue competitive disadvantages for U.S. companies. | 4 | https://files.nitrd.gov/90-fr-9088/Google-RFI-2025.pdf#page=4 |
| meta-export-controls | Meta | company | Export controls | Mentions, no ask | Export controls on open source models would take the U.S. out of that race | 3 | https://files.nitrd.gov/90-fr-9088/Meta-AI-RFI-2025.pdf#page=3 |
| microsoft-export-controls | Microsoft | company | Export controls | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/Microsoft-AI-RFI-2025.pdf |
| amazon-export-controls | Amazon | company | Export controls | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/Amazon-AI-RFI-2025.pdf |
| ibm-export-controls | IBM | company | Export controls | Asks | future export control restrictions and requirements should focus on hardware, not AI model weights or software. | 6 | https://files.nitrd.gov/90-fr-9088/Ryan-Hagemann-IBM-AI-RFI-2025.pdf#page=6 |
| a16z-export-controls | Andreessen Horowitz | company | Export controls | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/AHCapitalManagement-AI-RFI-2025.pdf |
| nea-export-controls | National Education Association | group | Export controls | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/NEA-AI-RFI-2025.pdf |
| civil-export-controls | Leadership Conference on Civil and Human Rights | group | Export controls | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/AI-RFI-2025-1351.pdf |
| news-export-controls | News/Media Alliance | group | Export controls | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/NewsMediaAlliance-AI-RFI-2025.pdf |
| fli-export-controls | Future of Life Institute | group | Export controls | Asks | For this reason, an expert body like the National Institute for Standards and Technology (NIST) should create red lines around precisely which models should be subject to an export control. | 10 | https://files.nitrd.gov/90-fr-9088/FLI-AI-RFI-2025.pdf#page=10 |
| openai-copyright-and-training | OpenAI | company | Copyright and training | Asks | We propose that the US government take steps to ensure that our copyright system continues to support American AI leadership and American economic and national security, including by: | 11 | https://files.nitrd.gov/90-fr-9088/OpenAI-RFI-2025.pdf#page=11 |
| anthropic-copyright-and-training | Anthropic | company | Copyright and training | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/Anthropic-AI-RFI-2025.pdf |
| google-copyright-and-training | Google | company | Copyright and training | Asks | Ensure industry has access to openly available data that enable fair learning. | 5 | https://files.nitrd.gov/90-fr-9088/Google-RFI-2025.pdf#page=5 |
| meta-copyright-and-training | Meta | company | Copyright and training | Asks | Issue guidance on fair use and enable access to new sources of training data. | 8 | https://files.nitrd.gov/90-fr-9088/Meta-AI-RFI-2025.pdf#page=8 |
| microsoft-copyright-and-training | Microsoft | company | Copyright and training | Asks | Enforce existing copyright law and uphold the fair use doctrine, while also not allowing other countries to impose their version of copyright law onto our companies. | 6 | https://files.nitrd.gov/90-fr-9088/Microsoft-AI-RFI-2025.pdf#page=6 |
| amazon-copyright-and-training | Amazon | company | Copyright and training | Mentions, no ask | extending copyright laws extraterritorially in ways that could constrain American companies from innovating in the U.S. | 2 | https://files.nitrd.gov/90-fr-9088/Amazon-AI-RFI-2025.pdf#page=2 |
| ibm-copyright-and-training | IBM | company | Copyright and training | Asks | Pushing back against efforts that would undermine the ability of American companies to rely on flexible and reasonable IP frameworks, such as the fair use doctrine, for AI training and development. | 1 | https://files.nitrd.gov/90-fr-9088/Ryan-Hagemann-IBM-AI-RFI-2025.pdf#page=1 |
| a16z-copyright-and-training | Andreessen Horowitz | company | Copyright and training | Asks | In addressing the pivotal need for training data and to help developers avoid needless legal challenges to necessary model training—challenges that would have a disproportionate impact if brought against Little Tech—the federal government should take several steps to clarify that existing copyright law protects the ability of developers to train models even using copyrighted works. | 9 | https://files.nitrd.gov/90-fr-9088/AHCapitalManagement-AI-RFI-2025.pdf#page=9 |
| nea-copyright-and-training | National Education Association | group | Copyright and training | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/NEA-AI-RFI-2025.pdf |
| civil-copyright-and-training | Leadership Conference on Civil and Human Rights | group | Copyright and training | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/AI-RFI-2025-1351.pdf |
| news-copyright-and-training | News/Media Alliance | group | Copyright and training | Asks | The AI Action Plan should encourage the continued development of free market licensing to support a symbiotic relationship between content creators, publishers, and AI developers, ensuring that “American AI technology continues to be the gold standard worldwide.” | 3 | https://files.nitrd.gov/90-fr-9088/NewsMediaAlliance-AI-RFI-2025.pdf#page=3 |
| fli-copyright-and-training | Future of Life Institute | group | Copyright and training | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/FLI-AI-RFI-2025.pdf |
| openai-energy-and-permits | OpenAI | company | Energy and permits | Asks | AI Economic Zones, created by local, state and the federal government together with industry, that speed up the permitting for building AI infrastructure like new solar arrays, wind farms, and nuclear reactors. | 13 | https://files.nitrd.gov/90-fr-9088/OpenAI-RFI-2025.pdf#page=13 |
| anthropic-energy-and-permits | Anthropic | company | Energy and permits | Asks | The federal government should consider establishing an ambitious national target: build 50 additional gigawatts of power dedicated to the AI industry by 2027. | 7 | https://files.nitrd.gov/90-fr-9088/Anthropic-AI-RFI-2025.pdf#page=7 |
| google-energy-and-permits | Google | company | Energy and permits | Asks | The U.S. government should adopt policies that ensure the availability of energy for data centers and other growing business applications that are powering the growth of the American economy. | 3 | https://files.nitrd.gov/90-fr-9088/Google-RFI-2025.pdf#page=3 |
| meta-energy-and-permits | Meta | company | Energy and permits | Asks | Remove energy, infrastructure, and permitting barriers to enable timely and efficient advancement of and investment in energy infrastructure to support domestic data center investment and deployment. | 10 | https://files.nitrd.gov/90-fr-9088/Meta-AI-RFI-2025.pdf#page=10 |
| microsoft-energy-and-permits | Microsoft | company | Energy and permits | Asks | Streamline the federal permitting process to accelerate economic growth. | 3 | https://files.nitrd.gov/90-fr-9088/Microsoft-AI-RFI-2025.pdf#page=3 |
| amazon-energy-and-permits | Amazon | company | Energy and permits | Asks | In order to preserve U.S. leadership in generative AI and emerging technologies, the U.S. needs to ensure we have the electric capacity to meet our needs, including additional transmission lines and electricity generation. | 3 | https://files.nitrd.gov/90-fr-9088/Amazon-AI-RFI-2025.pdf#page=3 |
| ibm-energy-and-permits | IBM | company | Energy and permits | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/Ryan-Hagemann-IBM-AI-RFI-2025.pdf |
| a16z-energy-and-permits | Andreessen Horowitz | company | Energy and permits | Asks | the Council on Environmental Quality should issue regulations that allow for a substantial buildout of the US power grid. | 12 | https://files.nitrd.gov/90-fr-9088/AHCapitalManagement-AI-RFI-2025.pdf#page=12 |
| nea-energy-and-permits | National Education Association | group | Energy and permits | Asks | The NSF should invest in research focused on energy-efficient AI models. | 3 | https://files.nitrd.gov/90-fr-9088/NEA-AI-RFI-2025.pdf#page=3 |
| civil-energy-and-permits | Leadership Conference on Civil and Human Rights | group | Energy and permits | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/AI-RFI-2025-1351.pdf |
| news-energy-and-permits | News/Media Alliance | group | Energy and permits | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/NewsMediaAlliance-AI-RFI-2025.pdf |
| fli-energy-and-permits | Future of Life Institute | group | Energy and permits | Asks | Condition privileged energy grid access for AI companies on verifiable security measures to prevent foreign theft. | 2 | https://files.nitrd.gov/90-fr-9088/FLI-AI-RFI-2025.pdf#page=2 |
| openai-government-use | OpenAI | company | Government use | Asks | The government should encourage public-private partnerships to enhance government AI adoption by removing known blockers to the adoption of AI tools, including outdated and lengthy accreditation processes, restrictive testing authorities, and inflexible procurement pathways. | 14 | https://files.nitrd.gov/90-fr-9088/OpenAI-RFI-2025.pdf#page=14 |
| anthropic-government-use | Anthropic | company | Government use | Asks | We propose an ambitious initiative: across the whole of government, the Administration should systematically identify every instance where federal employees process text, images, audio, or video data, and augment these workflows with appropriate AI systems. | 7 | https://files.nitrd.gov/90-fr-9088/Anthropic-AI-RFI-2025.pdf#page=7 |
| google-government-use | Google | company | Government use | Asks | To enable public sector organizations to fully benefit from the potential of cloud computing and AI, the government needs effective public procurement rules that foster innovation, ensure value for taxpayers, and promote a competitive and open market. | 8 | https://files.nitrd.gov/90-fr-9088/Google-RFI-2025.pdf#page=8 |
| meta-government-use | Meta | company | Government use | Asks | Prefer open source AI for government use. | 4 | https://files.nitrd.gov/90-fr-9088/Meta-AI-RFI-2025.pdf#page=4 |
| microsoft-government-use | Microsoft | company | Government use | Asks | The federal government should adopt AI capabilities to strengthen its cyber defense and ensure the removal of compliance barriers for piloting modern technology in federal government environments. | 10 | https://files.nitrd.gov/90-fr-9088/Microsoft-AI-RFI-2025.pdf#page=10 |
| amazon-government-use | Amazon | company | Government use | Asks | The U.S. government should prioritize use of AI capabilities available through commercial cloud technologies. | 4 | https://files.nitrd.gov/90-fr-9088/Amazon-AI-RFI-2025.pdf#page=4 |
| ibm-government-use | IBM | company | Government use | Asks | The Trump Administration should build on the success of the 2019 OMB Memo M-19-16 by designating proven, low-cost, high-efficiency shared service platforms as the preferred avenue to inject AI into existing government business functions. | 9 | https://files.nitrd.gov/90-fr-9088/Ryan-Hagemann-IBM-AI-RFI-2025.pdf#page=9 |
| a16z-government-use | Andreessen Horowitz | company | Government use | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/AHCapitalManagement-AI-RFI-2025.pdf |
| nea-government-use | National Education Association | group | Government use | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/NEA-AI-RFI-2025.pdf |
| civil-government-use | Leadership Conference on Civil and Human Rights | group | Government use | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/AI-RFI-2025-1351.pdf |
| news-government-use | News/Media Alliance | group | Government use | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/NewsMediaAlliance-AI-RFI-2025.pdf |
| fli-government-use | Future of Life Institute | group | Government use | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/FLI-AI-RFI-2025.pdf |
| openai-tests-of-models | OpenAI | company | Tests of models | Asks | Coordinate the development of technical standards for evaluating and safeguarding frontier models from national security risks. | 6 | https://files.nitrd.gov/90-fr-9088/OpenAI-RFI-2025.pdf#page=6 |
| anthropic-tests-of-models | Anthropic | company | Tests of models | Asks | To optimize national security outcomes, the federal government must develop robust capabilities to rapidly assess any powerful AI system, foreign or domestic, for potential national security uses and misuses. … if there is evidence that AI systems pose critical national security risks then developers like Anthropic should be required … to test their systems for these risks | 3 | https://files.nitrd.gov/90-fr-9088/Anthropic-AI-RFI-2025.pdf#page=3 |
| google-tests-of-models | Google | company | Tests of models | Asks | The Department of Commerce and NIST can lead on: (1) creating voluntary technical evaluations for major AI risks; | 10 | https://files.nitrd.gov/90-fr-9088/Google-RFI-2025.pdf#page=10 |
| meta-tests-of-models | Meta | company | Tests of models | Asks | government should have the expertise and resources to collaborate with industry on national security risks that enables model developers to anticipate and test for pressing security risks. | 5 | https://files.nitrd.gov/90-fr-9088/Meta-AI-RFI-2025.pdf#page=5 |
| microsoft-tests-of-models | Microsoft | company | Tests of models | Mentions, no ask | The United States should remain involved in conversations with other AI safety and security institutes around the world | 14 | https://files.nitrd.gov/90-fr-9088/Microsoft-AI-RFI-2025.pdf#page=14 |
| amazon-tests-of-models | Amazon | company | Tests of models | Asks | Given the geopolitical significance of frontier capabilities, we recommend that the administration maintain government capacity to collaborate with the private sector on a voluntary basis to evaluate advanced models for potential national security risks. | 6 | https://files.nitrd.gov/90-fr-9088/Amazon-AI-RFI-2025.pdf#page=6 |
| ibm-tests-of-models | IBM | company | Tests of models | Asks | Such legislation should refrain from mandating third-party AI audits | 1 | https://files.nitrd.gov/90-fr-9088/Ryan-Hagemann-IBM-AI-RFI-2025.pdf#page=1 |
| a16z-tests-of-models | Andreessen Horowitz | company | Tests of models | Mentions, no ask | compute, data, benchmark and evaluation resources. | 11 | https://files.nitrd.gov/90-fr-9088/AHCapitalManagement-AI-RFI-2025.pdf#page=11 |
| nea-tests-of-models | National Education Association | group | Tests of models | Asks | AI tools should be tested in real-world educational settings to evaluate their effectiveness, ensure they enhance learning outcomes, and prevent unintended negative consequences. | 2 | https://files.nitrd.gov/90-fr-9088/NEA-AI-RFI-2025.pdf#page=2 |
| civil-tests-of-models | Leadership Conference on Civil and Human Rights | group | Tests of models | Asks | Mandate regular bias audits and impact assessments for AI systems, particularly those used in high-stakes areas such as criminal justice, employment, and health care, to ensure those systems work and the outcomes are fair for everyone. | 3 | https://files.nitrd.gov/90-fr-9088/AI-RFI-2025-1351.pdf#page=3 |
| news-tests-of-models | News/Media Alliance | group | Tests of models | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/NewsMediaAlliance-AI-RFI-2025.pdf |
| fli-tests-of-models | Future of Life Institute | group | Tests of models | Asks | Ensure the US government understands and has visibility into superintelligent AI systems. | 2 | https://files.nitrd.gov/90-fr-9088/FLI-AI-RFI-2025.pdf#page=2 |
| openai-work-and-jobs | OpenAI | company | Work and jobs | Asks | A nationwide AI Readiness Strategy—rooted in local communities in partnership with American companies—to help our current workforce and students become AI-ready | 13 | https://files.nitrd.gov/90-fr-9088/OpenAI-RFI-2025.pdf#page=13 |
| anthropic-work-and-jobs | Anthropic | company | Work and jobs | Asks | To ensure Americans thrive during this transition, the government must vigilantly monitor economic indicators and industry developments. | 8 | https://files.nitrd.gov/90-fr-9088/Anthropic-AI-RFI-2025.pdf#page=8 |
| google-work-and-jobs | Google | company | Work and jobs | Asks | The Administration and agency stakeholders have an opportunity to ensure that access to technical skilling and career support programs (including investments in K-12 STEM education and retraining for workers) are broadly accessible to U.S. communities to ensure a resilient labor force. | 7 | https://files.nitrd.gov/90-fr-9088/Google-RFI-2025.pdf#page=7 |
| meta-work-and-jobs | Meta | company | Work and jobs | Asks | Build public-private partnerships focused on, and provide incentives for, re-skilling and workforce development. | 6 | https://files.nitrd.gov/90-fr-9088/Meta-AI-RFI-2025.pdf#page=6 |
| microsoft-work-and-jobs | Microsoft | company | Work and jobs | Asks | To keep America competitive and ensure Americans of all backgrounds have the critical AI skills necessary to benefit from these opportunities, the government should take a holistic workforce development approach to ensure every American can participate in the AI economy. | 3 | https://files.nitrd.gov/90-fr-9088/Microsoft-AI-RFI-2025.pdf#page=3 |
| amazon-work-and-jobs | Amazon | company | Work and jobs | Asks | To ensure that the adoption of AI is widespread across the U.S. economy, we believe there is a need for broader workforce education initiatives focused on practical AI implementation rather than just advanced technical training. | 4 | https://files.nitrd.gov/90-fr-9088/Amazon-AI-RFI-2025.pdf#page=4 |
| ibm-work-and-jobs | IBM | company | Work and jobs | Asks | incentivizing AI skills in the workforce. | 1 | https://files.nitrd.gov/90-fr-9088/Ryan-Hagemann-IBM-AI-RFI-2025.pdf#page=1 |
| a16z-work-and-jobs | Andreessen Horowitz | company | Work and jobs | Asks | the government should support workforce development initiatives that align education and training with industry needs. | 13 | https://files.nitrd.gov/90-fr-9088/AHCapitalManagement-AI-RFI-2025.pdf#page=13 |
| nea-work-and-jobs | National Education Association | group | Work and jobs | Asks | The NSF should fund professional development programs that help educators understand AI technologies, their potential, and their limitations. | 3 | https://files.nitrd.gov/90-fr-9088/NEA-AI-RFI-2025.pdf#page=3 |
| civil-work-and-jobs | Leadership Conference on Civil and Human Rights | group | Work and jobs | Asks | The AI Action Plan should ensure that displaced workers have an adequate social safety net, including reskilling and retraining opportunities. | 5 | https://files.nitrd.gov/90-fr-9088/AI-RFI-2025-1351.pdf#page=5 |
| news-work-and-jobs | News/Media Alliance | group | Work and jobs | No ask found |  |  | https://files.nitrd.gov/90-fr-9088/NewsMediaAlliance-AI-RFI-2025.pdf |
| fli-work-and-jobs | Future of Life Institute | group | Work and jobs | Asks | Task the Secretary of Labor with tracking AI’s potential to replace workers, including a breakdown of the impact across different states. | 2 | https://files.nitrd.gov/90-fr-9088/FLI-AI-RFI-2025.pdf#page=2 |
