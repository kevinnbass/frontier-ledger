'use strict';
// Bills, statements, staff moves and funded travel. Every row was read against its saved original.
const formerIndex=indexBy(historical);
const lawSteps={introduced:'Introduced',ordered:'Approved by committee',reported:'Reported by committee',house:'Passed House',senate:'Passed Senate',both:'Passed both chambers',agreed:'Agreed to',law:'Became law'};
const lawTopics={'':'All bills',ai:'AI bills',chip:'Chip export bills',named:'In Anthropic’s lobbying reports'};
const lawSorts={newest:'Newest bill',cosponsors:'Most cosponsors',latest:'Latest action',name:'Bill number'};
// The Congress sitting on the day the bill files were read: a new one starts on January 3 of each odd year
const congressOn=day=>{const y=+day.slice(0,4),odd=y%2===1;return String(113+Math.floor((y-2013)/2)-(odd&&day.slice(5)<'01-03'?1:0));};
const newestCongress=congressOn(billFile.fetched);
const congressName=n=>n+'th Congress';
const congressYears=n=>{const y=2013+2*(n-113);return y+'–'+String(y+1).slice(2);};
const clip=(text,size=150)=>text.length<=size?text:text.slice(0,size).replace(/\s+\S*$/,'')+'…';
const inTopic=(b,key)=>!key||(key==='named'?!!b.study:!!b[key]);
const aiLaws=laws.filter(b=>b.ai);
const congresses=unique(laws.map(b=>b.congress)).sort((a,b)=>b-a);
const lawsByCongress=congresses.slice().reverse().map(n=>({n,count:aiLaws.filter(b=>b.congress===n).length}));
const ended=b=>b.congress!==newestCongress&&!['law','agreed'].includes(b.step);
const statusNote=b=>b.law||(ended(b)?'Ended with the '+b.congress+'th Congress':b.step==='introduced'?'':date(b.when));
const lawTitleRule='A bill is listed when a title of the whole bill names artificial intelligence or one of its uses, such as chatbots, deepfakes or automated decisions. Titles of one portion of a bill do not count, so the AI sections of defense and spending laws are outside the list.';
function lawmaker(id){
  const p=personOnBill(id);
  if(!p.former)return anchor(mlink(p),esc(p.name),'table-link');
  return formerIndex.has(id)?link('network/'+id,p.name,'table-link'):esc(p.name);
}
const lawmakerSeat=id=>{const p=personOnBill(id);return p.former?p.party+' · '+p.state:partySeat(p);};
const lawCsv=b=>{
  const p=personOnBill(b.sponsor);
  return {congress:b.congress,bill:b.bill,title:b.title,also_titled:b.also,official_title:b.official||b.title,ai_words:(b.ai||[]).join(' | '),chip_exports:b.chip,
    named_in_anthropic_reports:!!b.study,introduced:b.introduced,sponsor_id:b.sponsor,sponsor:p.name,sponsor_party:b.party,sponsor_state:p.state,cosponsors:b.cosponsors.length,
    status:lawSteps[b.step],status_date:b.when,public_law:b.law,latest_action_date:b.last[0],latest_action:b.last[1],policy_area:b.area,identical_bills:(b.twins||[]).join(' | '),congress_url:billUrl(b)};
};
const backerRows=()=>laws.flatMap(b=>b.backers.map(r=>({...r,b,p:personOnBill(r.b)})));
const backerCsv=({b,p,role,date:d})=>({congress:b.congress,bill:b.bill,bioguide:p.id,name:p.name,party:p.party,state:p.state,role,date:d,november_roster:!p.former});

