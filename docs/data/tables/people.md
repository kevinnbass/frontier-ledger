# People

Table `people` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One person named in the site's tables on Anthropic, the government, the funder, the testing groups, lobbying, staff and the letter.

- Rows: 215
- CSV: [people.csv](people.csv)
- Key: `person_id`
- Shown on the site at: `#/people`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| person_id | id | The site's key for the person; joins people-roles.person_id. |
| person | string | The person's name. |
| parts | list | Parts of the site the person appears in, separated by semicolons. |
| number_of_parts | integer | Number of those parts. |
| where | list | Organizations where the person holds or held roles, separated by semicolons. |
| tables | list | Keys of the site's internal lists that name the person (such as officials, staff, circle, both, lobbyists, donors, signers), separated by semicolons; they are not export table names. |
| lobbyist_ids | list | Lobbying disclosure IDs of the person, separated by semicolons. |
| donor_keys | list | Donor keys of the person in the contributions ledger, separated by semicolons. |
| page | string | Site address of the person's page, from #/. |

## Rows

All 215 rows.

| person_id | person | parts | number_of_parts | where | tables | lobbyist_ids | donor_keys | page |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| jeffrey-bleich | Jeffrey Bleich | Anthropic; Government; Testing groups; Groups linked to grant awards; Campaign gifts | 5 | Anthropic; U.S. government; RAND Corporation | circle; bridge; donors |  | e-bleich-jeffrey | #/person/jeffrey-bleich |
| paul-christiano | Paul Christiano | Anthropic; Government; Coefficient Giving; Testing groups; Groups linked to grant awards | 5 | Anthropic; U.S. government; US CAISI; Coefficient Giving; UK AI Security Institute; ARC; METR; Redwood Research; OpenAI Foundation | circle; officials; ties; trustees; both; bridge |  |  | #/person/paul-christiano |
| sihao-huang | Sihao Huang | Anthropic; Government; Testing groups; Groups linked to grant awards; Campaign gifts | 5 | Anthropic; U.S. government; RAND Corporation | circle; bridge; donors |  | e-huang-sihao | #/person/sihao-huang |
| james-baker | James Baker | Anthropic; Government; Testing groups; Groups linked to grant awards | 4 | Anthropic; U.S. government; RAND Corporation | circle; bridge |  |  | #/person/james-baker |
| bilva-chandra | Bilva Chandra | Anthropic; Government; Testing groups; Groups linked to grant awards | 4 | Anthropic; U.S. government; US CAISI; RAND Corporation | circle; both |  |  | #/person/bilva-chandra |
| lisa-e-gordon-hagerty | Lisa E. Gordon-Hagerty | Anthropic; Government; Testing groups; Groups linked to grant awards | 4 | Anthropic; U.S. government; RAND Corporation | circle; council; bridge |  |  | #/person/lisa-e-gordon-hagerty |
| holden-karnofsky | Holden Karnofsky | Anthropic; Coefficient Giving; Testing groups; Groups linked to grant awards | 4 | Anthropic; Coefficient Giving; ARC; METR; Redwood Research | ties; both |  |  | #/person/holden-karnofsky |
| jason-matheny | Jason Matheny | Anthropic; Government; Testing groups; Groups linked to grant awards | 4 | Anthropic; U.S. government; RAND Corporation; CSET | circle; trustees; both; bridge |  |  | #/person/jason-matheny |
| michael-sellitto | Michael Sellitto | Anthropic; Government; Groups linked to grant awards; Campaign gifts | 4 | Anthropic; U.S. government; Center for a New American Security (CNAS) | circle; bridge; donors |  | e-sellitto-michael | #/person/michael-sellitto |
| jacobus-vreeburg | Jacobus Vreeburg | Government; Lobbying; Congress staff; Campaign gifts | 4 | Fierce Government Relations | circle; lobbyists; staff; donors | 152778 | l-152778 | #/person/jacobus-vreeburg |
| leslie-zelenko | Leslie Zelenko | Government; Lobbying; Congress staff; Campaign gifts | 4 | Kountoupes Denham Carr & Reid, LLC | circle; lobbyists; staff; donors | 144880 | l-144880 | #/person/leslie-zelenko |
| daniel-ziegler | Daniel Ziegler | Anthropic; Testing groups; Groups linked to grant awards; Campaign gifts | 4 | Anthropic; METR; Redwood Research | both; donors |  | e-ziegler-daniel | #/person/daniel-ziegler |
| austin-agrella | Austin Agrella | Government; Lobbying; Campaign gifts | 3 | Aquia Group Inc. | circle; lobbyists; donors | 145627 | l-145627 | #/person/austin-agrella |
| daniela-amodei | Daniela Amodei | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; Epoch AI | both |  |  | #/person/daniela-amodei |
| dario-amodei | Dario Amodei | Anthropic; Government; Coefficient Giving | 3 | Anthropic; U.S. government; Coefficient Giving | circle; ties |  |  | #/person/dario-amodei |
| nick-beckstead | Nick Beckstead | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; Center for AI Safety | both |  |  | #/person/nick-beckstead |
| ryan-berger | Ryan Berger | Lobbying; Congress staff; Campaign gifts | 3 | Navigators Global LLC (formerly DC Navigators, LLC) | lobbyists; staff; donors | 70436 | l-70436 | #/person/ryan-berger |
| william-kirk-blalock | William Kirk Blalock | Government; Lobbying; Campaign gifts | 3 | U.S. government; Fierce Government Relations | circle; lobbyists; donors | 62605 | l-62605 | #/person/william-kirk-blalock |
| arianna-bosio | Arianna Bosio | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; GovAI | both |  |  | #/person/arianna-bosio |
| ben-buchanan | Ben Buchanan | Anthropic; Government; Groups linked to grant awards | 3 | Anthropic; U.S. government; CSET; Center for a New American Security (CNAS); The Wilson Center; Johns Hopkins University; Endgame | circle; officials; bridge |  |  | #/person/ben-buchanan |
| sarah-rogers-burke | Sarah Rogers Burke | Lobbying; Congress staff; Campaign gifts | 3 | Aquia Group Inc. | lobbyists; staff; donors | 151193 | l-151193 | #/person/sarah-rogers-burke |
| collin-burns | Collin Burns | Anthropic; Government; Testing groups | 3 | Anthropic; U.S. government; US CAISI | circle; both |  |  | #/person/collin-burns |
| kirsten-chadwick | Kirsten Chadwick | Government; Lobbying; Campaign gifts | 3 | U.S. government; Fierce Government Relations | circle; lobbyists; donors | 61343 | l-61343 | #/person/kirsten-chadwick |
| michael-chappell | Michael Chappell | Lobbying; Congress staff; Campaign gifts | 3 | Fierce Government Relations | lobbyists; staff; donors | 62662 | l-62662 | #/person/michael-chappell |
| tarun-chhabra | Tarun Chhabra | Anthropic; Government; Groups linked to grant awards | 3 | Anthropic; U.S. government; CSET; Hoover Institution | circle; officials; bridge |  |  | #/person/tarun-chhabra |
| stephen-clare | Stephen Clare | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; GovAI | both |  |  | #/person/stephen-clare |
| jack-clark | Jack Clark | Anthropic; Government; Groups linked to grant awards | 3 | Anthropic; U.S. government; CSET | circle; bridge |  |  | #/person/jack-clark |
| patrick-clifton | Patrick Clifton | Government; Lobbying; Campaign gifts | 3 | Fierce Government Relations | circle; lobbyists; donors | 150286 | l-150286 | #/person/patrick-clifton |
| david-s-cohen | David S. Cohen | Anthropic; Government; Groups linked to grant awards | 3 | Anthropic; U.S. government; Center for a New American Security (CNAS) | circle; council; bridge |  |  | #/person/david-s-cohen |
| arthur-conmy | Arthur Conmy | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; Redwood Research | both |  |  | #/person/arthur-conmy |
| ajeya-cotra | Ajeya Cotra | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; Epoch AI; GovAI; METR; Redwood Research | both |  |  | #/person/ajeya-cotra |
| christopher-c-cox | Christopher C. Cox | Government; Lobbying; Campaign gifts | 3 | Navigators Global LLC (formerly DC Navigators, LLC) | circle; lobbyists; donors | 32310 | l-32310 | #/person/christopher-c-cox |
| tino-cuellar | Tino Cuéllar | Anthropic; Government; Groups linked to grant awards | 3 | Anthropic; U.S. government; Carnegie Endowment for International Peace | circle; trustees; bridge |  |  | #/person/tino-cuellar |
| tom-davidson | Tom Davidson | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; UK AI Security Institute; Epoch AI | both |  |  | #/person/tom-davidson |
| daniel-dewey | Daniel Dewey | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; ARC | both |  |  | #/person/daniel-dewey |
| david-duvenaud | David Duvenaud | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; AVERI; Apollo Research | both |  |  | #/person/david-duvenaud |
| scott-emmons | Scott Emmons | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; FAR.AI | both |  |  | #/person/scott-emmons |
| lukas-finnveden | Lukas Finnveden | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; Redwood Research | both |  |  | #/person/lukas-finnveden |
| richard-fontaine | Richard Fontaine | Anthropic; Government; Groups linked to grant awards | 3 | Anthropic; U.S. government; Center for a New American Security (CNAS) | circle; council; trustees; bridge |  |  | #/person/richard-fontaine |
| ryan-fugate | Ryan Fugate | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; GovAI | both |  |  | #/person/ryan-fugate |
| ben-goldhaber | Ben Goldhaber | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; FAR.AI | both |  |  | #/person/ben-goldhaber |
| sarah-heck | Sarah Heck | Anthropic; Government; Campaign gifts | 3 | Anthropic; U.S. government | circle; donors |  | e-heck-sarah | #/person/sarah-heck |
| josh-hodges | Josh Hodges | Anthropic; Government; Congress staff | 3 | Anthropic; U.S. government | circle; council; staff |  |  | #/person/josh-hodges |
| michael-hsu | Michael Hsu | Anthropic; Government; Testing groups | 3 | Anthropic; U.S. government; MLCommons | circle; both |  |  | #/person/michael-hsu |
| nathan-hu | Nathan Hu | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; Redwood Research | both |  |  | #/person/nathan-hu |
| josh-jacobson | Josh Jacobson | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; METR; FAR.AI | both |  |  | #/person/josh-jacobson |
| isabel-juniewicz | Isabel Juniewicz | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; Epoch AI | both |  |  | #/person/isabel-juniewicz |
| elizabeth-kelly | Elizabeth Kelly | Anthropic; Government; Testing groups | 3 | Anthropic; U.S. government; US CAISI | circle; officials; both |  |  | #/person/elizabeth-kelly |
| mj-kenny | MJ Kenny | Lobbying; Congress staff; Campaign gifts | 3 | Kountoupes Denham Carr & Reid, LLC | lobbyists; staff; donors | 70770 | l-70770 | #/person/mj-kenny |
| christopher-kirchhoff | Christopher Kirchhoff | Anthropic; Government; Testing groups | 3 | Anthropic; U.S. government; Scale AI / SEAL | circle; both |  |  | #/person/christopher-kirchhoff |
| jason-koeller | Jason Koeller | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; FAR.AI | both |  |  | #/person/jason-koeller |
| tomasz-korbak | Tomasz Korbak | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; UK AI Security Institute; FAR.AI | both |  |  | #/person/tomasz-korbak |
| anton-korinek | Anton Korinek | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; GovAI | both |  |  | #/person/anton-korinek |
| mike-kuiken | Mike Kuiken | Anthropic; Government; Congress staff | 3 | Anthropic; U.S. government | council; staff |  |  | #/person/mike-kuiken |
| rune-kvist | Rune Kvist | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; AIUC; Center for AI Safety | both |  |  | #/person/rune-kvist |
| jeffrey-ladish | Jeffrey Ladish | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; Palisade Research | both |  |  | #/person/jeffrey-ladish |
| chris-liddell | Chris Liddell | Anthropic; Government; Campaign gifts | 3 | Anthropic; U.S. government | circle; donors |  | e-liddell-christopher | #/person/chris-liddell |
| kamile-lukosiute | Kamile Lukosiute | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; EU AI Office; GovAI | both |  |  | #/person/kamile-lukosiute |
| justin-maturo | Justin Maturo | Government; Lobbying; Congress staff | 3 | In-house at Anthropic | circle; lobbyists; staff | 153792 |  | #/person/justin-maturo |
| jake-mendel | Jake Mendel | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; Apollo Research | both |  |  | #/person/jake-mendel |
| benjamin-merkel | Benjamin Merkel | Government; Lobbying; Congress staff | 3 | In-house at Anthropic | circle; lobbyists; staff | 153791 |  | #/person/benjamin-merkel |
| holli-pandol | Holli Pandol | Government; Lobbying; Congress staff | 3 | In-house at Anthropic | circle; lobbyists; staff | 155733 |  | #/person/holli-pandol |
| david-paul-peluso | David Paul Peluso | Lobbying; Congress staff; Campaign gifts | 3 | Kountoupes Denham Carr & Reid, LLC | lobbyists; staff; donors | 65235 | l-65235 | #/person/david-paul-peluso |
| ethan-perez | Ethan Perez | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; FAR.AI | both |  |  | #/person/ethan-perez |
| jared-kersey-powell | Jared Kersey Powell | Lobbying; Congress staff; Campaign gifts | 3 | In-house at Anthropic | lobbyists; staff; donors | 151129 | l-151129 | #/person/jared-kersey-powell |
| luca-righetti | Luca Righetti | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; GovAI; METR | both |  |  | #/person/luca-righetti |
| zach-robinson | Zach Robinson | Anthropic; Coefficient Giving; Groups linked to grant awards | 3 | Anthropic; Coefficient Giving; Centre for Effective Altruism; Effective Ventures | ties; trustees |  |  | #/person/zach-robinson |
| fabien-roger | Fabien Roger | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; CeSIA; Redwood Research; SaferAI | both |  |  | #/person/fabien-roger |
| anne-le-roux | Anne le Roux | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; GovAI | both |  |  | #/person/anne-le-roux |
| kshitij-sachan | Kshitij Sachan | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; Redwood Research | both |  |  | #/person/kshitij-sachan |
| chan-jun-shern | Chan Jun Shern | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; Center for AI Safety | both |  |  | #/person/chan-jun-shern |
| jacob-steinhardt | Jacob Steinhardt | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; FAR.AI; Transluce | both |  |  | #/person/jacob-steinhardt |
| bhuvana-sudarshan | Bhuvana Sudarshan | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; GovAI | both |  |  | #/person/bhuvana-sudarshan |
| alex-tamkin | Alex Tamkin | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; FAR.AI | both |  |  | #/person/alex-tamkin |
| helen-toner | Helen Toner | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; GovAI | both |  |  | #/person/helen-toner |
| carlos-trujillo | Carlos Trujillo | Government; Lobbying; Campaign gifts | 3 | Continental Strategy, LLC | circle; lobbyists; donors | 114736 | l-114736 | #/person/carlos-trujillo |
| nevan-wichers | Nevan Wichers | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; Apollo Research | both |  |  | #/person/nevan-wichers |
| jeff-wu | Jeff Wu | Anthropic; Testing groups; Groups linked to grant awards | 3 | Anthropic; AVERI | both |  |  | #/person/jeff-wu |
| claire-zabel | Claire Zabel | Coefficient Giving; Testing groups; Groups linked to grant awards | 3 | Coefficient Giving; Redwood Research | both |  |  | #/person/claire-zabel |
| rachel-appleton | Rachel Appleton | Government; Lobbying | 2 | In-house at Anthropic | circle; lobbyists | 145616 |  | #/person/rachel-appleton |
| kanika-bahl | Kanika Bahl | Anthropic; Groups linked to grant awards | 2 | Anthropic; Evidence Action | trustees |  |  | #/person/kanika-bahl |
| brian-ballard | Brian Ballard | Lobbying; Campaign gifts | 2 | Ballard Partners | lobbyists; donors | 65360 | l-65360 | #/person/brian-ballard |
| rebecca-baron | Rebecca Baron | Coefficient Giving; Testing groups | 2 | Coefficient Giving; METR | both |  |  | #/person/rebecca-baron |
| joe-benton | Joe Benton | Anthropic; Testing groups | 2 | Anthropic; UK AI Security Institute; METR | both |  |  | #/person/joe-benton |
| ben-bernanke | Ben Bernanke | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/ben-bernanke |
| jed-nicholas-bhuta | Jed Nicholas Bhuta | Lobbying; Campaign gifts | 2 | TOWER 19 | lobbyists; donors | 96834 | l-96834 | #/person/jed-nicholas-bhuta |
| roy-blunt | Roy Blunt | Anthropic; Government | 2 | Anthropic; U.S. government | council |  |  | #/person/roy-blunt |
| stoney-burke | Stoney Burke | Lobbying; Campaign gifts | 2 | Aquia Group Inc. | lobbyists; donors | 69148 | l-69148 | #/person/stoney-burke |
| paul-calkins-jr | Paul Calkins Jr. | Lobbying; Campaign gifts | 2 | Continental Strategy, LLC | lobbyists; donors | 150036 | l-150036 | #/person/paul-calkins-jr |
| joe-carlsmith | Joe Carlsmith | Anthropic; Coefficient Giving | 2 | Anthropic; Coefficient Giving | ties |  |  | #/person/joe-carlsmith |
| brad-carson | Brad Carson | Groups linked to grant awards; Letters | 2 | Americans for Responsible Innovation | signers |  |  | #/person/brad-carson |
| james-carter | James Carter | Government; Lobbying | 2 | Navigators Global LLC (formerly DC Navigators, LLC) | circle; lobbyists | 152567 |  | #/person/james-carter |
| stuart-chapman | Stuart Chapman | Lobbying; Campaign gifts | 2 | Thorn Run Partners | lobbyists; donors | 64036 | l-64036 | #/person/stuart-chapman |
| matt-clifford | Matt Clifford | Anthropic; Testing groups | 2 | Anthropic; UK AI Security Institute | both |  |  | #/person/matt-clifford |
| mary-croghan | Mary Croghan | Government; Lobbying | 2 | In-house at Anthropic | circle; lobbyists | 149822 |  | #/person/mary-croghan |
| ryan-dattilo | Ryan Dattilo | Lobbying; Campaign gifts | 2 | Aquia Group Inc. | lobbyists; donors | 142229 | l-142229 | #/person/ryan-dattilo |
| lori-denham | Lori Denham | Lobbying; Campaign gifts | 2 | Kountoupes Denham Carr & Reid, LLC | lobbyists; donors | 45200 | l-45200 | #/person/lori-denham |
| jasmine-dhaliwal | Jasmine Dhaliwal | Coefficient Giving; Testing groups | 2 | Coefficient Giving; METR | both |  |  | #/person/jasmine-dhaliwal |
| esin-durmus | Esin Durmus | Anthropic; Testing groups | 2 | Anthropic; Stanford NLP | both |  |  | #/person/esin-durmus |
| caroline-farr | Caroline Farr | Government; Lobbying | 2 | Continental Strategy, LLC | circle; lobbyists | 154391 |  | #/person/caroline-farr |
| steven-feng | Steven Feng | Anthropic; Testing groups | 2 | Anthropic; Stanford NLP | both |  |  | #/person/steven-feng |
| bryan-p-fenton | Bryan P. Fenton | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/bryan-p-fenton |
| quentin-feuillademontixi | Quentin Feuillade–Montixi | Anthropic; Testing groups | 2 | Anthropic; METR; MLCommons | both |  |  | #/person/quentin-feuillademontixi |
| christopher-fonzone | Christopher Fonzone | Anthropic; Government | 2 | Anthropic; U.S. government | circle; council |  |  | #/person/christopher-fonzone |
| kai-fronsdal | Kai Fronsdal | Anthropic; Testing groups | 2 | Anthropic; Meridian Labs | both |  |  | #/person/kai-fronsdal |
| leah-harrelson-graham | Leah Harrelson Graham | Government; Lobbying | 2 | In-house at Anthropic | circle; lobbyists | 151130 |  | #/person/leah-harrelson-graham |
| logan-graham | Logan Graham | Anthropic; Testing groups | 2 | Anthropic; Collective Intelligence Project | both |  |  | #/person/logan-graham |
| samuel-hammond | Samuel Hammond | Groups linked to grant awards; Letters | 2 | Foundation for American Innovation | signers |  |  | #/person/samuel-hammond |
| peter-hase | Peter Hase | Anthropic; Testing groups | 2 | Anthropic; Stanford NLP | both |  |  | #/person/peter-hase |
| adam-hechavarria | Adam Hechavarria | Lobbying; Congress staff | 2 | Kountoupes Denham Carr & Reid, LLC | lobbyists; staff | 72966 |  | #/person/adam-hechavarria |
| jake-hemme | Jake Hemme | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/jake-hemme |
| austin-higginbotham | Austin Higginbotham | Lobbying; Congress staff | 2 | Aquia Group Inc. | lobbyists; staff | 153161 |  | #/person/austin-higginbotham |
| heather-higginbottom | Heather Higginbottom | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/heather-higginbottom |
| zoe-hitzig | Zoe Hitzig | Anthropic; Testing groups | 2 | Anthropic; Collective Intelligence Project | both |  |  | #/person/zoe-hitzig |
| ariel-horowitz | Ariel Horowitz | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/ariel-horowitz |
| jill-m-hruby | Jill M. Hruby | Anthropic; Government | 2 | Anthropic; U.S. government | circle; council |  |  | #/person/jill-m-hruby |
| saffron-huang | Saffron Huang | Anthropic; Testing groups | 2 | Anthropic; UK AI Security Institute; Collective Intelligence Project | both |  |  | #/person/saffron-huang |
| kate-hull | Kate Hull | Lobbying; Campaign gifts | 2 | Fierce Government Relations | lobbyists; donors | 61342 | l-61342 | #/person/kate-hull |
| brian-israel | Brian Israel | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/brian-israel |
| adrian-smith-jewett | Adrian Smith Jewett | Lobbying; Campaign gifts | 2 | Thorn Run Partners | lobbyists; donors | 154914 | l-154914 | #/person/adrian-smith-jewett |
| max-kaufmann | Max Kaufmann | Anthropic; Testing groups | 2 | Anthropic; UK AI Security Institute | both |  |  | #/person/max-kaufmann |
| andy-keiser | Andy Keiser | Lobbying; Campaign gifts | 2 | Navigators Global LLC (formerly DC Navigators, LLC) | lobbyists; donors | 65212 | l-65212 | #/person/andy-keiser |
| amaryllis-fox-kennedy | Amaryllis Fox Kennedy | Government; Lobbying | 2 | Ballard Partners | circle; lobbyists | 155100 |  | #/person/amaryllis-fox-kennedy |
| micah-ketchel | Micah Ketchel | Government; Lobbying | 2 | Ballard Partners | circle; lobbyists | 152173 |  | #/person/micah-ketchel |
| lisa-kountoupes | Lisa Kountoupes | Lobbying; Campaign gifts | 2 | Kountoupes Denham Carr & Reid, LLC | lobbyists; donors | 142331 | l-142331 | #/person/lisa-kountoupes |
| molly-kovite | Molly Kovite | Coefficient Giving; Testing groups | 2 | Coefficient Giving; METR | both |  |  | #/person/molly-kovite |
| jordan-a-lacrosse | Jordan A. Lacrosse | Lobbying; Campaign gifts | 2 | Avenue Solutions | lobbyists; donors | 63195 | l-63195 | #/person/jordan-a-lacrosse |
| belinda-z-li | Belinda Z. Li | Anthropic; Testing groups | 2 | Anthropic; Transluce | both |  |  | #/person/belinda-z-li |
| john-list | John List | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/john-list |
| shayne-longpre | Shayne Longpre | Anthropic; Testing groups | 2 | Anthropic; Stanford NLP | both |  |  | #/person/shayne-longpre |
| dave-luber | Dave Luber | Anthropic; Government | 2 | Anthropic; U.S. government | circle; council |  |  | #/person/dave-luber |
| sylvester-lukis | Sylvester Lukis | Lobbying; Campaign gifts | 2 | Ballard Partners | lobbyists; donors | 65365 | l-65365 | #/person/sylvester-lukis |
| laurens-van-der-maaten | Laurens van der Maaten | Anthropic; Testing groups | 2 | Anthropic; Haize Labs | both |  |  | #/person/laurens-van-der-maaten |
| ioana-marinescu | Ioana Marinescu | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/ioana-marinescu |
| alberto-enrique-martinez | Alberto Enrique Martinez | Lobbying; Campaign gifts | 2 | Continental Strategy, LLC | lobbyists; donors | 148927 | l-148927 | #/person/alberto-enrique-martinez |
| austin-scott-miller | Austin “Scott” Miller | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/austin-scott-miller |
| brianne-miller | Brianne Miller | Lobbying; Congress staff | 2 | In-house at Anthropic | lobbyists; staff | 155735 |  | #/person/brianne-miller |
| azalia-mirhoseini | Azalia Mirhoseini | Anthropic; Testing groups | 2 | Anthropic; Stanford NLP | both |  |  | #/person/azalia-mirhoseini |
| dustin-moskovitz | Dustin Moskovitz | Anthropic; Coefficient Giving | 2 | Anthropic; Coefficient Giving | ties |  |  | #/person/dustin-moskovitz |
| luke-muehlhauser | Luke Muehlhauser | Anthropic; Coefficient Giving | 2 | Anthropic; Coefficient Giving | ties |  |  | #/person/luke-muehlhauser |
| anne-neuberger | Anne Neuberger | Government; Groups linked to grant awards | 2 | U.S. government; Center for a New American Security (CNAS); Center for Strategic and International Studies; Andreessen Horowitz | officials; bridge |  |  | #/person/anne-neuberger |
| chris-olah | Chris Olah | Anthropic; Coefficient Giving | 2 | Anthropic; Coefficient Giving | ties |  |  | #/person/chris-olah |
| catherine-olsson | Catherine Olsson | Anthropic; Coefficient Giving | 2 | Anthropic; Coefficient Giving | ties |  |  | #/person/catherine-olsson |
| tomas-philipson | Tomas Philipson | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/tomas-philipson |
| morgan-plummer | Morgan Plummer | Groups linked to grant awards; Letters | 2 | Americans for Responsible Innovation | signers |  |  | #/person/morgan-plummer |
| matt-putz | Matt Putz | Coefficient Giving; Testing groups | 2 | Coefficient Giving; EU AI Office; METR | both |  |  | #/person/matt-putz |
| nitarshan-rajkumar | Nitarshan Rajkumar | Anthropic; Testing groups | 2 | Anthropic; UK AI Security Institute | both |  |  | #/person/nitarshan-rajkumar |
| benjamin-della-rocca | Benjamin Della Rocca | Anthropic; Government | 2 | Anthropic; U.S. government | circle; officials |  |  | #/person/benjamin-della-rocca |
| sarah-beatty-rogers | Sarah (Beatty) Rogers | Lobbying; Campaign gifts | 2 | Navigators Global LLC (formerly DC Navigators, LLC) | lobbyists; donors | 68975 | l-68975 | #/person/sarah-beatty-rogers |
| santi-ruiz | Santi Ruiz | Anthropic; Testing groups | 2 | Anthropic; Collective Intelligence Project | both |  |  | #/person/santi-ruiz |
| ed-saperia | Ed Saperia | Anthropic; Testing groups | 2 | Anthropic; Collective Intelligence Project | both |  |  | #/person/ed-saperia |
| kristina-schake | Kristina Schake | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/kristina-schake |
| andrew-scott | Andrew Scott | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/andrew-scott |
| neil-buddy-shah | Neil Buddy Shah | Anthropic; Groups linked to grant awards | 2 | Anthropic; Clinton Health Access Initiative | trustees |  |  | #/person/neil-buddy-shah |
| patrick-m-shanahan | Patrick M. Shanahan | Anthropic; Government | 2 | Anthropic; U.S. government | circle; council |  |  | #/person/patrick-m-shanahan |
| danyelle-solomon | Danyelle Solomon | Anthropic; Government | 2 | Anthropic; U.S. government | circle |  |  | #/person/danyelle-solomon |
| tracy-spicer | Tracy Spicer | Lobbying; Campaign gifts | 2 | Avenue Solutions | lobbyists; donors | 23462 | l-23462 | #/person/tracy-spicer |
| jake-steckler | Jake Steckler | Groups linked to grant awards; Letters | 2 | GovAI | signers |  |  | #/person/jake-steckler |
| jake-sullivan | Jake Sullivan | Government; Groups linked to grant awards | 2 | U.S. government; Carnegie Endowment for International Peace; Harvard Kennedy School | officials; bridge |  |  | #/person/jake-sullivan |
| amy-tejral | Amy Tejral | Lobbying; Campaign gifts | 2 | Avenue Solutions | lobbyists; donors | 10838 | l-10838 | #/person/amy-tejral |
| jon-tester | Jon Tester | Anthropic; Government | 2 | Anthropic; U.S. government | council |  |  | #/person/jon-tester |
| james-williams | James Williams | Lobbying; Congress staff | 2 | Fierce Government Relations | lobbyists; staff | 153955 |  | #/person/james-williams |
| sarthak-agrawal | Sarthak Agrawal | Congress staff | 1 |  | staff |  |  | #/person/sarthak-agrawal |
| victoria-anderson | Victoria Anderson | Congress staff | 1 |  | staff |  |  | #/person/victoria-anderson |
| jason-baker | Jason Baker | Letters | 1 | Encode | signers |  |  | #/person/jason-baker |
| lael-brainard | Lael Brainard | Government | 1 | U.S. government; Georgetown University | officials |  |  | #/person/lael-brainard |
| david-buckley | David Buckley | Letters | 1 | Central Intelligence Agency | signers |  |  | #/person/david-buckley |
| joel-burke | Joel Burke | Congress staff | 1 |  | staff |  |  | #/person/joel-burke |
| geoffrey-cain | Geoffrey Cain | Letters | 1 | Tech Integrity Project | signers |  |  | #/person/geoffrey-cain |
| doug-calidas | Doug Calidas | Congress staff | 1 |  | staff |  |  | #/person/doug-calidas |
| mara-campbell | Mara Campbell | Government | 1 | U.S. government | officials |  |  | #/person/mara-campbell |
| willy-chertman | Willy Chertman | Congress staff | 1 |  | staff |  |  | #/person/willy-chertman |
| anthony-cimino | Anthony Cimino | Lobbying | 1 | In-house at Anthropic | lobbyists | 153790 |  | #/person/anthony-cimino |
| christopher-davis | Christopher Davis | Government | 1 | U.S. government | officials |  |  | #/person/christopher-davis |
| ted-dean | Ted Dean | Government | 1 | U.S. government; DGA Group | officials |  |  | #/person/ted-dean |
| navtej-dhillon | Navtej Dhillon | Government | 1 | U.S. government | officials |  |  | #/person/navtej-dhillon |
| harrison-durland | Harrison Durland | Congress staff | 1 |  | staff |  |  | #/person/harrison-durland |
| david-feith | David Feith | Letters | 1 | Hudson Institute | signers |  |  | #/person/david-feith |
| tim-fist | Tim Fist | Letters | 1 | Institute for Progress | signers |  |  | #/person/tim-fist |
| carla-frisch | Carla Frisch | Government | 1 | U.S. government; Department of Energy alumni network | officials |  |  | #/person/carla-frisch |
| joel-gardner | Joel Gardner | Congress staff | 1 |  | staff |  |  | #/person/joel-gardner |
| jennifer-granholm | Jennifer Granholm | Government | 1 | U.S. government; DGA Group | officials |  |  | #/person/jennifer-granholm |
| jack-groarke | Jack Groarke | Government | 1 | U.S. government; Hanwha Q Cells America | officials |  |  | #/person/jack-groarke |
| richard-haselwood | Richard Haselwood | Lobbying | 1 | Ballard Partners | lobbyists | 153908 |  | #/person/richard-haselwood |
| max-katz | Max Katz | Congress staff | 1 |  | staff |  |  | #/person/max-katz |
| gavriel-kleinwaks | Gavriel Kleinwaks | Congress staff | 1 |  | staff |  |  | #/person/gavriel-kleinwaks |
| mitch-kominsky | Mitch Kominsky | Congress staff | 1 |  | staff |  |  | #/person/mitch-kominsky |
| varun-krovi | Varun Krovi | Letters | 1 | Center for AI Safety Action Fund | signers |  |  | #/person/varun-krovi |
| mark-latonero | Mark Latonero | Government | 1 | U.S. government | officials |  |  | #/person/mark-latonero |
| kevin-li | Kevin Li | Congress staff | 1 |  | staff |  |  | #/person/kevin-li |
| kristine-lucius | Kristine Lucius | Government | 1 | U.S. government | officials |  |  | #/person/kristine-lucius |
| chris-mackenzie | Chris MacKenzie | Congress staff | 1 |  | staff |  |  | #/person/chris-mackenzie |
| blair-mallin | Blair Mallin | Congress staff | 1 |  | staff |  |  | #/person/blair-mallin |
| randy-manner | Randy Manner | Letters | 1 | U.S. Army | signers |  |  | #/person/randy-manner |
| colin-mcglynn | Colin McGlynn | Letters | 1 | Demand Progress | signers |  |  | #/person/colin-mcglynn |
| chris-mcguire | Chris McGuire | Letters | 1 | Council on Foreign Relations | signers |  |  | #/person/chris-mcguire |
| ashley-nagel | Ashley Nagel | Congress staff | 1 |  | staff |  |  | #/person/ashley-nagel |
| neelesh-nerurkar | Neelesh Nerurkar | Government | 1 | U.S. government; Microsoft; Columbia University | officials |  |  | #/person/neelesh-nerurkar |
| nicolas-oliver | Nicolas Oliver | Congress staff | 1 |  | staff |  |  | #/person/nicolas-oliver |
| james-ostrowski | James Ostrowski | Congress staff | 1 |  | staff |  |  | #/person/james-ostrowski |
| brian-peters | Brian Peters | Lobbying | 1 | In-house at Anthropic | lobbyists | 152656 |  | #/person/brian-peters |
| kyler-phillips | Kyler Phillips | Lobbying | 1 | Thorn Run Partners | lobbyists | 146849 |  | #/person/kyler-phillips |
| john-podesta | John Podesta | Government | 1 | U.S. government; University of Chicago | officials |  |  | #/person/john-podesta |
| gina-raimondo | Gina Raimondo | Government | 1 | U.S. government; RAISE US; Council on Foreign Relations | officials |  |  | #/person/gina-raimondo |
| bruce-reed | Bruce Reed | Government | 1 | U.S. government; Common Sense Media | officials |  |  | #/person/bruce-reed |
| rob-reich | Rob Reich | Government | 1 | U.S. government; Stanford University | officials |  |  | #/person/rob-reich |
| adam-russell | Adam Russell | Government | 1 | U.S. government; Applied Research Laboratory for Intelligence and Security; University of Southern California; National Science Foundation | officials; bridge |  |  | #/person/adam-russell |
| wade-shen | Wade Shen | Government | 1 | U.S. government | officials |  |  | #/person/wade-shen |
| craig-singleton | Craig Singleton | Letters | 1 | Foundation for Defense of Democracies | signers |  |  | #/person/craig-singleton |
| william-sirotkin | William Sirotkin | Congress staff | 1 |  | staff |  |  | #/person/william-sirotkin |
| chris-stewart | Chris Stewart | Letters | 1 | Utah's Second Congressional District | signers |  |  | #/person/chris-stewart |
| elham-tabassi | Elham Tabassi | Government | 1 | U.S. government; Brookings Institution | officials |  |  | #/person/elham-tabassi |
| scott-weathers | Scott Weathers | Congress staff | 1 |  | staff |  |  | #/person/scott-weathers |
| ali-zaidi | Ali Zaidi | Government | 1 | U.S. government; University of Pennsylvania | officials |  |  | #/person/ali-zaidi |
| jeff-zients | Jeff Zients | Government | 1 | U.S. government | officials |  |  | #/person/jeff-zients |
