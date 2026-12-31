'use strict';
// Missing under an index.html kept from before this edition (rows.js, first lines)
if(!window.ledgerFirst){const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./rows.js',false);ask.send();script.textContent=ask.responseText;document.head.append(script);}
// The same for a core.js kept from before (core.js, first lines)
if(typeof menuOf==='undefined'&&document.querySelector?.('script[src^="./core.js"]'))try{const n=+(sessionStorage.getItem('asked-anew')||0);if(n<2){sessionStorage.setItem('asked-anew',String(n+1));n?location.replace('./?new='+Date.now().toString(36)+location.hash):location.reload();}}catch{}
const brand=()=>`<a class="brand" href="#/" aria-label="Frontier Ledger home"><img width="34" height="34" src="${localAsset('mark.svg')}" alt=""><span>Frontier Ledger</span></a>`;
// The top bar holds the eight subjects and About (subjects.js), in their order (DESIGN.md). Clicking a subject opens its page. An entry
// with tabs has a panel with exactly those tabs: on a desktop it opens while the item is pointed at or focused; on a phone the button beside
// the name opens it in place. The footer draws the subjects and the record pages.
const sectionPanel=s=>`<div class="nav-panel" id="nav-${s.key||s.path}" tabindex="-1">${s.tabs.map(t=>`<a href="${esc(href(t.path))}"${tabHere(t)&&(!menuOf()||menuOf().key===s.key)?' aria-current="page"':''}><strong>${esc(t.label)}</strong><small>${esc(t.line())}</small></a>`).join('')}</div>`;
function sectionItem(s){
  const here=s.key?menuOf()?.key===s.key:sectionOf()===s, mark=here?(s.tabs?' aria-current="true"':' aria-current="page"'):'';
  // About has no page of its own: its name opens How this is made
  const top=`<a class="nav-top" href="${esc(href(s.path||s.tabs[0].path))}"${mark}>${esc(s.label)}</a>`;
  if(!s.tabs)return top;
  return `<div class="nav-item${here?' current':''}">${top}<button class="nav-open" type="button" data-action="section" aria-expanded="false" aria-controls="nav-${s.key||s.path}" aria-label="${esc(s.label)} pages">${icon('down',16)}</button>${sectionPanel(s)}</div>`;
}
// The scope switch: two links at the top left, above the wordmark's row; each opens its scope's front page.
function scopeSwitch(){
  if(!SCOPES_ON)return '';
  const here=pageScope(page,siteScope);
  return `<nav class="wrap scope-switch" aria-label="Scope of the site">${Object.entries(scopes).map(([k,s])=>`<a href="${esc(href(s.home))}"${k===here?' aria-current="true"':''}>${esc(s.label)}</a>`).join('')}</nav>`;
}
// the marked page of a row that moves sideways (sectionTabs) stands in view
function showTab(){const row=$('.section-tabs'),a=row?.querySelector('[aria-current]');if(a)row.scrollLeft=a.offsetLeft-row.offsetLeft-row.clientWidth/3;}
function siteHeader(){
  return `${scopeSwitch()}<div class="wrap nav-wrap">${brand()}<nav aria-label="Main navigation" id="topnav">
  ${navSections().map(sectionItem).join('')}<div class="phone-links">${activeLink('analysis','All findings',page==='analysis'&&!param)}</div></nav>
  <div class="nav-actions"><button class="icon-btn" title="Search (/)" aria-label="Search all records" data-action="search">${icon('search',21)}</button>
  ${anchor(href('analysis'),'All findings','btn primary')}
  <button class="icon-btn menu-btn" aria-label="Toggle menu" aria-controls="topnav" aria-expanded="false" data-action="menu">${icon('menu',23)}</button></div></div>`;
}
function siteFooter(){
  const column=(m,head)=>`<div class="footer-col">${head}${m.tabs.map(t=>link(t.path,t.label)).join('')}</div>`;
  return `<div class="wrap"><div class="footer-main footer-sections"><div>${brand()}<p>Public records on the money, the people and the rules around frontier AI.</p>
    <p>${link('analysis','All findings','textlink')} · ${link('data','Download the data','textlink')}</p></div>
    ${navSections().map(m=>column(m,m.key==='about'?stamp(m.label):link(m.path,m.label,'eyebrow'))).join('')}</div>
    <div class="footer-note"><span>Built from public disclosures. A contribution alone cannot establish influence. ${link('updates','What was added and corrected','textlink')}</span><button class="textlink" data-action="top">Back to top</button></div></div>`;
}
function spark(key){
  if(key==='reach'){
    const spots=chamberSpots(people.length);
    return `<svg viewBox="0 0 188 98" aria-hidden="true">${spots.map(({a,r},i)=>`<circle cx="${(94-r*Math.cos(a*Math.PI)).toFixed(1)}" cy="${(95-r*Math.sin(a*Math.PI)).toFixed(1)}" r="1.94" fill="${i<totalCovered?'currentColor':'#ccd0cd'}"/>`).join('')}</svg>`;
  }
  return sparkBars(sparkMonths(key));
}
// Monthly net amounts of one channel, Jan–Nov 2026.
const sparkMonths=key=>{const base=groups.get(key);return Array.from({length:11},(_,i)=>'2026-'+String(i+1).padStart(2,'0')).map(month=>sum(base.filter(r=>r.date.startsWith(month))));};
// The tiny bar graph: one bar a period, the tallest full, a zero a faint stub. With words, it is an image with that text alternative.
function sparkBars(hits,alt=''){
  const high=Math.max(...hits),low=Math.min(0,...hits);
  const h=n=>high===low?0:Math.abs(n)*40/(high-low);
  const zero=43-h(low),step=hits.length<=11?8:88/hits.length,w=step*5.15/8,off=hits.length>=11?2:(91-((hits.length-1)*step+w))/2;
  const head=alt?`role="img" aria-label="${esc(alt)}"><title>${esc(alt)}</title>`:'aria-hidden="true">';
  return `<svg viewBox="0 0 91 48" ${head}${hits.map((n,i)=>`<rect x="${+(off+i*step).toFixed(2)}" y="${n<0?zero+1:zero-Math.max(h(n),1.5)}" width="${+w.toFixed(2)}" height="${Math.max(h(n),1.5)}" fill="currentColor" opacity="${n===0?.18:n===high?1:.67}" rx=".7"/>`).join('')}</svg>`;
}
function homeMetrics(){
  const items=[...channelOrder,'reach'].map(k=>{
    const countMembers=k==='reach';
    const number=countMembers?`${totalCovered}<span> / ${people.length}</span>`:compact(totalsAll[k]);
    const title=countMembers?'Members reached':fullChan[k];
    const url=countMembers?href('members',{by:'any'}):href('ledger',{by:k});
    const alt=countMembers?totalCovered+' of '+people.length+' with a positive net amount in at least one category':cash(totalsAll[k])+' · '+fmtSourceDate(k)+'. Bars show monthly net amounts, Jan–Nov 2026.';
    return `<a href="${url}" class="metric ${k}" title="${alt}"><div><strong>${number}</strong><span>${title}</span></div>${spark(k)}</a>`;
  }).join('');
  return `<section class="wrap home-metrics" aria-label="Funding totals and reach">${items}</section>`;
}
const stateLayout=[
['ME',11,0],['VT',9,1],['NH',10,1],['WA',0,2],['ID',1,2],['MT',2,2],['ND',3,2],['MN',4,2],['WI',5,2],['MI',7,2],['NY',9,2],['MA',10,2],['RI',11,2],
['OR',0,3],['NV',1,3],['WY',2,3],['SD',3,3],['IA',4,3],['IL',5,3],['IN',6,3],['OH',7,3],['PA',8,3],['NJ',9,3],['CT',10,3],
['CA',0,4],['UT',1,4],['CO',2,4],['NE',3,4],['MO',4,4],['KY',6,4],['WV',7,4],['VA',8,4],['MD',9,4],['DE',10,4],
['AZ',1,5],['NM',2,5],['KS',3,5],['AR',4,5],['TN',5,5],['NC',7,5],['SC',8,5],
['OK',3,6],['LA',4,6],['MS',5,6],['AL',6,6],['GA',7,6],['AK',0,7],['HI',1,7],['TX',3,7],['FL',8,7]];
function stateChart(){
  const c=channel('employee','map');
  const states=groupBy(people,'state');
  const details=descending(Array.from(states,([s,group])=>({name:stateNames[s],state:s,sub:nActive(group,c)+' of '+group.length+' members',n:sum(group,m=>m.totals[c]),href:href('members',{state:s,sort:c})})),d=>d.n);
  const map=indexBy(details,'state');
  const colors=[0,1,2,3,4,5].map(i=>`var(--step-${i})`);
  const tiles=stateLayout.map(([s,x,y])=>{
    const a=map.get(s),i=Math.ceil(5*Math.sqrt(a.n/details[0].n));
    const desc=a.name+' · '+cash(a.n)+' · '+a.sub;
    return `<a class="tile" title="${esc(desc)}" aria-label="${esc(desc)}" style="grid-column:${x+1};grid-row:${y+1};background:${colors[i]};color:${i>=4?'white':'var(--ink)'}" href="${a.href}" data-state="${s}" data-desc="${esc(desc)}">${s}</a>`;
  }).join('');
  return `<section class="state-area">${tabSection('Funding by state',tabs(chan,'map',c))}
    <div class="state-panel"><div><div class="tilemap" aria-label="States by net contribution amount">${tiles}</div>
    <div class="color-key"><span>$0</span>${colors.map(f=>`<i style="background:${f}"></i>`).join('')}<span>${compact(details[0].n)}</span></div>
    <p role="status" class="map-detail">Select a state to see its members.</p></div>
    <div>${stamp('Top states')+rankRows(details.slice(0,5),{c,numbered:true})}</div></div>
    ${note('Grouped by each member’s state, regardless of where the donor lives. Color shows the relative size of the state total on a square-root scale. '+channelNotes[c])}</section>`;
}
function overviewPage(){
  setTitle('Anthropic & Congress');
  const c=channel();
  const mainList=ranking(people,c).slice(0,5);
  return `<section class="hero"><div class="wrap hero-main">
    <div class="hero-content"><div class="eyebrow kicker"><span></span>Gifts to members of Congress</div>
      <h1>Anthropic<br><em>&amp;</em> Congress</h1>
      <p>Trace contributions from Anthropic employees, its PAC and its lobbyists to members of the U.S. Congress.</p>
      <button class="search-open" data-action="search">${icon('search',22)}<span>Search people, committees and organizations</span><kbd>/</kbd></button>
    </div>
    <div class="hero-image"><img alt="" src="${localAsset('capitol.webp')}" width="1536" height="1024" fetchpriority="high"></div>
    </div></section>
    <div class="wrap section-wrap">${sectionTabs()}</div>
    ${homeMetrics()}
    <div class="wrap front">
      <div class="snapshot"><span>119th Congress · Nov 26, 2026 roster</span><span>Oct 2022 – Nov 2026 · ${link('methodology','Coverage by source','textlink')}</span></div>
      <div class="lead-columns">
        <section class="home-top">${band('Top recipients',link('members','All members','textlink',{sort:c}))}
        ${tabs(chan,'by',c,'source-tabs')+topList(mainList,c)}
        ${note(fullChan[c]+' · '+fmtSourceDate(c)+'. '+(c==='employee'?'Includes joint fundraising shares, net of documented refunds.':c==='pac'?'Net of voids on the PAC’s own reports.':'Personal contributions by named lobbyists.'))}</section>
        <section class="home-stories">${band('Featured analysis',link('analysis','All findings','textlink'))}
          ${['hearing','timing','evaluators'].map(s=>featureLink(s)).join('')}</section>
      </div>
      <section class="home-orgs">${band('Organizations in focus',link('organizations','All organizations','textlink'))}
      ${orgStrip(['anthropic','nvidia','public-first-action','tarbell','coefficient','metr'])}</section>
      ${stateChart()}
      <section class="go-deeper">${band('Explore the records')}<div class="deep-links">
        ${[['ledger','receipt','Contributions',wordCount(gifts.length,'record')],['bills','book','AI bills',wordCount(laws.length,'bill')+' since 2013'],['statements','users','Statements',wordCount(speakers,'member')+' on Anthropic'],['outside','bars','Other money','Super PACs and more']].map(([url,i,title,sub])=>anchor(href(url),icon(i,25)+`<strong>${title}</strong><small>${sub}</small>`)).join('')}
      </div></section>
    </div>`;
}

const licenseLinks=()=>links([external('https://github.com/unitedstates/images','Images of Congress'),external('https://github.com/unitedstates/congress-legislators','Congress Legislators'),external(localAsset('inter-license.txt'),'Inter license'),external(localAsset('newsreader-license.txt'),'Newsreader license')]);
const sourceRepositories=()=>links([external(studyRoot+'/tree/'+sources.study,'Congress contribution study'),external(networkRoot+'/tree/'+sources.pack,'Wider network study')]);
const returnChecks=(()=>{
  const facts=data.main.returnChecks;
  const {tables,disclosure:ld,returns:refunds,actblue:ab,nominee,bills,source}=facts;
  const table=name=>tables.find(t=>t.name===name);
  const rowId=(t,r)=>t.keys.map(k=>r[k]).join('|');
  const cache=new Map();
  const all=t=>{
    if(t.cells.held)return standIn(t.cells.held.names,t.cells.length,t.columns.map(c=>c[0]),['methodology_url','entry_url'],()=>all(t));
    if(!cache.has(t))cache.set(t,t.cells.map(v=>{
      const r=Object.fromEntries(v.map((value,i)=>[t.columns[i][0],value]));
      r.methodology_url=source.methodology_url;
      r.entry_url=source.methodology_url.split('#')[0]+href('methodology',{check:t.name,entry:rowId(t,r)});
      return r;
    }));
    return cache.get(t);
  };
  const parts=s=>s?s.split('|'):[];
  const money=s=>s?cash(Math.round(Number(s)*100)):'';
  const when=d=>d?date(d):'';
  const filing=(id,caption)=>external('https://docquery.fec.gov/dcdev/posted/'+id+'.fec',caption||'FEC '+id);
  const gift=(number,label)=>link('gift/'+number,label||'Gift '+number,'textlink');
  const record=(k,label='Member entry')=>k?link('ledger',label,'textlink',{record:k}):'';
  const back=(label='How returns were checked')=>link('methodology',label,'textlink',{section:'returns'});
  const view=(name,label,ref='',extra={})=>link('methodology',label||table(name).title,'textlink',{check:name,ref,...extra});
  const explain=(label,html)=>'<details class="return-notes"><summary>'+esc(label)+'</summary>'+html+'</details>';
  const sequence=(...rows)=>rows.filter(Boolean).map(x=>'<div>'+x+'</div>').join('');
  const labeled=(s,v)=>v?'<span class="return-label">'+esc(s)+'</span> '+v:'';
  const strong=s=>'<strong>'+esc(s)+'</strong>';
  const scope=()=>'The filing archive runs through '+longDate(source.archive_through)+'. Coverage ends with each report period. Later filings, unitemized payments and different identifiers can escape the comparison.';
  function section(){
    const hit=all(table('actblue-checks')).find(x=>x.gift_lines===nominee.number);
    return prose(
      'The records checked support no further deduction from member totals. The initial receipt search left '+view('ld-checks',count(ld.allocations)+' lobbyist allocations')+' from '+count(ld.items)+' LD-203 items without a confirmed committee ID. A disclosure can honor a member while naming a different payee. A memo or pooled transfer can describe money already counted.',
      'For '+view('refund-checks',count(refunds.questions)+' committee returns')+', receipts less returns agree with the ledger in all '+view('refund-pools',count(refunds.accounts)+' donor and committee balances')+'. The exact receipt remains open for '+count(refunds.open_count)+' returns. For Pappas and Magaziner the choice affects dates. Both Carter receipts have the same date.',
      'Of '+view('actblue-checks',count(ab.receipts)+' ActBlue receipt IDs')+' checked from '+longDate(ab.first)+' through '+longDate(ab.last)+', '+count(ab.matched)+' matched a return by suffix. The federal study already subtracts '+count(ab.offsets)+' of them. It still includes '+gift(nominee.number,'Matt Gallivan’s '+cash(nominee.cents)+' Alaska nominee gift')+'. '+external(hit.return_url,'ActBlue reported the return')+' on '+longDate(nominee.date)+'. The gift falls outside member totals.',
      'An ID search alone can miss a return. '+gift(bills.number,'New Democrat Coalition Action Fund')+' reported '+cash(bills.kept)+' from Steven Bills on both '+longDate(bills.first.date)+' and '+longDate(bills.second.date)+'. The federal study prints the June date. The June return points to the June gift, leaving April as the better-supported date for the one gift retained.'
    )+links([view('ld-evidence'),view('refund-lines'),view('conduit-periods')])+
      explain('Scope, amendments and existing credits',prose(scope(),coverage(),credits(),supplements()))+
      explain('How the ActBlue comparison works',prose(actblueRule(),actblueMatches(),paired(),billsRule()));
  }
  function coverage(){
    return 'The '+count(ld.early)+' allocations from 2023 and 2024 cover '+count(ld.subjects)+' committees. Their selected reports cover the relevant dates through December 31, 2024. Later coverage varies by committee. '+Object.entries(ld.coverage).map(([k,v])=>count(v)+' through '+longDate(k)).join(', ')+'. For the earlier intermediary reports, '+count(ab.name_only)+' of '+count(ab.prior_reports)+' checks used names alone. '+view('conduit-periods','See the exact reporting periods')+'.';
  }
  function supplements(){
    const files=facts.supplement, get=(c,tag)=>files.filter(v=>v.committee===c&&v.form===tag);
    const refs=group=>group.map(v=>external(v.url,date(v.received)+' · '+v.url.split('/').pop().split('.')[0])).join(', ');
    return 'Targeted checks also include Hurd’s 2026 amendments ('+refs(get('C00848333','F3'))+'), a request and reply for Pappas ('+refs(files.filter(v=>v.committee==='C00660464'))+') and requests for Rutherford ('+refs(get('C00615294','FRQ'))+'). Those documents do not extend coverage for other committees.';
  }
  function credits(){
    const existing=facts.existing.map(v=>record(v.key,fmtReported(v.person)+' for '+v.member)+' ('+external(v.url,cash(v.amount)+' returned, filing '+v.filing+' line '+v.line)+')');
    return 'The ledger already nets the partial returns for '+existing.slice(0,2).join(' and ')+'. A separate negative entry covers '+existing[2]+'. These three examples fall outside the selected LD-203 allocations.';
  }
  function actblueRule(){
    return 'The federal gift study cites '+count(ab.receipts)+' ActBlue receipt IDs on '+count(ab.gifts)+' lines. The member series cites '+count(ab.member_receipts)+' of those IDs on '+count(ab.member_references)+' positive entries. The sets overlap. '+count(ab.earlier_member_files)+' member references cite earlier reports. The same receipts appear on amendments. Across '+count(ab.report_count)+' ActBlue reports from '+longDate(ab.first)+' through '+longDate(ab.last)+', the comparison used '+count(ab.refunds)+' individual refund entries on Schedule B lines 20 or 28 and '+count(ab.negatives)+' negative individual entries on Schedule A. It excludes memo lines. A shared suffix, giver and amount support a link. A different identifier can prevent a match.';
  }
  function actblueMatches(){
    return all(table('actblue-checks')).filter(x=>x.return_transaction).map(x=>{
      const who=gift(x.gift_lines,fmtReported(x.filed_name)), amount=external(x.return_url,money(x.returned_usd)+' returned');
      const treated=x.gift_offset?'The study deducts it at '+gift(x.gift_offset,'line '+x.gift_offset)+(x.member_offset?' and the '+record(x.member_offset,'member ledger')+' does too':'')+'.':'The nominee receipt remains in the federal study and outside the member ledger.';
      return who+' had '+amount+' on '+longDate(x.return_date)+'. '+treated;
    }).join(' ');
  }
  function paired(){
    return facts.cases.map(x=>filing(x.filing,x.committee)+' had two ActBlue receipts of '+money(x.amount)+' each. The return '+esc(x.returned)+' matches one. The other, '+esc(x.receipt)+', agrees with the '+filing(x.recipient_file,'committee’s receipt on line '+x.recipient_line)+'.').join(' ');
  }
  function billsRule(){
    return 'For '+gift(bills.number,'Bills’s separate PAC gift')+', the study cites a PAC receipt. The '+external(bills.first.url,'April 30 receipt')+' and the '+external(bills.second.url,'June 15 receipt')+' have different IDs. The '+external(bills.conduit.url,'June 26 ActBlue return')+' shares the June receipt’s ActBlue suffix. The '+external(bills.adjustment.url,'June 29 PAC return')+' refers to June 22, the date of the PAC’s ActBlue memo. The PAC gives no original receipt ID. Two receipts and one return leave '+cash(bills.kept)+' in this account. The study displays June 15.';
  }
  const laterNote=()=>'Of the '+count(ld.later)+' later allocations, '+count(ld.qualified)+' have support from an intermediary despite conflicting details on the recipient report. '+count(ld.later_open)+' still lack a clear link to a specific receipt. The disclosure dates and amounts remain as filed.';
  const returnNote=()=>'For '+count(refunds.decisions['Election match'])+' returns the election, name, ZIP and amount point to a receipt already left out. One return covers two general-election receipts. One committee marked a receipt as refunded. Another reported a later, separate receipt. The remaining cases show both possible assignments.';
  const groupNote=name=>{
    if(name.startsWith('ld-')){
      const er=ld.earlier_results;
      return 'The '+count(ld.allocations)+' allocations total '+cash(ld.allocated)+' on disclosures dated '+longDate(ld.first)+' through '+longDate(ld.last)+'. The original items did not supply an FEC committee ID for this comparison. Use the payee as filed. The credited member can be an honoree. Only the assigned share enters the member ledger. '+
        'For the '+count(ld.early)+' earlier allocations, '+count(er['Receipt date and amount agree'])+' receipts agree on date and amount. In '+count(er['Earmark date and amount agree'])+' more, the earmark agrees while the receipt date differs. '+count(er['Date unresolved'])+' dates and '+count(er['Amounts differ'])+' amounts remain unresolved. Individual receipts remain unidentified for Alabama First PAC and one Kaine disclosure.';
    }
    if(name.startsWith('refund-'))return 'The '+count(refunds.questions)+' returns dated '+longDate(refunds.first)+' through '+longDate(refunds.last)+' include '+count(refunds.employees)+' in the employee comparison and one in the lobbyist comparison. None gives a direct receipt reference. Election codes, amounts, dates, donor details and memos help distinguish the entries. The ledger keeps only receipts left after returns. For '+count(refunds.open_count)+' open assignments, the other possible choice gives the same balance. It changes the dates for '+count(refunds.date_sensitive)+'.';
    return actblueRule();
  };
  const intros={
    'ld-checks':'Compare each lobbyist’s disclosure with the receipts and intermediary records. A member named as honoree may have received no direct payment.',
    'ld-evidence':'A filing can help check several disclosures. Each row links to the study allocation it helps check. The same payment may appear more than once.',
    'refund-checks':'Compare each return with the receipts that could explain it. Two different receipts can leave the same balance.',
    'refund-pools':'Add receipts and subtract returns once per donor and committee. The final column shows what the member ledger counts.',
    'refund-lines':'Only receipts and returns affect the balance. The other entries help distinguish separate transactions.',
    'actblue-checks':'Compare the ActBlue receipt IDs in the federal study with the returns on file. The member ledger overlaps with this set.',
    'conduit-periods':'See the dates and scope of each report checked. A blank count means the check did not measure that field.'
  };
  const checks={
    'ld-checks':['Disclosure','Compared filing','What the records support'],
    'ld-evidence':['Filing entry','Amount and date','Purpose and context'],
    'refund-checks':['Committee return','Receipt comparison','What the records support'],
    'refund-pools':['Donor and committee','Filing balance','Member ledger'],
    'refund-lines':['Filing entry','Amount and date','Role in the balance'],
    'actblue-checks':['ActBlue receipt','Study entries','Return comparison'],
    'conduit-periods':['Report','Period covered','Individual lines checked']
  };
  function period(r){
    return labeled('Coverage',date(r.period_start)+' – '+date(r.period_end));
  }
  function files(r){
    return explain('Reports and coverage',sequence(period(r),esc(r.period_note||''),splitFiles(r.report_numbers)));
  }
  const splitFiles=s=>parts(s).map(f=>filing(f,f)).join(' · ');
  const lines=(pk,s)=>parts(s).map(k=>view('refund-lines',k.split('/').pop(),pk,{q:k.split('/').pop()})).join(', ');
  const ledgerKeys=s=>parts(s).map((k,i)=>record(k,'Member entry'+(parts(s).length>1?' '+(i+1):''))).join(' · ');
  function entry(r){
    const label='FEC '+r.filing+(r.line?' · line '+r.line:'');
    return sequence(external(r.filing_url,label),esc(r.transaction),[r.schedule,r.election].filter(Boolean).map(esc).join(' · '),
      esc(r.committee_id),r.image_url?external(r.image_url,'Filing image'):'');
  }
  function filed(r){
    return sequence(strong(money(r.amount_usd)),when(r.date),esc(r.filed_name),r.employer?labeled('Employer',esc(r.employer)):'',
      r.occupation?labeled('Occupation',esc(r.occupation)):'');
  }
  const context=r=>sequence(labeled('Purpose',esc(r.purpose)),labeled('Memo',esc(r.memo)),labeled('Reference',esc(r.reference)));
  const comparisonLink=key=>{
    const x=all(table('ld-checks')).find(v=>v.record_key===key);
    return view('ld-checks','Compare with study entry · '+x.member+' · '+date(x.disclosure_date)+' · Item '+x.item_position,key);
  };
  function cells(name,r){
    switch(name){
      case 'ld-checks':
        return [
          sequence(strong(r.lobbyist),labeled('Firm',esc(r.registrant)),labeled('Payee',esc(r.payee)),labeled('Honoree',esc(r.honoree)||'None printed'),
            external(ldaView(r.disclosure_url),'LD-203 item '+r.item_position)+' · '+when(r.disclosure_date),labeled('Disclosed',money(r.disclosed_usd)),
            labeled('Study allocation',record(r.record_key,r.member)+' · '+money(r.allocated_usd)),external(r.study_url,'Study entry')),
          sequence(strong(r.receipt_result),labeled('Receipt',r.receipt_date?when(r.receipt_date)+' · '+money(r.receipt_usd):'Unidentified'),
            labeled('Earmark',when(r.earmark_date)),labeled('In description',when(r.description_date)),
            labeled('Intermediary memo',when(r.memo_date)),labeled('Attribution',parts(r.attribution_dates).map(v=>date(v)).join(', ')),
            labeled('Examined',parts(r.examined_ids).map(id=>external(fecCommittee(id),id)).join(', ')),external(r.primary_url,'FEC report'),
            view('ld-evidence','Compare '+wordCount(+r.comparison_count,'entry','entries'),r.record_key)),
          sequence(esc(r.receipt_note),esc(r.identity_note),esc(r.return_note),files(r))];
      case 'ld-evidence':
        return [entry(r),filed(r),sequence(strong(r.role),context(r),esc(r.detail),
          r.filing!==r.selected_filing?filing(r.selected_filing,'Selected report '+r.selected_filing):'',
          comparisonLink(r.record_key))];
      case 'refund-checks':
        return [sequence(strong(r.member),esc(r.source)+' · '+esc(r.filed_name),money(r.returned_usd)+' · '+when(r.return_date),entry(r)),
          sequence(strong(r.finding),labeled('Compared receipts',lines(r.pool_key,r.candidate_lines)),
            labeled('Study keeps',parts(r.study_dates).map(d=>date(d)).join(' and ')),
            labeled('Alternative keeps',parts(r.alternative_dates).map(d=>date(d)).join(' and ')),
            view('refund-lines','Inspect the entries',r.pool_key)),
          sequence(esc(r.explanation),period(r),view('refund-pools','Check the balance',r.pool_key))];
      case 'refund-pools':
        return [sequence(strong(r.contributor),esc(r.source)+' · '+esc(r.member),esc(r.committee_id),files(r)),
          sequence(labeled('Receipts',money(r.receipts_usd)+' on '+wordCount(+r.receipt_count,'line')),
            labeled('Less returns',money(r.returns_usd)+' on '+wordCount(+r.return_count,'line')),
            strong(money(r.kept_usd)+' retained'),view('refund-lines','Inspect the entries',r.pool_key)),
          sequence(strong(money(r.ledger_usd)),labeled('Difference',money(r.difference_usd)),ledgerKeys(r.record_keys),
            view('refund-checks','Review '+wordCount(+r.return_count,'return'),r.pool_key))];
      case 'refund-lines':
        return [entry(r),filed(r),sequence(strong(r.role),context(r),labeled('Ledger date',when(r.ledger_date)),
          r.disclosure_url?external(ldaView(r.disclosure_url),'LD-203 disclosure'):'',r.study_url?external(r.study_url,'Study entry'):'',
          record(r.record_key),view('refund-pools','Check the balance',r.pool_key))];
      case 'actblue-checks':
        return [sequence(strong(r.filed_name),money(r.receipt_usd)+' · '+when(r.receipt_date),esc(r.receipt_transaction),
            external(r.receipt_url,'FEC '+r.receipt_filing+' · line '+r.receipt_line),esc(r.earmark)),
          sequence(labeled('Federal study',money(r.study_gift_usd)),parts(r.gift_lines).map(k=>gift(k)).join(' · '),
            r.other_gift_line?gift(r.other_gift_line,'Other part of the gift'):'',ledgerKeys(r.record_keys),
            r.study_filing!==r.receipt_filing?filing(r.study_filing,'Earlier filing '+r.study_filing):''),
          sequence(r.return_date?strong(money(r.returned_usd)+' · '+when(r.return_date)):'',esc(r.return_transaction),
            r.return_url?external(r.return_url,'FEC '+r.return_filing+' · line '+r.return_line):'',
            esc(r.return_memo),esc(r.result),r.gift_offset?gift(r.gift_offset,'Federal offset'):'',record(r.member_offset,'Member offset'))];
      case 'conduit-periods':
        return [sequence(strong(r.conduit),esc(r.committee_id),external(r.filing_url,'FEC '+r.filing),
            r.amends?filing(r.amends,'Amends '+r.amends):''),
          sequence(when(r.period_start)+' – '+when(r.period_end)),sequence(strong(r.check_type),
            r.refund_lines?labeled('Refunds',count(+r.refund_lines)):'',r.negative_lines?labeled('Negative entries',count(+r.negative_lines)):'')];
    }
  }
  function read(){
    const t=table(query.check);
    if(!t)return '';
    setTitle(t.title);
    const name=t.name, headings=checks[name], rows=all(t);
    const exact=r=>(!query.entry||query.entry===rowId(t,r))&&(!query.ref||[r.record_key,r.pool_key,r.return_key,r.receipt_transaction,r.filing].includes(query.ref));
    const group=r=>r.receipt_result||r.role||r.finding||r.source||r.conduit||(r.return_transaction?'Matched return':'No matching ID');
    const filtered=rows.filter(r=>exact(r)&&(!query.status||group(r)===query.status)&&
      matches(norm(Object.entries(r).filter(([k])=>!k.endsWith('_url')).map(([,v])=>v).join(' ')),query.q));
    const pager=pagination(filtered.length,10);
    const selected=!!(query.entry||query.ref||query.status||query.q);
    const nav=links(tables.map(v=>v===t?'<strong aria-current="page">'+esc(v.title)+'</strong>':view(v.name)),'linkset return-menu');
    const fields=explain('Column guide',fieldList(t.columns.map(([key,type,label])=>[key,type+' · '+label])));
    const options=Object.fromEntries(sorted(unique(rows.map(group))).map(v=>[v,v]));
    const tools=filterbar([filter('Search names, dates or IDs'),select('status','Type of comparison',{'':'All comparisons',...options}),
      selected?view(name,'Clear filters'):'']);
    const controls=resultbar(filtered.length,filtered.length===1?'entry':'entries',exportButton(name,filtered,x=>x,selected?'Download selection':'Download CSV'));
    const body=pager.take(filtered).map(r=>{
      const [title,...rest]=cells(name,r);
      const jump=query.entry?'':'<div class="return-jump">'+view(name,'Link to this row','',{entry:rowId(t,r)})+'</div>';
      return '<tr><th scope="row">'+title+jump+'</th>'+rest.map((v,i)=>'<td data-label="'+esc(headings[i+1])+'">'+v+'</td>').join('')+'</tr>';
    }).join('');
    const grid=body?'<div class="table-wrap return-grid"><table><caption class="sr-only">'+esc(t.title)+'</caption><thead><tr>'+
      headings.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table></div>'+pager.html:
      empty('No entries match','Try another search or clear the filters.',view(name,'Clear filters'));
    const notes=name.startsWith('ld-')?[laterNote(),coverage(),credits(),supplements()]:name.startsWith('refund-')?[returnNote(),supplements()]:
      [actblueMatches(),paired(),billsRule()];
    return container(headline('Methodology',t.title,esc(intros[name]),[back('Back to methodology'),shared()])+nav+
      explain('What the comparison covers',prose(esc(t.note),groupNote(name),scope(),...notes))+fields+tools+controls+grid,'return-reader');
  }
  function sheets(make){
    return band('Receipt and return checks',back())+tables.map(t=>make(t.title,t.unit,t.name,all(t))).join('');
  }
  function guide(){
    return ['• Receipt and return checks. '+source.methodology_url,
      '• '+scope(),
      '• The ActBlue comparison uses transaction suffixes. The PAC filing on federal gift '+bills.number+' shows why a different identifier needs a separate check. A return can already be reflected in the balance.',
      '• Split list fields on |. Use contributions.record_key for member entries and giving-lines.line_no for the federal study. Use each table on its own terms.',
      ...tables.flatMap(t=>['• '+t.name+'. '+t.unit+' '+t.note,...t.columns.map(([k,type,m])=>'  '+k+' ('+type+') · '+m)])];
  }
  return {section,read,sheets,guide};
})();

function methodsPage(){
  if(query.check){const view=returnChecks.read();if(view)return view;}
  setTitle('Methodology');
  const l1=lobbyRows.filter(r=>r.source==='ld'),l2=lobbyRows.filter(r=>r.source==='fecLobby');
  const part=(id,title,body)=>`<section id="read-${id}">${band(title)}${body}</section>`;
  const title='Methodology';
  const sections=[
    ['coverage','Scope and dates',prose(
    `The member directory covers ${people.length} sitting members of the 119th Congress on November 26, 2026. It includes ${people.filter(m=>m.chamber==='House').length} representatives and ${people.filter(m=>m.chamber==='Senate').length} senators. Two House seats were vacant. The state, party and district on a profile refer to that date. The site is a snapshot and does not update in real time.`,
    'These figures describe contributions to political committees linked to a member. No amount represents a personal payment to a legislator. A reported employer is evidence about the person who made a gift. It cannot establish who directed it, why someone gave, how a member voted or whether someone obtained access.',
    'Each category uses its own reporting window. A member counts as reached when at least one category has a positive net amount. '+zeroNote
    )+fieldList(channelOrder.map(k=>[chan[k],channelNotes[k]]))+
    note('The dates on the overview of gifts to Congress span all three series. Amounts there are rounded. Open any figure for the underlying dollars and cents. Monthly miniatures cover Jan–Nov 2026. The semicircle uses one dot per member.')],
    ...atlasMethods(),
    ...publicMethods(),
    ...patternsMethods(),
    ...sweepMethods(),
    ...govMethods(),
    ...safeMethods(),
    ['employee','Employee contributions',prose(
      `The study links donors in its employee series to Anthropic through their reported work. Some entries list Anthropic under occupation or use a variant spelling. Others leave both employer and occupation blank in the study table. The frozen table used for the earlier comparisons contains ${count(preReturns.length)} entries, from October 30, 2022 to October 29, 2026. It includes founders, executives and other employees. A donor’s reported affiliation can vary across filings.`,
      `The original employee amount of ${cash(sum(preReturns))} falls by ${cash(-sum(returned))} after a same-day conduit reversal and three committee refunds. These four negative entries reduce the balance of the corresponding member and donor. The latest return is dated November 17, 2026. The donation amount and the reversal remain visible separately. ${storyLink('refunds','Read the reconciliation')}.`,
      '“Direct” and “joint” describe how a contribution was routed. The study counts a gift to a joint committee tied to one member in full for that member. For a shared committee, it counts the share assigned to the member. Participants can include parties and other groups. The member’s total can therefore exceed what the study traces to the member’s own committees. '+storyLink('joint','Compare definitions')+'.',
      'Each ledger row is an entry. The same original gift can have several shares, so row counts can exceed the number of checks. Donor profiles follow the research grouping key, including separate entries for unresolved names. Open a row for the filed name, employer, occupation and available transaction identifiers.',
      `The study’s frozen table omits ${wordCount(gifts.filter(r=>r.late).length,'gift','gifts')} totaling ${cash(sum(gifts.filter(r=>r.late)))} first filed in reports received Nov. 29 to Dec. 9, 2026. The ledger takes each member’s net employee amount, including these gifts, from ${correctedSay()}. Each entry links to the corresponding row and filing. This edition counts late gifts to a member’s joint committee in full at that committee. On Dec. 27, 2026 the ledger added ${wordCount(gifts.filter(r=>r.found&&r.allocation!=='share').length,'small gift','small gifts')} totaling ${cash(sum(gifts.filter(r=>r.found&&r.allocation!=='share')))} that the study counts among all federal giving but not in its list of gifts to members. The FEC’s bulk file leaves out the ones sent through ActBlue, and one came in a report the FEC received in December. The same day it added ${cash(sum(gifts.filter(r=>r.found&&r.allocation==='share')))}, a member’s share of a gift to a joint committee, which the member’s leadership PAC reports. `+
      `Where the study counts one person filed under two names, this ledger shows one donor page with the gifts of both names (${wordCount(unique(gifts.map(r=>r.recordKey).filter(Boolean)).length,'name','names')} joined this way).`
    )+links([external(studyFile(sourcePaths.employee),'Employee table'),external(studyFile(sourcePaths.conduit),'Conduit record'),link('ledger','Employee entries','textlink',{by:'employee'})])],
    ['pac','AnthroPAC',prose(
      `The PAC series follows disbursements reported by ${external(fecCommittee('C00946111'),'AnthroPAC, C00946111')}. It covers member-linked checks dated June 29 through October 21, 2026, in reports through November 23. It counts the PAC’s own negative void entries, including those in later reports. This produces ${cash(totalsAll.pac)} across ${countedMembers.pac} members with positive balances.`,
      'A receipt reported by a campaign can differ from a check reported by the PAC. The PAC side controls here. When a recipient reports two equal receipts and one return for a single PAC payment, we count the PAC payment once.'
    )+links([external(studyFile(sourcePaths.pac),'PAC ledger'),link('donor/anthropac','View AnthroPAC','textlink')])],
    ['lobbyists','Lobbyists’ personal contributions',prose(
      `The research matches donors to the registered lobbyists named for Anthropic in the quarter of a contribution. The main series uses ${wordCount(l1.length,'LD-203 entry','LD-203 entries')} totaling ${cash(sum(l1))} and ${l2.length} additional gifts totaling ${cash(sum(l2))} from the receiving committees’ FEC reports. These additional entries were included in the member research after a separate matching step. Contributions run from January 23, 2023 through September 30, 2026.`,
      'LD-203 filings identify a donor, a payee and an honoree. If the study provides no FEC committee ID, that payee stays under the exact name on the disclosure. A committee can appear under multiple names or under both a name and an ID. The employer and the client are separate roles. Lobbying fees and expenses stay outside these personal contributions.',
      `The ${l1.length} member entries come from ${unique(l1.map(r=>r.item)).length} disclosure items. One joint contribution has two member shares. Two amounts already reflect partial refunds, and the study uses campaign receipts to resolve three payee or honoree discrepancies. ${storyLink('identities','See the seven entries and their matching documents')}.`,
      `Of the additional FEC entries, ${l2.filter(r=>r.coverage==='due').length} fell in a period for which the lobbyist report was still pending at the study cutoff. For another ${l2.filter(r=>r.coverage==='absent').length}, the corresponding public report did not list the item. The committee filings establish the receipts. The employer match links each contribution to the named lobbyist.`,
      `Where a receiving committee’s own report lists a refund of a counted gift that the study’s tables do not hold yet, the refund is added from that filed line as a negative entry. ${wordCount(gifts.filter(r=>r.added).length,'refund','refunds')} totaling ${cash(-sum(gifts.filter(r=>r.added)))} came in this way; refunds of gifts the ledger does not count, such as the general-election half of a gift whose primary half it counts, change nothing.`
    )+links([external(studyFile(sourcePaths.ld),'LD-203 table'),link('ledger','Additional FEC rows','textlink',{type:'fecLobby'})])],
    ['returns','How returns were checked',later(()=>returnChecks.section(),{say:'Opening the checks of returns…',tall:700})],
    ['panels','Committees and rosters',prose(
      `The December 7, 2026 study covers ${fullPanels.length} committee pages and ranks ${mainPanels.length} full committees. It keeps a select subcommittee and both sides of joint panels separate. The House roster for three joint panels was unavailable. The House side of the Joint Economic Committee has names but lacks reliable member matches. Missing rosters and unmatched panels have no estimated amount.`,
      `Panel totals use matched members, excluding vacancies, ex officio seats, delegates, the resident commissioner and unmatched names. They sum the same net balances as the member pages. A member can serve on several committees. The membership snapshot cannot show that someone held a particular seat on the date of a gift. The panels themselves are not campaign recipients.`,
      `The December comparison uses ${decByChamber.get('House').length} representatives and ${decByChamber.get('Senate').length} senators. Kevin Hern moved to the Senate. Jimmy Gomez resigned, and Alan Armstrong was absent from the later Senate roster. The full directory retains all three on the original November basis.`,
      `A separate April 16, 2026 archive provides ${panels.length-fullPanels.length} committee pages, including ${panels.filter(t=>t.kind==='subcommittee').length} subcommittees. It uses the Congress Legislators assignment archive, matched to the November roster by Bioguide ID. It sets aside ex officio and outside-roster entries. A difference between the two lists can reflect different coverage.`
    )+links([external(studyFile('data/committees/MA1-all-committees/seats.tsv'),'December assignments'),external('https://github.com/unitedstates/congress-legislators/tree/517471541e0eeba13a624e427a9b69f0d5a480f3','April committee names'),link('committees','Panel explorer','textlink')])],
    ['bills','Bills, lobbying and outside money',prose(
      `The bill directory marks the ${bills.length} numbered bills in the study’s lobbying reports for Anthropic and connects them with sponsors and cosponsors. The bill number and the Congress identify a measure. Matched companion bills have separate pages. The timeline uses the sponsor’s or cosponsor’s recorded date and the date a report was filed. A filing covers activity in its stated quarter. ${billCaution}`,
      'The lobbying expense table uses the latest version in the research for each quarter from 2025 Q1 through 2026 Q3. It covers in-house reporting. The disclosures do not price individual bills. Company announcements about Public First Action, super PAC receipts and contributions from that nonprofit have separate ledgers. Never add them to member balances.'
    )+links([link('bills','Bills named in the reports','textlink',{topic:'named'}),link('outside','Other money','textlink'),storyLink('public-first','Public First and Public First Action')])],
    ['comparisons','Separate comparisons',prose(
      'For the five-employer analysis, both the time period and the employee matching rules differ from the member ledger. The research used a second count of contributions from January 2025, matched across filings and corrected using its published recipe. This site reproduced that count, including its exclusion of the returned earmark and its rule to keep only positive member balances for each employer. The analysis on X uses its original frozen gift indicator and the covered members in each window. Its posting categories come from the published draft.',
      storyLink('employers','Explore the five employers')+' · '+storyLink('posts','Read the posting comparison')
    )],
    ['network','Wider network study',prose(networkText,
      'The directory takes only the contribution and outside spending entries counted in that study’s member index. It omits contextual entries, even when they mention the same person. Personal entries run from February 2012 to September 2026. PAC records span May 2021 to September 2026, lobbyists February 2021 to June 2026 and outside spending August 2016 to September 2026.',
      wideWarning,
      'Use the newer directories for the main employee, AnthroPAC and lobbyist figures. The wider network uses different donors, dates and counting rules. Its earlier totals cannot be added to the main series.'
    )+links([external(networkFile('members_network.csv'),'Member index'),link('network','Wider network profiles','textlink')])],
    ['provenance','Sources and limitations',prose(
      'Frontier Ledger is an independent, AI-assisted presentation of Kevin Bass’s research. The site has no affiliation with Anthropic, Congress or the filing agencies. The data come from preserved research tables and underlying public records. The linked study versions are fixed. Later filings, amendments or changes to committee lists may alter results.',
      'Employee and PAC balances here include the later adjustments described above. The supplementary lobbyist records, bill links and April panel archive use working research tables. This website has its own calculation checks. It has not received a separate independent evidence audit. Source coverage and the original studies’ qualifications still apply.',
      'Amounts use integer cents before display rounding. Rankings use net values. Members with equal amounts share a rank on profile pages. Source IDs and filing links can help locate a report if the original portal changes. The site includes downloadable tables for independent comparison.'
    )+sourceRepositories()+note('Portraits come from Images of Congress and official member pages. Each profile lists its source. The Capitol illustration was generated for this project. Typography uses Inter and Newsreader.')+licenseLinks()]
  ];
  return container(headline('The research','Methodology','How campaign filings, lobbying reports and congressional rosters are connected, and where those connections stop.',[link('data','Download data','btn primary'),shared()])+
    `<div class="method"><nav aria-label="On this page">${stamp('On this page')}${sections.map(([id,title])=>`<a href="${href('methodology',{section:id})}" data-section="${id}">${esc(title)}</a>`).join('')}</nav><div>${sections.map(s=>part(...s)).join('')}</div></div>`);
}

// The tables of the modules on the Data page (find.js), in their order: a module adds its own here
function moduleSheets(sheet){
  return ''+
    publicSheets(sheet)+
    (data.statebills?stateBills.sheet(sheet):'')+
    (typeof billText==='object'?billText.sheet(sheet):'')+
    patternsSheets(sheet)+
    tiesSheets(sheet)+
    govSheets(sheet)+
    safeSheets(sheet)+
    releaseSheets(sheet)+
    prsSheets(sheet)+
    chipsSheets(sheet)+
    postedSheets(sheet)+
    analysesSheets(sheet)+
    '';
}
function csvString(arr,mapper){
  const cell=value=>'"'+String(value??'').replaceAll('"','""')+'"';
  const converted=arr.map(mapper);
  const keys=unique(converted.flatMap(r=>Object.keys(r)));
  return '\ufeff'+[keys.map(cell).join(','),...converted.map(row=>keys.map(k=>cell(row[k])).join(','))].join('\r\n')+'\r\n';
}
function saveFile(blob,filename){
  const tag=document.createElement('a');
  tag.href=URL.createObjectURL(blob);
  tag.download=filename;
  document.body.append(tag);
  tag.click();tag.remove();
  setTimeout(()=>URL.revokeObjectURL(tag.href),60000);
}
// A download asks for the rows it needs; a list still away says so and the file follows
async function withRows(tables,make){
  const names=tables.flatMap(t=>t.rows.held?t.rows.held.names:[]).filter(n=>!rowsHere.has(n));
  if(names.length){
    toast('Opening the rows for the download…',true);
    try{await loadRows(names);}catch(e){toast('The download needs rows that could not be loaded. Check your connection and try again.');return;}
  }
  make(tables.map(t=>t.rows.held?{...t,rows:rowsNow(t.rows)}:t));
}
const csvName=name=>'capitol-ledger-'+name+'.csv';
function downloadCSV({rows,mapper,name}){
  saveFile(new Blob([csvString(rows,mapper)],{type:'text/csv;charset=utf-8'}),csvName(name));
  toast('CSV prepared · '+wordCount(rows.length,'row'));
}
function missing(kind='page',target=''){
  setTitle('Page unavailable');
  // an address nobody drew: its words are searched for, and the subjects show the ways on
  const words=(routes[page]?param:page).replace(/[-_%+/]+/g,' ').replace(/[^\p{L}\p{N} .’']/gu,'').trim().slice(0,60),near=words?findingsFound(words).slice(0,5):[];
  return container(empty('This '+kind+' is unavailable','Try a different entry or use site search.',link(target,target?'Back to the directory':'Return to the front page','btn primary')+` <button class="btn subtle" data-action="search"${words?` data-q="${esc(words)}"`:''}>${words?'Search for “'+esc(words)+'”':'Search'}</button>`,'h1')+
    (near.length?band('Findings that come close')+`<div class="find-lines">${near.map(f=>findingLine(f,'','h3')).join('')}</div>`:'')+band('Subjects')+subjectTiles());
}
// Until the new front page, '#/?by=pac' and '#/?map=pac' were tabs of the Congress overview. They still open it.
const oldIndustry=(page,param,query)=>page==='industry'&&!param&&Boolean(query.q||query.sort||query.p);
const oldOverview=(page,query)=>page===''&&Boolean(query.by||query.map);
// A donor page merged into the page of the key the study counts it under (data.main.moved): its old address opens the kept page.
const keptDonor=(page,param)=>page==='donor'&&Object.hasOwn(data.main.moved||{},param)?data.main.moved[param]:null;
const routes={
  federal:federal.directory,giver:federal.giver,receiving:federal.committee,gift:federal.line,
  '':frontPage,anthropic:anthropicPage,subject:()=>subjectPage(param),state:()=>statePage(param),congress:overviewPage,members:membersPage,member:()=>memberPage(byKey.get(param)),compare:comparePage,
  organizations:orgDirectory,organization:()=>orgPage(orgMap.get(param)),
  funds:fundsPage,fund:()=>fundPage(fundIndex.get(param)),
  committees:committeesPage,committee:()=>panelPage(committees.get(param)),recipients:recipientsPage,
  recipient:()=>recipientPage(recipientMap.get(param)),donors:donorsPage,donor:()=>donorPage(donorMap.get(keptDonor('donor',param)||param)),
  bills:billsPage,kinds:tiesPage,industry:industryPage,companies:companiesPage,company:companyRoute,'state-bills':()=>stateBills.page(),'state-bill':()=>stateBills.bill(),'bill-text':()=>billText.page(),inside:()=>insideLaw.page(),bill:()=>billPage(lawMap.get(param)),statements:statementsPage,patterns:patternsPage,letters:lettersPage,staff:staffPage,travel:travelPage,government:governmentPage,safety:safetyPage,chips:chipsPage,release:releasePage,people:peoplePage,person:()=>personPage(prsInfo.get(param)),ledger,outside:outsidePage,network:()=>param?wideMember(wide.people.get(param)):widePage(),
  data:()=>dataPage(),updates:()=>updatesPage(),analysis:()=>param?(postedIs(param)?postedPage(postedMap.get(param)):briefIs(param)?briefPage(briefOf(param)):storyPage(storyMap.get(param))):analysisPage(),methodology:methodsPage
};
const main=$('#main');bringAdded();
const drawer=$('#drawer'),searchBox=$('#searchbox');
let toastTimer,navToken=0,hideMenu=false,returnTo=null;
function toast(s,stays=false){
  clearTimeout(toastTimer);
  const el=drawer.open?$('.drawer-note',drawer)||$('#notice'):$('#notice');
  el.textContent=s;el.classList.add('visible');
  if(!stays)toastTimer=setTimeout(()=>el.classList.remove('visible'),2800);
}
async function copyText(text,done){
  try{
    await navigator.clipboard.writeText(text);
  }catch{
    const field=document.createElement('textarea');field.value=text;
    document.body.appendChild(field);field.select();
    const ok=document.execCommand('copy');
    field.remove();
    if(!ok){prompt('Copy this text',text);return;}
  }
  toast(done);
}
async function copyURL(){
  const url=location.href;
  try{
    await navigator.clipboard.writeText(url);
  }catch{
    const field=document.createElement('textarea');field.value=url;
    const el=drawer.open?drawer:document.body;
    el.appendChild(field);field.select();
    const ok=document.execCommand('copy');
    field.remove();
    if(!ok){prompt('Copy this link',url);return;}
  }
  toast('Link copied');
}

// [file, is it here, its pages, may the page open without it]
const parts=[[heldFacts()?.find||'./find.js',()=>typeof dataPage==='function','data updates'],
  // the two pictures of the published study on giving and lobbying, drawn from its tables (tools/figures.py); without the file the published pictures stand in
  [heldFacts()?.study||'./data/study.js',()=>data.study,'industry',true],['./data/updates.js',()=>data.updates,'updates data'],
  ['./data/bill-text/map.js',()=>data.billwords,'bill-text bill state-bill inside'],['./data/inside/index.js',()=>window.LEDGER.insidelist,'inside bill-text state-bill'],['./inside.js',()=>typeof insideLaw==='object','inside bill-text'],['./billtext.js',()=>typeof billText==='object','bill-text data'],['./data/billtables.js',()=>data.billtables,'data']],partLoads=new Map();
const partsOf=page=>parts.filter(([,ready,on])=>on.split(' ').includes(page)&&!ready());
function loadPart([src,ready]){
  if(!partLoads.has(src))partLoads.set(src,new Promise((res,rej)=>{
    const script=document.createElement('script'),fail=()=>{script.remove();partLoads.delete(src);rej(new Error('Could not load '+src));};
    script.src=src;script.onload=()=>ready()?res():fail();script.onerror=fail;document.head.append(script);
  }));
  return partLoads.get(src);
}
function parseHash(){
  const hash=location.hash.slice(1).replace(/^\/+/,'');
  const [path,search]=[hash.split('?')[0],hash.slice(hash.indexOf('?')<0?hash.length:hash.indexOf('?')+1)];
  [page,param='']=path.split('/');
  query=Object.fromEntries(new URLSearchParams(search));
  if(oldOverview(page,query))page='congress';
  // the member table of the old one-page AI industry front moved to the tab Employees’ giving; its addresses still open it
  if(oldIndustry(page,param,query))param='giving';
  const named=!param&&guessed(page);
  if(named){[page,param='']=named[0].split('/');query={...query,...named[1]||{}};history.replaceState(history.state,'',href(named[0],query));}
  if(page==='state'||page==='subject')param=param.toLowerCase();
  const kept=keptDonor(page,param);
  if(kept){param=kept;history.replaceState(history.state,'','#/donor/'+kept+(search?'?'+search:''));}
}
const cleanURL=()=>update({record:null});
let shownPage='',rendered=false;
function showRecord(){
  if(!query.record){
    if(drawer.open)drawer.close();
    return;
  }
  if(!drawer.open)returnTo=document.activeElement;
  drawer.innerHTML=panelBody(query.record)+'<div class="drawer-note" role="status"></div>';
  if(!drawer.open)drawer.showModal();
  $('[data-action="close"]',drawer).focus({preventScroll:true});
  drawer.scrollTop=0;
}
// the title block and the rows of a page that cannot be drawn without them (tools/pieces.cjs)
const pageShape=()=>{const held=heldFacts();return held&&(held.shapes[page+(param?'/'+param:'')]||null);};
const notLoaded=()=>container(empty('This page could not load','Check your connection and retry.','<button class="btn primary" data-action="retry">Try again</button> '+link('','Front page','btn subtle'),'h1'));
// The title block of a page that waits as a whole and is not known to the build: the same page without what was typed or chosen, if that can be drawn now
function plainHead(){
  const asked=query,box=document.createElement('template');query={};
  try{box.innerHTML=routes[page]();const el=box.content.querySelector('.page-intro,article>header');return el?{title:document.title.replace(/ · Frontier Ledger$/,''),needs:[],head:el.outerHTML}:null;}
  catch(e){return null;}
  finally{query=asked;exportData=[];laterParts.clear();}
}
const comingWords='Opening the records…';
async function render(options={}){
  const token=++navToken;
  laterParts.clear();placeKept=null;
  // A previous download count belongs to the view that produced it.
  clearTimeout(toastTimer);
  for(const el of $$('#notice.visible, .drawer-note.visible')){
    el.classList.remove('visible');
    el.textContent='';
  }
  parseHash();
  if(searchBox.open)searchBox.close();
  hideNavigation();
  const onlyPanel=shownPage===cleanURL()&&rendered&&(query.record||drawer.open);
  if(onlyPanel){
    showRecord();
    if(!query.record&&returnTo?.isConnected)returnTo.focus({preventScroll:true});
    return;
  }
  if(drawer.open)drawer.close();
  const savedY=scrollY;
  rendered=false;
  if(!options.filter){
    $('#header').innerHTML=siteHeader();
    // A panel just used to open this page stays closed until the pointer leaves its section.
    for(const el of $$('#topnav .nav-item:hover'))el.classList.add('shut');
  }
  loadRows(pageShape()?.needs||[]).catch(()=>{});  // side by side with what else the page waits for
  // The file of state bills is large. On the Data page it loads beside the two files below, so the page waits no longer than for the slowest.
  // data/main.js of an edition before the state bills, kept by the browser: the Data page opens without them
  const billsHere=page==='data'&&data.main.stateBills;
  if(billsHere&&!stateBills.ready(page))stateBills.load(page).catch(()=>{});
  if(stateBills.owns(page)&&!stateBills.ready(page)){
    main.innerHTML=container('<div class="loading" role="status">Opening the state bills…</div>');
    try{await stateBills.load(page);}
    catch(e){
      if(token===navToken)main.innerHTML=container(empty('The state bills could not load','Check your connection and retry. The bills in Congress are still available.','<button class="btn primary" data-action="retry">Try again</button> '+link('bills','Bills in Congress','btn subtle'),'h1'));
      return;
    }
    if(token!==navToken)return;
  }
  if(partsOf(page).length){
    main.innerHTML=container('<div class="loading" role="status">Opening the page…</div>');
    try{for(const part of partsOf(page)){if(part[3])await loadPart(part).catch(()=>{});else await loadPart(part);}}
    catch(e){
      if(token===navToken)main.innerHTML=notLoaded();
      return;
    }
    if(token!==navToken)return;
  }
  if((page==='data'||(page==='federal'&&query.view===periodDirectory.view))&&!periodDirectory.ready()){
    main.innerHTML=container('<div class="loading" role="status">Opening committee reports…</div>');
    try{await periodDirectory.load();}
    catch(e){
      if(token===navToken)main.innerHTML=container(empty('The committee file could not load','Retry to open this edition. The gift records remain available.',
        '<button class="btn primary" data-action="retry">Try again</button> '+link('federal','Federal gifts','btn subtle'),'h1'));
      return;
    }
    if(token!==navToken)return;
  }
  if((page==='network'||page==='data'||page==='kinds')&&!wide){
    main.innerHTML=container('<div class="loading" role="status">Opening the wider network records…</div>');
    try{await loadWider();}
    catch(e){
      if(token===navToken)main.innerHTML=container(empty('The network file could not load','Check your connection and retry. The main member profiles are still available.','<button class="btn primary" data-action="retry">Try again</button> '+link('members','Member directory','btn subtle'),'h1'));
      return;
    }
  }
  if(billsHere&&!stateBills.ready(page)){
    try{await stateBills.load(page);}
    catch(e){
      if(token===navToken)main.innerHTML=container(empty('The state bills could not load','Check your connection and retry.','<button class="btn primary" data-action="retry">Try again</button> '+link('bills','Bills in Congress','btn subtle'),'h1'));
      return;
    }
  }
  if((page==='bill-text'||page==='data')&&billText.need()){
    if(page==='bill-text')main.innerHTML=container('<div class="loading" role="status">Opening the bill text…</div>');
    try{await billText.need()();}
    catch(e){if(token===navToken)main.innerHTML=container(billText.failed(e));return;}
  }
  if(page==='inside'&&insideLaw.need(param)){
    main.innerHTML=container('<div class="loading" role="status">Opening the versions of this law…</div>');
    try{await insideLaw.need(param)();}
    catch(e){if(token===navToken)main.innerHTML=container(empty('The versions could not load','Check your connection and retry.','<button class="btn primary" data-action="retry">Try again</button> '+link('inside','All laws','btn subtle'),'h1'));return;}
  }
  if(token!==navToken)return;
  return show(token,options,savedY);
}
// Draws the page. Rows it needs as a whole, and which are not here, are loaded first: the page shows its finished title and says what is coming, or, where a
// filter or a page link was used, stays as it is until they are here.
function show(token,options,savedY,arrived=false){
  let shape=pageShape();const buttons=exportData,on=document.activeElement,held=arrived&&main.contains(on)&&on!==main?on.getAttribute('href'):null;
  exportData=[];
  try{
    main.innerHTML=Object.hasOwn(routes,page)?routes[page]():missing();
    // under the last block of the page: the page on gifts to Congress has a block with a picture before it
    {const more=findingFoot();if(more)(Array.from(main.children).filter(e=>e.classList.contains('wrap')).pop()||main).insertAdjacentHTML('beforeend',more);}
    shownPage=cleanURL();rendered=true;
    if(page==='bill-text')billText.after();if(page==='inside')insideLaw.after();
    if(page==='state')stateMore();
    if(options.filter){
      const el=$('[data-field="'+options.filter+'"]',main);
      el?.focus({preventScroll:true});
      if(el?.setSelectionRange&&options.selection)el.setSelectionRange(...options.selection);
      scrollTo(0,savedY);
    }else if(options.pager){
      const top=$('[data-results="'+options.pager+'"]',main)||$('[data-results]',main);
      if(top){top.scrollIntoView({block:'start'});top.setAttribute('tabindex','-1');top.focus({preventScroll:true});}
    }else if(options.stay){
      scrollTo(0,savedY);
      if(options.focus)$$('a[data-stay]',main).find(a=>a.getAttribute('href')===options.focus)?.focus({preventScroll:true});
    }else if((page==='methodology'||(page==='analysis'&&param==='states')||(page==='ledger'&&!options.restore))&&query.section&&document.getElementById('read-'+query.section)){
      document.getElementById('read-'+query.section).scrollIntoView({block:'start'});
    }else{
      if(held)$$('a',main).find(a=>a.getAttribute('href')===held)?.focus({preventScroll:true});
      // what was drawn while the rows came keeps the reader's place and focus
      if(!arrived||document.activeElement===document.body||document.activeElement===main)main.focus({preventScroll:true});
      if(!arrived||Math.abs(scrollY-arrived.y)<2)scrollTo(0,options.restore||0);
      if(options.restore&&laterParts.size)placeKept={y:options.restore,at:scrollY};
    }
    showRecord();showTab();
    if(arrived&&!laterParts.size){sayRows('The table is here.');if($('#notice').textContent.startsWith(comingWords))$('#notice').classList.remove('visible');}
  }catch(e){
    if(e instanceof Waiting){
      laterParts.clear();
      const same=(options.filter||options.pager||options.stay)&&shownPage.split('?')[0]===cleanURL().split('?')[0];
      if(!shape&&!same&&Object.keys(query).length)shape=plainHead();
      if(same){exportData=buttons;toast(comingWords,true);}
      else{
        exportData=[];if(shape)setTitle(shape.title);
        main.innerHTML=container(shape?shape.head+sectionTabs()+laterWait('page-rows','Opening the records for this page…',420):'<div class="loading" role="status">Opening the page…</div>');showTab();
        if(!arrived){main.focus({preventScroll:true});scrollTo(0,0);}
      }
      const y=scrollY,again='<button class="btn subtle small" data-action="retry">Try again</button>',box=()=>token===navToken&&document.getElementById('page-rows');
      sayRows('');
      return whenSlow(loadRows([...e.names,...(shape?shape.needs:[])]),()=>{
        if(box())box().innerHTML='<p>Opening the records for this page… '+slowWords+'</p>'+again;
        else if(token===navToken&&same)toast(comingWords+' '+slowWords,true);
      }).then(()=>{if(token===navToken)return show(token,options,scrollY,{y});},()=>{
        if(token!==navToken)return;
        if(same)toast('These records could not be loaded. Check your connection and try again.');
        if(!same&&!shape)main.innerHTML=notLoaded();
        if(box())box().innerHTML='<p>The records for this page could not be loaded. Check your connection and try again.</p>'+again;
      });
    }
    main.innerHTML=container(empty('Unable to display this view','Reset the filters to start again.',link('','Return to the front page','btn primary'),'h1'));
    console.error(e);
  }
  return laterSettled();
}
function navigate(url,options={}){
  const replacing=options.replace||url===location.hash;
  const panel=Boolean(new URLSearchParams(url.split('?')[1]||'').get('record'));
  if(!replacing)history.replaceState({...history.state,y:scrollY},'',location.href);
  const sn={panel:panel&&(!drawer.open||history.state?.panel),y:options.stay?scrollY:0};
  history[replacing?'replaceState':'pushState'](sn,'',url);
  render(options);
}
function updateField(el){
  const k=el.dataset.field;
  const next={[k]:el.value,p:null};
  if(k==='by'&&['members','recipients','committees','committee'].includes(page))next.sort=null;
  if(k==='by'&&page==='outside'){next.year=null;next.q=null;}
  if(k==='by'&&page==='network'&&el.value!=='t3b')next.side=null;
  if(k==='side'&&page==='network'&&el.value)next.by='t3b';
  if(k==='payer'&&page==='analysis'&&param==='states'){next.type=null;next.q=null;}
  const selection=el.tagName==='INPUT'?[el.selectionStart,el.selectionEnd]:null;
  navigate(update(next),{replace:true,filter:k,selection,stay:true});
}

function searchSection(label,rows,html,path,q,limit=4,extra={}){
  if(!rows.length)return '';
  const jump=path&&rows.length>limit?link(path,'See all '+count(rows.length),'textlink',{q,...extra}):'';
  // the way to all of them stands beside the heading and is reached after the results
  return `<section class="result-group"><div>${stamp(label)}</div>${rows.slice(0,limit).map(html).join('')}${jump}</section>`;
}
const found=(url,label,sub,ico='file',art='')=>anchor(url,`${art||`<span class="result-icon">${icon(ico,18)}</span>`}<span><strong>${esc(label)}</strong><small>${esc(sub)}</small></span>`,'result-link');
const searchRank=(rows,q,label)=>{
  const key=norm(q);
  const score=r=>{
    const name=norm(label(r));
    if(key===name||key===norm(r.id))return 5;
    if(key===norm(r.key)||key===norm(r.seat))return 4;
    if(name.startsWith(key)||name.endsWith(' '+key))return 3;
    if(name.includes(key))return 2;
    return 1;
  };
  return descending(rows.filter(o=>rows===people?personMatches(o,q):rows===laws?billMatches(o,q):matches(o.search,q)),score);
};
function searchResults(input){
  const q=tidy(input),away=[];
  const part=(find,none='')=>{try{return find();}catch(e){if(!(e instanceof Waiting))throw e;away.push(...e.names);return none;}};
  const box=$('#results');
  if(!q){
    box.innerHTML=`<section class="result-group"><div>${stamp('Explore the ledger')}</div>${[['congress','Capitol Ledger','The Congress section: contributions, members, committees and bills','building'],['government','Government','Former officials around Anthropic, dated events and lobbying reports','file'],['people','People','Everyone named in the tables, one page each','users'],['members','Members','Search by name, state, district or Bioguide ID','users'],['committees','Congressional committees','Browse panels and subcommittees','building'],['organizations','Organizations','Research groups, companies, funders and lobbying firms','grid'],['donors','Donors','Employees, lobbyists and AnthroPAC','users'],['recipients','Campaign recipients','Committees, PACs and reported payees','receipt'],['bills','AI bills','Bills on AI and chip exports, and the bills named in lobbying reports','book'],['statements','Statements & staff','What members have said about Anthropic, staff moves and funded travel','users'],['ledger','Contributions','Open financial records and sources','data'],['federal','Federal gifts','Givers, committees and signed lines','receipt'],['federal?view=periods','Committee reports','All receipts and disbursements for the same dates','file'],['safety','AI safety funding','One funder’s grants, the testing groups it has awarded grants to and its ties to Anthropic','bars'],['safety/funders','Other funders','Search recommendations and project records across causes','receipt'],['chips','Chips and Nvidia','Dated events on exports of AI chips to China','calendar'],['network','Wider network','Look up former members and other candidates','grid']].map(([path,title,sub,i])=>found(href(path),title,sub,i)).join('')}</section>`;
    return;
  }
  const memberResults=searchRank(people,q,r=>r.name);
  const former=searchRank(historical,q,r=>r.name);
  const committeesOutside=searchRank(funds,q,f=>f.name).filter(f=>matches(norm(f.name+' '+f.id),q));
  const panelResults=searchRank(panels,q,r=>r.label);
  const donorResults=searchRank(donors,q,r=>r.name);
  const payeeResults=searchRank(recipients,q,r=>r.name);
  const billResults=searchRank(laws,q,r=>r.bill);
  const personResults=searchRank(prsAll.filter(r=>matches(norm(r.name),q)),q,r=>r.name);
  const grantsFound=descending(safe.grants.filter(r=>matches(r.search,q)),r=>r.usd);
  const said=statements.filter(s=>matches(s.search,q));
  const orgResults=searchRank(orgRows,q,orgName);
  const long=searchRank(stories,q,r=>r.title),short=part(()=>typeof briefsFound==='function'?briefsFound(q).map(b=>({id:b.slug,title:b.headline,topic:b.question||b.kicker})):[],[]);
  // a longer story whose title holds the words as typed, then the short analyses, the best answer first, then the other stories
  const named=r=>norm(r.title).includes(norm(q)),articles=[...long.filter(named),...short,...long.filter(r=>!named(r))];
  // a name goes to the people first; anything else to the findings
  const byName=[...memberResults.map(r=>r.name),...personResults.map(r=>r.name)].some(n=>(' '+norm(n)+' ').includes(' '+norm(q)+' '))||
    // Bernie Sanders: the last word is the member's own, and the search knows the first
    memberResults.length>0&&/^\S+ \S+$/.test(q.trim())&&norm(memberResults[0].name).split(' ').at(-1)===norm(q).split(' ').at(-1);
  // a finding whose question or headline holds the words, or that answers a whole question, goes before the records; one that only holds them in its text goes after
  // one record asked for by its own name or number: H.Con.Res. 116, Anthropic PAC
  const bare=s=>norm(s).replace(/ /g,''),oneRecord=billResults.some(b=>bare(b.bill)===bare(q))||donorResults.length===1&&norm(q).split(' ').length<3;
  const strong=!stateCode(q)&&!oneRecord&&(askedWords(q).split(' ').length>3||[...short.slice(0,3),...long.slice(0,3)].some(x=>{const b=briefOf(x.id),t=norm(b?[b.headline,b.question,...b.ask].join(' '):x.title);return searchWords(askedWords(q)).every(w=>hasWord(t,w));}));
  const short3=askedWords(q).split(' ').length<4||/\bmy\b/.test(norm(q));
  const answers=searchSection('Findings',articles,s=>found(href('analysis/'+s.id),s.title,s.topic,'bars',typeof briefDrawing==='function'?briefDrawing(briefOf(s.id)):''),'analysis',q,6);
  const stateResults=searchRank(stateNamesFiled,q,r=>r.name);
  const orgHeading=searchSection('Organizations',orgResults,o=>found(href('organization/'+o.id),orgName(o),o.area,'building'),'organizations',q,4);
  const namedOrg=orgResults.length&&norm(orgResults[0].name)===norm(q)&&
    ![...donorResults,...committeesOutside].some(r=>norm(r.name)===norm(q))||
    // a person by whom one organization alone is found (Jensen Huang: Nvidia)
    orgResults.length===1&&!byName&&!(former.length&&norm(former[0].name)===norm(q))&&/^\S+ \S+$/.test(q.trim())&&!searchWords(q).some(w=>hasWord(norm(orgName(orgResults[0])),w));
  const filings=gifts.filter(r=>giftSearch(r,q));
  const outside=other.filter(r=>matches(norm([r.name,r.recipient,r.cid,r.file,r.quarter,r.date,otherTypes[r.source]].join(' ')),q));
  const networkHeading=searchSection('Wider network',former,m=>found(href('network/'+m.id),m.name,netSub(m),'users'),'network',q,4);
  const namedFormer=former.length&&norm(former[0].name)===norm(q);
  // the exact name of an outside committee (Public First): the committee before the findings
  const fundHeading=searchSection('Outside committees',committeesOutside,t=>found(href('fund/'+t.id),t.name,t.id,'building'),'funds',q,4),namedFund=committeesOutside.length>0&&norm(committeesOutside[0].name)===norm(q);
  const sections=[
    stateBills.searchHit(q,true),
    short3?placesFound(q):'',
    namedOrg?orgHeading:'',
    industryNamed(q)?industryFound(q):'',
    namedFund?fundHeading:'',
    byName?'':pagesFound(q,true),
    strong&&!byName?answers:'',
    short3?'':placesFound(q),
    byName||oneRecord||/\bmy\b/.test(norm(q))?'':pagesFound(q),
    searchSection('Members',memberResults,m=>anchor(mlink(m),byline(m,38,`<small>${esc([m.chamber,partySeat(m),stateNames[m.state]].join(' · '))}</small>`),'result-link'),'members',q,5),
    namedFormer?networkHeading:'',
    searchSection('People',personResults,r=>found(href('person/'+r.id),r.name,clip(r.lead,90),'users'),'people',q,4),
    byName?answers:'',
    byName&&!oneRecord?pagesFound(q):'',
    searchSection('Committees',panelResults,p=>found(plink(p),p.label,[p.parent?committees.get(p.parent).label:p.kind,date(p.date)].join(' · '),'building'),'committees',q,4,{scope:'all'}),
    searchSection('Donors',donorResults,d=>found(dlink(d),d.name,chan[d.channel]+' · '+cash(d.amount),'users'),'donors',q),
    searchSection('Bills',billResults,b=>found(href('bill/'+b.id),b.bill+' · '+clip(b.title,110),congressName(b.congress)+' · '+personOnBill(b.sponsor).name,'book'),'bills',q,3),
    oneRecord?pagesFound(q):'',
    strong||byName?'':answers,
    plainFound(q),
    namedFund?'':fundHeading,
    namedOrg?'':orgHeading,
    industryNamed(q)?'':industryFound(q),
    stateBills.searchHit(q),
    searchSection('Outside money & lobbying',outside,r=>found(href('outside',{by:r.source,record:r.id}),fmtReported(r.name)+' · '+cash(r.amount),(r.recipient?fmtReported(r.recipient):r.quarter)+' · '+otherTypes[r.source]+' · '+date(r.date),'receipt'),'',q,6),
    searchSection('Recipients',payeeResults,t=>found(rlink(t),t.name,payeeIntro(t),'receipt'),'recipients',q,3),
    federal.search(q),
    candidateDirectory.search(q),
    pacDirectory.search(q),
    spending.search(q),
    periodDirectory.search(q),
    namedFormer?'':networkHeading,
    searchSection('State recipients',stateResults,r=>found(href('analysis/states',{payer:r.payer,q:r.name,section:'entries'}),r.name,statePayers[r.payer]+' · '+wordCount(r.n,'entry','entries'),'receipt'),'',q,5),
    searchSection('Statements',said,s=>found(href('statements',{q}),members.get(s.b).name+' · '+saidIn[s.kind],clip(s.quote,110),'users'),'statements',q,2),
    metrFound(q),
    chipsFound(q),
    releaseFound(q),
    searchSection('AI safety grants',grantsFound,r=>found(href('safety/grants',{q}),r.org+' · '+usd(r.usd),clip(r.title,90)+' · '+date(r.date),'receipt'),'safety/grants',q,3),
    part(()=>safetyFunders.search(q)),
    searchSection('Contribution records',filings,r=>found(href('ledger',{record:r.id}),cash(r.amount)+' · '+members.get(r.b).name,donorMap.get(r.donor).name+' · '+date(r.date),'receipt'),'ledger',q,3)
  ];
  const more=link('network','Search the wider network','textlink',{q});
  const focus=box.contains(document.activeElement)?document.activeElement.getAttribute('href'):null,top=box.dataset.q===q?box.scrollTop:0;
  box.innerHTML=(sections.some(Boolean)?sections.join('')+`<div class="more-search">${more}</div>`:away.length?'':empty('No matches in the main study','Try a surname, committee, district or bill number.',more))+
    (away.length?'<div class="rows-wait" id="search-rows"><p>Still searching the short analyses and the funding lists…</p></div>':'');
  // a page stands once in the results: found by its name and once more by its records, the first place stays
  const seen=new Set();
  for(const a of $$('.result-link',box)){
    const to=a.getAttribute('href');
    if(to.includes('?')||!seen.has(to)){seen.add(to);continue;}
    const group=a.closest('.result-group');a.remove();
    if(group&&!group.querySelector('.result-link'))group.remove();
  }
  box.scrollTop=top;box.dataset.q=q;
  if(focus)$$('a',box).find(a=>a.getAttribute('href')===focus)?.focus({preventScroll:true});
  if(away.length){
    const current=()=>searchBox.open&&tidy($('#global-search').value)===q;
    const again='<button class="btn subtle small" data-action="search-again">Try again</button>';
    whenSlow(loadRows(away),()=>{const el=current()&&$('#search-rows');if(el)el.innerHTML='<p>Still searching the short analyses and the funding lists… '+slowWords+'</p>'+again;}).then(()=>{if(current())searchResults(input);},()=>{
      const el=current()&&$('#search-rows');
      if(el)el.innerHTML='<p>The short analyses and the funding lists could not be searched. Check your connection and try again.</p>'+again;
    });
  }
}
function openSearch(q){
  hideNavigation();
  if(drawer.open||searchBox.open)return;
  searchBox.innerHTML=`<div class="searchbox-top">${icon('search',22)}<input type="search" id="global-search" placeholder="Search the ledger" aria-label="Search the ledger" autocomplete="off" autofocus>
  <button class="icon-btn" data-action="close" aria-label="Close search">${icon('close',22)}</button></div><div id="results" aria-live="polite"></div>
  <div class="searchbox-bottom"><span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span><span><kbd>Enter</kbd> Open</span><span><kbd>Esc</kbd> Close</span></div>`;
  searchResults('');
  searchBox.showModal();
  $('#global-search').focus();
  if(q){$('#global-search').value=q;searchResults(q);}
}
// Close every open section list in the phone menu except the one in use, and let a desktop panel closed with Escape open again.
function closeLists(keep){
  for(const el of $$('.nav-item.open,.nav-item.shut'))if(el!==keep){el.classList.remove('open','shut');$('.nav-open',el).setAttribute('aria-expanded','false');}
}
function hideNavigation(){
  closeLists();
  const menu=$('.menu-btn');
  if(menu?.getAttribute('aria-expanded')==='true'){
    menu.setAttribute('aria-expanded','false');
    menu.innerHTML=icon('menu',23);
  }
  $('#header').classList.remove('is-open');
}
function closeDialog(){
  if(searchBox.open){searchBox.close();return;}
  if(drawer.open){
    if(history.state?.panel)history.back();
    else navigate(cleanURL(),{replace:true,stay:true});
  }
}
function actions(btn){
  switch(btn.dataset.action){
    case 'menu':{
      const open=$('#header').classList.toggle('is-open');
      btn.setAttribute('aria-expanded',String(open));btn.innerHTML=icon(open?'close':'menu',23);break;
    }
    case 'section':{
      const item=btn.closest('.nav-item'), open=item.classList.toggle('open');
      btn.setAttribute('aria-expanded',String(open));break;
    }
    case 'more':openMore(btn);break;
    case 'jump':{const el=document.getElementById(btn.dataset.key);el?.scrollIntoView({block:'start'});el?.focus({preventScroll:true});break;}
    case 'search':openSearch(btn.dataset.q);break;
    case 'close':closeDialog();break;
    case 'top':scrollTo(0,0);$('.brand').focus({preventScroll:true});break;
    case 'download':withRows([exportData[+btn.dataset.key]],([t])=>downloadCSV(t));break;
    case 'all':withRows(exportData,tables=>{saveFile(zipTables(tables),'capitol-ledger-data.zip');toast('ZIP prepared · '+wordCount(tables.length,'table'));});break;
    case 'rows':laterAgain(btn.dataset.key);break;
    case 'search-again':searchResults($('#global-search').value);break;
    case 'copy':copyURL();break;
    case 'copy-prompt':copyText(AGENT_PROMPT,'Prompt copied');break;
    case 'retry':render();break;
  }
}
function doClick(event){
  const target=event.target;
  if(target.matches('dialog')){
    const r=target.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog();
    return;
  }
  if(!target.closest('#header'))hideNavigation();
  else if(!$('#header.is-open'))closeLists(target.closest('.nav-item'));
  const btn=target.closest('[data-action]');
  if(btn){actions(btn);return;}
  const a=target.closest('a');
  if(a?.id==='skip'){event.preventDefault();main.focus();return;}
  const dest=a?.getAttribute('href')||target.closest('[data-dest]')?.dataset.dest;
  if(!dest?.startsWith('#/')||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
  if(!a&&String(getSelection()))return;
  event.preventDefault();
  if(searchBox.open)searchBox.close();
  const stay=a?.hasAttribute('data-stay');
  navigate(dest,{stay,pager:a?.getAttribute('data-paginate'),focus:stay?dest:undefined,replace:drawer.open&&dest.includes('record=')});
}
function keyboard(event){
  if(event.isComposing)return;
  if(searchBox.open){
    if(event.key==='Escape'){event.preventDefault();closeDialog();return;}
    const el=$('#global-search');
    const items=$$('#results a');
    const at=items.indexOf(document.activeElement);
    if(event.key==='Enter'&&el===document.activeElement){event.preventDefault();(items.find(a=>a.classList.contains('result-link'))||items[0])?.click();}
    if(event.key==='ArrowDown'||event.key==='ArrowUp'){
      event.preventDefault();
      const d=event.key==='ArrowDown'?1:-1;
      const next=at<0&&d<0?items.length-1:at+d;
      (items[next]||el).focus();
    }
    return;
  }
  const item=event.target.closest?.('#topnav .nav-item');
  if(event.key==='Escape'){
    // A desktop panel closes and the focus goes back to its section; on a phone the menu closes.
    if(item&&!$('#header.is-open')){item.classList.add('shut');$('.nav-top',item).focus({preventScroll:true});return;}
    const nav=$('.menu-btn[aria-expanded="true"]')||$('.nav-item.open .nav-open');
    hideNavigation();nav?.focus({preventScroll:true});return;
  }
  // On a desktop the arrows move through a section's panel, from its name down.
  if(item&&!$('#header.is-open')&&(event.key==='ArrowDown'||event.key==='ArrowUp')){
    const list=[$('.nav-top',item),...$$('.nav-panel a',item)], at=list.indexOf(document.activeElement);
    if(at<0)return;
    event.preventDefault();item.classList.remove('shut');
    list[Math.max(0,Math.min(list.length-1,at+(event.key==='ArrowDown'?1:-1)))].focus({preventScroll:true});return;
  }
  if(drawer.open)return;
  if(((event.key==='/'&&!event.metaKey&&!event.ctrlKey)&&!event.target.closest('input,select,textarea'))||((event.ctrlKey||event.metaKey)&&event.key==='k')){
    event.preventDefault();openSearch();
  }
}
drawer.addEventListener('cancel',e=>{e.preventDefault();closeDialog();});
searchBox.addEventListener('cancel',e=>{e.preventDefault();closeDialog();});
document.addEventListener('click',doClick);
document.addEventListener('focusin',event=>{
  const link=event.target.closest('.method nav a');
  if(link&&getComputedStyle(link.closest('nav')).position==='sticky')link.scrollIntoView({block:'nearest'});
  // In the phone menu an open list stays open: closing it would move the item under the finger.
  if(!$('#header.is-open'))closeLists(event.target.closest('.nav-item'));
  if(!event.target.closest('#header')&&$('#header.is-open'))hideNavigation();
});
document.addEventListener('keydown',keyboard);
document.addEventListener('pointerout',e=>{const item=e.target.closest?.('.nav-item.shut');if(item&&!item.contains(e.relatedTarget))item.classList.remove('shut');});
document.addEventListener('input',e=>{
  if(e.target.id==='global-search')searchResults(e.target.value);
  if(e.target.matches('input[data-field]')&&!e.isComposing)updateField(e.target);
});
document.addEventListener('change',e=>{if(e.target.matches('select[data-field]'))updateField(e.target);else if(e.target.matches('select[data-go]')&&e.target.value)navigate(href(e.target.value));});
document.addEventListener('submit',e=>{
  if(!e.target.matches('[data-names]'))return;
  e.preventDefault();navigate(href('people',{q:tidy(new FormData(e.target).get('q')||'')}));
});
document.addEventListener('compositionend',e=>{if(e.target.matches('input[data-field]'))updateField(e.target);});
for(const name of ['focusin','pointerover']){
  document.addEventListener(name,e=>{const t=e.target.closest('[data-state]');if(t)$('.map-detail').textContent=t.dataset.desc;});
}
history.scrollRestoration='manual';
window.addEventListener('popstate',()=>render({restore:history.state?.y||0}));
window.addEventListener('hashchange',()=>{if(shownPage!==location.hash&&!location.hash.includes('record=')&&rendered)render({restore:history.state?.y||0});});
$('#foot').innerHTML=siteFooter();
render();
