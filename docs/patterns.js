'use strict';
// Money and actions: for every member, the money from Anthropic's people, PAC and lobbyists, the acts on record, and the ads in the
// member's race by committees Public First Action paid. Every shared figure comes from the same data and
// functions as the member page; data/signals.js (tools/signals.py) gives only the chain, the ads with their traced range, coverage and the
// two candidates. No number is typed here.
const sig=window.LEDGER.signals;
const sigKinds={employee_gifts:'Employees’ gifts',anthropac:'AnthroPAC',lobbyists:'Lobbyists’ gifts',lobbied_bills:'Bills in Anthropic’s lobbying reports',
  statements:'Statements naming Anthropic',letters:'Joint letters',former_staff:'Former staff lobbying for Anthropic',funded_committee_ads:'Ads by committees Public First Action funded'};
const sigDay=s=>s?date(s):'';
const sigAdsTotal=a=>a?a.forMe+a.againstMe+a.others:0;
// The chain as both the front page and this page state it: one function, so the two pages cannot differ.
const sigChain=()=>({stated:sig.totals.stated,pfa:sig.totals.pfa,pfaN:sig.totals.pfaN,after:sig.after.ads,afterRaces:sig.after.races,afterFor:sig.after.adsFor,afterAgainst:sig.after.adsAgainst,
  ads:sig.totals.ads,races:sig.totals.races});
