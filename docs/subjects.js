'use strict';
// One menu for the whole site: eight subjects and About. Each subject opens a page made by one pattern (subjectPage): what is here, three findings with their
// number, its findings by shelf, its record lists. The table of record pages (sections, core.js) still draws the tab rows and the footer.
// shelves: the shelves of tools/subjects.json that a subject holds, 'lobbying' for all of one, 'government-states' for one. Each shelf has one home; also: shown a
// second time where a reader would look for it. records: [address, name, what it holds]; name and words left out come from the tables of core.js.
// owns: the pages that mark the entry in the menu ('industry/lobbying' before 'industry').
const menu=[
  {key:'elections',label:'Elections',line:'Who pays for campaigns: gifts by people at AI companies, company PACs, and the super PACs formed around AI.',shelves:['elections'],
    records:[['congress','Gifts to members of Congress','Anthropic’s employees, its PAC and its lobbyists, by state'],['ledger','Every gift on record','Contribution by contribution, with its filing'],['donors','Donors','What each Anthropic employee, lobbyist and the PAC gave'],['recipients','Campaigns that received','Committees, PACs and payees'],['federal','Federal gifts','Gifts by people linked to Anthropic, line by line'],['funds','Outside committees','Super PACs and what Public First Action paid'],['outside','Other money','Super PAC receipts, transfers, lobbying reports'],['industry/committees','AI super PACs'],['industry/giving','Gifts by employees, company by company'],['patterns','Money beside actions']],
    owns:'congress ledger donors donor recipients recipient federal giver receiving gift funds fund outside patterns industry/committees industry/giving'},
  {key:'lobbying',label:'Lobbying',line:'Who lobbies on AI, what it costs, which bills the reports name, and who the lobbyists are.',shelves:['lobbying'],
    records:[['industry/lobbying','Lobbying by quarter'],['government/firms','Firms that lobby for Anthropic'],['bills','Bills named in reports','Bills on AI and chips, and the reports that name them']],owns:'industry/lobbying government/firms'},
  {key:'congress',label:'Congress',line:'Your members of Congress: what they vote on, say, own and receive, and what becomes of AI bills.',shelves:['congress'],member:true,
    records:[['members','All members','Search by name, state or party'],['committees','Committees'],['bills','AI bills in Congress'],['statements','Statements','What members have said about Anthropic'],['letters','Joint letters','Letters that name Anthropic, with their signers'],['industry/hearings','Hearings'],['industry/trades','Stock trades'],['staff','Staff moves','From members’ offices to lobbying and advice'],['travel','Funded travel','Trips paid for by private sponsors'],['compare','Compare members','Side by side'],['kinds','Every record, member by member']],
    owns:'members member compare committees committee bills bill statements letters staff travel kinds industry/hearings industry/trades'},
  {key:'states',label:'States',line:'AI laws and bills in every state, data centers and what they cost, and who lobbies in state capitals.',shelves:['government-states','government-statelife','government-datacenters','chips-power'],also:['lobbying-states'],state:true,
    records:[['state-bills','State bills on AI','Search bills, rules and orders of every state'],['inside','Inside an AI law','Slide from the first draft to the law, version by version'],['bill-text','Where the words came from','Bill text, sentence by sentence'],['analysis/states','Where the state money went','Gifts to governors’ groups, employees’ gifts, a Texas PAC']],owns:'state state-bills state-bill bill-text inside analysis/states'},
  {key:'government',label:'Government',line:'What federal agencies buy and use, who advises them, and the rules they write.',shelves:['government'],
    records:[['industry/contracts','Federal contracts'],['release','Rules on releasing a model','Bills, laws and rules that could stop a first release'],['government','Government and Anthropic','Who left government to work at Anthropic, and the reverse'],['government/people','Former officials'],['government/timeline','Timeline'],['government/biden','Biden officials']],owns:'government release industry/contracts'},
  {key:'chips',label:'Chips',line:'Export rules, licenses, the trade blacklist, and what is known about AI chips sold abroad.',shelves:['chips'],records:[['chips','Chips and Nvidia: dated events','Posts, rules, bills, filings and court cases']],owns:'chips'},
  {key:'companies',label:'Companies',line:'Who owns the AI companies, what they promise, how firms use AI, and the lawsuits.',shelves:['companies','press'],
    records:[['companies','Company by company','Lobbying, contracts and gifts of each'],['industry','AI companies in Washington','Money, lobbying, contracts, trades and hearings'],['anthropic','Anthropic','Every finding about it, its money and its people'],['organizations','Organizations','Who they are and why they are here'],['people','People','One page each, with posts, roles and gifts'],['network','Wider network']],owns:'companies company organizations organization people person industry'},
  {key:'safety',label:'AI safety',line:'Who pays for work on AI safety, who tests AI models, and who moved between these places.',shelves:['safety'],
    records:[['safety/grants','Grants'],['safety/funders','Other funders'],['safety/people','People on both sides'],['safety/metr','METR'],['safety','The largest funder','Coefficient Giving’s awards by year']],owns:'safety'}
];
// Anthropic has its own entry in the bar and its own page (anthropicPage, front.js; Dec. 29, 2026). It is no subject: every finding keeps its one home above, and the page gathers those that
// name the company. Its record pages stand under their subjects too; only the two that are about it alone are marked here.
const anthropicMenu={key:'anthropic',path:'anthropic',label:'Anthropic',line:'Everything here about one company: its gifts, its lobbying, its people, its rules and its owners.',
  records:[['congress','Gifts to members of Congress','From its employees, its PAC and its lobbyists, by state'],['ledger','Every gift on record','Contribution by contribution, with its filing'],['donors','Donors','What each employee, lobbyist and the PAC gave'],['government/firms','Firms that lobby for it'],['government','Who left government for it','And who went the other way'],['statements','What members of Congress said about it'],['letters','Letters that name it','With their signers'],['network','Wider network','People and groups with ties to it']],owns:'anthropic network'};
