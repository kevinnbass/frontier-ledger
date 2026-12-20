'use strict';
// Government: former officials at Anthropic and its firms, Biden's AI officials, the firms and offices on the reports, dated events.
const gov=data.government;
const numberWord=n=>['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][n]||count(n);
const capital=s=>s[0].toUpperCase()+s.slice(1);
// The tabs come from the one table of sections in core.js.
const govViews=Object.fromEntries(sectionNamed('government').tabs.map(t=>[t.path.split('/')[1]||'',t.label]));
const govKinds={white_house:'White House',state:'State Department',defense:'Defense',intelligence:'Intelligence',commerce:'Commerce',homeland:'Homeland Security',justice:'Justice',treasury:'Treasury',energy:'Energy',other_executive:'Other agencies',congress:'Congress'};
const govLobbyist=indexBy(atlas.lobbyists);
const govPeople=sorted(gov.people.map(r=>({...govLobbyist.get(r.id),...r})),r=>titleName(r.name));
for(const r of govPeople)r.search=norm(r.name+' '+r.firm+' '+r.words+' '+r.kinds.map(k=>govKinds[k]).join(' '));
const govMe=gov.rivals.find(r=>r.name==='Anthropic');
const govNow=gov.council.filter(r=>r.now), govServed=govNow.filter(r=>r.posts.some(k=>k!=='congress'));
const govMeasures={white_house:'White House',executive:'Any federal agency',congress:'Congress'};
const govRate=(r,k)=>r[k]/r.all;
const govRateCsv=r=>({company:r.name,lobbyists_named:r.all,in_house:r.staff,past_post_listed:r.posted,white_house:r.white_house,any_federal_agency:r.executive,state:r.state,defense:r.defense,intelligence:r.intelligence,commerce:r.commerce,homeland:r.homeland,justice:r.justice,treasury:r.treasury,other_agencies:r.other_executive,congress:r.congress});
const govDownload=(name,rows,f)=>exportButton(name,rows,f);
function govComparison(){
  const key=pick(govMeasures,query.by,'white_house');
  const rows=descending(gov.rivals,r=>govRate(r,key)).map(r=>({name:r.name,n:govRate(r,key),text:pct(r[key],r.all,0),sub:`${r[key]} of ${wordCount(r.all,'lobbyist')}`,cls:r.name==='Anthropic'?'employee':'pac'}));
  return articleView('Lobbyists who list a past post, by company',tabs(govMeasures,'by',key,'study-switch')+rankRows(rows),
    'Each person named on a company’s federal lobbying reports counts once, from 2023 through the third quarter of 2026, in-house or at an outside firm. The law makes lobbyists list jobs in Congress and certain federal posts held in the 20 years before they began for a client. A post that was not listed is not counted. The White House count includes the National Security Council, the budget office and the trade representative.',govDownload('lobbyists-by-company',gov.rivals,govRateCsv));
}
const govEvent={dispute:'Dispute with the Pentagon',access:'Limits on its models',use:'Government use',policy:'White House and regulators',people:'People',lobbying:'Lobbying'};
const govMore=r=>(r.more||[]).map(x=>x[1]).join('; ');
const govMoreLinks=r=>(r.more||[]).map(([label,url])=>external(url,label)).join('');
const govEventCsv=r=>({date:r.date,subject:govEvent[r.kind],event:r.text,source:r.source,url:r.url,more_sources:govMore(r)});
for(const r of gov.events)r.search=norm(r.text+' '+r.source+' '+govEvent[r.kind]+' '+r.date);
const govEventNote='The order of events does not show that one caused another. No record read here says why Anthropic hired a firm or who spoke to which office.';
const govEventList=rows=>`<ol>${rows.map(r=>`<li class="${r.kind}"><div><time datetime="${r.date}">${date(r.date)}</time>${stamp(govEvent[r.kind])}</div><div><p>${esc(r.text)}</p><div class="event-links">${external(r.url,r.source)}${govMoreLinks(r)}</div></div></li>`).join('')}</ol>`;
function govTimelinePage(){
  const rows=gov.events.filter(r=>(!query.kind||r.kind===query.kind)&&yearMatches(r)&&matches(r.search,query.q));
  return prose(`These are the dated events found between Anthropic and the executive branch from July 2025 through ${longDate(gov.events.at(-1).date)}, with the court cases that came out of them. Court filings, government pages and Anthropic’s prospectus come first as sources, then news reports.`)+
    filterbar([filter('Find an event, a person or an office'),select('kind','Subject',{'':'All subjects',...govEvent}),fyear(gov.events)])+
    resultbar(rows.length,'of '+gov.events.length+' events',(hasFilters(['q','kind','year'])?resetLink('government/timeline'):'')+govDownload('government-timeline',rows,govEventCsv))+
    (rows.length?`<section class="gov-events">${govEventList(rows)}${note(govEventNote+' The list comes from searches and may lack events.')}</section>`:noResults('government/timeline'));
}
const govGroups2={board:'Board and trustees',staff:'Staff',council:'Advisory council',lobbyist:'Lobbyists',adviser:'Outside advisers',former:'Former staff and trustee',away:'From Anthropic to the government'};
const govCircle=sorted(gov.circle.map(r=>{const l=r.id&&govLobbyist.get(r.id);return {...r,show:l?titleName(r.name):r.name,l,quarters:r.id&&govPeople.find(p=>p.id===r.id).quarters};}),r=>r.show.split(' ').at(-1)+r.show);
for(const r of govCircle)r.search=norm([r.show,r.role,r.posts,r.also||'',govGroups2[r.group],r.l?r.l.firm:'',...r.kinds.map(k=>govKinds[k])].join(' '));
const govAround=govCircle.filter(r=>r.group!=='away');
// White House, State Department, defense and intelligence: people around Anthropic with a post in any of the four, and its lobbyists who list one.
const govFour=['white_house','state','defense','intelligence'], govInFour=r=>r.kinds.some(k=>govFour.includes(k));
const govFourHeld=govAround.filter(govInFour).length, govFourLobby=govPeople.filter(govInFour).length;
const govHeld=k=>govAround.filter(r=>r.kinds.includes(k)).length;
const govOfficeRows=()=>descending(Object.keys(govKinds).filter(k=>k!=='congress'&&govHeld(k)).map(k=>({k,n:govHeld(k)})),r=>r.n-(r.k==='other_executive'?1000:0)).map(r=>({name:govKinds[r.k],n:r.n,text:String(r.n),href:href('government/people',{kind:r.k}),k:r.k,cls:['white_house','state'].includes(r.k)?'employee':'pac'}));
function govOffices(){
  const rows=govOfficeRows();
  return articleView(`Where ${govAround.length} people around Anthropic had worked`,rankRows(rows),`Staff, directors, trustees, advisers and lobbyists who held a federal executive post, at any time. A person who served in two places counts in both. The White House count includes the National Security Council, the budget office, the Council of Economic Advisers and the offices for science and drug policy. Jobs in Congress and seats on advisory boards are not counted. The list comes from public pages and is not complete, and no such list was made for other companies.`,link('government/people','See every person','btn subtle'));
}
function govOverview(){
  const wh=govPeople.filter(r=>r.kinds.includes('white_house')).length;
  return prose(`At least ${govAround.length} people who lobby for Anthropic, work for it, direct it or advise it, or once did, have held a post in the federal executive branch. Of these, ${govHeld('white_house')} served in the White House and ${numberWord(govHeld('state'))} at the State Department. With defense and intelligence added, ${count(govFourHeld)} held a post in at least one of the four.`,
      'In 2026 the company fought the Pentagon in two courts, and the Commerce Department put two of its models under an export license rule for 18 days. Its chief executive also dined with President Trump and signed an accord at the White House.')+
    govOffices()+
    prose(`Other companies can be compared on one group, their lobbyists. Reports name ${govMe.all} people who lobbied for Anthropic, and ${numberWord(wh)} of them list a past post in the White House. That is a larger share than at any of the five other companies checked here. With the State Department, defense and intelligence added, ${count(govFourLobby)} of the ${govMe.all} list a post in at least one of the four.`)+govComparison()+
    `<section class="gov-events">${band('Key dates',link('government/timeline','All '+gov.events.length+' events','textlink'))}${govEventList(gov.events.filter(r=>r.key))}${note(govEventNote)}</section>`+
    `<div class="gov-next">${[['people','Former officials',`${govAround.length} people, the posts they held and their role at Anthropic.`],['biden','Biden officials','Main roles listed for 27 selected officials.'],['firms','Firms and offices','What Anthropic and nine firms reported each quarter, and the offices they named.']].map(([k,t,s])=>`<div>${link('government/'+k,t,'table-link')}${caption(esc(s))}</div>`).join('')}</div>`;
}
const govPlain={'MICAH KETCHEL':'NSA here is the national security adviser.','JACOBUS VREEBURG':'National Security Council staff, then Washington director for the U.S. Mission to the United Nations.','JUSTIN MATURO':'Special assistant, Defense Department.','AUSTIN AGRELLA':'NTIA is a Commerce Department agency. EEOP is the Executive Office of the President.'};
const govWords=r=>r.words.split(' | ').map(esc).join('<br>')+(govPlain[r.name]?`<small>${esc(govPlain[r.name])}</small>`:'');
const govPersonCsv=r=>({person:r.show,group:govGroups2[r.group],role_at_anthropic:r.l?'Lobbyist, '+(r.l.inside?'in-house':orgName(orgMap.get(r.l.org))):r.role,also:r.also||'',offices:r.kinds.map(k=>govKinds[k]).join('; '),posts:r.posts,on_reports:r.quarters||'',role_source:r.role_at?r.role_at[1]:r.l.filing?ldaForm(r.l.filing):'',post_source:r.post_at?r.post_at[1]:r.role_at?r.role_at[1]:r.l.filing?ldaForm(r.l.filing):'',more_sources:govMore(r)});
const govCouncilNote=()=>note(`Anthropic’s National Security and Public Sector Advisory Council has ${govNow.length} members, by the company’s page as read on December 12, 2026. ${capital(numberWord(govServed.length))} held federal executive posts. Richard Fontaine is listed under the board and Amaryllis Fox Kennedy under the lobbyists. The other two came from Congress: former Senator ${legislatorLink('B000575')}, and Mike Kuiken, who was an aide to Senator Chuck Schumer. Jon Tester was one of the first 11 members and is not on the page now.`);
const govGroupNotes={staff:()=>note('The date beside a source is the day of the page. Some people may have changed jobs since.'),board:()=>note('The Long-Term Benefit Trust can elect a majority of Anthropic’s board, according to the company’s stock prospectus of November 19, 2026. The prospectus gives no federal post for the other five directors and two trustees.'),council:govCouncilNote,
  lobbyist:()=>note(`The words are those of the lobbying reports. ${govMe.congress} of Anthropic’s ${govMe.all} lobbyists list a post in Congress. They are in the ${storyLink('advisers','full list')}. The company’s page says Amaryllis Fox Kennedy “continues to serve on the President’s Intelligence Advisory Board and the Intelligence Oversight Board.” The report lists that post with the years 2025–2026.`),
  away:()=>note('Two of these are seats on advisory bodies, held while working at Anthropic. This group is not in the counts above.')};
function govPersonRow(r){
  const name=r.l?personLink('lobbyists',r.id,r.show):personLink('circle',r.name,r.show);
  const role=r.l?`${esc(asFiledFirm(r.l))}<small>On reports ${esc(govSpan(r.quarters))}</small>`:esc(r.role);
  const sources=r.l?(r.l.filing?external(ldaForm(r.l.filing),'Disclosure'):figRef('AR2','Roster record','record/rows.tsv')):external(r.role_at[1],r.role_at[0])+(r.post_at?external(r.post_at[1],r.post_at[0]):'')+govMoreLinks(r);
  return `<tr><th scope="row"><span class="table-name">${name}</span></th><td data-label="At Anthropic">${role}${r.also?`<small>${esc(r.also)}</small>`:''}</td><td data-label="In government" class="stated">${r.l?govWords({name:r.name,words:r.posts}):esc(r.posts)}</td><td data-label="Sources" class="gov-links">${sources}</td></tr>`;
}
function govPeoplePage(){
  const used=unique(govCircle.flatMap(r=>r.kinds)), choices={'':'All offices',...Object.fromEntries(Object.entries(govKinds).filter(([k])=>used.includes(k)))};
  const rows=govCircle.filter(r=>(!query.kind||r.kinds.includes(query.kind))&&(!query.role||r.group===query.role)&&matches(r.search,query.q)), all=!hasFilters(['q','kind','role']);
  return prose(`These people held a post in the White House, a federal department or an agency, and lobby for Anthropic, work for it, direct it or advise it, or once did. ${capital(numberWord(govCircle.length-govAround.length))} more went from Anthropic to a government post or an advisory seat. Hiring former officials is lawful and common.`)+
    filterbar([filter('Find a person, a firm or an office'),select('kind','Office',choices),select('role','Role',{'':'All roles',...govGroups2})])+
    resultbar(rows.length,'of '+wordCount(govCircle.length,'person','people'),(all?'':resetLink('government/people'))+exportButton('former-officials',rows,govPersonCsv))+
    (rows.length?Object.entries(govGroups2).map(([k,label])=>{const mine=rows.filter(r=>r.group===k);return mine.length?`<section class="staff-group">${band(label,caption(wordCount(mine.length,'person','people')))}${all&&govGroupNotes[k]?govGroupNotes[k]():''}${table(th('Person','namecol')+th('At Anthropic')+th('In government')+th('Sources'),mine.map(govPersonRow).join(''),'directory staff-grid gov-people')}</section>`:'';}).join(''):noResults('government/people'))+
    note('A past post does not show that anyone contacted a former office.')+
    sourceLinks([external('https://www.anthropic.com/national-security-and-public-sector-advisory-council','Council page'),external(councilPage,'August 2025 announcement'),storyLink('advisers','All lobbyists for Anthropic'),link('staff','Staff moves from Congress','textlink'),link('safety','Who pays for AI safety work','textlink')]);
}
const govSpan=q=>{const a=q.split(', ');return a.length===1?a[0]:a[0]+' to '+a[a.length-1];};
const govGroups={anthropic:'Anthropic',university:'Universities and think tanks',nonprofit:'Nonprofits',company:'Other companies',open:'No current post found'};
const govPost=r=>capital(r.post)+(r.office==='AI Safety Institute'?', AI Safety Institute':'');
const govOfficialCsv=r=>({official:r.name,post_under_biden:govPost(r),post_source:r.post_url,now_at:r.org||'',now_role:r.role||'',group:govGroups[r.kind],now_source:r.url||''});
function govBidenPage(){
  const groups=groupBy(gov.officials,'kind');
  const graph=Object.entries(govGroups).map(([k,label])=>({name:label,n:groups.get(k).length,text:String(groups.get(k).length),cls:k==='anthropic'?'employee':k==='open'?'lobbyist':'pac'}));
  const row=r=>`<tr><th scope="row"><span class="table-name">${personLink('officials',r.name,r.name)}</span></th><td data-label="Under Biden">${external(r.post_url,govPost(r))}${r.org||!r.note?'':`<small>${esc(r.note)} ${external(r.note_url,'Source')}</small>`}</td>${r.org?`<td data-label="Now"><strong>${esc(r.org)}</strong><small>${esc(capital(r.role))}</small>${(r.also||[]).map(([o,x,u])=>`<small>Also ${external(u,o)}, ${esc(x)}</small>`).join('')}${r.note?`<small>${esc(r.note)} ${external(r.note_url,'Source')}</small>`:''}</td><td data-label="Source">${external(r.url,r.date?date(r.date):'Page')}</td>`:''}</tr>`;
  return prose('These 27 people are the administration officials named in a 2024 White House readout on AI data centers, the first leaders named for the government’s AI Safety Institute, and two White House technology officials named on other pages of the time. The list covers only these selected officials. It was set before their later roles were checked.')+
    articleView('Newest main post found',rankRows(graph),'Each person counts once, at the main post found. Ben Buchanan, Biden’s special adviser on AI, is counted at Johns Hopkins University. A form filed with a House committee in July 2026 also lists Buchanan as an '+external('https://docs.house.gov/meetings/IG/IG00/20260721/119472/HHRG-119-IG00-TTF-BuchananB-20260721.pdf','outside adviser to Anthropic')+'.',exportButton('biden-ai-officials',gov.officials,govOfficialCsv))+
    Object.entries(govGroups).map(([k,label])=>`<section class="staff-group">${band(label,caption(wordCount(groups.get(k).length,'person','people')))}${table(th('Official','namecol')+th('Under Biden')+(k==='open'?'':th('Newest post found')+th('Source')),groups.get(k).map(row).join(''),'directory staff-grid gov-officials'+(k==='open'?' open':''))}</section>`).join('')+
    note('A date is the day of the page, and some pages are more than a year old. “No current post found” means the pages read did not settle it. It does not mean the person has no job. A job is not evidence of what anyone did in office.');
}
const govHouse=o=>({'HOUSE OF REPRESENTATIVES':'House of Representatives',SENATE:'Senate'})[o]||o.replace(/, Dept of(?: \([A-Z]+\))?$/,' Department').replace(/ \([A-Z]+\)$/,'').replace('Natl','National').replace('Director of National Intelligence','Office of the Director of National Intelligence');
const govReportCsv=r=>({quarter:r.q,reported_by:r.own?'Anthropic':titleName(r.firm),amount:r.usd,lobbyists:r.n,offices:r.offices.map(govHouse).join('; '),report:ldaForm(r.id)});
const govFirmName=id=>orgName(orgMap.get(id)).replace(/ \(formerly .*\)$/i,'').replace(/,? (?:LLC|Inc\.?)$/i,'').replace('TOWER','Tower');
const govFirm=r=>r.own?'anthropic':atlas.lobbyists.find(p=>p.firm===r.firm)?.org;
function govColumns(title,rows,explain,unit){
  const max=Math.max(...rows.map(r=>r.n));
  return `<section class="inline-figure">${band(title)}<div class="congress-bars quarters" style="--n:${rows.length}">${rows.map(r=>`<div role="img" aria-label="${esc(r.q+': '+unit(r.n))}"><b>${esc(r.text)}</b><i style="--part:${(r.n/max).toFixed(4)}"></i><span>${esc(r.q.slice(5))}<br>${r.q.endsWith('Q1')||r===rows[0]?r.q.slice(0,4):''}</span></div>`).join('')}</div>${caption(explain)}</section>`;
}
function govFirmsPage(){
  const own=gov.reports.filter(r=>r.own), last=gov.quarters[gov.quarters.length-1], outside=gov.reports.filter(r=>!r.own);
  const isAgency=o=>!['SENATE','HOUSE OF REPRESENTATIVES'].includes(o);
  const agencies=gov.quarters.map(q=>({q,n:unique(gov.reports.filter(r=>r.q===q).flatMap(r=>r.offices.filter(isAgency))).length})).map(r=>({...r,text:String(r.n)}));
  const firms=Array.from(groupBy(outside,'firm'),([firm,rs])=>({firm,rs,total:sum(rs,r=>r.usd)}));
  const offices=descending(unique(gov.reports.flatMap(r=>r.offices)).map(o=>{const rs=gov.reports.filter(r=>r.offices.includes(o));return {o,rs,qs:unique(rs.map(r=>r.q)),now:rs.filter(r=>r.q===last)};}),r=>r.qs.length*100+r.now.length);
  return prose(`Anthropic filed its first lobbying report of its own for the first quarter of 2024. For the third quarter of 2026 it reported ${cash(own[own.length-1].usd*100)}. ${capital(numberWord(firms.length))} outside firms have also filed for it.`)+
    govColumns('What Anthropic reported spending on lobbying',own.map(r=>({q:r.q,n:r.usd,text:(r.usd/1e6).toFixed(r.usd<1e6?2:2)})),'Millions of dollars a quarter, from the company’s own reports. The figure includes what it paid outside firms, so their fees below must not be added to it.',n=>cash(n*100))+
    band('The outside firms',exportButton('lobbying-reports',gov.reports,govReportCsv),'gov-band')+
    table(th('Firm','namecol')+th('On reports')+th('Fees reported','amount')+th('Newest report'),descending(firms,r=>r.total).map(({firm,rs,total})=>`<tr><th scope="row">${orgLink(govFirm(rs[0]),govFirmName(govFirm(rs[0])))}</th><td data-label="On reports">${esc(govSpan(rs.map(r=>r.q).join(', ')))}</td><td data-label="Fees reported" class="amount">${cash(total*100)}</td><td data-label="Newest report">${external(ldaForm(rs[rs.length-1].id),rs[rs.length-1].q)}</td></tr>`).join(''),'directory staff-grid gov-firms')+
    note('Tower 19 worked through Aquia Group, so part of one fee can be in the other.')+
    govColumns('Executive branch offices named in a quarter',agencies,'A report lists the offices that were contacted. The chart counts each department or White House office once a quarter, across Anthropic’s report and its firms’. The form lists the Executive Office of the President and offices inside it separately, so each counts.',n=>wordCount(n,'office'))+
    band('Every office named','','gov-band')+
    table(th('Office','namecol')+th('Quarters','amount')+th('First named')+th('Named for '+last+' by'),offices.map(r=>`<tr><th scope="row">${esc(govHouse(r.o))}</th><td data-label="Quarters" class="amount">${r.qs.length} of ${gov.quarters.length}</td><td data-label="First named">${esc(r.qs[0])}</td><td data-label="${esc('Named for '+last+' by')}">${r.now.length>4?esc(`${r.now.length} of ${gov.reports.filter(x=>x.q===last).length} reports`):r.now.length?r.now.map(x=>external(ldaForm(x.id),x.own?'Anthropic':govFirmName(govFirm(x)))).join('<br>'):'<span class="quiet">No report</span>'}</td></tr>`).join(''),'directory staff-grid gov-offices')+
    note('The form does not say which lobbyist contacted which office, or what was said.');
}
const govCouncilCsv=r=>({name:r.name,as_stated:r.words,posts:r.posts.map(k=>govKinds[k]).join('; '),named_august_2025:r.first,on_page_december_2026:r.now});
const govSheets=sheet=>band('Government')+
  sheet('Former officials','People around Anthropic who held a federal executive post, and four who went the other way.','former-officials',govCircle,govPersonCsv)+
  sheet('Advisory council','Members announced in August 2025 and members on the page in December 2026.','advisory-council',gov.council,govCouncilCsv)+
  sheet('Biden officials','One of 27 selected Biden administration officials, with the post held and the main role listed afterward, when known.','biden-ai-officials',gov.officials,govOfficialCsv)+
  sheet('Quarterly lobbying reports','One row per quarter and registrant, with the amount and the offices named.','lobbying-reports',gov.reports,govReportCsv)+
  sheet('Lobbyists by company','Six companies: people named on reports and the past posts they list.','lobbyists-by-company',gov.rivals,govRateCsv)+
  sheet('Dated events','Anthropic and the government from July 2025 through December 2026.','government-timeline',gov.events,govEventCsv);
const govGuide=()=>['Government','• Amounts in lobbying-reports must not be added across registrants. Anthropic’s own figure includes what it paid its firms.','• The posts in lobbyists-by-company overlap. One person can have served in several places.',''];
const govMethods=()=>[['government','Government',prose(
    `The past posts come from federal lobbying reports. The law requires a lobbyist to list certain government jobs held in the last 20 years. For Anthropic and five other companies, the count takes every person named on a report from 2023 through the third quarter of 2026, as published on December 12, 2026, and every post they listed. Two separate passes agreed on all but 11 of 2,456 entries, and those 11 were settled on the words of the report.`,
    'The share for each company counts people, not time or money. A large company names more lobbyists, most of them at outside firms with many clients. Nvidia, Google, Microsoft and Amazon are there because they also sell AI or the chips behind it. Goldman Sachs is there as a company outside the industry. One of its lobbyists lists a post as an assistant to a director of media affairs and names no office. It is not counted as a White House post. If it was one, Goldman’s count is 2 of 46.',
    'The 27 Biden officials were taken from White House and Commerce Department pages before anyone looked up where they went. Where a person now works comes from the employer’s page, a public biography, a government filing or a news report. When nothing settled it, the table says so.',
    'The quarterly table uses the newest version of each report. The timeline uses company statements, lobbying reports and news reports, and each event links to its source.')+
    links([link('government','Government','textlink'),link('government/people','Former officials','textlink'),external('https://lda.gov/','Lobbying disclosures')])]];
function governmentPage(){
  const view=pick(govViews,param,null);
  if(view===null)return missing();
  const titles={'':['Anthropic and the government','Who moved between the two, what happened between them, and what the lobbying reports say.'],people:['Former officials around Anthropic',`${govAround.length} staff, directors, trustees, advisers and lobbyists who held federal posts.`],
    timeline:['Anthropic and the administration, by date','Contracts, court cases, limits on its models, meetings and people.'],
    biden:['Main roles listed for Biden officials','The list places three of 27 at Anthropic.'],firms:['Firms and offices','Every quarterly lobbying report for Anthropic since 2023.']};
  setTitle(titles[view][0]);
  return container(headline(view?'Government  /  '+govViews[view]:'Government',titles[view][0],titles[view][1],[shared()])+{'':govOverview,people:govPeoplePage,timeline:govTimelinePage,biden:govBidenPage,firms:govFirmsPage}[view]());
}