function congressChart(){
  const max=Math.max(...lawsByCongress.map(r=>r.count));
  return `<section class="inline-figure">${band('AI bills in each Congress')}<div class="congress-bars">${lawsByCongress.map(r=>
    `<a href="${esc(href('bills',{topic:'ai',congress:r.n}))}" aria-label="${esc(wordCount(r.count,'AI bill')+' in the '+congressName(r.n)+', '+congressYears(r.n))}"><b>${r.count}</b><i style="--part:${(r.count/max).toFixed(4)}"></i><span>${congressYears(r.n)}</span></a>`).join('')}</div>
    ${caption('No bill introduced from 2013 through 2016 had a title that matched. The count for 2025–26 runs through '+date(billFile.newest)+'.')}</section>`;
}
function billsPage(){
  setTitle('AI bills in Congress');
  const person=byKey.get(query.member);
  const pool=person?laws.filter(b=>b.backers.some(r=>r.b===person.id)):laws;
  const topic=pick(lawTopics,query.topic);
  const rows=pool.filter(b=>inTopic(b,topic)&&(!query.congress||b.congress===query.congress)&&(!query.side||b.side===query.side)&&
    (!query.party||b.party===query.party)&&(!query.status||b.step===query.status)&&
    (billMatches(b,query.q)||(b.study&&b.study.filings.some(id=>matches(norm(reports[id].registrant),query.q)))));
  const arr=sortList(rows,'newest',{newest:b=>Date.parse(b.introduced),cosponsors:b=>b.cosponsors.length,latest:b=>Date.parse(b.last[0])});
  if(query.sort==='name')arr.sort((a,b)=>sortText(a.bill,b.bill)||b.congress-a.congress);
  const pag=pagination(arr.length);
  const head=th('Bill','namecol')+th('Introduced','datecol')+th('Sponsor')+th('Cosponsors','moneycol')+th('Status');
  const body=pag.take(arr).map(b=>`<tr ${rowLink(href('bill/'+b.id))}><th scope="row">${anchor(href('bill/'+b.id),`<small>${esc([b.bill,b.congress+'th',b.chip?'Chip exports':'',b.study?'In lobbying reports':''].filter(Boolean).join(' · '))}</small><strong>${esc(clip(b.title,190))}</strong>`,'table-name')}</th>
    <td data-label="Introduced" class="datecol">${date(b.introduced)}</td><td data-label="Sponsor" class="sponsor">${lawmaker(b.sponsor)}<small>${esc(lawmakerSeat(b.sponsor))}</small></td>
    <td data-label="Cosponsors" class="moneycol">${b.cosponsors.length}</td><td data-label="Status" class="status">${lawSteps[b.step]}${statusNote(b)?`<small>${esc(statusNote(b))}</small>`:''}</td></tr>`).join('');
  const steps=Object.fromEntries(Object.entries(lawSteps).filter(([k])=>laws.some(b=>b.step===k)));
  const used=hasFilters(['topic','congress','side','party','status','q']);
  return container(headline('Legislation  /  2013–2026','AI bills in Congress',
    `Find the ${count(aiLaws.length)} bills and resolutions whose titles name AI or a use of it, such as deepfakes or chatbots, ${laws.filter(b=>b.chip).length} bills on chip exports, and the ${bills.length} bills named in lobbying reports for Anthropic. Some bills belong to more than one group.`,[link('analysis/lobbying','Read the lobbying analysis','btn primary'),shared()])+
    releaseLine()+(person?info('Sponsored or cosponsored by '+anchor(mlink(person,{view:'bills'}),esc(person.name),'textlink')+' · '+resetLink()):!used?congressChart():'')+
    filterbar([filter('Title, number or sponsor'),select('topic','Topic',lawTopics,topic),select('congress','Congress',{'':'Every Congress',...Object.fromEntries(congresses.map(n=>[n,congressName(n)]))}),
      select('party','Sponsor’s party',{'':'Any sponsor',D:'Democratic sponsor',R:'Republican sponsor',I:'Independent sponsor'}),select('status','Status',{'':'Any status',...steps})])+
    resultbar(arr.length,'of '+count(pool.length)+' bills',(used?resetLink('bills',person?{member:person.key}:{}):'')+resultOrder(lawSorts,'newest')+exportButton('ai-bills',arr,lawCsv))+
    (arr.length?table(head,body,'directory laws-table')+pag.html:noResults())+
    note(lawTitleRule+' A bill that had not become law when its Congress ended would have to be introduced again. '+link('methodology','How bills are chosen','textlink',{section:'laws'})+'.')+
    note('Bills and their status are as of '+longDate(billFile.fetched)+'.'+(laws.some(b=>b.id==='119-s6088')||!briefIs('how-the-chip-bill-passed')?'':' S. 6088, which passed both chambers by December 21, 2026 and took up parts of several chip bills listed here, is not in the list yet: '+link('analysis/how-the-chip-bill-passed','how it passed','textlink')+'.')+
      (briefIs('ai-bills-since-2013')?' This list goes by titles. A count by what the bills say finds more: '+link('analysis/ai-bills-since-2013','AI bills since 2013','textlink')+'.':''))+
    (plainPages?note(`This list goes by titles. <a class="textlink" href="./bills/index.html">AI bills by what their text says</a>: one plain page a bill, in the order of how far each got.`):'')+
    (topic==='named'?info(billCaution):''));
}
// The plain pages of the AI bills (tools/bill_pages.py). The one-file copy of the site does not hold them.
const plainPages=billFile.plain&&!window.ledgerDirectory?billFile.plain:null;
const plainLess=new Set((plainPages?.without||'').split(' '));
const plainBill=b=>!plainPages||plainLess.has(b.id)?'':note(`<a class="textlink" href="./bills/${esc(b.id)}.html">${esc(b.bill)} on one plain page</a>: where it stands, sponsors, votes, other versions, who supports or opposes it, lobbying reports and cost.`);
const plainFound=q=>{const hits=plainPages?plainPages.more.filter(([id,bill,name])=>matches(norm(id+' '+bill+' '+name),q)):[];
  return searchSection('More AI bills, by what their text says',hits,([id,bill,name])=>found('./bills/'+id+'.html',bill+' · '+name,congressName(id.split('-')[0]),'book'),'',q,3)+
    (hits.length>3?note(`<a class="textlink" href="./bills/index.html">All AI bills on plain pages</a>`):'');};
