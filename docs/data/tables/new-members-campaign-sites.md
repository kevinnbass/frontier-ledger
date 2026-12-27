# Campaign sites of new members

Table `new-members-campaign-sites` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One new member of Congress and the member’s campaign site.

Note: no means that no words were found on the day of the search. not read means that the site refused a program.

- Rows: 118
- CSV: [new-members-campaign-sites.csv](new-members-campaign-sites.csv)
- Key: `candidate_id`
- Shown on the site at: `#/analysis/new-members-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 0 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| candidate_id | id | FEC candidate ID. |
| member | string | Member as the House Clerk’s or the Senate’s list prints the name. |
| party | string | Democrat or Republican. |
| chamber | string | House or Senate. |
| seat | string | State and office, with the district number for the House. |
| site | url | First page of the campaign site. |
| site_result | string | Read, or Refused a program. |
| pages_read | integer | Pages of the site that were saved and searched. |
| ai | string | yes when the site has words on AI, no when none were found, only about money, only in words of others, or not read. |
| data_centers | string | The same for data centers. |
| children_online | string | The same for children online, with phones and chatbots. |
| pause | string | yes when the passage shown calls for a pause or moratorium on new data centers. |
| power_costs | string | yes when the passage shown on data centers speaks of the cost of power or of utility bills. |
| read_twice | string | yes when the site was searched a second time without the first result. |
| searched | date | Day on which the site was saved and searched. |
| bioguide | id | Congressional Bioguide ID, once the member is on this site’s roster. Blank until then. |
| member_key | id | Member key used in this site’s addresses, once the member is on the roster. Blank until then. |

## Rows

All 118 rows.

| candidate_id | member | party | chamber | seat | site | site_result | pages_read | ai | data_centers | children_online | pause | power_costs | read_twice | searched | bioguide | member_key |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H4AZ01194 | Amish Shah | Democrat | House | Arizona House, district 1 | https://www.amishforarizona.com/ | Read | 18 | yes | yes | no | no | no | no | 2026-12-24 |  |  |
| H6AZ05265 | Mark Lamb | Republican | House | Arizona House, district 5 | https://marklamb.us/ | Read | 104 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6AZ06099 | JoAnna Mendoza | Democrat | House | Arizona House, district 6 | https://www.joannamendoza.com/ | Read | 66 | no | yes | no | no | yes | no | 2026-12-24 |  |  |
| H6CA01269 | Mike McGuire | Democrat | House | California House, district 1 | https://www.votemikemcguire.com/ | Read | 23 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6CA04222 | Eric Jones | Democrat | House | California House, district 4 | https://www.ericjones.us/ | Read | 77 | yes | yes | yes | yes | yes | no | 2026-12-24 |  |  |
| H6CA03158 | Richard J. Pan | Democrat | House | California House, district 6 | https://drpanforcongress.com/ | Read | 121 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H8CA11116 | Scott Wiener | Democrat | House | California House, district 11 | https://www.scottwiener.com/ | Read | 28 | yes | yes | yes | no | yes | yes | 2026-12-24 |  |  |
| H6CA22190 | Randy Villegas | Democrat | House | California House, district 22 | https://www.villegasforcongress.com/ | Read | 66 | yes | yes | yes | yes | yes | no | 2026-12-24 |  |  |
| H6CA26266 | Jacqui V. Irwin | Democrat | House | California House, district 26 | https://jacquiirwin.com/ | Read | 28 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6CA34286 | Angela Gonzales-Torres | Democrat | House | California House, district 34 | https://www.angela4congress.com/ | Read | 23 | yes | yes | no | yes | yes | no | 2026-12-24 |  |  |
| H6CA48310 | Marni von Wilpert | Democrat | House | California House, district 48 | https://www.marnivonwilpert.com/ | Read | 24 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6CO01273 | Melat Kiros | Democrat | House | Colorado House, district 1 | https://www.kirosforco.com/ | Read | 24 | yes | yes | no | yes | yes | no | 2026-12-24 |  |  |
| H6CO04202 | Eileen Laubacher | Democrat | House | Colorado House, district 4 | https://www.eileenforcolorado.com/ | Read | 84 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6CO05324 | Jessica Killin | Democrat | House | Colorado House, district 5 | https://www.killinforcolorado.com/ | Read | 87 | yes | yes | no | yes | yes | no | 2026-12-24 |  |  |
| H6CO08013 | Manny Rutinel | Democrat | House | Colorado House, district 8 | https://www.mannyforcolorado.com/ | Read | 91 | yes | no | yes | no | no | yes | 2026-12-24 |  |  |
| H6CT01206 | Luke Bronin | Democrat | House | Connecticut House, district 1 | https://broninforcongress.com/ | Read | 23 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6FL02331 | Austin J. Rogers | Republican | House | Florida House, district 2 | https://rogersforflorida.com/ | Read | 93 | yes | no | yes | no | no | yes | 2026-12-24 |  |  |
| H6FL07231 | Ryan Elijah | Republican | House | Florida House, district 7 | https://elijahforcongress.com/ | Read | 7 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6FL11332 | Joe Strada | Republican | House | Florida House, district 11 | https://votestrada.com/ | Read | 7 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6FL16141 | Sydney Gruters | Republican | House | Florida House, district 16 | https://grutersforcongress.com/ | Read | 2 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6FL19137 | Jim Schwartzel | Republican | House | Florida House, district 19 | https://www.jimforcongress.com/ | Read | 1 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6FL21059 | Pia P. Dandiya | Democrat | House | Florida House, district 22 | https://piaforcongress.com/ | Refused a program | 0 | not read | not read | not read | not read | not read | no | 2026-12-24 |  |  |
| H6FL24095 | Oliver G. Gilbert III | Democrat | House | Florida House, district 24 | https://olivergilbert.vote/ | Refused a program | 0 | not read | not read | not read | not read | not read | no | 2026-12-24 |  |  |
| H6GA01109 | Jim Kingston | Republican | House | Georgia House, district 1 | https://www.jimkingston.org/ | Read | 13 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6GA10175 | Houston Gaines | Republican | House | Georgia House, district 10 | https://houstongaines.com/ | Read | 10 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H0GA14048 | John A. Cowan, Jr. | Republican | House | Georgia House, district 11 | https://www.cowanforcongress.com/ | Read | 5 | no | no | no | no | no | yes | 2026-12-24 |  |  |
| H6GA13070 | Jasmine Clark | Democrat | House | Georgia House, district 13 | https://www.jasmine4ga.com/ | Read | 23 | no | yes | no | no | no | yes | 2026-12-24 |  |  |
| H2IA02111 | Christina Bohannan | Democrat | House | Iowa House, district 1 | https://bohannanforcongress.com/ | Read | 44 | yes | no | no | no | no | no | 2026-12-24 |  |  |
| H6IA02211 | Lindsay James | Democrat | House | Iowa House, district 2 | https://www.lindsayforiowa.com/ | Read | 29 | yes | no | yes | no | no | no | 2026-12-24 |  |  |
| H6IA03268 | Sarah Trone Garriott | Democrat | House | Iowa House, district 3 | https://sarahforiowa.com/ | Read | 83 | yes | no | no | no | no | no | 2026-12-24 |  |  |
| H6IA04167 | Chris McGowan | Republican | House | Iowa House, district 4 | https://mcgowanforiowa.com/ | Read | 7 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6IL02355 | Donna Black Miller | Democrat | House | Illinois House, district 2 | https://donnaforcongress.com/ | Read | 27 | yes | yes | yes | no | no | no | 2026-12-24 |  |  |
| H6IL04153 | Patty García | Democrat | House | Illinois House, district 4 | https://pattyforillinois.com/ | Read | 9 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6IL07354 | La Shawn K. Ford | Democrat | House | Illinois House, district 7 | https://fordforcongress.com/ | Read | 33 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6IL09228 | Daniel Biss | Democrat | House | Illinois House, district 9 | https://www.danielbiss.com/ | Read | 26 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6IN05307 | J. D. Ford | Democrat | House | Indiana House, district 5 | https://www.electjdford.com/ | Read | 47 | yes | yes | no | no | yes | yes | 2026-12-24 |  |  |
| H6KY04171 | Ed Gallrein | Republican | House | Kentucky House, district 4 | https://www.edgallrein.com/ | Read | 3 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6KY06184 | Zach Dembo | Democrat | House | Kentucky House, district 6 | https://zachdembo.com/ | Read | 79 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6LA05317 | Gabe Firment | Republican | House | Louisiana House, district 5 | https://www.firmentforcongress.com/ | Read | 1 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6LA05234 | Blake Miguez | Republican | House | Louisiana House, district 6 | https://blakemiguez.com/ | Refused a program | 0 | not read | not read | not read | not read | not read | no | 2026-12-24 |  |  |
| H8MA03072 | Dan Arrigg Koh | Democrat | House | Massachusetts House, district 6 | https://www.kohforcongress.com/ | Read | 144 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6MD05321 | Adrian Boafo | Democrat | House | Maryland House, district 5 | https://www.adrianboafo.com/ | Read | 23 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6ME02148 | Paul R. LePage | Republican | House | Maine House, district 2 | https://www.lepageforcongress.com/ | Read | 3 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6MI04204 | Sean McCann | Democrat | House | Michigan House, district 4 | https://seanmccannforcongress.com/ | Read | 104 | yes | yes | no | no | yes | yes | 2026-12-24 |  |  |
| H6MI07298 | William Lawrence | Democrat | House | Michigan House, district 7 | https://wewill2026.com/ | Read | 7 | yes | yes | yes | yes | no | no | 2026-12-24 |  |  |
| H6MI10276 | Christina Hines | Democrat | House | Michigan House, district 10 | https://www.christinahinesforcongress.com/ | Read | 7 | no | no | yes | no | no | no | 2026-12-24 |  |  |
| H6MI11191 | Jeremy Moss | Democrat | House | Michigan House, district 11 | https://votejeremymoss.com/ | Read | 13 | no | yes | no | no | yes | no | 2026-12-24 |  |  |
| H6MI13254 | Donavan McKinney | Democrat | House | Michigan House, district 13 | https://www.donavanforcongress.com/ | Read | 9 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6MN01190 | Jake Johnson | Democrat | House | Minnesota House, district 1 | https://www.jakejohnsonforcongress.com/ | Read | 182 | yes | yes | no | yes | yes | no | 2026-12-24 |  |  |
| H6MN02230 | Matt Little | Democrat | House | Minnesota House, district 2 | https://littleforcongress.com/ | Read | 29 | yes | yes | yes | yes | yes | no | 2026-12-24 |  |  |
| H6MO02343 | Fred Wellman | Democrat | House | Missouri House, district 2 | https://www.wellmanformo.com/ | Read | 18 | yes | yes | no | no | yes | yes | 2026-12-24 |  |  |
| H6MO06310 | Chris Stigall | Republican | House | Missouri House, district 6 | https://www.stigallforcongress.com/ | Read | 4 | no | no | no | no | no | yes | 2026-12-24 |  |  |
| H6MT01137 | Sam Forstag | Democrat | House | Montana House, district 1 | https://samformontana.com/ | Read | 12 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6NC03229 | Raymond E. Smith, Jr. | Democrat | House | North Carolina House, district 3 | https://raymondesmithjr.com/ | Read | 5 | no | no | no | no | no | yes | 2026-12-24 |  |  |
| H4NC05294 | Chuck Hubbard | Democrat | House | North Carolina House, district 5 | https://hubbardforcongress.com/ | Read | 22 | no | no | no | no | no | yes | 2026-12-24 |  |  |
| H6NC06164 | Cyril Jefferson | Democrat | House | North Carolina House, district 6 | https://www.cyrilforcongress.com/ | Read | 26 | yes | no | no | no | no | no | 2026-12-24 |  |  |
| H6NC09218 | Richard Ojeda II | Democrat | House | North Carolina House, district 9 | https://ojedafornc.com/ | Refused a program | 0 | not read | not read | not read | not read | not read | no | 2026-12-24 |  |  |
| H6NC11248 | Jamie Ager | Democrat | House | North Carolina House, district 11 | https://agerforcongress.com/ | Read | 24 | yes | no | no | no | no | yes | 2026-12-24 |  |  |
| H6NC13228 | Paul Barringer | Democrat | House | North Carolina House, district 13 | https://paulbarringer.com/ | Read | 29 | no | yes | no | no | no | no | 2026-12-24 |  |  |
| H6NC14069 | LaKesha Womack | Democrat | House | North Carolina House, district 14 | https://www.womack4nc14.com/ | Read | 26 | no | no | no | no | no | yes | 2026-12-24 |  |  |
| H6NE02174 | Denise Powell | Democrat | House | Nebraska House, district 2 | https://deniseforcongress.org/ | Read | 54 | yes | no | no | no | no | no | 2026-12-24 |  |  |
| H6NH01321 | Stefany Shaheen | Democrat | House | New Hampshire House, district 1 | https://stefanyshaheen.com/ | Read | 1 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6NJ02251 | Zack Mullock | Democrat | House | New Jersey House, district 2 | https://mullockforcongress.com/ | Read | 7 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6NJ07201 | Rebecca A. Bennett | Democrat | House | New Jersey House, district 7 | https://rebeccabennettforcongress.com/ | Read | 144 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6NJ12417 | Adam Hamawy | Democrat | House | New Jersey House, district 12 | https://hamawyfornj.com/ | Read | 25 | no | no | yes | no | no | no | 2026-12-24 |  |  |
| H6NV02362 | Teresa Benitez-Thompson | Democrat | House | Nevada House, district 2 | https://electteresa.com/ | Refused a program | 0 | not read | not read | not read | not read | not read | no | 2026-12-24 |  |  |
| H6NY07214 | Claire Valdez | Democrat | House | New York House, district 7 | https://clairevaldezforcongress.com/ | Read | 15 | yes | yes | yes | yes | yes | no | 2026-12-24 |  |  |
| H6NY10176 | Brad Lander | Democrat | House | New York House, district 10 | https://www.bradlanderforcongress.com/ | Read | 11 | yes | yes | no | yes | no | no | 2026-12-24 |  |  |
| H6NY12172 | Micah Lasher | Democrat | House | New York House, district 12 | https://micahlasher.com/ | Read | 32 | yes | yes | yes | yes | yes | no | 2026-12-24 |  |  |
| H6NY13279 | Darializa Avila Chevalier | Democrat | House | New York House, district 13 | https://www.darializaforcongress.com/ | Read | 29 | yes | yes | no | yes | no | no | 2026-12-24 |  |  |
| H6NY17171 | Cait Conley | Democrat | House | New York House, district 17 | https://caitconley.com/ | Read | 117 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6NY21157 | Anthony Thomas Constantino | Republican | House | New York House, district 21 | https://www.constantino.com/ | Read | 90 | only in words of others | yes | no | no | no | no | 2026-12-24 |  |  |
| H6OH07168 | Brian Poindexter | Democrat | House | Ohio House, district 7 | https://poindexterforcongress.com/ | Read | 18 | yes | yes | no | no | yes | no | 2026-12-24 |  |  |
| H6OH10121 | Kristina Knickerbocker | Democrat | House | Ohio House, district 10 | https://kristinaknickerbocker.com/ | Read | 5 | no | yes | no | no | yes | no | 2026-12-24 |  |  |
| H6OH15112 | Don R. Leonard | Democrat | House | Ohio House, district 15 | https://donforohio.com/ | Read | 14 | no | yes | no | no | yes | no | 2026-12-24 |  |  |
| H6OK01235 | Mark Tedford | Republican | House | Oklahoma House, district 1 | https://www.tedfordforcongress.com/ | Read | 2 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6PA01181 | Bob Harvie | Democrat | House | Pennsylvania House, district 1 | https://bobharvieforcongress.com/ | Read | 6 | yes | yes | no | yes | yes | no | 2026-12-24 |  |  |
| H6PA03203 | Christopher M. Rabb | Democrat | House | Pennsylvania House, district 3 | https://www.chrisrabb.com/ | Read | 35 | yes | yes | no | no | no | yes | 2026-12-24 |  |  |
| H6PA07188 | Robert R. Brooks | Democrat | House | Pennsylvania House, district 7 | https://brooksforcongress.com/ | Read | 27 | yes | yes | no | no | yes | no | 2026-12-24 |  |  |
| H6PA08293 | Paige G. Cognetti | Democrat | House | Pennsylvania House, district 8 | https://paigeforpa.com/ | Refused a program | 0 | not read | not read | not read | not read | not read | no | 2026-12-24 |  |  |
| H4PA10104 | Janelle Stelson | Democrat | House | Pennsylvania House, district 10 | https://janellestelson.com/ | Read | 96 | no | yes | no | no | yes | no | 2026-12-24 |  |  |
| H6SC01359 | Nancy Lacore | Democrat | House | South Carolina House, district 1 | https://www.nancylacore.com/ | Read | 46 | only about money | yes | no | yes | no | no | 2026-12-24 |  |  |
| H6SC05202 | Wes Climer | Republican | House | South Carolina House, district 5 | https://wesclimer.com/ | Refused a program | 0 | not read | not read | not read | not read | not read | no | 2026-12-24 |  |  |
| H6SD01109 | Marty J. Jackley | Republican | House | South Dakota House, at large | https://martyjackley.com/ | Read | 15 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H4TN04270 | Victoria Broderick | Democrat | House | Tennessee House, district 4 | https://www.victoria4tennessee.org/ | Read | 10 | yes | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6TN05405 | Charlie Hatcher | Republican | House | Tennessee House, district 5 | https://charliehatcher.com/ | Read | 7 | no | no | no | no | no | yes | 2026-12-24 |  |  |
| H6TN06213 | Johnny Garrett | Republican | House | Tennessee House, district 6 | https://johnnygarrettforcongress.com/ | Read | 14 | yes | no | no | no | no | no | 2026-12-24 |  |  |
| H6TN09464 | Brent Taylor | Republican | House | Tennessee House, district 9 | https://brenttaylorforcongress.com/ | Read | 155 | no | yes | no | no | yes | no | 2026-12-24 |  |  |
| H6TX08175 | Steve Toth | Republican | House | Texas House, district 2 | https://stevetothforcongress.com/ | Read | 7 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6TX08209 | Jessica Steinmann | Republican | House | Texas House, district 8 | https://www.jessicasteinmann.com/ | Read | 8 | yes | no | no | no | no | no | 2026-12-24 |  |  |
| H6TX09231 | Leticia Gutierrez | Democrat | House | Texas House, district 9 | https://www.leticiaforcongress.com/ | Read | 7 | yes | yes | no | no | no | yes | 2026-12-24 |  |  |
| H6TX10221 | Chris Gober | Republican | House | Texas House, district 10 | https://www.chrisgober.com/ | Read | 14 | no | yes | no | no | yes | no | 2026-12-24 |  |  |
| H6TX15246 | Bobby Pulido | Democrat | House | Texas House, district 15 | https://bobbypulidofortexas.com/ | Read | 10 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6TX19206 | Tom Sell | Republican | House | Texas House, district 19 | https://www.selltexastrue.com/ | Read | 16 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6TX21301 | Mark Teixeira | Republican | House | Texas House, district 21 | https://teixeiraforcongress.com/ | Read | 19 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6TX22283 | Trever J. Nehls | Republican | House | Texas House, district 22 | https://www.trevernehlsforcongress.com/ | Read | 11 | no | no | no | no | no | yes | 2026-12-24 |  |  |
| H6TX23273 | Katy Padilla Stout | Democrat | House | Texas House, district 23 | https://www.katyforcongress.com/ | Read | 18 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6TX30245 | Frederick Douglas Haynes III | Democrat | House | Texas House, district 30 | https://www.haynesforcongress.com/ | Read | 27 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6TX32225 | Jace Yarbrough | Republican | House | Texas House, district 32 | https://www.jaceforcongress.com/ | Read | 31 | yes | no | no | no | no | no | 2026-12-24 |  |  |
| H6TX35095 | Johnny C. Garcia | Democrat | House | Texas House, district 35 | https://www.votejohnnygarcia.com/ | Read | 9 | no | yes | no | no | yes | no | 2026-12-24 |  |  |
| H6TX02244 | Jon Bonck | Republican | House | Texas House, district 38 | https://www.jonbonck.com/ | Read | 3 | no | no | no | no | no | no | 2026-12-24 |  |  |
| H6VA01299 | Shannon L. Taylor | Democrat | House | Virginia House, district 1 | https://shannontaylorva.com/ | Read | 82 | no | yes | yes | no | yes | no | 2026-12-24 |  |  |
| H6WA04216 | Amanda McKinney | Republican | House | Washington House, district 4 | https://www.mckinneyforwashington.com/ | Read | 6 | yes | no | no | no | no | no | 2026-12-24 |  |  |
| H6WI01283 | Mitchell Berman | Democrat | House | Wisconsin House, district 1 | https://www.bermanforcongress.com/ | Read | 8 | no | yes | no | no | yes | no | 2026-12-24 |  |  |
| H4WI03169 | Rebecca J. Cooke | Democrat | House | Wisconsin House, district 3 | https://cookeforwisconsin.com/en/ | Read | 11 | yes | yes | no | yes | yes | yes | 2026-12-24 |  |  |
| H6WI07223 | Michael Alfonso | Republican | House | Wisconsin House, district 7 | https://www.alfonsoforwisconsin.com/ | Read | 46 | yes | yes | no | no | no | no | 2026-12-24 |  |  |
| H6WY00217 | Chuck Gray | Republican | House | Wyoming House, at large | https://chuckforwyoming.com/ | Read | 7 | no | yes | no | no | no | no | 2026-12-24 |  |  |
| S6IA00298 | Josh Turek | Democrat | Senate | Iowa Senate | https://turek4iowa.com/ | Read | 180 | no | yes | no | no | no | no | 2026-12-24 |  |  |
| S6IL00458 | Juliana Stratton | Democrat | Senate | Illinois Senate | https://www.julianastratton.com/ | Read | 8 | yes | no | no | no | no | no | 2026-12-24 |  |  |
| S6KS00312 | Adam Hamilton | Democrat | Senate | Kansas Senate | https://hamiltonforkansas.com/ | Read | 3 | yes | yes | no | no | yes | no | 2026-12-24 |  |  |
| S6ME00464 | Troy Jackson | Democrat | Senate | Maine Senate | https://jacksonformaine.com/ | Read | 184 | yes | yes | no | no | yes | yes | 2026-12-24 |  |  |
| S6MI00418 | Abdul El-Sayed | Democrat | Senate | Michigan Senate | https://abdulforsenate.com/ | Refused a program | 0 | not read | not read | not read | not read | not read | no | 2026-12-24 |  |  |
| S6MN00440 | Peggy Flanagan | Democrat | Senate | Minnesota Senate | https://peggyflanagan.com/ | Read | 18 | yes | no | no | no | no | no | 2026-12-24 |  |  |
| S6MS00133 | Scott Colom | Democrat | Senate | Mississippi Senate | https://scottcolom.com/ | Read | 75 | yes | yes | yes | yes | yes | no | 2026-12-24 |  |  |
| S6MT00295 | Kurt Alme | Republican | Senate | Montana Senate | https://almeforsenate.com/ | Refused a program | 0 | not read | not read | not read | not read | not read | no | 2026-12-24 |  |  |
| S6NC00407 | Roy Cooper | Democrat | Senate | North Carolina Senate | https://roycooper.com/ | Read | 300 | no | yes | no | no | yes | no | 2026-12-24 |  |  |
| S6SC04239 | Annie Andrews | Democrat | Senate | South Carolina Senate | https://drannieandrews.com/ | Read | 133 | yes | yes | yes | yes | yes | no | 2026-12-24 |  |  |
| S6TX00479 | James Talarico | Democrat | Senate | Texas Senate | https://jamestalarico.com/ | Read | 32 | yes | yes | yes | no | yes | yes | 2026-12-24 |  |  |
