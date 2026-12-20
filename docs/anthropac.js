'use strict';
// These are payments reported by the PAC. The member rows reuse the signed
// ledger keys. The other payees and the recipient reports never enter that sum.
const pacDirectory = (()=>{
  const {anthropac:data,anthropacTables:tables,anthropacSources:pins}=giving;
  const {members:roster,other,records,reports,controls,summary:s,registrations}=data;
  const {recipient_returns:returns,recipient_reports:receipts}=controls;
  const memberView='pac-members',otherView='pac-other';
  const kinds={campaign:'Campaign',leadership:'Leadership PAC',joint:'Joint fundraiser'};
  const prefixes=Object.keys(kinds);
  const byMember=indexBy(roster,'member_key'),byPayee=indexBy(other,'record_key');
  const direct=new Map(giving.candidates.rows.flatMap(c=>c.pac_record_keys.map(k=>[k,c])));
  const path=m=>href('federal',{view:memberView,member:m.member_key});
  const linePath=r=>href('federal',{view:r.bioguide?memberView:otherView,payment:r.record_key});
  const jump=(view,label)=>link('federal',label,'textlink',{view});
  const fileLink=(r,label)=>external(r.filing_url,label||'File '+r.file_number+' (.fec)','textlink');
  const source=(url,name)=>external(url,name,'textlink');
  const profile=id=>'https://www.fec.gov/data/committee/'+id+'/?cycle=2026';
  const start=longDate(s.coverage_from);
  const cycle=(s.coverage_from.slice(0,4)===s.coverage_through.slice(0,4)?start.split(',')[0]:start)+' through '+longDate(s.coverage_through);
  const asOf=givDate(s.roster_date),archived=givDate(s.archive_through);
  const tenure='The study uses the congressional roster of '+asOf+'.';
  const coverage='Reports cover '+cycle+'.';
  const jointRule='A joint fundraiser may split a payment among several participants.';
  const partyRule='Only registered party committees count toward party subtotals. The committee’s name alone does not establish its affiliation.';
  const paymentRule='AnthroPAC is Anthropic’s political action committee. Personal gifts stay separate.';
  const memberHint='A dash means no entry. The amount is $0 when all payments of that type were voided.';
  const rosterLabel=m=>[m.chamber,m.state,parties[m.party]].join(' · ');
  const unassigned='No party assigned';
  const status=m=>m.status==='Fully offset'?'Fully offset':m.status==='No line'?'No line in study':'Positive net';
  const evidence={'Both filings':'IDs and amount match','Receipt ID only':'Payee ID missing','Sender ID only':'Receipt unconfirmed'};
  const lineLabel=r=>r.amount<0?'Void':r.voided_by?'Payment later voided':'Payment';
  const byDate=(a,b)=>sortText(b.date,a.date)||sortText(b.file_number,a.file_number)||b.line_no-a.line_no;
  const lines=m=>prefixes.flatMap(k=>m[k+'_keys'].map(id=>records[id])).sort(byDate);
  const amount=(m,k)=>m[k+'_keys'].length?m[k+'_net']:null;
  const lineName=r=>date(r.date)+' · '+lineLabel(r)+' · '+cash(r.amount);
  const lineLink=(r,label)=>anchor(linePath(r),esc(label||lineName(r)),'textlink');
  const tableName=outside=>outside?'other':'members';
  const converters={};
  for(const [kind,t] of Object.entries(tables)){
    const id=kind==='members'?'bioguide':'record_key';
    const key=t.columns.indexOf(id);
    const byId=new Map(t.cells.map(row=>[row[key],row]));
    converters[kind]=r=>{
      const cells=byId.get(r[id]);
      return Object.fromEntries(t.columns.map((c,i)=>[c,cells[i]]));
    };
  }
  const download=(outside,rows,label='Download CSV')=>{
    const key=tableName(outside);
    return exportButton(tables[key].name,rows,converters[key],label);
  };
  const sheets=make=>make('AnthroPAC payments by member','Campaigns, leadership PACs and joint fundraisers after voids. '+coverage+' '+tenure,
    tables.members.name,roster,converters.members)+make('Other AnthroPAC payments',
    'Payments outside the member ledger, as AnthroPAC reported them. '+coverage+' '+partyRule,
    tables.other.name,other,converters.other);
  const base='https://kevinnbass.github.io/frontier-ledger/';
  const guide=[
    '• '+tables.members.name+'. '+tenure+' '+coverage+' '+paymentRule+' '+jointRule,
    '• Match bioguide to members.bioguide. Split campaign_keys, leadership_keys and joint_keys on | for contributions.record_key. Each payment and void appears once in that ledger. Each void already reduces the net. Fully offset and No line both yield zero.',
    '• Payments to committees linked to multiple candidate IDs stay in the member study. The candidate directory omits those payments. The two views overlap. Keep their totals separate. Open a member with '+base+href('federal',{view:memberView})+'&member={member_key}. Use &payment={record_key} instead for one signed line.',
    '• '+tables.other.name+'. '+coverage+' '+partyRule+' Only the payee ID on the payment establishes the link. When it is missing, the receipt supplies a separate reference only. Keep the evidence note with the profile. Count the payment once, even if the recipient also reports it.',
    '• '+base+href('federal',{view:otherView})+'&payment={record_key} opens the payee and both sides of the filing search. Archive through '+archived+'. Excludes operating costs. Later filings may change the record.',
    '• Member study at '+s.em12_url+' · FEC filer '+profile(s.filer_id)+' · Committee master (live ZIP) '+s.master_url
  ];
  const references=r=>[r.payee,r.payee_id,r.record_key,r.file_number,r.transaction_id,r.date,
    r.candidate_as_filed,r.election,r.purpose,registrations[r.payee_id]?.registered_name,r.registered_name,r.profile_id,r.receipt_file,r.receipt_transaction,s.filer_id,'AnthroPAC Anthropic PAC'];
  const partyName=r=>r.party||unassigned;
  const terms=new Map(roster.map(m=>[m,norm([m.name,m.member_key,m.bioguide,rosterLabel(m),
    stateNames[m.state],members.get(m.bioguide).seat, ...lines(m).flatMap(references)].join(' '))]));
  for(const r of other)terms.set(r,norm([...references(r),r.kind,r.party_code,partyName(r),evidence[r.evidence]].join(' ')));
  const namesByCode=map=>new Map(Object.entries(map).flatMap(([code,label])=>[[norm(label),code],[norm(code),code]]));
  const places=namesByCode(stateNames),partyCodes=namesByCode(parties);
  function matcher(q,outside){
    const key=norm(q),code=key.toUpperCase();
    if(!key)return ()=>true;
    if(!outside){
      if(places.has(key))return r=>r.state===places.get(key);
      if(partyCodes.has(key))return r=>r.party===partyCodes.get(key);
      if(['house','senate'].includes(key))return r=>norm(r.chamber)===key;
    }else if(['DEM','REP'].includes(code))return r=>r.party_code===code;
    const words=key.split(' ');
    return r=>words.every(word=>terms.get(r).includes(word));
  }
  function search(q){
    if(['anthropac','anthro pac','anthropic pac','anthropac payments',norm(s.filer_id)].includes(norm(q))){
      const pages=[[memberView,'Payments by member','Campaign committees, leadership PACs and joint fundraisers'],
        [otherView,'Other payees','Parties, caucuses and other groups outside the member ledger']];
      return searchSection('AnthroPAC payments',pages,([view,label,note])=>
        found(href('federal',{view}),label,note,'receipt'),'',q);
    }
    const match=matcher(q,false);
    const foundMembers=roster.filter(m=>m.payments&&match(m));
    const foundOther=other.filter(matcher(q,true));
    return searchSection('AnthroPAC by member',foundMembers,m=>found(path(m),m.name,rosterLabel(m)+' · '+status(m),'users'),
      'federal',q,3,{view:memberView,status:'lines'})+
      searchSection('Other AnthroPAC payments',foundOther,r=>found(linePath(r),r.payee,r.kind+' · '+cash(r.amount)+' · '+date(r.date)+
        (r.evidence==='Both filings'?'':' · '+evidence[r.evidence]),'receipt'),
      'federal',q,3,{view:otherView});
  }
  const statusOptions={'':'All members',lines:'With entries',positive:'Positive net',void:'Any void',offset:'Fully offset',none:'No line in study',shared:'Multiple candidate IDs'};
  const statusMatch=(m,k)=>({lines:m.payments>0,positive:m.net>0,void:m.void_count>0,
    offset:m.status==='Fully offset',none:m.status==='No line',shared:m.shared_keys.length>0})[k]??true;
  const memberMenus={
    house:['Chamber',{'':'Both chambers',House:'House',Senate:'Senate'}],
    state:['State',{'':'All states',...allStates}],
    party:['Member’s party',{'':'All parties',...parties}],
    kind:['Committee with entries',{'':'All types',...kinds}],
    status:['Payment history',statusOptions]
  };
  const outsideMenus={
    kind:['Payee type',{'':'All payee types',...Object.fromEntries(unique(other.map(r=>r.kind)).sort(sortText).map(x=>[x,x]))}],
    party:['Party on file',{'':'All affiliations',DEM:'Democratic Party',REP:'Republican Party',none:unassigned}],
    evidence:['Filing evidence',{'':'All filing checks',...evidence}]
  };
  const orderMembers={
    campaign:['Campaign',r=>amount(r,'campaign'),-1],
    leadership:['Leadership PAC',r=>amount(r,'leadership'),-1],
    joint:['Joint fundraiser',r=>amount(r,'joint'),-1],
    member:['Member',r=>r.name,1],
    payments:['Payments',r=>r.payments,-1],
    voids:['Voids',r=>r.void_count,-1],
    last:['Last entry',r=>r.last_item||null,-1]
  };
  const orderOther={
    date:['Date',r=>r.date,-1],amount:['Payment',r=>r.amount,-1],
    payee:['Payee',r=>r.payee,1],kind:['Type',r=>r.kind,1],party:['Party on file',r=>r.party||null,1],
    evidence:['Filing check',r=>evidence[r.evidence],1]
  };
  const orderLabels=order=>Object.fromEntries(Object.entries(order).flatMap(([key,[label,,d]])=>{
    const words=d===1?['A–Z','Z–A']:['date','last'].includes(key)?['newest','oldest']:['high first','low first'];
    return words.map((word,i)=>[key+(i?'-rev':''),label+' · '+word]);
  }));
  function selection(outside){
    const menus=outside?outsideMenus:memberMenus, order=outside?orderOther:orderMembers;
    const sortLabels=orderLabels(order),sort=pick(sortLabels,query.sort,outside?'date':'campaign');
    const [key,rev]=sort.split('-'),[,value,sign]=order[key];
    const choice=k=>pick(menus[k][1],query[k]);
    const keep=(name,val)=>!choice(name)||choice(name)===val;
    const match=matcher(query.q,outside);
    const rows=(outside?other:roster).filter(r=>match(r)&&(outside?
      keep('party',r.party_code||'none')&&keep('kind',r.kind)&&keep('evidence',r.evidence):
      keep('house',r.chamber)&&keep('party',r.party)&&keep('state',r.state)&&statusMatch(r,choice('status'))&&
      (!choice('kind')||r[choice('kind')+'_keys'].length)));
    rows.sort((a,b)=>{
      const x=value(a),y=value(b);
      const diff=(typeof x==='number'&&typeof y==='number'?x-y:sortText(x,y));
      if((x==null)!==(y==null))return x==null?1:-1;
      return diff*sign*(rev?-1:1)||(outside?sortText(a.payee,b.payee):
        Number(!!b.payments)-Number(!!a.payments)||sortText(a.name,b.name));
    });
    return {rows,menus,order,sort,sortLabels};
  }
  function controlsHTML(outside,sel){
    const {menus,sort,sortLabels}=sel;
    const forms=Object.entries(menus).map(([field,[label,items]])=>select(field,label,items)).join('');
    const clear=hasFilters(['q',...Object.keys(menus),'sort'])?resetLink('federal',{view:outside?otherView:memberView,layout:query.layout}):'';
    return '<div class="ap-filters'+(outside?' ap-other':'')+'">'+filter(outside?'Payee, filing or ID':'Name, filing or ID')+
      forms+select('sort','Sort results',sortLabels,sort)+'</div>'+clear;
  }
  function heading(sel,key,cls=''){
    const [label,,sign]=sel.order[key],current=key===sel.sort||key+'-rev'===sel.sort;
    const ascending=(sel.sort===key?sign:-sign)===1;
    const target=update({sort:sel.sort===key?key+'-rev':key,p:null});
    return '<th scope="col" class="'+cls+'"'+(current?' aria-sort="'+(ascending?'ascending':'descending')+'"':'')+
      '><a data-stay href="'+esc(target)+'">'+label+icon(current?'down':'sort',14)+'</a></th>';
  }
  const lineCount=(n,v)=>wordCount(n,'payment')+(v?' · '+wordCount(v,'void'):'');
  const tagged=(label,key,value,small)=>'<div><dt>'+esc(label)+'</dt><dd data-ap-total="'+key+'">'+value+
    '</dd><dd class="ap-sub">'+esc(small)+'</dd></div>';
  function totalsHTML(outside,rows){
    if(!rows.length)return '';
    const box=(k,label)=>{
      if(outside){
        const paid=rows.filter(r=>(r.party_code||'none')===k);
        return tagged(label,k,cash(sum(paid)),wordCount(paid.length,'payment'));
      }
      const n=sum(rows,r=>r[k+'_payments']),v=sum(rows,r=>r[k+'_void_count']);
      return tagged(label,k,n?cash(sum(rows,r=>r[k+'_net'])):'—',n?lineCount(n,v):'No entries');
    };
    const buckets=outside?{DEM:'Democratic Party',REP:'Republican Party',none:unassigned}:kinds;
    return '<dl class="ap-totals" aria-live="polite">'+Object.entries(buckets).map(([k,label])=>box(k,label)).join('')+'</dl>';
  }
  const kindValue=(m,k)=>cash(amount(m,k));
  const flag=m=>m.shared_keys.length?'<small class="ap-alert">Multiple candidate IDs</small>':'';
  const evidenceLabel=r=>'<span class="'+(r.evidence==='Both filings'?'':'ap-alert')+'">'+esc(evidence[r.evidence])+'</span>';
  const byMemberSummary=m=>m.payments?lineCount(m.payments,m.void_count):'No line in study';
  const latest=m=>m.last_item?lineLink(lines(m)[0],date(m.last_item)):'—';
  const labelCell=(label,html,cls='')=>'<td data-label="'+esc(label)+'" class="'+cls+'">'+html+'</td>';
  const firstCell=(url,name,sub)=>'<th scope="row"><a class="table-name" href="'+esc(url)+'"><strong>'+esc(name)+
    '</strong><small>'+esc(sub)+'</small></a></th>';
  function memberRow(m){
    return '<tr data-ap-member="'+m.bioguide+'" '+rowLink(path(m))+'>'+firstCell(path(m),m.name,rosterLabel(m)+(m.status==='Fully offset'?' · Fully offset':''))+
      prefixes.map(k=>labelCell(kinds[k],kindValue(m,k)+(k==='campaign'?flag(m):''),'moneycol')).join('')+
      labelCell('Payments',m.payments?count(m.payments):'—','moneycol')+
      labelCell('Voids',m.payments?count(m.void_count):'—','moneycol')+labelCell('Last entry',latest(m))+'</tr>';
  }
  function outsideRow(r){
    return '<tr data-ap-payee="'+r.record_key+'" '+rowLink(linePath(r))+'>'+
      firstCell(linePath(r),r.payee,r.payee_id||'No ID on payment')+
      labelCell('Type',esc(r.kind))+labelCell('Party on file',partyName(r))+
      labelCell('Date',date(r.date))+labelCell('Payment',cash(r.amount),'moneycol')+
      labelCell('Filing check',evidenceLabel(r)+'<small>'+source(r.report_url,'FEC '+r.file_number)+'</small>')+'</tr>';
  }
  function asTable(outside,sel,rows){
    const headers=outside?['payee','kind','party','date','amount','evidence']:['member',...prefixes,'payments','voids','last'];
    return table(headers.map(k=>heading(sel,k,['amount',...prefixes,'payments','voids'].includes(k)?'moneycol':'')).join(''),
      rows.map(outside?outsideRow:memberRow).join(''),'directory ap-table'+(outside?' ap-payees':''));
  }
  const cardLine=(label,value)=>'<div><dt>'+esc(label)+'</dt><dd>'+value+'</dd></div>';
  function memberCard(m){
    return '<li data-ap-member="'+m.bioguide+'"><p>'+esc(rosterLabel(m))+'</p><h3>'+anchor(path(m),esc(m.name))+'</h3>'+
      '<dl>'+prefixes.map(k=>cardLine(kinds[k],kindValue(m,k))).join('')+'</dl>'+flag(m)+
      '<p>'+byMemberSummary(m)+(m.status==='Fully offset'?' · Fully offset':'')+'</p>'+
      '<div class="ap-open">'+anchor(path(m),m.payments?'View entries':'View member','textlink')+(m.last_item?latest(m):'')+'</div></li>';
  }
  function outsideCard(r){
    return '<li data-ap-payee="'+r.record_key+'"><p>'+date(r.date)+' · '+esc(r.kind)+'</p><h3>'+
      anchor(linePath(r),esc(r.payee))+'</h3><small>'+esc(r.payee_id||'No ID on payment')+'</small><dl>'+
      cardLine('Payment',cash(r.amount))+cardLine('Party on file',partyName(r))+'</dl><p>'+evidenceLabel(r)+'</p>'+
      '<div class="ap-open">'+lineLink(r,'Open payment')+source(r.report_url,'FEC '+r.file_number)+'</div></li>';
  }
  function listing(outside,nav){
    const sel=selection(outside),{rows}=sel,cards=query.layout==='cards';
    const p=pagination(rows.length,cards?12:20),shown=p.take(rows);
    const title=outside?'Other AnthroPAC payments':'AnthroPAC payments by member';
    const intro=outside?'AnthroPAC reported '+wordCount(other.length,'payment')+' to committees outside the study’s member ledger.':
      'AnthroPAC reported payments to committees linked to '+count(s.members_with_lines)+' members of Congress. '+
      'It later voided every payment linked to '+count(s.members_with_lines-s.members_positive)+' of them.';
    const limit=paymentRule+' '+(outside?partyRule:tenure+' '+jointRule);
    const totalInfo=outside?'The amounts cover all matching payments. Open a payee to compare filings.':
      'Net payments for all matching members, by committee type. '+memberHint+
      (pick(kinds,query.kind)?' The filter selects members with entries of that type. Their other committees stay visible.':'');
    const label=outside?'payment':'member';
    setTitle(title);
    return container(headline('Money  /  Federal gifts',title,intro+' '+coverage,[shared()])+nav+caption(limit)+
      periodDirectory.entryPoint(s.filer_id)+
      controlsHTML(outside,sel)+totalsHTML(outside,rows)+(rows.length?caption(totalInfo):'')+
      resultbar(rows.length,label+(rows.length===1?'':'s'),
        tabs({table:'Table',cards:'Cards'},'layout',cards?'cards':'table','fed-layout')+download(outside,rows))+
      (rows.length?(cards?'<ol class="ap-cards">'+shown.map(outside?outsideCard:memberCard).join('')+'</ol>':
        asTable(outside,sel,shown))+p.html:noResults('federal',{view:outside?otherView:memberView,layout:query.layout}))+
      method(outside),'fed ap');
  }

  // Both lists link to a shareable payment page. A void and its original
  // payment point to one another. An amended receipt stays on the other side.
  const candidateNote='The candidate directory uses only campaign committees linked to a single candidate ID.';
  const typeTitle=r=>purposeNames[r.kind]||r.kind;
  function exception(r){
    if(r.candidate_status!=='shared')return '';
    const links=registrations[r.payee_id].links;
    return note('<b>Multiple candidate IDs.</b> The study links this payment to '+esc(byMember.get(r.member_key).name)+
      '. The '+source(pins.november['ccl26.zip'].url,'FEC linkage file (ZIP)')+' lists '+
      unique(links.map(x=>x.candidate)).join(' and ')+' for the same committee. The candidate directory omits this payment.');
  }
  const linkedLine=r=>{
    const other=records[r.void_of||r.voided_by];
    return other?note(lineLink(other,r.amount<0?'Original payment · '+date(other.date)+' · '+cash(other.amount):'Void · '+date(other.date)+' · '+cash(other.amount))+
      '. '+esc((r.void_basis||other.void_basis)==='Issue date in purpose'?'The void names the original payment date.':
        'One earlier payment matches this committee, election and amount.')):'';
  };
  function memberItem(r){
    const message=returns[r.record_key]?' · Recipient reported a return':'';
    return '<li data-ap-item="'+r.record_key+'"><span>'+date(r.date)+'<small>'+lineLabel(r)+'</small></span>'+
      '<div>'+lineLink(r,r.payee)+'<small>'+esc(typeTitle(r))+message+'</small>'+
      '<small>'+source(r.source_url,'Study line '+r.source_row)+' · '+source(reports[r.file_number].report_url,'FEC '+r.file_number)+
      ' · '+lineLink(r,r.amount<0?'Void details':'Payment details')+'</small>'+exception(r)+'</div><b>'+cash(r.amount)+'</b></li>';
  }
  function memberDetail(m,nav){
    const items=lines(m);
    setTitle(m.name+' · AnthroPAC');
    const buttons=[shared(),download(false,[m],'Member CSV')];
    const direct=link('member/'+m.member_key,'Member profile','textlink');
    const proof=m.status==='Fully offset'?'Voids offset all payments to these committees.':
      m.payments?lineCount(m.payments,m.void_count)+' · Net by committee type':'The study lists no AnthroPAC payment for this member.';
    const desc=esc(rosterLabel(m))+' · '+asOf+' roster. '+coverage;
    const amounts=prefixes.filter(k=>m[k+'_keys'].length).map(k=>{
      const entries=m[k+'_keys'].map(key=>records[key]).sort(byDate);
      return '<section data-ap-kind="'+k+'">'+band(kinds[k])+
        caption('Payments '+cash(m[k+'_positive'])+' · Voids '+cash(m[k+'_voids'])+' · Net '+cash(m[k+'_net']))+
        (k==='joint'?note(jointRule):'')+'<ol class="ap-items">'+entries.map(memberItem).join('')+'</ol></section>';
    }).join('');
    return container(headline('Money  /  AnthroPAC',m.name,desc,buttons)+nav+
      note(jump(memberView,'All members')+' · '+direct)+
      (items.length?totalsHTML(false,[m]):'')+note(proof)+amounts+
      (items.length?caption('Open a payee for the exact filing line, payment date and any related entries.'):'')+
      method(false),'fed ap');
  }
  const reportPeriod=h=>date(h.coverage_from)+' to '+date(h.coverage_through);
  const reportId=h=>h.report_type+' · '+h.report_code;
  function signedEvidence(r,h){
    return fieldList([
      ['Payer',source(profile(s.filer_id),'AnthroPAC · '+s.filer_id),true],
      ['Payee as filed',r.payee],['Payee ID',r.payee_id||'Absent from the payment'],
      ['Committee type',typeTitle(r)],['Candidate ID as filed',r.candidate_as_filed],
      ['Election code',r.election],['Purpose as filed',r.purpose],['Memo text',r.memo_text&&r.memo_text!==r.purpose?r.memo_text:''],
      ['Report',source(h.report_url,'FEC '+r.file_number)+' · '+esc(reportId(h)),true],
      ['Report period',reportPeriod(h)],['Report signed',date(h.signed)],['FEC archive date',date(h.archive_day)],
      ['Contribution line','Schedule B · Line 23 ('+r.schedule+')'],['Transaction ID',r.transaction_id],
      ['Electronic filing',fileLink(h)+' · Line '+r.line_no,true],
      ['Study',r.source_url?source(r.source_url,'EM12 · Line '+r.source_row):'',true]
    ]);
  }
  function registration(r){
    const id=r.profile_id||r.payee_id,reg=registrations[id];
    const basis=r.payee_id?'Payee registration':'Committee named on the receipt';
    const label=r.payee_id?'Registered name':'Name on file';
    return details(basis,fieldList([
      [label,source(r.profile_url||profile(id),reg.registered_name+' · '+id),true],
      ['Registration codes',source(s.source_notes.committee_types,'Type '+reg.committee_type)+' · '+
        source(s.source_notes.committee_fields,'Designation '+reg.designation),true],
      ['Committee list',source(s.master_url,'FEC master file (ZIP)')+' · '+asOf+' row '+reg.master_line+
        ' · '+givDate(pins.december.accessed.slice(0,10))+' row '+reg.confirm_line,true]
    ])+note('The FEC updates this file. The study uses the versions saved on these dates.'));
  }
  function receiptLine(x,label){
    const h=receipts[x.file_number];
    return '<li><b>'+esc(label)+'</b> · '+date(x.date)+' · '+cash(x.amount)+
      '<small>'+source(h.report_url,'FEC '+x.file_number)+' · '+fileLink(h,'Electronic filing (.fec)')+' · Line '+x.line_no+
      ' · '+esc(x.schedule)+' · Transaction '+esc(x.transaction_id)+'</small></li>';
  }
  function returned(r){
    const ref=returns[r.record_key];
    if(!ref)return '';
    return band('What the recipient reported')+note('The committee reported two receipts for the same amount and one return. AnthroPAC reported one payment. We count it once.')+
      '<ol class="ap-files">'+ref.receipts.map(x=>receiptLine(x,'Receipt')).join('')+
      receiptLine(ref.returned,'Return')+'</ol>';
  }
  function otherSide(r){
    const h=receipts[r.receipt_file];
    const receipt=h?fieldList([
      ['Filing committee ID',r.receipt_filer],['Receipt date',date(r.receipt_date)],
      ['Receipt report',source(h.report_url,'FEC '+h.file_number)+' · '+esc(reportId(h)),true],
      ['Report period',reportPeriod(h)],['Receipt filing',fileLink(h)+' · Line '+r.receipt_line,true],
      ['Receipt transaction ID',r.receipt_transaction],['Receipt schedule',r.receipt_schedule],
      ['Amends earlier report',r.receipt_amends]
    ]):'';
    const files=r.examined_files.map(id=>{
      const f=receipts[id];
      return '<li>'+source(f.report_url,'FEC '+id)+' · '+reportPeriod(f)+
        (f.amends?'<small>Amends '+f.amends+'</small>':'')+'</li>';
    });
    return band('Recipient filings')+note(esc(r.evidence_note))+
      receipt+(receipt?caption('The study counts the payment once, using AnthroPAC’s filing.'):'')+
      details('Recipient filings checked','<ol class="ap-files">'+files.join('')+'</ol>');
  }
  function payment(r,nav){
    const m=byMember.get(r.member_key),outside=!m;
    const label=lineLabel(r),h=reports[r.file_number];
    const candidate=direct.get(r.record_key);
    const identity=label+' · '+cash(r.amount)+' · '+longDate(r.date)+' · '+esc(typeTitle(r));
    const context=m?anchor(path(m),esc(m.name)+' · Committee totals','textlink'):jump(otherView,'All other payees');
    const owner=m?link('ledger','Member ledger entry','textlink',{record:r.record_key}):'';
    const profile=candidate?anchor(candidateDirectory.path(candidate),'Direct campaign entries','textlink'):'';
    const assignment=outside?note(r.party?'<b>'+esc(r.party)+'.</b> The PAC reported the payee as a party committee. The FEC listed the same ID under '+esc(r.party_code)+'.':
      r.payee_id?'The FEC committee list gave no party affiliation for this payee.':'The PAC did not give a payee ID. This payment stays outside both party totals.'):exception(r);
    setTitle(r.payee+' · '+label+' · AnthroPAC');
    return container(headline('Money  /  AnthroPAC',r.payee,identity,[shared(),
      download(outside,[m||r],m?'Member CSV':'Payment CSV')])+nav+
      note([context,owner,profile].filter(Boolean).join(' · '))+assignment+
      note(periodDirectory.to(s.filer_id,'AnthroPAC’s totals for this report',{file:r.file_number})+' · '+
        periodDirectory.to(r.profile_id||r.payee_id,r.payee_id?'Payee’s own reports':'Receipt filer’s own reports')+
        '. Compare the dates and IDs separately.')+
      (['joint','Joint fundraiser'].includes(r.candidate_status||r.kind)?note(jointRule):'')+
      linkedLine(r)+(outside?otherSide(r):returned(r))+
      band('AnthroPAC’s filing')+signedEvidence(r,h)+
      caption('Line numbers in electronic files count the header as line 1. The report period can end before the filing appears in the archive.')+
      registration(r)+method(outside),'fed ap');
  }
  const cached={};
  function method(outside){
    if(cached[outside])return cached[outside];
    const all=sorted(Object.values(reports),x=>x.coverage_from);
    const headings=all.map(h=>'<li>'+source(h.report_url,'FEC '+h.file_number)+' · '+esc(h.report_type)+
      '<small>'+reportPeriod(h)+' · '+fileLink(h,'Electronic filing (.fec)')+'</small></li>').join('');
    const dirs=outside?note('For the party totals, AnthroPAC had to list a committee ID and identify the payee as a party committee (PTY). '+
      'The FEC listed each of those IDs as a party committee (Y) with a Democratic (DEM) or Republican (REP) affiliation on '+
      asOf+' and '+givDate(pins.december.accessed.slice(0,10))+'.')+
      note('Each entry comes from the payment report. Recipient filings provide evidence of a receipt where available. The payment and receipt dates can differ. If the recipient amended its report, the study uses the latest version in the selected files.')+
      note(source(s.source_notes.committee_types,'FEC committee types')+' · '+source(s.source_notes.party_codes,'Party codes')+' · '+
        source(s.master_url,'Committee list (ZIP)')):note(tenure+' '+jointRule)+
      note(candidateNote+' The study also counts '+wordCount(s.candidate_status.shared.payments,'payment')+
        ' totaling '+cash(s.candidate_status.shared.net)+' to committees with multiple candidate IDs. These payments stay in the campaign column here. The two views overlap. Keep their totals separate.')+
      note(s.candidate_status.shared.record_keys.map(id=>lineLink(records[id],records[id].payee)).join(' · ')+
        ' · '+jump('candidates','Candidate directory'))+
      note('A void reduces the payment balance once. If a committee reports two receipts and a return for a single PAC payment, only that payment enters this count.')+
      note(source(s.em12_url,'Member study · EM12')+' · '+link('ledger','Member ledger','textlink',{by:'pac'}));
    return cached[outside]=details('How to read these payments',note(paymentRule+' '+coverage+' The filing archive runs through '+archived+
      '. Later reports may change these figures.')+dirs+note('The tables cover Schedule B, line 23. They exclude operating expenses and contributions received by the PAC. '+
        source(s.source_notes.form_3x,'FEC reporting instructions')+'.'))+
      details('AnthroPAC reports',note(source(profile(s.filer_id),'AnthroPAC · '+s.filer_id)+' · '+
        source(s.source_notes.report_codes,'Report codes'))+'<ol class="ap-files">'+headings+'</ol>');
  }
  function render(nav){
    const outside=query.view===otherView;
    if(query.payment){
      const r=outside?byPayee.get(query.payment):Object.hasOwn(records,query.payment)&&records[query.payment];
      if(r)return payment(r,nav);
    }else if(query.member){
      const m=byMember.get(query.member);
      if(!outside&&m)return memberDetail(m,nav);
    }else return listing(outside,nav);
    setTitle('PAC entry unavailable');
    return container(headline('Money  /  AnthroPAC','PAC entry unavailable','This ID is outside the selected table.')+
      nav+jump(query.view,'Back to the table'),'fed ap');
  }
  return {render,path,linePath,lines,lineName,amount,rosterLabel,partyName,search,sheets,guide,coverage,tenure,jointRule,partyRule,memberHint};
})();