function billPage(b){
  if(!b)return missing('bill','bills');
  const unnamed=!b.official&&!b.also, study=b.study;
  setTitle(b.bill+' · '+clip(b.title,90));
  const sibling=study?.companion?bills.find(x=>x.bill===study.companion&&x.congress===study.congress):null;
  const same=(b.twins||[]).map(id=>lawMap.get(id)).filter(x=>x&&x.id!==sibling?.id);
  const other=(text,x)=>`${text} · ${link('bill/'+x.id,x.bill+' — '+clip(x.title,110),'textlink')}.`;
  const comp=(sibling?info(other(study.titleMatch||sibling.title===b.title?'The study matched a companion bill':'The study pairs this with a bill under a different title',sibling)):'')+
    same.map(x=>info(other('Congress.gov lists an identical bill'+(x.congress!==b.congress?' in the '+congressName(x.congress):''),x))).join('');
  const why=[b.ai?'A title names '+b.ai.join(', '):'',b.chip?'Chip exports. '+b.chip:'',study?'Named in '+wordCount(study.filings.length,'lobbying report')+' for Anthropic':''].filter(Boolean).join(' · ');
  const serving=b.backers.filter(r=>members.has(r.b)), past=b.backers.filter(r=>!members.has(r.b));
  const index=new Map(serving.map(s=>[s.b,{title:titleName(s.role)+' · '+date(s.date)}]));
  const people=serving.map(r=>members.get(r.b));
  const arr=sortMembers(people.filter(m=>personMatches(m,query.q)&&memberFilter(m)),channel());
  const intro=(unnamed?esc(b.title)+'<br>':'')+'Introduced '+longDate(b.introduced)+' by '+esc(personOnBill(b.sponsor).name)+'. '+(b.step==='introduced'?ended(b)?'It ended with the '+congressName(b.congress)+'.':'':esc(lawSteps[b.step])+' '+longDate(b.when)+'.'+(ended(b)?' It ended with the '+congressName(b.congress)+'.':''));
  const pastList=past.length?details('Sponsors outside the November 2026 roster ('+past.length+')',`<div class="line-list">${past.map(r=>{
    const p=personOnBill(r.b), text=`<span><strong>${esc(p.name)}</strong><small>${esc([lawmakerSeat(r.b),titleName(r.role),date(r.date)].join(' · '))}</small></span>`;
    return formerIndex.has(r.b)?anchor(href('network/'+r.b),text+icon('next',16)):`<div class="plain-line">${text}</div>`;
  }).join('')}</div>`,!serving.length):'';
  return container(bread([['bills','Bills'],[null,b.bill]])+headline(b.bill+'  /  '+congressName(b.congress),unnamed?b.bill:b.title,intro,[external(billUrl(b),'Congress.gov','btn primary'),shared()])+wordsLink('us-'+b.id.toUpperCase())+comp+
    plainBill(b)+
    fieldList([['Full title',unnamed?'':b.official||b.also],['Also titled',b.official?b.also:''],...(study?.part_title?[['Title of one part',study.part_title]]:[]),['Status',[lawSteps[b.step],b.law,date(b.when)].filter(Boolean).join(' · ')],['Latest action',date(b.last[0])+' · '+b.last[1]],['Policy area',b.area],['Why it is listed',why]])+
    billContext(b)+(study?band('Reports naming this bill')+reportLinks(study)+note(billCaution):'')+
    band('Sponsor and cosponsors',caption(wordCount(b.cosponsors.length,'cosponsor')))+
    (serving.length?(serving.length>8?filterbar([filter('Find a member'),fparty(),fstate()]):'')+
      resultbar(arr.length,'of '+wordCount(serving.length,'member')+' on the November roster',(hasFilters()?resetLink('bill/'+b.id):'')+resultOrder(memberSort)+exportButton('sponsors-'+b.id,arr,m=>({...membersCsv(m),bill:b.bill,role_and_date:index.get(m.id).title})))+
      memberList(arr,{seats:index,path:'bill/'+b.id,per:50}):note('No sponsor of this bill serves on the November 2026 roster.'))+
    pastList+(serving.length?sourceNote():'')+note('Sponsors, dates and status come from the official bill status file, read '+longDate(billFile.fetched)+'. Withdrawn cosponsors are left out.'));
}
const lawLinks=rows=>rows.map(({law:b,role,date:d})=>anchor(href('bill/'+b.id),`<span><strong>${esc(b.bill)} · ${esc(clip(b.title,140))}</strong><small>${esc([titleName(role)+' '+date(d),lawSteps[b.step],b.study?'In lobbying reports':''].filter(Boolean).join(' · '))}</small></span>${icon('next',16)}`));
function memberLaws(m){
  const rows=descending(m.laws,r=>Date.parse(r.law.introduced));
  const own=rows.filter(r=>r.role==='sponsor'), joined=rows.filter(r=>r.role!=='sponsor');
  const heading=band('AI and chip export bills',rows.length?link('bills','Filter these bills','textlink',{member:m.key}):link('bills','All bills','textlink'));
  if(!rows.length)return heading+note('No AI or chip export bill introduced since 2013 lists this member as sponsor or cosponsor.');
  return heading+caption([own.length?'Sponsored '+own.length:'',joined.length?'Cosponsored '+joined.length:''].filter(Boolean).join(' · ')+' · through '+date(billFile.newest))+
    `<div class="line-list">${own.length?showFirst(lawLinks(own),'sponsored bills'):''}</div>`+
    (joined.length?details('Cosponsored · '+wordCount(joined.length,'bill'),`<div class="line-list">${lawLinks(joined).join('')}</div>`,!own.length&&joined.length<7):'');
}

