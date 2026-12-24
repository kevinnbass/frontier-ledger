# Committee assignments

Table `seats` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One listed seat on one panel's roster, with its matched member and whether it is counted.

Note: Only seats marked counted=true enter the published panel totals.

- Rows: 5190
- CSV: [seats.csv](seats.csv)
- Key: `date`, `committee`, `name_as_listed`
- Shown on the site at: `#/committees`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| committee | panels | code | 5190 | 0 |
| member_id | members | bioguide | 5084 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| date | date | Date of the roster the seat was read from. |
| committee | id | Code of the panel; joins panels.code. |
| panel | string | Name of the panel. |
| chamber | string | House, Senate or Joint. |
| title | string | Title listed for the seat, such as Chair or Ranking Member. |
| name_as_listed | string | The name as the roster lists it. |
| source_id | id | The member identifier the roster gives, where it gives one. |
| member_id | id | Bioguide ID of the matched member; joins members.bioguide. |
| member | string | Name of the matched member. |
| counted | boolean | Whether the seat enters the published panel totals (true) or is set aside. |
| reason | string | Why a seat is set aside: ex officio, delegate or resident commissioner, outside the main roster, or unmatched name on a joint panel. |
| roster | url | Address of the roster row or page the seat was read from. |

## Rows

First 20 of 5190 rows. The whole table is the CSV.

| date | committee | panel | chamber | title | name_as_listed | source_id | member_id | member | counted | reason | roster |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-07 | AG00 | Committee on Agriculture | House | Chair | Glenn Thompson | T000467 | T000467 | Glenn Thompson | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L2 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Frank D. Lucas | L000491 | L000491 | Frank D. Lucas | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L3 |
| 2026-12-07 | AG00 | Committee on Agriculture | House | Vice Chair | Austin Scott | S001189 | S001189 | Austin Scott | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L4 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Eric A. "Rick" Crawford | C001087 | C001087 | Eric A. "Rick" Crawford | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L5 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Scott DesJarlais | D000616 | D000616 | Scott DesJarlais | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L6 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | David Rouzer | R000603 | R000603 | David Rouzer | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L7 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Trent Kelly | K000388 | K000388 | Trent Kelly | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L8 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Don Bacon | B001298 | B001298 | Don Bacon | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L9 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Mike Bost | B001295 | B001295 | Mike Bost | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L10 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Dusty Johnson | J000301 | J000301 | Dusty Johnson | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L11 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | James R. Baird | B001307 | B001307 | James R. Baird | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L12 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Tracey Mann | M000871 | M000871 | Tracey Mann | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L13 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Randy Feenstra | F000446 | F000446 | Randy Feenstra | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L14 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Mary E. Miller | M001211 | M001211 | Mary E. Miller | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L15 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Barry Moore | M001212 | M001212 | Barry Moore | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L16 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Kat Cammack | C001039 | C001039 | Kat Cammack | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L17 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Brad Finstad | F000475 | F000475 | Brad Finstad | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L18 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | John W. Rose | R000612 | R000612 | John W. Rose | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L19 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Ronny Jackson | J000304 | J000304 | Ronny Jackson | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L20 |
| 2026-12-07 | AG00 | Committee on Agriculture | House |  | Monica De La Cruz | D000594 | D000594 | Monica De La Cruz | true |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/committees/MA1-all-committees/seats.tsv#L21 |
