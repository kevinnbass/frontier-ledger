# Chip policy publications

Table `advocacy` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One entry by one organization in the chip policy publication count (its own publication, a signature, a repost or a staff signature), or one of four alternative arguments outside that count (included is false).

Note: Count only rows where included is true; the four alternative arguments are outside the published count.

- Rows: 75
- CSV: [advocacy.csv](advocacy.csv)
- Key: `organization_id`, `url`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 75 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| organization_id | id | Organization key of the publisher or signer. |
| organization | string | Name of the organization. |
| date | string | Date of the publication or action: a full date (YYYY-MM-DD), or a month (YYYY-MM) where only the month is known. |
| type | string | Kind of action: own publication, signed as an organization, repost, staff signature, or alternative argument. |
| included | boolean | Whether the entry is in the published count (false for the alternative arguments). |
| title | string | Title of the publication. |
| url | url | Address of the publication. |

## Rows

All 75 rows.

| organization_id | organization | date | type | included | title | url |
| --- | --- | --- | --- | --- | --- | --- |
| cfr | Council on Foreign Relations | 2026-12-05 | Own publication | true | After Jensen Huang’s Testimony, Can Washington Stop AI Chip Smuggling? \| Council on Foreign Relations | https://www.cfr.org/articles/after-jensen-huangs-testimony-can-washington-stop-ai-chip-smuggling |
| ari | Americans for Responsible Innovation | 2026-11-30 | Signed as an organization | true | Organization letter | https://ari.us/wp-content/uploads/2026/11/Letter-to-Congress-Jensen-Huang-Dec-Testimony.pdf |
| cnas | Center for a New American Security (CNAS) | 2026-11-24 | Repost | true | The Real Nvidia Scandal \| CNAS | https://www.cnas.org/publications/commentary/the-real-nvidia-scandal |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2026-11-24 | Own publication | true | Scaling Securely: Recommendations for the Executive Branch — Institute for AI Policy and Strategy | https://www.iaps.ai/research/scaling-securely-recommendations-for-the-executive-branch |
| cfr | Council on Foreign Relations | 2026-11-23 | Own publication | true | The U.S.-China AI Race Is About Much More than Nvidia \| Council on Foreign Relations | https://www.cfr.org/articles/the-u-s-china-ai-race-is-about-much-more-than-nvidia |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2026-11-23 | Own publication | true | Preserve U.S. Leadership in Frontier AI — Institute for AI Policy and Strategy | https://www.iaps.ai/research/preserve-us-leadership-in-frontier-ai |
| fai | Foundation for American Innovation | 2026-11-20 | Repost | true | Why Congress Should Tighten AI Chip Export Controls after Nvidia's Scandal \| The Foundation for American Innovation | https://www.thefai.org/posts/why-congress-should-tighten-ai-chip-export-controls-after-nvidia-s-scandal |
| ari | Americans for Responsible Innovation | 2026-11-18 | Signed as an organization | true | Organization letter | https://ari.us/wp-content/uploads/2026/11/ARI-NatSec-Leaders-DOJ.pdf |
| cnas | Center for a New American Security (CNAS) | 2026-11-18 | Own publication | true | CNAS Insights \| Unpacking the Remote Access Rule \| CNAS | https://www.cnas.org/publications/cnas-insights/insights-unpacking-the-remote-access-rule |
| govai | GovAI | 2026-11-18 | Staff signature | true | Staff signature on the November 18 letter | https://ari.us/wp-content/uploads/2026/11/ARI-NatSec-Leaders-DOJ.pdf |
| ifp | Institute for Progress | 2026-11-18 | Staff signature | true | Staff signature on the November 18 letter | https://ari.us/wp-content/uploads/2026/11/ARI-NatSec-Leaders-DOJ.pdf |
| fai | Foundation for American Innovation | 2026-11-18 | Staff signature | true | Staff signature on the November 18 letter | https://ari.us/wp-content/uploads/2026/11/ARI-NatSec-Leaders-DOJ.pdf |
| cfr | Council on Foreign Relations | 2026-11-18 | Staff signature | true | Staff signature on the November 18 letter | https://ari.us/wp-content/uploads/2026/11/ARI-NatSec-Leaders-DOJ.pdf |
| cnas | Center for a New American Security (CNAS) | 2026-11-12 | Own publication | true | CNAS Insights \| The Nvidia Scandal Is a Wake-Up Call for Congress \| CNAS | https://www.cnas.org/publications/cnas-insights/cnas-insights-the-nvidia-scandal-is-a-wake-up-call-for-congress |
| govai | GovAI | 2026-11-12 | Own publication | true | General-Purpose AI and the Future of Drone Autonomy in Contested Environments \| GovAI | https://www.governance.ai/research-paper/general-purpose-ai-and-the-future-of-drone-autonomy-in-contested-environments |
| k80 | 80,000 Hours | 2026-11-10 | Own publication | true | China’s AI runs on American chips | https://80000hours.substack.com/p/chinas-ai-runs-on-american-chips |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2026-11-02 | Own publication | true | How to Secure Advanced U.S. Chips — Institute for AI Policy and Strategy | https://www.iaps.ai/research/how-to-secure-advanced-us-chips |
| ari | Americans for Responsible Innovation | 2026-10-26 | Signed as an organization | true | The Honorable Donald J. Trump | https://ari.us/wp-content/uploads/2026/10/ARI-CSA-letter-to-Admin.docx.pdf |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2026-10-20 | Own publication | true | Table of Contents | https://www.iaps.ai/s/Cloud-Compute_-A-Policy-Escalation-Framework.pdf |
| ifp | Institute for Progress | 2026-10-19 | Own publication | true | How to Increase America’s AI Lead Over China \| IFP | https://ifp.org/how-to-increase-americas-ai-lead-over-china/ |
| cnas | Center for a New American Security (CNAS) | 2026-09-17 | Own publication | true | CNAS Insights \| America Must Expand AI Export Controls Amid Talks with China \| CNAS | https://www.cnas.org/publications/cnas-insights/cnas-insights-america-must-expand-not-weaken-ai-export-controls-at-upcoming-talks-with-china |
| ari | Americans for Responsible Innovation | 2026-09-01 | Signed as an organization | true | The Honorable Roger Wicker The Honorable Mike Rogers | https://ari.us/wp-content/uploads/2026/08/Letter-to-SASC-HASC-Russia-chips.pdf |
| fai | Foundation for American Innovation | 2026-08-27 | Own publication | true | Strengthening the U.S. Export Control Regime \| The Foundation for American Innovation | https://www.thefai.org/posts/strengthening-the-u-s-export-control-regime |
| ifp | Institute for Progress | 2026-08-06 | Own publication | true | How Should the US Prepare for Increasingly Automated AI R&D? \| IFP | https://ifp.org/preparing-for-ai-research-automation/ |
| cnas | Center for a New American Security (CNAS) | 2026-05-07 | Own publication | true | American AI Companies Can’t Get Enough Chips \| CNAS | https://www.cnas.org/publications/reports/american-ai-companies-cant-get-enough-chips |
| ari | Americans for Responsible Innovation | 2026-04-27 | Signed as an organization | true | The Honorable Michael Kratsios | https://ari.us/wp-content/uploads/2026/04/Letter-Re-Memorandum-on-Adversarial-Distillation.pdf |
| ifp | Institute for Progress | 2026-03-27 | Own publication | true | When Do More AI Chips for China Mean Fewer for the United States? \| IFP | https://ifp.org/ai-chip-supply-diversion/ |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2026-03-20 | Own publication | true | Export Auditors as Market-Powered Export Enforcement — Institute for AI Policy and Strategy | https://www.iaps.ai/research/export-auditors-as-market-powered-export-enforcement |
| ari | Americans for Responsible Innovation | 2026-02-24 | Signed as an organization | true | Organization letter | https://ari.us/wp-content/uploads/2026/02/Letter-to-HFAC-Nvidia-Knowledge-of-Chip-Smuggling.pdf |
| ari | Americans for Responsible Innovation | 2026-02-20 | Signed as an organization | true | The Honorable John Thune The Honorable Chuck Schumer | https://ari.us/wp-content/uploads/2026/02/Remote-Access-Security-Act-Letter-to-Senate.pdf |
| cnas | Center for a New American Security (CNAS) | 2026-01-16 | Own publication | true | CNAS Insights \| Unpacking the H200 Export Policy \| CNAS | https://www.cnas.org/publications/cnas-insights/cnas-insights-unpacking-the-h200-export-policy |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2026-01-16 | Own publication | true | New BIS Licensing Policy for H200s: Tough Guidelines, Weak Enforcement — Institute for AI Policy and Strategy | https://www.iaps.ai/research/bis-licensing-policy-for-h200s |
| cfr | Council on Foreign Relations | 2026-01-14 | Own publication | true | The New AI Chip Export Policy to China: Strategically Incoherent and Unenforceable \| Council on Foreign Relations | https://www.cfr.org/articles/new-ai-chip-export-policy-china-strategically-incoherent-and-unenforceable |
| cnas | Center for a New American Security (CNAS) | 2025-12-23 | Repost | true | Trump Isn’t That Serious About Defeating Xi \| CNAS | https://www.cnas.org/publications/commentary/trump-isnt-that-serious-about-defeating-xi |
| cnas | Center for a New American Security (CNAS) | 2025-12-16 | Own publication | true | Recommendations for Promoting American AI Abroad \| CNAS | https://www.cnas.org/publications/commentary/recommendations-for-promoting-american-ai-abroad |
| cfr | Council on Foreign Relations | 2025-12-15 | Own publication | true | China’s AI Chip Deficit: Why Huawei Can’t Catch Nvidia and U.S. Export Controls Should Remain \| Council on Foreign Relations | https://www.cfr.org/articles/chinas-ai-chip-deficit-why-huawei-cant-catch-nvidia-and-us-export-controls-should-remain |
| cfr | Council on Foreign Relations | 2025-12-09 | Own publication | true | The Consequences of Exporting Nvidia’s H200 Chips to China \| Council on Foreign Relations | https://www.cfr.org/articles/consequences-exporting-nvidias-h200-chips-china |
| ari | Americans for Responsible Innovation | 2025-12-08 | Own publication | true | To: Secretary of Commerce Howard Lutnick; Under Secretary of Commerce for Industry and | https://ari.us/wp-content/uploads/2025/12/ARI-Memo-Economic-Impact-of-H200-Sales.pdf |
| ifp | Institute for Progress | 2025-12-07 | Own publication | true | Should the US Sell Hopper Chips to China? \| IFP | https://ifp.org/should-the-us-sell-hopper-chips-to-china/ |
| fai | Foundation for American Innovation | 2025-11-10 | Repost | true | No Blackwell Chips for Beijing \| The Foundation for American Innovation | https://www.thefai.org/posts/no-blackwell-chips-for-beijing |
| k80 | 80,000 Hours | 2025-11-05 | Alternative argument | false | Helen Toner on the geopolitics of AI in China and the Middle East \| 80,000 Hours | https://80000hours.org/podcast/episodes/helen-toner-ai-policy-washington-dc/ |
| ari | Americans for Responsible Innovation | 2025-10-31 | Signed as an organization | true | Organization letter | https://ari.us/wp-content/uploads/2025/10/Thank-You-Letter-to-the-President-on-B30A-Exports.pdf |
| ari | Americans for Responsible Innovation | 2025-10-29 | Own publication | true | MEMORANDUM | https://ari.us/wp-content/uploads/2025/10/Memorandum_-B30-Threatens-to-Erase-US-Compute-Lead-10-29-25.pdf |
| ifp | Institute for Progress | 2025-10-25 | Own publication | true | Should the US Sell Blackwell Chips to China? \| IFP | https://ifp.org/the-b30a-decision/ |
| cnas | Center for a New American Security (CNAS) | 2025-09-24 | Repost | true | To Win the AI Race, Bolster Export Control Enforcement with Intelligence \| CNAS | https://www.cnas.org/publications/commentary/to-win-the-ai-race-bolster-export-control-enforcement-with-intelligence |
| fai | Foundation for American Innovation | 2025-09-17 | Repost | true | Trump’s Misguided Chips Deal With China \| The Foundation for American Innovation | https://www.thefai.org/posts/trump-s-misguided-chips-deal-with-china |
| fai | Foundation for American Innovation | 2025-09-11 | Repost | true | Nvidia Is a National Security Risk \| The Foundation for American Innovation | https://www.thefai.org/posts/nvidia-is-a-national-security-risk |
| cnas | Center for a New American Security (CNAS) | 2025-09-03 | Repost | true | Selling AI Chips Won’t Keep China Hooked on U.S. Technology \| CNAS | https://www.cnas.org/publications/commentary/selling-ai-chips-wont-keep-china-hooked-on-u-s-technology |
| cnas | Center for a New American Security (CNAS) | 2025-08-15 | Alternative argument | false | America Should Rent, Not Sell, AI Chips to China \| CNAS | https://www.cnas.org/publications/commentary/america-should-rent-not-sell-ai-chips-to-china |
| ari | Americans for Responsible Innovation | 2025-08-11 | Own publication | true | THE CHIP SECURITY ACT | https://ari.us/wp-content/uploads/2025/08/One-Pager-The-Chip-Security-Act.pdf |
| cnas | Center for a New American Security (CNAS) | 2025-08-10 | Repost | true | Scrapping AI Export Controls Is Self-Defeating \| CNAS | https://www.cnas.org/publications/commentary/scrapping-ai-export-controls-is-self-defeating |
| ari | Americans for Responsible Innovation | 2025-08-07 | Signed as an organization | true | Organization letter | https://ari.us/wp-content/uploads/2025/08/Letter-to-Committee-Chairs-Convene-Nvidia-Chip-Diversion-Hearing.pdf |
| ari | Americans for Responsible Innovation | 2025-08-06 | Own publication | true | The Weakest Link: Strategic Inputs in U.S.-China AI Competition - Americans for Responsible Innovation | https://ari.us/policy-bytes/the-weakest-link-strategic-inputs-in-u-s-china-ai-competition/ |
| ari | Americans for Responsible Innovation | 2025-07-28 | Signed as an organization | true | Organization letter | https://ari.us/wp-content/uploads/2025/07/Letter-to-Secretary-Lutnick-on-H20-restrictions.pdf |
| ari | Americans for Responsible Innovation | 2025-07-24 | Own publication | true | Seven Key Features of Trump’s AI Plan - Americans for Responsible Innovation | https://ari.us/policy-bytes/seven-key-features-of-trumps-ai-plan/ |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2025-07-24 | Own publication | true | IAPS Researchers React: The US AI Action Plan — Institute for AI Policy and Strategy | https://www.iaps.ai/research/iaps-researchers-react-to-the-us-ai-action-plan |
| fai | Foundation for American Innovation | 2025-07-18 | Own publication | true | The Chip Security Act: A Bipartisan Solution to Chip Smuggling \| The Foundation for American Innovation | https://www.thefai.org/posts/the-chip-security-act-a-bipartisan-solution-to-chip-smuggling |
| cnas | Center for a New American Security (CNAS) | 2025-06-11 | Own publication | true | Countering AI Chip Smuggling Has Become a National Security Priority \| CNAS | https://www.cnas.org/publications/reports/countering-ai-chip-smuggling-has-become-a-national-security-priority |
| ari | Americans for Responsible Innovation | 2025-06-02 | Signed as an organization | true | Organization letter | https://ari.us/wp-content/uploads/2025/05/Letter-to-Commerce-BIS-on-Diffusion-Replacement.pdf |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2025-05-16 | Own publication | true | Location Verification for AI Chips — Institute for AI Policy and Strategy | https://www.iaps.ai/research/location-verification-for-ai-chips |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2025-05 | Own publication | true | May 2025 | https://www.iaps.ai/s/Comment-on-the-Bureau-of-Industry-and-Securitys-Framework-for-Artificial-Intelligence-Diffusion.pdf |
| ifp | Institute for Progress | 2025-04-22 | Own publication | true | What Lessons Should the US Learn From DeepSeek? \| IFP | https://ifp.org/what-lessons-should-the-u-s-learn-from-deepseek/ |
| ari | Americans for Responsible Innovation | 2025-04-16 | Own publication | true | ARI Applauds Decision to Restrict H20s - Americans for Responsible Innovation | https://ari.us/ari-applauds-decision-to-ban-h20s/ |
| ifp | Institute for Progress | 2025-04-15 | Own publication | true | The H20 Problem: Inference, Supercomputers, and US Export Control Gaps \| IFP | https://ifp.org/the-h20-problem/ |
| ari | Americans for Responsible Innovation | 2025-04-11 | Signed as an organization | true | Organization letter | https://ari.us/wp-content/uploads/2025/04/ARI-to-Commerce-Letter-Restrict-H20-Exports.pdf |
| ifp | Institute for Progress | 2025-03-17 | Own publication | true | An Action Plan for American Leadership in AI \| IFP | https://ifp.org/an-action-plan-for-american-leadership-in-ai/ |
| fai | Foundation for American Innovation | 2025-03-14 | Own publication | true | Developing an AI Action Plan \| The Foundation for American Innovation | https://www.thefai.org/posts/developing-an-ai-action-plan |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2025-03-14 | Own publication | true | Original publication | https://www.iaps.ai/s/IAPS-OSTP-RFI.pdf |
| fai | Foundation for American Innovation | 2025-01-30 | Own publication | true | DeepSeek’s Success Reinforces the Case for Export Controls \| The Foundation for American Innovation | https://www.thefai.org/posts/deepseek-s-success-reinforces-the-case-for-export-controls |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2024-05-31 | Own publication | true | Are Consumer GPUs a Problem for US Export Controls? — Institute for AI Policy and Strategy | https://www.iaps.ai/research/are-consumer-gpus-a-problem-for-us-export-controls |
| fai | Foundation for American Innovation | 2024-05-12 | Own publication | true | Supporting the Bureau of Industry and Security \| The Foundation for American Innovation | https://www.thefai.org/posts/supporting-the-bureau-of-industry-and-security |
| cnas | Center for a New American Security (CNAS) | 2024-01-08 | Alternative argument | false | Secure, Governable Chips \| CNAS | https://www.cnas.org/publications/reports/secure-governable-chips |
| govai | GovAI | 2023-12-15 | Alternative argument | false | Accessing Controlled AI Chips via | https://cdn.governance.ai/Accessing_Controlled_AI_Chips_via_Infrastructure-as-a-Service.pdf |
| cnas | Center for a New American Security (CNAS) | 2023-10-24 | Own publication | true | Preventing AI Chip Smuggling to China \| CNAS | https://www.cnas.org/publications/reports/preventing-ai-chip-smuggling-to-china |
| iaps | Institute for AI Policy and Strategy (IAPS) | 2023-10-04 | Own publication | true | AI chip smuggling into | https://www.iaps.ai/s/AI-chip-smuggling-into-China-final.pdf |
