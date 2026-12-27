'use strict';
// One physical filing line can occur in several navigation paths. Sum it only here, by its own key.
const spending = (() => {
  const {tables,summary:s,sources,checks,races}=sig.spending;
  const C='independent-spending-by-candidate', L='independent-spending-lines', J='independent-spending-joins';
  const VIEW='spending', ITEMS='spending-lines', RACE='spending-race', HOW='spending-method';
  const handles=v=>[VIEW,ITEMS,RACE,HOW].includes(v);
  const rows=name=>tables[name].cells.map(c=>Object.fromEntries(tables[name].columns.map(([k],i)=>[k,c[i]])));
  const candidates=rows(C), lines=rows(L), joins=rows(J);
  const byId=indexBy(candidates,'candidate_id'), byLine=indexBy(lines,'record_key'), byGroup=indexBy(joins,'race_row_key');
  const byCommittee=indexBy(sig.committees,'id'), giftsById=indexBy(giving.candidates.rows,'candidate_id');
  const tools={
    [VIEW]:'Candidates', [ITEMS]:'Filing lines', [HOW]:'What counts'
  };
  const titles={[C]:'Independent spending by candidate',[L]:'Independent spending lines',[J]:'Candidate and seat links'};
  const descriptions={
    [C]:'All named candidates. Rank uses qualifying items for and against the candidate combined. Each side has its own rank.',
    [L]:'One item per filing and physical line. Includes original amounts, adjustments, ranking decisions and sources.',
    [J]:'One committee, candidate and side in a race. The named person and the officeholder have separate keys. The scenario belongs to the race.'
  };
  const labels={ranked:'In ranking',refund:'Refunded',disputed:'Disputed follow-up',estimate:'Estimate',unpaid:'Unpaid estimate',owed:'Debt balance',other_year:'Other election year'};
  const omissions=['refund','disputed','estimate','unpaid','owed','other_year'];
  const office={H:'House',S:'Senate'}, party={DEM:'Democrat',REP:'Republican'};
  const cents=v=>Math.round(Number(v)*100);
  const dollars=v=>cash(cents(v));
  const asUSD=n=>(n/100).toFixed(2);
  const list=v=>v?v.split('|'):[];
  const joined=xs=>xs.filter(Boolean).join(' · ');
  const pct=v=>v===undefined||v===''?'':String(+v)+'%';
  const name=r=>{
    const [last,given='']=r.candidate.split(', ');
    const suffix=given.match(/ (JR\.|III|DR\.)$/)?.[1];
    const rest=titleName(suffix?given.slice(0,-suffix.length-1):given);
    return [suffix==='DR.'?'Dr.':'',rest,titleName(last),suffix==='III'?'III':suffix==='JR.'?'Jr.':''].filter(Boolean).join(' ');
  };
  const place=r=>[stateNames[r.state],office[r.office],r.office==='H'?Number(r.district)||'at large':''].filter(Boolean).join(' ');
  const sideName=x=>x.side==='for'?'For':'Against';
  const identity=r=>joined([place(r),party[r.party]||r.party,r.candidate_id]);
  const path=(view,q={})=>href('patterns',{view,...q});
  const candidatePath=r=>path(VIEW,{candidate:r.candidate_id});
  const linePath=r=>path(ITEMS,{line:r.record_key});
  const lineList=(q={})=>path(ITEMS,q);
  const racePath=r=>path(RACE,{race:r.race});
  const to=(url,label,cls='textlink')=>anchor(url,esc(label),cls);
  const candidateLink=(r,label)=>to(candidatePath(r),label||name(r));
  const raceLink=(r,label)=>to(racePath(r),label||r.race);
  const itemLink=(r,label)=>to(linePath(r),label||r.record_key);
  const itemsLink=(q,label)=>to(lineList(q),label);
  const home=label=>to(path(VIEW),label);
  const how=label=>to(path(HOW),label);
  const back=()=>link('patterns','Money and actions','textlink');
  const campaignLink=r=>byId.has(r.candidate_id)?candidateLink(r,'Independent spending naming this candidate'):'';
  const file=(number,label=number)=>external('https://docquery.fec.gov/dcdev/posted/'+number+'.fec',label,'textlink');
  const evidence=keys=>joined(keys.map(k=>file(k.split(':')[0],k)));
  const sourceLinks=(urls,label)=>joined(list(urls).map((url,i)=>external(url,label+' '+(i+1),'textlink')));
  const reportDate=longDate(s.reports_through[0]), lastDate=longDate(s.reports_through.at(-1));
  const coverage='Reports through '+reportDate+', or '+lastDate+' for Abundant Future.';
  const others='This series counts only committees that received money directly from Public First Action. AI committees outside it, such as Think Big and American Mission, also spent in 2026 races. '+
    anchor('#/analysis/ai-committee-money-by-race','AI committees, race by race','textlink')+' is another table. It leaves out two committees counted here, Commonwealth Together PAC and UnidosUS Action PAC.';
  const scope=count(s.committees_with_lines)+' of the '+count(s.committee_count)+' committees that reported receipts from Public First Action have items here. '+coverage;
  const caution='The filings identify the spending committee and named candidate. They do not identify which donor’s money went to a particular ad.';
  const directOnly='Only receipts directly from Public First Action enter the share. Including later transfers between committees could count the same receipt again.';
  const rankRule='Rank adds qualifying 2026 spending for and against a candidate. Equal amounts share a rank. Filters keep those ranks.';
  const omitted='The ranking sets aside refunds, disputed follow-ups, estimates, unpaid balances and other election years.';
  const dates=r=>date(r.first)+(r.first===r.last?'':' – '+date(r.last));
  const guide=[
    '• '+C+'. '+s.rank_scope+' '+s.rank_label+' '+scope,
    '• '+L+'. Count each record_key once. It combines FEC file and one-based physical line, including the header. '
      +'Use candidate_id to join the named candidate. The as-filed name and ID stay alongside the resolved ID. A vertical bar separates list values.',
    '• '+J+'. Match race_row_key to '+L+' and signals-races. This key groups all the items for one spender, race, candidate and side. '
      +'Do not add the same amounts across tables. A seat_member_key locates the officeholder on '+longDate(s.roster_date)+'. '
      +'Only named_member_key or candidate_page_key identifies a named subject on Money and actions.',
    '• '+s.total_label+' '+caution+' '+s.scenario_note+' '+directOnly,
    '• The original total, refund, two disputed payments, ranking rules and FEC filings are at https://kevinnbass.github.io/frontier-ledger/'+path(HOW)+'.'
  ];
  const identityIndex=r=>[r.candidate,name(r),r.candidate_id,r.race,r.state,stateNames[r.state],r.party,party[r.party],
    office[r.office],r.named_member_key,r.candidate_page_key,r.state+Number(r.district||0),byKey.get(r.named_member_key)?.name].join(' ');
  const candidateIndex=new Map(candidates.map(r=>[r.candidate_id,norm([identityIndex(r),r.committee_ids,r.filed_candidate_ids,
    ...list(r.committee_ids).map(id=>byCommittee.get(id).name)].join(' '))]));
  const lineIndex=new Map(lines.map(r=>[r.record_key,norm([identityIndex(r),r.record_key,r.candidate_as_filed,r.candidate_id_as_filed,
    r.vendor,r.committee,r.committee_id,r.purpose,r.memo_text,r.side,r.dissemination_date,r.expenditure_date,r.report_code,
    r.original_file,r.earlier_files,r.transaction_id,r.election_code,r.form,r.schedule,r.basis,r.amount_usd,r.rank_class,
    labels[r.rank_class],r.race_row_key,r.related_records,r.identity_notice].join(' '))]));
  const candidateMatches=(r,q)=>matches(candidateIndex.get(r.candidate_id),q);
  function lineMatches(r,q){
    const raw=(q||'').trim();
    if(/^\d+:\d+$/.test(raw))return raw===r.record_key;
    return matches(lineIndex.get(r.record_key),q);
  }
  function search(q){
    return searchSection('Independent spending by candidate',candidates.filter(r=>candidateMatches(r,q)),
      r=>found(candidatePath(r),name(r),identity(r)+' · '+dollars(r.amount_usd)+' in reported items','users'),'patterns',q,3,{view:VIEW})+
      searchSection('Independent spending lines',lines.filter(r=>lineMatches(r,q)),
        r=>found(linePath(r),r.vendor+' · '+dollars(r.amount_usd),joined([sideName(r)+' '+name(r),r.record_key,date(r.dissemination_date)]),'receipt'),
        'patterns',q,3,{view:ITEMS});
  }
  function sheets(sheet){
    return [[C,candidates],[L,lines],[J,joins]].map(([key,entries])=>sheet(titles[key],descriptions[key],key,entries,r=>r)).join('');
  }
  function raceCsv(r){
    return {
      race_row_key:r.race_row_key,race:r.race,candidate_id:r.candidate_id,named_member_key:r.named_member_key,
      seat_member_key:r.seat_member_key,candidate_page_key:r.candidate_page_key,committee_id:r.cid,committee:r.committee,
      direct_receipt_source:r.via==='pfa'?'Public First Action':'Anthropic',candidate:r.candidate,side:r.side,
      amount_usd:asUSD(r.amount),refunded_usd:asUSD(r.refunded),disputed_usd:asUSD(r.disputed),
      after_refunds_usd:asUSD(r.after_refunds),undisputed_usd:asUSD(r.undisputed),
      adjustment_keys:r.adjustment_keys.join('|'),adjustment_urls:r.adjustment_urls.join('|'),
      on_or_after_first_gift_usd:asUSD(r.after),first:r.first,last:r.last,reports_through:r.through,
      scenario_note:r.scenario_note,documented_usd:asUSD(r.documented),proportional_low_usd:asUSD(r.low),
      proportional_high_usd:asUSD(r.high),up_to_usd:asUSD(r.upTo)
    };
  }
  function nav(){
    const selected=query.view===RACE?VIEW:query.view;
    return '<nav class="ie-nav" aria-label="Independent spending">'+
      Object.entries(tools).map(([view,label])=>activeLink('patterns',label,view===selected,{view})).join('')+'</nav>';
  }
  function intro(title,lead,actions=[]){
    setTitle(title);
    return headline('Independent spending',title,lead,[...actions,shared()])+nav();
  }
  function announcement(){
    return '<div class="ie-announcement">'+stamp('Independent spending')+
      '<p>'+home(count(s.candidates)+' named candidates')+' · '+itemsLink({},count(s.line_count)+' filing lines')+
      ' · '+how('Refunds and discrepancies')+'</p>'+
      note('The original '+cash(s.amount)+' includes a refunded '+cash(s.omit_refund)+' purchase and '+cash(s.omit_disputed)+
        ' in disputed follow-ups. After both adjustments the total is '+cash(s.undisputed)+'. The ranking uses a narrower set of items.')+'</div>';
  }
  function adjust(r){
    const refund=r.refunded,disputed=r.disputed;
    return refund?'After the '+cash(refund)+' refund, '+cash(r.after_refunds):
      disputed?'Setting aside '+cash(disputed)+' in disputed follow-ups leaves '+cash(r.undisputed):'';
  }
  function amountNote(r){
    const text=adjust(r);
    return text?'<small class="ie-adjust">'+esc(text)+'</small>':'';
  }
  function summary(items,cls=''){
    return '<dl class="ie-figures '+cls+'">'+items.map(([label,value,desc])=>
      '<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd>'+(desc?'<dd class="ie-description">'+desc+'</dd>':'')+'</div>').join('')+'</dl>';
  }
  function bridge(row=s){
    return summary([
      ['Original items',cash(row.amount),'All filed amounts in this series'],
      ['After refund',cash(row.after_refunds),row.refunded||row.omit_refund?'Less '+cash(row.refunded||row.omit_refund)+' refunded':'No refund adjustment'],
      ['Also setting disputes aside',cash(row.undisputed),row.disputed||row.omit_disputed?'Less '+cash(row.disputed||row.omit_disputed)+' in disputed follow-ups':'No disputed follow-ups']
    ]);
  }
  const head=(...fields)=>fields.map(x=>Array.isArray(x)?th(...x):th(x)).join('');
  const cell=(label,html,cls='')=>`<td class="${cls}" data-label="${esc(label)}"><div>${html}</div></td>`;
  const money=(label,n,sub='')=>cell(label,cash(n)+(sub?'<small>'+sub+'</small>':''),'moneycol');
  const beginning=(target,key,html)=>`<tr ${rowLink(target)} data-item="${esc(key)}"><th scope="row">${html}</th>`;
  const sortedOptions=(arr,fn=x=>x)=>Object.fromEntries(unique(arr).map(v=>[v,fn(v)]).sort((a,b)=>sortText(a[1],b[1])));
  const sideOptions={'':'Both sides',for:'For',against:'Against'};
  const spenders={'':'All spenders',...sortedOptions(lines.map(r=>r.committee_id),id=>sigTitle(byCommittee.get(id).name))};
  const states={'':'All states',...sortedOptions(candidates.map(r=>r.state),v=>stateNames[v])};
  const parties={'':'Both parties',...party}, offices={'':'Both chambers',...office};
  const common=()=>[select('state','State',states),select('office','Office',offices),select('party','Candidate party',parties)];
  const same=(key,value)=>!query[key]||query[key]===value;
  const matchesScope=r=>same('state',r.state)&&same('office',r.office)&&same('party',r.party);
  const filterReset=(view,keys)=>hasFilters(keys)?resetLink('patterns',{view}):'';
  const download=(which,rs,label)=>exportButton(which,rs,r=>r,label);
  const recordCount=r=>wordCount(+r.line_count,'item');
  const lineCount=rs=>wordCount(rs.length,'item');
  const lineCents=(rs,k='amount_usd')=>sum(rs,r=>cents(r[k]));
  function unknown(title,view){
    setTitle(title);
    return container(nav()+empty(title,'Check the link or return to the directory.',to(path(view),'See all entries','btn primary'),'h1'),'ie');
  }

  function candidateTable(rs){
    const pag=pagination(rs.length,20);
    const headings=head('Candidate and race',['Qualifying total','moneycol'],['For','moneycol'],['Against','moneycol'],['Original items','moneycol']);
    const body=pag.take(rs).map(r=>{
      const rank=(value,text='rank')=>value?text+' '+value:'';
      const ranked=(key,k,side)=>money(side,cents(r[key]),rank(r[k],side+' rank'));
      const bar='<span class="ie-bar" aria-hidden="true"><i style="width:'+pct(r.share_of_ranked_pct)+'"></i></span>';
      const main=r.rank?money('Qualifying total',cents(r.ranked_usd),pct(r.share_of_ranked_pct)+' of ranking total'+bar):
        cell('Qualifying total','No qualifying item','ie-unranked');
      return beginning(candidatePath(r),r.candidate_id,
        `<div class="ie-name"><span class="ie-rank" aria-label="${r.rank?'Rank '+r.rank:'Unranked'}">${r.rank||'—'}</span>`+
        `<span><strong>${candidateLink(r)}</strong><small>${esc(place(r))} · ${esc(r.party)}</small>`+
        `<small>${raceLink(r,'Race '+r.race)} · ${esc(r.candidate_id)}</small></span></div>`)+main+
        ranked('ranked_support_usd','support_rank','For')+ranked('ranked_opposition_usd','opposition_rank','Against')+
        money('Original items',cents(r.amount_usd),itemsLink({person:r.candidate_id},recordCount(r))+
          (+r.omitted_usd?'<br>'+dollars(r.omitted_usd)+' excluded':''))+'</tr>';
    }).join('');
    return table(headings,body,'directory ie-table ie-candidates')+pag.html;
  }
  function candidateList(){
    const sorts={rank:'Combined rank',support_rank:'Rank for',opposition_rank:'Rank against',name:'Last name A–Z'};
    const status={'':'All candidates',ranked:'Ranked',outside:'Unranked',omitted:'Has exclusions',adjusted:'Refund or dispute'};
    const scopeFilter={'':'Any roster status',member:'Roster member',other:'Outside roster'};
    const statusOK=r=>!query.status||({ranked:!!r.rank,outside:!r.rank,omitted:+r.omitted_usd>0,adjusted:+r.refunded_usd+ +r.disputed_usd>0})[query.status];
    const sort=pick(sorts,query.sort,'rank'),rank=r=>+r[sort]||Infinity;
    const sideOK=r=>!query.side||(query.side==='for'?+r.support_usd:query.side==='against'&&+r.opposition_usd);
    const rs=candidates.filter(r=>matchesScope(r)&&candidateMatches(r,query.q)&&statusOK(r)&&sideOK(r)&&
      (!query.spender||list(r.committee_ids).includes(query.spender))&&
      same('roster',r.named_member_key?'member':'other')).sort((a,b)=>
        (sort==='name'?0:rank(a)-rank(b))||sortText(a.candidate,b.candidate));
    const more=['state','office','party','roster','spender'];
    const controls=filterbar([filter('Name, FEC ID or race'),select('side','Side on original items',sideOptions),
      select('status','Ranking status',status),select('sort','Candidate order',sorts,sort)],'ie-filters')+
      details('State, office, party, roster and spender',filterbar([...common(),select('roster','Member status',scopeFilter),
        select('spender','Spending committee',spenders)],'ie-filters'),hasFilters(more));
    const reset=filterReset(VIEW,['q','side','sort','status',...more]);
    return container(intro('Spending by candidate',
      'In '+count(s.races)+' congressional races, '+count(s.committees_with_lines)+' committees that received money from Public First Action reported '+cash(s.support)+' for candidates and '+cash(s.opposition)+' against them. '+coverage)+
      summary([
        ['Original items',cash(s.amount),itemsLink({},count(s.line_count)+' items')+' · '+count(s.candidates)+' candidates'],
        ['Excluded from ranking',cash(s.omitted),itemsLink({status:'outside'},count(s.line_count-s.ranked_lines)+' items')+' · '+how('Reasons')],
        ['Qualifying total',cash(s.ranked),itemsLink({status:'ranked'},count(s.ranked_lines)+' items')+' · '+count(s.ranked_candidates)+' candidates']
      ])+
      note(others)+note(rankRule+' '+omitted+' '+how('See both adjusted totals'))+
      band('Candidate ranks')+controls+
      resultbar(rs.length,'of '+count(s.candidates)+' candidates',reset+download(C,rs,'Download candidates'))+
      (rs.length?caption((query.spender||query.side?'Side and spender filters select people by their original items. Amounts still cover every committee and side. ':'')+
        'For and against show qualifying amounts. The number beside each name is the combined rank across the full series. '+
        'A dash means no qualifying amount. The bars show each share of the full ranking total. Selected candidates account for '+cash(lineCents(rs,'ranked_usd'))+'.')+
        candidateTable(rs):noResults('patterns',{view:VIEW}))+
      note(scope+' '+caution)+'<div class="ie-next">'+itemsLink({},'Browse every filing line')+' · '+how('Methods, fields and sources')+'</div>','ie');
  }
  function roles(r){
    const member=byKey.get(r.named_member_key),seat=byKey.get(r.seat_member_key);
    const linked=member?to(mlink(member),member.name+' · Member profile'):r.candidate_page_key?
      link('patterns',name(r)+' · Candidate outside the member roster','textlink',{q:name(r)}):'Outside the member roster';
    const lookup=giftsById.get(r.candidate_id);
    return fieldList([
      ['Candidate named',candidateLink(r)+' · '+external(r.candidate_url,r.candidate_id,'textlink'),true],
      ['Roster status',linked,true],
      ['Race',raceLink(r,r.race+' · '+place(r)),true],
      ['Seat on '+date(s.roster_date),seat?to(mlink(seat),seat.name)+(seat.key===r.named_member_key?' · Same person':' · Different person'):'No matching seat',true],
      ['Campaign gifts',lookup?to(candidateDirectory.path(lookup),'Separate campaign records for '+r.candidate_id):'',true]
    ]);
  }
  function omitTable(rs,only=''){
    const groups=omissions.map(key=>[key,rs.filter(r=>r.rank_class===key)]).filter(([,group])=>group.length);
    if(!groups.length)return note('Every item here qualifies for the ranking.');
    const body=groups.map(([key,group])=>{
      const q={status:key,person:only};
      return beginning(lineList(q),key,itemsLink(q,labels[key]))+
        cell('Why excluded',esc(s.rank_reasons[key]))+cell('Items',count(group.length),'moneycol')+
        money('Excluded amount',lineCents(group))+'</tr>';
    }).join('');
    return table(head('Reason','Why excluded',['Items','moneycol'],['Excluded amount','moneycol']),body,'directory ie-table ie-reasons');
  }
  function rankSummary(r){
    const row=(title,usd,rank,share)=>[title,dollars(usd),joined([rank?'Rank '+rank:'No qualifying amount',share])];
    return summary([
      row('Qualifying total',r.ranked_usd,r.rank,r.share_of_ranked_pct?pct(r.share_of_ranked_pct)+' of total':''),
      row('For',r.ranked_support_usd,r.support_rank),row('Against',r.ranked_opposition_usd,r.opposition_rank)
    ]);
  }
  function candidatePage(){
    const r=byId.get(query.candidate);
    if(!r)return unknown('Candidate not found',VIEW);
    const rs=list(r.record_keys).map(k=>byLine.get(k));
    const amounts=Object.fromEntries(['amount','refunded','disputed','after_refunds','undisputed'].map(k=>[k,cents(r[k+'_usd'])]));
    const qualifier=+r.omitted_usd?' '+dollars(r.omitted_usd)+' falls outside this ranking.':'';
    const linesURL={person:r.candidate_id};
    const allSides='Of all items, '+dollars(r.support_usd)+' ('+pct(r.support_share_pct)+') was for '+esc(name(r))+
      ' and '+dollars(r.opposition_usd)+' ('+pct(r.opposition_share_pct)+') against. '+dollars(r.on_or_after_usd)+
      ' dates on or after each spender’s first reported receipt from Public First Action.';
    return container(intro(name(r),esc(identity(r))+' · '+dates(r),[download(C,[r],'Candidate CSV')])+
      rankSummary(r)+note('The ranking includes '+count(+r.ranked_lines)+' of '+recordCount(r)+'.'+qualifier+' '+rankRule+' '+how('Ranking rules'))+
      band('Original and adjusted amounts')+bridge(amounts)+
      note(others)+note(allSides+' '+coverage+' '+caution)+
      (+r.refunded_usd||+r.disputed_usd?note(how('See the filings behind the adjustment')):'')+
      band('Excluded items')+omitTable(rs,r.candidate_id)+
      band('Who the filings name')+roles(r)+
      note('The officeholder is a navigation link. Only rows naming the candidate count here. The FEC candidate master lists '+
        esc(r.candidate)+' on '+external(r.master_url,'line '+r.master_line+' of the candidate file','textlink')+'. '+
        (+r.missing_filed_ids?count(+r.missing_filed_ids)+' of these items lack a candidate ID as filed. Open a line for the matching records. ':''))+
      band('Filing lines',download(L,rs,'Download lines'))+note(itemsLink(linesURL,'Filter these '+recordCount(r))+
        ' · '+raceLink(r,'See the race and committee assumptions'))+
      itemTable(rs,false)+note(how('Field definitions and all three downloads')),'ie');
  }

  function itemTable(rs,paged=true){
    const pag=pagination(rs.length,paged?20:rs.length);
    const headings=head('Filing and candidate','Committee and vendor','Dissemination','Ranking',['Reported item','moneycol']);
    const body=pag.take(rs).map(r=>{
      const main=itemLink(r,'File '+r.file_number+' · Line '+r.line_number);
      const link=itemsLink({spender:r.committee_id},sigTitle(r.committee));
      return beginning(linePath(r),r.record_key,
        '<strong>'+main+'</strong><small>'+sideName(r)+' '+candidateLink(r)+'</small><small>'+raceLink(r)+' · '+esc(r.election_code)+'</small>')+
        cell('Committee and vendor',link+'<small>'+esc(r.vendor)+'</small>')+
        cell('Dissemination',date(r.dissemination_date)+'<small>'+esc(r.basis)+'</small>')+
        cell('Ranking',esc(labels[r.rank_class])+'<small>'+esc(r.purpose)+'</small>')+
        money('Reported item',cents(r.amount_usd),external(r.filing_url,'FEC file','textlink'))+'</tr>';
    }).join('');
    return table(headings,body,'directory ie-table ie-items')+pag.html;
  }
  function lineListPage(){
    const selections={
      status:{'':'All items',ranked:labels.ranked,outside:'All excluded items',...labels},
      sort:{recent:'Newest first',early:'Oldest first',name:'Candidate A–Z',filing:'File and line'},
      spender:spenders,
      person:{'':'All candidates',...sortedOptions(candidates.map(r=>r.candidate_id),id=>name(byId.get(id)))},
      race:{'':'All races',...sortedOptions(Object.keys(races))},
      election:{'':'All election codes',...sortedOptions(lines.map(r=>r.election_code))},
      month:{'':'All months',...Object.fromEntries(unique(lines.map(r=>r.dissemination_date.slice(0,7))).sort().map(m=>[m,date(m)]))},
      timing:{'':'All receipt dates',before:'Before first receipt',after:'On or after first receipt'},
      basis:{'':'All filing bases',...sortedOptions(lines.map(r=>r.basis),v=>capital(v))}
    };
    const rs=lines.filter(r=>matchesScope(r)&&lineMatches(r,query.q)&&same('side',r.side)&&same('person',r.candidate_id)&&
      same('spender',r.committee_id)&&same('race',r.race)&&same('month',r.dissemination_date.slice(0,7))&&same('election',r.election_code)&&
      same('basis',r.basis)&&same('timing',+r.on_or_after_usd?'after':'before')&&
      (query.status==='outside'?r.rank_class!=='ranked':same('status',r.rank_class)));
    const order=pick(selections.sort,query.sort,'recent');
    const primary=(a,b)=>order==='name'?sortText(a.candidate,b.candidate):order==='filing'?0:
      (order==='early'?1:-1)*sortText(a.dissemination_date,b.dissemination_date);
    rs.sort((a,b)=>primary(a,b)||a.file_number-b.file_number||a.line_number-b.line_number);
    const option=(k,title)=>select(k,title,selections[k],k==='sort'?order:query[k]||'');
    const more=['state','office','party','basis','election','timing','month','race'];
    const controls=filterbar([filter('Vendor, name, file or file:line'),option('person','Named candidate'),option('spender','Spending committee'),
      select('side','Side',sideOptions),option('status','Ranking decision'),option('sort','Line order')],'ie-filters')+
      details('Race, date and filing filters',filterbar([option('race','Race'),...common(),option('month','Dissemination month'),
        option('basis','Filing basis'),option('election','Election code'),option('timing','First reported receipt from Public First Action')],'ie-filters'),hasFilters(more));
    const reset=filterReset(ITEMS,['q','side','state','office','party',...Object.keys(selections)]);
    const filtered=rs.length===lines.length?'All items':'Selected items';
    return container(intro('Independent spending lines','Open a line for the original filing, earlier reports and the reason it counts or falls outside the ranking. '+coverage)+
      controls+resultbar(rs.length,'of '+count(lines.length)+' filing lines',reset+download(L,rs,'Download lines'))+
      (rs.length?summary([
        [filtered,cash(lineCents(rs)),wordCount(unique(rs.map(r=>r.candidate_id)).length,'candidate')],
        ['After refunds',cash(lineCents(rs,'after_refunds_usd')),'Also setting disputes aside, '+cash(lineCents(rs,'undisputed_usd'))],
        ['Qualifying amount',cash(lineCents(rs,'ranked_amount_usd')),lineCount(rs.filter(r=>r.rank_class==='ranked'))+' in ranking']
      ],'ie-selection')+caption('First receipt means the spender’s first reported receipt from Public First Action. '+how('See why totals differ'))+
        itemTable(rs):noResults('patterns',{view:ITEMS}))+
      note(scope+' '+caution)+'<div class="ie-next">'+home('Compare the named candidates')+' · '+how('Methods, fields and sources')+'</div>','ie');
  }
  function linePage(){
    const r=byLine.get(query.line);
    if(!r)return unknown('Filing line not found',ITEMS);
    const c=byId.get(r.candidate_id),group=byGroup.get(r.race_row_key);
    const related=list(r.related_records).filter(k=>k!==r.record_key);
    const links=related.map(k=>byLine.has(k)?itemLink(byLine.get(k)):file(k.split(':')[0],k));
    const timing=+r.on_or_after_usd?'On or after':'Before';
    const filing=external(r.filing_url,'FEC filing '+r.file_number,'textlink');
    const thisRow='File '+r.file_number+' · Line '+r.line_number;
    return container(intro(thisRow,dollars(r.amount_usd)+' '+esc(r.side)+' '+candidateLink(c)+' · '+date(r.dissemination_date)+' · <span class="ie-code">'+esc(r.race)+'</span>',
      [download(L,[r],'Line CSV')])+
      summary([
        ['Original item',dollars(r.amount_usd),esc(r.basis)],['After refunds',dollars(r.after_refunds_usd),'Also setting disputes aside, '+dollars(r.undisputed_usd)],
        ['Qualifying amount',dollars(r.ranked_amount_usd),esc(labels[r.rank_class])]
      ])+
      note(esc(r.rank_note)+' '+how('How this affects the totals'))+
      band('The reported item',filing)+fieldList([
        ['Committee',itemsLink({spender:r.committee_id},sigTitle(r.committee))+' · '+external(r.committee_url,r.committee_id,'textlink')+' · '+periodDirectory.to(r.committee_id,'Receipts and disbursements for this filing',{file:r.file_number}),true],
        ['Vendor',r.vendor],['Purpose',r.purpose],['Dissemination',longDate(r.dissemination_date)],
        ['Expenditure',r.expenditure_date?longDate(r.expenditure_date):'No expenditure date on this item'],
        ['Election',joined([r.election_code,r.election_detail])],['Side',sideName(r)+' · '+r.side_code],
        ['Memo',joined([r.memo_code,r.memo_text])],
        ['First receipt',timing+' the committee’s first reported receipt from Public First Action on '+longDate(r.first_gift)],
        ['Committee coverage','Through '+longDate(r.reports_through)]
      ])+note(caution)+
      band('Candidate and seat')+roles(c)+fieldList([
        ['Name as filed',r.candidate_as_filed],['ID as filed',r.candidate_id_as_filed||'Missing in candidate field'],
        ['Committee field',r.committee_field_as_filed],['Identity check',r.identity_basis],
        ['Candidate source',external(r.candidate_source_url,r.candidate_source,'textlink'),true],
        ['Matching notice',r.identity_notice?evidence([r.identity_notice]):'',true],['Identity records',sourceLinks(r.identity_urls,'FEC file'),true],
        ['Master entry',external(c.master_url,'Line '+r.master_line+' · '+r.candidate,'textlink'),true]
      ])+
      band('Filing and amendments')+fieldList([
        ['Filing',filing+' · '+external(r.report_url,'FEC report page','textlink'),true],
        ['Physical line',r.line_number+' · The header counts as line 1'],['Transaction',r.transaction_id],
        ['Form and schedule',joined([r.form,r.report_code,r.schedule])],
        ['Period',date(r.coverage_from)+' – '+date(r.coverage_to)],['Signed',date(r.signed_date)],
        ['Amendment',+r.amendment?'Amendment '+r.amendment:'Original report'],
        ['Original',external(r.original_url,'Filing '+r.original_file,'textlink'),true],
        ['Earlier filings',joined(list(r.earlier_files).map(n=>file(n))),true],
        ['Amendments',sourceLinks(r.amendment_urls,'Amendment file'),true],
        ['Related records',joined(links),true],
        ['Daily archive',external(r.archive_url,date(r.archive_day)+' · ZIP','textlink'),true],['Filing SHA-256',r.source_sha256]
      ])+
      details('How this line joins the tables',fieldList([
        ['Record key',r.record_key],['Race row',r.race_row_key],
        ['Committee, candidate and side',external(group.source_url,'Original race row '+group.source_row,'textlink'),true]
      ])+note('Use the filing number and physical line together. Transaction IDs can repeat. Other records linked here provide context and may already be counted separately.'))+
      '<div class="ie-next">'+candidateLink(c,'All spending naming '+name(c))+' · '+itemsLink({person:r.candidate_id},'Filter this candidate’s lines')+
        ' · '+raceLink(c,'See all candidates in the race')+'</div>','ie');
  }

  function scenario(total){
    const all=total===s;
    const low=all?s.range_low:total.proportional_low,high=all?s.range_high:total.proportional_high;
    return band(all?'The original scenario across races':'Original race scenario')+
      note('This hypothetical calculation uses the original items, before adjustments. It has no part in any candidate rank. '+caution)+
      summary([
        ['From each first receipt',cash(total.on_or_after),'Including that day'],
        ['Proportional scenario',cash(low)+' to '+cash(high),'Two assumptions about Public First Action'],
        ['Hypothetical ceiling',cash(all?s.capped_once:total.up_to),all?'One cap per committee':'Shared with other races']
      ],'ie-scenario')+
      note(directOnly+' For each spender, candidate and side, multiply the original amount from the first receipt date by the displayed percentage of receipts directly from Public First Action. '+
        'Then multiply by 40% or 50%, the assumed Anthropic share of Public First Action’s funding. Round each result to cents and add the rows. '+
        'The filings trace '+cash(total.documented)+' from Anthropic to a specific ad. The amount used remains unknown.')+
      note('The ceiling assumes the full direct receipts were available for these items and caps each committee at what it received. '+
        'Several races share committee limits. Summing their ceilings would count the same money more than once. '+back());
  }
  function racePage(){
    const r=Object.hasOwn(races,query.race)?races[query.race]:null;
    if(!r)return unknown('Race not found',VIEW);
    const groups=r.race_row_keys.map(k=>byGroup.get(k)),host=byKey.get(r.seat_member_key);
    const body=groups.map(g=>{
      const c=byId.get(g.candidate_id),spender=byCommittee.get(g.committee_id);
      const q={person:c.candidate_id,spender:g.committee_id,side:g.side};
      const a={refunded:cents(g.refunded_usd),disputed:cents(g.disputed_usd),after_refunds:cents(g.after_refunds_usd),undisputed:cents(g.undisputed_usd)};
      return beginning(candidatePath(c),g.race_row_key,candidateLink(c)+'<small>'+esc(c.candidate_id)+'</small>')+
        cell('Spending committee',itemsLink({spender:g.committee_id},sigTitle(spender.name))+
          '<small>'+sigShare(spender.shareBp)+' directly from Public First Action</small>'+'<small>'+periodDirectory.to(g.committee_id,'Committee reports')+'</small>')+
        cell('Side',sideName(g)+'<small>'+itemsLink(q,wordCount(list(g.record_keys).length,'item'))+'</small>')+
        money('Original amount',cents(g.amount_usd),esc(adjust(a)))+
        money('From first receipt',cents(g.on_or_after_usd),date(spender.first))+'</tr>';
    }).join('');
    return container(intro(place(byId.get(r.candidate_ids[0]))+' race',
      esc(r.race)+' · '+wordCount(r.candidate_ids.length,'candidate')+' · '+coverage,[download(J,groups,'Race links CSV')])+
      note(others)+bridge(r)+note(cash(r.support)+' for candidates and '+cash(r.opposition)+' against them by these committees, using original amounts. '+
        (r.refunded||r.disputed?how('Why the amounts differ'):''))+
      note('Seat on '+date(s.roster_date)+' · '+(host?to(mlink(host),host.name):esc(r.seat))+
        '. The amounts belong to the race. Only a row naming a person appears in that person’s spending total.')+
      band('Candidates named',itemsLink({race:r.race},'See all filing lines'))+
      table(head('Named candidate','Spending committee','Side',['Original amount','moneycol'],['From first receipt','moneycol']),body,'directory ie-table ie-groups')+
      scenario(r)+details('Original rows and links',groups.map(g=>note(
        external(g.source_url,'Original row '+g.source_row,'textlink')+' · '+esc(g.race_row_key))).join('')),'ie');
  }
  function refundCheck(){
    const buy=byLine.get('2056808:38'),person=byId.get(buy.candidate_id),refund=checks.refund;
    return band('A '+cash(refund.amount)+' refund')+
      prose(sigTitle(buy.committee)+' reported '+itemLink(buy,dollars(buy.amount_usd)+' for '+name(person))+' on '+longDate(buy.dissemination_date)+
        '. The committee says it received a full refund for the digital purchase. The '+file('1971145','original notice')+' and '+
        file('1971253','amended notice')+' show the change to zero on line 4. The periodic report still lists the purchase on line '+buy.line_number+'.',
        'The Schedule A receipt for line 15, on physical line '+refund.record_key.split(':')[1]+' of filing '+file('2056808','2056808')+', shows '+cash(refund.amount)+' from '+esc(refund.vendor)+' on '+longDate(refund.date)+
        '. The committee explains the refund in '+file('2004402','Form 99, lines 19–21')+'. Keeping the item in the original sum and subtracting it once brings '+
        candidateLink(person,name(person)+'’s total')+' from '+dollars(person.amount_usd)+' to '+dollars(person.after_refunds_usd)+'.')+
      details('Refund records',note(evidence(checks.refund_evidence)));
  }
  function futureCheck(){
    const af=checks.abundant_future, reports=checks.reports, q3=reports.find(r=>r.file_number==='2047581');
    const item=k=>itemLink(byLine.get(k),dollars(byLine.get(k).amount_usd));
    const cells=reports.map(r=>`<tr><th scope="row">${external(r.filing_url,r.file_number,'textlink')}<small>${esc(r.report_code)}</small></th>`+
      cell('Period',date(r.coverage_from)+' – '+date(r.coverage_to))+money('Nonmemo items',r.itemized)+
      money('Period line 24',r.period_24)+money('Year to date',r.ytd_24)+'</tr>').join('');
    return band('Abundant Future reports three totals')+
      summary([
        ['Nonmemo items',cash(af.nonmemo),'Schedule E amounts'],
        ['Period totals added',cash(af.periods),'Line 24 across '+count(reports.length)+' reports'],
        ['Final year to date',cash(af.final_ytd),file(reports.at(-1).file_number,'Termination filing')+' · Line 24']
      ])+
      prose('The nonmemo items exceed the period totals by '+cash(af.nonmemo-af.periods)+'. The difference appears in the third quarter. '+
        file(q3.file_number,'The amended report')+' lists '+cash(q3.itemized)+' in items against '+cash(q3.period_24)+' on period line 24.',
        'Lines 57 and 58 show '+item('2047581:57')+' for Scott Wiener and '+item('2047581:58')+' against Connie Chan. '+
        file('2047566','The amended notice')+' gives the same amounts. Memos on lines 59 and 60 match two later payments of '+
        item('2058705:11')+' and '+item('2058705:12')+'. Setting aside those two payments reduces the sum by '+cash(checks.digital_gap)+
        '. The records leave open whether the earlier amounts already included them.',
        'The final year-to-date figure is '+cash(af.final_ytd-af.periods)+' above the period totals. A translation memo on '+
        file('2058705','line 16 of filing 2058705')+' for '+cash(checks.translation_memo)+' matches that difference. '+
        'The memo gives September 14 as the expenditure date. The notice and operating entry give September 15. The memo and notice both give October 15 as the dissemination date. The numerical match leaves the cause unresolved. The memo stays outside the item sum.')+
      details('Compare all '+count(reports.length)+' reports',
        table(head('Filing','Period',['Nonmemo items','moneycol'],['Period line 24','moneycol'],['Year to date','moneycol']),cells,'directory ie-table ie-periods')+
        note('Line 24 is on physical line 2 of Form 3X. Read fields 53 and 103 for period and year-to-date amounts. '+
          'For nonmemo Schedule E items, read field 21 where field 43 is blank. Number fields from 1.')+
        note('Debt PD309 opens on line 72 of the third-quarter report, carries to line 26 of the next and clears on line 35 of the following report. '+
          evidence(checks.digital_evidence))+
        note('Translation records · '+evidence(checks.translation_evidence)))+
      note(raceLink(byId.get('H8CA11116'),'See the candidates and adjustments in this race'));
  }
  function otherChecks(){
    const amount=k=>itemLink(byLine.get(k),dollars(byLine.get(k).amount_usd));
    const linksFor=k=>evidence(list(byLine.get(k).related_records));
    return details('How the other adjustments were checked',
      note('The vendor check covered '+count(s.vendor_entries)+' entries on Schedules A and B, including '+count(s.vendor_checks)+
        ' flagged entries. The same vendor or transaction ID can recur. The amount, purpose and related filings determine the treatment.')+
      fieldList([
        ['Bores mailers','A '+amount('2056808:61')+' prepayment on Schedule B has an equal reversal. The Schedule E item counts once. '+
          'The notice and item describe mailers, while the reversal says TV. '+linksFor('2056808:61'),true],
        ['Wiener installments','The '+amount('2047582:12')+' and '+amount('2058705:13')+' items share transaction ID BE35. '+
          'The later amount clears the recorded balance on PD254. Both installments qualify. '+linksFor('2058705:13'),true],
        ['Brooks balance','A partial payment of '+amount('2033557:18')+' qualifies. The remaining '+amount('2059224:88')+
          ' appears once as a debt and stays outside the rank. '+linksFor('2059224:88'),true],
        ['Different election codes','The reports list a primary for Cowan ('+amount('1981393:6')+') and Cain ('+amount('1981393:20')+
          '). The matching notices say runoff. Each item keeps its filed periodic code and counts once for the year.',true]
      ]));
  }
  function glossary(key,rs){
    const desc=tables[key].columns.map(([field,kind,meaning])=>[field,meaning+' ('+kind+')']);
    return details(titles[key]+' · '+count(desc.length)+' fields',note(descriptions[key])+download(key,rs,'Download '+wordCount(rs.length,'row'))+
      fieldList(desc));
  }
  function methodPage(){
    const base=sources.benchmarks;
    const other=lines.find(r=>r.rank_class==='other_year'),inkind=lines.find(r=>r.basis==='in-kind'),owed=lines.find(r=>r.basis==='debt balance');
    return container(intro('What counts as spending','The same filings answer different questions. Start with every item in the published series. Then separate adjustments from the narrower candidate ranking.')+
      bridge()+
      note('The last figure still includes estimates, unpaid amounts and a different election year. '+scope+' '+caution)+
      band('Who and what is covered')+
      prose(count(s.committee_count)+' committees reported '+cash(s.total_pfa_receipts)+' directly from Public First Action. '+
        count(s.committees_with_lines)+' listed the '+itemsLink({},count(s.line_count)+' items')+' here, including '+count(s.dispositions.reported)+
        ' nonmemo Schedule E items, '+count(s.levels.unpaid)+' unpaid estimates listed as memos and one Schedule D balance. '+
        'The series covers '+count(s.races)+' House and Senate races. It covers these committees only.',
        'The first reported receipt date matters for Money and actions. Of the original total, '+cash(s.item_sum_before_first_gift)+
        ' preceded the first receipt for each spender and '+cash(s.on_or_after)+' fell on or after it. The ranking considers both periods.',
        'The candidate ID identifies the person named. The officeholder key locates the seat on '+longDate(s.roster_date)+
        '. Money and actions counts only items naming that person on or after each spender’s first receipt in its category count. '+
        'For example, '+raceLink(byId.get('H4UT02296'),'Utah’s third district')+' has items for Celeste Maloy and a seat link to '+esc(byKey.get(byId.get('H4UT02296').seat_member_key).name)+'. They count for Maloy once.')+
      band('How the ranking works',home('Candidate list'))+
      prose(s.rank_scope+' '+s.rank_label+' Equal amounts share a rank. Support and opposition have separate ranks as well. '+
        'Each candidate’s share uses the qualifying total across these races. Percentages for and against on a candidate page use the original amount naming that person.',
        'The following exclusions add up to '+cash(s.omitted)+'. Each item has one reason. The original amounts remain in the line download.')+
      omitTable(lines)+
      note('The '+itemLink(inkind,dollars(inkind.amount_usd)+' in-kind production item')+' appears once. The matching receipt adds nothing. '+
        'The '+itemLink(owed,dollars(owed.amount_usd)+' balance')+' was outstanding in the last report reviewed. The '+itemLink(other,dollars(other.amount_usd)+' item marked '+other.election_code)+
        ' has a 2026 date but retains its filed election year.')+
      refundCheck()+futureCheck()+otherChecks()+scenario(s)+
      band('Sources and dates')+
      prose('The FEC daily archive runs from '+longDate(sources.archive.first)+' through '+longDate(sources.archive.last)+'. '+
        'The latest selected periodic reports supply the items. Notices and explanatory letters help check them. Earlier versions and matching notices add no extra spending.',
        'The FEC '+external(sources.masters.cn.url,'candidate','textlink')+' and '+external(sources.masters.cm.url,'committee','textlink')+
        ' master files were read on '+longDate(sources.masters.cn.accessed)+'. Live files can change. '+count(s.missing_filed_id)+
        ' lines lack a candidate ID as filed. Each line retains the filed fields and identifies the records used to resolve the candidate. '+
        'On the Schedule D item, the candidate and date come from the related earlier memo.',
        'Each original race group combines a committee, candidate and side. The source link points to the corresponding '+
        external(base['signals-races.csv'].url,'published race table','textlink')+' row in the links download.')+
      band('Tables and field definitions')+
      note('Count each filing line once. These tables describe the same amounts. Joining by seat can repeat items across people. '+
        'Use candidate_id for named candidates and race_row_key for committee groups. A vertical bar separates values in lists. USD amounts have two decimal places.')+
      glossary(C,candidates)+glossary(L,lines)+glossary(J,joins)+
      '<div class="ie-next">'+home('Compare candidates')+' · '+itemsLink({},'Inspect the filing lines')+'</div>','ie');
  }
  function page(){
    if(query.view===HOW)return methodPage();
    if(query.view===RACE)return racePage();
    if(query.view===ITEMS)return query.line?linePage():lineListPage();
    return query.candidate?candidatePage():candidateList();
  }
  return {handles,page,search,sheets,guide,candidatePath,candidateLink,raceLink,itemsLink,amountNote,announcement,
    campaignLink,raceCsv,candidates,name,identity,items:lines,groups:joins,scope,caution};
})();