const saidIn={x:'Post on X',hearing:'Hearing',question:'Written question',floor:'Floor speech',letter:'Letter',release:'Press release',statement:'Statement',oped:'Op-ed',interview:'Interview',speech:'Speech',newsletter:'Newsletter',report:'Report'};
for(const s of statements)s.search=norm([members.get(s.b).name,members.get(s.b).state,s.quote,s.about,saidIn[s.kind],s.date].join(' '));
const speakers=unique(statements.map(s=>s.b)).length;
const firstStatement=statements.at(-1).date,lastStatement=statements[0].date;
const statementLimit='These entries come from the study’s searches and the list is not complete. A member without an entry may still have spoken about the company.';
const statementCsv=s=>({statement_id:s.id,date:s.date,...personCsv(members.get(s.b)),where:saidIn[s.kind],quote:s.quote,context:s.about,url:s.url});
const statementList=(rows,named=true)=>`<div class="statements ${named?'':'own'}">${rows.map(s=>`<article>${named?oneName(members.get(s.b)):''}
  <div><p class="caption">${date(s.date)} · ${saidIn[s.kind]}</p><blockquote>${esc(s.quote)}</blockquote>${s.about?caption(esc(s.about)):''}${external(s.url,s.kind==='x'?'Open the post':'Open the source')}</div></article>`).join('')}</div>`;
function statementsPage(){
  setTitle('Statements about Anthropic');
  const kinds=Object.fromEntries(Object.entries(saidIn).filter(([k])=>statements.some(s=>s.kind===k)));
  const rows=statements.filter(s=>memberFilter(members.get(s.b))&&(!query.kind||s.kind===query.kind)&&yearMatches(s)&&matches(s.search,query.q));
  const arr=query.sort==='old'?rows.slice().reverse():rows, pag=pagination(arr.length,15);
  const used=hasFilters(['q','kind','party','house','year']);
  return container(headline('In public  /  '+firstStatement.slice(0,4)+'–'+lastStatement.slice(0,4),'Statements about Anthropic',
    `What ${speakers} members of Congress, or their offices, have said about Anthropic, its Claude models or its chief executive, Dario Amodei. Each entry quotes the original and links to it.`,[shared()])+''+
    filterbar([filter('Find a member or a phrase'),select('kind','Where it was said',{'':'All sources',...kinds}),fyear(statements),fparty(),fchamber()])+
    resultbar(arr.length,'of '+statements.length+' statements',(used?resetLink():'')+resultOrder({recent:'Newest first',old:'Oldest first'},'recent')+exportButton('statements',arr,statementCsv))+
    (arr.length?statementList(pag.take(arr))+pag.html:noResults())+note(statementLimit+' Posts on X carry their date in Coordinated Universal Time.'));
}

const letterFor=r=>r.kind==='statement'?'Joint statement':'To '+r.to;
const letterSigners=r=>[...sorted(r.signers.map(id=>members.get(id)),compareName),...(r.others||[])];
const letterCount=r=>r.signers.length+(r.others||[]).length;
const letterParties=r=>unique(r.signers.map(id=>members.get(id).party)).filter(p=>p!=='I');
const lettersBy=groupBy(letters.flatMap(r=>r.signers.map(b=>({b,r}))),'b');
for(const r of letters)r.search=norm([letterFor(r),r.about,r.date,...letterSigners(r).map(m=>m.name?m.name+' '+m.state:m)].join(' '));
const letterPeople=unique(letters.flatMap(r=>letterSigners(r).map(m=>m.name||m)));
const letterRule='A letter is in when its own text, or the release that quotes it, names Anthropic, a Claude model or Dario Amodei. In some the company is only an example. A signature is not a view of the company.';
const letterCsv=r=>({letter_id:r.id,date:r.date,kind:r.kind,addressed_to:r.to||'',about:r.about,sent_to_anthropic:!!r.direct,signers:letterCount(r),signers_read_from:r.kind==='statement'?'joint statement':r.release?'press release':'signed letter',url:r.url});
const coSignerRows=(rows=letters)=>rows.flatMap(r=>[...r.signers.map(id=>({r,m:members.get(id)})),...(r.others||[]).map(name=>({r,name}))]);
const coSignerCsv=({r,m,name})=>({letter_id:r.id,date:r.date,...(m?personCsv(m):{bioguide:r.outside[name],member_key:'',member:name,state:'',seat:'',chamber:'',party:''}),november_roster:!!m});
const coSignerLink=(r,m)=>m.name?`<li>${link('member/'+m.key,m.name,'table-link')} <small>${esc(partySeat(m))}</small></li>`:`<li>${external('https://clerk.house.gov/members/'+r.outside[m],m,'table-link')} <small>Non-voting</small></li>`;
const letterList=rows=>`<div class="statements letters">${rows.map(r=>{const all=letterSigners(r),names=`<ul class="signers">${all.map(m=>coSignerLink(r,m)).join('')}</ul>`;return `<article><div><strong class="letter-to">${esc(letterFor(r))}</strong>${caption(date(r.date)+' · '+wordCount(all.length,'signer'))}</div>
  <div><p>${esc(r.about)}</p>${all.length<=6?names:`<details class="details"><summary>All ${all.length} signers</summary><div>${names}</div></details>`}${external(r.url,r.release?'Open the release':r.kind==='statement'?'Open the statement':'Open the letter')}</div></article>`;}).join('')}</div>`;
