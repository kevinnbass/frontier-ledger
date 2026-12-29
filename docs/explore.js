'use strict';
// Missing under an index.html kept from before this edition (rows.js, first lines)
if(!window.ledgerFirst){const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./rows.js',false);ask.send();script.textContent=ask.responseText;document.head.append(script);}
if(typeof bringGained!=='undefined')bringGained('core.js');  // a rows.js kept from before has it not: core.js asks for the new page then
// The roster, panel snapshots, contribution payees and donor keys are separate indexes.
const commonFilters=()=>[fchamber(),fparty(),fstate()];
const seatFlags={ex:'Ex officio',delegate:'Delegate or resident commissioner',outside:'Outside the main roster',unmatched:'Unmatched name on the joint panel'};
const zeroNote='A zero means the selected records show no positive net amount. It also covers fully reversed contributions. Other funding may exist outside these disclosures.';
const memberSort={...orderOptions,name:'Last name A–Z'};
const fundingFilters={'':'All members',any:'Any funding',employee:'Employee gifts',pac:'AnthroPAC gifts',lobbyist:'Lobbyist gifts',none:'No net funding'};
const groupName=s=>s==='none'?'No positive balance':s.split('-').map(k=>chan[k]).join(' + ');
const inSelection=(m,q,by,combo)=>personMatches(m,q)&&byFilter(m,by||'')&&(!combo||anyKey(m)===combo);
function memberList(arr,options={}){
  const basis=options.def||'employee';
  const pag=pagination(arr.length,options.per||25);
  const subset=pag.take(arr);
  if(!arr.length)return noResults(options.path,options.extras);
  const max=totalsMax(arr);
  const head=sortable('Member','name',basis,'namecol')+th(options.seats?'Role':'Chamber','chambercol')+channelOrder.map(c=>sortable(chan[c],c,basis)).join('');
  const rows=subset.map(m=>{
    const role=options.seats?.get(m.id)?.title||'Member';
    const ch=options.seats?.get(m.id)?options.chamber:m.chamber;
    const target=mlink(m);
    const sub=options.seats&&m.dec==='Senate'&&ch==='Senate'?`<span class="partyline">${party(m)} OK · Senate</span>`:subline(m);
    return `<tr ${rowLink(target)}><th scope="row">${oneName(m,sub)}</th>
      <td class="chambercol">${esc(options.seats?role:m.chamber)}</td>
      ${channelOrder.map(c=>`<td data-label="${chan[c]}" class="moneycol">${totalBar(m.totals[c],max[c],c)}</td>`).join('')}</tr>`;
  }).join('');
  return table(head,rows,'directory members-grid')+pag.html;
}
function totalsMax(arr){return Object.fromEntries(channelOrder.map(c=>[c,Math.max(...arr.map(m=>m.totals[c]))]));}
function sortMembers(arr,defaultField='employee'){
  const chosen=pick(memberSort,query.sort,defaultField);
  return chosen==='name'?sorted(arr,compareName):ranking(sorted(arr,compareName),chosen);
}
function membersPage(){
  const state=Object.hasOwn(allStates,query.state)?allStates[query.state]:'';
  const title=state?state+' delegation':'Members of Congress';
  setTitle(title);
  const field=channel();
  const arr=sortMembers(people.filter(m=>memberFilter(m)&&inSelection(m,query.q,query.by,query.combo)),field);
  const all=hasFilters()||query.combo?resetLink():'';
  const selected=query.combo?info('Exact funding group · '+esc(groupName(query.combo))+' '+resetLink()):'';
  const del=state?people.filter(m=>m.state===query.state):[];
  const description=state?`The November roster covers ${wordCount(del.length,'member')} from ${state}. The amounts below reflect your filters. Select a total to see the underlying records.`:
    `Explore all ${people.length} sitting senators and representatives in the study. Each profile links the contributions to individual filings, committee seats and bills.`;
  const sumPanel=arr.length&&all?channelTally(arr.flatMap(m=>m.items),{
    sub:k=>nActive(arr,k)+' of '+wordCount(arr.length,'member')+' reached',
    to:k=>href('ledger',{by:k,state:query.state,party:query.party,house:query.house,match:query.q,group:query.by,combo:query.combo})
  }):'';
  return container(
    headline('119th Congress  /  Nov 26, 2026',title,description,
      [link('compare','Compare members','btn primary'),shared()])+
    selected+filterbar([filter('Find a member, state or district'),...commonFilters(),
      select('by','Funding source',fundingFilters)])+sumPanel+
    resultbar(arr.length,'of '+people.length+' members',all+resultOrder(memberSort,field)+exportButton('members',arr,membersCsv))+
    memberList(arr,{def:field})+note(link('patterns','Money and actions: each member’s money and dated acts on record, in one table','textlink'))+sourceNote()+note(zeroNote+' '+link('network','Look up former members and other candidates','textlink')+'.'));
}

function comparePage(){
  setTitle('Compare members');
  const pair=ranking(people).slice(0,2);
  const active=Array.from({length:3},(_,i)=>byKey.get(query['m'+i])||(query['m'+i]==null?pair[i]:null));
  const opts=Object.fromEntries(sorted(people,compareName).map(m=>[m.key,m.name+' · '+partySeat(m)]));
  const choose=i=>select('m'+i,'Member '+(i+1),{'-':'Choose a member',...opts},active[i]?.key||'-');
  const chosen=unique(active.filter(Boolean));
  const display=chosen.map(m=>`<div class="compare-profile">${anchor(mlink(m),face(m,84,false)+`<h2>${esc(m.name)}</h2>${subline(m)}`)}${note(esc(m.chamber))}</div>`);
  const totals=totalsMax(chosen);
  const line=(title,fn)=>`<div class="compare-row"><p>${esc(title)}</p><div style="--cols:${chosen.length}">${chosen.map(m=>`<div>${fn(m)}</div>`).join('')}</div></div>`;
  return container(bread([['members','Members'],[null,'Compare']])+
    headline('November roster','Compare members','Choose up to three people. Each bar compares one funding source across the selected members.',[shared('Copy comparison')])+
    `<div class="compare-fields">${active.map((m,i)=>choose(i)).join('')}</div>`+
    (chosen.length?`<div class="comparison"><div class="compare-head" style="--cols:${chosen.length}">${display.join('')}</div>
    ${channelOrder.map(c=>line(fullChan[c],m=>anchor(mlink(m,{view:'records',by:c}),totalBar(m.totals[c],totals[c],c)+caption(standing(m,people,c)?'Rank '+standing(m,people,c)+' of '+people.length:'No positive balance')))).join('')}
    ${line('Number of financial records',m=>anchor(mlink(m,{view:'records'}),count(m.n),'textlink'))}
    ${line('Committee assignments · Dec 7',m=>anchor(mlink(m,{view:'panels'}),String(panelsFor(m).length),'textlink'))}
    ${line('Bills named in lobbying reports',m=>anchor(mlink(m,{view:'bills'}),String(m.bills.length),'textlink'))}
    ${line('AI and chip export bills since 2013',m=>anchor(mlink(m,{view:'bills'}),String(m.laws.length),'textlink'))}
    ${line('Statements about Anthropic',m=>anchor(mlink(m,{view:'public'}),String(m.statements.length),'textlink'))}</div>`+sourceNote():empty('Choose a member'))+
    (active.filter(Boolean).length!==chosen.length?info('Each person appears once. Choose a different name in the repeated field to add a comparison.'):''));
}

const reachLabel=c=>({employee:'Employee reach',lobbyist:'Lobbyist reach',pac:'AnthroPAC reach'})[c];
function committeesPage(){
  setTitle('Congressional committees');
  const opts={'':'December rosters',main:'Ranked committees',joint:'December joint panels',sub:'April subcommittees',april:'All April rosters',all:'All rosters'};
  const kind=pick(opts,query.scope);
  const limit=kind==='main'?mainPanels:kind==='sub'?panels.filter(p=>p.kind==='subcommittee'):kind==='joint'?fullPanels.filter(p=>p.kind==='joint'):
    kind==='all'?panels:kind==='april'?panels.filter(p=>p.date===secondaryDate):fullPanels;
  const order={...orderOptions,reach:'Share with funding',seats:'Members counted'};
  const c=channel();
  const arr=limit.filter(p=>(!query.house||p.chamber===query.house)&&matches(p.search,query.q));
  const on=sortList(arr.filter(p=>p.voters.length),c,{reach:p=>nActive(p.voters,c)/(p.voters.length||1),seats:p=>p.voters.length});
  const rows=on.concat(arr.filter(p=>!p.voters.length));
  const max=totalsMax(on);
  const pag=pagination(rows.length,28);
  const reach=`<span class="nowrap">${reachLabel(c)}</span>`;
  const head=sortable('Panel','name',c,'namecol')+`<th scope="col" class="reachcol">${reach}</th>`+channelOrder.map(k=>sortable(chan[k],k,c)).join('');
  const body=pag.take(rows).map(p=>{
    const url=plink(p);
    const sub=p.parent?panelName(committees.get(p.parent))+' · Apr 2026':date(p.date)+' · '+p.kind;
    const desc=`<strong>${esc(p.label)}</strong><small>${esc(sub)}</small>`;
    return `<tr ${rowLink(url)}><th scope="row">${anchor(url,desc,'table-name')}</th>
      ${p.voters.length?`<td class="reachcol" data-label="${reachLabel(c)}">${nActive(p.voters,c)} of ${p.voters.length}</td>
      ${channelOrder.map(k=>`<td data-label="${chan[k]}" class="moneycol">${totalBar(p.totals[k],max[k],k)}</td>`).join('')}`:`<td colspan="4" class="unavailable">${p.read?'No matched seats':'Roster unavailable'}</td>`}</tr>`;
  }).join('');
  return container(headline('Committee explorer','Congressional committees',
    'See contributions linked to members who sit on each panel. The panels receive none of the amounts shown here. Members serve on multiple panels, so panel totals overlap.',[shared()])+
    filterbar([filter('Find a committee or topic'),select('scope','Roster',opts,kind),select('house','Chamber',{'':'All chambers',House:'House',Senate:'Senate',Joint:'Joint'}),select('by','Measure reach by',Object.fromEntries(channelOrder.map(k=>[k,reachLabel(k)])),c)])+
    resultbar(rows.length,'panels',(hasFilters()?resetLink():'')+resultOrder(order,c)+exportButton('panels',rows,panelCsv))+
    (rows.length?table(head,body,'directory panels-grid')+pag.html:noResults())+
    note('Reach counts members with a positive net balance in the selected source. '+link('analysis/seats','Compare panels with their chamber','textlink')+'.')+
    info(`The Dec 7, 2026 lists separate each side of joint committees. The Apr 16, 2026 archive includes subcommittees and a separate set of full committees. Both show the same contribution period. ${link('methodology','Roster and coverage notes','textlink')}`));
}

function panelPage(p){
  if(!p)return missing('committee','committees');
  setTitle(p.label);
  const old=p.date===secondaryDate;
  const seatIndex=indexBy(p.seats.filter(s=>!s.flag),'b');
  const v=p.voters, c=channel();
  const excluded=p.seats.filter(s=>s.flag);
  const base=!old?decByChamber.get(p.chamber):null;
  const remainder=base?.filter(m=>!seatIndex.has(m.id));
  const parent=committees.get(p.parent);
  const sourceLink=p.source?external(p.source,old?'Roster project':'Committee website'):'';
  const nav=links([sourceLink,!old?external(studyFile('data/committees/MA1-all-committees/seats.tsv'),'Saved seat list'):'',
    p.joint?link('committee/'+p.joint,'Other chamber’s roster','textlink'):'',
    p.historic?link('committee/'+p.historic,'April roster','textlink'):'',
    p.official?link('committee/'+p.official,'December panel','textlink'):'']);
  const profile=bread([['committees','Committees'],...(parent?[['committee/'+parent.id,parent.label]]:[]),[null,p.id.replace('apr-','')]])+
    headline(p.chamber+'  /  '+p.kind+'  /  '+date(p.date),p.label,
    !p.read?'This side of the committee had no readable roster in the December study.':!v.length?'The roster lists names, but the study could not match them reliably to member records.':
    `These figures combine campaign and fundraising records for ${wordCount(v.length,'matched member')} on this panel. Some gifts may predate a member’s service here.`,[shared()])+
    (p.label!==p.name?caption('Listed as '+esc(p.name)):'')+nav+panelContext(p);
  if(!p.read)return container(profile+info('No amount is reported for this roster. The other chamber and the April archive have separate membership lists.'));
  if(!v.length)return container(profile+info('The study did not match these names to member IDs. It reports no dollar estimate for this roster.')+band('As listed')+fieldList(p.seats.map(s=>[s.label,seatFlags[s.flag]])));
  const cta=channelTally(v.flatMap(m=>m.items),{sub:k=>`${nActive(v,k)} of ${v.length} members · ${pct(nActive(v,k),v.length)}`,to:k=>href('ledger',{panel:p.id,by:k})});
  const method=old?'This is the April assignment archive. It counts only names linked by Bioguide ID to the November roster.':'The comparison uses the December roster. Members can appear in more than one panel.';
  const share=arr=>nActive(arr,c);
  const breakdown=base&&v.length?`<section class="inline-figure">${tabSection('How common were contributions?',tabs(chan,'by',c))}
    ${[[p.label,v],['Rest of the '+p.chamber,remainder],['Entire '+p.chamber,base]].map(([title,arr])=>`<div class="share-row ${c}"><strong>${esc(title)}</strong>${barMark(share(arr),arr.length,`${share(arr)} of ${arr.length} <b>${pct(share(arr),arr.length)}</b>`,'span')}</div>`).join('')}
    ${note('Share of members with positive net '+fullChan[c].toLowerCase()+' · '+fmtSourceDate(c)+'. The first two groups do not overlap.')}</section>`:'';
  const subs=panels.filter(t=>t.kind==='subcommittee'&&t.parent===(p.historic||p.id));
  const childList=subs.length?`<section>${band('Subcommittees',caption('Apr 16, 2026 archive'))}<div class="tile-links">${subs.map(t=>anchor(plink(t),esc(t.label)+caption(wordCount(t.voters.length,'matched member')))).join('')}</div></section>`:'';
  const names=excluded.map(s=>`<li>${s.b?link('member/'+members.get(s.b).key,members.get(s.b).name,'textlink'):esc(s.label)} · ${esc(seatFlags[s.flag])}</li>`);
  const foot=excluded.length||p.vacant?`<details class="details"><summary>Seats outside the count (${excluded.length+(p.vacant||0)})</summary><ul>${names.join('')}${p.vacant?`<li>${wordCount(p.vacant,'vacancy','vacancies')}</li>`:''}</ul></details>`:'';
  const clear=hasFilters(['q','party','state','fund'])?resetLink('committee/'+p.id):'';
  const filtered=sortMembers(v.filter(m=>memberFilter(m,{inPanel:true})&&byFilter(m,query.fund||'all')&&personMatches(m,query.q)),c);
  const custom=m=>({...membersCsv(m),committee:p.id,committee_date:p.date,role:seatIndex.get(m.id).title||'Member'});
  return container(profile+cta+note(method+' '+link('ledger','Browse these contributions','textlink',{panel:p.id})+'.')+
    breakdown+`<section>${band('Members counted')}${filterbar([filter('Find a member'),fparty(),fstate(),select('fund','Funding source',{'':'All members',...chan,none:'No net funding'})])}
    ${resultbar(filtered.length,'of '+v.length+' members',clear+resultOrder(memberSort,c)+exportButton('seats-'+p.id,filtered,custom))}
    ${memberList(filtered,{seats:seatIndex,def:c,per:60,chamber:p.chamber,path:'committee/'+p.id})}${foot}</section>`+
    childList+sourceNote());
}

function recipientsPage(){
  setTitle('Campaign recipients');
  const kinds={'':'All recipient types',...purposeNames,unknown:'Unclassified FEC',ld:'LD-203 name only'};
  const basis=channel();
  const listed=recipients.filter(r=>byFilter(r)&&matches(r.search,query.q)&&(!query.kind||
    (query.kind==='ld'?r.id.startsWith('ld-'):query.kind==='unknown'?(!r.id.startsWith('ld-')&&!r.kind):r.kind===query.kind)));
  const arr=sortList(listed,basis);
  const max=totalsMax(arr),pag=pagination(arr.length);
  const head=sortable('Reported recipient','name',basis,'namecol')+channelOrder.map(c=>sortable(chan[c],c,basis)).join('');
  const rows=pag.take(arr).map(t=>`<tr ${rowLink(rlink(t))}><th scope="row">${anchor(rlink(t),`<strong>${esc(t.name)}</strong><small>${esc(payeeIntro(t))}</small>`,'table-name')}${periodDirectory.shortcut(t.id)}</th>
      ${channelOrder.map(c=>`<td data-label="${chan[c]}" class="moneycol">${totalBar(t.totals[c],max[c],c)}</td>`).join('')}</tr>`).join('');
  return container(headline('Money','Campaign recipients','Follow the money to campaign committees, leadership PACs, joint fundraising committees and other payees named in lobbyist reports.',[shared()])+
    filterbar([filter('Find a recipient, member or FEC ID'),select('kind','Recipient type',kinds),fchannel()])+
    note(periodDirectory.browse()+' · Full receipts and disbursements by filer and period.')+
    resultbar(arr.length,'recipients',(hasFilters(['q','kind','by'])?resetLink():'')+resultOrder(orderOptions,basis)+exportButton('recipients',arr,payeeCsv))+
    (arr.length?table(head,rows,'directory')+pag.html:noResults())+
    info('Where an FEC ID is available it defines the recipient. Lobbyist records without an ID stay under their exact payee spelling. Multiple spellings may identify the same committee.')+sourceNote());
}
const payeeIntro=t=>t.id.startsWith('ld-')?'LD-203 · name only':[fmtKind(t.kind),t.id].filter(Boolean).join(' · ');
function recipientPage(t){
  if(!t)return missing('recipient','recipients');
  setTitle(t.name);
  const ld=t.id.startsWith('ld-');
  const buttons=[shared(),...(!ld?[external(fecCommittee(t.id),'FEC profile','btn primary')]:[])];
  return container(bread([['recipients','Campaign recipients'],[null,ld?'Reported name':t.id]])+
    headline(payeeIntro(t),t.name,ld?'This payee appears by name in lobbyist disclosures. The study keeps the exact spelling separate from similar names and FEC IDs.':'These amounts cover member-linked records with this FEC committee ID. They represent only the contributions attributed in this study.',buttons)+
    registration(t.id,t.items)+channelTally(t.items,{to:k=>href('ledger',{payee:t.id,by:k})})+federal.payeeLink(t.id)+periodDirectory.entryPoint(t.id)+
    (t.items.some(r=>r.evidence)?info('The payee, honoree and ultimate recipient can differ. This profile groups the payee text as filed. The amount reflects the study’s member allocation after matching campaign reports. '+storyLink('identities','See the matching rules')+'.'):'')+
    (t.names.length>1?details('Names in the disclosures',`<ul>${t.names.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`):'')+
    band('Linked members')+peopleLinks(t.people)+
    band('Contribution records')+giftTable(t.items,{path:'recipient/'+t.id,file:'recipient-'+t.id})+sourceNote());
}
function peopleLinks(people){
  return `<div class="tile-links">${people.map(m=>oneName(m)).join('')}</div>`;
}
function donorsPage(){
  setTitle('Donors');
  const arr=donors.filter(d=>matches(d.search,query.q)&&(!query.by||d.channel===query.by));
  const opts={amount:'Net amount',name:'Name A–Z',reach:'Members reached',count:'Record count'};
  const ordered=sortList(arr,'amount',{amount:d=>d.amount,reach:d=>d.recipients,count:d=>d.items.length});
  const pag=pagination(ordered.length);
  const head=sortable('Contributor','name','amount','namecol')+th('Source','channelcol')+sortable('Members','reach','amount')+sortable('Records','count','amount')+sortable('Amount','amount','amount');
  const rows=pag.take(ordered).map(d=>`<tr ${rowLink(dlink(d))}><th scope="row">${anchor(dlink(d),`<strong>${esc(d.name)}</strong><small>${esc(donorSub(d))}</small>`,'table-name')}</th>
    <td class="channelcol" data-label="Source">${badge(d.channel)}</td><td data-label="Members" class="moneycol">${d.recipients}</td><td data-label="Records" class="moneycol">${d.items.length}</td>
    <td data-label="Amount" class="moneycol"><b>${cash(d.amount)}</b></td></tr>`).join('');
  return container(headline('Money','Donors','Look up an employee, registered lobbyist or AnthroPAC. Each entry shows the reported names, the recipients and the filings that support the amount.',[link('ledger','View records','btn primary'),shared()])+
    filterbar([filter('Find a donor or lobbying firm'),fchannel()])+
    resultbar(arr.length,'contributor entries',(hasFilters()?resetLink():'')+resultOrder(opts,'amount')+exportButton('donors',ordered,donorCsv))+
    (arr.length?table(head,rows,'directory donors-grid')+pag.html:noResults())+
    note('Employee entries follow the study’s name groupings. Lobbyist entries follow disclosure IDs. The same person can appear in more than one group. Members are counted after refunds and voids. '+link('methodology','See methods','textlink')+'.'));
}
const donorSub=d=>d.channel==='lobbyist'?d.firms.map(titleName).join(' · '):d.channel==='pac'?'C00946111':d.group.replace(/,(?! )/,', ');
function donorPage(d){
  if(!d)return missing('donor','donors');
  setTitle(d.name);
  const kind=d.channel;
  const list=sorted(d.items,x=>x.date);
  const names=unique(list.map(x=>x.asFiled||x.name));
  const vals=Array.from(groupBy(list,'b'),([id,rs])=>({m:members.get(id),value:sum(rs),n:rs.length})).sort((a,b)=>b.value-a.value);
  const person=personFor('donors',d.id);
  const options=[shared(),person?link('person/'+person.id,'All roles of '+person.name,'btn subtle small'):'',kind==='pac'?external(fecCommittee(d.group),'FEC profile','btn primary'):''];
  const head=bread([['donors','Donors'],[null,chan[kind]]])+headline(chan[kind]+'  /  '+fmtSourceDate(kind),d.name,channelNotes[kind],options);
  const namesBox=kind!=='pac'?details('Names and affiliations in the filings',fieldList([['Source grouping',d.group],['Names',names.join(' · ')],['Registrants',d.firms.join(' · ')],['Employers',unique(list.map(x=>x.employer).filter(Boolean)).join(' · ')],['Occupations',unique(list.map(x=>x.job).filter(Boolean)).join(' · ')]])):'';
  const summary=stats([entry('Net amount',cash(d.amount),wordCount(d.items.length,'record'),d.channel),entry('Members reached',d.recipients,'With a positive balance'),entry('Reported payees',unique(list.map(x=>x.payee)).length,'Across the member roster')]);
  const split=vals.length>8;
  const recipientPanel=`<div class="compact-ranks ${kind}" style="${barRoom(vals.map(v=>cash(v.value)))}">${vals.map(({m,value,n})=>anchor(mlink(m),byline(m,38)+barMark(value,vals[0].value,cash(value)))).join('')}</div>`;
  return container(head+summary+donorContext(d)+namesBox+federal.donorLink(d)+(d.id==='anthropac'?periodDirectory.entryPoint(giving.anthropac.summary.filer_id):'')+givingDonor(d)+band('Members in the records',caption(wordCount(vals.length,'member')))+
    (split?details('Show all members and amounts',recipientPanel):recipientPanel)+band('Contribution records')+giftTable(d.items,{path:'donor/'+d.id,file:d.id,channel:kind}));
}
function details(title,html,open=false){return `<details class="details" ${open?'open':''}><summary>${esc(title)}</summary><div>${html}</div></details>`;}
function fieldList(items){return `<dl class="fields">${items.filter(([k,v])=>v!==null&&v!==undefined&&v!=='').map(([name,value,raw])=>`<div><dt>${esc(name)}</dt><dd>${raw?value:esc(value)}</dd></div>`).join('')}</dl>`;}

const contributionViews={summary:'Overview',records:'Contributions',panels:'Committees',bills:'Bills & lobbying',public:'Statements & staff',sources:'Sources'};
const memberNav=(m,selected)=>`<nav class="tabs subnav" aria-label="Profile sections">${Object.entries(contributionViews).map(([key,title])=>activeLink('member/'+m.key,title,key===selected,key==='summary'?{}:{view:key})).join('')}</nav>`;
function memberPage(m){
  if(!m)return missing('member','members');
  const view=pick(contributionViews,query.view,'summary');
  setTitle(m.name+(view!=='summary'?' · '+contributionViews[view]:''));
  const comp=ranking(people).find(p=>p.id!==m.id);
  const main=bread([['members','Members'],[null,m.name]])+
    `<div class="profile-intro">${face(m,116,false)}<div>${stamp(chamberNames[m.chamber]+'  /  '+shortSeat(m))}
    <h1>${esc(m.name)}</h1><div class="identity">${party(m)} ${parties[m.party]} <span>·</span> ${esc(stateNames[m.state])} <span>·</span> ${district(m)}</div></div>
    ${links([link('compare','Compare','btn subtle small',{m0:m.key,m1:comp.key}),shared()],'actions')}</div>`+
    caption('Seat and party on Nov 26, 2026. '+decNote(m))+
    channelTally(m.items,{to:k=>mlink(m,{view:'records',by:k}),sub:(k,rows)=>{
      const pos=standing(m,people,k);
      return (pos?'Rank '+pos+' of '+people.length:'No net amount')+' · '+wordCount(rows.length,'record');
    }})+memberNav(m,view);
  const extras={view:'records'};
  let html;
  if(view==='panels')html=memberPanels(m);
  else if(view==='bills')html=memberBills(m);
  else if(view==='public')html=memberPublic(m);
  else if(view==='sources')html=memberSources(m);
  else if(view==='records')html=federal.memberLink(m)+band('Contribution records')+(m.n?giftTable(m.items,{path:'member/'+m.key,extras,file:'member-'+m.key,member:m}):noMoney(m));
  else html=memberGlance(m)+patternsBlock(m)+federal.memberLink(m)+career(m)+memberTrades(m)+memberSummary(m);
  return container(main+html+
    `<aside class="endcap"><div>${stamp('Separate dataset')}<h3>Wider network history</h3>${caption('Earlier research covers a broader set of donors and outside spending. Its records overlap with this profile.')}</div>
    ${link('network/'+m.id,'Explore the network','btn subtle')}</aside>`);
}
// The lines at the top of the plain page (tools/members16.py), read from the same table. A line about this member's own records needs no link here.
const memberGlance=m=>later(()=>{
  const rows=sorted(indT('member-at-a-glance').filter(r=>r.bioguide===m.id),r=>Number(r.place));
  if(!rows.length)return '';
  const many=rows.find(r=>r.kind==='bills')?.sentence.match(/at least [\d,]+ (bills and resolutions|bill|resolution)/);
  const to=r=>r.page.startsWith('#/member/')||!r.page.startsWith('#')&&!briefIs(r.page)?'':' '+link(r.page.startsWith('#/')?r.page.slice(2).split('?')[0]:'analysis/'+r.page,'Details','textlink',r.page.includes('view=')?{view:r.page.split('view=')[1]}:undefined);
  return `<section class="member-glance">${band('At a glance')}${note('Each line is a count from public records. The records do not show that one led to another. The money lines overlap, so do not add them up. '+(many?`The count of ${many[1].replace(/s?$/,'s')} says “at least”`:'A signature can be missing here')+' because a bill or resolution is listed only once its text is out.')}`+
    unique(rows.map(r=>r.section)).map(s=>`<h3>${esc(s)}</h3><ul>${rows.filter(r=>r.section===s).map(r=>`<li>${esc(r.sentence)}${to(r)}</li>`).join('')}</ul>`).join('')+'</section>';
},{say:'Opening the lines at a glance…',tall:600});
const noMoney=m=>info('This roster links no contribution entries to '+esc(m.name)+' in the three main categories. '+zeroNote+' '+link('methodology','Coverage and limitations','textlink')+'.');
function memberSummary(m){
  const activeDonors=Array.from(groupBy(m.items,'donor'),([key,items])=>({d:donorMap.get(key),items,amount:sum(items)}));
  const pay=Array.from(groupBy(m.items,'payee'),([key,items])=>({t:recipientMap.get(key),items}));
  const giftSection=m.n?`<div class="split equal"><section>
    ${band('Contributors',link('member/'+m.key,'All records','textlink',{view:'records'}))}
    <div class="line-list">${showFirst(descending(activeDonors,r=>r.amount).map(({d,items,amount})=>anchor(dlink(d),`<span><strong>${esc(d.name)}</strong><small>${badge(d.channel)} · ${wordCount(items.length,'record')}</small></span><b>${cash(amount)}</b>`)), 'contributors')}</div></section>
    <section>${band('Receiving committees')}<div class="line-list">${showFirst(pay.map(({t,items})=>anchor(rlink(t),`<span><strong>${esc(t.name)}</strong><small>${esc(payeeIntro(t))}</small></span><span class="little-amounts">${channelOrder.filter(k=>items.some(x=>x.channel===k)).map(k=>`<b class="${k}">${cash(sum(channelRows(items,k)))} <small>${chan[k]}</small></b>`).join('')}</span>`)), 'receiving committees')}</div></section></div>`:noMoney(m);
  const emp=channelRows(m.items,'employee');
  const direct=emp.filter(r=>r.basis==='direct');
  const joint=emp.filter(r=>r.basis==='joint');
  const rollup=emp.length?details('How the employee amount breaks down',stats([entry('Direct',cash(sum(direct)),wordCount(direct.length,'record')),entry('Joint fundraising',cash(sum(joint)),wordCount(joint.length,'record')),entry('Net employee amount',cash(sum(emp)),'After returns')])+
    note('The joint category includes allocated shares. Some money can go to other participants. '+link('analysis/joint','Explore how attribution works','textlink')+'.')):'';
  return giftSection+rollup+amendedNote(m.id,emp)+(m.n?sourceNote():'')+eventTimeline(m)+
    `<div class="split equal"><section>${band('Committee assignments',link('member/'+m.key,'All rosters','textlink',{view:'panels'}))}
    ${panelLinks(panelsFor(m))||note('No assignment matched this person in the December roster. The April archive has a separate lookup.')}
    ${caption('Dec 7, 2026 · seats listed individually')}</section>
    <section>${band('Bills named in reports',link('member/'+m.key,'View details','textlink',{view:'bills'}))}
    ${billLinks(m.bills.slice(0,5))||note('No matched sponsorship or cosponsorship appears in the named bills covered here.')}
    ${caption('A mention in a lobbying report does not establish a meeting, position or influence.')}</section></div>`;
}
function memberSources(m){
  const ids=(m.candidate||'').split(';').filter(Boolean);
  const cmts=(m.principal||'').split(';').filter(Boolean);
  return band('Member identifiers')+fieldList([
    ['Bioguide',external('https://bioguide.congress.gov/search/bio/'+m.id,m.id),true],
    ['Congress.gov',external('https://www.congress.gov/member/_/'+m.id,'Member profile and legislation'),true],
    ...(atlas.bios[m.id].openSecrets?[['OpenSecrets',external('https://www.opensecrets.org/members-of-congress/summary?cid='+atlas.bios[m.id].openSecrets,'Campaign finance · '+atlas.bios[m.id].openSecrets),true]]:[]),
    ['Office',external(m.url,'Member website in the study'),true],['Portrait',external(m.portrait,'Source image'),true],
    ['FEC candidates',links(ids.map(id=>external('https://www.fec.gov/data/candidate/'+id+'/',id))),true],
    ['Principal committees',links(cmts.map(id=>external(fecCommittee(id),id))),true],
    ['Snapshot',external(studyFile('data/members/members.tsv'),'Study roster · Nov 26, 2026'),true]
  ])+band('Source coverage')+fieldList(channelOrder.map(k=>[chan[k],channelNotes[k]]))+
    details('Five-employer comparison · separate basis',note('These amounts use the matched comparison from Jan 2025 to Nov 2026. Its filing coverage and matching rules differ from the profile above. Each row shows employee and company PAC figures separately.')+
      table(th('Employer')+th('Employee gifts','moneycol')+th('PAC','moneycol'),companies.map(k=>`<tr><th scope="row">${companyNames[k]}</th><td class="moneycol">${cash(employers.employee[m.id]?.[k]||0)}</td><td class="moneycol">${cash(employers.pac[m.id]?.[k]||0)}</td></tr>`).join(''),'company-grid')+
      note(storyLink('employers','See the full employer comparison')))+
    note('Open '+link('member/'+m.key,'contributions','textlink',{view:'records'})+' for individual sources and '+link('methodology','methodology','textlink')+' for the rules behind this profile.');
}
function panelLinks(items){
  if(!items.length)return '';
  return `<div class="line-list">${sorted(items,x=>x.panel.label).map(({panel:p,seat:s})=>anchor(plink(p),`<span><strong>${esc(p.label)}</strong><small>${esc([p.parent?committees.get(p.parent).label:'',s.title||seatFlags[s.flag]||'Member',s.flag==='ex'?'Excluded from amount':''].filter(Boolean).join(' · '))}</small></span>${icon('next',16)}`)).join('')}</div>`;
}
function memberPanels(m){
  const latest=panelsFor(m),past=panelsFor(m,secondaryDate);
  return `<div class="split equal"><section>${band('December assignments')+caption('Chamber rosters · Dec 7, 2026')+
    panelLinks(latest)+(latest.length?'':note('No assignment in the December data. '+decNote(m)))}</section>
    <section>${band('April archive')+caption('Committee and subcommittee seats · Apr 16, 2026')+panelLinks(past)+(past.length?'':note('No assignment in this snapshot.'))}</section></div>`+
    info('The two snapshots have different coverage. A missing entry alone does not establish a departure. '+link('committees','Browse committees','textlink')+'.');
}
function memberBills(m){
  return band('Bills and lobbying reports',link('bills','All named bills','textlink',{topic:'named'}))+
    note('This list matches sponsorship and cosponsorship to numbered bills that appeared in lobbying reports for Anthropic. The reports do not establish a position on a bill or contact with a particular member.')+
    (m.bills.length?billLinks(sorted(m.bills,x=>x.date).reverse(),true):note('This member did not sponsor or cosponsor any of the '+bills.length+' bills named in those reports.'))+
    memberLaws(m)+eventTimeline(m);
}
function billLinks(items,full=false){
  if(!items.length)return '';
  return `<div class="line-list bills-list">${items.map(({bill:b,role,date:s})=>`<div>${anchor(href('bill/'+b.id),`<span><strong>${esc(b.bill)} · ${esc(b.title)}</strong><small>${esc(titleName(role))} · ${date(s)} · ${wordCount(b.filings.length,'report')}</small></span>${icon('next',16)}`)}
  ${full?details('Filing dates and registrants',reportLinks(b)):''}</div>`).join('')}</div>`;
}

function timelineItems(m){
  const events=m.items.map(r=>({date:r.date,type:r.channel,mark:r.amount<0?'minus':r.basis==='joint'?'ring':'dot',url:recordUrl(r),
    label:cash(r.amount)+' · '+donorMap.get(r.donor).name,sub:[chan[r.channel],r.refund?refundNames[r.refund]:r.basis==='joint'?'Joint fundraising':'',r.recipient].filter(Boolean).join(' · ')}));
  const refs=new Map();
  for(const {bill:b,date:s,role} of m.bills){
    events.push({date:s,type:'policy',mark:'diamond',url:href('bill/'+b.id),label:titleName(role)+' · '+b.bill,sub:b.title});
    for(const uid of b.filings){
      if(!refs.has(uid))refs.set(uid,[]);
      refs.get(uid).push(b.bill);
    }
  }
  for(const [id,nums] of refs){
    const f=reports[id];
    events.push({date:f.posted,type:'policy',mark:'square',url:ldaForm(id),outside:true,label:'Lobbying report · '+nums.join(', '),sub:f.quarter+' · '+f.registrant});
  }
  const listed=new Set(m.bills.map(x=>x.bill.id));
  for(const {law:b,role,date:s} of m.laws)if(role==='sponsor'&&!listed.has(b.id))
    events.push({date:s,type:'policy',mark:'diamond',url:href('bill/'+b.id),label:'Sponsor · '+b.bill,sub:clip(b.title,140)});
  for(const s of m.statements)
    events.push({date:s.date,type:'statement',mark:'quote',url:s.url,outside:true,label:'On Anthropic · '+saidIn[s.kind],sub:clip(s.quote,140)});
  return sorted(events,x=>x.date);
}
function eventTimeline(m){
  const events=timelineItems(m);
  if(!events.length)return '';
  const small=matchMedia('(max-width:700px)').matches;
  const start=Date.parse('2022-10-01'),duration=Date.parse('2026-12-31')-start;
  const at=s=>100*(Date.parse(s)-start)/duration;
  const spacing=small?6:2.7;
  const ticks=[2023,2024,2025,2026].map(y=>`<span style="left:${at(y+'-01-01')}%">${y}</span>`).join('');
  const rows=[...channelOrder,'policy','statement'].map(k=>{
    const marks=events.filter(o=>o.type===k&&Date.parse(o.date)>=start);
    if(!marks.length)return '';
    const lanes=[];
    const dots=marks.map(e=>{
      const x=at(e.date);
      let index=lanes.findIndex(last=>x-last>spacing);
      if(index<0)index=lanes.length;
      lanes[index]=x;
      const label=date(e.date)+' · '+e.label;
      return `<a href="${esc(e.url)}" style="left:${x}%;bottom:${index*19+4}px" class="time-dot ${e.type} ${e.mark}" ${e.outside?'target="_blank" rel="noopener"':''} aria-label="${esc(label)}" title="${esc(label)}"><i></i><span class="tooltip ${x>75?'tr':x<25?'tl':''}">${esc(label)}</span></a>`;
    }).join('');
    return `<div class="time-row"><span>${chan[k]||{policy:'Legislation',statement:'Statements'}[k]}</span><div style="height:${lanes.length*19+11}px">${dots}</div></div>`;
  }).join('');
  const legend={dot:'Contribution',ring:'Joint share or gift',minus:'Refund or void',diamond:'Bill sponsorship',square:'Report filed',quote:'Statement on Anthropic'};
  return `<section class="timeline">${band('Timeline',caption('Oct 2022 – Dec 2026'))}
    ${rows?`<div class="time-chart"><div class="ticks">${ticks}</div>${rows}</div>`:''}
    <div class="legend">${Object.entries(legend).filter(([k])=>events.some(e=>e.mark===k)).map(([k,t])=>`<span class="${k}"><i></i>${t}</span>`).join('')}</div>
    ${note('Select a mark to see the source. Each mark represents one entry. Bill marks cover the bills named in lobbying reports and the AI and chip export bills this member sponsored. Reports are placed on their filing date. Earlier entries are in the list below. Dates alone cannot show why someone gave.')}
    ${details('Read all '+events.length+' dated entries',`<div class="events">${events.map(e=>`<a href="${esc(e.url)}" ${e.outside?'target="_blank" rel="noopener"':''}><time>${date(e.date)}</time><span><strong>${esc(e.label)}</strong><small>${esc(e.sub)}</small></span>${icon(e.outside?'external':'next',15)}</a>`).join('')}</div>`)}
    </section>`;
}

function showFirst(items,kind){
  if(items.length<=6)return items.join('');
  return items.slice(0,5).join('')+details('Show '+(items.length-5)+' more '+kind,`<div class="line-list">${items.slice(5).join('')}</div>`);
}
