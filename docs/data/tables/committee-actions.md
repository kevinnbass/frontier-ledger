# Bill and committee actions

Table `committee-actions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One committee action on one named bill in the 119th Congress.

- Rows: 59
- CSV: [committee-actions.csv](committee-actions.csv)
- Key: `bill_key`, `committee`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| committee | panels | code | 59 | 0 |
| bill_key | chip-bills | bill_key | 9 | 50 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bill_key | id | The bill's key, Congress number then type and number (119-hr3447). |
| bill | string | Bill number, such as H.R. 3447. |
| committee | id | Code of the committee that took the action, such as FA00. |
| action | string | Kind of committee action as the study labels it, such as primary referral or original measure. |
| wording | string | The action's wording as recorded, where the study keeps it. |

## Rows

All 59 rows.

| bill_key | bill | committee | action | wording |
| --- | --- | --- | --- | --- |
| 119-hr1 | H.R. 1 | BU00 | original measure (the committee reported it) | The House Committee on the Budget reported an original measure, H. Rept. 119-106, by Mr. Arrington. |
| 119-hr3447 | H.R. 3447 | FA00 | primary referral | Referred to the House Committee on Foreign Affairs. |
| 119-hr4776 | H.R. 4776 | SSEV | referred on arrival in the other chamber | Received in the Senate and Read twice and referred to the Committee on Environment and Public Works. |
| 119-hr4776 | H.R. 4776 | II00 | primary referral | Referred to the House Committee on Natural Resources. |
| 119-hr5360 | H.R. 5360 | IF00 | primary referral | Referred to the House Committee on Energy and Commerce. |
| 119-hr5360 | H.R. 5360 | apr-HSIF17 | subcommittee referral | Referred to the Subcommittee on Commerce, Manufacturing, and Trade. |
| 119-hr5885 | H.R. 5885 | FA00 | primary referral | Referred to the House Committee on Foreign Affairs. |
| 119-hr6875 | H.R. 6875 | FA00 | primary referral | Referred to the House Committee on Foreign Affairs. |
| 119-hr7688 | H.R. 7688 | BA00 | primary referral | Referred to the House Committee on Financial Services. |
| 119-hr7757 | H.R. 7757 | SSCM | referred on arrival in the other chamber | Received in the Senate and Read twice and referred to the Committee on Commerce, Science, and Transportation. |
| 119-hr7757 | H.R. 7757 | JU00 | referred in addition | Referred to the Committee on Energy and Commerce, and in addition to the Committee on the Judiciary, for a period to be subsequently determined by the Speaker, in each case for consideration of such provisions as fall within the jurisdiction of the committee concerned. |
| 119-hr7757 | H.R. 7757 | IF00 | primary referral | Referred to the Committee on Energy and Commerce, and in addition to the Committee on the Judiciary, for a period to be subsequently determined by the Speaker, in each case for consideration of such provisions as fall within the jurisdiction of the committee concerned. |
| 119-hr8170 | H.R. 8170 | FA00 | primary referral | Referred to the House Committee on Foreign Affairs. |
| 119-hr8800 | H.R. 8800 | GO00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | IG00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | AP00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | VR00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | WM00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | SM00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | JU00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | ED00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | HM00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | IF00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | II00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | SY00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | PW00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | BU00 | exchange of letters (no referral printed) |  |
| 119-hr8800 | H.R. 8800 | AS00 | primary referral | Referred to the House Committee on Armed Services. |
| 119-hr9340 | H.R. 9340 | IF00 | primary referral | Referred to the House Committee on Energy and Commerce. |
| 119-hr9340 | H.R. 9340 | apr-HSIF03 | subcommittee referral | Referred to the Subcommittee on Energy. |
| 119-hr9925 | H.R. 9925 | SY00 | referred in addition | Referred to the Committee on Energy and Commerce, and in addition to the Committee on Science, Space, and Technology, for a period to be subsequently determined by the Speaker, in each case for consideration of such provisions as fall within the jurisdiction of the committee concerned. |
| 119-hr9925 | H.R. 9925 | IF00 | primary referral | Referred to the Committee on Energy and Commerce, and in addition to the Committee on Science, Space, and Technology, for a period to be subsequently determined by the Speaker, in each case for consideration of such provisions as fall within the jurisdiction of the committee concerned. |
| 119-s1071 | S. 1071 | AS00 | other activity (no referral printed) |  |
| 119-s1071 | S. 1071 | SSVA | primary referral | Read twice and referred to the Committee on Veterans' Affairs. |
| 119-s1705 | S. 1705 | SSBK | primary referral | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. |
| 119-s1748 | S. 1748 | SSCM | primary referral | Read twice and referred to the Committee on Commerce, Science, and Transportation. (Sponsor introductory remarks on measure: CR S2929-2930) |
| 119-s2296 | S. 2296 | SSAS | original measure (the committee reported it) | Committee on Armed Services. Original measure reported to Senate by Senator Wicker. With written report No. 119-39. |
| 119-s2296 | S. 2296 | apr-SSAS17 | other activity (no referral printed) |  |
| 119-s2296 | S. 2296 | apr-SSAS21 | other activity (no referral printed) |  |
| 119-s2296 | S. 2296 | apr-SSAS20 | other activity (no referral printed) |  |
| 119-s2296 | S. 2296 | apr-SSAS15 | other activity (no referral printed) |  |
| 119-s3062 | S. 3062 | SSJU | primary referral | Read twice and referred to the Committee on the Judiciary. |
| 119-s3108 | S. 3108 | SSHR | primary referral | Read twice and referred to the Committee on Health, Education, Labor, and Pensions. |
| 119-s3150 | S. 3150 | SSBK | primary referral | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. |
| 119-s3741 | S. 3741 | SSCM | primary referral | Read twice and referred to the Committee on Commerce, Science, and Transportation. |
| 119-s4046 | S. 4046 | SSCM | primary referral | Read twice and referred to the Committee on Commerce, Science, and Transportation. |
| 119-s4281 | S. 4281 | SSBK | primary referral | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. |
| 119-s4456 | S. 4456 | SSBK | primary referral | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. |
| 119-s4476 | S. 4476 | SSHR | primary referral | Read twice and referred to the Committee on Health, Education, Labor, and Pensions. |
| 119-s4615 | S. 4615 | SLIN | original measure (the committee reported it) | Select Committee on Intelligence. Original measure reported to Senate by Senator Cotton. Without written report. |
| 119-s4656 | S. 4656 | SSAS | primary referral | Read twice and referred to the Committee on Armed Services. |
| 119-s4707 | S. 4707 | SSAS | primary referral | Read twice and referred to the Committee on Armed Services. |
| 119-s4728 | S. 4728 | SSGA | primary referral | Read twice and referred to the Committee on Homeland Security and Governmental Affairs. |
| 119-s4784 | S. 4784 | SSAS | original measure (the committee reported it) | Committee on Armed Services. Original measure reported to Senate by Senator Wicker. With written report No. 119-127. |
| 119-s5028 | S. 5028 | SSEG | primary referral | Read twice and referred to the Committee on Energy and Natural Resources. |
| 119-s5051 | S. 5051 | SSCM | primary referral | Read twice and referred to the Committee on Commerce, Science, and Transportation. |
| 119-s5061 | S. 5061 | SSCM | primary referral | Read twice and referred to the Committee on Commerce, Science, and Transportation. |
| 119-s5105 | S. 5105 | SSJU | primary referral | Read twice and referred to the Committee on the Judiciary. |
| 119-s5252 | S. 5252 | SSBK | primary referral | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. |