const letterKinds={'':'All letters',direct:'Sent to Anthropic',both:'Signed by both parties',one:'Signed by one party'};
function lettersPage(){
  setTitle('Joint letters that name Anthropic');
  const both=letters.filter(r=>letterParties(r).length===2), rows=letters.filter(r=>(!query.kind||(query.kind==='direct'?r.direct:(letterParties(r).length===2)===(query.kind==='both')))&&yearMatches(r)&&matches(r.search,query.q));
  const signed=unique(letters.flatMap(r=>r.signers)).map(id=>members.get(id)), n=p=>signed.filter(m=>m.party===p).length, used=hasFilters(['q','kind','year']);
  return container(headline('In public  /  '+letters.at(-1).date.slice(0,4)+'–'+letters[0].date.slice(0,4),'Joint letters that name Anthropic',
    `${letters.length} letters and statements with ${letterPeople.length} signers: ${wordCount(n('D'),'Democrat')}, ${wordCount(n('R'),'Republican')}${n('I')?`, ${wordCount(n('I'),'independent')}`:''} and ${numberWord(letterPeople.length-signed.length)} non-voting members. ${capital(numberWord(letters.filter(r=>r.direct).length))} went to the company itself. Members of both parties signed ${numberWord(both.length)}.`,[shared()])+''+
    filterbar([filter('Find a signer, a recipient or a subject'),select('kind','Letters',letterKinds),fyear(letters)])+
    resultbar(rows.length,'of '+letters.length+' letters',(used?resetLink():'')+exportButton('joint-letters',rows,letterCsv))+
    (rows.length?letterList(rows):noResults())+note(letterRule+' The letters come from the study’s searches, and others exist.'));
}

const staffKinds={lobbyist:'Anthropic’s lobbyists',council:'Anthropic’s advisory council',staff:'Americans for Responsible Innovation',fellow:'Horizon fellows'};
const staffTitles={lobbyist:'Lobbyists for Anthropic who worked for a member',council:'Advisory council members who worked for a member',staff:'Staff of Americans for Responsible Innovation who worked for a member',fellow:'Horizon fellows placed with a member'};
const staffNotes={lobbyist:()=>'Lobbyists list earlier government jobs on their federal disclosures. The wording here is theirs. '+storyLink('advisers','See the full lobbying roster')+'.',
  council:()=>'Anthropic announced its national security advisory council on August 27, 2025, with a short biography of each person.',
  staff:()=>'The group lists earlier jobs on its team page, read September 15, 2026.',
  fellow:()=>'The Horizon Institute for Public Service places fellows in government offices. Its page lists the offices and years, read September 23, 2026. Some fellows also served a committee or an agency.'};