const aboutMenu={key:'about',label:'About',tabs:[['methodology','How this is made','Sources, counting rules and limits'],['updates','Corrections and additions','What was wrong, and what is new'],['data','Download the data','Every table, for people and programs'],['analysis/cards','Pictures posted on X','And what the record says today']].map(([path,label,line])=>({path,label,line:()=>line})),owns:'methodology updates data'};
// A record page by its address, as the tables of core.js name it
const recordTab=path=>{for(const s of sections){if(s.path===path&&!s.tabs)return {label:s.label,line:()=>''};for(const t of s.tabs||[]){const x=[t,...t.sub||[]].reverse().find(y=>y.path===path);if(x)return {label:x.label,line:x.line||(()=>'')};}}return null;};
const recordOn=path=>!path.startsWith('industry/')||industryOn(path.slice(9));
const menuRecords=m=>m.records.filter(([p])=>recordOn(p)&&(p!=='companies'||industryOn('companies'))).map(([path,label,line])=>{const t=recordTab(path);return {path,label:label||t.label,line:()=>line??t.line()};});
const menuNamed=key=>menu.find(m=>m.key===key);
// The findings of a subject, shelf by shelf: the short analyses and the longer stories
const menuShelves=(m,also=false)=>[...m.shelves,...also?m.also||[]:[]].flatMap(name=>{const [key,shelf]=name.split('-'),s=briefSubjects().find(x=>x.key===key);
  return s?s.shelves.filter(x=>shelf?x.key===shelf:!menu.some(o=>o.shelves.includes(key+'-'+x.key))).map(x=>({...x,subject:key,id:key+'-'+x.key})):[];});
const shelfHome=(subject,shelf)=>menu.find(m=>m.shelves.includes(subject+'-'+shelf))||menu.find(m=>m.shelves.includes(subject));
// The longer stories of the first editions, each on a shelf of the same list
const storyPlace={hearing:'congress-hearings',chairs:'congress-hearings','same-day':'elections-people',parties:'elections-people',concentration:'elections-people',employers:'elections-people',identities:'elections-people',joint:'elections-people',timing:'elections-people',overlap:'elections-people',refunds:'elections-people',
  seats:'elections-beside','public-first':'elections-committees',states:'elections-companies',chips:'chips-bills',frontier:'lobbying-bills',lobbying:'lobbying-bills',advisers:'lobbying-people',letter:'lobbying-sides',commerce:'congress-bills',activity:'congress-bills',pauses:'congress-datacenters',posts:'congress-members',
  advocacy:'safety-policy',evaluators:'safety-testing',metr:'safety-testing',routes:'safety-funders',journalism:'press-money'};
