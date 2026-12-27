'use strict';
// Missing under an index.html kept from before this edition (rows.js, first lines)
if(!window.ledgerFirst){const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./rows.js',false);ask.send();script.textContent=ask.responseText;document.head.append(script);}
// AI safety: one funder's grants, the testing groups it has awarded grants to, its ties to Anthropic, and people who worked on both sides.
const safe=data.safety;
// The tabs come from the one table of sections in core.js.
const safeViews=Object.fromEntries(sectionNamed('safety').tabs.map(t=>[t.path.split('/')[1]||'',t.label]));
const safeList='https://coefficientgiving.org/funds/navigating-transformative-ai/#featured-grants';
const usd=n=>n>=1e9?'$'+(n/1e9).toFixed(2)+' billion':n>=1e6?'$'+(n/1e6).toFixed(n>=1e8?0:1)+' million':cash(n*100);
const safeTotal=sum(safe.grants,r=>r.usd), safePaid=sum(safe.testers,r=>r.usd);
const safeSides={anthropic:'Anthropic',coefficient:'Coefficient Giving'};
const safeName=id=>orgName(orgMap.get(id));
const safePage=r=>r.page?orgLink(r.page,r.org):`<span class="plain">${esc(r.org)}</span>`;
const safeYears=unique(safe.grants.map(r=>r.date.slice(0,4)));
const safeRecipients=descending(Array.from(groupBy(safe.grants,'org'),([org,rows])=>({org,page:rows[0].page,n:rows.length,usd:sum(rows,r=>r.usd),first:rows[0].date.slice(0,4),last:rows.at(-1).date.slice(0,4)})),r=>r.usd);
const safeByPage=indexBy(safeRecipients.filter(r=>r.page),'page');
for(const r of safe.grants)r.search=norm([r.org,r.listed||'',r.title,r.date].join(' '));
// Apply the testing-group filter before joining people. A role or source from
// another group must not be searched, displayed or downloaded under this filter.
const safeGroupPeople=pairs=>sorted(Array.from(groupBy(pairs,'name'),([name,rows])=>{
  const bio=rows.find(r=>r.biography)||rows[0];
  return {name,side:bio.side,other:bio.other,rows,urls:unique(rows.flatMap(r=>r.urls)),
    search:norm([name,safeSides[bio.side],...rows.flatMap(r=>[safeName(r.org),r.role,r.other])].join(' '))};
}),r=>r.name.split(' ').at(-1)+r.name);
const safePeople=safeGroupPeople(safe.both);
// The 40 groups of the evaluator study outside government, and those with a documented working tie to Anthropic.
const safeGroups=Object.keys(atlas.routes).filter(k=>orgMap.get(k).area!=='Public agencies'), safePaidIds=new Set(safe.testers.map(r=>r.id));
const safeWorked=ids=>ids.filter(k=>atlas.routes[k].includes('Engaged')).length;
const safeSource=u=>{const h=new URL(u).hostname.replace(/^www\./,'');return h==='web.archive.org'?'Archived page':h.includes('amazonaws.com')||h==='projects.propublica.org'?'Tax return':h==='ec.europa.eu'?'European Commission':h==='x.com'?'X profile':h.length>24?h.split('.').slice(-3).join('.'):h;};
const safeSources=list=>list.map(([label,url])=>external(url,label)).join('');

const safeCircle=indexBy(gov.circle,'name');
const safeTied=new Set(safe.ties.map(r=>r.name));
const safeArchiveLabel=r=>r.archive?({'Internet Archive index':'Indexed page','Internet Archive index at earlier address':'Indexed former address','Earlier study citation':'Cited page','Saved page and study citation':'Saved page','Saved page and Internet Archive index':'Saved page'}[r.archiveBasis]+' · '+date(r.captureDate)):'';
const safeGrantCsv=r=>({grant_id:r.id,award_date:r.date,recipient:r.org,as_listed:r.listed||r.org,title:r.title,amount_usd:r.usd,list:safeList,grant_link:r.archive||safeList,capture_date:r.captureDate||'',archive_label:safeArchiveLabel(r),link_basis:r.archiveBasis});
const safeTesterCsv=r=>({group:safeName(r.id),grants_on_any_subject:r.n,amount_usd:r.usd,grants_for_ai_work:r.ai,ai_amount_usd:r.ai_usd,first_award:r.first,latest_award:r.last,note:r.note||'',work_with_anthropic:r.work||'',source:r.url||'',also:r.also||'',also_source:r.also_url||''});
const safeTrusteeCsv=r=>({person:r.name,on_the_trust:r.when,group:r.org,post_there:r.post,grants_on_any_subject:r.n,amount_usd:r.usd,first_award:r.first,latest_award:r.last,sources:r.sources.map(s=>s[1]).join('; ')});
const safeTieCsv=r=>({person:r.name,at_coefficient_giving:r.funder,at_anthropic:r.anthropic,sources:r.sources.map(s=>s[1]).join('; ')});
const safePersonCsv=r=>({person:r.name,group:safeName(r.org),role_there:r.role,other_side:safeSides[r.side],role_on_other_side:r.other,sources:r.urls.join('; ')});
const safeBridgeCsv=r=>({person:r.name,at_anthropic:safeCircle.get(r.name)?.role||'',in_government:r.office,funded_group:r.org,role_there:r.role,dates:r.when||'',source:r.url});

// One column a year: rows {y,n}, the number above the column and the words a screen reader says.
function yearColumns(rows,top,say){
  const max=Math.max(...rows.map(r=>r.n));
  return `<div class="congress-bars quarters years" style="--n:${rows.length}">${rows.map(r=>`<div role="img" aria-label="${esc(r.y+': '+say(r.n))}"><b>${top(r.n)}</b><i style="--part:${(r.n/max).toFixed(4)}"></i><span data-short="’${r.y.slice(2)}">${r.y}</span></div>`).join('')}</div>`;
}
const safeYearColumns=()=>yearColumns(safeYears.map(y=>({y,n:sum(safe.grants.filter(r=>r.date.startsWith(y)),r=>r.usd)})),n=>(n/1e6).toFixed(n<1e7?1:0),usd);
function safeColumns(){
  return `<section class="inline-figure">${band('What it awarded each year',link('safety/grants','All '+safe.grants.length+' grants','textlink'))}${safeYearColumns()}${caption(`Millions of dollars by year of award. These are the grants the funder lists under “Navigating Transformative AI,” read on ${longDate(safe.read)}.`)}</section>`;
}
function safeTesters(){
  const unpaid=safeGroups.filter(k=>!safePaidIds.has(k));
  return `<section class="staff-group">${band('The testing groups it has awarded grants to',exportButton('testing-groups-paid',safe.testers,safeTesterCsv))}${prose(`The ${storyLink('evaluators','evaluator study')} covers ${safeGroups.length} groups outside government that test AI systems or sell testing services. This funder has made grants to ${safe.testers.length} of them, ${usd(safePaid)} in all. At least ${safe.testers.filter(r=>r.work).length} of the ${safe.testers.length} have also worked with Anthropic or had free use of its models, as have ${safeWorked(unpaid)} of the ${unpaid.length} with no grant from it.`)}`+
    table(th('Group','namecol')+th('Grants','amount')+th('Awarded','amount')+th('What it did with Anthropic'),safe.testers.map(r=>`<tr><th scope="row">${orgLink(r.id)}${r.note?`<small>${esc(r.note)}</small>`:''}</th><td data-label="Grants" class="amount">${r.n}</td><td data-label="Awarded" class="amount">${cash(r.usd*100)}</td><td data-label="What it did with Anthropic" class="stated">${r.work?external(r.url,r.work):'<span class="quiet">'+(r.also?'No work together found':'Nothing found')+'</span>'}${r.also?external(r.also_url,r.also):''}</td></tr>`).join(''),'directory staff-grid safe-testers')+
    note(`The amounts cover grants on any subject. RAND and SecureBio, for example, also had grants for work on biological risks. ${orgLink('metr')} has no grant in its own name on the list. It began inside ARC, which had two grants in 2022. A $10 million grant to RAND in 2025 points to Project Canary, which RAND and METR run together. CeSIA, one of the groups with no grant, was set up by EffiSciences, which had two grants in 2023. A grant from a shared funder is not a finding about any test.`)+'</section>';
}
function safeTies(){
  return `<section class="staff-group">${band('People at both the funder and Anthropic',exportButton('funder-and-anthropic',safe.ties,safeTieCsv))}`+
    table(th('Person','namecol')+th('At the funder')+th('At Anthropic')+th('Sources'),safe.ties.map(r=>`<tr><th scope="row"><span class="table-name">${personLink('ties',r.name,r.name)}</span></th><td data-label="At the funder">${esc(r.funder)}</td><td data-label="At Anthropic" class="stated">${esc(r.anthropic)}</td><td data-label="Sources" class="gov-links">${safeSources(r.sources)}</td></tr>`).join(''),'directory staff-grid gov-people')+
    note(`Mike Krieger, Anthropic’s chief product officer from May 2024, was ${external('https://www.openphilanthropy.org/research/co-funding-partnership-with-kaitlyn-trigger-and-mike-krieger/','a funding partner of the funder')} from 2015. With Kaitlyn Trigger, Krieger committed $750,000 over two years. Moskovitz did not say which foundation holds the shares. The list comes from public pages and may lack others.`)+'</section>';
}
function safeTrustees(){
  const people=unique(safe.trustees.map(r=>r.name));
  return `<section class="staff-group">${band('Groups led by Anthropic’s trustees',exportButton('groups-led-by-trustees',safe.trustees,safeTrusteeCsv))}${prose(`Anthropic’s Long-Term Benefit Trust has the power to elect a majority of its directors. Nine people have sat on it. ${capital(numberWord(people.length))} of them have led a group this funder has awarded grants to.`)}`+
    table(th('Trustee','namecol')+th('Group and post')+th('Grants','amount')+th('Awarded','amount')+th('Sources'),safe.trustees.map(r=>`<tr><th scope="row"><span class="table-name">${personLink('trustees',r.name,r.name)}</span><small>${esc(r.when)}</small></th><td data-label="Group and post" class="stated">${safePage(r)}<small>${esc(r.post)}</small></td><td data-label="Grants" class="amount">${r.n}</td><td data-label="Awarded" class="amount">${cash(r.usd*100)}</td><td data-label="Sources" class="gov-links">${safeSources(r.sources)}</td></tr>`).join(''),'directory staff-grid safe-trustees')+
    note('The amounts cover every grant to the group on the funder’s list, on any subject and in any year, before and after the trustee’s time there. Evidence Action and the Clinton Health Access Initiative work on global health. Effective Ventures also received money for projects it hosted. A grant to a group is not a payment to the person who leads it.')+'</section>';
}
function safeOfficials(){
  return `<section class="staff-group">${band('Officials and advisers with a role at a group it funds',exportButton('officials-at-funded-groups',safe.bridge,safeBridgeCsv))}${prose(`The ${link('government','Government','textlink')} pages list former officials around Anthropic and selected Biden administration officials. These ${numberWord(unique(safe.bridge.map(r=>r.name)).length)} have also held a role at a policy institute or research group that has had one of the AI grants.`)}`+
    table(th('Person','namecol')+th('In government')+th('At the funded group')+th('Source'),Array.from(groupBy(safe.bridge,'name'),([name,rows])=>`<tr><th scope="row"><span class="table-name">${personLink('bridge',name,name)}</span>${safeCircle.has(name)?`<small>Anthropic: ${esc(safeCircle.get(name).role)}</small>`:''}</th><td data-label="In government">${esc(rows[0].office)}</td><td data-label="At the funded group" class="stated">${rows.map(r=>`${safePage(r)}<small>${esc(r.role+(r.when?', '+r.when:''))}</small>`).join('')}</td><td data-label="Source" class="gov-links">${safeSources(unique(rows.map(r=>r.source+'\t'+r.url)).map(x=>x.split('\t')))}</td></tr>`).join(''),'directory staff-grid gov-people safe-people')+
    note('A grant to a group is not a payment to a person who worked there, and some of these roles ended before its first grant. University posts and jobs at OpenAI are left out.')+'</section>';
}
function safeOverview(){
  const late=sum(safe.grants.filter(r=>r.date>='2025'),r=>r.usd);
  return prose(`${orgLink('coefficient')}, called Open Philanthropy until November 2025, has awarded ${safe.grants.length} grants for work on advanced AI since 2015. They add up to ${usd(safeTotal)}. More than half of that, ${usd(late)}, was awarded in 2025 and 2026.`,
      'People have moved between the funder and Anthropic, and some have held roles at both. Dario Amodei advised the funder while at OpenAI, before starting Anthropic. Holden Karnofsky, its co-founder, joined Anthropic in January 2025. Luke Muehlhauser, who leads its grants on AI governance, sat on Anthropic’s board until May 2024. And seven of the nine people who have sat on the trust that elects most of Anthropic’s directors have led groups the funder has awarded grants to.')+
    links([link('safety/funders','Explore other funders’ lists','textlink')])+
    safeColumns()+safeTies()+safeTrustees()+safeTesters()+(safe.bridge.length?safeOfficials():'')+
    `<div class="gov-next">${[['safety/grants','All the grants',`${safe.grants.length} grants since 2015, with the recipient, the purpose and the amount.`],['safety/people','People on both sides',`${safePeople.length} people who have had a role at a testing group and at Anthropic or the funder.`],['analysis/evaluators','Who could evaluate the six companies?','Direct ties between 43 testing groups and the six companies that signed the September accord.']].map(([k,t,s])=>`<div>${link(k,t,'table-link')}${caption(esc(s))}</div>`).join('')}</div>`+
    sourceLinks([external(safeList,'The funder’s grant list'),external('https://coefficientgiving.org/governance/','Its boards'),storyLink('routes','Four ways to trace a link to Anthropic'),storyLink('metr','METR’s funding'),link('government/people','Former officials around Anthropic','textlink')]);
}
const safeOrders={date:'Newest first',usd:'Largest first',org:'Recipient A–Z'};
function safeOtherAwards(){
  const source='coefficient', list=safe.funders.find(s=>s.key===source);
  if(list.rows.held)return heldFacts().otherAwards;  // the finished sentence, without the list's rows
  const awards=list.rows.filter(r=>r.recipient==='MATS Research'&&r.date.startsWith('2025-')&&r.project.startsWith('AI Safety Fellowship'));
  const cite=r=>link('safety/funders',r.project+' ('+cash(Number(r.amount)*100)+', '+date(r.date)+')','textlink',{source,item:r.id});
  return 'Coefficient Giving lists '+link('safety/funders','other projects with AI or machine learning in their titles','textlink',{source})+
    ' under separate headings. Its '+esc(awards[0].program)+' program lists two awards to MATS Research for '+awards.map(cite).join(' and ')+'. ';
}
function safeGrantsPage(){
  const only=query.org&&safeByPage.get(query.org), order=pick(safeOrders,query.sort,'date'), clean=!hasFilters(['q','year','org']);
  const found=safe.grants.filter(r=>(!only||r.page===query.org)&&yearMatches(r)&&matches(r.search,query.q));
  const rows=order==='org'?sorted(found,r=>r.org+r.date):descending(found,r=>order==='usd'?r.usd:+r.date.replaceAll('-','')), pg=pagination(rows.length,30);
  return (clean&&!query.p?articleView('The ten largest recipients',rankRows(safeRecipients.slice(0,10).map(r=>({name:r.org,sub:wordCount(r.n,'grant')+' · '+(r.first===r.last?r.first:r.first+'–'+r.last),n:r.usd,text:usd(r.usd),...(r.page?{href:href('organization/'+r.page)}:{})}))),`Together they have had ${pct(sum(safeRecipients.slice(0,10),r=>r.usd),safeTotal)} of the money. Amounts are the awards as the funder lists them.`):'')+
    note('The awards come from '+external(safeList,'Coefficient Giving’s list')+', read on '+longDate(safe.read)+'. Dates on links show when the Internet Archive saved the grant address. An indexed link comes from the Archive’s index. “Saved page” means the grant ID was checked in a copy. Archived amounts can differ. The table shows the original name below the display name where they differ. “Contest winners” is the site’s label for the award with no organization named.')+
    filterbar([filter('Find a recipient or a purpose'),select('year','Year',{'':'All years',...Object.fromEntries(safeYears.map(y=>[y,y]))}),select('sort','Sort by',safeOrders,order)])+
    resultbar(rows.length,`of ${safe.grants.length} grants · ${usd(sum(rows,r=>r.usd))}`+(only?' · '+only.org+' only':''),(clean?'':resetLink('safety/grants'))+exportButton('ai-safety-grants',rows,safeGrantCsv))+
    (rows.length?table(th('Recipient','namecol')+th('Purpose')+th('Award date')+th('Amount','amount'),pg.take(rows).map(r=>`<tr><th scope="row">${safePage(r)}${r.listed?`<small>Listed as ${esc(r.listed)}</small>`:''}</th><td data-label="Purpose">${esc(r.title)}<br>${external(r.archive||safeList,safeArchiveLabel(r)||"Funder’s list")}</td><td data-label="Award date">${date(r.date)}</td><td data-label="Amount" class="amount">${cash(r.usd*100)}</td></tr>`).join(''),'directory staff-grid safe-grants')+pg.html:noResults('safety/grants'))+
    note('The list covers grants under one heading, “Navigating Transformative AI.” '+safeOtherAwards()+'The 2017 grant to OpenAI came with a seat on its board for Holden Karnofsky, who then ran the funder. Where a grant page could not be matched, the row links to the funder’s list.')+
    links([link('safety/funders','Explore other funders’ lists','textlink')])+
    sourceLinks([external(safeList,'The funder’s grant list'),external('https://web.archive.org/web/20250101012608/https://www.openphilanthropy.org/grants/openai-general-support/','Its page on the OpenAI grant, archived'),link('safety','Who pays for AI safety work','textlink')]);
}
function safePeoplePage(){
  const orgs=Object.fromEntries(sorted(unique(safe.both.map(r=>r.org)),safeName).map(k=>[k,safeName(k)]));
  const selected=query.org?safeGroupPeople(safe.both.filter(r=>r.org===query.org)):safePeople;
  const rows=selected.filter(r=>(!query.side||r.side===query.side)&&matches(r.search,query.q)), all=!hasFilters(['q','org','side']);
  const n=k=>safePeople.filter(r=>r.side===k).length;
  return prose(`These ${safePeople.length} people have had a role at a group in the evaluator study, or at a government office that tests AI, and also at Anthropic or Coefficient Giving. For ${n('anthropic')} the other side is Anthropic. For ${n('coefficient')} it is the funder. The roles need not have overlapped in time.`)+
    filterbar([filter('Find a person, a group or a role'),select('org','Testing group',{'':'All groups',...orgs}),select('side','Other side',{'':'Both',...safeSides})])+
    resultbar(rows.length,'of '+safePeople.length+' people',(all?'':resetLink('safety/people'))+exportButton('people-on-both-sides',rows.flatMap(r=>r.rows),safePersonCsv))+
    (rows.length?table(th('Person','namecol')+th('At the testing group')+th('At Anthropic or the funder')+th('Sources'),rows.map(r=>`<tr><th scope="row"><span class="table-name">${personLink('both',r.name,r.name)}</span></th><td data-label="At the testing group">${r.rows.map(x=>`${orgLink(x.org)}<small>${esc(x.role)}</small>`).join('')}</td><td data-label="At Anthropic or the funder" class="stated">${orgLink(r.side)}<small>${esc(r.other)}</small>${!query.org&&safeTied.has(r.name)?`<small>${link('safety','Also at '+safeSides[r.side==='anthropic'?'coefficient':'anthropic'],'textlink')}</small>`:''}</td><td data-label="Sources" class="gov-links">${safeSources(r.urls.map(u=>[safeSource(u),u]))}</td></tr>`).join(''),'directory staff-grid gov-people safe-people'):noResults('safety/people'))+
    (query.org?note('The search and download cover the selected group. Clear the testing group filter to see the other roles.'):'')+
    note('The December 20, 2026 review added biographies for Apollo Research, Redwood Research and the US and UK institutes. The list is incomplete. Advisers, trustees, fellows and residents can appear here. A listing alone does not establish employment today.')+
    sourceLinks([ref(evalRepo,'The study’s people table','data/tables/people_edges.csv'),storyLink('evaluators'),link('safety','Who pays for AI safety work','textlink')]);
}
// A line on the page of each organization that has had one of the grants.
function safeOrg(id){
  const r=safeByPage.get(id), mine=safePeople.filter(p=>p.rows.some(x=>x.org===id)), items=[];
  if(id==='coefficient')items.push(roleLink('safety','Who pays for AI safety work',`${safe.grants.length} grants worth ${usd(safeTotal)}, and its ties to Anthropic`));
  if(id==='anthropic')items.push(roleLink('safety','Ties to an AI safety funder',`${capital(numberWord(safe.ties.length))} people with a role at Coefficient Giving and at Anthropic`));
  if(r)items.push(roleLink('safety/grants',wordCount(r.n,'grant')+' for AI work',`${usd(r.usd)} from Coefficient Giving, ${r.first===r.last?r.first:r.first+' to '+r.last}`,'',{org:id}));
  if(mine.length)items.push(roleLink('safety/people','People on both sides',`${wordCount(mine.length,'person','people')} with a role here and at Anthropic or Coefficient Giving`,'',{org:id}));
  if(id==='metr')items.push(metrRole());
  return items.length?`<div class="related-work">${stamp('AI safety')}${items.join('')}</div>`:'';
}
const safeSheets=sheet=>band('AI safety')+
  sheet('Grants for work on advanced AI','Coefficient Giving’s list since 2015, with the recipient, the purpose and the amount.','ai-safety-grants',safe.grants,safeGrantCsv)+
  safetyFunders.sheets(sheet)+
  sheet('Testing groups it has awarded grants to','16 groups, their grants on any subject and what each did with Anthropic.','testing-groups-paid',safe.testers,safeTesterCsv)+
  sheet('The funder and Anthropic',capital(numberWord(safe.ties.length))+' people with a role at both.','funder-and-anthropic',safe.ties,safeTieCsv)+
  sheet('Groups led by Anthropic’s trustees','Their grants on any subject, with each trustee’s post.','groups-led-by-trustees',safe.trustees,safeTrusteeCsv)+
  sheet('People on both sides','One row per person and testing group.','people-on-both-sides',safe.both,safePersonCsv)+
  (safe.bridge.length?sheet('Officials at funded groups','People on the Government pages who held a role at a group with one of the grants.','officials-at-funded-groups',safe.bridge,safeBridgeCsv):'')+metrSheets(sheet);
const safeGuide=()=>['AI safety','• Amounts in testing-groups-paid and groups-led-by-trustees cover grants on any subject. Do not add them to each other or to ai-safety-grants. The same awards appear in more than one.','• In ai-safety-grants, recipient uses the site’s display name. The as_listed field preserves the original name except for “Contest winners”, the site’s label where the funder gives no organization.',...safetyFunders.guide(),''];
const safeMethods=()=>[['safety','AI safety',prose(
    `${link('safety/funders','Other funders','textlink')} keeps each published list separate. The lists span causes and distinguish recommendations, allocations, withdrawals and notices. Each list gives its own sources, coverage and limits.`,
    `The grants come from Coefficient Giving’s own searchable list, copied on ${longDate(safe.read)}. The table holds every grant under its heading for advanced AI. The award date comes from the list. A date next to an archive link is the date of the capture. The funder sometimes changes an amount after an award. “Saved page” indicates a copy checked against the grant ID. “Indexed page” identifies a capture in the Internet Archive index. “Indexed former address” uses an earlier listing with the same grant ID and award details. “Cited page” follows an earlier study’s citation. The count leaves out grants on AI under its other headings and gifts by other funders.`,
    `The list of testing groups comes from a study of who could evaluate frontier AI models, as of October 2026. It covers ${safeGroups.length} groups outside government. For each group with a grant from the funder, the amount adds every grant on the list, on any subject. Stanford NLP counts only grants for four professors in the group. Princeton’s Holistic Agent Leaderboard counts two: one to Princeton for the work of Arvind Narayanan, an author of its paper, and one awarded to Rethink Priorities.`,
    'What a group did with Anthropic ranges from testing a model before release to receiving free use of one. The table gives one example for each group, with its source. “Nothing found” means the study’s searches found no work together. Using a test that a group helped write does not count as work together.',
    'A person is on the list of both sides when a document shows a role at a testing group and a document shows a role at Anthropic or the funder. Every line was read against its document. The people at both the funder and Anthropic were gathered separately, from the funder’s pages since 2016, its team pages and company pages. Posts of the trustees are those that Anthropic’s own pages and its prospectus give.')+
    links([link('safety','AI safety','textlink'),link('safety/grants','Grants','textlink'),external(safeList,'The funder’s grant list')])]];
function safetyPage(){
  const view=pick(safeViews,param||'',null);
  if(view===null)return missing();
  const titles={'':['Who pays for AI safety work',`One funder has awarded ${usd(safeTotal)} for work on advanced AI. ${capital(numberWord(safe.ties.length))} people have had roles at both it and Anthropic, and it has awarded grants to many of the groups that test AI models.`],
    funders:['Other funders’ lists','Search public recommendations and project records across causes.'],
    grants:['Grants for work on advanced AI','Every grant Coefficient Giving lists under its heading for advanced AI since 2015.'],
    people:['People on both sides',`This list covers ${safePeople.length} people. Select a testing group or government office to see who had a role there.`],metr:metrTitle()};
  setTitle(titles[view][0]);
  return container(headline(view?'AI safety  /  '+safeViews[view]:'AI safety',titles[view][0],titles[view][1],[shared()])+{'':safeOverview,grants:safeGrantsPage,funders:safetyFunders.page,people:safePeoplePage,metr:metrPage}[view]());
}