for(const r of staff)r.search=norm([r.person,members.get(r.b).name,members.get(r.b).state,orgMap.get(r.org).name,r.firm?orgMap.get(r.firm).name:'',r.words].join(' '));
const staffSource=r=>r.filing?ldaForm(r.filing):r.url;
const staffCsv=r=>({person:r.person,group:staffKinds[r.kind],organization_id:r.org,organization:orgMap.get(r.org).name,firm:r.firm?orgName(orgMap.get(r.firm)):'',...personCsv(members.get(r.b)),as_stated:r.words,source_date:r.date,lobbyist_id:r.lobbyist,source:staffSource(r)});
function staffTable(rows,named=true,onOrg=false){
  return table(th('Person','namecol')+(named?th('Member'):'')+th('As the source words it')+th('Source'),rows.map(r=>{
    const donor=r.lobbyist?donorMap.get('l-'+r.lobbyist):null;
    const sub=r.kind==='lobbyist'?r.firm?orgName(orgMap.get(r.firm)):'In-house at Anthropic':r.kind==='council'?'Anthropic advisory council':orgName(orgMap.get(r.org));
    return `<tr><th scope="row"><span class="table-name">${personLink('staff',r.lobbyist||r.person,r.person)}${onOrg?'':`<small>${esc(sub)}</small>`}</span></th>
      ${named?`<td data-label="Member">${anchor(mlink(members.get(r.b)),esc(members.get(r.b).name),'table-link')}<small>${esc(partySeat(members.get(r.b)))}</small></td>`:''}
      <td data-label="As stated" class="stated">${esc(r.words)}</td><td data-label="Source">${external(staffSource(r),r.filing?'Disclosure':'Page')}</td></tr>`;}).join(''),'directory staff-grid'+(named?'':' single'));
}
function staffPage(){
  setTitle('Staff moves');
  const arr=staff.filter(r=>memberFilter(members.get(r.b))&&(!query.kind||r.kind===query.kind)&&matches(r.search,query.q));
  const used=hasFilters(['q','kind','party','house']);
  return container(headline('In public  /  Staff','Staff moves',
    'People who worked for a serving member and later lobbied for Anthropic, joined its advisory council or joined Americans for Responsible Innovation. The last group runs the other way: fellows a nonprofit placed in members’ offices.',[shared()])+''+
    filterbar([filter('Find a person, member or firm'),select('kind','Group',{'':'All groups',...staffKinds}),fparty(),fchamber()])+
    resultbar(arr.length,'of '+staff.length+' pairs of a person and a member',(used?resetLink():'')+exportButton('staff-moves',arr,staffCsv))+
    (arr.length?Object.keys(staffKinds).map(k=>{const rows=arr.filter(r=>r.kind===k);return rows.length?`<section class="staff-group">${band(staffTitles[k],caption(wordCount(unique(rows.map(r=>r.person)).length,'person','people')))}${note(staffNotes[k]()+({staff:' '+orgLink('ari','See its records')+'.',fellow:' '+orgLink('horizon','See its records')+'.'}[k]||''))}${staffTable(rows)}</section>`:'';}).join(''):noResults())+
    note('One person can appear beside more than one member. An earlier job does not show that anyone lobbied a former employer or speaks for one.'));
}

const tripInfo={
  spain:{title:'An AI conference in Spain',when:'May 2025',
    text:()=>`Nineteen House members attended the Aspen Institute’s conference “AI and America’s Place in the World.” The sponsor’s list had 21 invited members. The grant came from the ${orgLink('ari_cri')}, the charity tied to ${orgLink('ari')}.`,
    limit:'The sponsor’s form says the center “did not play a role in organizing or conducting the conference. The foundation provided grant funding for the program.” Nine members’ own forms name both groups as sponsors. Ten name only the Aspen Institute.'},
  stanford:{title:'A biosecurity workshop at Stanford',when:'August 2023',
    text:()=>`Stanford University invited congressional staff to a three-day workshop with funding from ${orgLink('goodventures')}. House forms also name the ${orgLink('ifp')} as a sponsor. The eight travelers here worked for serving members or for House committees.`,
    limit:'The workshop was about biosecurity, not AI. In the Senate filings, Good Ventures certified that it had no part in organizing the trip or choosing who went.'},
  ifp:{title:'A biosecurity trip to the Bay Area',when:'August 2023',
    text:()=>`The ${orgLink('ifp')} took ten congressional staff members to California for lectures at Stanford and sessions in a community lab. The eight travelers here worked for serving members.`,
    limit:'This trip was about biosecurity, not AI. It ran in the same week as the Stanford workshop, and the two groups shared a dinner. The Institute for Progress paid. House approval letters also name Stanford University as a sponsor.'}};
const tripKinds=Object.keys(tripInfo);
const tripDates=r=>{const a=r.start.split('-'),b=r.end.split('-');return a[1]===b[1]?date(r.start).replace(/, \d{4}$/,'')+'–'+Number(b[2])+', '+b[0]:date(r.start).replace(/, \d{4}$/,'')+' – '+date(r.end);};
const tripCsv=r=>({trip:tripInfo[r.trip].title,traveler:r.who||members.get(r.b).name,traveler_role:r.who?'staff':'member',committee_staff:r.unit||'',...personCsv(members.get(r.b)),start:r.start,end:r.end,form_url:r.url});
const tripRows=kind=>sorted(trips.filter(r=>r.trip===kind),r=>compareName(members.get(r.b)));
function travelPage(){
  setTitle('Funded travel');
  const part=kind=>{
    const rows=tripRows(kind), t=tripInfo[kind];
    const body=rows.map(r=>`<tr><th scope="row">${oneName(members.get(r.b))}</th>${r.who?`<td data-label="Traveler">${esc(r.who)}${r.unit?`<small>${esc(r.unit)} staff</small>`:''}</td>`:''}<td data-label="Dates" class="datecol">${esc(tripDates(r))}</td><td data-label="Filing">${external(r.url,'Travel form')}</td></tr>`).join('');
    return `<section id="trip-${kind}">${box(t.title,`<p class="profile-copy">${t.text()}</p>`+note(t.limit),stamp('Dates')+`<p class="seat-key">${t.when}</p>`+caption(wordCount(rows.length,kind==='spain'?'member':'staff member')))}
      ${resultbar(rows.length,'travel forms',exportButton('travel-'+kind,rows,tripCsv))}
      ${table(th(kind==='spain'?'Member':'Supervising member')+(kind==='spain'?'':th('Traveler'))+th('Dates')+th('Filing'),body,'directory travel-grid '+kind)}</section>`;
  };
  return container(headline('In public  /  Travel','Funded travel',
    'House and Senate rules let private sponsors pay for official travel, and the traveler must file a public form. The sponsors of these three trips include organizations in this site’s funding records.',[shared()])+''+
    tripKinds.map(part).join('')+note('This page covers these three programs. The dates are the whole trip as filed and can include days the traveler paid for. Members and staff took many other privately funded trips. A trip does not show what anyone did or thought afterwards.'));
}