// One shape for both kinds, so that one list can hold them
const storyFinding=s=>({slug:s.id,story:s,update:0,headline:s.title,dek:s.description,kicker:s.topic,question:'',place:storyPlace[s.id]||'companies-business'});
let findingsLast={};
function findings(){
  const list=briefList();
  if(findingsLast.list!==list)findingsLast={list,all:[...list.map(b=>({...b,brief:b,place:b.subject+'-'+b.shelf})),...stories.map(storyFinding)]};
  return findingsLast.all;
}
const aboutAnthropic=f=>/\b(?:Anthropic|AnthroPAC|Claude)\b/.test(f.headline+' '+(f.question||'')+' '+f.dek);
const findingsAnthropic=()=>findings().filter(aboutAnthropic);
const findingHome=f=>shelfHome(...f.place.split('-'));
const findingsOf=(m,also=false)=>{const on=new Set(menuShelves(m,also).map(x=>x.id));return findings().filter(f=>on.has(f.place));};
const findingArt=f=>(f.story?artSvg(f.slug):briefDrawing(f.brief))||icon('file',22);
// The strongest number of a headline, as the headline prints it: a share, then money, a multiple, a count. No number is typed here or worked out.
const NUMBER_WORDS='One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|All six';
const HEAD_NUMBERS=[new RegExp(`(?:\\d[\\d,]*|\\b(?:${NUMBER_WORDS})) of (?:the |its |their )?\\d[\\d,]*(?![\\d.]*(?:%| percent))`,'i'),/\d[\d.,]*(?:%| percent\b)/,/\$\d[\d,]*(?:\.\d+)?(?: (?:thousand|million|billion|trillion))?/,/\d[\d.,]* times/,/\b(?!(?:19|20)\d\d\b)(?:\d{1,3}(?:,\d{3})+|\d{2,4})\b(?!, \d{4}|[-–])/];
function headNumber(text){
  const t=text.replace(/\b(?:Jan|Feb|March|April|May|June|July|Aug|Sept|Oct|Nov|Dec)[a-z]*\.? \d{1,2}(?:, \d{4})?/g,m=>'x'.repeat(m.length));
  for(const re of HEAD_NUMBERS){const m=re.exec(t);if(!m)continue;const before=/(at least|more than|nearly|about|an estimated|up to|over) $/i.exec(t.slice(0,m.index));return {n:m[0].replace(/ (the|its|their) (?=\d)/,' '),before:before?before[1].toLowerCase():''};}
  return null;
}
const bigNumber=text=>{const x=headNumber(text);if(!x)return '';const [,n,unit]=/^(\S+)(?: (.+))?$/.exec(x.n);return `<strong class="find-number">${x.before?`<small>${esc(x.before)}</small> `:''}${esc(n)}${unit?`<span> ${esc(unit)}</span>`:''}</strong>`;};
const picked=(list,n)=>list.map(briefOf).filter(Boolean).slice(0,n);
// A finding as a card with its picture, and as a line of a list
const findingCard=(f,top,tag='h3')=>anchor(href('analysis/'+f.slug),`<span class="find-art">${findingArt(f)}</span><span class="find-words">${top?stamp(top):''}<${tag}>${esc(f.headline)}</${tag}></span>`,'find-card');
const findingLine=(f,why='',tag='h4')=>anchor(href('analysis/'+f.slug),`<span class="find-art">${findingArt(f)}</span><span class="find-words"><small>${esc(f.question||f.kicker)}</small><${tag}>${esc(f.headline)}</${tag}>${why?`<small class="find-why">In its text or table: ${esc(why)}</small>`:''}</span>`,'find-line');
// The findings of a shelf: the first ones, the rest in the page behind one button (openMore, briefs.js), kept in the address for Back
function shelfLines(list,key,first,of,tag='h4'){
  const lines=l=>`<div class="find-lines">${l.map(f=>findingLine(f,'',tag)).join('')}</div>`;
  if(list.length<=first+1||(query.open||'').split('.').includes(key))return lines(list);
  return lines(list.slice(0,first))+`<div id="more-${key}" hidden>${lines(list.slice(first))}</div><button class="textlink briefs-more" data-action="more" data-key="${key}">Show ${count(list.length-first)} more<span class="sr-only"> in ${esc(of)}</span></button>`;
}
// The picks of a subject (frontpicks.js) lead their shelf; the others keep the order of the list, the longer stories last
const shelfOrder=(m,list)=>{const lead=[...frontPicks.top[m.key]||[],...frontPicks.front[m.key]||[],...frontPicks.ask];return sorted(list,f=>lead.includes(f.slug)?0:1);};
function shelfBlocks(m,first,also=false,all=findings()){
  return menuShelves(m,also).map(x=>({...x,list:shelfOrder(m,all.filter(f=>f.place===x.id))})).filter(x=>x.list.length).map(x=>
    `<section class="find-shelf" id="read-${x.id}" aria-labelledby="shelf-${x.id}"><h3 id="shelf-${x.id}">${esc(x.label)}</h3>${shelfLines(x.list,x.id,first,x.label)}</section>`).join('');
}
// Choices that open a page at once: a state, a member (app.js listens to select[data-go])
const goSelect=(label,first,options,id='')=>`<label class="select go-select"><span>${esc(label)}</span><select data-go aria-label="${esc(label)}"${id?` id="${id}"`:''}><option value="">${esc(first)}</option>${options}</select>${icon('down',15)}</label>`;
const stateChoices=()=>sorted(Object.entries(stateNames),x=>x[1]);
const stateSelect=(label='My state')=>goSelect(label,'Choose a state',stateChoices().map(([k,v])=>`<option value="state/${k.toLowerCase()}">${esc(v)}</option>`).join(''));
const memberSelect=()=>goSelect('My member of Congress','Choose a member',stateChoices().filter(([k])=>people.some(m=>m.state===k)).map(([k,v])=>`<optgroup label="${esc(v)}">${sorted(people.filter(m=>m.state===k),m=>(m.chamber==='Senate'?'0':'1')+m.name).map(m=>`<option value="member/${esc(m.key)}">${esc(m.name)}, ${esc(shortSeat(m))}</option>`).join('')}</optgroup>`).join(''));
// Findings that go with a page of records: the first above the records, the others under them (frontpicks.js, pages). Only the page itself, not a filtered or a single record.
const pageFindings=()=>picked(frontPicks.pages[param?page+'/'+param:page]||[],6);
const findingTop=()=>{const f=pageFindings()[0];return f?`<p class="page-finding"><span class="eyebrow">Start with this finding</span><a href="${esc(href('analysis/'+f.slug))}">${esc(f.headline)}</a></p>`:'';};
function findingFoot(){
  const list=pageFindings().slice(1).map(b=>({...b,brief:b,place:b.subject+'-'+b.shelf}));if(!list.length)return '';
  const m=menuOf(),all=m&&menuNamed(m.key);
  return `<section class="page-findings" aria-label="More findings on this">${band('More findings on this',all?link('subject/'+m.key,'All '+count(findingsOf(m).length)+' findings on '+m.label,'textlink'):'')}<div class="find-lines">${list.map(f=>findingLine(f,'','h3')).join('')}</div></section>`;
}
const recordGrid=m=>`<nav class="find-records" aria-label="Records on this subject">${menuRecords(m).map(t=>anchor(href(t.path),`<strong>${esc(t.label)}</strong><small>${esc(t.line())}</small>`)).join('')}</nav>`;
function subjectPage(key){
  const m=menuNamed(key);if(!m)return missing('subject');
  setTitle(m.label);
  if(query.section)briefsJump();
  const all=findingsOf(m,true),top=picked(frontPicks.top[m.key]||[],3);
  return container(headline('Subject',m.label,esc(m.line))+
    (m.member?`<div class="find-choose">${memberSelect()}</div>`:m.state?`<div class="find-choose">${stateSelect()}</div>`:'')+
    `<div class="find-top">${top.map(b=>anchor(href('analysis/'+b.slug),`<span class="find-art">${briefDrawing(b)}</span>${bigNumber(b.headline)}<p>${esc(b.headline)}</p>`,'find-lead')).join('')}</div>`+
    band('All findings',`<span class="briefs-count">${wordCount(all.length,'finding')}</span>`)+`<div class="find-shelves">${shelfBlocks(m,3,true)}</div>`+
    band('Look up the records')+recordGrid(m),'subject-page');
}
// The eight subjects with their number of findings
const subjectTiles=()=>`<nav class="find-subjects" aria-label="Subjects">${menu.map(m=>anchor(href('subject/'+m.key),`<strong>${esc(m.label)}</strong><small>${esc(m.line)}</small><b>${wordCount(findingsOf(m).length,'finding')}</b>`)).join('')}</nav>`;

