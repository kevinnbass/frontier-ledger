'use strict';
// Missing under an index.html kept from before this edition (rows.js, first lines)
if(!window.ledgerFirst){const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./rows.js',false);ask.send();script.textContent=ask.responseText;document.head.append(script);}
if(typeof bringGained!=='undefined')bringGained('core.js');  // a rows.js kept from before has it not: core.js asks for the new page then
// The AI industry side: Washington (seven tabs), the companies and one page a company. The tabs stand in core.js `sections`; a tab is drawn when
// its tables are on the site and its name is not in INDUSTRY_HOLD. Every number on these pages is computed from the tables, never typed.
const indT=name=>industryTable(name)?data.analyses.tables[name]:[];
const indCents=v=>v===''||v==null?null:Math.round(Number(v)*100);
const indSum=(rows,k)=>rows.reduce((n,r)=>n+(indCents(r[k])||0),0);
// $121.7 million: the short form in a sentence or tile; tables give the full amount. The one rounding of sums: whole cents in, an exact half goes up.
const indRound=(c,step)=>Math.floor((2*c+step)/(2*step));
const indBig=c=>{const a=Math.abs(c),tenths=indRound(a,1e7);return (c<0?'−':'')+(tenths>=10000?'$'+(indRound(a,1e9)/100).toFixed(2)+' billion':a>=1e8?'$'+(tenths/10).toFixed(1)+' million':cash(a));};
const indRoundBig=c=>indBig(c).replace('.0 ',' ');
const indAnd=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
// Rows beside the tables (tools/industry41.py): Defense agreements, recipients behind a large company's contract sum, purchases, the search of the inaugural report
const indBeside=()=>data.analyses.industry||{owners:{},searched:{},agreements:{},recipients:{}};
const indEvery='Contracts of every kind, not only AI.';
// a cell that says "not legible" is no date
const indDay=v=>/^\d/.test(v||'')?v:'';
const indMax=(rows,k)=>rows.reduce((a,r)=>indDay(r[k])>a?r[k]:a,''), indMin=(rows,k)=>rows.reduce((a,r)=>indDay(r[k])&&(!a||r[k]<a)?r[k]:a,'');
// Where sources end on different days the earliest end is the end, and the later ones are named: "Nov 23, 2026 (Abundant Future to Nov 30)"
const indUntil=(end,late,say=date)=>say(end)+(late.length?' ('+late.map(([who,day])=>who+' to '+(day.slice(0,4)===end.slice(0,4)?say(day).replace(/, \d+$/,''):say(day))).join(', ')+')':'');
const indCommitteesTo=(C,say)=>{const end=indMin(C,'coverage_to');return indUntil(end,C.filter(r=>indDay(r.coverage_to)>end).map(r=>[r.committee,r.coverage_to]),say);};
const indCommitteesSpan=(C,say=date)=>say(indMin(C,'coverage_from'))+' to '+indCommitteesTo(C,say);
const indFunderOnly=C=>C.filter(r=>/^(All|More than half) of its receipts came from/.test(r.why_listed));
const indQuarterEnd=q=>{const [y,n]=q.split(' Q');return y+'-'+['03-31','06-30','09-30','12-31'][n-1];};
const indOptions=(rows,k,all)=>({'':all,...Object.fromEntries(sorted(unique(rows.map(r=>r[k]).filter(Boolean))).map(v=>[v,v]))});
const indMoney=c=>c==null?'<span class="muted">Not given</span>':cash(c);
const indCsv=(name,label)=>external(briefData().base+'data/tables/'+name+'.md',label,'textlink');
// a page with a line in frontpicks.js (pages) shows its findings above and under its records; here only the others
const indRead=slugs=>{const list=pageFindings().length?[]:slugs.filter(briefIs).slice(0,3);return list.length?`<nav class="reading-list" aria-label="Analyses on this subject">${stamp('Analyses on this subject')+links(list.map(s=>link('analysis/'+s,briefOf(s).headline,'textlink')))}</nav>`:'';};
const indHow=(...text)=>details('How this was counted',prose(...text.filter(Boolean)));
const indStamp='AI companies in Washington';
// Horizontal bars, the list the giving page already uses (.em-bars). items: {name,n,text,url,sub}
function indBars(items,label){
  const high=Math.max(...items.map(x=>x.n),1);
  return `<ol class="rank-rows em-bars" style="${barRoom(items.map(x=>x.text))}" aria-label="${esc(label)}">${items.map(x=>`<li class="rank-row" data-n="${x.n}"><span class="rank-label">${x.url?`<a class="textlink" href="${esc(x.url)}"${x.stay?' data-stay':''}>${esc(x.name)}</a>`:esc(x.name)}${x.sub?` <small>${esc(x.sub)}</small>`:''}</span>${barMark(x.n,high,esc(x.text))}</li>`).join('')}</ol>`;
}
// One small column chart: a column a quarter, `high` the tallest value of all the charts drawn beside it, so heights compare
function indColumns(values,high,alt){
  const step=100/values.length;
  return `<svg class="ind-columns" viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="${esc(alt)}">${values.map((v,i)=>`<rect x="${(i*step).toFixed(2)}" y="${(40-Math.max(38*(v||0)/high,.5)).toFixed(2)}" width="${(step*.74).toFixed(2)}" height="${Math.max(38*(v||0)/high,.5).toFixed(2)}" fill="currentColor"${v?'':' opacity=".3"'}/>`).join('')}</svg>`;
}
const indFigure=(title,body,text)=>`<section class="ind-figure">${band(title)}${body}${text?caption(text):''}</section>`;
// The table of a tab: search, filters, sort, CSV of every column, pages. A filter's options come from the rows; an unknown value in an address is ignored.
const indSearch=new WeakMap();
function indGrid(s){
  const text=r=>{let v=indSearch.get(r);if(v===undefined)indSearch.set(r,v=norm(s.search(r)));return v;};
  const on=s.filters.map(f=>[f,pick(f.options,query[f.key],f.fallback||'')]);
  const q=query.q||'', order=pick(s.sorts,query.sort,s.first);
  const kept=s.rows.filter(r=>on.every(([f,v])=>!v||f.test(r,v))&&matches(text(r),q));
  const rows=kept.slice().sort(s.sorts[order][1]), pager=pagination(rows.length,s.per||15);
  const head=s.columns.map(c=>c.sort?sortable(c.head,c.sort,s.first,c.cls||''):th(c.head,c.cls||'')).join('');
  const body=pager.take(rows).map(r=>`<tr data-row="${esc(r[s.key])}">${s.columns.map((c,i)=>i?`<td data-label="${esc(c.head)}" class="${c.cls||''}">${c.cell(r)}</td>`:`<th scope="row" class="${c.cls||''}">${c.cell(r)}</th>`).join('')}</tr>`).join('');
  const touched=q||on.some(([f,v])=>v!==(f.fallback||''))||s.touched;
  return `<section class="ind-table-block" id="${esc(s.name)}">${band(s.title,s.note?caption(s.note):'')}`+
    filterbar([filter(s.placeholder),...on.map(([f,v])=>select(f.key,f.label,f.options,v)),select('sort','Sort by',Object.fromEntries(Object.entries(s.sorts).map(([k,v])=>[k,v[0]])),order,'sorter')])+
    resultbar(rows.length,'of '+wordCount(s.rows.length,...s.unit),(touched?resetLink(page+'/'+param):'')+exportButton(s.name,rows))+
    (s.total?s.total(rows):'')+
    (rows.length?table(head,body,'directory ind-table')+pager.html:noResults(page+'/'+param))+'</section>';
}
const indDown=k=>(a,b)=>(Number(b[k]||-1e15)-Number(a[k]||-1e15)), indLate=k=>(a,b)=>{const x=indDay(a[k]),y=indDay(b[k]);return x<y?1:x>y?-1:0;}, indName=k=>(a,b)=>sortText(a[k],b[k]);

// ---------- the tabs ----------
function indCommittees(){
  const C=indT('ai-political-committees'),D=indT('ai-committee-donors'),n=C.length,all=indSum(C,'from_outside_usd'),only=indFunderOnly(C);
  setTitle('AI political committees');
  const rank=C.slice().sort(indDown('from_outside_usd'));
  return container(headline(indStamp,'Political committees active on AI',
    `${esc(capital(numberWord(n)))} federal committees, ${esc(indCommitteesSpan(C,longDate))}, from their reports to the Federal Election Commission.${only.length?` ${esc(capital(numberWord(only.length)))} of them, ${esc(indAnd(only.map(r=>r.committee)))}, are listed only because of who funds them.`:''}`)+
    indFigure('Money from outside donors',`<p class="ind-point"><strong data-total="${all}">${indBig(all)}</strong> reached the ${esc(numberWord(n))} committees from outside donors. Money passed between them is counted once.</p>`+
      indBars(rank.map(r=>({name:r.committee,sub:r.money_group==='Other committees'?'':r.money_group,n:indCents(r.from_outside_usd),text:cash(indCents(r.from_outside_usd)),url:r.fec_url})),'Receipts from outside donors by committee'),
      'Transfers between these committees, refunds and bank interest are left out. Each name opens the committee’s page at the FEC.')+
    indGrid({name:'ai-committee-donors',key:'donor_key',title:'Who gave',note:'One line a donor and committee',rows:D,unit:['donor line'],placeholder:'Find a donor, employer or state',
      search:r=>[r.donor,r.names_as_filed,r.employer_as_filed,r.state,r.committee,r.donor_kind].join(' '),
      filters:[{key:'committee',label:'Committee',options:indOptions(D,'committee','All committees'),test:(r,v)=>r.committee===v},{key:'kind',label:'Kind of donor',options:indOptions(D,'donor_kind','All kinds of donor'),test:(r,v)=>r.donor_kind===v}],
      sorts:{amount:['Largest amount',indDown('amount_usd')],date:['Latest gift',indLate('last_date')],name:['Donor A–Z',indName('donor')]},first:'amount',
      total:rows=>`<p class="ind-total">These lines add up to <b data-total="${indSum(rows,'amount_usd')}">${cash(indSum(rows,'amount_usd'))}</b>.</p>`,
      columns:[{head:'Donor',sort:'name',cls:'namecol',cell:r=>esc(r.donor)+`<small>${esc([r.donor_kind,r.state,r.employer_as_filed?'Employer as filed: '+r.employer_as_filed.split('|').join('; '):''].filter(Boolean).join(' · '))}</small>`},
        {head:'Committee',cls:'ind-text',cell:r=>esc(r.committee)},{head:'Amount',sort:'amount',cls:'moneycol',cell:r=>cash(indCents(r.amount_usd))},
        {head:'Last gift',sort:'date',cls:'datecol',cell:r=>date(r.last_date)},{head:'Source',cell:r=>external(r.filing_url,'FEC report')}]})+
    indRead(['ai-committees-counted-once','ai-committees-undisclosed','ai-committee-money-by-race'])+
    indHow('A committee is listed if its own website states an AI policy aim, if its federal registration names a listed committee, or if half or more of its receipts came from a nonprofit that states such an aim. The listing says nothing about its other work.',
      'The lines name donors. They add up to slightly less than the total above, because small gifts are reported as one sum without names.',
      'Company employee committees, Anthropic’s among them, are not on the list. A gift from a person is that person’s, not the employer’s. The employer is the one written on the receipt.',indCsv('ai-political-committees','The committees')+' · '+indCsv('ai-committee-donors','The donor lines')+' · '+indCsv('ai-committee-transfers','Transfers between the committees')));
}
const indOwnWords={'no own report':'No own report','no activity':'Report marked “no activity”','no filing found':'No filing found'};
const indOwn=r=>r.own_state==='amount'?cash(indCents(r.own_amount_usd)):`<span class="muted">${esc(indOwnWords[r.own_state]||r.own_state)}</span>`+(indCents(r.own_printed_usd)?`<small>It prints ${cash(indCents(r.own_printed_usd))}</small>`:'');
// The bought or owned units whose reports count for a company, by the lobbying table's own column: with reports of their own, and named by outside firms
let indUnitCache=null;
const indUnits=name=>{
  if(!indUnitCache){const filings=indT('ai-lobbying-filings');rowsNeeded([filings]);indUnitCache=new Map();for(const r of filings)if(r.unit!==r.company){
    if(!indUnitCache.has(r.company))indUnitCache.set(r.company,{own:[],firms:[]});
    const u=indUnitCache.get(r.company),k=r.filer==='unit of the company'?'own':'firms';for(const name of r.unit.split(' and '))if(!u[k].includes(name))u[k].push(name);}
    for(const u of indUnitCache.values()){u.own=sorted(u.own);u.firms=sorted(u.firms.filter(x=>!u.own.includes(x)));}}
  return indUnitCache.get(name)||{own:[],firms:[]};
};
const indUnitQuarter=(name,quarter)=>sorted(unique(indT('ai-lobbying-filings').filter(r=>r.company===name&&r.quarter===quarter&&r.filer==='unit of the company'&&indCents(r.amount_usd)).map(r=>r.unit)));
const indFirms=r=>indCents(r.firms_amount_usd)?cash(indCents(r.firms_amount_usd)):`<span class="muted">${Number(r.firms_reports_under_5000)?'Under $5,000':Number(r.firms_reports)?'No amount':'None'}</span>`;
const indLobbyLink=r=>r.own_filing_url?external(r.own_filing_url,'Report'):external(r.search_url,'Register search');
const indLobbyFor=(rows,quarters,k='own_amount_usd')=>{const by=indexBy(rows,'quarter');return quarters.map(q=>indCents(by.get(q)?.[k])||0);};
function indLobbying(){
  const Q=indT('ai-lobbying-quarters'),quarters=unique(Q.map(r=>r.quarter)).sort(),last=quarters.at(-1),firms=unique(Q.map(r=>r.company));
  const taxed=unique(Q.filter(r=>r.quarter===last&&/^c$/i.test(r.own_method)).map(r=>r.company));
  setTitle('Lobbying by AI companies');
  const top=descending(Q.filter(r=>r.quarter===last&&r.company_kind!=='advocacy body'&&r.own_state==='amount'),r=>indCents(r.own_amount_usd)).slice(0,8).map(r=>r.company);
  const lines=top.map(c=>[c,indLobbyFor(Q.filter(r=>r.company===c),quarters)]),high=Math.max(...lines.flatMap(x=>x[1]),1);
  const chart=`<div class="ind-multiples">${lines.map(([c,v])=>`<div data-company="${esc(c)}" data-n="${v.at(-1)}"><span>${esc(c)}</span><b>${indBig(v.at(-1))}</b>${indColumns(v,high,c+': own lobbying expenses by quarter, '+quarters[0]+' to '+last+', '+cash(v.at(-1))+' in the last')}</div>`).join('')}</div>`;
  return container(headline(indStamp,'Lobbying by AI companies',
    `Federal lobbying reports of ${count(firms.length)} companies and advocacy bodies, ${esc(quarters[0])} to ${esc(last)}, from the register at lda.gov.`)+
    indFigure('What the companies spend, quarter by quarter',chart,`The ${esc(numberWord(top.length))} companies with the highest own expenses in ${esc(last)}, the amount shown. One column a quarter from ${esc(quarters[0])}, all on one scale.`)+
    indGrid({name:'ai-lobbying-quarters',key:'company_quarter',title:'Every company and quarter',rows:Q,unit:['line'],placeholder:'Find a company or quarter',
      search:r=>[r.company,r.company_kind,r.quarter,r.own_state].join(' '),
      filters:[{key:'company',label:'Company',options:indOptions(Q,'company','All companies'),test:(r,v)=>r.company===v},{key:'kind',label:'Kind',options:indOptions(Q,'company_kind','All kinds'),test:(r,v)=>r.company_kind===v},{key:'year',label:'Year',options:indOptions(Q,'year','All years'),test:(r,v)=>r.year===v}],
      sorts:{date:['Latest quarter',(a,b)=>indLate('quarter')(a,b)||indDown('own_amount_usd')(a,b)],amount:['Largest own expenses',indDown('own_amount_usd')],firms:['Most to outside firms',indDown('firms_amount_usd')],name:['Company A–Z',(a,b)=>indName('company')(a,b)||indLate('quarter')(a,b)]},first:'date',
      columns:[{head:'Company',sort:'name',cls:'namecol',cell:r=>indCompanyLink('lobby',r.company)+`<small>${esc(r.company_kind)}</small>`},{head:'Quarter',sort:'date',cls:'datecol',cell:r=>esc(r.quarter)},
        {head:'Own report',sort:'amount',cls:'moneycol',cell:indOwn},{head:'Outside firms',sort:'firms',cls:'moneycol',cell:indFirms},{head:'Source',cell:indLobbyLink}]})+
    indRead(['ai-lobbying-growth','ai-lobbyists-former-posts','ai-lobbying-bills'])+
    indHow('A company’s own report already includes what it paid outside firms. The two columns are never added.','The last version of each report counts. A report names subjects, not a position on them. Companies may choose among three ways to work out their expenses, so small differences between companies mean little.'+(taxed.length?` ${esc(indAnd(taxed))} use a tax-code method that can count more than the others’.`:''),
      'Units a company owns, such as Waymo, LinkedIn and X Corp., can file reports of their own. Those amounts are in no figure on this tab. They stand on the company’s page and in the download, as do subcontracts between firms. No record read here says whether the parent’s amount includes them.',indCsv('ai-lobbying-quarters','The quarters')+' · '+indCsv('ai-lobbying-filings','Every report')+' · '+indCsv('ai-lobbying-firms','The outside firms')+' · '+indCsv('ai-lobbyists','The lobbyists')));
}
const indYears=[2021,2022,2023,2024,2025,2026,2027], indFy=y=>'fy'+y+'_usd';
const indAgencyAll=()=>indT('ai-contracts-by-agency').filter(r=>r.agency==='All agencies');
const indContractsTo=()=>indMax(indT('ai-contracts-by-agency'),'latest_action');
const indDefenseTo=()=>indMax(indT('ai-contracts-by-agency').filter(r=>r.agency==='Department of Defense'),'latest_action');
// Defense contracts reach USAspending.gov late, so their end is named beside the end of the others
const indContractsSpan=(say=date)=>{const end=indContractsTo(),d=indDefenseTo();return say('2020-10-01')+' to '+(d&&d<end?indUntil(d,[['other agencies',end]],say).replace(' (',' for Defense ('):say(end));};
const indAgreementMonth=a=>longDate(a.announced.slice(0,7));
const indAgreementText=a=>`Not in these records: a Defense Department agreement announced in ${indAgreementMonth(a)} with a ceiling of ${indRoundBig(indCents(a.ceiling_usd))}. A ceiling is the most that could be paid.`+(a.signed_usd?` The department’s notice says ${cash(indCents(a.signed_usd))} was committed at signing.`:'');
// What the dated events on the government page say came after an agreement; today only Anthropic's has such events
const indAgreementSince=c=>{if(c.con!=='Anthropic')return '';
  const at=words=>gov.events.find(r=>r.kind==='dispute'&&r.text.startsWith(words)),risk=at('The Pentagon labels Anthropic a supply chain risk'),stopped=at('The Pentagon says it has stopped using Anthropic’s products'),month=r=>longDate(r.date.slice(0,7));
  return risk&&stopped?`The department labeled Anthropic a supply chain risk in ${month(risk)} and said in ${month(stopped)} that it had stopped using its products. No record read here says what became of the agreement.`:'';};
const indAgreementBlock=a=>note(esc(indAgreementText(a)))+links([external(a.official_url,'The department’s notice','textlink'),external(a.url,'The company’s announcement','textlink'),briefIs('ai-federal-contracts')?link('analysis/ai-federal-contracts','Federal contracts with AI companies','textlink'):'']);
const indYearBars=(rows,end)=>indYears.map(y=>({name:'Fiscal '+y,sub:indQuarterEnd(y+' Q3')>end?'so far':'',n:indSum(rows,indFy(y)),text:indBig(indSum(rows,indFy(y)))}));
function indContracts(){
  const F=indT('ai-federal-contracts'),A=indAgencyAll().filter(r=>r.scope==='AI-first company'),end=indContractsTo(),held=A.filter(r=>indCents(r.total_usd)!==0);
  setTitle('Federal contracts and AI companies');
  const deals=Object.entries(indBeside().agreements),who=descending(held,r=>indCents(r.total_usd)),two=who.slice(0,2),all=indSum(A,'total_usd');
  const groups={a:'Awards to the company itself',b:'Other sellers, naming its AI product'};
  return container(headline(indStamp,'Federal contracts with AI companies',
    `Contract actions from October 1, 2020 to ${longDate(end)}, from USAspending.gov. Defense contracts reach that site later. The latest here is dated ${longDate(indDefenseTo())}, so recent Defense awards are missing.`)+
    indFigure('Money committed to AI-first companies',`<p class="ind-point"><strong data-total="${all}">${indBig(all)}</strong> committed to ${esc(numberWord(held.length))} of the ${count(A.length)} companies this site counts as AI-first. ${two.length===2?`${esc(two[0].company)} and ${esc(two[1].company)} hold ${pct(indSum(two,'total_usd'),all)} of it.`:''}</p>`+
      indBars(indYearBars(A,end),'Net obligations by fiscal year'),indEvery+' A fiscal year ends on September 30. Money the agencies legally committed, less what they took back.')+
    indGrid({name:'ai-federal-contracts',key:'award_key',title:'Every award',rows:F,unit:['award'],placeholder:'Find a company, agency or description',
      search:r=>[r.company,r.tool,r.recipient,r.parent,r.agency,r.sub_agency,r.description,r.award_id].join(' '),
      filters:[{key:'group',label:'Who sells',options:groups,fallback:'a',test:(r,v)=>r.award_group===v},{key:'company',label:'Company',options:indOptions(F,'company','All companies'),test:(r,v)=>r.company===v},{key:'agency',label:'Agency',options:indOptions(F,'agency','All agencies'),test:(r,v)=>r.agency===v}],
      sorts:{amount:['Largest commitment',indDown('obligated_usd')],date:['Latest signed',indLate('signed')],name:['Company A–Z',(a,b)=>indName('company')(a,b)||indDown('obligated_usd')(a,b)]},first:'amount',
      columns:[{head:'Company',sort:'name',cls:'namecol',cell:r=>indCompanyLink('con',r.company)+`<small>${esc(clip(r.description||r.award_id,120))}</small>`+(r.award_group==='b'?`<small>${esc(r.tool)}, sold by ${esc(r.recipient)}</small>`:'')},
        {head:'Agency',cls:'ind-text',cell:r=>esc(r.agency)+(r.vehicle==='true'?'<small>Agreement for later orders</small>':'')},{head:'Committed so far',sort:'amount',cls:'moneycol',cell:r=>indMoney(indCents(r.obligated_usd))},
        {head:'Signed',sort:'date',cls:'datecol',cell:r=>date(r.signed)},{head:'Source',cell:r=>external(r.url,'Award')}]})+
    indRead(['ai-federal-contracts','ai-tools-bought-by-name'])+
    indHow('An award counts for a company when the award’s own page names it as recipient or parent. The list also holds awards to other sellers whose text names an AI product. The two groups are shown apart and their money is never added.',
      'An award’s amount covers its whole life, including money committed before October 2020. The yearly figure above counts only actions from that date, so the two do not match for older contracts.',
      `This site chose the ${count(A.length)} companies and used no formula. The sums cover everything they sold, hardware included. The pages of the large companies, such as Microsoft, also give yearly totals for contracts of every kind.`,
      deals.length?`Not in these records, and in no sum here: Defense Department agreements with ${esc(indAnd(sorted(deals.map(([k])=>k))))}, announced in ${esc(indAnd(unique(deals.map(([,a])=>a.announced.slice(0,7)).sort()).map(longDate)))}, each with a ceiling of ${indRoundBig(indCents(deals[0][1].ceiling_usd))}. Money that reached a company through another contractor is not counted either.`:'',indCsv('ai-federal-contracts','The awards')+' · '+indCsv('ai-contracts-by-agency','By company and agency')+' · '+indCsv('ai-onegov-offers','Offers announced by the General Services Administration')));
}
const indTradeSpan=ch=>{const N=indT('member-trade-reports-not-read').filter(r=>r.report_chamber===ch),T=indT('member-ai-trades').filter(r=>r.report_chamber===ch);const a=indMax(N,'coverage_to'),b=indMax(T,'report_date');return a>b?a:b;};
const indTradeEnds=()=>['House','Senate'].map(c=>[c,indTradeSpan(c)]).filter(x=>x[1]);
const indUnread=(rows=indT('member-trade-reports-not-read'))=>indAnd(['House','Senate'].map(c=>[c,rows.filter(r=>r.report_chamber===c).length]).filter(x=>x[1]).map(([c,n])=>count(n)+' '+c+' report'+(n===1?'':'s')));
const indChose='The report forms have no field for who decided a trade, so a trade here does not show that the member chose it.';
// Both groups by one rule (tools/analyses_both46.py): people looked up, those with a trade, and the period of the comparison
const indBoth=()=>{const P=indT('ai-stock-trades-people'),cover=data.analyses.sources['ai-stock-trades-congress-and-officials'].coverage,of=g=>{const all=P.filter(r=>r.person_group===g),rows=all.filter(r=>r.with_trade==='1'),add=k=>rows.reduce((n,r)=>n+Number(r[k]),0);
  return {all,rows,trades:add('trades'),late:add('late_trades'),receipt:add('late_by_receipt'),annual:add('only_in_annual_report'),blind:all.filter(r=>r.result==='cannot be told').length};};return {congress:of('Congress'),officials:of('Executive branch'),cover};};
// a member without a trade is known before the table is here (data/first/held.js), so the page waits for nothing
const indTradesFor=m=>industryOn('trades')&&!(indT('member-ai-trades').held&&!heldFacts().values['member-ai-trades'].bioguide.includes(m.id))?indT('member-ai-trades').filter(r=>r.bioguide===m.id):[];
function indTrades(){
  const T=indT('member-ai-trades'),N=indT('member-trade-reports-not-read'),who=unique(T.map(r=>r.bioguide)),one=byKey.get(query.member);
  const rows=one?T.filter(r=>r.bioguide===one.id):T,{congress:cg,officials:ex,cover}=indBoth(),O=indT('officials-ai-trades').filter(r=>r.counted==='yes'&&r.report_kind==='trade report'),recent=T.filter(r=>r.transaction_date>=cover.trades_from),most=xs=>descending(xs,x=>x.n).filter((x,i,all)=>x.n>=all[Math.min(9,all.length-1)].n),offices=!one&&query.who==='officials';
  setTitle('Stock trades in AI and chip companies');
  const late='Reported after day '+cover.limit_days,line=(name,x)=>`<tr><th scope="row">${esc(name)}</th><td data-label="Looked up">${count(x.all.length)}</td><td data-label="With a trade">${count(x.rows.length)}</td><td data-label="Trades">${count(x.trades)}</td><td data-label="${esc(late)}">${count(x.late)}</td><td data-label="Only in an annual report">${x===cg?'not searched in full':count(x.annual)}</td></tr>`;
  const firms=most(Array.from(groupBy(O,'company'),([name,rs])=>({name,n:rs.length,sub:wordCount(unique(rs.map(r=>r.official_key)).length,'official')})));
  const reporter={key:'who',label:'Reported by',options:{'':'Members of Congress',officials:'Executive branch officials'},test:()=>true};
  const by=most(Array.from(groupBy(recent,'company'),([name,rs])=>({name,n:rs.length,sub:wordCount(unique(rs.map(r=>r.bioguide)).length,'member')})));
  const seat=r=>members.get(r.bioguide);
  return container(headline(indStamp,'Stock trades in AI and chip companies',
    'Trades that members of Congress and senior executive branch officials listed in trade reports, both counted by one rule. A trade on this list is not a sign of wrongdoing.')+
    indFigure('Both groups by one rule',`<p class="ind-point"><strong data-total="${cg.rows.length}">At least ${count(cg.rows.length)}</strong> of ${count(cg.all.length)} members of Congress and <strong data-total="${ex.rows.length}">${esc(numberWord(ex.rows.length))}</strong> of ${count(ex.all.length)} executive branch officials reported trades dated ${longDate(cover.trades_from)} or later in trade reports.</p>`+
      table(['Group','Looked up','With a trade','Trades',late,'Only in an annual report'].map(x=>th(x)).join(''),line('Congress',cg)+line('Executive branch',ex),'directory ind-table'),
      `Only trade reports count. The last column gives further trades that stand only in the President’s annual report and are in no other number. Members’ annual reports were opened only as a sample. One, by ${esc(cg.rows.filter(r=>Number(r.only_in_annual_report)).map(r=>r.name).join(' and '))}, lists ${count(cg.annual)} such trades. For ${count(ex.blind)} officials and ${esc(numberWord(cg.blind))} senator${cg.blind===1?'':'s'} nothing can be said, because their reports could not be read or none is listed. ${briefIs('ai-stock-trades-congress-and-officials')?link('analysis/ai-stock-trades-congress-and-officials','Every person, both groups in one table','textlink'):''}`)+
    indFigure('Members of Congress, trades since '+longDate(cover.trades_from),`<p class="ind-point"><strong data-total="${recent.length}">At least ${count(recent.length)}</strong> trades by ${count(cg.rows.length)} members, dated ${longDate(cover.trades_from)} or later. A longer period gives more: House reports filed January 1, 2023 to ${longDate(indTradeSpan('House'))}, Senate reports to ${longDate(indTradeSpan('Senate'))}. <strong data-total="${who.length}">At least ${count(who.length)}</strong> of ${count(people.length)} members reported ${count(T.length)} trades in the listed companies, all in the list below.${N.length?` ${esc(indUnread(N))} could not be read.`:''}</p>`+
      indBars(by.map(x=>({...x,text:wordCount(x.n,'trade'),url:update({who:null,company:x.name,dated:'recent',p:null}),stay:true})),'Members’ reported trades by company, the most traded'),
      'The companies with the most reported trades. The period is the same as for officials. A trade can be the member’s own or that of a spouse, child or trust.')+
    indFigure('Executive branch officials, trades since '+longDate(cover.trades_from),`<p class="ind-point"><strong data-total="${O.length}">At least ${count(O.length)}</strong> trades by ${esc(numberWord(ex.rows.length))} officials, dated ${longDate(cover.trades_from)} or later, in trade reports open on ${longDate(cover.index_read)}. ${count(ex.annual)} more stand only in the President’s annual report and are not in this list.</p>`+
      indBars(firms.map(x=>({...x,text:wordCount(x.n,'trade'),url:update({who:'officials',company:x.name,member:null,p:null}),stay:true})),'Officials’ reported trades by company, the most traded'),
      'The companies with the most reported trades. A trade can be the official’s own or that of a spouse or child.')+
    (offices?indGrid({name:'officials-ai-trades',key:'trade_id',title:'Every reported trade',rows:O,unit:['trade'],placeholder:'Find an official, company or post',
      search:r=>[r.official,r.post,r.company,r.asset_as_filed].join(' '),
      filters:[reporter,{key:'company',label:'Company',options:indOptions(O,'company','All companies'),test:(r,v)=>r.company===v},{key:'trade',label:'Purchase or sale',options:indOptions(O,'transaction','Purchases and sales'),test:(r,v)=>r.transaction===v}],
      sorts:{date:['Latest trade',indLate('trade_date')],amount:['Largest range',indDown('amount_low_usd')],name:['Official A–Z',(a,b)=>indName('official')(a,b)||indLate('trade_date')(a,b)]},first:'date',
      columns:[{head:'Official',sort:'name',cls:'namecol',cell:r=>esc(r.official)+`<small>${esc(r.post)}</small>`},{head:'Company',cls:'ind-text',cell:r=>esc(r.company)+(r.asset_kind==='stock'?'':`<small>${esc(r.asset_kind)}</small>`)},{head:'Trade',cell:r=>esc(capital(r.transaction))},
        {head:'Date',sort:'date',cls:'datecol',cell:r=>date(r.trade_date)},{head:'Report signed',cls:'datecol',cell:r=>date(r.signed)},{head:'Range as filed',sort:'amount',cls:'ind-range',cell:r=>esc(r.amount_as_filed)},{head:'Source',cell:r=>external(r.report_url,'Report')+(/^(by eye|text layer)/.test(r.how_read)?'<small>Scanned report</small>':'')}]}):
    indGrid({name:'member-ai-trades',key:'trade_id',title:one?'Trades reported by '+one.name:'Every reported trade',rows,touched:!!one,unit:['trade'],placeholder:'Find a member, company or state',
      search:r=>[r.member,r.company,r.asset_as_filed,r.ticker,r.state,stateNames[r.state],parties[r.party],r.owner].join(' '),
      filters:[...(one?[]:[reporter]),{key:'dated',label:'Date of trade',options:{'':'All dates',recent:longDate(cover.trades_from)+' or later'},test:(r,v)=>v!=='recent'||r.transaction_date>=cover.trades_from},{key:'company',label:'Company',options:indOptions(T,'company','All companies'),test:(r,v)=>r.company===v},{key:'trade',label:'Purchase or sale',options:indOptions(T,'transaction','Purchases and sales'),test:(r,v)=>r.transaction===v},{key:'owner',label:'Owner as filed',options:indOptions(T,'owner','All owners'),test:(r,v)=>r.owner===v}],
      sorts:{date:['Latest trade',indLate('transaction_date')],amount:['Largest range',indDown('amount_low_usd')],name:['Member A–Z',(a,b)=>sortText(seat(a)?compareName(seat(a)):a.member,seat(b)?compareName(seat(b)):b.member)||indLate('transaction_date')(a,b)]},first:'date',
      columns:[{head:'Member',sort:'name',cls:'namecol',cell:r=>seat(r)?oneName(seat(r)):esc(r.member)},{head:'Company',cls:'ind-text',cell:r=>esc(r.company)+(r.asset_type==='stock'?'':`<small>${esc(r.asset_type)}</small>`)+(r.manager_note?`<details class="ind-witnesses"><summary>Note in the report</summary>“${esc(r.manager_note)}”</details>`:'')},{head:'Trade',cell:r=>esc(capital(r.transaction))},
        {head:'Date',sort:'date',cls:'datecol',cell:r=>date(r.transaction_date)},{head:'Owner as filed',cell:r=>esc(capital(r.owner))},{head:'Range as filed',sort:'amount',cls:'ind-range',cell:r=>esc(r.amount_as_filed)},{head:'Source',cell:r=>external(r.report_url,'Report')+(/^scanned/.test(r.how_read||'')?'<small>Scanned report</small>':'')}]}))+
    indRead(['ai-stock-trades-congress-and-officials','member-ai-trades','officials-ai-stock-reports'])+
    indHow(`The list holds ${count(indT('member-ai-trades-by-company').length)} AI and chip companies chosen in advance. Other large companies are not on it. Funds that hold their shares are left out. The list is the same for both groups.`,indChose+' The same holds for officials.',
      `One rule for both groups in the first table: a trade is one line on a trade report, dated ${longDate(cover.trades_from)} or later. Shares, options and bonds count. Trades that stand only in an annual report count for neither group. The day of a report is the filing day for a member, as the House or the Senate lists it, and the signing day for an official. Counted from the day the ethics office stamped as received, ${count(ex.receipt)} of the President’s trades came after day ${cover.limit_days}, not ${count(Number(ex.rows.find(r=>r.official_key==='trump').late_trades))}.`,
      'Reports give a range, not a price. The ranges are not added up. The owner is the one the report gives. “Not stated” means the report names none.',
      N.length?`${esc(indUnread(N))} could not be read and ${N.length===1?'is':'are'} listed apart, so a member missing here may still have traded. ${indCsv('member-trade-reports-not-read','The reports not read')}`:'',
      indCsv('member-ai-trades','The trades')+' · '+indCsv('member-ai-trades-by-company','By company')+' · '+(industryTable('member-ai-trades-by-member')?indCsv('member-ai-trades-by-member','By member'):'')+' · '+indCsv('officials-ai-trades','Officials’ trades, with those only in the annual report')+' · '+indCsv('ai-stock-trades-people','Both groups by person')));
}
function indHearings(){
  const H=indT('ai-hearings-all'),W=indT('ai-hearing-witnesses'),held=H.filter(r=>r.status==='listed'),by=groupBy(W,'hearing_key'),last=indMax(held,'date');
  setTitle('Hearings on AI and chips');
  const years=sorted(unique(held.map(r=>r.year))),list=r=>by.get(r.hearing_key)||[];
  return container(headline(indStamp,'Congressional hearings on AI and chips',
    `Hearings since January 2019 whose title names AI, chips or self-driving vehicles, from the committees’ own pages and printed hearings. The latest is dated ${longDate(last)}.`)+
    indFigure('Hearings a year',`<p class="ind-point"><strong data-total="${held.length}">${count(held.length)}</strong> hearings, with ${count(W.filter(r=>r.hearing_status==='listed').length)} witness places.</p>`+
      indBars(years.map(y=>({name:y,sub:y===last.slice(0,4)?'to '+date(last).replace(/, \d+$/,''):'',n:held.filter(r=>r.year===y).length,text:count(held.filter(r=>r.year===y).length),url:update({year:y,p:null}),stay:true})),'Hearings by year'),'Hearings that were postponed or cancelled are in the table and not in these counts.')+
    indGrid({name:'ai-hearings-all',key:'hearing_key',title:'Every hearing',rows:H,unit:['listed sitting'],placeholder:'Find a title, committee or witness',
      search:r=>[r.title,r.committee,r.subcommittee,r.chamber,r.date,...list(r).map(w=>w.witness+' '+w.organization)].join(' '),
      filters:[{key:'chamber',label:'Chamber',options:indOptions(H,'chamber','Both chambers'),test:(r,v)=>r.chamber===v},{key:'subject',label:'Subject',options:indOptions(H,'subject','All subjects'),test:(r,v)=>r.subject===v},{key:'year',label:'Year',options:indOptions(H,'year','All years'),test:(r,v)=>r.year===v}],
      sorts:{date:['Latest',indLate('date')],amount:['Most witnesses',indDown('witnesses_listed')],name:['Title A–Z',indName('title')]},first:'date',per:10,
      columns:[{head:'Hearing',sort:'name',cls:'ind-title',cell:r=>esc(r.title)+(r.status==='listed'?'':`<small>${esc(capital(r.status))}, not counted</small>`)+(list(r).length?`<details class="ind-witnesses"><summary>${esc(wordCount(list(r).length,'witness','witnesses'))}</summary><ul>${list(r).map(w=>`<li><b>${esc(w.witness)}</b> ${esc(w.listed_as)}</li>`).join('')}</ul></details>`:'')},
        {head:'Date',sort:'date',cls:'datecol',cell:r=>date(r.date)},{head:'Committee',cls:'ind-text',cell:r=>esc(r.committee_short)+(r.subcommittee?`<small>${esc(r.subcommittee)}</small>`:'')},
        {head:'Source',cell:r=>r.official_url||r.printed_record_url?external(r.official_url||r.printed_record_url,r.official_url?'Official page':'Printed hearing'):'<span class="muted">No page opens</span>'}]})+
    indRead(['ai-hearings-by-year','who-testifies-on-ai','hearings-in-the-record'])+
    indHow('A hearing is in when its title names the subject. A hearing that turned to AI under another title is not here. Markups, briefings and nominations are out.','A witness is listed with the organization the committee printed. That says nothing about the witness’s view. A company’s page also counts the witnesses of units it owns, and names them. A person listed by a former post counts for no company.',
      indCsv('ai-hearings-all','The hearings')+' · '+indCsv('ai-hearing-witnesses','The witnesses')+' · '+indCsv('ai-witness-organizations','Their organizations')));
}
function indGiving(){
  setTitle('Employees’ giving and company gifts');
  return container(headline(indStamp,'Employees’ giving and company gifts',
    'Compare personal gifts linked to '+numberWord(empAll().length)+' employers and see what companies gave to the 2025 inaugural committee.')+
    employersSection()+twoCompaniesSection()+inaugSection());
}
// ---------- the overview ----------
// The first employer's total rests on equal receipts from one giver; one of them also stands in the committees' total
const indOneDonor=()=>Number(empFact('first_two_lines_count'))*indCents(empFact('first_two_lines_amount'));
const indOverlap=()=>industryOn('committees')&&indT('ai-political-committees').some(r=>[1,2].some(n=>empFact('first_two_lines_committee_'+n)===r.committee));
const indTile=(path,number,label,end,q={})=>anchor(href(path,q),`<strong>${esc(number)}</strong><span>${esc(label)}</span><small>${esc(end)}</small>`,'ind-tile');
function indOverview(){
  setTitle('AI companies in Washington');
  const figures=()=>{const tiles=[];
  if(industryOn('committees')){const C=indT('ai-political-committees');tiles.push(indTile('industry/committees',indBig(indSum(C,'from_outside_usd')),'given to '+numberWord(C.length)+' political committees active on AI'+(indFunderOnly(C).length?', '+numberWord(indFunderOnly(C).length)+' of them listed only because of who funds them':''),'To '+indCommitteesTo(C)));}
  if(industryOn('lobbying')){const Q=indT('ai-lobbying-quarters'),last=unique(Q.map(r=>r.quarter)).sort().at(-1),now=Q.filter(r=>r.quarter===last&&r.company_kind!=='advocacy body'&&r.own_state==='amount');
    tiles.push(indTile('industry/lobbying',indBig(indSum(now,'own_amount_usd')),'in lobbying expenses reported by '+numberWord(now.length)+' AI and tech companies in one quarter',quarterWords(last)));}
  if(industryOn('contracts')){const A=indAgencyAll().filter(r=>r.scope==='AI-first company'),end=indContractsTo(),y=indYears.filter(y=>indQuarterEnd(y+' Q3')<=end).at(-1);
    tiles.push(indTile('industry/contracts',indBig(indSum(A,indFy(y))),'in federal contracts of every kind, not only AI, committed to AI-first companies in fiscal '+y,'To '+date(indQuarterEnd(y+' Q3'))+(indDefenseTo()<=indQuarterEnd(y+' Q3')?', recent Defense awards missing':'')));}
  if(industryOn('trades')){const {congress:cg,officials:ex,cover}=indBoth(),ends=[...indTradeEnds(),['officials’',cover.index_read]],one=unique(ends.map(x=>x[1].slice(0,4))).length===1;
    tiles.push(indTile('industry/trades','At least '+count(cg.rows.length+ex.rows.length)+' people','reported trades in AI and chip companies since '+longDate(cover.trades_from)+': '+count(cg.rows.length)+' members of Congress and '+numberWord(ex.rows.length)+' senior officials',ends.map(([c,d],i)=>c+(i?'':' reports')+' to '+(one&&i<ends.length-1?date(d).replace(/, \d+$/,''):date(d))).join(', ')));}
  if(industryOn('hearings')){const H=indT('ai-hearings-all'),held=H.filter(r=>r.status==='listed');tiles.push(indTile('industry/hearings',count(held.length)+' hearings','in Congress on AI or chips since '+indMin(held,'year'),'To '+date(indMax(held,'date'))));}
  const top=empAll()[0];tiles.push(indTile('industry/giving',indBig(Math.round(Number(top.counted_once_usd)*100)),'in personal gifts from people linked to '+top.employer+', '+indRoundBig(indOneDonor())+' of it from one donor','Filings to '+empFact('filings_received_to')));
  return `<nav class="ind-tiles" aria-label="Main figures">${tiles.join('')}</nav>`+
    note('The tiles overlap and cannot be added.'+(indOverlap()?` A gift of ${indBig(indCents(empFact('first_two_lines_amount')))} from ${esc(empFact('first_two_lines_giver'))} is in two of them.`:''));};
  const story=id=>storyMap.get(id)?link('analysis/'+id,storyMap.get(id).title,'textlink'):'';
  return container(headline(indStamp,'AI companies in Washington','Official records on the money, lobbying, contracts, stock trades and hearings around the AI industry.')+
    (heldFacts()?.industryFigures??figures())+  // as the build drew them, without the tables they are counted from
    (industryOn('companies')?`<p class="ind-more">${link('companies','See the same records company by company','textlink')}</p>`:'')+briefsNewest()+industryCharts()+
    `<nav class="reading-list" aria-label="More on the rules">${stamp('More on this side of the site')+links([link('release','Could a first release be stopped?','textlink'),link('chips','Chip exports to China','textlink'),link('bills',wordCount(laws.length,'bill')+' in Congress','textlink'),story('frontier'),story('evaluators'),link('methodology','How it is counted','textlink')])}</nav>`);
}
function quarterWords(q){const [y,n]=q.split(' Q');return ['January to March','April to June','July to September','October to December'][n-1]+' '+y;}
const indPages={'':indOverview,committees:indCommittees,lobbying:indLobbying,contracts:indContracts,trades:indTrades,hearings:indHearings,giving:indGiving};
const industryPage=()=>Object.hasOwn(indPages,param)&&(!param||industryOn(param))?indPages[param]():missing('page','industry');

// ---------- companies ----------
// One name a company in each table. Units and names come from the tables' own sources: LinkedIn, Waymo and X Corp. from the name map of the
// lobbying table (sources/edition-washington-20261223/ai-lobbying/map.tsv), YouTube from ai-companies/owners.tsv beside it. `also` holds words for the
// site search, `before` a witness name from before the purchase. A company is shown when at least two kinds of record hold a line for it.
const indCompanyNames=[
  {key:'anthropic',name:'Anthropic',lobby:'Anthropic',emp:'anthropic',inaug:'Anthropic',con:'Anthropic',trade:'Anthropic',wit:['Anthropic'],org:'anthropic'},
  {key:'openai',name:'OpenAI',lobby:'OpenAI',emp:'openai',con:'OpenAI',trade:'OpenAI',wit:['OpenAI'],org:'openai'},
  {key:'google',name:'Google',lobby:'Google',emp:'google',inaug:'Google (Alphabet)',con:'Google',trade:'Alphabet',wit:['Google','Waymo','YouTube'],also:'alphabet deepmind youtube',org:'google'},
  {key:'microsoft',name:'Microsoft',lobby:'Microsoft',emp:'microsoft',inaug:'Microsoft',con:'Microsoft',trade:'Microsoft',wit:['Microsoft','LinkedIn'],org:'microsoft'},
  {key:'meta',name:'Meta',lobby:'Meta',emp:'meta',inaug:'Meta',con:'Meta',trade:'Meta',wit:['Meta'],org:'meta'},
  {key:'amazon',name:'Amazon',lobby:'Amazon',emp:'amazon',inaug:'Amazon',con:'Amazon Web Services',trade:'Amazon',wit:['Amazon','Amazon Web Services'],org:'amazon'},
  {key:'nvidia',name:'Nvidia',lobby:'Nvidia',emp:'nvidia',inaug:'Nvidia',con:'Nvidia',trade:'Nvidia',wit:['Nvidia'],org:'nvidia'},
  {key:'xai',name:'xAI',lobby:'xAI',inaug:'X Corp.',con:'xAI',trade:'xAI',wit:['xAI','X Corp.'],before:'Twitter',org:'xai',also:'twitter x grok'},
  {key:'amd',name:'AMD',lobby:'AMD',emp:'amd',trade:'AMD',wit:['Advanced Micro Devices (AMD)']},{key:'intel',name:'Intel',lobby:'Intel',emp:'intel',trade:'Intel',wit:['Intel']},
  {key:'apple',name:'Apple',lobby:'Apple',emp:'apple',trade:'Apple',wit:['Apple']},{key:'broadcom',name:'Broadcom',emp:'broadcom',trade:'Broadcom',wit:['Broadcom']},
  {key:'qualcomm',name:'Qualcomm',emp:'qualcomm',trade:'Qualcomm',wit:['Qualcomm']},{key:'micron',name:'Micron',emp:'micron',trade:'Micron',wit:['Micron Technology']},
  {key:'ibm',name:'IBM',lobby:'IBM',inaug:'IBM',con:'IBM',conNot:'Red Hat, which IBM owns, is not in this sum.',trade:'IBM',wit:['IBM']},{key:'oracle',name:'Oracle',lobby:'Oracle',con:'Oracle',trade:'Oracle',wit:['Oracle']},
  {key:'salesforce',name:'Salesforce',lobby:'Salesforce',trade:'Salesforce',wit:['Salesforce']},{key:'databricks',name:'Databricks',lobby:'Databricks',con:'Databricks',wit:['Databricks']},
  {key:'palantir',name:'Palantir',lobby:'Palantir',con:'Palantir',trade:'Palantir',wit:['Palantir']},{key:'anduril',name:'Anduril',lobby:'Anduril',con:'Anduril',wit:['Anduril']},
  {key:'scale-ai',name:'Scale AI',lobby:'Scale AI',inaug:'Scale AI / SEAL',con:'Scale AI',trade:'Scale AI',wit:['Scale AI'],org:'scale'},{key:'spacex',name:'SpaceX',lobby:'SpaceX',trade:'SpaceX',wit:['SpaceX']},
  {key:'coreweave',name:'CoreWeave',lobby:'CoreWeave',con:'CoreWeave',trade:'CoreWeave',wit:['CoreWeave']},{key:'cohere',name:'Cohere',lobby:'Cohere',con:'Cohere',wit:['Cohere']},
  {key:'hugging-face',name:'Hugging Face',lobby:'Hugging Face',con:'Hugging Face',wit:['Hugging Face'],org:'huggingface'},{key:'perplexity',name:'Perplexity',lobby:'Perplexity',con:'Perplexity',wit:['Perplexity']},
  {key:'c3-ai',name:'C3.ai',con:'C3.ai',wit:['C3 AI']},{key:'shield-ai',name:'Shield AI',con:'Shield AI',wit:['Shield AI']},
  {key:'andreessen-horowitz',name:'Andreessen Horowitz',lobby:'Andreessen Horowitz',donor:'A16Z CAPITAL MANAGEMENT, LLC',also:'a16z',wit:['Andreessen Horowitz']}];
// the rows of one company in each table; null where its table is held back or absent
const indFacts=c=>{
  const on=(tab,rows)=>industryOn(tab)?rows():null;
  return {
    lobby:on('lobbying',()=>indT('ai-lobbying-quarters').filter(r=>r.company===c.lobby)),firms:on('lobbying',()=>indT('ai-lobbying-firms').filter(r=>r.company===c.lobby)),
    giving:empAll().filter(r=>r.employer_key===c.emp),gifts:on('committees',()=>indT('ai-committee-donors').filter(r=>c.donor&&r.donor===c.donor)),
    inaug:inaugural.rows.filter(r=>r.company===c.inaug),
    agency:on('contracts',()=>indAgencyAll().filter(r=>r.company===c.con)),awards:on('contracts',()=>indT('ai-federal-contracts').filter(r=>r.company===c.con&&r.award_group==='a')),
    named:on('contracts',()=>indT('ai-federal-contracts').filter(r=>r.company===c.con&&r.award_group==='b')),
    people:on('hearings',()=>indT('ai-hearing-witnesses').filter(r=>r.hearing_status==='listed'&&c.wit.includes(r.organization_normalized)))};
};
const indKinds=f=>[f.lobby&&(f.firms.length||f.lobby.some(r=>r.own_state==='amount'||indCents(r.units_own_amount_usd))),f.giving.length,f.gifts?.length,f.inaug.length,f.awards&&(f.awards.length||f.named.length||f.agency.some(r=>indCents(r.total_usd))),f.people?.length].filter(Boolean).length;
let indCompanyCache=null;
const indCompanies=()=>indCompanyCache||(indCompanyCache=industryOn('companies')?indCompanyNames.map(c=>({...c,facts:indFacts(c)})).filter(c=>indKinds(c.facts)>=2):[]);
// companies one kind of record short whose gift stands in the inaugural report but not in this site's table
const indNearly=()=>{const shown=new Set(indCompanies().map(c=>c.key));return indCompanyNames.filter(c=>!shown.has(c.key)&&!c.inaug&&indBeside().searched[c.name]&&indKinds(indFacts(c))===1).map(c=>c.name);};
const indInaugReport=()=>external(inaugural.rows[0].url,'The report','textlink');
const indCompanyLink=(field,name)=>{const c=indCompanies().find(x=>x[field]===name);return c?link('company/'+c.key,name,'table-name'):`<span class="table-name">${esc(name)}</span>`;};
const indLatestOwn=c=>{const r=(c.facts.lobby||[]).filter(r=>r.own_state==='amount');return r.length?descending(r,x=>Number(x.quarter.replace(' Q','')))[0]:null;};
function companiesPage(){
  if(!industryOn('companies'))return missing('page','industry');
  setTitle('AI companies');
  const f=c=>c.facts,none='<span class="muted">None found</span>',out='<span class="muted">Not covered</span>',list=indCompanies();
  const last=industryOn('lobbying')?unique(indT('ai-lobbying-quarters').map(r=>r.quarter)).sort().at(-1):'';
  const inQ=c=>(f(c).lobby||[]).find(r=>r.quarter===last);
  const rows=sorted(list.filter(c=>matches(norm(c.name),query.q)),c=>c.name),lead=['anthropic','openai','google','microsoft','meta','amazon','nvidia','xai'];
  const shown=query.sort==='name'?rows:[...lead.map(k=>rows.find(c=>c.key===k)).filter(Boolean),...rows.filter(c=>!lead.includes(c.key))];
  const flat=c=>({company:c.name,lobbying_quarter:last,own_lobbying_usd:inQ(c)?.own_amount_usd??'',employee_gifts_usd:f(c).giving[0]?.counted_once_usd??'',committee_gifts_usd:f(c).gifts?.length?(indSum(f(c).gifts,'amount_usd')/100).toFixed(2):'',inaugural_gifts_usd:f(c).inaug.length?(sum(f(c).inaug)/100).toFixed(2):'',federal_contracts_usd:f(c).agency?.[0]?.total_usd??'',contracts_counted:f(c).agency?.[0]?.scope??'',defense_agreement_ceiling_usd:f(c).agency?indBeside().agreements[c.con]?.ceiling_usd??'':'',witness_places:f(c).people?.length??'',page:(briefData().base||'')+'#/company/'+c.key});
  const cols=[...(last?[['Own lobbying, '+last,c=>!inQ(c)?out:inQ(c).own_state==='amount'?cash(indCents(inQ(c).own_amount_usd)):indCents(inQ(c).units_own_amount_usd)?cash(indCents(inQ(c).units_own_amount_usd))+`<small>By ${esc(indAnd(indUnitQuarter(c.lobby,last)))}</small>`:'<span class="muted">No own report</span>'+(indCents(inQ(c).firms_amount_usd)?`<small>Outside firms ${cash(indCents(inQ(c).firms_amount_usd))}</small>`:'')]]:[]),
    ['Employees’ gifts',c=>f(c).giving.length?cash(indCents(f(c).giving[0].counted_once_usd)):out],
    ['Gift to 2025 inaugural',c=>f(c).inaug.length?cash(sum(f(c).inaug)):indBeside().searched[c.name]===''?none:indBeside().searched[c.name]?'<span class="muted">Not in this table</span>':out],
    ...(industryOn('contracts')?[['Contracts, all kinds',c=>!f(c).agency.length?out:(indCents(f(c).agency[0].total_usd)?cash(indCents(f(c).agency[0].total_usd)):none)+(c.con===c.name?'':`<small>${esc(c.con)} only</small>`)+(indCerner(c)?'<small>Includes Cerner throughout</small>':'')+(indBeside().agreements[c.con]?'<small>A Defense agreement is apart</small>':'')]]:[]),
    ...(industryOn('hearings')?[['Witness places',c=>f(c).people.length?count(f(c).people.length):none]]:[])];
  return container(headline('AI industry','AI companies, one by one','What the records on this site hold about each company. Each kind of money stands alone and is never added to another.')+
    filterbar([filter('Find a company'),select('sort','Sort by',{'':'Usual order',name:'Company A–Z'},query.sort==='name'?'name':'')])+
    resultbar(shown.length,'of '+wordCount(list.length,'company','companies'),(query.q?resetLink('companies'):'')+exportButton('ai-companies',shown,flat))+
    (shown.length?table(th('Company','namecol')+cols.map(([h])=>th(h,'moneycol')).join(''),shown.map(c=>`<tr data-dest="${esc(href('company/'+c.key))}" data-company="${c.key}"><th scope="row" class="namecol">${link('company/'+c.key,c.name,'table-name')}</th>${cols.map(([h,cell])=>`<td data-label="${esc(h)}" class="moneycol">${cell(c)}</td>`).join('')}</tr>`).join(''),'directory ind-table ind-companies'):noResults('companies'))+
    note('A company is listed when at least two kinds of record on this site hold a line for it. “Not covered” means the study or list behind that column did not look at the company. Employees’ gifts are the personal gifts of people whose employer or occupation entry names the company.'+(industryOn('contracts')?` Contracts are federal contracts of every kind, not only AI, ${esc(indContractsSpan())}.`:''))+
    (window.ledgerDirectory?'':note('<a class="textlink" href="./companies/index.html">More companies on plain pages</a>: every company with rows in at least three tables.'))+
    (indNearly().length?note(`${esc(indAnd(indNearly()))} stand in one kind of record here. The inaugural committee’s report also lists a gift from each, which is not in this site’s table, so they have no page. ${indInaugReport()}`):''));
}
// A list on a company page: the first rows, the rest one click away, with the whole list as CSV
function indList(name,rows,columns,first=6){
  const row=r=>`<tr>${columns.map(([h,cell,cls=''],i)=>i?`<td data-label="${esc(h)}" class="${cls}">${cell(r)}</td>`:`<th scope="row" class="${cls}">${cell(r)}</th>`).join('')}</tr>`;
  const draw=rs=>table(columns.map(([h,,cls=''])=>th(h,cls)).join(''),rs.map(row).join(''),'directory ind-table');
  return draw(rows.slice(0,first))+(rows.length>first?details('Show '+count(rows.length-first)+' more',draw(rows.slice(first))):'')+links([exportButton(name,rows)]);
}
const indBlock=(id,title,when,body,rows,dated=rows)=>`<section class="ind-block" id="${id}" data-rows="${rows}">${band(title,when&&dated?caption(esc(when)):'')}${body}</section>`;
// Oracle's contract sum counts Cerner by recipient name, also before the purchase
const indCerner=c=>{const o=indBeside().owners.Cerner,rows=(indBeside().recipients[c.con]||[]).filter(r=>/ORACLE HEALTH|CERNER/.test(r.name));return o&&o.owner===c.con&&rows.length?{...o,first:sum(rows,r=>r.cents['2021']||0)}:null;};
const indInaugNote=c=>{const o=indBeside().owners[c.inaug];return o&&o.owner===c.name&&c.facts.inaug.every(r=>r.date<o.bought)?`${c.inaug} made this gift before ${c.name} bought it on ${longDate(o.bought)}.`:'';};
const indOwner=(unit,label)=>external(indBeside().owners[unit].url,label||indBeside().owners[unit].source,'textlink');
const indPledge=c=>{
  const rows=c.key==='anthropic'?other.filter(r=>r.source==='pledge'):[],paid=rows.length?unique(indT('ai-committee-donors').filter(r=>r.donor===rows[0].recipient).map(r=>r.committee)):[];
  return {rows,text:paid.length?`${rows[0].name.replace(/ PBC$/,'')} announced ${indRoundBig(sum(rows))} for the nonprofit ${rows[0].recipient}, which gave to ${numberWord(paid.length)} of these committees. The filings do not trace the money.`:''};
};
const indPac=c=>c.emp?indCents(empData().byEmployer.find(r=>r.employer_key===c.emp&&r.category==='company_pac')?.counted_once_usd)||0:0;
const indContractNotes=c=>{
  const a=c.facts.agency[0],big=a.scope!=='AI-first company',cer=indCerner(c),names=unique((indBeside().recipients[c.con]||[]).map(r=>r.name.replace(/\.$/,'')));
  return [c.con===c.name?'':`Only ${c.con} is counted, not the rest of ${c.name}.`,
    cer?`The sum includes Cerner, which Oracle bought on ${longDate(cer.bought)}, for the whole period. ${indBig(cer.first)} of fiscal 2021 is from before the purchase.`:'',c.conNot||'',
    big&&indCents(a.total_usd)?`Single awards of the large companies are not listed here.${names.length?' Counted under the name'+(names.length===1?'':'s')+' '+names.join('; ')+'.':''}`:''].filter(Boolean);
};
const indLobbyNotes=c=>{
  const u=indUnits(c.lobby),own=c.facts.lobby.some(r=>r.own_state==='amount'),o=indBeside().owners,x=c.key==='xai'&&o['X Corp.']&&o.xAI;
  return [own?'The company’s own report includes what it paid outside firms.':c.facts.lobby.length?'The company filed no report of its own in this time.':'',
    x?`X Corp. (formerly Twitter), which xAI bought on ${longDate(o['X Corp.'].bought)}, files these reports. SpaceX acquired xAI on ${longDate(o.xAI.bought)}. SpaceX’s own records are not on this page.`:
      u.own.length?`Units with reports of their own: ${indAnd(u.own)}.${own?' No record read here says whether the company’s amount includes theirs.':''}`:'',
    u.firms.length?`Outside firms also name ${indAnd(u.firms)}.`:'',c.lobby==='Oracle'&&o.Cerner?`Cerner counts from its purchase on ${longDate(o.Cerner.bought)}.`:'',c.facts.lobby.some(r=>indCents(r.own_printed_usd))?'A report marked “no activity” has no column in the chart, even where it prints an amount.':'','The columns are not added.'].filter(Boolean);
};
const indWitnessNotes=c=>{
  const n=c.wit.slice(1).map(w=>[w,c.facts.people.filter(r=>r.organization_normalized===w).length]).filter(x=>x[1]),old=c.before?indT('ai-hearing-witnesses').filter(r=>r.hearing_status==='listed'&&r.organization_normalized===c.before):[];
  return [n.length?`Includes ${indAnd(n.map(([w,k])=>numberWord(k)+' '+w+' '+(k===1?'witness':'witnesses')))}.`:'',
    old.length?`${capital(numberWord(old.length))} witness${old.length===1?'':'es'} of ${c.before}, on ${indAnd(old.map(r=>date(r.date)))}, came before xAI bought it and ${old.length===1?'is':'are'} not counted.`:''].filter(Boolean);
};
function companyPage(c){
  if(!c)return missing('company','companies');
  setTitle(c.name);
  const f=c.facts,b=[],nothing=s=>`<p class="ind-none">${s}</p>`,name=esc(c.name);
  if(f.lobby){
    const Q=indT('ai-lobbying-quarters'),qs=unique(Q.map(r=>r.quarter)).sort(),span=qs[0]+' to '+qs.at(-1),own=indLobbyFor(f.lobby,qs),unit=indLobbyFor(f.lobby,qs,'units_own_amount_usd'),has=f.lobby.filter(r=>['amount','no activity'].includes(r.own_state)||[r.firms_reports,r.units_own_reports,r.subcontract_reports].some(Number));
    const use=own.some(Boolean)?own:unit,rows=has.slice().sort(indLate('quarter'));
    const units=unit.some(Boolean),peak=Math.max(...use,1),named=indUnits(c.lobby).own,whose=named.length===1?named[0]:'Units it owns';
    b.push(indBlock('lobbying','Lobbying by quarter',f.lobby.length?span:'',!f.lobby.length?nothing(`${name} is not among the companies searched in the lobbying register.`):!has.length?nothing(`None found in the federal lobbying register, ${esc(span)}.`):
      (use.some(Boolean)?`<figure class="ind-one">${indColumns(use,peak,(use===own?'Own':whose+':')+' lobbying expenses by quarter, '+span)}<figcaption>${use===own?'':'Reports of '+esc(named.length===1?named[0]:'units it owns').replace(/[.]$/,'')+'. '}One column a quarter. Highest: ${cash(peak)} in ${esc(qs[use.indexOf(peak)])}.</figcaption></figure>`:'')+
      indList('lobbying-by-quarter-'+c.key,rows,[['Quarter',r=>esc(r.quarter)],['Own report',indOwn,'moneycol'],...(units?[[whose,r=>indCents(r.units_own_amount_usd)?cash(indCents(r.units_own_amount_usd)):`<span class="muted">${Number(r.units_own_reports)?'No amount':'None'}</span>`,'moneycol']]:[]),['Outside firms',indFirms,'moneycol'],['Source',indLobbyLink]],4)+
      note(esc(indLobbyNotes(c).join(' '))+(c.key==='xai'&&indBeside().owners.xAI?' '+indOwner('xAI','The purchases in SpaceX’s SEC filing'):'')),has.length));
    const firms=f.firms.slice().sort(indDown('reports_total_usd'));
    b.push(indBlock('firms','Outside lobbying firms',f.lobby.length?span:'',firms.length?indList('lobbying-firms-'+c.key,firms,[['Firm',r=>esc(r.firm)+(r.role==='subcontractor'?'<small>Subcontractor</small>':'')],['Reports',r=>count(+r.reports)],['Fees reported',r=>indCents(r.reports_total_usd)?cash(indCents(r.reports_total_usd)):`<span class="muted">${Number(r.reports_under_5000)?'Under $5,000 a report':'No amount'}</span>`,'moneycol'],['From – to',r=>esc(r.first_quarter+' – '+r.last_quarter)],['Source',r=>external(r.latest_filing_url,'Latest report')]]):
      nothing(f.lobby.length?`None found in the federal lobbying register, ${esc(span)}.`:`${name} is not among the companies searched in the lobbying register.`),firms.length));
  }
  const g=f.giving[0];
  const pac=indPac(c),first=g&&g===empAll()[0]?indOneDonor():0;
  b.push(indBlock('giving','Employees’ giving',g?empFact('period_from')+' to '+empFact('filings_received_to'):'',g?`<p class="ind-point"><strong data-total="${indCents(g.counted_once_usd)}">${cash(indCents(g.counted_once_usd))}</strong> in personal federal gifts from people whose employer or occupation entry names ${name}: ${count(+g.names)} combinations of name and ZIP code. These gifts are the donors’ own.${first?` ${indRoundBig(first)} of it came from one donor, ${esc(empFact('first_two_lines_giver'))}.`:''}</p>${pac?note(`This includes ${cash(pac)} given to ${name}’s own political committee, which is not shown on this page.`):''}${c.key==='anthropic'?note(`This counts gifts to every federal committee since ${esc(empFact('period_from'))}. The member ledger counts gifts tied to members of Congress since ${date(oldest)}: ${cash(totalsAll.employee)}.`):''}${links([link('analysis/giving-by-employer','All '+numberWord(empAll().length)+' employers','textlink'),link('industry/giving','How the gifts were matched','textlink')])}`:
    nothing(`${name} is not among the ${esc(numberWord(empAll().length))} employers of the giving study.`),f.giving.length));
  if(f.gifts){
    const C=indT('ai-political-committees'),when=indCommitteesSpan(C),pledge=indPledge(c);
    b.push(indBlock('committees','Its own gifts to political committees active on AI',when,f.gifts.length?indList('committee-gifts-'+c.key,f.gifts,[['Committee',r=>esc(r.committee)+`<small>Given as ${esc(r.donor)}</small>`],['Amount',r=>cash(indCents(r.amount_usd)),'moneycol'],['First – last gift',r=>date(r.first_date)+' – '+date(r.last_date)],['Source',r=>external(r.filing_url,'FEC report')]]):
      nothing(`None found under the company’s name in the reports of the ${esc(numberWord(C.length))} listed committees, ${esc(when)}. Gifts by persons are not the company’s.${pac?' Its own political committee is not among the listed ones.':''}`)+
      (pledge.text?note(esc(pledge.text)+' '+pledge.rows.map(r=>external(r.url,'Announcement of '+date(r.date),'textlink')).join(' ')):''),f.gifts.length));
  }
  b.push(indBlock('inaugural','Gifts to the 2025 inaugural committee','',f.inaug.length?indList('inaugural-gifts-'+c.key,f.inaug,[['Name as filed',r=>esc(inaugFiled(r.name))],['Date',r=>date(r.date)],['Gift',r=>r.entry==='refund'?'Refund':r.inKind?'In kind':'Cash'],['Amount',r=>esc(inaugCash(r)),'moneycol'],['Source',r=>external(r.url,'Line '+r.line)]])+(indInaugNote(c)?note(esc(indInaugNote(c))+' '+indOwner(c.inaug)):''):
    nothing(inaugural.gap.some(s=>norm(s).startsWith(norm(c.name)))?`The committee’s report lists a gift by this company that is not in this site’s table. ${indInaugReport()}`:indBeside().searched[c.name]===''?`None found under the company’s name in the committee’s report received ${longDate(inaugural.received)}. ${indInaugReport()}`:`None in this site’s table, which covers ${esc(numberWord(unique(inaugural.rows.map(r=>r.company)).length))} companies in the committee’s report received ${longDate(inaugural.received)}.`),f.inaug.length));
  if(f.agency){
    const end=indContractsTo(),a=f.agency[0],when=indContractsSpan(),deal=indBeside().agreements[c.con],awards=f.awards.slice().sort(indDown('obligated_usd'));
    const text=f.named.filter(r=>r.named_in==='award description').length,late=f.named.length-text;
    const more=f.named.length?`<p class="ind-more">${link('industry/contracts',wordCount(text||late,'award')+' to other sellers '+((text||late)===1?'names':'name')+' its AI product'+(text&&late?', '+numberWord(late)+' more '+(late===1?'does':'do')+' in a later change':text?'':' in a later change'),'textlink',{group:'b',company:c.con})}</p>`:'';
    b.push(indBlock('contracts','Federal contracts',a?when:'',(!a?nothing(`${name} is not among the companies searched in the contract records.`):!indCents(a.total_usd)&&!awards.length?nothing(`None found under the company’s name in USAspending.gov, contract actions ${esc(when)}.`):
      `<p class="ind-point"><strong data-total="${indCents(a.total_usd)}">${cash(indCents(a.total_usd))}</strong> committed${c.con===c.name?'':' to '+esc(c.con)}. ${indEvery}</p>`+indBars(indYearBars([a],end),'Net obligations by fiscal year')+
      (awards.length?indList('federal-contracts-'+c.key,awards,[['Award',r=>esc(clip(r.description||r.award_id,110))],['Agency',r=>esc(r.agency),'ind-text'],['Committed so far',r=>indMoney(indCents(r.obligated_usd)),'moneycol'],['Signed',r=>date(r.signed)],['Source',r=>external(r.url,'Award')]]):'')+(indContractNotes(c).length?note(esc(indContractNotes(c).join(' '))+(indCerner(c)?' '+indOwner('Cerner'):'')):''))+(deal?indAgreementBlock(deal)+(indAgreementSince(c)?note(esc(indAgreementSince(c))+' '+link('government/timeline','The dated events','textlink')):''):'')+more,awards.length,awards.length||(a&&indCents(a.total_usd))));
  }
  if(f.people){
    const H=indT('ai-hearings-all').filter(r=>r.status==='listed'),when=date(indMin(H,'date'))+' to '+date(indMax(H,'date')),title=indexBy(H,'hearing_key');
    b.push(indBlock('hearings','Its people at hearings on AI or chips',when,(f.people.length?indList('hearing-witnesses-'+c.key,f.people.slice().sort(indLate('date')),[['Witness',r=>esc(r.witness)+`<small>${esc(r.listed_as)}</small>`],['Hearing',r=>esc(title.get(r.hearing_key)?.title||''),'ind-text'],['Date',r=>date(r.date)],['Committee',r=>esc(r.committee_short)],['Source',r=>r.official_url?external(r.official_url,'Official page'):'<span class="muted">No page opens</span>']]):
      nothing(`None found on the witness lists of the hearings, ${esc(when)}.`))+(indWitnessNotes(c).length?note(esc(indWitnessNotes(c).join(' '))+(c.wit.includes('YouTube')&&f.people.some(r=>r.organization_normalized==='YouTube')&&indBeside().owners.YouTube?' YouTube counts for Google, as in '+indOwner('YouTube','Alphabet’s annual report'):'')):''),f.people.length));
  }
  const trades=industryOn('trades')&&c.trade?indT('member-ai-trades').filter(r=>r.company===c.trade).length:0;
  const see=[orgPlainPage('companies/'+c.key,c.name),c.key==='anthropic'?link('','Anthropic and its network: the other side of this site','textlink'):'',c.key==='anthropic'?link('congress','Gifts from Anthropic’s people to members of Congress','textlink'):'',c.org&&orgMap.has(c.org)?link('organization/'+c.org,c.name+' in the organizations list','textlink'):'',
    trades?link('industry/trades',wordCount(trades,'reported trade')+' by members of Congress in '+c.trade,'textlink',{company:c.trade}):''].filter(Boolean);
  return container(bread([['companies','Companies'],[null,c.name]])+headline('Companies  /  One by one',c.name,'Official records that name the company, one kind at a time. Amounts of different kinds are not added together.',[shared()])+b.join('')+
    (see.length?`<nav class="reading-list" aria-label="More on ${name}">${stamp('More on '+c.name)+links(see)}</nav>`:''),'ind-company');
}
const companyRoute=()=>industryOn('companies')?companyPage(indCompanies().find(c=>c.key===param)):missing('page','industry');
// The same record in sentences, for the text directory (tools/reading.js)
function companyPlain(c){
  const f=c.facts,out=[],rows=(f.lobby||[]).filter(r=>r.own_state==='amount'),last=indLatestOwn(c);
  if(f.lobby){
    if(rows.length)out.push('Own lobbying expenses reported: '+cash(indCents(last.own_amount_usd))+' in '+last.quarter+'. Quarters with an amount: '+count(rows.length)+' from '+unique(rows.map(r=>r.quarter)).sort()[0]+'.');
    else out.push(f.lobby.length?'No own lobbying expenses found in the federal register for the quarters covered.':'Not among the companies searched in the lobbying register.');
    const printed=f.lobby.filter(r=>indCents(r.own_printed_usd));
    if(printed.length)out.push('Reports marked “no activity” that print an amount: '+printed.map(r=>r.quarter+', '+cash(indCents(r.own_printed_usd))).join('; ')+'.');
    const unit=descending(f.lobby.filter(r=>indCents(r.units_own_amount_usd)),r=>Number(r.quarter.replace(' Q','')))[0];
    if(unit)out.push('Reports by units it owns: '+cash(indCents(unit.units_own_amount_usd))+' in '+unit.quarter+' ('+indAnd(indUnitQuarter(c.lobby,unit.quarter))+').');
    if(f.lobby.length&&(unit||printed.length||indUnits(c.lobby).firms.length||!rows.length&&f.firms.length))out.push(indLobbyNotes(c).join(' '));
    if(f.firms.length)out.push('Outside lobbying firms: '+f.firms.map(r=>r.firm+' ('+r.first_quarter+' to '+r.last_quarter+')').join('; ')+'.');
  }
  out.push(f.giving.length?'Personal federal gifts of people whose employer or occupation entry names the company, '+empFact('period_from')+' to '+empFact('filings_received_to')+': '+cash(indCents(f.giving[0].counted_once_usd))+'.'+(indPac(c)?' This includes '+cash(indPac(c))+' given to the company’s own political committee.':'')+(f.giving[0]===empAll()[0]?' '+indRoundBig(indOneDonor())+' of it came from one donor, '+empFact('first_two_lines_giver')+'.':''):'Not among the employers of the giving study.');
  if(f.gifts)out.push(f.gifts.length?'Its own gifts to the listed political committees: '+f.gifts.map(r=>cash(indCents(r.amount_usd))+' to '+r.committee+', given as '+r.donor).join('; ')+'.':'No gift under its name found in the reports of the listed political committees.'+(indPledge(c).text?' '+indPledge(c).text:''));
  if(f.inaug.length)out.push('Gifts to the 2025 inaugural committee: '+f.inaug.map(r=>inaugCash(r)+' on '+date(r.date)+(r.inKind?', in kind':'')+', filed by '+inaugFiled(r.name)).join('; ')+'.'+(indInaugNote(c)?' '+indInaugNote(c):''));
  if(f.agency){const a=f.agency[0];out.push(!a?'Not among the companies searched in the contract records.':indCents(a.total_usd)?'Federal contracts, net obligations, '+indContractsSpan(longDate)+': '+cash(indCents(a.total_usd))+'. '+[indEvery,...indContractNotes(c)].join(' '):'No federal contract found under the company’s name, '+indContractsSpan(longDate)+'.');
    if(a&&indBeside().agreements[c.con])out.push([indAgreementText(indBeside().agreements[c.con]),indAgreementSince(c)].filter(Boolean).join(' '));}
  if(f.people)out.push(f.people.length?'Witnesses at hearings on AI or chips: '+f.people.map(r=>r.witness+' ('+date(r.date)+', '+r.committee_short+')').join('; ')+'.'+(indWitnessNotes(c).length?' '+indWitnessNotes(c).join(' '):''):'No witness found at the listed hearings on AI or chips.'+(indWitnessNotes(c).length?' '+indWitnessNotes(c).join(' '):''));
  return out;
}
// ---------- the block on a member's profile ----------
const memberTrades=m=>later(()=>memberTradesDrawn(m),{say:'Opening the trades this member reported…',tall:150,with:['member-trade-reports-not-read']});
function memberTradesDrawn(m){
  const T=indTradesFor(m);
  if(!T.length)return '';
  const by=k=>descending(Array.from(groupBy(T,k),([v,rs])=>[v,rs.length]),x=>x[1]),firms=by('company'),noted=T.filter(r=>r.manager_note).length,unread=indT('member-trade-reports-not-read').filter(r=>r.bioguide===m.id);
  return `<section class="ind-member" id="ai-trades" data-rows="${T.length}">${band('Trades reported in AI and chip companies',link('industry/trades','See all '+count(T.length),'textlink',{member:m.key}))}
    <p>${esc(wordCount(T.length,'trade'))} ${indMin(T,'transaction_date')===indMax(T,'transaction_date')?'on '+date(indMax(T,'transaction_date')):'from '+date(indMin(T,'transaction_date'))+' to '+date(indMax(T,'transaction_date'))}, most often in ${firms.slice(0,3).map(([v,n])=>esc(v)+' ('+count(n)+')').join(', ')}.${noted?` In ${count(noted)} of them the report says that a manager, adviser or broker runs the account or made the trade.`:''}${unread.length?` ${esc(indUnread(unread))} of this member could not be read, so trades may be missing.`:''}</p>
    ${caption('Owner as filed: '+by('owner').map(([v,n])=>esc(v)+' '+count(n)).join(', ')+'. From reports filed to '+longDate(indTradeSpan(m.chamber)||indMax(T,'report_date'))+'. '+indChose)}</section>`;
}
// ---------- search ----------
const indSearchRows=()=>heldFacts()?.industrySearch||[...sectionNamed('industry').tabs.map(t=>({url:href(t.path),label:t.path==='industry'?'AI companies in Washington':t.label+' of the AI industry',sub:t.line(),search:norm(t.label+' AI industry Washington '+t.line())})),
  ...indCompanies().map(c=>({url:href('company/'+c.key),label:c.name,sub:'Company page: lobbying, gifts, contracts and hearings',company:true,search:norm(c.name+' '+[c.lobby,c.con,c.inaug,...c.wit,c.also,...(c.facts.lobby?.length?[...indUnits(c.lobby).own,...indUnits(c.lobby).firms]:[]).filter(u=>!/ Corporate$/.test(u))].join(' ')+' company')})),
  ...Object.entries(orgPlainPages.other).map(([path,name])=>({url:'./'+path+'.html',label:name,sub:'Plain page: what the tables of this site hold on it',plain:true,search:norm(name)}))];
// typed as the beginning of a company's or page's name: then this group stands first (searchResults in app.js)
const industryNamed=q=>norm(q).length>2&&indSearchRows().some(r=>norm(r.label).startsWith(norm(q)));
const industryFound=q=>searchSection('AI industry',descending(indSearchRows().filter(r=>matches(r.search,q)&&!(r.plain&&window.ledgerDirectory)),r=>norm(r.label)===norm(q)?2:r.company?1:0),r=>found(r.url,r.label,r.sub,r.company?'building':'bars'),'',q,5);