const tripSentence=r=>r.trip==='spain'?'Attended the Aspen Institute conference “AI and America’s Place in the World” in Spain':
  esc(r.who)+(r.unit?', '+esc(r.unit)+' staff, ':' of this office ')+(r.trip==='ifp'?'joined a biosecurity trip to the Bay Area':'attended a biosecurity workshop at Stanford');
function memberPublic(m){
  const signed=(lettersBy.get(m.id)||[]).map(x=>x.r),none=!m.statements.length&&!m.staff.length&&!m.trips.length&&!signed.length;
  if(none)return band('Statements, staff and travel')+empty('No entry in these records',statementLimit,link('statements','See all statements','btn subtle'));
  return (m.statements.length?band('Statements about Anthropic',exportButton('statements-'+m.key,m.statements,statementCsv))+statementList(m.statements,false)+note(statementLimit):'')+
    (signed.length?band('Joint letters signed',link('letters','All joint letters','textlink'))+`<div class="line-list">${signed.map(r=>`<a href="${esc(r.url)}" target="_blank" rel="noopener"><span><strong>${esc(letterFor(r))}</strong><small>${date(r.date)} · ${wordCount(letterCount(r),'signer')} · ${esc(r.about)}</small></span>${icon('external',16)}</a>`).join('')}</div>`+note(letterRule):'')+
    (m.staff.length?band('Staff moves',link('staff','All staff moves','textlink'))+staffTable(m.staff,false):'')+
    (m.trips.length?band('Funded travel',link('travel','About these trips','textlink'))+`<div class="line-list">${m.trips.map(r=>`<a href="${esc(r.url)}" target="_blank" rel="noopener"><span><strong>${tripSentence(r)}</strong><small>${esc(tripDates(r))} · Travel form</small></span>${icon('external',16)}</a>`).join('')}</div>`:'');
}
const statementSpan=rows=>rows.length===1?date(rows[0].date):date(rows.at(-1).date)+' – '+date(rows[0].date);
function publicRoles(m){
  const go=(title,text)=>roleLink('member/'+m.key,title,text,'',{view:'public'});
  const kinds=unique(m.staff.map(r=>r.kind));
  return [m.statements.length?go('On Anthropic',wordCount(m.statements.length,'statement')+' · '+statementSpan(m.statements)):'',
    lettersBy.has(m.id)?go('Joint letters',wordCount(lettersBy.get(m.id).length,'letter')+' that name Anthropic'):'',
    m.staff.length?go('Staff moves',unique(m.staff.map(r=>r.person)).join(', ')+' · '+kinds.map(k=>staffKinds[k]).join(', ')):'',
    m.trips.length?go('Funded travel',unique(m.trips.map(r=>tripInfo[r.trip].title+', '+tripInfo[r.trip].when)).join(' · ')):''].filter(Boolean);
}
function publicOrg(id){
  const rows=k=>staff.filter(r=>r.kind===k);
  const people=k=>wordCount(unique(rows(k).map(r=>r.person)).length,'person','people');
  if(id==='anthropic')return `<div class="related-work">${stamp('In Congress')}${roleLink('statements','What members have said',statements.length+' statements by '+speakers+' members · '+date(firstStatement)+' – '+date(lastStatement))+
    roleLink('staff','Lobbyists who worked for a member',people('lobbyist')+' · Earlier jobs as filed','',{kind:'lobbyist'})+roleLink('bills','Bills named in its lobbying reports',bills.length+' bills','',{topic:'named'})}</div>`;
  if(id==='horizon')return band('Fellows in members’ offices',link('staff','All staff moves','textlink'))+note(staffNotes.fellow())+staffTable(rows('fellow'),true,true);
  if(id==='ari')return band('Staff who worked for a member',link('staff','All staff moves','textlink'))+note(staffNotes.staff())+staffTable(rows('staff'),true,true);
  if(id==='ari_cri')return `<div class="related-work">${stamp('In Congress')}${roleLink('travel','An AI conference in Spain','Its grant helped pay for a trip by 19 House members in May 2025.')}</div>`;
  if(id==='goodventures')return `<div class="related-work">${stamp('In Congress')}${roleLink('travel','A biosecurity workshop at Stanford','Named on the travel forms of eight congressional staff members in August 2023.')}</div>`;
  if(id==='ifp')return `<div class="related-work">${stamp('In Congress')}${roleLink('travel','Two biosecurity trips for congressional staff','Its own trip to the Bay Area, and a Stanford workshop whose House forms name it as a sponsor. August 2023.')}</div>`;
  return '';
}
const publicDocs={anthropic:()=>[external(staff.find(r=>r.kind==='council').url,'Advisory council')],horizon:()=>[external(staff.find(r=>r.kind==='fellow').url,'Fellows page')],ari:()=>[external(staff.find(r=>r.kind==='staff').url,'Team page')]};

