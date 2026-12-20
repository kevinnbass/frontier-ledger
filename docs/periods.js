'use strict';
// All figures here are the two fields from one committee report. Gift and
// spending links are navigation aids. Their amounts never enter these rows.
const periodDirectory=(()=>{
  const {names,pin}=giving.periodIndex;
  const unavailable=new Set(giving.periodIndex.unavailable);
  const gapLabel='Why both totals are unavailable';
  const view='periods', name='committee-period-totals';
  const scope='Each pair covers the full committee for the dates shown. Transfers may already be included. Keep gifts, selected payments, transfers and ads separate.';
  const limit='Use the period amounts only. Annual and election-cycle figures can cover much longer spans. Never add the two columns together or combine linked committees.';
  const dates='The archive date is the first daily file containing that version. The time the FEC received it can differ. A gap alone says nothing about whether a filing was due.';
  const ready=()=>data.periods?.pin===pin;
  let loading;
  function load(){
    if(ready())return Promise.resolve();
    if(loading)return loading;
    loading=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='./data/periods.js';
      const fail=()=>{script.remove();reject(new Error('Committee data unavailable'));};
      script.onload=()=>ready()?resolve():fail();
      script.onerror=fail;
      document.head.append(script);
    }).finally(()=>{loading=null;});
    return loading;
  }
  const path=(id,extra={})=>href('federal',{view,committee:id,...extra});
  const to=(id,label='Receipts and disbursements',extra={})=>
    Object.hasOwn(names,id)?anchor(path(id,extra),esc(label),'textlink'):'';
  const browse=(label='Browse committee reports')=>link('federal',label,'textlink',{view});
  const reportLink=(id,label)=>to(id,unavailable.has(id)?gapLabel:label);
  const entryPoint=id=>Object.hasOwn(names,id)?
    note(reportLink(id,'Check receipts and disbursements by filing period')+
      (unavailable.has(id)?' · The archive has no report with both figures for this filer.':' · Whole-committee figures cover all sources.')): '';
  const shortcut=id=>Object.hasOwn(names,id)?'<small>'+reportLink(id,'Committee reports')+'</small>':'';
  const split=s=>s?s.split('|'):[];
  const receivingNames=new Map(giving.detail.recipients.map(r=>[r.recipient_id,r.name]));
  const index=Object.entries(names).map(([id,[title,...aliases]])=>({
    id,title,search:norm([id,title,...aliases,receivingNames.get(id),recipientMap.get(id)?.name,
      fundIndex.get(id)?.name,id===giving.anthropac.summary.filer_id?'AnthroPAC Anthro PAC':''].join(' '))
  }));
  const search=q=>searchSection('Committee reports',searchRank(index,q,r=>r.title),
    r=>found(path(r.id),r.title,r.id+' · '+(unavailable.has(r.id)?gapLabel:'Receipts and disbursements by period'),'file'),'federal',q,3,{view});
  const dictionary=(keys,values)=>Object.fromEntries(keys.map((k,i)=>[k,values[i]]));
  const raw=n=>data.periods.raw.replace('{}',n);
  const report=(id,n)=>data.periods.report.replace('{}',id).replace('{}',n);
  const known=new Map();
  // Decode only one committee on a direct link and cache it across reports.
  function series(id){
    if(known.has(id))return known.get(id);
    const d=data.periods, common=dictionary(d.shared,d.identity[id]);
    const out=d.rows[id].map(cells=>{
      const r={...common,...dictionary(d.varying,cells)}, n=r.file_number;
      r.period_key=id+'-'+(n?r.coverage_from+'-'+r.coverage_through:'unavailable');
      r.filing_url=n?raw(n):'';
      r.report_url=n?report(id,n):'';
      return r;
    });
    known.set(id,out);
    return out;
  }
  const all=()=>Object.keys(names).flatMap(series);
  const csv=r=>Object.fromEntries(data.periods.columns.map(([k])=>[k,r[k]]));
  const download=(rows,label)=>exportButton(name,rows,csv,label);
  function sheet(make){
    return band('Committee reports',browse())+
      make(data.periods.title,data.periods.summary.note,name,all(),csv)+
      '<div class="cp">'+method()+'</div>';
  }
  const guide=()=>[
    '• '+name+'. '+data.periods.summary.note+' '+limit,
    '• Use period_key once. The committee_id can match many reporting periods. Select one exact date range before joining. A displayed 0.00 is a filed zero.',
    '• giving-lines.recipient_id is the receiver or holder. fec_filer_id may be an intermediary. Date overlap alone cannot identify a transaction. Keep the study’s original citations even if a later amendment supplies the period totals.',
    '• Reports reflect the highest version observed for the same dates, including any skipped amendment numbers as noted. '+dates,
    '• '+name+' columns',
    ...data.periods.columns.map(([k,t,desc])=>'  '+k+' ('+t+') · '+desc)
  ];
  // A source filing date, the study date and the reporting committee can all differ.
  // A line with no assigned ID gets no committee link.
  function giftLinks(r,d){
    if(!r.recipient_id)return '';
    const own=r.recipient_id===d.fec_filer_id;
    const q={gift:r.line_no};
    return note('<strong>Separate committee reports</strong> · '+
      to(r.recipient_id,'Receiver or holder · '+r.recipient_id,q)+
      (own?'':' · '+to(d.fec_filer_id,'Filer · '+d.fec_filer_id,q))+
      '. A report covering this date does not establish where the gift appeared.');
  }
  const current=r=>r.status==='reported';
  const attached=(r,n)=>split(r.version_files||r.context_files).includes(n);
  const range=r=>current(r)?date(r.coverage_from)+' – '+date(r.coverage_through):'No paired report';
  const usd=v=>v===''?'Unavailable':decimalCash.format(Number(v));
  const latest=rows=>rows.at(-1);
  const version=r=>+r.amendment_number?'Amendment '+r.amendment_number:
    r.form.endsWith('T')?'Termination':'Original';
  const reportName=r=>r.report_type+' ('+r.report_code+') · Form '+r.form.slice(1,-1)+(r.form.endsWith('T')&&r.report_code==='TER'?'':' · '+version(r));
  const amount=(r,key,title)=>'<div><dt>'+title+'</dt><dd data-field-usd="'+key+'" data-usd="'+esc(r[key])+'">'+usd(r[key])+'</dd></div>';
  const pair=r=>'<dl class="cp-pair">'+amount(r,'receipts_usd','Receipts')+amount(r,'disbursements_usd','Disbursements')+'</dl>';
  const latestInfo=r=>r.last_period==='1'?'Latest period':'Earlier period';
  const noteRow=r=>r.note?'<p class="cp-warning">'+esc(r.note)+'</p>':'';
  const fileLink=(r,label)=>to(r.committee_id,label,{file:r.file_number});
  const sourceLinks=r=>external(r.report_url,'FEC report '+r.file_number,'textlink')+' · '+external(r.filing_url,'Electronic filing','textlink');
  function versions(r){
    const numbers=split(r.version_numbers), forms=split(r.version_forms), codes=split(r.version_codes), days=split(r.version_days);
    const items=split(r.version_files).map((file,i)=>{
      const kind=+numbers[i]?'Amendment '+numbers[i]:'Original';
      return '<li><strong>'+kind+(file===r.file_number?' · Used here':' · Superseded')+'</strong> · '+
        esc(forms[i]+' · '+codes[i])+' · Archived '+date(days[i])+' · '+
        external(report(r.committee_id,file),'Report '+file,'textlink')+' · '+external(raw(file),'Electronic filing','textlink')+'</li>';
    });
    return '<ol class="cp-files">'+items.join('')+'</ol>';
  }
  function evidence(r){
    const countFiles=split(r.version_files).length;
    return details(countFiles>1?'Filing history · '+wordCount(countFiles,'version'):'Where the amounts appear',
      (countFiles>1?versions(r):'')+
      note('Filed as '+esc(r.filed_name)+'. Electronic layout '+esc(r.format_version)+
        '. On line 2, field '+r.receipts_field+' gives receipts and field '+r.disbursements_field+
        ' gives disbursements. Count the form code as field 1.')+note(dates));
  }
  function context(r){
    const forms=split(r.context_forms), days=split(r.context_days), urls=split(r.context_urls);
    return '<ol class="cp-files">'+split(r.context_files).map((n,i)=>
      '<li>'+external(urls[i],esc(forms[i])+' · File '+n,'textlink')+' · Archived '+date(days[i])+'</li>').join('')+'</ol>';
  }
  function feature(r,label){
    return '<section class="cp-feature" data-period="'+esc(r.period_key)+'">'+
      '<div class="cp-top"><div>'+stamp(label)+'<h2>'+range(r)+'</h2></div>'+
      (current(r)?fileLink(r,'Link to this period'):'')+'</div>'+pair(r)+
      (current(r)?'<div class="cp-file">'+esc(reportName(r))+' · Archived '+date(r.archive_day)+' · '+sourceLinks(r)+'</div>'+
        noteRow(r)+evidence(r):noteRow(r)+context(r))+'</section>';
  }
  function history(r){
    return '<li class="cp-row" data-period="'+esc(r.period_key)+'"><div class="cp-label"><h3>'+fileLink(r,range(r))+
      '</h3><small>'+esc(reportName(r))+(r.last_period==='1'?' · Latest':'')+'</small></div>'+pair(r)+
      '<div class="cp-file">'+sourceLinks(r)+'<small>Archived '+date(r.archive_day)+'</small></div>'+noteRow(r)+
      (r.amendment_number!=='0'?evidence(r):'')+'</li>';
  }
  const filers=new Set(Object.values(giving.reports.filings).map(r=>r.filer));
  const office={C00946111:'anthropac',C00930503:'public-first',C30003586:'public-first-action'};
  function connections(id){
    const routes=[];
    if(receivingNames.has(id))
      routes.push(link('receiving/'+id,'Personal gifts to the committee','textlink'));
    if(recipientMap.has(id))routes.push(link('recipient/'+id,'Campaign recipient','textlink'));
    if(fundIndex.has(id))routes.push(link('fund/'+id,'Outside committee receipts','textlink'));
    if(filers.has(id))
      routes.push(link('federal','Gift lines filed by this committee','textlink',{view:'lines',filer:id}));
    for(const c of giving.candidates.rows.filter(c=>c.committee_id===id))
      routes.push(anchor(candidateDirectory.path(c),esc(c.name)+' · Direct campaign entries','textlink'));
    if(office[id])routes.push(link('organization/'+office[id],'Organization profile','textlink'));
    if(id===giving.anthropac.summary.filer_id){
      routes.push(link('donor/anthropac','AnthroPAC as a donor','textlink'),
        link('federal','Payments by member','textlink',{view:'pac-members'}),
        link('federal','Other PAC payments','textlink',{view:'pac-other'}));
    }
    if(id==='C30003586')routes.push(to('C00930503','Public First · separate committee'));
    if(id==='C00930503')routes.push(to('C30003586','Public First Action Inc. · separate filer'));
    if(sigCom(id)||id==='C30003586')routes.push(link('patterns','Public First Action and the committees','textlink'));
    if(spending.items.some(r=>r.committee_id===id))routes.push(spending.itemsLink({spender:id},'Independent spending items'));
    const payments=[...Object.values(giving.anthropac.records),...giving.anthropac.other]
      .filter(r=>(r.profile_id||r.payee_id)===id).map(r=>anchor(pacDirectory.linePath(r),
        esc('AnthroPAC · '+pacDirectory.lineName(r)),'textlink'));
    return band('Related records')+caption('Each link follows this FEC ID or identifies a separate filer. These records cover selected transactions.')+
      links(routes,'linkset cp-links')+(payments.length?links(payments,'linkset cp-links'):'');
  }
  function method(){
    const {summary:s,sources:a,columns}=data.periods;
    return details('Which filings count and what each column means',
      note(esc(s.note))+
      note('Only electronic Forms 3 and 3X with periods ending within the archive window supply totals. Each pair uses the highest observed version for those dates. Earlier versions and notices supply context only. Paper filings fall outside this series.')+
      note('Form 3 uses fields 46 and 57 on line 2 of the electronic file. Form 3X uses fields 24 and 26. The narrower federal figures and cumulative fields are excluded.')+
      note(dates+' '+limit)+
      note('The '+external(a.master.url,'FEC committee master','textlink')+' supplies names and type codes as of '+longDate(s.master_date)+
        '. A filing can use another name or role. The linked master and live FEC pages can change.')+
      fieldList(columns.map(([field,kind,description])=>[field,kind+' · '+description])));
  }
  function selection(id,rows){
    if(query.gift){
      const g=giving.detail.lines.find(r=>r.line_no===query.gift);
      if(!g?.recipient_id||query.file)return null;
      const n=giving.reports.lines[g.line_no].file,h=giving.reports.filings[n];
      if(id!==h.filer&&id!==g.recipient_id)return null;
      const role=id===g.recipient_id?'Receiver or holder':'Reporting filer';
      const filing=series(h.filer).find(r=>split(r.version_files).includes(n));
      let text=link(federal.rowPath(g),'Study line '+g.line_no,'textlink')+' · '+date(g.date)+'. Its source is '+
        external(fecPdf(h.filer,n),h.filer+' · '+h.form+' · '+n,'textlink')+'. ';
      if(filing){
        text+='That filing covers '+range(filing)+'. ';
        if(g.date<filing.coverage_from||g.date>filing.coverage_through)text+='The study date falls outside that range. ';
        if(filing.file_number!==n)text+='A later version supplies the totals for those dates. ';
      }else text+='A contribution notice does not supply period totals. ';
      if(h.filer!==g.recipient_id){
        const matching=id===g.recipient_id;
        text+=to(matching?h.filer:g.recipient_id,matching?'See the filer’s own reports':'See the receiver’s own reports',{gift:g.line_no})+'. ';
      }
      const focus=rows.find(r=>current(r)&&r.coverage_from<=g.date&&g.date<=r.coverage_through);
      text+='A date match alone cannot establish that the entry appears in a report.';
      if(!focus&&current(rows[0]))text+='<br><strong>No selected report covers '+date(g.date)+'. Both totals are unavailable for this date.</strong>';
      return {focus:focus||(!current(rows[0])?rows[0]:null),text:info(text),label:role+' · Study date '+date(g.date)};
    }
    const focus=query.file?rows.find(r=>attached(r,query.file)):latest(rows);
    if(!focus)return null;
    let text='';
    if(query.file&&current(focus)&&focus.file_number!==query.file)
      text=info(external(report(id,query.file),'File '+query.file,'textlink')+
        ' is an earlier version. The amounts below come from '+external(focus.report_url,'file '+focus.file_number,'textlink')+
        ', the latest version found for the same dates.');
    return {focus,text,label:current(focus)?latestInfo(focus):focus.role};
  }
  function unknown(nav){
    setTitle('Committee report unavailable');
    return container(headline('Committee reports','Report unavailable','This link does not match a filer and report in the archive.')+
      nav+browse('Find a committee'),'fed cp');
  }
  // Keep the selected pair ahead of the longer navigation lists on a phone.
  const heading=(kicker,title,intro,buttons)=>'<div class="page-intro"><div>'+stamp(ledgerLabel()+kicker)+
    '<h1>'+esc(title)+'</h1>'+(intro?'<p class="lead">'+esc(intro)+'</p>':'')+'</div>'+links(buttons,'actions')+'</div>';
  const more=nav=>details('Other money and Congress pages',sectionTabs()+nav);
  function profile(nav,id){
    if(!Object.hasOwn(names,id))return unknown(nav);
    const rows=series(id),r=latest(rows),selected=selection(id,rows);
    if(!selected)return unknown(nav);
    const other=rows.filter(x=>x!==selected.focus).reverse();
    setTitle(r.committee+' · Committee reports');
    return container(heading('Committee reports  /  '+id,r.committee,'',
        [shared(),download(rows,'Filer CSV')])+
      '<div class="cp-bar">'+browse('All filers')+' · '+external(r.committee_url,'FEC profile','textlink')+
        ' · '+external(r.filings_url,'Filing index','textlink')+' · Archive through '+date(r.archive_through)+'</div>'+
      (r.role!=='Committee'?caption(esc(r.role)+' in this study. The ID identifies the filer.'): '')+
      selected.text+(selected.focus?feature(selected.focus,selected.label):'')+
      caption(scope+' '+limit)+
      (other.length?band(selected.focus?'Other reporting periods':'Reporting history',caption('Newest first'))+
        '<ol class="cp-list" aria-label="Reporting history">'+other.map(history).join('')+'</ol>':'')+
      connections(id)+method()+more(nav),'fed cp');
  }
  const statuses={'':'All reports',reported:'Paired totals',unavailable:'Unavailable totals',
    amended:'Amendments',skips:'Skipped versions',gap:'Gaps in dates',negative:'Negative amounts'};
  function fits(r,key){
    switch(key){
      case 'reported':case 'unavailable':return r.status===key;
      case 'amended':return +r.amendment_number>0;
      case 'skips':return !!r.skipped_amendments;
      case 'gap':return !!r.gap_from;
      case 'negative':return +r.receipts_usd<0||+r.disbursements_usd<0;
      default:return true;
    }
  }
  function filtered(){
    const test=pick(statuses,query.status),q=tidy(query.q||'');
    const file=/^\d{7}$/.test(q);
    const rows=[];
    for(const item of index){
      if(!file&&!matches(item.search,q))continue;
      const r=series(item.id).findLast(t=>fits(t,test)&&(!file||attached(t,q)));
      if(r)rows.push(r);
    }
    return sorted(rows,r=>r.committee);
  }
  function listingRow(r){
    const id=r.committee_id, q=tidy(query.q||''), related=!!q&&attached(r,q);
    const detail=related?{file:q}:current(r)?{file:r.file_number}:{};
    const earlier=related&&current(r)&&q!==r.file_number;
    return '<li class="cp-row" data-period="'+esc(r.period_key)+'"><div class="cp-label"><h2>'+
      to(id,r.committee,detail)+'</h2><small>'+id+' · '+(current(r)?latestInfo(r):r.role)+'</small></div>'+
      '<div class="cp-range">'+range(r)+(current(r)?'<small>'+esc(reportName(r))+'</small>':'')+
      (earlier?'<small>File '+q+' was superseded by '+r.file_number+'.</small>':'')+'</div>'+pair(r)+
      noteRow(r)+'</li>';
  }
  function directory(nav){
    setTitle('Committee reports');
    const s=data.periods.summary, rows=filtered(),p=pagination(rows.length,20);
    const intro=count(s.reporting_ids)+' of '+count(s.listed_ids)+' filers have both amounts. Compare receipts and disbursements within each period.';
    return container(heading('Money','Committee reports',intro,[shared()])+
      caption('FEC electronic archives · '+date(s.archive_from)+' – '+date(s.archive_through)+'. '+scope)+
      filterbar([filter('Name, FEC ID or file number'),select('status','Report status',statuses)],'cp-filter')+
      resultbar(rows.length,rows.length===1?'filer':'filers',
        (hasFilters(['q','status'])?browse('Clear filters'):'')+download(rows,'Matching rows CSV'))+
      (rows.length?caption('Latest matching period per filer. Open a name for its full history and source filings. Dates vary by committee.')+
        '<ol class="cp-list cp-directory" aria-label="Committee reports">'+p.take(rows).map(listingRow).join('')+'</ol>'+p.html:
        noResults('federal',{view}))+method()+more(nav),'fed cp');
  }
  function render(nav){
    if(query.committee)return profile(nav,query.committee);
    return query.gift||query.file?unknown(nav):directory(nav);
  }
  function textRows(row){
    return sorted(Object.keys(names),id=>names[id][0]).map(id=>{
      const r=latest(series(id));
      const desc=[id,range(r),current(r)?reportName(r):'',r.note].filter(Boolean).join(' · ');
      return row(path(id),r.committee,desc,[r.receipts_usd,r.disbursements_usd].map(v=>v===''?null:Math.round(Number(v)*100)));
    });
  }
  return {view,path,ready,load,sheet,guide,entryPoint,shortcut,reportLink,to,browse,search,render,giftLinks,series,textRows,scope};
})();
