'use strict';
// An index.html that the browser kept from before the subjects names other scripts than this edition: it is asked for anew. Reloading asks the server for
// the page itself, which names its files with their marks; if the old page comes back once more, an address of its own gets past every kept copy; then no further.
function askAnew(){
  try{const n=+(sessionStorage.getItem('asked-anew')||0);if(n>1)return;sessionStorage.setItem('asked-anew',String(n+1));n?location.replace('./?new='+Date.now().toString(36)+location.hash):location.reload();}catch{}
}
{
  const script=k=>document.querySelector?.(`script[src^="./${k}"]`);
  if(script('core.js')&&!script('subjects.js'))askAnew();
  else try{sessionStorage.removeItem('asked-anew');if(/^\?new=/.test(location.search))history.replaceState(history.state,'','./'+location.hash);}catch{}
}
// All amounts are integer cents. Each funding channel has a separate balance.
const $ = (sel,root=document) => root.querySelector(sel);
const $$ = (sel,root=document) => Array.from(root.querySelectorAll(sel));
const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const unique = a => Array.from(new Set(a));
const indexBy = (arr,f='id') => new Map(arr.map(x=>[x[f],x]));
const groupBy = (arr,fn) => {
  const groups = new Map();
  for(const r of arr){
    const k=typeof fn==='function'?fn(r):r[fn];
    if (!groups.has(k)) groups.set(k,[]);
    groups.get(k).push(r);
  }
  return groups;
};
const sum = (arr,fn=x=>x.amount) => arr.reduce((n,r)=>n+fn(r),0);
const descending = (arr,fn) => arr.slice().sort((a,b)=>fn(b)-fn(a));
const nameCollator=new Intl.Collator('en',{sensitivity:'base',numeric:true});
const sortText = (a,b) => nameCollator.compare(a??'',b??'');
const sorted = (arr,fn=x=>x) => arr.slice().sort((a,b)=>sortText(fn(a),fn(b)));
const nfmt=new Intl.NumberFormat('en-US');
const dollars = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const decimalCash = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
function count(n){return nfmt.format(n);}
function cash(n){return n==null?'—':(n%100?decimalCash:dollars).format(n/100);}
function compact(n){
  if(n==null) return '—';
  const a=Math.abs(n)/100;
  const fixed=(v,p)=>Number(v.toFixed(p));
  return (n<0?'−':'')+'$'+(a>=1e6?fixed(a/1e6,2)+'M':a>=1e3?fixed(a/1e3,a>=100000?0:1)+'K':count(a));
}
const pct=(n,d,digits=0)=>d?(100*n/d).toFixed(digits)+'%':'—';
const width=(n,max)=>Math.min(Math.max(0,n/(max||1)),1)*100+'%';
const months='January February March April May June July August September October November December'.split(' ');
function date(s,style='short'){
  if(!s)return 'Date unavailable';
  const [y,m,d]=s.split('-');
  if(!m)return s;
  const month=months[+m-1];
  return (style==='full'?month:month.substring(0,3))+(d?' '+Number(d)+',':'')+' '+y;
}
const longDate=s=>date(s,'full');
const stateNames=Object.fromEntries(('AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming|DC District of Columbia').split('|').map(s=>[s.slice(0,2),s.slice(3)]));
const parties={D:'Democrat',R:'Republican',I:'Independent'};
const oldest='2022-10-30', studyDate='2026-11-26', committeeDate='2026-12-07', secondaryDate='2026-04-16';
const chan={employee:'Employees',pac:'AnthroPAC',lobbyist:'Lobbyists'};
const fullChan={employee:'Employee contributions',pac:'AnthroPAC contributions',lobbyist:'Lobbyist contributions'};
const channelNotes={
  employee:'Personal gifts the study links to Anthropic through donors’ reported work, including gifts from founders and executives.',
  pac:'The political action committee’s own disbursements, including voids. Reports through Nov 23, 2026.',
  lobbyist:'Personal giving by lobbyists named in filings for Anthropic in the relevant quarter, from lobbyist disclosures and additional committee records.'
};
const channelOrder=Object.keys(chan);
const networkTypes={t1:'Individuals',t2:'PACs',t4b:'Lobbyists',t3b:'Outside spending'};
const otherTypes={super:'Super PAC receipts',pledge:'Company announcements',nonprofit:'Receipts from Public First Action',expense:'Lobbying expenses',inaugural:'Gift to the inaugural committee'};
const purposeNames={
  'campaign committee':'Campaign', 'joint fundraising committee':'Joint fundraising', 'leadership PAC':'Leadership PAC'
};
const data=window.LEDGER;
const localAsset=path=>window.ledgerFiles?.[path]||'./assets/'+path;
const directoryURL=()=>window.ledgerDirectory?.()||'./directory.html';
const {people,gifts,sources,other}=data.main;
const {panels}=data;
const {bills,reports}=data.policy;
const {statements,staff,trips,letters,laws:billFile}=data.ties;
const members=indexBy(people), committees=indexBy(panels), legislation=indexBy(bills);
const recordIndex=indexBy([...gifts,...other]);
const groups=groupBy(gifts,'channel'), byPerson=groupBy(gifts,'b');
const channelRows=(rows,c)=>!Object.hasOwn(chan,c)?rows:rows.filter(r=>r.channel===c);
const totals=rows=>Object.fromEntries(channelOrder.map(c=>[c,sum(channelRows(rows,c))]));
const totalsAll=totals(gifts);
const makeSummary=(items)=>({items,totals:totals(items),n:items.length});
const active=(o,c)=>o.totals[c]>0;
const hasAny=o=>channelOrder.some(c=>active(o,c));
const nActive=(arr,c)=>arr.filter(p=>c?active(p,c):hasAny(p)).length;
const rankValue=(m,c='employee')=>m.totals[c];
const ranking=(arr,c='employee')=>descending(arr,m=>rankValue(m,c));
const standing=(p,arr,c)=>active(p,c)?1+arr.filter(d=>d.totals[c]>p.totals[c]).length:null;
const wordCount=(num,noun,plural=noun+'s')=>count(num)+' '+(num===1?noun:plural);
const tidy = text => text.trim().replace(/\s+/g,' ');
const norm = s => tidy(String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’"“”]/g,'').replace(/[^a-z0-9]+/g,' '));
const matches=(target,query)=>!query||norm(query).split(' ').every(t=>target.includes(t));
// Search: a word counts where a word of the text begins with it; its singular and plural as whole words. [ending, instead, shortest word]
const wordEnds=[['lyses','lysis',8],['ies','y',6],['sses','ss',6],['shes','sh',6],['ches','ch',6],['xes','x',5],['s','',4]];
const wholeWords=/^(news|times|texas|series|does|goods|always)$|[sui]s$/;
function singular(w){
  if(w==='ads')return 'ad';
  const e=!wholeWords.test(w)&&wordEnds.find(([end,,least])=>w.length>=least&&w.endsWith(end));
  return e?w.slice(0,w.length-e[0].length)+e[1]:w;
}
const pluralOf=w=>/lysis$/.test(w)?w.slice(0,-2)+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+(/(s|x|z|ch|sh)$/.test(w)?'es':'s');
// the word as typed, the beginnings that count for it
// everyday words beside the words of the records: who types donations finds gifts
const alike=[[/^licen[cs]/,['licenc','licens']],[/^(donat|donor)/,['donat','donor','gift']],[/^contribut/,['contribut','gift']],[/^electric/,['electric','power']],[/^(sue|sues|sued|suing|lawsuits?)$/,['sue ','sued','suing','suit','lawsuit']],
  [/^congress(man|men|woman|women)$/,['member','representative']],[/^(layoffs?|fired)$/,['layoff','laid off','job']],[/^funds$/,['fund','grant','award','money']],[/^stock/,['stock','trade']],[/^datacent/,['data cent']],[/^lobb(y|ies|ied|ying)$/,['lobb']]];
const searchWords=query=>norm(query).replace(/\brevolving door\b/,'government posts').split(' ').map(t=>{
  const a=alike.find(([w])=>w.test(t)),s=singular(t);
  return a?a[1].map(x=>' '+x):[' '+t,' '+s+' ',' '+pluralOf(s)+' '];
});
const hasWord=(target,forms)=>{const t=' '+target+' ';return forms.some(f=>t.includes(f));};
const finds=(target,query)=>!query||searchWords(query).every(f=>hasWord(target,f));
function firstSentence(s){
  for(const m of s.matchAll(/[.!?](?= [A-Z“])/g))if(!/(^|[^A-Za-z])([A-Z]|Jan|Feb|Aug|Sept|Oct|Nov|Dec|Reps?|Sens?|No|St|Dr|Inc|Corp)$/.test(s.slice(0,m.index)))return s.slice(0,m.index+1);
  return s;
}
const searchButton=q=>`<button class="btn primary" data-action="search" data-q="${esc(q||'')}">Search the site</button>`;
const titleName=str=>str.toLowerCase().replace(/(^|[\s\-'])\p{L}/gu,x=>x.toUpperCase()).replace(/\b(Ii|Iii|Iv|Pac|Llc|Afl|Cio|Ai|Dc|Usa|Us|Gop|Ny|Ma|Ca|Tx|Va|Nj|Dnc|Rnc)\b/g,w=>w.toUpperCase()).replace(/ (For|And|Of|The)(?= )/g,w=>w.toLowerCase()).replace(/\bMc[a-z]/g,w=>'Mc'+w[2].toUpperCase());
const shortSeat=m=>m.chamber==='Senate'?m.state:m.seat.replace('-00','-AL');
const district=m=>m.chamber==='Senate'?'Senate':m.seat.endsWith('-00')?'House at large':'House District '+Number(m.seat.split('-')[1]);
const partySeat=m=>m.party+' · '+shortSeat(m);
const chamberNames={House:'House of Representatives',Senate:'Senate',Joint:'Joint'};
const memberTitle=m=>m.chamber==='House'?'Rep.':'Sen.';
function searchPerson(m){
  const nick={ocasiocortez:'AOC Alexandria',sanders:'Bernie',schumer:'Chuck',masto:'Cortez',johnsonla:'Mike',scott:'Tim',smithmn:'Tina',scottfl:'Rick'};
  const s=m.seat.split('-')[1], place=stateNames[m.state];
  return norm([m.id,m.key,m.name,nick[m.key.replace(/-/g,'')],m.state,place,m.seat,m.chamber,
    district(m),memberTitle(m),parties[m.party],m.party,m.candidate,m.principal,
    m.chamber==='House'?m.state+(+s)+' '+m.state+' '+(+s)+' '+place+' '+(+s)+' '+m.state+s+' representative':'senator'].join(' '));
}
for(const m of people){
  Object.assign(m,makeSummary(byPerson.get(m.id)||[]),{panels:[],bills:[],laws:[],search:searchPerson(m)});
}
for(const [key,rows] of Object.entries({statements,staff,trips})){
  const found=groupBy(rows,'b');
  for(const m of people)m[key]=found.get(m.id)||[];
}
const decPeople=people.filter(p=>!['resigned','offRoster'].includes(p.dec));
const decByChamber=groupBy(decPeople,p=>p.dec||p.chamber);
// 'bills' are the 41 numbered bills in lobbying reports. 'laws' is the wider list that contains them.
// Sponsors come from the official status files in both, so every page counts the same people.
const billTypes={hr:['H.R.','house-bill'],s:['S.','senate-bill'],hres:['H.Res.','house-resolution'],sres:['S.Res.','senate-resolution'],
  hjres:['H.J.Res.','house-joint-resolution'],sjres:['S.J.Res.','senate-joint-resolution'],
  hconres:['H.Con.Res.','house-concurrent-resolution'],sconres:['S.Con.Res.','senate-concurrent-resolution']};
const billParts=id=>id.match(/^(\d+)-([a-z]+)(\d+)$/).slice(1);
const laws=billFile.bills.slice().sort((a,b)=>a.introduced===b.introduced?sortText(b.id,a.id):a.introduced<b.introduced?1:-1);
const lawMap=indexBy(laws);
const personOnBill=id=>members.get(id)||{id,former:true,...billFile.others[id]};
for(const b of laws){
  const [congress,type,number]=billParts(b.id), study=legislation.get(b.id);
  Object.assign(b,{congress,bill:billTypes[type][0]+' '+number,side:type[0]==='s'?'senate':'house',study});
  b.backers=[{b:b.sponsor,role:'sponsor',date:b.introduced},...b.cosponsors.map(([id,date])=>({b:id,role:'cosponsor',date}))];
  if(study){
    if(study.title!==b.title)b.also=b.title;
    b.title=study.title;
    study.backers=b.backers.filter(r=>members.has(r.b));
  }
  if(b.ai||b.chip)for(const {b:id,role,date} of b.backers)members.get(id)?.laws.push({law:b,role,date});
  b.search=norm([b.title,b.also,b.official,study?.part_title,b.bill,b.id,b.congress,b.bill.replace(/[. ]/g,''),personOnBill(b.sponsor).name].join(' '));
}
for(const t of bills){
  for(const backer of t.backers)members.get(backer.b).bills.push({bill:t,...backer});
  t.search=norm([t.title,t.bill,t.id,t.congress,t.bill.replace(/[. ]/g,'')].join(' '));
}
const panelAliases={SSBK:'Senate Banking housing urban',SSHR:'HELP',IF00:'House Energy and Commerce E&C',ZS00:'House China select CCP',IG00:'HPSCI House Intel',SLIN:'SSCI Senate Intel',SSAS:'SASC',AS00:'HASC',SSCM:'Senate Commerce',SSFI:'Senate Finance',WM00:'Ways Means',BA00:'House Financial Services',GO00:'House Oversight',SSGA:'HSGAC',SSEV:'EPW'};
function panelName(p){
  let text=p.name.replace(/^(House|Senate) /,'').replace(/^Committee on (the )?/,'')
    .replace(/^Permanent Select Committee on /,'').replace(/^Select Committee on /,'')
    .replace(/^Special Committee on /,'');
  if(p.kind==='subcommittee')return p.name;
  if(p.kind==='joint')return p.name+(p.date===committeeDate?' · '+p.chamber+' side':'');
  const code=p.official||p.id;
  if(code==='ZS00')text='Select Committee on China';
  if(code==='QJ00')text='January 6 Select Subcommittee';
  if(code==='HA00')text='Administration';
  return p.chamber+' '+text;
}
for(const p of panels){
  p.label=panelName(p);
  p.search=norm([p.label,p.name,p.id,p.kind,p.chamber,panelAliases[p.id]||panelAliases[p.official],p.parent?committees.get(p.parent)?.name:''].join(' '));
  p.voters=[];
  for(const s of p.seats){
    if(s.b)members.get(s.b).panels.push({panel:p,seat:s});
    if(!s.flag)p.voters.push(members.get(s.b));
  }
  p.totals=totals(p.voters.flatMap(m=>m.items));
}
const mainPanels=panels.filter(p=>p.ranked);
const fullPanels=panels.filter(p=>p.date===committeeDate);
const ledgerName=r=>r.channel==='pac'?'AnthroPAC':r.channel==='lobbyist'?titleName(r.name):r.name;
// An employee donor's name is made from the study's key (last,first), whose letters carry no hyphen, apostrophe or space. Each part
// takes those marks as the donor's own filed lines give them: of the filed spellings of that part with the same letters, the one on
// the most lines (a tie keeps the key's spelling). 'SOHLDICKSTEIN' filed 'Sohl-Dickstein' on 8 lines and without the hyphen on 5.
const nameLetters=s=>s.toUpperCase().replace(/[^A-Z]/g,'');
function filedPart(part,filed){
  const n=new Map();
  for(const s of filed){const form=s.toUpperCase().replace(/[^A-Z\-' ]/g,'').replace(/\s+/g,' ').trim();if(form&&nameLetters(form)===nameLetters(part))n.set(form,(n.get(form)||0)+1);}
  const best=[...n].sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1));
  return best.length&&(best.length===1||best[0][1]>best[1][1])?best[0][0]:part;
}
function groupLabel(r,items=[r]){
  if(r.channel!=='employee')return ledgerName(r);
  const [last,first]=r.group.split(','),key=first.replace(/#\d+$/,'');
  const filed=items.map(t=>String(t.name||'').replace(/"/g,'').split(',')).filter(p=>p.length===2);
  return titleName(filedPart(key,filed.map(p=>p[1]))+' '+filedPart(last,filed.map(p=>p[0])));
}
const donors=Array.from(groupBy(gifts,'donor'),([id,items])=>{
  const r=items[0], name=groupLabel(r,items);
  const firms=unique(items.map(t=>t.firm).filter(Boolean));
  return {id,name,channel:r.channel,items,firms,group:r.group,amount:sum(items),recipients:Array.from(groupBy(items,'b').values()).filter(a=>sum(a)>0).length,
    search:norm([name,id,r.group,r.channel==='pac'?'Anthropic PAC C00946111 political action committee':'',...firms,...unique(items.map(r=>r.name))].join(' '))};
});
const donorMap=indexBy(donors);
const recipients=Array.from(groupBy(gifts,'payee'),([id,items])=>{
  const names=unique(items.map(r=>r.recipient)), kind=items.find(t=>t.kind)?.kind||'';
  const name=names[0]===names[0].toUpperCase()?titleName(names[0]):names[0].replace(/ (For|And|Of|The)(?= )/g,w=>w.toLowerCase());
  return {id,name,names,kind,...makeSummary(items),people:unique(items.map(r=>members.get(r.b))),
    search:norm([id,...names,...unique(items.map(t=>members.get(t.b).name))].join(' '))};
});
const recipientMap=indexBy(recipients);
const totalCovered=nActive(people);
const allYears=sorted(unique(gifts.map(r=>r.date.slice(0,4)))).reverse();
const countedMembers=Object.fromEntries(channelOrder.map(c=>[c,nActive(people,c)]));
function rowSearch(r){
  const m=members.get(r.b);
  return norm([m?.name,m?.key,m?.seat,m?.state,stateNames[m?.state],r.name,donorMap.get(r.donor)?.name,
    r.recipient,r.firm,r.file,r.tran,r.cid,r.item,r.date,r.pack,r.employer,r.lobbying,r.refund,r.category,r.honoree,r.evidence?.file,r.evidence?.filer,r.evidence?.tran].join(' '));
}
for(const r of gifts) r.search=rowSearch(r);

const icons={
  search:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="m16.2 16.2 5.2 5.2"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.3v.3"/>',
  link:'<path d="M10.5 6.5 13 4a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-7 0m3.5 3.5L11 20a5 5 0 0 1-7-7l3-3a5 5 0 0 1 7 0"/>',
  external:'<path d="M13 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M16 3h5v5M11 13l10-10"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5m-16 7c0 4 16 4 16 0"/>',
  down:'<path d="m6 9 6 6 6-6"/>',prev:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
  sort:'<path d="m8 8 4-4 4 4M8 16l4 4 4-4"/>',plus:'<path d="M12 4v16M4 12h16"/>',
  compare:'<path d="M4 7h13M10 17h10M4 17h1M18 4v6M7 14v6"/>',
  book:'<path d="M12 6C9 3 5 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2Zm0 0v15"/>',
  users:'<path d="M2 21v-2c0-5 14-5 14 0v2M17 6a3.5 3.5 0 0 1 0 6M19 15c2 0 3 2 3 4v2"/><circle cx="9" cy="8" r="4"/>',
  building:'<path d="m2 9 10-6 10 6H2Zm0 12h20M4 18h16M6 12v6M10 12v6M14 12v6M18 12v6"/>',
  file:'<path d="M4 2h10l6 6v14H4zM14 2v6h6M8 12h8M8 16h6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  bars:'<path d="M3 21V4M3 21h18M8 16v-5M13 16V5M18 16V9"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  receipt:'<path d="M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6M9 12h6"/>',
  grid:'<path d="M4 4h6v6H4zM4 14h6v6H4zM14 4h6v6h-6zM14 14h6v6h-6z"/>'
};
function icon(key,size=18){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" aria-hidden="true">${icons[key]||''}</svg>`;}
function face(m,size=42,lazy=true){
  return `<img src="${localAsset('portraits/'+m.id+'.webp')}" class="face" width="${size}" height="${size}" alt="" ${lazy?'loading="lazy"':''}>`;
}
function party(m){return `<span class="party ${m.party}" title="${parties[m.party]||''}">${esc(m.party)}</span>`;}
const moneyCell=n=>n===0?'<span class="muted">$0</span>':cash(n);
const badge=(c,tag=chan[c])=>`<span class="channel ${c}">${esc(tag)}</span>`;
// One mark for every ranked amount of the site (style.css, .bar): the bar without a track, its value at its end. barRoom leaves the room of the longest value.
const barMark=(n,max,text,tag='b',cls='')=>`<span class="bar"><i aria-hidden="true" style="width:${width(n,max)}"></i><${tag}${cls?` class="${cls}"`:''}>${text}</${tag}></span>`;
const barRoom=texts=>`--v:${Math.max(4,...texts.map(t=>String(t).length))+1}ch`;
const stamp=s=>`<span class="eyebrow">${esc(s)}</span>`;
const subline=m=>`<span class="partyline">${party(m)}<span>${esc(shortSeat(m))}</span></span>`;
const external=(url,label,cls='')=>`<a class="external ${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}${icon('external',14)}</a>`;
function byline(m,size=42,sub){
  return `<span class="byline">${face(m,size)}<span><strong>${esc(m.name)}</strong>${sub??subline(m)}</span></span>`;
}
function manyPosts(arr,c){
  return `<div class="numbers">${channelOrder.map(k=>`<span class="${k}">${cash(arr[k])}<small>${chan[k]}</small></span>`).join('')}</div>`;
}

let page='', param='', query={}, exportData=[], recordOverlay=false;
function href(path,values={}){
  const params=new URLSearchParams();
  for(const [k,v] of Object.entries(values))if(v!==null&&v!==undefined&&v!==''&&v!==false)params.set(k,v);
  return '#/'+path+(params.size?'?'+params:'');
}
function link(path,title,cls='',q={}){return `<a class="${cls}" href="${esc(href(path,q))}">${esc(title)}</a>`;}
const mlink=(m,query={})=>href('member/'+m.key,query);
// The page with the words of a bill (billtext.js), named only for a bill that data/bill-text/map.js holds
const wordsLink=key=>{const i=key.lastIndexOf('-');return (' '+(data.billwords?.[key.slice(0,i)]||'')).includes(' '+key.slice(i+1)+'.')?`<p class="note">${link('bill-text/'+key.replaceAll('?','%3F'),'Its words, sentence by sentence','textlink')}</p>`:'';};
// The page that slides through every version of a law (inside.js), named only for a law on its list (data/inside/index.js)
const insideLink=key=>(window.LEDGER.insidelist||[]).some(r=>r[0]===key)?`<p class="note">${link('inside/'+key,'Inside this law: slide through it, version by version','textlink')}</p>`:'';
const plink=p=>href('committee/'+p.id);
const dlink=d=>href('donor/'+d.id);
const rlink=r=>href('recipient/'+r.id);
function update(values){return href(page+(param?'/'+param:''),{...query,...values});}
function recordUrl(r){return update({record:typeof r==='string'?r:r.id});}
// The sections of the site, in menu order (DESIGN.md). This one table draws the top bar, the panel under each top item, the tab row under
// each title, the phone menu and the footer. A section: its address, its name in the menu, its name above the title, the routes it holds
// (its profile pages too) and its tabs. A tab: address, label, one line on what the page holds, the routes it stands for, and a second row.
// The AI industry tabs. To hold one back put its name here ('committees','lobbying','contracts','trades','hearings' or 'companies'); a tab whose
// tables are not on the site is held back by itself.
const INDUSTRY_HOLD=[];
const INDUSTRY_NEEDS={committees:['ai-political-committees','ai-committee-donors'],lobbying:['ai-lobbying-quarters','ai-lobbying-firms'],
  contracts:['ai-federal-contracts','ai-contracts-by-agency'],trades:['member-ai-trades','member-ai-trades-by-company','ai-stock-trades-people','officials-ai-trades','officials-ai-trades-by-company'],hearings:['ai-hearings-all','ai-hearing-witnesses'],companies:[],giving:[]};
const industryTable=name=>Object.hasOwn(data.analyses?.tables||{},name);
const industryOn=key=>Object.hasOwn(INDUSTRY_NEEDS,key)&&!INDUSTRY_HOLD.includes(key)&&INDUSTRY_NEEDS[key].every(industryTable);
const sections=[
  {path:'congress',label:'Congress',name:'Capitol Ledger',scope:['network'],owns:'congress members member compare patterns kinds committees committee bills bill ledger federal giver receiving gift donors donor recipients recipient funds fund outside network statements letters staff travel',tabs:[
    {path:'congress',label:'Overview',line:()=>'Money from Anthropic’s people, by source and by state'},
    {path:'members',label:'Members',line:()=>count(people.length)+' members',routes:['members','compare']},
    {path:'patterns',label:'Money and actions',line:()=>'Money and dated acts on record, member by member'},
    {path:'kinds',label:'Records in full',line:()=>'Every member’s records, kind by kind'},
    {path:'committees',label:'Committees',line:()=>'Panels and the money linked to their members'},
    {path:'bills',label:'Bills',line:()=>count(laws.length)+' bills'},
    {path:'ledger',label:'Money',line:()=>'Who gave, who received, and through what',routes:['ledger','federal','donors','recipients','funds','outside'],sub:[
      {path:'ledger',label:'Contribution records'},{path:'federal',label:'Federal gifts'},{path:'donors',label:'Donors'},{path:'recipients',label:'Campaign recipients'},{path:'funds',label:'Outside committees'},{path:'outside',label:'Other money'}]},
    {path:'statements',label:'Statements and staff',line:()=>'What members said, letters, staff moves and travel',routes:['statements','letters','staff','travel'],sub:[
      {path:'statements',label:'Statements'},{path:'letters',label:'Joint letters'},{path:'staff',label:'Staff moves'},{path:'travel',label:'Funded travel'}]},
    {path:'network',label:'Wider network',line:()=>'A separate study of more giving and spending'}]},
  {path:'government',label:'Government',scope:['network'],owns:'government',tabs:[
    {path:'government',label:'Overview',line:()=>'Who moved between government and Anthropic'},
    {path:'government/people',label:'Former officials',line:()=>count(govAround.length)+' people who held federal posts'},
    {path:'government/timeline',label:'Timeline',line:()=>count(gov.events.length)+' dated events'},
    {path:'government/biden',label:'Biden officials',line:()=>'Main roles listed for selected officials'},
    {path:'government/firms',label:'Firms and offices',line:()=>'Every lobbying report for Anthropic since 2023'}]},
  {path:'safety',label:'AI safety',scope:['network'],owns:'safety',tabs:[
    {path:'safety',label:'Overview',line:()=>usd(safeTotal)+' from one funder'},
    {path:'safety/grants',label:'Grants',line:()=>count(safe.grants.length)+' grants'},
    {path:'safety/funders',label:'Other funders',line:()=>'Recommendations and project records'},
    {path:'safety/people',label:'People on both sides',line:()=>count(safePeople.length)+' people'},
    {path:'safety/metr',label:'METR',line:()=>'Who pays for METR'}]},
  {path:'industry',label:'Washington',scope:['industry'],scoped:true,owns:'industry',tabs:[
    {path:'industry',label:'Overview',line:()=>'The main figures and two charts'},
    ...[['committees','Political committees','Who pays the committees active on AI'],['lobbying','Lobbying','What companies spend, quarter by quarter'],
      ['contracts','Contracts','Federal money committed to AI companies'],['trades','Stock trades','Trades that Congress and senior officials reported'],
      ['hearings','Hearings','Hearings on AI and chips, with witnesses'],['giving','Employees’ giving','Personal gifts and company gifts']]
      .filter(([k])=>industryOn(k)).map(([k,label,line])=>({path:'industry/'+k,label,line:()=>line}))]},
  ...(industryOn('companies')?[{path:'companies',label:'Companies',scope:['industry'],scoped:true,owns:'companies company'}]:[]),
  {path:'chips',label:'Chips',scope:['industry'],owns:'chips'},
  {path:'release',label:'Rules',scope:['industry'],alias:true,owns:'release'},
  {path:'bills',label:'Bills in Congress',scope:['industry'],alias:true,owns:'bills bill'},
  {path:'state-bills',label:'State bills',scope:['industry'],scoped:true,owns:'state-bills state-bill bill-text inside',tabs:[{path:'state-bills',label:'State bills',line:()=>'Bills, rules and orders of the states on AI'},{path:'bill-text',label:'Bill text',line:()=>'Where each sentence on AI came from'}]},
  {path:'people',label:'People',scope:['network'],owns:'people person'},{path:'organizations',label:'Organizations',scope:['network'],owns:'organizations organization'},
  {path:'analysis',label:'Analysis',scope:['network','industry'],owns:'analysis release'},{path:'methodology',label:'Methodology',scope:['network','industry'],owns:'methodology'}];
// Two scopes of one site, chosen at the top left beside the wordmark. A section belongs to one scope or both; an alias section (Rules, Bills
// in Congress) opens a page that another section holds and is drawn only in its scope. SCOPES_ON=false turns the switch off: the site then
// reads as one scope, the sections without the aliases. A page held by one scope's sections only selects that scope; a shared page keeps it.
const SCOPES_ON=false;
const scopes={network:{label:'Anthropic and its network',home:''},industry:{label:'AI industry',home:'industry'}};
let siteScope='network';
const siteSections=()=>sections.filter(s=>!s.alias);
function pageScope(p=page,was=siteScope){
  if(!SCOPES_ON)return null;
  if(p==='')return 'network';
  if(p==='industry')return 'industry';
  // a story about one company and every card-set page are in the network scope
  // a short analysis (briefs.js) of one set selects that scope; one of both sets keeps the scope
  if(p==='analysis'&&p===page&&!param&&Object.hasOwn(scopes,query.side||''))return query.side;
  if(p==='analysis'&&p===page&&param&&typeof briefScope==='function'&&briefScope(param))return briefScope(param)==='both'?was:briefScope(param);
  if(p==='analysis'&&p===page&&param&&!industryStories.includes(param))return 'network';
  const owners=sections.filter(s=>s.owns.split(' ').includes(p));
  if(!owners.length)return was;
  if(owners.some(s=>s.scope.includes(was)))return was;
  return owners[0].scope[0];
}
// The two industry sections (scoped) stand in the bar of their scope and in the footer. With the switch off the bar leaves them out; their pages still open.
// Since Dec. 29, 2026 the bar draws the subjects of subjects.js; the sections here are the record pages with their tabs, and the footer.
const navSections=()=>SCOPES_ON?sections.filter(s=>s.scope.includes(siteScope=pageScope(page,siteScope))):[...menu.map(m=>({...m,path:'subject/'+m.key,tabs:menuRecords(m)})),{...anthropicMenu,tabs:menuRecords(anthropicMenu)},aboutMenu];
const sectionOf=(p=page)=>{const own=s=>s.owns.split(' ').includes(p);return (SCOPES_ON?navSections().find(own):null)||siteSections().find(own);};
// The entry of the bar that the page shown belongs to: its own address first (industry/lobbying), then its page; an analysis by its shelf
function menuOf(p=page,a=param){
  const owner=x=>[...menu,anthropicMenu,aboutMenu].find(m=>m.owns.split(' ').includes(x));
  if(p==='subject')return menuNamed(a);
  if(p==='analysis'&&a){const f=findings().find(x=>x.slug===a);return owner(p+'/'+a)||(f?findingHome(f):null);}
  return (a&&owner(p+'/'+a))||owner(p)||null;
}
const sectionNamed=path=>sections.find(s=>s.path===path);
const tabHere=t=>(t.routes||[t.path]).includes(param?page+'/'+param:page);
// Under the title of a page of records: the pages of records of its subject, in the order of the menu, this one marked. On a phone one line that moves sideways
// (app.js brings the marked one into view). Profile pages have none.
function sectionTabs(){
  const m=menuOf(),here=param?page+'/'+param:page,all=m&&m!==aboutMenu?menuRecords(m):[];
  if(!all.some(t=>t.path===here))return findingTop();
  return `<nav class="tabs subnav section-tabs" aria-label="Records on ${esc(m.label)}">${all.map(t=>activeLink(t.path,t.label,t.path===here)).join('')}</nav>`+findingTop();
}
function setTitle(title){document.title=title+' · Frontier Ledger';}
function bread(items){
  // Companies, under Companies: said once
  if(items.length>1&&items[0][1]===menuOf()?.label)items=items.slice(1);
  return `<nav class="crumbs" aria-label="Breadcrumb">${[menuOf()&&page!=='subject'&&!aboutMenu.owns.split(' ').includes(page)?[menuOf().path||'subject/'+menuOf().key,menuOf().label]:['','Frontier Ledger'],...items].map(([path,label],i)=>`${i?icon('next',13):''}${path==null?`<span aria-current="page">${esc(label)}</span>`:link(path,label)}`).join('')}</nav>`;
}
const anchor=(href,html,cls='')=>`<a class="${esc(cls)}" href="${esc(href)}">${html}</a>`;
const shared=(label='Copy link')=>`<button class="btn subtle small" data-action="copy">${icon('link',16)}${label}</button>`;
const dl=(index=0,title='Download CSV')=>`<button class="btn subtle small" data-action="download" data-key="${index}">${icon('download',16)}${esc(title)}</button>`;
function tabs(items,key='by',value=query[key],css=''){
  return `<div class="tabs ${css}">${Object.entries(items).map(([k,label])=>
    `<a href="${esc(update({[key]:k,p:null}))}" data-stay class="${k===value?'active':''}" ${k===value?'aria-current="true"':''}>${esc(label)}</a>`).join('')}</div>`;
}
function select(key,label,options,chosen=query[key]||'',cls=''){
  const entries=Object.entries(options);
  if(key==='year')entries.sort(([a],[b])=>Number(b||9999)-Number(a||9999));
  return `<label class="select ${cls}"><span class="sr-only">${esc(label)}</span><select aria-label="${esc(label)}" data-field="${key}">${entries.map(([k,v])=>`<option value="${esc(k)}" ${k===chosen?'selected':''}>${esc(v)}</option>`).join('')}</select>${icon('down',15)}</label>`;
}
function filter(placeholder='Search by name',key='q'){
  return `<label class="filter-search">${icon('search',18)}<input type="search" data-field="${key}" aria-label="${esc(placeholder)}" placeholder="${esc(placeholder)}" value="${esc(query[key]||'')}" autocomplete="off"></label>`;
}
const resetLink=(path=page,extras={})=>link(path,'Clear filters','textlink',extras);
function empty(title,sub='',action='',tag='h2'){
  return `<div class="empty">${icon('search',25)}<${tag}>${esc(title)}</${tag}>${sub?`<p>${esc(sub)}</p>`:''}${action}</div>`;
}
// key: the address parameter of this table's page (p; a second long table on the same page has p2)
function pagination(size,per=25,key='p'){
  const pages=Math.ceil(size/per);
  const current=Math.max(1,Math.min(pages,Math.floor(+query[key])||1));
  const offset=(current-1)*per;
  const pg=(n,label,html)=>`<a data-paginate="${key}" href="${esc(update({[key]:n===1?'':n}))}" aria-label="${esc(label)}" ${current===n?'aria-current="page"':''}>${html}</a>`;
  let html='';
  if(pages>1){
    const nums=unique([1,current-1,current,current+1,pages]).filter(n=>n>=1&&n<=pages).sort((a,b)=>a-b);
    html=`<nav aria-label="Results pages${key==='p'?'':', table '+key.slice(1)}" class="pager"><span>${count(offset+1)}–${count(Math.min(offset+per,size))} of ${count(size)}</span><div>
    ${current>1?pg(current-1,'Previous page',icon('prev')):''}
    ${nums.map((n,i)=>(n-nums[i-1]>1?'<span>…</span>':'')+pg(n,'Page '+n,n)).join('')}
    ${current<pages?pg(current+1,'Next page',icon('next')):''}</div></nav>`;
  }
  return {html,offset,take:arr=>arr.slice(offset,offset+per)};
}

const allStates=Object.fromEntries(sorted(Object.entries(stateNames).filter(([s])=>people.some(m=>m.state===s)),x=>x[1]));
const pick=(obj,key,fallback='')=>Object.hasOwn(obj,key)?key:fallback;
const channel=(fallback='employee',key='by')=>pick(chan,query[key],fallback);
const band=(title,action='',cls='')=>`<div class="band ${cls}"><h2>${esc(title)}</h2>${action}</div>`;
const tabSection=(title,tabs)=>`<div class="band with-tabs"><h2>${esc(title)}</h2>${tabs}</div>`;
const links=(items,cls='linkset')=>`<div class="${cls}">${items.filter(Boolean).join('')}</div>`;
const info=s=>`<div class="info">${icon('info')}<div>${s}</div></div>`;
const note=s=>`<p class="note">${s}</p>`;
const caption=s=>`<p class="caption">${s}</p>`;
const chip=s=>`<span class="chip">${esc(s)}</span>`;
const entry=(label,value,after='',css='')=>`<div class="stat ${css}"><dt>${esc(label)}</dt><dd>${value}</dd>${after?`<dd class="stat-sub">${after}</dd>`:''}</div>`;
const stats=(items,cls='')=>`<dl class="stats ${cls}">${items.join('')}</dl>`;
const clickable=(target,summary,cls='',label='')=>`<a class="${cls}" href="${esc(target)}"${label?' aria-label="'+esc(label)+'"':''}>${summary}</a>`;
const container=(html,cls='')=>`<div class="wrap inner ${cls}">${html}</div>`;
const activeLink=(path,title,yes,params={})=>`<a href="${esc(href(path,params))}" ${yes?'aria-current="page"':''}>${esc(title)}</a>`;
const headline=(kicker,title,desc,buttons='')=>`<div class="page-intro"><div>${stamp(kicker)}<h1>${esc(title)}</h1>${desc?`<p class="lead">${desc}</p>`:''}</div>${buttons?links(buttons,'actions'):''}</div>`+sectionTabs();
const noResults=(path=page,extras={})=>empty('No matches for these filters','Try a different search or clear your filters.',resetLink(path,extras));
const fstate=(extra={})=>select('state','State',{'':'All states',...allStates,...extra});
const fchamber=()=>select('house','Chamber',{'':'Both chambers',House:'House',Senate:'Senate'});
const fparty=()=>select('party','Party',{'':'All parties',...parties});
const fchannel=(key='by')=>select(key,'Funding source',{'':'All sources',...chan});
const fyear=(rows=gifts)=>select('year','Year',{'':'All years',...Object.fromEntries(sorted(unique(rows.map(r=>r.date?.slice(0,4)).filter(Boolean))).map(y=>[y,y]))});
const filterbar=(elements,cls='')=>`<div class="filterbar ${cls}">${elements.join('')}</div>`;
const resultbar=(number,title,links='')=>`<div class="resultbar" data-results><span role="status" aria-live="polite">${count(number)} ${esc(title)}</span><div class="actions">${links}</div></div>`;
const hasFilters=(fields=['q','party','house','state','by','scope','year','status'])=>fields.some(k=>query[k]);
const exportButton=(name,rows,mapper=x=>x,title='Download CSV')=>{
  if(!rows.length)return '';
  return dl(exportData.push({name,rows,mapper})-1,title);
};
const personCsv=m=>({bioguide:m.id,member_key:m.key,member:m.name,state:m.state,seat:m.seat,chamber:m.chamber,party:m.party});
const moneyCsv=o=>Object.fromEntries(channelOrder.map(c=>[c+'_net_usd',(o[c]/100).toFixed(2)]));
const membersCsv=m=>({...personCsv(m),...moneyCsv(m.totals),records:m.items.length,roster_date:studyDate,fec_candidates:m.candidate,principal_committees:m.principal,member_website:m.url,portrait_source:m.portrait});
const decNote=m=>({Senate:'Kevin Hern moved from the House to the Senate between the two rosters. The December panel comparisons count him in the Senate.',resigned:'Jimmy Gomez resigned after the November snapshot. The December committee comparisons exclude him.',offRoster:'Alan Armstrong appears in the November roster and is absent from the December Senate comparison.'}[m.dec]||'');
const panelCsv=p=>({committee:p.name,code:p.id,chamber:p.chamber,kind:p.kind,roster_date:p.date,parent:committees.get(p.parent)?.name,roster_read:p.read,main_ranking:p.ranked,source:p.source,
  ...(p.voters.length?{matched:p.voters.length,...Object.fromEntries(channelOrder.map(c=>[c+'_members',nActive(p.voters,c)])),...moneyCsv(p.totals)}:{})});
const donorCsv=d=>({donor_key:d.id,name:d.name,source:chan[d.channel],source_group:d.group,as_filed:unique(d.items.map(r=>r.name)).join(' | '),firm:d.firms.join(' | '),members_net_positive:d.recipients,records:d.items.length,net_usd:(d.amount/100).toFixed(2)});
const payeeCsv=t=>({recipient_key:t.id,name:t.name,committee_id:t.id.startsWith('ld-')?'':t.id,aliases:t.names.join(' | '),kind:t.kind,records:t.n,members:t.people.map(p=>p.name).join(' | '),...moneyCsv(t.totals)});
// the employee range is read from the rows (the late lines run to Nov. 2026); the other two as the studies give them
const chanSpan=c=>{const d=gifts.filter(r=>r.channel===c&&r.amount>0).map(r=>r.date).sort(),m=x=>new Date(x+'T00:00:00Z').toLocaleString('en-US',{month:'short',year:'numeric',timeZone:'UTC'});return m(d[0])+' – '+m(d.at(-1));};
const fmtSourceDate=c=>({employee:chanSpan('employee'),pac:'Jun – Oct 2026',lobbyist:chanSpan('lobbyist')}[c]);
// The date lines of the employee and lobbyist channels follow their rows: contributions (rows above zero) from the first month to the last,
// refunds (rows below zero) to the last one's date. The PAC line gives the reports' date, which its rows do not carry.
const chanThrough=c=>{const d=gifts.filter(r=>r.channel===c&&r.amount>0).map(r=>r.date).sort();return date(d[0].slice(0,7))+' through '+date(d.at(-1).slice(0,7));};
const chanRefunds=c=>{const d=gifts.filter(r=>r.channel===c&&r.amount<0).map(r=>r.date).sort();return !d.length?'':d.length===1?', net of a documented refund of '+date(d[0]):', net of documented refunds through '+date(d.at(-1));};
for(const c of ['employee','lobbyist'])channelNotes[c]+=' Contributions dated '+chanThrough(c)+chanRefunds(c)+'.';
const channelTally=(items,options={})=>{
  const tally=totals(items);
  return stats(channelOrder.map(c=>{
    const rows=channelRows(items,c);
    const sub=options.sub?options.sub(c,rows):wordCount(rows.length,'record');
    const value=options.to&&rows.length?anchor(options.to(c),cash(tally[c]),'amt-link'):cash(tally[c]);
    return entry(fullChan[c],value,sub,c);
  }),'channels');
};
const fmtKind=t=>purposeNames[t]||t;
const orderOptions={employee:'Employee amount',pac:'AnthroPAC amount',lobbyist:'Lobbyist amount',name:'Name A–Z'};
const resultOrder=(opts=orderOptions,fallback='employee',key='sort')=>select(key,'Sort by',opts,pick(opts,query[key],fallback),'sorter');
const sortList=(arr,def='employee',other={},key='sort')=>{
  const fields={...Object.fromEntries(channelOrder.map(c=>[c,x=>x.totals[c]])),...other};
  const by=pick({...fields,name:true},query[key],def);
  return by==='name'?sorted(arr,m=>m.label||m.name):descending(arr,fields[by]);
};
function compareName(m){return (m.name.trim().split(' ').filter(w=>!['Jr.','Sr.','II','III','IV'].includes(w)).at(-1)||'')+', '+m.name;}
const byKey=indexBy(people,'key');
function districtQuery(s){
  const parsed=norm(s).match(/^([a-z]{2})\s*(?:district\s*)?(s[123]|[0-9]{1,2}|al|at large)?$/);
  const st=parsed?.[1].toUpperCase();
  if(!st||!Object.hasOwn(allStates,st))return null;
  const seat=parsed[2]||'';
  const id=seat.startsWith('s')?seat.toUpperCase():seat==='al'||seat==='at large'?'00':seat.padStart(2,'0');
  return {state:st,seat:seat?st+'-'+id:''};
}
// 'H.R. 6875', 'hr6875' and 'H.Con.Res. 116' name a bill, never a person.
const billCode=s=>norm(s).replace(/ /g,'').match(/^(hr|s|hres|sres|hjres|sjres|hconres|sconres)\d+$/)?.[0]||'';
function personMatches(m,s){
  if(!s)return true;
  const seat=districtQuery(s);
  if(seat)return seat.seat?m.seat===seat.seat:m.state===seat.state;
  if(billCode(s))return false;
  if(/^([A-Z]\d{6}|[HS]\d[A-Z]{2}\d{5}|C\d{8})$/i.test(s))return [m.id,m.candidate,m.principal].filter(Boolean).some(x=>x.split(';').includes(s.toUpperCase()));
  return matches(m.search,s);
}
function billMatches(b,s){
  const id=billCode(s);
  if(id)return b.id.split('-')[1]===id;
  return matches(b.search,s);
}
function memberFilter(m,{inPanel=false}={}){
  const chamber=inPanel&&m.dec==='Senate'?'Senate':m.chamber;
  return (!query.state||m.state===query.state)&&(!query.party||m.party===query.party)&&(!query.house||chamber===query.house);
}
const byFilter=(m,q=query.by)=>(!q||q==='all'||(q==='none'&&!hasAny(m))||(q==='any'&&hasAny(m))||(Object.hasOwn(chan,q)&&active(m,q)));
const panelsFor=(m,date=committeeDate)=>m.panels.filter(x=>x.panel.date===date);
function totalBar(n,max,c='employee'){
  return `<span class="amount ${c}">${moneyCell(n)}<span class="scale" aria-hidden="true"><i style="width:${width(n,max)}"></i></span></span>`;
}
const marker=(number)=>`<span class="rownum">${String(number).padStart(2,'0')}</span>`;
function oneName(m,sub){
  return anchor(mlink(m),byline(m,42,sub),'person-link');
}
function topList(rows,c,options={}){
  if(!rows.length)return empty('No positive amounts in this selection');
  const val=options.value||((m)=>m.totals[c]);
  const max=val(rows[0]);
  return `<ol class="toplist ${c}" style="${barRoom(rows.map(m=>cash(val(m))))}">${rows.map((m,i)=>`<li><a href="${esc(mlink(m))}">
    ${marker(i+1)}${face(m,44)}<span class="top-name"><strong>${esc(m.name)}</strong><small>${esc(partySeat(m))} · ${m.chamber}</small></span>
    ${barMark(val(m),max,cash(val(m)),'strong','top-value')}</a></li>`).join('')}</ol>`;
}
function rowLink(href){return `data-dest="${esc(href)}"`;}
function sortable(label,key,def='employee',cls='moneycol'){
  const selected=(query.sort||def)===key;
  return `<th scope="col" class="${cls}" ${selected?`aria-sort="${key==='name'?'ascending':'descending'}"`:''}><a href="${esc(update({sort:key,p:''}))}" data-stay>${esc(label)}${icon(selected?'down':'sort',14)}</a></th>`;
}
const table=(head,body,cls='')=>`<div class="table-wrap ${cls}"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
const th=(text,cls='')=>`<th scope="col" class="${cls}">${esc(text)}</th>`;
const sourceNote=()=>note('Each amount covers a different set of disclosures. Employee totals include joint fundraising shares and later refunds. '+link('methodology','How to read these figures','textlink'));
const narrowRange=rs=>{const dates=rs.map(x=>x.date).filter(Boolean).sort();return dates.length?date(dates[0])+(dates.at(-1)===dates[0]?'':' – '+date(dates.at(-1))):'';};