// ---------- one state: its members, then the page of the state without scripts (tools/state_pages.py), read when it is asked for ----------
const statePlace=code=>stateNames[code]||({DC:'District of Columbia',PR:'Puerto Rico'})[code];
// A finding that names the state in its headline, line or question. Two states' names stand inside other names, two mean something else beside them.
const NOT_THE_STATE={VA:/West Virginia/g,NY:/New York (?:Times|City)/g,WA:/Washington(?! [Ss]tate)/g};
function findingsNaming(code){
  const name=statePlace(code),re=new RegExp('\\b'+name+'\\b');
  return findings().filter(f=>re.test([f.headline,f.dek,f.question].join(' · ').replace(NOT_THE_STATE[code]||/(?!)/,' ')));
}
// The senators and the first seven of a long delegation, the others behind a button
function stateMembers(own,name){
  const row=m=>anchor(mlink(m),byline(m,44,`<small>${esc([m.chamber,partySeat(m)].join(' · '))}</small>`)+`<b>${cash(m.totals.employee)}</b>`),box=l=>`<div class="state-members">${l.map(row).join('')}</div>`;
  if(own.length<13)return box(own);
  return box(own.slice(0,9))+`<div id="more-members" hidden>${box(own.slice(9))}</div><button class="textlink briefs-more" data-action="more" data-key="members">Show ${count(own.length-9)} more<span class="sr-only"> members of Congress from ${esc(name)}</span></button>`;
}
const stateParts=new Map();
function statePage(raw){
  const code=(raw||'').toUpperCase(),name=statePlace(code);
  if(!name)return missing('state','subject/states');
  setTitle(name);
  const own=sorted(people.filter(m=>m.state===code),m=>(m.chamber==='Senate'?'0':'1')+shortSeat(m)),naming=findingsNaming(code);
  return container(bread([[null,name]])+headline('State',name,'',[stateSelect('Another state')])+
    `<div id="state-lead" class="state-lead"></div>`+
    band('Who represents it in Congress',link('members','All members','textlink',{state:code}))+
    (own.length?note('The amount is what people who work at Anthropic gave to committees linked to the member, after refunds. It is their own money.')+
      stateMembers(own,name):note(name+' has no voting member in Congress.'))+
    (naming.length?band('Findings that name '+name,`<span class="briefs-count">${wordCount(naming.length,'finding')}</span>`)+shelfLines(sorted(naming,f=>new RegExp('\\b'+name+'\\b').test(f.headline+' '+f.question)?0:1),'naming',4,'findings that name '+name,'h3'):'')+
    // the one-file edition carries no other files: it names the page of the public site
    (window.ledgerDirectory?note(external('https://kevinnbass.github.io/frontier-ledger/#/state/'+code.toLowerCase(),'Its laws, governor, attorney general and data centers','textlink')+' stand on the public site.'):
    `<div id="state-more" data-code="${code.toLowerCase()}" class="state-more" role="status"><p class="note">Opening its laws, governor, attorney general and data centers… ${anchor('./states/'+code.toLowerCase()+'.html','The same page without scripts','textlink')}</p></div>`)+
    band('Look further')+`<nav class="find-records" aria-label="More on ${esc(name)}">${[...stateBills.codeOf(name)?[['state-bills/'+code,'Every AI bill of '+name,'Search by subject, year and status']]:[],['subject/states','All states','Laws, data centers and lobbying in the states'],['analysis/states','Where the state money went','Anthropic’s gifts and its employees’ gifts']].map(([p,t,s])=>anchor(href(p),`<strong>${esc(t)}</strong><small>${esc(s)}</small>`)).join('')}</nav>`,'state-page');
}
// The plain page names its neighbours by files; here each opens as a page of the site where there is one
const statePartLink=h=>/^\.\.\/index\.html#/.test(h)?h.slice(h.indexOf('#')):/^\.\.\/members\/([\w-]+)\.html$/.test(h)&&byKey.has(RegExp.$1)?href('member/'+RegExp.$1):/^\.\.\/analysis\/([\w-]+)\.html$/.test(h)?href('analysis/'+RegExp.$1):h.startsWith('../')?'.'+h.slice(2):/^([a-z]{2})\.html$/.test(h)?href('state/'+RegExp.$1):h;
function stateFill(code){
  const box=document.getElementById('state-more'),x=stateParts.get(code);
  if(!box||box.dataset.code!==code||!x)return;
  const lead=document.getElementById('state-lead');
  lead.innerHTML=`<p class="lead">${esc(x.lead)}</p><nav class="briefs-subjects" aria-label="On this page">${x.parts.map(([id,title])=>`<button type="button" data-action="jump" data-key="state-${esc(id)}">${esc(title)}</button>`).join('')}</nav>`;
  box.removeAttribute('role');box.innerHTML=x.parts.map(([id,title,html])=>`<section id="state-${esc(id)}" tabindex="-1">${band(title)}${html}</section>`).join('');
  foldLists(box);
}
// A long list of a state shows its first five lines, the others behind a button (openMore, briefs.js), kept in the address for Back
function foldLists(box){
  const open=(query.open||'').split('.');
  [...box.querySelectorAll('section>ul')].forEach((ul,i)=>{
    const key='list'+i,rest=[...ul.children].slice(5);if(rest.length<2||open.includes(key))return;
    const more=document.createElement('ul'),btn=document.createElement('button'),part=ul.closest('section').querySelector('h2').textContent;
    more.id='more-'+key;more.hidden=true;more.append(...rest);
    btn.className='textlink briefs-more';btn.dataset.action='more';btn.dataset.key=key;btn.innerHTML=`Show ${count(rest.length)} more<span class="sr-only"> in ${esc(part)}</span>`;
    ul.after(more,btn);
  });
}
async function stateMore(){
  if(window.ledgerDirectory)return;
  const code=param;
  try{
    if(!stateParts.has(code)){
      const answer=await fetch('./states/'+code+'.html');if(!answer.ok)throw new Error('states/'+code+'.html '+answer.status);
      const doc=new DOMParser().parseFromString(await answer.text(),'text/html');
      for(const a of doc.querySelectorAll('main a[href]')){a.setAttribute('href',statePartLink(a.getAttribute('href')));a.className='textlink';if(/^https?:/.test(a.getAttribute('href'))){a.target='_blank';a.rel='noopener';}}
      for(const t of doc.querySelectorAll('main table'))t.tabIndex=0;  // a wide table scrolls by the keyboard too
      const parts=[...doc.querySelectorAll('main>section')].filter(s=>s.id!=='congress').map(s=>{const h=s.querySelector('h2'),title=h.textContent;h.remove();return [s.id,title,s.innerHTML];});
      if(!parts.length)throw new Error('states/'+code+'.html has another form');
      stateParts.set(code,{lead:doc.querySelector('main .lead').textContent,parts});
    }
    stateFill(code);
  }catch(e){
    const box=document.getElementById('state-more');
    if(box?.dataset.code===code)box.innerHTML=`<p class="note">The rest of this page could not be loaded. ${anchor('./states/'+code+'.html','Open it without scripts','textlink')}, or <button class="textlink" data-action="retry">try again</button>.</p>`;
  }
}

