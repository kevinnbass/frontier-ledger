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
  const pag=t.per_page?pagination(t.rows.length,t.per_page):null,rows=pag?pag.take(t.rows):t.rows;
  const total=t.total?`<tr class="giving-total">${t.total.map((x,i)=>cols[i].header?`<th scope="row">${esc(x.text)}</th>`:`<td data-label="${esc(cols[i].heading)}"${cols[i].numeric?' class="amount"':''}>${esc(x.text)}</td>`).join('')}</tr>`:'';
  const csv=briefData().base+t.csv;
  return `<section class="staff-group"${pag&&pag.html?' data-results aria-label="'+esc(t.title)+'"':''}>${band(t.title)}${note(`From the table ${external(briefData().base+t.about,t.name)}${t.filter?(t.filter_words?', rows ':', rows where ')+esc(t.filter):''}. ${external(csv,'The whole table as CSV')}.${t.coded?' '+esc(t.coded_note||'The table holds the repository’s codes; this page shows them in words.'):''}`)}`+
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
    `</div></article>`);
}
const briefEntry=b=>anchor(href('analysis/'+b.slug),(b.card?`<img class="posted-thumb" src="${briefImg(b)}" width="${b.card.w}" height="${b.card.h}" alt="" loading="lazy">`:'')+
  `<div>${stamp(b.kicker)}<h3>${esc(b.headline)}</h3><p>${esc(b.dek)}</p></div>`,'feature brief-entry'+(b.card?'':' brief-plain'));
// the one group the Analysis index adds: the briefs of the scope shown
function briefsGroup(){
  const list=SCOPES_ON?briefsIn(inIndustry()?'industry':'network'):briefList();
  if(!list.length)return '';
  return `<section class="posted-group briefs-group">${band('Short analyses')}${prose('Each makes one point from one of the site’s tables, with the table, what it does not show and its sources.')}<div class="more-stories">${list.map(briefEntry).join('')}</div></section>`;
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
const analysesSheets=sheet=>{const T=(data.analyses||{tables:{}}).tables;return band('Tables of the short analyses')+ANALYSES_SHEETS.filter(([n])=>T[n]).map(([n,t,d])=>sheet(t,d,n,T[n])).join('');};