const publicSheets=sheet=>band('AI bills, statements and staff')+
  sheet('AI and chip export bills','Bills since 2013 under the title rule, and the bills named in lobbying reports for Anthropic.','ai-bills',laws,lawCsv)+
  sheet('Sponsors of those bills','One row per sponsor or cosponsor, including people outside the November roster.','ai-bill-sponsors',backerRows(),backerCsv)+
  sheet('Statements about Anthropic','Quotations by members with the date, the place and a link.','statements',statements,statementCsv)+
  sheet('Joint letters','Letters and statements by two or more members that name Anthropic.','joint-letters',letters,letterCsv)+
  sheet('Signers of letters and statements','One row per signer for each joint letter or statement.','letter-signers',coSignerRows(),coSignerCsv)+
  sheet('Staff moves','Lobbyists, advisers, staff and fellows beside the member they worked for, in the source’s words.','staff-moves',staff,staffCsv)+
  sheet('Funded travel','Three privately sponsored programs and the travel form for each person.','funded-travel',tripKinds.flatMap(tripRows),tripCsv);
const publicGuide=()=>['AI bills, statements and staff',
  '• Match ai-bill-sponsors to ai-bills on both congress and bill, and to members by bioguide where november_roster is true.',
  '• The bills table holds three groups that overlap. Use ai_words, chip_exports and named_in_anthropic_reports to separate them.',
  '• The statements come from searches and are not a full record. A missing member is not evidence of silence.',
  '• Match letter-signers to joint-letters on letter_id. Each signer has a Bioguide ID. Join to members only where november_roster is true. A joint letter can also appear in statements, once for each signer the study holds.',
  ''];
const publicMethods=()=>[['laws','AI and chip export bills',prose(
    `The list comes from the official status file of every bill and resolution introduced from January 2013 through ${longDate(billFile.newest)}, ${count(billFile.read)} in all. The Government Publishing Office publishes these files. They were read on ${longDate(billFile.fetched)}. ${lawTitleRule}`,
    `The rule finds ${count(aiLaws.length)} measures, none of them from 2013 through 2016. Bills on chip exports need judgment, so each title that names chips or chip-making machines beside an export limit was read and ruled on. ${laws.filter(b=>b.chip).length} are in. The ${bills.length} bills named in lobbying reports for Anthropic are listed whatever their titles say.`,
    `${storyLink('activity','An earlier chart on this site')} shows 288 AI measures for the 119th Congress (2025–26). This list has ${aiLaws.filter(b=>b.congress==='119').length}. The chart reads two titles of each bill, stops on December 4, 2026 and leaves out simple and concurrent resolutions and some close cases.`,
    'The rule looks for these words in a title: artificial intelligence or AI, machine learning, neural networks, superintelligence, large language, foundation, frontier or generative models, deepfakes, synthetic media or content, digital replicas or forgeries, chatbots, automated decisions, and algorithmic decisions, systems, pricing, bias, discrimination, accountability or collusion. A bill that describes the same subject in other words is not found.',
    'A bill’s status is the furthest step its file records. “Approved by committee” means a committee voted to send the bill on and its report was not yet filed. The sponsor’s party is the one printed in that file. A bill that was not enacted ended with its Congress.')+
    links([link('bills','Browse the bills','textlink'),external('https://www.govinfo.gov/bulkdata/BILLSTATUS','Bill status files')])],
  ['statements','Statements, staff and travel',prose(
    `The ${statements.length} statements quote ${speakers} members or their offices. An entry is in when it names Anthropic, Claude or Dario Amodei, or is addressed to the company. Each quotation was compared with a saved copy of the original. Nobody is labelled for or against the company. ${statementLimit}`,
    `The ${letters.length} joint letters and statements carry ${coSignerRows().length} signatures. ${letterRule} The source records each signer’s printed name. The Bioguide IDs for the District of Columbia delegate and Puerto Rico’s resident commissioner also match their House Clerk profiles. They fall outside this site’s November roster. For ${numberWord(letters.filter(r=>r.release).length)} letters no signed copy was found, and the names come from the members’ press release.`,
    `The ${staff.length} staff pairs come from three kinds of source: earlier jobs that lobbyists list on their own disclosures, biographies the organizations publish, and the fellowship’s list of placements. Only jobs with a member on the November roster are shown. Jobs with a committee alone are outside the table.`,
    'The travel forms were filed with the House and the Senate. Each was opened and read. The page shows three programs whose forms name the Center for Responsible Innovation, Good Ventures or the Institute for Progress. The House’s travel index for 2019 through September 2026 lists these groups on no other trip. The Senate’s index does not name sponsors, so every Senate staff form for the week of the 2023 trips was opened.')+
    links([link('statements','Statements','textlink'),link('letters','Joint letters','textlink'),link('staff','Staff moves','textlink'),link('travel','Funded travel','textlink')])]];