// ---------- words typed as an address ----------
const otherWords={lobbying:'subject/lobbying',elections:'subject/elections',election:'subject/elections',money:'subject/elections',donations:'subject/elections',states:'subject/states',state:'subject/states',safety:'subject/safety',search:'analysis',findings:'analysis',analyses:'analysis',all:'analysis',about:'methodology',methods:'methodology',corrections:'updates',news:'updates',download:'data',csv:'data',
  laws:['state-bills',{status:'Became law'}],hearings:'industry/hearings',contracts:'industry/contracts',trades:'industry/trades',stocks:'industry/trades',pacs:'industry/committees',senate:['members',{house:'Senate'}],house:['members',{house:'House'}],votes:'subject/congress',nvidia:'company/nvidia',openai:'company/openai',network:null};
// [address, query] or null. An address that the site draws is never read as a word.
function guessed(word){
  let w;try{w=norm(decodeURIComponent(word).replace(/[-_+]+/g,' '));}catch(e){return null;}
  if(!w||Object.hasOwn(routes,word)&&!(word==='state'||word==='subject'))return null;
  if(Object.hasOwn(otherWords,w)&&otherWords[w])return [otherWords[w]].flat();
  const place=[...stateChoices(),['DC','District of Columbia'],['PR','Puerto Rico']].find(([,v])=>norm(v)===w);if(place)return ['state/'+place[0].toLowerCase()];
  if(byKey.has(w))return ['member/'+w];
  const firm=indCompanyNames.find(c=>norm(c.name)===w||norm(c.key)===w);
  return firm?['company/'+firm.key]:null;
}

