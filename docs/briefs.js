'use strict';
// Short analyses ("briefs"): one point each from one of the site's tables. Each page has a spec (tools/briefs/<slug>.json); the agent-data
// step (tools/briefs.cjs) fills it from the rows the table files are written from and writes data/briefs.js. One function draws every page.
const briefData=()=>(window.LEDGER&&window.LEDGER.briefs)||{base:'',pages:[]};
const briefList=()=>briefData().pages;
const briefOf=slug=>briefList().find(b=>b.slug===slug);
const briefIs=slug=>!!briefOf(slug);
const briefScope=slug=>{const b=briefOf(slug);return b?b.set:null;};
// the briefs a scope's Analysis index lists: a brief of set "both" in both
const briefsIn=scope=>briefList().filter(b=>b.set==='both'||b.set===scope);
const briefImg=b=>esc(localAsset(b.card.src.replace(/^assets\//,'')));
// round 26 (e26b): a published figure under the text, as published, its caption linking the entry at the pinned commit (tools/briefs.cjs figureOf)
const briefFigure=b=>b.figure?`<figure class="brief-figure study-picture"><img src="${esc(localAsset(b.figure.src.replace(/^assets\//,'')))}" width="${b.figure.w}" height="${b.figure.h}" alt="${esc(b.figure.alt)}" loading="lazy" style="max-width:100%;height:auto"><figcaption class="muted"><a href="${esc(localAsset(b.figure.src.slice('assets/'.length)))}" target="_blank" rel="noopener" class="textlink">Open full size</a> · ${external(b.figure.url,b.figure.caption,'textlink')}</figcaption></figure>`:'';
const briefCard=b=>b.card?`<figure class="brief-card"><img src="${briefImg(b)}" width="${b.card.w}" height="${b.card.h}" alt="${esc(b.card.alt)}"></figure>`:'';
// a card on an existing page (data/briefs.js page_cards: tools/briefs/page-cards.tsv), drawn by the same component as a brief's card
const pageCard=route=>{const c=(briefData().page_cards||[]).find(x=>x.route===route);return c?briefCard({card:c}):'';};
// one table of a brief: real row headers, links only where the page exists (the build checks), a second line under a name, a computed last
// row of this table alone (the site's total row), and a long table in pages like the site's other long tables (pagination of core.js)
function briefTable(b,t){
  const cols=t.columns;
  const head=cols.map(c=>th(c.heading,c.header?'namecol':c.numeric?'amount':'')).join('');
  const cell=(x,c)=>{let inner=x.parts?x.parts.map(y=>y.route?link(y.route,y.text,'textlink',{}):y.url?external(y.url,y.text,'textlink'):esc(y.text)).join(esc(x.sep)):x.route?link(x.route,x.text,'textlink',x.query||{}):x.url?external(x.url,x.text,'textlink'):esc(x.text);
    if(x.extra)inner+=(x.text?'; ':'')+(x.extra.url?external(x.extra.url,x.extra.text,'textlink'):esc(x.extra.text));
    if(x.sub)inner+=`<small>${esc(x.sub)}</small>`;
    return c.header?`<th scope="row"${c.format==='date'?' class="brief-date"':''}>${inner}</th>`:`<td data-label="${esc(c.heading)}"${c.numeric?' class="amount"':c.format==='date'?' class="brief-date"':!x.sub&&!x.extra&&String(x.text??'').length<=14?' class="brief-short"':''}>${inner}</td>`;};
  const nth=(b.tables||[b.table]).filter(x=>x.per_page).indexOf(t),key=nth>0?'p'+(nth+1):'p';
  const pag=t.per_page?pagination(t.rows.length,t.per_page,key):null,rows=pag?pag.take(t.rows):t.rows;
  const total=t.total?`<tr class="giving-total">${t.total.map((x,i)=>cols[i].header?`<th scope="row">${esc(x.text)}</th>`:`<td data-label="${esc(cols[i].heading)}"${cols[i].numeric?' class="amount"':''}>${esc(x.text)}</td>`).join('')}</tr>`:'';
  const csv=briefData().base+t.csv;
  return `<section class="staff-group"${pag&&pag.html?' data-results="'+key+'" aria-label="'+esc(t.title)+'"':''}>${band(t.title)}${note(`From the table ${external(briefData().base+t.about,t.name)}${t.filter?(t.filter_words?', rows ':', rows where ')+esc(t.filter):''}. ${external(csv,'The whole table as CSV')}.${t.coded?' '+esc(t.coded_note||'The table holds the repository’s codes; this page shows them in words.'):''}`)}`+
    table(head,rows.map(r=>`<tr>${r.map((x,i)=>cell(x,cols[i])).join('')}</tr>`).join('')+total,'directory brief-table')+(pag?pag.html:'')+
    // a table cut to its first rows links the whole table; each line under the table carries one link (tools/briefs.cjs more, lines)
    (t.more?note(`${esc(t.more.text)} ${external(csv,'CSV')}, ${external(briefData().base+t.about,t.name)}.`):'')+(t.lines||[]).map(l=>note(external(l.url,l.text,'textlink'))).join('')+'</section>';
}
function briefPage(b){
  if(!b)return missing('analysis','analysis');
  setTitle(b.headline);
  const sources=[...b.sources.map(s=>external(s.url,s.label,'textlink')),external(briefData().base+b.page,'This page without scripts','textlink')];
  return container(bread([['analysis','Analysis'],[null,b.kicker]])+
    `<article class="story brief"><header><div>${stamp(b.kicker)}<h1>${esc(b.headline)}</h1><p class="lead">${esc(b.dek)}</p>
    <div class="article-meta">${shared('Copy link')}</div></div></header>
    <div class="article-body">${briefCard(b)}${prose(...b.body.map(esc))}${briefFigure(b)}${(b.tables||[b.table]).map(t=>briefTable(b,t)).join('')}`+
    `<section class="staff-group">${band('What this record does not show')}${prose(...b.limits.map(esc))}</section>`+
    `<nav class="reading-list" aria-label="Sources">${stamp('Sources')+links(sources)}</nav>`+
    (b.post?`<p class="note brief-post">${external(b.post.url,'The post on X','textlink')}, ${esc(b.post.shown)}.</p>${(b.post.lines||[]).length?prose(...b.post.lines.map(esc)):''}`:'')+
    (b.related.length?`<nav class="reading-list" aria-label="Related pages">${stamp('Related pages')+links(b.related.map(r=>link(r.route,r.label,'textlink',r.query||{})))}</nav>`:'')+
    ((b.more||[]).length?`<nav class="reading-list" aria-label="More on this subject">${stamp('More on this subject')+links([...b.more.map(m=>link('analysis/'+m.slug,m.label,'textlink')),link('analysis','All on this subject','textlink',{section:b.subject})])}</nav>`:'')+
    `</div></article>`);
}
const briefEntry=b=>anchor(href('analysis/'+b.slug),(b.card?`<img class="posted-thumb" src="${briefImg(b)}" width="${b.card.w}" height="${b.card.h}" alt="" loading="lazy">`:'')+
  `<div>${stamp(b.kicker)}<h4>${esc(b.headline)}</h4><p>${esc(b.dek)}</p></div>`,'feature brief-entry'+(b.card?'':' brief-plain'));
// The short analyses on the Analysis index: those of the scope shown, by subject (tools/subjects.json, in data/briefs.js), under the page's own
// search box and subject filter. A subject belongs to one topic of that filter; a subject with nothing to show is not drawn.
const briefSubjects=()=>briefData().subjects||[];
const briefSubject=b=>briefSubjects().find(s=>s.key===b.subject);
const briefSearch=b=>norm([b.slug,b.kicker,b.headline,b.dek,(briefSubject(b)||{}).label].join(' '));
function briefsShown(){
  const all=SCOPES_ON?briefsIn(inIndustry()?'industry':'network'):briefList();
  // the filter offers a topic only where a longer story of the scope has it (gallery in studies.js); any other value means every topic there and here
  const topic=Object.hasOwn(topics,query.topic||'')&&scopeStories().some(s=>topics[query.topic].includes(s.id))?query.topic:'';
  const list=all.filter(b=>(!topic||(briefSubject(b)||{}).topic===topic)&&matches(briefSearch(b),query.q||''));
  return {all,list,groups:briefSubjects().map(s=>({...s,pages:list.filter(b=>b.subject===s.key)})).filter(g=>g.pages.length)};
}
function briefsTop(){
  const {groups}=briefsShown();
  return groups.length?`<nav class="briefs-top" aria-label="Short analyses by subject"><p>Short analyses by subject</p><div class="briefs-subjects">${groups.map(g=>anchor(update({section:g.key}),`${esc(g.label)} <span>${count(g.pages.length)}</span>`)).join('')}</div></nav>`:'';
}
function briefsGroup(){
  const {all,list,groups}=briefsShown();
  if(!all.length)return '';
  if(query.section)briefsJump();
  return `<section class="posted-group briefs-group${list.length?'':' briefs-none'}">${band('Short analyses',`<span class="briefs-count" role="status" aria-live="polite">${list.length<all.length?count(list.length)+' of ':''}${wordCount(all.length,'short analysis','short analyses')}</span>`)}${prose('Each makes one point from one of the site’s tables, with the table, what it does not show and its sources.')}`+
    (groups.length?`<nav class="briefs-subjects" aria-label="Subjects of the short analyses">${groups.map(g=>anchor(update({section:g.key}),`${esc(g.label)} <span>${count(g.pages.length)}</span>`)).join('')}</nav>`:'')+
    groups.map(g=>`<section class="briefs-subject" id="read-${g.key}" aria-labelledby="subject-${g.key}"><h3 id="subject-${g.key}">${esc(g.label)}</h3><p class="note">${esc(g.line)}</p><div class="briefs-list">${g.pages.map(briefEntry).join('')}</div></section>`).join('')+'</section>';
}
// #/analysis?section=<subject> opens at that group once the page is drawn; not while a filter is in use or on the way back to a place further down
function briefsJump(){
  if(typeof requestAnimationFrame!=='function')return;
  requestAnimationFrame(()=>{
    const group=page==='analysis'&&!param&&document.getElementById('read-'+query.section);
    if(!group||(window.history.state||{}).y>0||document.activeElement?.matches('[data-field]'))return;
    group.scrollIntoView({block:'start'});group.setAttribute('tabindex','-1');group.focus({preventScroll:true});
  });
}
// The tables made for the short analyses of round 24 (tools/analyses.py, data/analyses.js): one sheet each on the Data page, rows as built.
const ANALYSES_SHEETS=[
  ['times-spy-claim-statements','Times statements of the spy claim','Each place where a New York Times report states, by both readers of a published study, that Alice Huang worked for Chinese intelligence, with its source.'],
  ['times-attributions-by-kind','Times attributions by report and kind','Every attribution in the Times reports on Jensen Huang, counted by report and kind of source, in two readings.'],
  ['h200-licence-applications','H200 licence applications','The Commerce status table of applications to sell Nvidia H200 or AMD MI325X chips, as of May 11, 2026, released by the House Foreign Affairs Committee.'],
  ['huang-claims-by-day','Statements on the Huang claims by day','A repository’s coded statements on two claims about Alice Huang, counted by day, claim group, how stated, whom put to and kind of source.'],
  ['huang-claims-stance-check','Check of 120 coded statements','A second reading of 120 statements drawn at random from the same repository, with the verdict on each code.'],
  ['lutnick-hearing','Senators at the Lutnick hearing','The 24 senators who spoke at the Senate Banking hearing of Dec. 17, 2026, with three lines of gifts, from the gifts study’s record.'],
  ['lutnick-comparison','The other 76 senators','The senators not on the Senate Banking Committee, with the same three lines of gifts.'],
  ['anthropic-testimony','Hearings with a witness from Anthropic','Each congressional hearing in this record at which a person from Anthropic testified, from the official pages.'],
  ['hearings','Hearings in the record','Each congressional hearing that this site’s tables touch, with its official page.'],
  ['times-influence-claims','Times claims about Nvidia','Each claim in an automated study of a Times report on Nvidia, with the study’s verdict and record links.'],
  ['times-headline-and-text','The Times headline and the article','Each statement a study tagged for an intelligence allegation, by its location, aspect and wording.'],
  ["anthropic-access-cases", "Reported changes in access to Claude", "One selected case of a reported change in Claude access, with its stated outcome."],
  ["anthropic-account-reports", "Anthropic’s account reports", "One half-year of banned accounts, appeals and appeal overturns as Anthropic reported them."],
  ['first-filed-then-amended','Lines first filed with Anthropic, amended','Each contribution line whose report as first filed gives Anthropic as the employer and whose amended report gives otherwise, from the gifts study’s entry BK1.'],
  // round 27 (tools/analyses_f27a.py)
  ['safe-ai-draft-402','Examinations in the SAFE AI Act discussion draft','A provision of section 402 of the discussion draft or another provision on access, notice or civil penalties.'],
  ['safe-ai-draft-documents','The SAFE AI Act draft and its release','A document published by the House members who released the discussion draft.'],
  ['frontier-act-statement-groups','Groups named in Rep. Trahan’s FRONTIER Act release','A group named in Rep. Trahan’s FRONTIER Act release as a speaker or a speaker’s affiliation.'],
  ['beijing-chip-records','Beijing and chip buyers','A dated record in the published study’s figure on Beijing and its AI companies.'],
  ['megaspeed-unshown','What the Megaspeed account leaves open','A point about chips, sales, ownership or official steps that a published account says the record leaves open.'],
  // round 26 (tools/hearings26.py): four hearings' witnesses from the saved official pages, and the pause bills by party from the site's own tables
  ['rogue-ai-witnesses','Witnesses at the rogue AI hearing','The witnesses of the Senate Homeland Security subcommittee hearing on rogue AI, with the titles the committee page prints.'],
  ['ai-american-dream-witnesses','Witnesses at “AI and the American Dream”','The witnesses of the Senate Banking hearing “AI and the American Dream”, with the titles the committee page prints.'],
  ['house-ai-arms-race-witnesses','Witnesses at the House AI arms race hearing','The witnesses of the House Foreign Affairs hearing “Winning the AI Arms Race Against the Chinese Communist Party”, with the titles the committee repository prints.'],
  ['winning-ai-race-witnesses','Witnesses at “Winning the AI Race”','The witnesses of the Senate Commerce hearing “Winning the AI Race”, with the titles and statement pages of the printed hearing.'],
  ['pause-bills-by-party','Pause bills by party','Each party’s members serving and how many sponsor or cosponsor a data center pause bill, computed from the members and data-centers tables.'],
  ["members-reached-by-date","Members reached by date","One year end or the last gift date, with net personal gifts to committees linked to members."],
  ["committee-leaders-gifts","Committee leaders and gifts","One chair or ranking member on the selected committees, with personal gifts to linked committees."],
  ["tao-lin-by-category","Tao Lin’s federal gifts by category","One category in the gifts study’s whole-person count for Tao Lin."],
  ["house-intelligence-gifts","House Intelligence and gifts","One representative on the House Intelligence roster in the published gifts study."],
  ["house-intelligence-session-record","House Intelligence session records","One official House account of the closed hearing with Jensen Huang."],
  ["pentagon-dispute-hearings","Senate examples on federal restrictions","One selected example of a senator discussing federal restrictions on Anthropic in a hearing record."],
  ["political-money-parts","Parts of a published political money count","One component of the published political money figure, with its dates and type."],
  ["published-money-facts","Figures in the published studies","One amount, count, date or label from a published study, with a link to its source."]];
// Short analyses from the House interview record and the two AI proposals.
ANALYSES_SHEETS.push(
  ["house-china-huang-interview", "Gifts linked to House China panel members", "One member on the Dec. 7, 2026 House Select Committee on China roster, also on the Clerk roster saved Dec. 4."],
  ["house-china-huang-interview-record", "The House interview with Jensen Huang", "One public House record documenting the request, plans, calendar or confirmation of the Dec. 1, 2026 interview."],
  ["frontier-act-provisions", "The FRONTIER Act beside Anthropic’s framework", "One selected subject in Anthropic’s June 2026 Advanced AI Framework and the House text of the FRONTIER Act as introduced."]);
// Match the order in tools/analyses_f28money.py.
ANALYSES_SHEETS.push(
  ["anthropic-holders", "Anthropic’s ownership table", "One row of the prospectus ownership table, including separate proxy, total and group rows."],
  ["anthropic-share-classes", "Anthropic’s share classes", "One class of common stock after the offering and concurrent private placement without the underwriters’ option."],
  ["pfa-ads", "Public First Action ads by member", "One ad item naming a member in the published study of the nonprofit Public First Action."],
  ["tarbell-by-newsroom", "Tarbell mentions by newsroom", "One newsroom in the published study of visible mentions on story pages by Tarbell fellows."],
  ["september-gift-revision", "Historical September tallies of direct contributions", "One historical edition of the direct contribution study. Both September editions counted the same ARI PAC gift to Friends of Mark Warner twice."]
);
// Campaign receipts and refunds, then sponsored bills in lobbying activities.
ANALYSES_SHEETS.push(
  ["blunt-rochester-campaign-lines", "Lisa Blunt Rochester’s Senate campaign refunds", "One receipt or refund in the Senate campaign’s July–September 2026 report for a donor who listed Anthropic as employer."],
  ["cotton-bill-mentions", "Tom Cotton’s bills in lobbying reports for Anthropic", "One reference to a Senate bill in one lobbying activity filed for Anthropic, where the bill record lists Tom Cotton as sponsor."]);
ANALYSES_SHEETS.push(
  ['claude-development-limits','Claude and model development','The limits described in a system card and the company’s estimates of their reach.'],
  ['posting-by-gift-size','Criticism by gift size','The draft study’s first month, comparing all members with those who posted on the topic in each gift bracket.']);
// Legislative comparisons from analyses_acts34.py.
ANALYSES_SHEETS.push(
  ["chip-bill-versions", "How chip bills changed", "One provision in one dated text in a comparison of chip export proposals."],
  ["slotkin-ai-committee", "Proposals for AI committees", "One public document from Senator Elissa Slotkin’s office or the separate resolution Senator Ruben Gallego submitted."]
);
ANALYSES_SHEETS.push(
  ["employee-share-plan", "Anthropic’s employee share plan", "One decision, disclosure limit or figure in the published account of Anthropic’s employee matching plan and voting proxies."],
  ["mcguire-checks", "Chris McGuire’s chip claims", "One of Kevin Bass’s published checks of a statement by Chris McGuire."]
);
// Main roles of former officials and payments to the Long-Term Benefit Trust.
ANALYSES_SHEETS.push(
  ["biden-officials-destinations", "Main destinations of Biden officials", "One person on the Dec. 19, 2026 list of selected Biden administration officials."],
  ["anthropic-trust-funding", "Payments to the Trust and annual rates", "One payment period for Anthropic’s Long-Term Benefit Trust or one annual cash rate for trustee service."]);
ANALYSES_SHEETS.push(["anthropic-own-rules", "Anthropic’s rules for releasing models", "One selected provision in one effective version of Anthropic’s Responsible Scaling Policy."]);
ANALYSES_SHEETS.push(
  ["anthropic-customer-terms", "Anthropic’s customer terms", "One saved copy of a usage policy or set of console, business or consumer terms."],
  ["anthropic-product-safeguards", "Anthropic’s product safeguards", "One step for released models or the separate exception for internal research models."]);
// Who funds the AI safety field, from analyses_funders41.py.
ANALYSES_SHEETS.push(
  ["funder-awards-by-year", "Coefficient Giving’s awards by group and year", "One organization in one award year on Coefficient Giving’s list of grants, all subjects."],
  ["first-money-by-group", "First money of 68 groups", "One group and the first outside money that a public record shows for it."],
  ["ftx-grantees-next-funder", "After FTX", "One organization on the FTX Future Fund’s grant lists and the money it got after the fund collapsed."],
  ["ai-journalism-grants", "Money for AI journalism", "One grant, payment, pledge or gift for journalism about AI."],
  ["funder-fields-compared", "One funder, four fields", "One of four fields in which Coefficient Giving, formerly Open Philanthropy, makes grants, with two measures of the groups it funds."],
  ["safety-nonprofits-record", "Who has the AI money", "One name on Coefficient Giving’s list of AI grants, as a public repository read it on Dec. 21, 2026."]
);
// The large lobbying tables (analyses_lobby41.py) keep each distinct value once. Rows are made on first use, on the Data page or for a download.
function unpackTable({length:rows,columns}){
  const out=Array.from({length:rows},()=>({}));
  // two passes: an address is joined from columns that can stand after it
  for(const joined of [false,true])for(const [key,how,a,b] of columns)for(let i=0;i<rows;i++)
    if(how!=='join')out[i][key]=how==='rows'?a[i]:a[b[i]];
    else out[i][key]=joined?a.map((x,j)=>j%2?out[i][x]:x).join(''):'';
  return out;
}
for(const [name,held] of Object.entries((data.analyses||{}).tables||{}))if(held.columns){
  let rows;
  Object.defineProperty(data.analyses.tables,name,{enumerable:true,configurable:true,get:()=>rows??=unpackTable(held)});
}
ANALYSES_SHEETS.push(
  ["ai-lobbying-growth", "Lobbying growth by company", "One company or advocacy body, with its own lobbying expenses for January to September of 2024, 2025 and 2026."],
  ["ai-lobbying-ai-share", "How much lobbying names AI", "One company, with the lines of its own lobbying reports and how many name AI, for each year from 2021."],
  ["ai-lobbyists-former-posts", "Lobbyists with past government posts", "One company, with the people named as its lobbyists and how many list a covered government post."],
  ["ai-lobbyist-offices", "Offices in those past posts", "One office, with the number of lobbyists whose listed posts name it."],
  ["ai-lobbying-quarters", "AI company lobbying by quarter", "One company and quarter, with its own expenses and its outside firms’ income in separate columns."],
  ["ai-lobbying-filings", "AI company lobbying reports", "One federal lobbying report in force, for an AI company, a large technology company or an advocacy body."],
  ["ai-lobbying-firms", "Lobbying firms of AI companies", "One outside firm and one company it lobbied for."],
  ["ai-lobbying-issues", "What the lobbying reports name", "One issue line of one report, as filed, with the AI words, bill numbers and offices in it."],
  ["ai-lobbyists", "Lobbyists named for AI companies", "One lobbyist, registrant and company, with the covered government posts as filed."],
  ["ai-lobbying-bills", "Bills in the lobbying reports", "One bill named by number in these reports, with how many companies’ reports name it."]);
// Federal committees active on AI policy, from analyses_pacs41.py.
ANALYSES_SHEETS.push(
  ["ai-political-committees", "AI political committees", "One federal political committee on the list of eleven active on AI policy in the 2026 cycle."],
  ["ai-committee-donors", "Donors to AI committees", "One donor to one listed committee, with that donor’s receipts added together."],
  ["ai-committee-transfers", "Transfers between AI committees", "One payment from one listed committee to another, as the receiving committee reported it."],
  ["ai-committee-sources", "Sources of AI committees’ money", "One listed committee with its receipts divided by kind of source."],
  ["ai-committee-money-by-race", "AI committees’ spending by race", "One candidate in one federal race with the listed committees’ independent spending for and against that candidate."]);
// People and holdings from analyses_people41.py.
ANALYSES_SHEETS.push(
  ["lab-shareholders", "Holders of AI lab stakes", "One holder of a stake in Anthropic or OpenAI, as a public record names it."],
  ["people-moves", "Dated roles across organizations", "One role held by one person, with the dates its records give."],
  ["government-ai-posts", "Government AI posts", "One person on one of three dated lists of government AI posts."],
  ["grant-seats", "Offices around a grant", "One person and one award, with the offices that tax returns and other records list on both sides."]
);
// Federal contracts, in the order of tools/analyses_contracts41.py.
ANALYSES_SHEETS.push(
  ["ai-federal-contracts", "Federal contracts and AI companies", "One federal award: a contract with an AI company, or an order from another seller that names an AI product."],
  ["ai-contracts-by-agency", "Contract money by company and agency", "One company and one agency, or one company and all agencies together."],
  ["ai-onegov-offers", "GSA’s AI offers for the government", "One AI offer for the whole government, announced by the General Services Administration."]
);
// Hearings on AI and chips from analyses_witness41.py.
ANALYSES_SHEETS.push(
  ["ai-hearings-all", "Hearings on AI and chips", "One congressional hearing whose title names AI, chips or autonomous vehicles or vessels."],
  ["ai-hearing-witnesses", "Witnesses at AI and chip hearings", "One witness at one hearing in the table ai-hearings-all, as the committee lists them."],
  ["ai-witness-kinds", "Kinds of witnesses at AI and chip hearings", "One kind of organization among the witnesses at hearings on AI or chips."],
  ["ai-witness-organizations", "Organizations of witnesses at AI and chip hearings", "One organization listed for a witness at a hearing on AI or chips."],
  ["ai-hearings-by-committee", "AI and chip hearings by committee", "One committee, or two that sat together, with its hearings on AI or chips by year."],
  ["ai-hearing-titles-checked", "Hearing titles checked for AI and chips", "One title that names a listed word or comes close to one."]
);
// Seven later entries of the gifts study, in the order of analyses_studya41.py.
ANALYSES_SHEETS.push(
  ["employee-and-pac-gifts", "Employee gifts beside each company’s PAC", "One company, with the members its own PAC paid and how many of them also reached the gift line in personal gifts."],
  ["first-gifts-by-member", "First personal gift and first AnthroPAC payment", "One member paid by AnthroPAC, with the first personal gift and the first PAC payment that stood."],
  ["lutnick-statements-and-records", "Statements at the export controls hearing and the record", "One statement by the Commerce Secretary or a senator at the Dec. 17, 2026 hearing, beside an official record."],
  ["bis-funding-vote", "Banking senators on the fiscal 2026 spending law", "One member of the Senate Banking Committee, with the vote on passage of H.R. 6938."],
  ["bis-funding-amounts", "Money asked for and given to the export control bureau", "One amount for the Bureau of Industry and Security at one step of a fiscal year’s budget."],
  ["entity-list-vote-rule", "How the Entity List committee votes", "One step in how U.S. agencies decide who is on the Entity List."],
  ["entity-list-november-additions", "The November 2026 additions to the Entity List", "One entry added to the Entity List by the rule effective Nov. 23, 2026."],
  ["pause-bill-text", "The bill to pause advanced AI", "One provision of S. 5493, one cosponsor count from a dated file, or one senator’s post calling for a pause."],
  ["nvidia-ecosystem-warning", "What Nvidia said about rivals and China", "One passage in an Nvidia filing, or one press account, about export limits and competitors."],
  ["chip-bill-in-committee", "Senators and the Chip Security Act", "One senator on the study’s list of Dec. 7, 2026, with any role on S. 1705."],
  ["chip-bill-dates", "Dates in the Chip Security Act’s path", "One dated step for S. 1705, a related House bill or the export controls hearing."]);
// Short analyses of eight public studies, in the order of analyses_studyb41.py.
ANALYSES_SHEETS.push(
  ["model-testing-bills-gifts", "Backers of bills for a government check of AI models", "One sponsor or cosponsor of six bills that would have a government body test or evaluate an AI model."],
  ["model-testing-gift-groups", "Backers of the six bills beside all other members", "One group of members, with how many had gifts from people who name Anthropic."],
  ["model-testing-bills", "Ten AI bills and what each asks of a developer", "One bill on AI developers: eight the study read in full, and two newer ones known by title only."],
  ["s6088-senators", "Gifts to the senators on S. 6088 and four committee leaders", "One of eight senators on S. 6088 or four Armed Services Committee leaders, with gifts since Jan. 1, 2025 by the employer the giver named."],
  ["s6088-counting-rules", "The same comparison under eight counting rules", "One way to count personal gifts to the eight senators on S. 6088."],
  ["posts-in-48-hours", "Members who posted on AI, chips or China in 48 hours", "One member of Congress found posting on the listed subjects from Dec. 17 to 19, 2026, with gifts from three kinds of giver."],
  ["posts-in-48-hours-list", "The posts found in those 48 hours", "One post on X by a member of Congress on AI, chips, Nvidia, the Commerce Secretary, China and technology, Big Tech or data centers."],
  ["posts-in-48-hours-comparison", "Members who posted beside everyone else, by chamber", "One chamber and one kind of gift, for members found posting and for all other members."],
  ["bores-race-money", "Outside spending in New York’s 12th District primary", "One committee that spent on its own for or against Alex Bores in the 2026 primary."],
  ["bores-gifts-by-employer", "Employers named by givers to the Bores campaign", "One employer named on the campaign’s first report, for late 2025, with $20,000 or more in gifts."],
  ["anthropic-outside-firms", "Anthropic’s outside lobbying firms in 2026", "One outside firm that reported lobbying income from Anthropic in 2026."],
  ["anthropic-lobbyists-by-quarter", "Lobbyists named for Anthropic, by quarter", "One quarter, with the people named as lobbyists on reports by or for Anthropic."],
  ["reid-hoffman-giving", "Reid Hoffman’s political money by kind of recipient", "One kind of political recipient, with the money the public filings carry in Reid Hoffman’s name."],
  ["reid-hoffman-recipients", "Every recipient of Reid Hoffman’s political money in the count", "One recipient of political money in Reid Hoffman’s name, all election cycles added."],
  ["metr-published-record", "METR on how it reviewed Anthropic’s models", "One passage from METR’s reports of Dec. 22, 2026 on who did the work, who checked it and what Anthropic could do."],
  ["metr-review-roles", "Who did what in METR’s review", "One question about who did part of METR’s review of Anthropic’s models, with the answer in METR’s report."]);
// Reported trades from analyses_trades42.py.
ANALYSES_SHEETS.push(
  ["member-ai-trades", "Reported trades in AI and chip companies", "One trade in a listed AI or chip company that a sitting member of Congress reported."],
  ["member-ai-trades-by-member", "Reported trades by member", "One sitting member who reported a trade in a listed AI or chip company."],
  ["member-ai-trades-by-company", "Reported trades by company", "One company on the fixed list of AI and chip companies, with its reported trades."],
  ["member-trade-reports-not-read", "Trade reports not read", "One trade report by a sitting member that this count could not read."]);
// Gifts by employer and member, from analyses_employers41.py.
ANALYSES_SHEETS.push(
  ["employer-gifts-by-member", "Gifts by employer and member", "One employer and one member whose own committees received gifts from its people. One row an employer holds all gifts not assigned to a member."],
  ["employer-gifts-by-recipient-kind", "Gifts by employer and kind of committee", "One employer and one kind of receiving committee."],
  ["members-by-employers", "Members by number of employers", "One member on the roster, with the number of the 21 employers whose people gave to the member’s own committees."],
  ["employers-member-reach", "How far each employer’s people reached", "One of the 21 employers, with the members its people reached at any amount and at $200, $1,000 and $3,500 or more."]);
// Tax returns of AI groups from analyses_finances43.py.
ANALYSES_SHEETS.push(
  ["safety-group-returns", "Tax returns of AI groups", "One yearly tax return of one nonprofit or foundation that this site names."],
  ["safety-group-pay", "Pay on those returns", "One person on one return of an AI group or funder."],
  ["safety-group-pay-compared", "Best-paid officers beside similar charities", "One AI charity and its best-paid full-time officer in a year that ended in 2024."],
  ["safety-groups-without-returns", "Groups without a return", "One group, project or fund named on this site with no US tax return of its own in safety-group-returns."]
);
// Payments by company PACs, from analyses_pacpay43.py.
ANALYSES_SHEETS.push(
  ["ai-company-pac-payments", "Payments by company PACs", "One payment by a company’s own PAC to a political committee, or one voided or returned payment."],
  ["ai-company-pac-reach", "Members paid by company PACs", "One company’s own PAC, with the members of Congress whose committees it paid and its other payments."]);
// Twice-yearly payment reports from analyses_events43.py.
ANALYSES_SHEETS.push(
  ["ai-company-contribution-lines", "AI company payment lines under the lobbying law", "One payment line on a twice-yearly contribution report of an AI company or of a lobbyist it employs."],
  ["ai-company-contribution-reports", "AI company contribution reports", "One twice-yearly contribution report in force, by an AI company or a lobbyist it employs."],
  ["ai-company-event-payments", "Event payments by payee, company and year", "One payee, company and year, with the event payments the company reported."],
  ["ai-company-event-totals", "Event payments by company", "One company that files its own lobbying reports, with its reported event payments by year."],
  ["ai-company-event-payees", "Event payments by payee", "One payee of the event payments, with the amounts by year."],
  ["ai-company-event-members", "Event payments that name one member", "One member of Congress named as the only honoree of at least one event payment."],
  ["ai-company-inaugural-gifts", "Inaugural gifts of AI companies", "One AI company and one inauguration, 2025 or 2021, with the gift in the committee’s list or in the company’s lobbying-law report."],
  ["ai-company-library-gifts", "Gifts to presidential library foundations", "One presidential foundation and one company, or its in-house lobbyists, with the gifts reported."]);
// Recorded votes from analyses_votes43.py.
ANALYSES_SHEETS.push(
  ["ai-roll-call-votes", "Recorded votes on AI", "One recorded vote in the House or Senate on AI or chip exports since January 2019."],
  ["ai-member-votes", "How each member voted on AI", "One member on one of the recorded votes in ai-roll-call-votes."],
  ["ai-measures-passed-without-names", "AI measures passed without names", "One time a chamber passed an AI or chip export measure, or agreed to an amendment about AI, without recording names."],
  ["ai-bills-floor-summary", "AI bills on the floor, in brief", "One count of AI and chip export bills on the floor of Congress since January 2019."],
  ["house-shortcut-votes-by-party", "House shortcut votes by party", "One party’s yes and no votes in House votes that used the two-thirds shortcut, on all subjects or on AI and chip export bills, over all days or in one period."]);
// AI tools in the federal inventories, in the order of tools/analyses_usecases43.py.
ANALYSES_SHEETS.push(
  ["agency-ai-use-cases", "AI uses that name a company or model", "One entry of a federal AI inventory that names a company or its AI model."],
  ["agency-ai-inventories", "AI inventories by agency and year", "One agency in one year of the federal AI inventories, also where the agency is not in the file."],
  ["agency-ai-names-by-year", "AI names in the inventories, by year", "One company or AI product name, counted by year in the federal AI inventories."],
  ["claude-entries-in-later-lists", "Claude in the agencies’ later lists", "One 2025 entry or short-form line that names Claude, looked up in the list its agency posts now."],
  ["claude-order-and-list-dates", "Order, court and AI lists, by date", "One dated event: the order to stop using Anthropic’s technology, a court ruling, a deadline for the lists, or a saved list that names Claude."]
);
// Comments on AI and chip rules, in the order of tools/analyses_comments41.py.
ANALYSES_SHEETS.push(
  ["ai-rule-comments", "Comments on federal AI and chip rules", "One comment by an AI company, policy group or trade association on one federal request about AI or chips."],
  ["ai-rule-requests", "Federal requests for comments on AI and chips", "One federal rule or request for comments on AI or advanced chips."],
  ["ai-rule-commenters", "Who answered which request", "One commenter, with a column for each request."]
);
// Lobbying in two states, in the order of tools/analyses_statelobby43.py.
ANALYSES_SHEETS.push(
  ["state-ai-lobbying", "Lobbying reports in two states", "One lobbying report filed in California or New York by an AI company, technology company, investor or AI policy group."],
  ["state-ai-lobbying-years", "Lobbying in two states by year", "One company or group in one state, with the lobbying total it reported there for each year since 2021."],
  ["state-ai-lobbying-bills", "Who named three AI safety bills", "One company or group that reported lobbying on SB 1047, SB 53 or New York’s RAISE Act."],
  ["state-ai-lobbying-firms", "Lobbying firms in two states", "One lobbying firm paid by one company or group in one state."],
  ["state-ai-lobbying-payees", "Payments to other organizations", "One organization that one filer paid to influence California’s government, other than a lobbying firm."]
);
// White House visits, from analyses_visits43.py.
ANALYSES_SHEETS.push(
  ["wh-ai-visits", "White House visits by people in AI", "One entry in the White House visitor logs for one person at an AI company, funder or policy group, confirmed by a fact about the visitor."],
  ["wh-ai-visits-by-organization", "White House meetings by organization", "One company, funder or policy group, with its confirmed White House meetings and the people who came, by year."],
  ["wh-ai-visits-by-person-visited", "White House meetings by person visited", "One person visited, as the logs name them, with the confirmed meetings."],
  ["wh-visitor-log-files", "White House visitor files", "One visitor file the White House published, with its number of records and the matches found in it."]);
// Gifts and AI committees’ spending in one race, from analyses_races43.py.
ANALYSES_SHEETS.push(
  ["race-gifts-and-ads", "Gifts and AI committees’ spending in one race", "One candidate in one 2026 race for Congress where both a listed AI committee spent money and people who name Anthropic as employer gave to a candidate."],
  ["race-gifts-by-employer", "Races with gifts and AI committees’ spending, by employer", "One employer, with the number of races where people who name it gave to a candidate and AI committees spent money."]);
// AI tools bought by House offices and committees, from analyses_buyers45.py.
ANALYSES_SHEETS.push(
  ["house-ai-subscriptions", "AI payments by House offices", "One payment line in the House’s spending report that names an AI company or its product as the seller, or Copilot as the program."],
  ["house-ai-offices", "House offices and the AI tools they bought", "One House office that paid for an AI tool."],
  ["house-ai-by-quarter", "House spending on AI tools by quarter", "One quarter of the House’s spending report."],
  ["campaign-ai-purchases", "AI payments by federal committees", "One payment line in a federal committee’s report whose payee is an AI company or its product."],
  ["campaign-ai-buyers", "Federal committees that bought AI tools", "One federal committee that paid for an AI tool."],
  ["ai-names-in-spending-records", "AI names searched in spending records", "One AI name searched in one set of spending records."]);
// Company gifts in six states, in the order of tools/analyses_states45.py.
ANALYSES_SHEETS.push(
  ["company-state-gifts", "Company gifts in six states", "One gift from a tech company’s own funds to a candidate, party or committee in one of six states."],
  ["company-state-gifts-by-state", "Company gifts by state", "One tech company, with its gifts in six states since January 2025."],
  ["california-company-committees", "Who received the companies’ money in California", "One candidate, party or committee that a tech company gave to in California since January 2025."],
  ["company-committee-spending", "What the companies’ committees paid for", "One candidate, firm or group that one of three committees spent money on."],
  ["board-member-california-gifts", "Reed Hastings’s gifts in California", "One candidate or committee in California that Reed Hastings gave to since January 2025."]
);
// Nvidia stock sold by insiders and held by public funds, from analyses_nvidia45.py.
ANALYSES_SHEETS.push(
  ["nvidia-insider-sales", "Nvidia stock sold by insiders", "One day of stock sales by one Nvidia officer or director, as one SEC form reports it."],
  ["nvidia-insiders", "Nvidia insiders who sold stock", "One officer or director who sold Nvidia stock."],
  ["nvidia-insider-years", "Nvidia insider sales by year", "One year of stock sales by Nvidia’s officers and directors."],
  ["nvidia-public-funds", "Public funds that held Nvidia", "One public pension fund, state fund or central bank that reported Nvidia shares."]);
// Data centers in lobbying reports, bills and two places, from analyses_centers45.py.
ANALYSES_SHEETS.push(
  ["data-center-lobbying", "Clients that named data centers in lobbying reports", "One client whose quarterly lobbying reports named data centers."],
  ["data-center-lobbying-by-year", "Data center lobbying by year", "One year of lobbying reports that named data centers."],
  ["data-center-lobbying-subjects", "Data center lobbying by subject", "One subject heading of lobbying reports under which clients named data centers."],
  ["data-center-bills", "Bills on data centers in this Congress", "One bill of the 119th Congress that names data centers in a title or official summary, from status files of Dec. 23, 2026."],
  ["oregon-data-center-tax-breaks", "Data centers in Oregon’s tax break lists", "One entry of a data center company, or of a tech company whose property is not described, in an Oregon list of property tax exemptions."],
  ["oregon-tax-break-totals", "Oregon’s tax break programs by year", "One yearly Oregon list of property tax exemptions."],
  ["prince-william-data-centers", "Data center projects in Prince William County", "One data center project in Prince William County, Virginia."],
  ["prince-william-data-center-status", "Data center buildings in Prince William County", "One status of data center buildings in Prince William County, Virginia."]);
// Lobbying: other clients, companies abroad and offices, from analyses_lobbyists45.py.
ANALYSES_SHEETS.push(
  ["anthropic-outside-lobbyists", "Anthropic’s outside lobbyists", "One person an outside firm named as lobbyist for Anthropic since 2025."],
  ["anthropic-lobbyist-clients", "Other clients of Anthropic’s lobbyists", "One other client for which the same firm named one of Anthropic’s outside lobbyists."],
  ["anthropic-firms-technology-clients", "Technology companies at Anthropic’s firms", "One technology company and one lobbying firm that also works for Anthropic, or a company that shares neither."],
  ["outside-lobbyist-client-counts", "Clients of outside lobbyists, by company", "One company, with the number of other clients its outside lobbyists have."],
  ["foreign-technology-lobbying", "Lobbying by technology companies abroad", "One Chinese technology company, chip maker abroad or joint venture that reports federal lobbying."],
  ["foreign-technology-lobbying-years", "Lobbying from abroad, by year", "One such company in one year."],
  ["foreign-technology-lobbying-reports", "Lobbying from abroad, every report", "One quarterly lobbying report for such a company."],
  ["ai-company-offices-by-year", "Offices AI companies name, by year", "One AI company in one year, with the number of lobbying reports that name each group of offices."],
  ["ai-company-offices-as-printed", "Offices AI companies name, as printed", "One federal office named in one AI company’s lobbying reports of one year."]);
// Tech spending, pools named after AI labs and the Entity List, from analyses_money45.py.
ANALYSES_SHEETS.push(
  ["big-tech-spending-reports", "Big tech spending on property, by report", "One amount a company reported for property and equipment: a fiscal year, or the months since."],
  ["big-tech-spending-by-company", "Big tech spending on property, by company", "One of five technology companies, with its spending on property and equipment by fiscal year."],
  ["ai-lab-named-pools", "Private pools named after AI labs", "One private pool with Anthropic, OpenAI or xAI in its name that filed a Form D notice."],
  ["ai-lab-pools-by-lab", "AI lab pools by company named", "One AI company, with the private pools that carry its name."],
  ["ai-lab-pools-by-month", "AI lab pools by month", "One month, with the pools whose first notice was filed in it."],
  ["entity-list-china-names", "Names in China on the Entity List", "One name, or bare address, in China or Hong Kong that the Commerce Department put on its Entity List."],
  ["entity-list-china-years", "Entity List names in China by year", "One year of additions to and removals from the Entity List."],
  ["entity-list-china-days", "Entity List names in China by day", "One day on which names in China or Hong Kong went on the Entity List."]);
// The chip rules and the chip bill, from analyses_chips44.py.
ANALYSES_SHEETS.push(
  ["chip-bill-path", "Earlier bills in the chip bill S. 6088", "One earlier bill of the 119th Congress, with the words it shares with the House defense bill and with S. 6088."],
  ["chip-bill-sections", "Sections of the defense bill beside S. 6088", "One section of the House defense bill H.R. 11244, with the words that also stand in S. 6088."],
  ["chip-bill-steps", "Steps of the chip bill", "One dated step of the House defense bills H.R. 8800 and H.R. 11244 or of the chip bill S. 6088."],
  ["chip-export-conditions", "Chip export rules by date", "One change of 2026 to the U.S. export rules for advanced chips, chip know-how or AI model weights, one repeat of an older rule, or one date set for later."],
  ["chip-control-costs", "Costs companies tie to export limits", "One dollar amount that a company tied to U.S. export limits in a filing with the Securities and Exchange Commission."],
  ["chip-money-benefits", "Chip money, credits and licensed sales", "One award, receipt, booked sum, tax credit, loan or licensed sale of one firm."]);
// AI and export control bills, from analyses_bills44.py.
ANALYSES_SHEETS.push(
  ["ai-chip-bills-since-2013", "AI and export control bills since 2013", "One bill or resolution in Congress since 2013 with a provision on AI or on export controls."],
  ["ai-chip-bill-roles", "Signatures on AI and export control bills", "One member’s signature on one AI or export control bill, as sponsor or cosponsor."],
  ["ai-chip-bills-by-congress", "AI and export control bills by Congress", "One two-year Congress, with its AI bills by sponsor and result, its export control bills, and all bills and resolutions introduced."],
  ["ai-chip-bill-members", "Members on AI and export control bills", "One member of Congress, past or present, who signed at least one AI or export control bill since 2013."],
  ["ai-bill-committee-votes", "Committee votes on AI and export control bills", "One committee vote of the 119th Congress to approve an AI or export control bill."],
  ["ai-bill-backer-positions", "Backers’ positions in committee", "One member who had signed an AI or export control bill before their committee voted on it in the 119th Congress."],
  ["ai-bill-backers-on-the-floor", "Backers on the House floor", "One backer of an AI or export control bill and their vote when the House passed it, for bills a committee had approved."]);
// Lobbying clients on AI and chip export bills, from analyses_lobbybills44.py.
ANALYSES_SHEETS.push(
  ["ai-chip-bill-lobbying", "Lobbying clients by AI and chip export bill", "One AI or chip export bill in Congress since 2013, with the lobbying clients whose federal reports print its number."],
  ["ai-chip-bill-lobbying-clients", "Clients that named each bill", "One bill and one lobbying client whose federal reports print its number."],
  ["frontier-act-clients", "Clients naming the FRONTIER Act", "One lobbying client whose report for the third quarter of 2026 names the FRONTIER Act or a bill called much like it."],
  ["anthropic-bills-other-clients", "Other clients on Anthropic’s bills", "One bill named by number in Anthropic’s federal lobbying reports, with the other clients that named it."]);
// AI bills in the states, from analyses_states44.py.
ANALYSES_SHEETS.push(
  ["anthropic-state-lobbying", "Anthropic on state lobbying registers", "One state whose lobbying register lists Anthropic."],
  ["ai-companies-in-state-registers", "AI companies on state lobbying registers", "One state lobbying list, with whether it shows Anthropic and other AI companies."],
  ["anthropic-state-bills", "State bills that registers tie to Anthropic", "One bill that a state lobbying register or report ties to Anthropic."],
  ["state-bill-positions", "Company positions on the same state bills", "One bill in Nebraska or Colorado, with the word the register prints for each company."],
  ["state-ai-size-lines", "State AI bills with a size line", "One state AI bill whose text sets a line by size or exempts small business."],
  ["state-ai-size-changes", "How size lines changed", "One change of a size line, between versions of a bill or by a later law."],
  ["state-ai-bills-by-state", "State AI bills read, by state", "One state, with the AI bills this site read and those that set a size line."],
  ["model-weights-in-law", "Model weights in law", "One law, rule or bill in which releasing a model’s weights changes what is asked."]);
// Signers, meetings, penalties and chip cases, from analyses_officials44.py.
ANALYSES_SHEETS.push(
  ["chip-rule-signers", "Officials who signed chip export documents", "One official who signed a chip export document of the Federal Register, with a private job before or after on record."],
  ["chip-rule-documents", "Signed chip export documents", "One document of the Federal Register on exports of chips, chipmaking equipment or fast computers, with the official who signed it."],
  ["diffusion-rule-meetings", "White House meetings on chip rules", "One meeting of the Office of Information and Regulatory Affairs on the AI Diffusion rule or on a chip rule of October 2023, held or missed."],
  ["chip-rule-meeting-counts", "White House meetings per chip rule", "One chip export rule number with the meetings that the office lists for it."],
  ["ai-penalties", "AI and chip penalties", "One case with an amount ordered, agreed or paid, or one law written for AI with no payment found."],
  ["chip-smuggling-cases", "Defendants in AI chip smuggling cases", "One person or company named by the Justice Department in a case about AI chips sent to China."]);
// Late reports and committee seats from analyses_trades46.py.
ANALYSES_SHEETS.push(
  ["late-ai-stock-reports", "AI stock trades reported after day 45", "One trade in a listed AI or chip company first reported more than 45 days after it."],
  ["late-ai-stock-reports-by-member", "Late trade reports by member", "One sitting member with at least one such trade."],
  ["late-ai-stock-reports-by-group", "Late trade reports by year and group", "One group of trades, such as a chamber, a year or a length of delay."],
  ["ai-stock-reports-checked", "Trades that only looked late", "One trade that stands in a report filed over 45 days after it and is not counted as late."],
  ["ai-stock-trades-by-committee", "AI stock trades by committee", "One committee that handles AI or chips, or a group of members."],
  ["ai-stock-trades-by-seat", "AI stock trades by member and committee", "One sitting member and one of the twelve committees they sat on since January 2023."]);
// Officials’ trades from analyses_officials46.py.
ANALYSES_SHEETS.push(
  ["officials-ai-trades", "Officials’ trades in AI and chip companies", "One trade in a listed AI or chip company in a report of an executive branch official."],
  ["officials-ai-trades-by-official", "Officials’ trades by official", "One of 36 officials whose reports were looked up."],
  ["officials-ai-trades-by-company", "Officials’ trades by company", "One company on the fixed list, with the trades officials reported in it."],
  ["officials-trade-reports", "Officials’ disclosure reports", "One disclosure report of these officials in the ethics office’s public index."]);
// Congress and the executive branch side by side, from analyses_both46.py.
ANALYSES_SHEETS.push(
  ["ai-stock-trades-people", "AI stock trades, Congress and officials", "One member of Congress or executive branch official whose reports were looked up, with trades in AI and chip companies since Jan. 20, 2025."]);
// Positions on AI bills, in the order of tools/analyses_positions46.py.
ANALYSES_SHEETS.push(
  ["ai-bill-positions", "Positions on AI bills", "One statement of an AI company or a large group on one AI bill."],
  ["ai-bill-position-counts", "Positions on AI bills, counted", "One AI company or group, with the bills it backed and opposed."],
  ["ai-bill-position-outcomes", "What became of the bills", "One group and side, with the bills that became law."]
);
// The AI committees’ spending of 2026 and the members of the new Congress. From analyses_newcongress46.py.
ANALYSES_SHEETS.push(
  ["ai-spending-new-congress", "AI committees’ spending and the new Congress", "One member of the new Congress in whose 2026 race a listed AI committee spent money."],
  ["ai-spending-not-elected", "AI committees’ spending on candidates who did not take the seat", "One candidate a listed AI committee spent for or against in 2026 who did not win the seat."]);
// Grants from donor-advised funds to AI groups. From analyses_donorfunds46.py.
ANALYSES_SHEETS.push(
  ["donor-fund-grants", "Grants to AI groups from donor-advised funds", "One line of a donor-advised fund’s tax return that names an AI group."],
  ["donor-fund-years", "Donor-advised funds, year by year", "One yearly tax return of one donor-advised fund."],
  ["donor-fund-income-shares", "Fund grants beside the groups’ income", "One AI group in one calendar year, with its income and the grants from funds with the same year."]);
// Federal awards to policy groups. From analyses_policyfed46.py.
ANALYSES_SHEETS.push(
  ["policy-group-federal-awards", "Federal awards to policy groups, by agency", "One group, federal fiscal year, agency and kind of award."],
  ["policy-group-federal-years", "Federal awards to policy groups, by year", "One group in one federal fiscal year."],
  ["policy-group-federal-totals", "Federal awards to policy groups, six years", "One group with its federal awards of six fiscal years."]);
// Lawsuits against OpenAI and Anthropic, from analyses_suits46.py.
ANALYSES_SHEETS.push(
  ["ai-company-lawsuits", "Lawsuits against OpenAI and Anthropic", "One federal lawsuit that names OpenAI or Anthropic as a defendant."],
  ["ai-company-lawsuit-subjects", "Those lawsuits by subject", "One subject of these lawsuits."]);
// Visa filings, from analyses_pay46.py.
ANALYSES_SHEETS.push(
  ["ai-company-visa-pay", "Pay in AI companies’ visa filings", "One AI company in one year of visa filings."],
  ["ai-company-visa-technical-staff", "Technical staff in AI companies’ visa filings", "Technical staff of one AI company in one year of visa filings."],
  ["ai-company-visa-job-titles", "Visa filings by job title", "One job title of one AI company with at least three visa filings in 2026."]);
const analysesSheets=sheet=>{const T=(data.analyses||{tables:{}}).tables;return band('Tables of the short analyses')+ANALYSES_SHEETS.filter(([n])=>T[n]).map(([n,t,d])=>sheet(t,d,n,T[n])).join('');};
