# Services in the WISeR guide

Table `wiser-services` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One service category in section 6.2 of the provider guide, including delayed items.

Note: These are groups of selected services. Indications, procedure codes, local rules and exemptions apply.

- Rows: 15
- CSV: [wiser-services.csv](wiser-services.csv)
- Key: `item`
- Shown on the site at: `#/analysis/medicares-ai-assisted-review`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| item | id | Number in the guide. |
| service | string | Plain name of service. |
| scope | string | Listed for review or expressly delayed. |
| in_audit | string | Whether in the first accuracy audit. |
| coverage | string | Medicare coverage determination numbers. NCD is national and L identifies local decisions. |
| paper_name | string | Service description before the first parenthesis in the guide. |
| limitation | string | Scope limit or timing. |
| source_url | url | Provider guide at the service list. |

## Rows

All 15 rows.

| item | service | scope | in_audit | coverage | paper_name | limitation | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Washing or cleaning the knee joint for osteoarthritis | Listed | yes | NCD 150.9 | Arthroscopic Lavage and Arthroscopic Debridement for the Osteoarthritic Knee | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 2 | Creating lesions in nerve tracts | Listed | yes | NCD 160.1 | Induced Lesions of Nerve Tracts | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 3 | Vagus nerve stimulation | Listed | no | NCD 160.18 | Vagus Nerve Stimulation | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 4 | Phrenic nerve stimulators | Listed | no | NCD 160.19 | Phrenic Nerve Stimulators | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 5 | Electrical nerve stimulators | Listed | no | NCD 160.7 | Electrical Nerve Stimulators | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 6 | Incontinence control devices | Listed | no | NCD 230.10 | Incontinence Control Devices | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 7 | Sacral nerve stimulators for urinary incontinence | Listed | no | NCD 230.18 | Sacral Nerve Stimulators for Urinary Incontinence | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 8 | Diagnosis and treatment of impotence | Listed | no | NCD 230.4 | Diagnosis and Treatment of Impotence | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 9 | Reinforcing a vertebra after a compression fracture | Listed | yes | L34228, L38201, L35130 | Percutaneous Vertebral Augmentation for Vertebral Compression Fracture | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 10 | Epidural steroid injections for pain | Listed | yes | L39015, L39240, L36920 | Epidural Steroid Injections for Pain Management | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 11 | Neck vertebra fusion | Listed | no | L39741, L39758, L39793 | Cervical Fusion | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 12 | Nerve stimulation for obstructive sleep apnea | Listed | no | L38307, L38310, L38385 | Hypoglossal Nerve Stimulation for Obstructive Sleep Apnea | Selected codes and indications apply. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 13 | Skin and tissue substitutes for lower limb wounds | Listed | no | L35041, L36690 | Application of Bioengineered Skin Substitutes to Lower Extremity Chronic Non-Healing Wounds | No advance review of skin substitutes in Arizona or Washington. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 14 | Deep brain stimulation | Delayed | no | NCD 160.24 | Deep Brain Stimulation | Implementation deferred in this guide. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
| 15 | Image-guided lower back decompression for spinal stenosis | Delayed | no | NCD 150.13 | Percutaneous Image-Guided Lumbar Decompression for Spinal Stenosis | Implementation deferred in this guide. | https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf#page=25 |