// ---------- all findings in one list: by subject and shelf, newest first, as questions, or the answers to a search ----------
// q: every page that holds the words, the best answer first; names=false reads only what the lists hold (no text or tables)
function findingsFound(q,names=true){
  const by=new Map(findings().map(f=>[f.slug,f])),held=b=>{const text=briefSearch(b);return searchWords(askedWords(q)).every(w=>hasWord(text,w));};
  const short=(names?briefsFound(q):briefsRanked(q,held).map(x=>x.b)).map(b=>by.get(b.slug)),long=descending(stories.filter(s=>finds(s.search,q)),s=>norm(s.title).includes(norm(q))?1:0).map(s=>by.get(s.id));
  const named=f=>norm(f.headline).includes(norm(q));
  return [...long.filter(named),...short,...long.filter(f=>!named(f))];
}
const findingOrders={subject:'By subject',newest:'Newest first',questions:'As questions'};
// Old addresses named a shelf or a subject of tools/subjects.json; two of these are now part of another subject
const sectionNow=s=>s==='press'?'press-claim':s;
function questionList(m,all){
  const ask=l=>`<ul class="briefs-asked">${l.map(f=>`<li>${link('analysis/'+f.slug,f.question||f.headline)}<p>${esc(f.brief?briefAnswer(f.brief):firstSentence(f.dek))}</p></li>`).join('')}</ul>`;
  return menuShelves(m).map(x=>({...x,list:all.filter(f=>f.place===x.id)})).filter(x=>x.list.length).map(x=>`<section class="find-shelf" id="read-${x.id}" aria-labelledby="shelf-${x.id}"><h3 id="shelf-${x.id}">${esc(x.label)}</h3>${ask(x.list)}</section>`).join('');
}
function findingsPage(){
  setTitle('All findings');
  const chosen=menuNamed(query.subject),order=pick(findingOrders,query.order,'subject'),q=tidy(query.q||''),every=findings(),on=f=>!chosen||findingHome(f)===chosen;
  const list=(q?findingsFound(q):every).filter(on),groups=menu.filter(m=>!chosen||m===chosen);
  if(query.section&&!q)briefsJump();
  const names=Object.fromEntries([['','All subjects'],...menu.map(m=>[m.key,m.label])]);
  const head=headline('Every page, one list','All findings','Each makes one point from the records, with its table, its sources and what it does not show.')+
    filterbar([filter('Search the findings'),select('subject','Subject',names,chosen?chosen.key:'')],'find-filter')+
    resultbar(list.length,q?(list.length===1?'finding':'findings')+' on “'+q+'”':list.length<every.length?'of '+count(every.length)+' findings':'findings',q||chosen?resetLink():'');
  let body;
  if(q)body=list.length?`<div class="find-lines find-found">${list.map(f=>findingLine(f,f.brief&&briefWhy(f.brief,q)||'','h2')).join('')}</div>`:
    empty('No finding holds these words','Try one word, or search the whole site: people, bills, companies and committees.',searchButton(q)+' '+link('analysis','Show all findings','btn subtle'));
  else{
    body=tabs(findingOrders,'order',order,'find-order');
    if(order==='newest')body+='<div id="read-newest">'+[...groupBy(list.slice().sort((a,b)=>b.update-a.update),'update')].map(([k,l])=>`<section class="find-group"><h2 id="update-${k}">${k?briefDay(l[0].brief):'Before the first list of updates'}</h2>${shelfLines(l,'u'+k,12,'this update','h3')}</section>`).join('')+'</div>';
    else body+=(chosen?'':`<nav class="briefs-subjects" aria-label="Subjects">${groups.map(m=>anchor(update({section:m.key,order:order==='subject'?null:order}),`${esc(m.label)} <span>${count(findingsOf(m).length)}</span>`)).join('')}</nav>`)+
      groups.map(m=>`<section class="find-group" id="read-${m.key}" aria-labelledby="subject-${m.key}"><div class="band"><h2 id="subject-${m.key}">${esc(m.label)}</h2>${link('subject/'+m.key,'Its records, too','textlink')}</div><div class="find-shelves">${order==='questions'?questionList(m,list):shelfBlocks(m,chosen?4:2,false,list)}</div></section>`).join('');
  }
  return container(head+body+(q||chosen?'':band('Also here')+releaseLine()+chipsAnalysisLine()+postedGroup()),'findings-page');
}