// A committee's share: what Public First Action gave it over what it raised in the period (committees.tsv, in hundredths of a percent).
const sigCom=id=>sig.committees.find(c=>c.id===id);
const sigShare=bp=>bp==null?'—':(bp/100).toFixed(2)+'%';
const sigShareWords=bp=>Math.round(bp/100)+'%';
// Committee names as the committees write them: title case, with "and" in lower case and the names whose capitals are their own.
const sigTitle=n=>titleName(n).replace(/\bAnd\b/g,'and').replace(/\bUnidosus\b/g,'UnidosUS').replace(/\bDccc\b/g,'DCCC');
const sigName2=n=>n.includes(', ')?titleName(n.split(', ').reverse().join(' ')):titleName(n);
// Public First Action's own statement about a committee's money, where it made one (said.tsv).
const sigSaid=id=>sig.said.filter(x=>x.id===id).map(x=>`<p class="sig-said" data-said="${esc(x.id)}">${esc(x.who)} says of ${esc(sigTitle(sigCom(x.id).name))}: “${esc(x.words)}” (${esc(x.where)}).</p>`).join('');
// The rows of a member's race, by committee: for, against, on or after the first gift, and the committee's share.
function sigByCommittee(r){
  if(!r.ads)return [];
  const rows=sig.races.filter(x=>x.race===r.ads.race),ids=unique(rows.map(x=>x.cid));
  return ids.map(id=>{const xs=rows.filter(x=>x.cid===id),c=sigCom(id);
    return {id,name:sigTitle(xs[0].committee),forAds:sum(xs.filter(x=>x.side==='for')),againstAds:sum(xs.filter(x=>x.side==='against')),after:sum(xs,x=>x.after),shareBp:c?c.shareBp:null,first:c?c.first:''};})
    .sort((a,b)=>b.after-a.after||(b.forAds+b.againstAds)-(a.forAds+a.againstAds));
}
const sigOnlySmall=r=>{const cs=sigByCommittee(r);return cs.length>0&&cs.every(c=>c.shareBp!=null&&c.shareBp<1000)?cs:null;};
// The largest net sum of employees' gifts in any 30 days, from the member's own contribution records.
function sigBurst(rows){
  const day=s=>Date.parse(s.length===7?s+'-01':s)/864e5;
  const xs=rows.filter(r=>r.date).slice().sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
  let best=null;
  for(let i=0;i<xs.length;i++){
    if(xs[i].amount<=0)continue;
    const inside=xs.filter(r=>day(r.date)>=day(xs[i].date)&&day(r.date)<day(xs[i].date)+30), v=sum(inside);
    if(!best||v>best.usd)best={usd:v,first:xs[i].date,last:inside.filter(r=>r.amount>0).at(-1).date,gifts:inside.filter(r=>r.amount>0).length};
  }
  return best&&best.usd>0?best:null;
}
// A document counts once, as the kind its own row gives it: a joint statement is a statement, not a joint letter; a member's statement
// that is a joint letter the member signed is that letter, whatever its address. A statement row is the letter when its address is the
// letter's once the fragment (#...) is dropped; or when its quoted words are words of the letter's text this site holds (the quotes of
// statement rows at the letter's own address), so that the row carries no words of the member's own; or when the statements table gives
// the row's own source as a letter, dated the day of the letter, on the same site. A release with the member's own words about a letter stays.
const sigSigned=m=>(lettersBy.get(m.id)||[]).map(x=>x.r);
const sigLetters=m=>sigSigned(m).filter(r=>r.kind!=='statement');
const sigNoFrag=u=>String(u||'').split('#')[0];
const sigPlain=q=>String(q||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const sigHost=u=>{try{return new URL(u).host;}catch(e){return '';}};
let sigLetterText=null;
const sigLetterWords=r=>{
  if(!sigLetterText){sigLetterText=new Map();for(const s of statements){const k=sigNoFrag(s.url);if(!sigLetterText.has(k))sigLetterText.set(k,[]);sigLetterText.get(k).push(sigPlain(s.quote));}}
  return sigLetterText.get(sigNoFrag(r.url))||[];
};
function sigIsLetter(s,r){
  if(sigNoFrag(s.url)===sigNoFrag(r.url))return true;
  const q=sigPlain(s.quote);
  if(q&&sigLetterWords(r).some(w=>w.includes(q)))return true;
  return s.kind==='letter'&&s.date===r.date&&sigHost(s.url)!==''&&sigHost(s.url)===sigHost(r.url);
}
const sigAsLetter=(m,s)=>sigLetters(m).find(r=>sigIsLetter(s,r));
function sigStatements(m){
  const own=m.statements.filter(s=>!sigAsLetter(m,s)),urls=new Set(own.map(r=>sigNoFrag(r.url)));
  return [...own,...sigSigned(m).filter(r=>r.kind==='statement'&&!urls.has(sigNoFrag(r.url))).map(r=>({date:r.date,kind:'Joint statement',url:r.url}))];
}
// The member-document pairs that the earlier count took twice, as a statement and as a joint letter (or a joint statement).
const sigTwice=()=>people.flatMap(m=>{const su=new Set(m.statements.map(s=>sigNoFrag(s.url)));
  return [...m.statements.flatMap(s=>{const r=sigAsLetter(m,s);return r?[{m,r,s}]:[];}),...sigSigned(m).filter(r=>r.kind==='statement'&&su.has(sigNoFrag(r.url))).map(r=>({m,r}))];});
const sigStaff=m=>unique(m.staff.filter(r=>r.kind==='lobbyist').map(r=>r.person));
// The member's dated acts on record: bills sponsored or cosponsored, statements, joint letters.
function sigActs(m){
  const seen=new Set(),acts=[];
  for(const {bill:b,role,date:d} of m.bills)if(!seen.has(b.id)){seen.add(b.id);acts.push({date:d,text:titleName(role)+' · '+b.bill,url:href('bill/'+b.id)});}
  for(const {law:b,role,date:d} of m.laws)if(!seen.has(b.id)&&d){seen.add(b.id);acts.push({date:d,text:titleName(role)+' · '+b.bill,url:href('bill/'+b.id)});}
  for(const r of sigStatements(m))acts.push({date:r.date,text:'Statement · '+r.kind,url:mlink(m,{view:'public'})});
  for(const r of sigLetters(m))acts.push({date:r.date,text:'Joint letter · '+r.to,url:r.url});
  return acts.filter(a=>a.date).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
}
const sigDays=s=>Date.parse(s.length===7?s+'-01':s)/864e5;
const sigBefore=(acts,first)=>acts.filter(a=>sigDays(a.date)<=sigDays(first)&&sigDays(a.date)>=sigDays(first)-90);
// The 90 days after the last day of the 30 days.
const sigAfter=(acts,last)=>acts.filter(a=>sigDays(a.date)>sigDays(last)&&sigDays(a.date)<=sigDays(last)+90);
// The latest dated act on file for any member: each list of acts says it runs to this date.
let sigActsLast=null;
const sigActsThrough=()=>sigActsLast||(sigActsLast=people.map(m=>sigActs(m).at(-1)?.date||'').reduce((a,b)=>a>b?a:b,''));
// The ads that name a person (data/signals.js gives each row the member or candidate it names), in any race, and the ads in the race on file
// for the member's seat that name someone else. Each amount names its candidate.
const sigNamed=key=>sig.races.filter(x=>x.names===key);
const sigSeatOthers=r=>r.ads?sig.races.filter(x=>x.race===r.ads.race&&x.names!==r.key):[];
function sigSplit(r){
  const mine=sigNamed(r.key),others=sigSeatOthers(r),side=(xs,s,f)=>sum(xs.filter(x=>x.side===s),f);
  return {mine,others,forMe:side(mine,'for'),againstMe:side(mine,'against'),forMeAfter:side(mine,'for',x=>x.after),againstMeAfter:side(mine,'against',x=>x.after),
    forOthers:side(others,'for'),againstOthers:side(others,'against')};
}
const sigNoRace=key=>sig.noRace.includes(key);
const sigWho=x=>x.names&&byKey.has(x.names)?byKey.get(x.names).name:sigName2(x.candidate);
// One row a member or candidate. null: the kind was not checked for this person.
function sigRow(m){
  const off=new Set(sig.unchecked[m.key]||[]),emp=channelRows(m.items,'employee');
  const v=(k,x)=>off.has(k)?null:x;
  const ads=sig.ads[m.key]||null,split=off.has('funded_committee_ads')?null:sigSplit({key:m.key,ads});
  const r={key:m.key,name:m.name,m,candidate:false,chamber:m.chamber,state:m.state,party:m.party,
    employee:v('employee_gifts',m.totals.employee),people:unique(emp.filter(x=>x.amount>0).map(x=>x.donor)).length,burst:sigBurst(emp),
    pac:v('anthropac',m.totals.pac),lobbyist:v('lobbyists',m.totals.lobbyist),bills:v('lobbied_bills',m.bills.length),statements:v('statements',sigStatements(m).length),
    letters:v('letters',sigLetters(m).length),staff:v('former_staff',sigStaff(m).length),ads:off.has('funded_committee_ads')?null:ads,adsTotal:off.has('funded_committee_ads')?null:sigAdsTotal(ads),
    adsAfter:off.has('funded_committee_ads')?null:ads?ads.after:0,split,adsNamed:split?split.forMeAfter+split.againstMeAfter:null};
  return sigFinish(r,off);
}
function sigCandidate(c){
  const off=new Set(sig.unchecked[c.key]||[]),ads=sig.ads[c.key]||null,[ch,st]=c.race.split('-'),split=sigSplit({key:c.key,ads});
  return sigFinish({key:c.key,name:c.name,m:null,c,candidate:true,chamber:ch==='S'?'Senate':'House',state:st,party:'',
    employee:c.emp.usd,people:c.emp.people,burst:c.burst,pac:c.pac,lobbyist:null,bills:null,statements:null,letters:null,staff:null,ads,adsTotal:sigAdsTotal(ads),adsAfter:ads?ads.after:0,split,adsNamed:split.forMeAfter+split.againstMeAfter},off);
}
const sigFields={employee_gifts:'employee',anthropac:'pac',lobbyists:'lobbyist',lobbied_bills:'bills',statements:'statements',letters:'letters',former_staff:'staff',funded_committee_ads:'adsNamed'};
function sigFinish(r,off){
  r.off=off;
  r.present=Object.keys(sigKinds).filter(k=>r[sigFields[k]]>0);
  r.kinds=r.present.length;
  r.search=norm([r.name,r.key,r.state,stateNames[r.state]].join(' '));
  return r;
}
let sigCache=null;
const sigRows=()=>sigCache||(sigCache=[...people.map(sigRow),...sig.candidates.map(sigCandidate)]);
const sigOf=key=>sigRows().find(r=>r.key===key);
// The page of the cards posted about this member or candidate, where one exists.
const sigStory=r=>{const s=postedSets.find(s=>s.key===r.key);return s?href('analysis/'+s.route):'';};
const sigCards=r=>sigStory(r)?anchor(sigStory(r),'Story told in cards','textlink'):'';
const sigSorts={ads:'Ads naming the member, after the first gift',employee:'Employees’ gifts',burst:'Largest 30 days',pac:'AnthroPAC',lobbyist:'Lobbyists’ gifts',bills:'Bills',statements:'Statements',letters:'Letters',staff:'Former staff',kinds:'Kinds present',name:'Last name A–Z'};
const sigValue=(r,k)=>k==='ads'?r.adsNamed:k==='burst'?(r.burst?r.burst.usd:0):r[k];
function sigSort(rows,k){
  const last=r=>r.name.split(' ').at(-1);
  if(k==='name')return rows.slice().sort((a,b)=>last(a).localeCompare(last(b))||a.name.localeCompare(b.name));
  const val=r=>sigValue(r,k)??-1;
  return rows.slice().sort((a,b)=>val(b)-val(a)||(k==='ads'?(b.adsTotal??-1)-(a.adsTotal??-1)||(b.employee??-1)-(a.employee??-1):0)||last(a).localeCompare(last(b)));
}
const sigNot='Not yet checked';
const sigCash=(r,k)=>r[k]==null?`<span class="quiet" data-fig="${k}" data-v="">${sigNot}</span>`:`<span data-fig="${k}" data-v="${r[k]}">${cash(r[k])}</span>`;
const sigCount=(r,k)=>r[k]==null?`<span class="quiet" data-fig="${k}" data-v="">${sigNot}</span>`:`<span data-fig="${k}" data-v="${r[k]}">${count(r[k])}</span>`;
// One ad row in words: the committee, the amount, the side and the candidate it names; the part on or after the first gift and the part before.
const sigAdLine=(x,who)=>`${esc(sigTitle(x.committee))}: ${cash(x.amount)} ${x.side} ${esc(who)} · ${cash(x.after)} on or after Public First Action’s first gift to the committee`+
  (x.amount>x.after?` · ${cash(x.amount-x.after)} before the first gift`:'');
function sigAdsCell(r){
  if(r.off.has('funded_committee_ads'))return `<span class="quiet" data-fig="ads" data-v="">${sigNot}</span>`;
  if(sigNoRace(r.key))return `<span class="quiet" data-fig="ads" data-v="0" data-norace="1">None on file</span><small>No race on file in the period</small>`;
  const s=r.split;
  return `<span data-fig="ads" data-v="${r.adsNamed}">${cash(r.adsNamed)}</span><small>Naming the member, on or after the first gift</small>`+
    `<small data-side="for-member">For the member: ${cash(s.forMe)}</small><small data-side="against-member">Against the member: ${cash(s.againstMe)}</small>`+
    s.mine.filter(x=>x.after<x.amount).map(x=>`<small data-before="${esc(x.cid)}">Before the first gift: ${cash(x.amount-x.after)} ${x.side} the member</small>`).join('')+
    s.others.map(x=>`<small data-other="${esc(x.cid)}">${x.side==='for'?'For':'Against'} ${esc(sigWho(x))}, another candidate in the race for this seat: ${cash(x.amount)} (${esc(sigTitle(x.committee))})</small>`).join('');
}
const sigName=r=>(r.candidate?`<strong>${esc(r.name)}</strong><small>Candidate, not a serving member · ${esc(r.c.race)}</small>`:oneName(r.m,subline(r.m)))+(sigStory(r)?`<small class="sig-cards">${sigCards(r)}</small>`:'');
function sigFilter(r){
  const k=query.kind;
  return (!k||!Object.hasOwn(sigKinds,k)||r.present.includes(k))&&(!query.house||r.chamber===query.house)&&(!query.party||r.party===query.party)&&
    (!query.state||r.state===query.state)&&matches(r.search,query.q);
}
const sigCsv=r=>({member_key:r.key,name:r.name,candidate:r.candidate?'candidate, not a serving member':'',chamber:r.chamber,state:r.state,party:r.party,
  employees_gifts_usd:r.employee==null?'not yet checked':r.employee/100,employees_giving:r.employee==null?'':r.people,largest_30_days_usd:r.burst?r.burst.usd/100:'',largest_30_days_from:r.burst?.first||'',largest_30_days_to:r.burst?.last||'',
  anthropac_usd:r.pac==null?'not yet checked':r.pac/100,lobbyists_gifts_usd:r.lobbyist==null?'not yet checked':r.lobbyist/100,bills_in_lobbying_reports:r.bills??'not yet checked',
  statements_naming_anthropic:r.statements??'not yet checked',joint_letters:r.letters??'not yet checked',former_staff_lobbying_for_anthropic:r.staff??'not yet checked',
  ads_race:r.ads?.race||(sigNoRace(r.key)?'none on file':''),ads_for_member_usd:r.split==null?'not yet checked':r.split.forMe/100,ads_against_member_usd:r.split==null?'not yet checked':r.split.againstMe/100,
  ads_naming_member_on_or_after_first_gift_usd:r.split==null?'not yet checked':r.adsNamed/100,
  ads_for_other_candidates:r.split==null?'not yet checked':r.split.others.filter(x=>x.side==='for').map(x=>sigWho(x)+' '+(x.amount/100).toFixed(2)).join('; '),
  ads_against_other_candidates:r.split==null?'not yet checked':r.split.others.filter(x=>x.side==='against').map(x=>sigWho(x)+' '+(x.amount/100).toFixed(2)).join('; '),
  committees_and_public_first_action_share:sigByCommittee(r).map(c=>c.name+' '+sigShare(c.shareBp)).join('; '),traced_documented_usd:r.ads?r.ads.documented/100:'',traced_up_to_usd:r.ads?r.ads.upTo/100:'',
  count_of_kinds_present:r.kinds,kinds_present:r.present.join(' '),kinds_not_yet_checked:[...r.off].join(' ')});
// The lead: the chain, then the traced range in words.
// The page's three figures, each a filed total or a count of rows; the line under them says what the filings do not show.
const sigNamedMembers=()=>sigRows().filter(r=>!r.candidate&&r.present.includes('funded_committee_ads')).length;
function sigStrip(){
  const ch=sigChain();
  return stats([entry('Public First Action to '+numberWord(ch.pfaN)+' committees',`<span data-strip="pfa">${compact(ch.pfa)}</span>`,'By the committees’ own filings'),
    entry('Ads those committees reported after that money reached them',`<span data-strip="after">${compact(ch.after)}</span>`,'In '+count(ch.afterRaces)+' races for seats in Congress'),
    entry('Serving members those ads name',`<span data-strip="named">${count(sigNamedMembers())}</span>`,'For or against them, on or after the first gift')],'sig-strip')+
    caption('Anthropic says it gave Public First Action '+compact(ch.stated)+'. The filings do not show how much of the committees’ money was Anthropic’s.');
}
function sigLead(){
  const t=sig.totals,ch=sigChain();
  const days=sig.chain.stated.map(r=>longDate(r.date)).join(' and ');
  return sigStrip()+`<div class="prose sig-lead"><p data-chain="stated">Anthropic says it gave Public First Action ${compact(ch.stated)} (its own statements of ${days}; no FEC filing shows this step).</p>
    <p data-chain="pfa">Public First Action gave ${compact(ch.pfa)} to ${numberWord(ch.pfaN)} committees (their filings).</p>
    <p data-chain="ads">Those committees reported ${compact(ch.after)} of ads in ${count(ch.afterRaces)} races for seats in Congress after Public First Action’s money reached them (for: ${compact(ch.afterFor)}; against: ${compact(ch.afterAgainst)}). Counting their ads from before the first gift too, they reported ${compact(ch.ads)} in ${count(ch.races)} races.</p>
    ${sig.chain.direct.map(d=>`<p data-chain="direct">Anthropic PBC’s one gift on file with the FEC went to a campaign, not to these committees. ${esc(sigTitle(d.name).replace(/ For /,' for ').replace(/\bU\.s\./,'U.S.'))} lists it in its report as “${esc(d.filedAs)}”, ${cash(d.amount)}, ${longDate(d.date)}, “${esc(d.described)}” (${esc(d.filing)}).</p>`).join('')}
    <p data-chain="condition">Anthropic states a condition on its gifts to Public First Action (${esc(sig.condition.who)}, ${longDate(sig.condition.date)}): “${esc(sig.condition.words)}” ${external(sig.condition.page,'Anthropic’s statement')}</p></div>`+
    prose(`The filings do not show how much of that money was Anthropic’s. Three readings follow. Each rests on its own assumption, and none is Anthropic’s money on record.`)+
    `<ul class="plain-list sig-range"><li data-range="documented"><strong>By filings alone: ${compact(t.documented)}.</strong> This assumes nothing beyond the filings. No filing connects a dollar from Anthropic to an ad.</li>
      <li data-range="proportional"><strong>In proportion: ${compact(t.low)} to ${compact(t.high)}.</strong> The low end assumes Anthropic gave two fifths of Public First Action’s money; the high end assumes half. Both assume each committee paid for its ads after the first gift from all it raised, in the same shares, and use the share the table below prints for each committee.</li>
      <li data-range="upto"><strong>At most: ${compact(t.upTo)}.</strong> This assumes every dollar a committee received from Public First Action was Anthropic’s and went into these ads, each committee capped at what it received.</li></ul>`+
    sigCommittees()+sigLeftOut();
}
// The seven committees: what each raised, what Public First Action gave it, that share, the first gift, its ads and how much ran after the gift.
function sigCommittees(){
  const cs=sig.committees.slice().sort((a,b)=>b.after-a.after||b.pfa-a.pfa),low=sig.committees.slice().sort((a,b)=>a.shareBp-b.shareBp)[0];
  const head=th('Committee','namecol')+th('Raised in the period','moneycol')+th('From Public First Action','moneycol')+th('Share','moneycol')+th('First gift')+th('Ads for','moneycol')+th('Ads against','moneycol')+th('On or after the first gift','moneycol');
  const body=cs.map(c=>`<tr data-committee="${esc(c.id)}"><th scope="row" class="namecol"><strong>${esc(sigTitle(c.name))}</strong><small>${esc(c.id)}</small></th>
    <td data-label="Raised in the period" class="moneycol">${cash(c.receipts)}<small>${sigDay(c.period.split('..')[0])} – ${sigDay(c.period.split('..')[1])}</small></td>
    <td data-label="From Public First Action" class="moneycol">${cash(c.pfa)}</td><td data-label="Share" class="moneycol" data-share="${c.shareBp}">${sigShare(c.shareBp)}</td>
    <td data-label="First gift">${sigDay(c.first)}</td><td data-label="Ads for" class="moneycol">${cash(c.forAds)}</td><td data-label="Ads against" class="moneycol">${cash(c.againstAds)}</td>
    <td data-label="On or after the first gift" class="moneycol">${cash(c.after)}</td></tr>`).join('');
  return band('The committees Public First Action paid')+table(head,body,'directory sig-committees')+
    note('Ads are those in races for seats in Congress, from the committees’ own reports. The share is what Public First Action gave the committee over all it raised in the period shown.')+cs.map(c=>sigSaid(c.id)).join('')+
    note(`The share matters. A committee raises its money from many donors, and the filings do not show which donors’ money paid for which ad. ${sigTitle(low.name)} received ${cash(low.pfa)} from Public First Action, ${sigShareWords(low.shareBp)} of what it raised. Its ads are not all Public First Action’s money.`);
}
// What was looked at and left out (not_counted.tsv).
function sigLeftOut(){
  const gifts=sig.notCounted.filter(r=>/anthropic/i.test(r.payer)&&!/anthropic/i.test(r.receiver));
  const ads=unique(sig.notCounted.filter(r=>r.receiver.startsWith('ads ')).map(r=>r.payer+'|'+r.receiver+'|'+r.amount)).map(k=>{const [payer,what,amount]=k.split('|');return {payer,what,amount:+amount};});
  const filed=r=>(r.reason.match(/"([^"]+)"/)||[])[1];
  return note('Looked at and left out. '+gifts.map(r=>`${sigTitle(r.receiver)} filed ${cash(r.amount)} from Anthropic on ${sigDay(r.date)}${filed(r)?` as “${filed(r)}”`:''}.`).join(' ')+
    ' A refund or a reimbursement is not a gift, so none of these is counted as a gift from Anthropic.'+
    ads.map(a=>` ${sigTitle(a.payer)}’s ${cash(a.amount)} of ads ${a.what.replace(/^ads /,'').replace(/(for|against) (.*)$/,(m,side,n)=>side+' '+sigName2(n))} are left out with it.`).join(''));
}
// The latest lobbyist's gift on file in the site's own rows.
const sigLobLast=()=>people.flatMap(m=>channelRows(m.items,'lobbyist').map(r=>r.date||'')).reduce((a,b)=>a>b?a:b,'');
function sigLimits(){
  const t=sig.totals,ads=sig.coverage.find(c=>c.kind==='funded_committee_ads');
  return band('Limits')+prose('A record is not an allegation. A gift from a person employed at Anthropic is that person’s own money, not the company’s. Committees that run ads act independently of the candidate. A date beside a date shows no motive.',
    `Lobbyists’ gifts here are from the receiving committees’ own FEC reports and run to ${longDate(sigLobLast())}. The lobbyists’ own reports of their gifts after ${longDate(t.lobThrough)} are not yet public, so no gift is checked against them after that date. Not on file yet: reports filed after the election, which are not read yet for any member; spending after the committees’ last reports on file, which end between ${longDate(t.adsThroughFirst)} and ${longDate(t.adsThroughLast)}. Employees’ gifts run to ${longDate(t.giftsThrough)} and AnthroPAC to ${longDate(t.pacThrough)}. For ${count(ads.noRace)} members the record holds no race in the period, and the ads cell says “None on file”.`,
    'The count of kinds is a plain count of the kinds present. It gives no weight to any kind.',
    `A document counts once, as the kind its own row gives it, whatever its address. A joint statement counts as a statement. A statement that is a joint letter the member signed counts as that letter: the same address once anything after “#” is dropped, or the letter’s own words with none of the member’s own. A release in which the member speaks about a letter stays a statement. Before this rule, ${wordCount(sigTwice().length,'member’s document','members’ documents')} (${wordCount(unique(sigTwice().map(x=>x.r.id)).length,'document')}) had been counted twice.`);
}
// The race for each seat: every race with ads that name a candidate other than the member whose seat it is, each candidate named.
function sigRaceTable(){
  const rows=sig.races.filter(x=>x.names!==x.member).slice().sort((a,b)=>sortText(a.race,b.race)||b.amount-a.amount);
  const head=th('Race and seat','namecol')+th('Candidate named')+th('Side')+th('Committee')+th('Ads','moneycol')+th('On or after the first gift','moneycol')+th('Before the first gift','moneycol');
  const body=rows.map(x=>{const host=byKey.get(x.member),own=x.names&&byKey.has(x.names);
    return `<tr data-seat-race="${esc(x.race)}|${esc(x.cid)}|${esc(x.candidate)}|${x.side}"><th scope="row" class="namecol"><strong>${esc(x.race)}</strong><small>Seat of ${host?anchor(mlink(host),esc(host.name),'textlink'):''}</small></th>
    <td data-label="Candidate named">${esc(sigWho(x))}${own?`<small>A serving member: these ads are on ${esc(byKey.get(x.names).name)}’s own row</small>`:x.names?'<small>A candidate who is not a serving member: own row above</small>':''}</td>
    <td data-label="Side">${x.side==='for'?'For':'Against'}</td><td data-label="Committee">${esc(sigTitle(x.committee))}</td><td data-label="Ads" class="moneycol">${cash(x.amount)}</td>
    <td data-label="On or after the first gift" class="moneycol">${cash(x.after)}</td><td data-label="Before the first gift" class="moneycol">${cash(x.amount-x.after)}</td></tr>`;}).join('');
  return band('The race for each seat: ads that name other candidates')+
    prose(`Ads by committees Public First Action paid that name a candidate other than the member whose seat the race is for. They are not that member’s own record. ${wordCount(unique(rows.map(x=>x.race)).length,'race')}, ${wordCount(unique(rows.map(x=>x.candidate)).length,'candidate')}.`)+
    table(head,body,'directory sig-seat-races');
}
// Members by party for each kind of record: a plain count, computed from the rows of the table above.
function sigParty(){
  const R=sigRows().filter(r=>!r.candidate),ps=['D','I','R'].filter(p=>R.some(r=>r.party===p));
  const head=th('Kind of record','namecol')+ps.map(p=>th(parties[p]||p,'moneycol')).join('')+th('All members','moneycol');
  const body=Object.entries(sigKinds).map(([k,label])=>{const has=R.filter(r=>r.present.includes(k));
    return `<tr data-party-kind="${k}"><th scope="row" class="namecol">${esc(label)}</th>${ps.map(p=>`<td data-label="${esc(parties[p]||p)}" class="moneycol" data-party="${p}" data-n="${has.filter(r=>r.party===p).length}">${count(has.filter(r=>r.party===p).length)}</td>`).join('')}<td data-label="All members" class="moneycol" data-n="${has.length}">${count(has.length)}</td></tr>`;}).join('')+
    `<tr data-party-kind="seats"><th scope="row" class="namecol">Seats</th>${ps.map(p=>`<td data-label="${esc(parties[p]||p)}" class="moneycol" data-n="${R.filter(r=>r.party===p).length}">${count(R.filter(r=>r.party===p).length)}</td>`).join('')}<td data-label="All members" class="moneycol" data-n="${R.length}">${count(R.length)}</td></tr>`;
  return band('Members by party for each kind of record')+table(head,body,'directory sig-party')+note('Serving members only. A member can have several kinds.');
}
const sigKindTabs=()=>tabs({'':'All kinds',...sigKinds},'kind',query.kind||'','kind-tabs');
function patternsPage(){
  setTitle('Money and actions');
  const field=Object.hasOwn(sigSorts,query.sort)?query.sort:'ads';
  const all=sigRows(),rows=sigSort(all.filter(sigFilter),field);
  const pag=pagination(rows.length,25);
  const head=sortable('Member','name','ads','namecol')+sortable('Ads naming the member','ads','ads','moneycol adscol')+sortable('Employees’ gifts','employee','ads')+sortable('Largest 30 days','burst','ads')+sortable('AnthroPAC','pac','ads')+
    sortable('Lobbyists’ gifts','lobbyist','ads')+sortable('Bills','bills','ads')+sortable('Statements','statements','ads')+
    sortable('Letters','letters','ads')+sortable('Former staff','staff','ads')+sortable('Kinds','kinds','ads');
  const body=pag.take(rows).map(r=>`<tr data-row="${esc(r.key)}"><th scope="row" class="namecol">${sigName(r)}</th>
    <td data-label="${esc(sigKinds.funded_committee_ads)}" class="moneycol adscol">${sigAdsCell(r)}</td>
    <td data-label="Employees’ gifts" class="moneycol">${sigCash(r,'employee')}${r.employee?`<small>${wordCount(r.people,'person','people')}</small>`:''}</td>
    <td data-label="Largest 30 days" class="moneycol">${r.burst?`<span data-fig="burst" data-v="${r.burst.usd}">${cash(r.burst.usd)}</span><small>${sigDay(r.burst.first)} – ${sigDay(r.burst.last)}</small>`:'—'}</td>
    <td data-label="AnthroPAC" class="moneycol">${sigCash(r,'pac')}</td><td data-label="Lobbyists’ gifts" class="moneycol">${sigCash(r,'lobbyist')}</td>
    <td data-label="Bills in lobbying reports" class="moneycol">${sigCount(r,'bills')}</td><td data-label="Statements naming Anthropic" class="moneycol">${sigCount(r,'statements')}</td>
    <td data-label="Joint letters" class="moneycol">${sigCount(r,'letters')}</td><td data-label="Former staff lobbying for Anthropic" class="moneycol">${sigCount(r,'staff')}</td>
    <td data-label="Count of kinds present" class="moneycol"><span data-fig="kinds" data-v="${r.kinds}">${r.kinds}</span></td></tr>`).join('');
  const any=hasFilters(['q','party','house','state','kind'])?resetLink():'';
  return container(headline('All members and '+numberWord(sig.candidates.length)+' candidates','Money and actions','',[shared()])+sigLead()+
    filterbar([filter('Find a member or state'),fchamber(),fparty(),fstate()])+sigKindTabs()+
    resultbar(rows.length,'of '+all.length+' members and candidates',any+resultOrder(sigSorts,field)+exportButton('money-and-actions',rows,sigCsv))+
    (rows.length?table(head,body,'directory staff-grid patterns-grid')+pag.html:noResults())+
    note('Default order: ads that name the member, on or after Public First Action’s first gift to the committee, then all ads in the race, then employees’ gifts. Ads that name another candidate are listed under that candidate’s name and never counted as the member’s own record. Every committee’s ads count the same, whatever its share. “'+sigNot+'” marks a kind the record has not checked for that person; it is never a zero. Open a member for the dated records.')+
    sigRaceTable()+sigParty()+
    band('Candidates who are not serving members')+sig.candidates.map(c=>sigBlock(sigOf(c.key),'h3')).join('')+
    sigLimits());
}
// The block under the header of every member page (and for each candidate on the page above).
function sigBlock(r,tag='h2'){
  if(!r)return '';
  const m=r.m,to=(q)=>m?mlink(m,q):href('patterns',{q:r.name});
  const lines=[];
  const line=(k,url,label,sub,value,raw)=>lines.push({k,raw,html:anchor(url,`<span><strong>${esc(label)}</strong><small>${sub}</small></span><b data-fig="${k}" data-v="${raw}">${value}</b>`)});
  if(r.employee>0)line('employee',to({view:'records',by:'employee'}),sigKinds.employee_gifts,wordCount(r.people,'person','people')+(m?'':' · '+sigDay(r.c.emp.first)+' – '+sigDay(r.c.emp.last)),cash(r.employee),r.employee);
  if(r.pac>0)line('pac',to({view:'records',by:'pac'}),sigKinds.anthropac,'Net of voids and refunds',cash(r.pac),r.pac);
  if(r.lobbyist>0)line('lobbyist',to({view:'records',by:'lobbyist'}),sigKinds.lobbyists,'Their own gifts',cash(r.lobbyist),r.lobbyist);
  const sp=r.split;
  if(sp&&sp.mine.length)line('ads',href('patterns',{q:r.name}),sigKinds.funded_committee_ads,'Naming '+esc(r.name)+' · For: '+cash(sp.forMe)+' · Against: '+cash(sp.againstMe)+' · On or after the first gift: '+cash(r.adsNamed)+(sp.forMe+sp.againstMe>r.adsNamed?' · Before it: '+cash(sp.forMe+sp.againstMe-r.adsNamed):''),cash(r.adsNamed),r.adsNamed);
  lines.sort((a,b)=>b.raw-a.raw);
  const counts=[];
  const cnt=(k,url,label,n,noun,plural)=>{if(n>0)counts.push(anchor(url,`<span><strong>${esc(label)}</strong><small>${wordCount(n,noun,plural)} on record</small></span><b data-fig="${k}" data-v="${n}">${count(n)}</b>`));};
  if(m){cnt('bills',mlink(m,{view:'bills'}),sigKinds.lobbied_bills,r.bills,'bill');cnt('statements',mlink(m,{view:'public'}),sigKinds.statements,r.statements,'statement');
    cnt('letters',mlink(m,{view:'public'}),sigKinds.letters,r.letters,'letter');cnt('staff',mlink(m,{view:'public'}),sigKinds.former_staff,r.staff,'person','people');}
  const absent=Object.keys(sigKinds).filter(k=>!r.present.includes(k));
  const none=absent.filter(k=>!r.off.has(k)),notYet=absent.filter(k=>r.off.has(k));
  let ads='';
  if(sp&&(sp.mine.length||sp.others.length)){
    const rows=[...sp.mine,...sp.others];
    const small=sigOnlySmall(r);
    const li=(x,who)=>`<li data-com="${esc(x.cid)}" data-names="${esc(x.names)}">${sigAdLine(x,who)} · ${esc(x.race)} · ${sigDay(x.first)}${x.last!==x.first?' – '+sigDay(x.last):''} · Committee Public First Action paid; share from Public First Action: ${sigShare(x.shareBp)}</li>`;
    ads=`<div class="sig-ads">`+(sp.mine.length?stamp('Ads that name '+r.name)+`<ul class="plain-list">${sp.mine.map(x=>li(x,r.name)).join('')}</ul>`:'')+
      (sp.others.length?stamp('The race for this seat · '+r.ads.race)+`<ul class="plain-list">${sp.others.map(x=>li(x,sigWho(x))).join('')}</ul>`+note('These ads name other candidates in the race. They are not '+esc(r.name)+'’s own record.'):'')+
      unique(rows.map(x=>x.cid)).map(sigSaid).join('')+
      (small?`<p class="sig-small" data-small="${esc(small.map(c=>c.id).join(' '))}">The only ads in this race by committees Public First Action paid are ${small.map(c=>esc(c.name)+'’s').join(' and ')}. Public First Action gave ${small.length===1?'that committee':'each of them'} less than a tenth of what it raised (${small.map(c=>sigShareWords(c.shareBp)).join(', ')}).</p>`:'')+
      note(`The filings do not show how much of this was Anthropic’s money. By filings alone: ${cash(r.ads.documented)}, assuming nothing beyond the filings. In proportion: ${cash(r.ads.low)} to ${cash(r.ads.high)}, assuming Anthropic gave two fifths (low end) or half (high end) of Public First Action’s money and each committee paid for its ads after the first gift from all it raised, in the same shares. At most: ${cash(r.ads.upTo)}, assuming every dollar a committee received from Public First Action was Anthropic’s and went into this race. The range is for all ads in ${esc(r.ads.race)}. None of these is Anthropic’s money on record. Committees’ reports on file run to ${sigDay(r.ads.through)}.`)+'</div>';
  }
  let burst='';
  if(r.burst){
    const acts=m?sigActs(m):[],near=sigBefore(acts,r.burst.first),later=sigAfter(acts,r.burst.last);
    const list=(xs,when,day)=>xs.length?`<p data-acts="${when}" data-n="${xs.length}">${capital(wordCount(xs.length,'dated act'))} on record in the 90 days ${when} ${sigDay(day)}:</p><ul class="plain-list">${xs.map(a=>`<li>${sigDay(a.date)} · ${anchor(a.url,esc(a.text),'textlink')}</li>`).join('')}</ul>`:`<p data-acts="${when}" data-n="0">No dated act on record falls in the 90 days ${when} ${sigDay(day)}.</p>`;
    burst=`<div class="sig-burst">${stamp('Largest 30 days of employees’ gifts')}<p><b data-fig="burst" data-v="${r.burst.usd}">${cash(r.burst.usd)}</b>, ${sigDay(r.burst.first)} – ${sigDay(r.burst.last)}.</p>`+
      (m?list(near,'before',r.burst.first)+list(later,'after',r.burst.last)+
        note(`${capital(wordCount(acts.length,'dated act'))} on record in all (bills sponsored or cosponsored, statements, joint letters). Acts are on file through ${sigDay(sigActsThrough())}. A date beside a date shows no motive.`)
        :note('The acts of a candidate are not yet checked.'))+'</div>';
  }
  return `<section class="sig-block" data-block="${esc(r.key)}">${m?'':stamp(r.name+' · Candidate, not a serving member')}<div class="band"><${tag}>${m?'':esc(r.name)+': '}${m?'Money':'money'} and actions on record</${tag}>${link('patterns','All members','textlink',{q:r.name})}${m?link('kinds','Records in full','textlink',{q:m.name}):''}</div>
    ${sigStory(r)?note(sigCards(r)+': the cards posted on X about '+esc(r.name)+', beside what the record gives today.'):''}
    ${lines.length||counts.length?`<div class="line-list">${lines.map(x=>x.html).join('')}${counts.join('')}</div>`:''}${ads}${burst}
    ${none.length?note('None on file: '+none.map(k=>sigKinds[k]).join(', ')+'.'):''}${notYet.length?note(sigNot+': '+notYet.map(k=>sigKinds[k]).join(', ')+'.'):''}
    ${caption('A record is not an allegation. An employee’s gift is that person’s own money. Committees’ ads are independent of the candidate.')}</section>`;
}
const patternsBlock=m=>sigBlock(sigOf(m.key));
// Methodology and Data page parts.
const patternsMethods=()=>[['patterns','Money and actions',prose(
  'The Money and actions page counts, for each member, eight kinds: employees’ gifts, AnthroPAC gifts and lobbyists’ own gifts (net, as on the member page); bills that the member sponsored or cosponsored and that a lobbying report for Anthropic names; statements that name Anthropic; joint letters the member signed; former staff now registered to lobby for Anthropic; and ads that name the member, for or against, by committees Public First Action paid, on or after its first gift to the committee. Ads that name another candidate in the race for the member’s seat are shown as the race for that seat, never as the member’s own record. A document counts once, as the kind its own row gives it. The count of kinds is a plain count.',
  'The largest 30 days is the highest net sum of employees’ gifts dated within any 30 days, from the member’s contribution records. The acts shown beside it are the member’s dated bills, statements and letters in the 90 days before it and in the 90 days after it, each with its count, and the number of dated acts in all.',
  'The chain and the ads come from the committees’ own FEC filings, read in a separate measurement and pinned in the site’s sources. Anthropic’s gifts to Public First Action come from its own statements; Public First Action files no FEC report. Each committee’s share is what Public First Action gave it over all it raised in the period read; the page shows its ads on or after the first gift and before it. Anthropic says it gave Public First Action '+compact(sig.totals.stated)+'; no filing shows that step. The traced range gives what filings alone show, a proportional reading and an “up to” figure, each with its assumption. Payments looked at and left out, such as a vendor refund, are listed on the page. A kind the record has not checked for a person reads “'+sigNot+'”, never zero.')+links([link('patterns','Money and actions','textlink')])]];
function patternsSheets(sheet){
  return band('Money and actions')+
    sheet('Money and actions','One row a member or candidate: each kind’s figure, the largest 30 days and the ads in the race.','money-and-actions',sigRows(),sigCsv)+
    sheet('Chain of payments','Anthropic to Public First Action (its statements) and Public First Action to committees (their filings).','signals-chain',[...sig.chain.stated.map(r=>({step:'Anthropic to Public First Action',date:r.date,amount_usd:r.amount/100,source:r.source})),...sig.chain.gave.map(r=>({step:'Public First Action to '+r.name,committee_id:r.id,amount_usd:r.amount/100,lines:r.lines}))])+
    sheet('Ads in races','Each committee, race, candidate and side, with the traced range.','signals-races',sig.races,r=>({race:r.race,member_key:r.member,committee_id:r.cid,committee:r.committee,paid_by:r.via==='pfa'?'Public First Action':'Anthropic',candidate:r.candidate,side:r.side,amount_usd:r.amount/100,documented_usd:r.documented/100,proportional_low_usd:r.low/100,proportional_high_usd:r.high/100,up_to_usd:r.upTo/100,on_or_after_first_gift_usd:r.after/100,first:r.first,last:r.last,reports_through:r.through}))+
    sheet('Committees Public First Action paid','Each committee: what it raised, what Public First Action gave it, the share, the first gift and its ads.','signals-committees',sig.committees,c=>({committee:c.name,committee_id:c.id,receipts_period:c.period,raised_usd:c.receipts/100,from_public_first_action_usd:c.pfa/100,share_pct:c.share,first_gift:c.first,ads_for_usd:c.forAds/100,ads_against_usd:c.againstAds/100,ads_on_or_after_first_gift_usd:c.after/100,ads_before_first_gift_usd:c.before/100}))+
    sheet('Coverage by kind','For each kind, how many members the record answers for.','signals-coverage',sig.coverage,r=>({kind:r.kind,members_with_answer:r.answer,members_present:r.present,members_no_race:r.noRace}));
}