// ---------- the site's own pages in the search ----------
// A state named in the words typed: its page. "Washington" alone also means the capital, so it stands only for the state when nothing else is said.
// The two letters of a state, alone, mean the state (OR is Oregon)
const stateCode=q=>/^[a-z]{2}$/i.test(q.trim())&&stateNames[q.trim().toUpperCase()]||'';
function placesFound(q){
  const words=' '+norm(stateCode(q)||q)+' ',mine=/ my (senators?|representatives?|member|congress(man|woman)?|house|state)\b/.exec(words);
  const place=[...stateChoices(),['DC','District of Columbia'],['PR','Puerto Rico']].filter(([,v])=>words.includes(' '+norm(v)+' ')).sort((a,b)=>b[1].length-a[1].length)[0];
  if(mine)return searchSection('Your own',mine[1]==='state'?[['subject/states','Choose your state','Laws, members, data centers']]:[['members','Find your member of Congress','By name, state or party, with the gifts on record'],['subject/states','Choose your state','Its members, laws and data centers']],([p,t,s])=>found(href(p),t,s,'users'),'',q,2);
  return place?searchSection('State',[place],([k,v])=>found(href('state/'+k.toLowerCase()),v,'Its members of Congress, AI laws, governor, attorney general, data centers','building'),'',q,1):'';
}
// The subjects and the record pages by their names. exact: only a page whose name begins with the words typed
const pagesListed=()=>[...menu.map(m=>({path:'subject/'+m.key,label:m.label,sub:m.line})),...menu.flatMap(m=>menuRecords(m).map(t=>({path:t.path,label:t.label,sub:t.line()||'Records under '+m.label}))),...aboutMenu.tabs.map(t=>({path:t.path,label:t.label,sub:t.line()}))];
function pagesFound(q,exact=false){
  if(norm(q).length<3)return '';  // OR is a state, not a word
  const asked=askedWords(q),holds=p=>finds(norm(p.label+' '+p.sub),asked),begins=p=>norm(p.label).startsWith(norm(q))||asked.split(' ').length>2&&holds(p);
  const list=pagesListed().filter(p=>exact?begins(p):!begins(p)&&holds(p));
  return searchSection('Pages of records',list,p=>found(href(p.path),p.label,p.sub,'grid'),'',q,3);
}
