'use strict';
// Candidate and committee IDs come from the dated crosswalk. Joining on a
// committee name, or even on the committee ID alone, would change these totals.
const candidateDirectory = (() => {
  const {candidates, candidateTable, candidateSources} = giving;
  const {rows, summary, reports, links: assignments} = candidates;
  const {columns, cells} = candidateTable;
  const byID = indexBy(rows,'candidate_id');
  const byLine = indexBy(giving.detail.lines,'line_no');
  const receivers = indexBy(giving.detail.recipients,'recipient_id');
  const cellIndex = new Map(cells.map(c=>[c[columns.indexOf('candidate_id')],c]));
  const exportRow = r=>{
    const values=cellIndex.get(r.candidate_id);
    return Object.fromEntries(columns.map((key,i)=>[key,values[i]]));
  };
  const view = 'candidates';
  const path = r=>href('federal',{view,candidate:r.candidate_id});
  const home = title=>link('federal',title,'textlink',{view});
  const reportUrl = id=>candidateSources.report_url.replace('{file_number}',id);
  const office = {H:'House',S:'Senate'};
  const places = {...stateNames,GU:'Guam',VI:'Virgin Islands'};
  const seat = r=>office[r.office]+' · '+r.state+(r.office==='H'?'-'+r.district:'');
  const seatHeld = m=>m.chamber==='Senate'?'Senate · '+m.state:m.seat;
  const roster = r=>{
    if(!r.bioguide)return 'Outside roster';
    const m=members.get(r.bioguide);
    const same=r.office==='S'?m.chamber==='Senate'&&r.state===m.state:m.seat===r.state+'-'+r.district;
    return same?'Member':'Member · roster seat '+seatHeld(m);
  };
  const partyNames = {DEM:'Democratic', REP:'Republican', IND:'Independent', DFL:'Democratic-Farmer-Labor', UNK:'Unknown'};
  const seatInfo = r=>[seat(r),r.party,roster(r)].join(' · ');
  const snap = givDate(summary.registration_snapshot);
  const giftStart = givDate(givQ.from);
  const giftEnd = givDate(summary.personal_reports_through);
  const pacEnd = givDate(summary.pac_reports_through);
  const peopleScope = givPeopleScope;
  const dates = 'Gifts date from '+giftStart+' onward and appear in reports received through '+giftEnd+
    '. The member records cover AnthroPAC payments through '+pacEnd+'.'+(GIVING_HOLD?' Results are provisional.':'');
  const period = peopleScope+' '+dates;
  const exportPeriod = period;
  const snapshot = 'Each campaign here links to one FEC candidate ID in the '+summary.cycle+' filing cycle. Office, district, party and roster reflect '+snap+'. Districts come from the dated FEC candidate file. The linked statements cover selected registration changes. Individual statements or payment reports can list another district.';
  const limitation = 'A dash in the PAC column means the source does not cover that candidate. A zero can mean no payment assigned or a payment canceled in full.';
  const reportRule = 'Last report covers only the entries counted here. We check when each filing first appeared in the daily FEC archive and show the latest of those dates. Registration statements and excluded gifts do not set this date. A conduit report, notice or adjustment can set it.';
  const netRule = 'Sources show which amounts remain positive after recorded refunds and voids. Count the signed entries in each channel once. Keep the two channels separate.';
  const groupRule = 'Givers are distinct study name groups with a positive balance for this campaign. A group may cover more than one person, and one giver may appear in several groups or campaigns.';
  const basis = 'The directory assigns direct entries to a specific campaign committee. A conduit earmark by itself cannot show what the campaign received or kept. A joint committee can distribute a receipt among several participants.';
  const pacRule = 'AnthroPAC reports what it paid and voided. Campaigns can report different receipts.';
  const twoSources = {personal:'Personal',pac:'AnthroPAC',both:'Both',neither:'Fully offset'};
  const scopeNote = r=>r.pac_net===null?'No PAC coverage':r.pac_scope==='fully offset'?'Fully offset':
    r.pac_scope==='no assigned row'?'No payment assigned':wordCount(r.pac_payments,'payment')+(r.pac_voids?' · void included':'');
  const giftNote = r=>r.line_nos.length?wordCount(r.gift_lines,'gift line')+(r.personal_net===0?' · fully offset':''):'No gift assigned';
  const csvName = 'giving-candidates';
  const download = rs=>exportButton(csvName,rs,exportRow,'Download CSV');
  const sheet = make=>make('Federal candidates','Direct campaign entries by FEC candidate ID. '+exportPeriod+' '+limitation,csvName,rows,exportRow);
  const guide = [
    '• giving-candidates. '+exportPeriod+' '+snapshot+' '+netRule+' '+limitation,
    '• Use line_nos with giving-lines.line_no and pac_record_keys with contributions.record_key. A vertical bar separates keys. Use only the listed keys. '+basis+' '+groupRule,
    '• '+reportRule+' '+pacRule+' See the campaign directory at https://kevinnbass.github.io/frontier-ledger/'+href('federal',{view})+'.',
    '• AnthroPAC source '+candidateSources.pac_url,
    '• FEC master files at the source, which can change after the snapshot. '+Object.values(candidateSources.fec).map(f=>f.url).join(' · ')
  ];
  const reportLink = (file,label)=>external(reports[file]?.url||reportUrl(file),label||file,'textlink');
  const studyLink = r=>external(r.source_url,'Study row','textlink');
  const personalLine = (r,title)=>link(federal.rowPath(r),title,'textlink');
  const pacLine = (r,title)=>link('ledger',title,'textlink',{record:r.id});
  const committeeName = r=>receivers.get(r.committee_id)?.name||recordIndex.get(r.pac_record_keys[0])?.recipient;
  const termIndex=new Map(rows.map(r=>{
    const suffix=r.office==='H'?[r.state+r.district,r.state+(+r.district),+r.district,r.district==='00'?'at large':'']:[];
    return [r.candidate_id,norm([r.name,r.candidate_id,r.committee_id,committeeName(r),members.get(r.bioguide)?.name,
      r.member_key,r.bioguide,r.state,places[r.state],office[r.office],r.party,partyNames[r.party],...suffix].join(' '))];
  }));
  // Treat a district, full state, party code or ID as a complete field. The
  // digits in an unrelated filing or committee ID cannot stand in for a seat.
  function matcher(q){
    // Join a dotted postal abbreviation only in an office or district search.
    // Preserve initials in names and leave ordinary words alone.
    const dotted=String(q??'').trim().match(/^([a-z])\.\s*([a-z])\.?((?:[\s.\-–—]*(?:district\s*)?(?:\d{1,2}|al|at[ -]large))?)$/i);
    const postal=dotted&&(dotted[1]+dotted[2]).toUpperCase();
    const key=norm(postal&&Object.hasOwn(places,postal)?postal+dotted[3]:q), upper=key.toUpperCase();
    if(!key)return ()=>true;
    const named=Object.entries(places).find(([,name])=>key===norm(name)||key.startsWith(norm(name)+' '));
    // Nonmembers include the Guam, Virgin Islands and D.C. delegate races.
    // The member search's list of states does not cover the entire FEC file.
    const district=(named?named[0].toLowerCase()+key.slice(norm(named[1]).length):key)
      .match(/^([a-z]{2})\s*(?:district\s*)?([0-9]{1,2}|al|at large)?$/);
    if(district&&Object.hasOwn(places,district[1].toUpperCase())){
      const code=district[1].toUpperCase(), number=district[2];
      const seat=number&&(/^\d+$/.test(number)?number.padStart(2,'0'):'00');
      return r=>r.state===code&&(!seat||(r.office==='H'&&r.district===seat));
    }
    const party=Object.keys(partyNames).find(p=>p===upper||key===norm(partyNames[p]));
    if(party)return r=>r.party===party;
    if(key==='house'||key==='senate')return r=>office[r.office].toLowerCase()===key;
    if(/^(?:[HS]\d[A-Z]{2}\d{5}|C\d{8}|[A-Z]\d{6})$/.test(upper))
      return r=>[r.candidate_id,r.committee_id,r.bioguide].includes(upper);
    return r=>matches(termIndex.get(r.candidate_id),q);
  }
  function search(q){
    const hits=rows.filter(matcher(q));
    return searchSection('Federal candidates',hits,r=>found(path(r),r.name,seatInfo(r)+' · '+r.candidate_id,'users'),'federal',q,3,{view});
  }

  // Each URL field changes the full selection. Pagination is applied after totals and CSV.
  const choices = (field,label,display)=>({'':label,...Object.fromEntries(
    unique(rows.map(r=>r[field])).sort(sortText).map(k=>[k,display(k)]))});
  const matchFields={office:'office',party:'party',state:'state',roster:'roster_status'};
  const menus={
    office:['Candidate office',{'':'All offices',...office}],
    state:['State or territory',choices('state','All states',s=>places[s]||s)],
    party:['Party in FEC master',choices('party','All parties',p=>p+' · '+partyNames[p])],
    roster:['Member roster',{'':'All candidates',member:'Members','outside roster':'Outside roster'}],
    overlap:['Sources and offsets',{'':'All sources',both:'Both positive',personal:'Personal positive only',
      pac:'PAC positive only',neither:'Both fully offset',entries:'Both have entries',
      offset:'PAC fully offset',void:'Any PAC void',absent:'No PAC payment assigned',uncovered:'No PAC coverage'}]
  };
  const sourceMatch = (r,value)=> {
    switch(value){
      case 'entries':return r.source_rows==='both';
      case 'offset':return r.pac_scope==='fully offset';
      case 'void':return r.pac_voids<0;
      case 'absent':return r.pac_scope==='no assigned row';
      case 'uncovered':return r.pac_net===null;
      default:return !value||value===r.source_overlap;
    }
  };
  const orders={
    personal:['Personal net','personal_net',-1],pac:['PAC net','pac_net',-1],
    name:['Candidate','name',1],state:['State','state',1],party:['Party','party',1],
    givers:['Givers','giver_count',-1],payments:['Payments','pac_payments',-1],
    overlap:['Sources','source_overlap',1],last:['Last report','last_report_archive_day',-1]
  };
  const names=Object.fromEntries(Object.entries(orders).flatMap(([key,[label,,direction]])=>
    [[key,label+(direction===1?' · A–Z':key==='last'?' · newest':' · high first')],
     [key+'-reverse',label+(direction===1?' · Z–A':key==='last'?' · oldest':' · low first')]]));
  function selectRows(q){
    const sort=pick(names,q.sort,'personal'), field=sort.split('-')[0], [,key,sign]=orders[field];
    const direction=sort===field?sign:-sign;
    const match=matcher(q.q);
    const selected=rows.filter(r=>match(r)&&sourceMatch(r,q.overlap)&&
      Object.entries(matchFields).every(([k,f])=>!q[k]||r[f]===q[k]));
    return selected.sort((a,b)=>{
      const x=a[key],y=b[key];
      if((x==null)!==(y==null))return x==null?1:-1;
      const diff=field==='overlap'?sortText(twoSources[x],twoSources[y]):typeof x==='number'?x-y:sortText(x,y);
      return diff*direction||sortText(a.name,b.name)||sortText(a.candidate_id,b.candidate_id);
    });
  }
  function filters(){
    return '<div class="cand-controls">'+filter('Name, district or FEC ID')+
      Object.entries(menus).map(([field,[label,options]])=>select(field,label,options)).join('')+
      select('sort','Sort candidates',names,pick(names,query.sort,'personal'))+'</div>'+
      (hasFilters(['q',...Object.keys(menus),'sort'])?resetLink('federal',{view,layout:query.layout}):'');
  }
  function tally(rs){
    const covered=rs.filter(r=>r.pac_net!==null);
    const number=(set,key)=>set.length?cash(sum(set,r=>r[key])):'—';
    return `<div class="cand-tally" role="status" aria-live="polite">
      <div><span>Personal gifts · net</span><strong data-candidate-total="personal">${number(rs,'personal_net')}</strong>
      <small>${wordCount(sum(rs,r=>r.gift_lines),'gift line')} · reports through ${giftEnd}</small></div>
      <div><span>AnthroPAC payments · net</span><strong data-candidate-total="pac">${number(covered,'pac_net')}</strong>
      <small>${covered.length?count(covered.length)+' of '+wordCount(rs.length,'candidate')+' covered':rs.length?'No PAC coverage':'No matches'} · through ${pacEnd}</small></div>
      </div>`;
  }
  function heading(key,cls=''){
    const active=pick(names,query.sort,'personal'),rev=key+'-reverse';
    const [label,,sign]=orders[key],current=key===active||rev===active;
    const direction=(key===active?sign:-sign)===1?'ascending':'descending';
    const url=update({sort:active===key?rev:key,p:null});
    return `<th scope="col" class="${cls}"${current?' aria-sort="'+direction+'"':''}><a data-stay href="${esc(url)}">${label}${icon(current?'down':'sort',14)}</a></th>`;
  }
  const flagged = r=>r.committee_id==='C00916437';
  const firstFiling=r=>r.line_nos.some(n=>String(n)===giving.memberNote.number);
  const amendment=r=>firstFiling(r)?federal.memberNote(r.line_nos.map(n=>byLine.get(String(n)))):'';
  const alertLink = r=>federal.marcusCampaign(r)?
    '<small class="cand-alert">'+anchor(path(r),'Marcus · two payments, one gift','textlink')+'</small>':
    firstFiling(r)?'<small class="cand-alert">'+anchor(path(r),'See amended filing','textlink')+'</small>':flagged(r)?'<small class="cand-alert">'+anchor(path(r),'See category exception','textlink')+'</small>':'';
  const positive = r=>esc(twoSources[r.source_overlap])+(r.source_rows!==r.source_overlap?'<small>Both have entries</small>':'');
  const lastFiled = r=>r.last_report_files.length===1?external(r.last_report_urls[0],date(r.last_report_archive_day),'textlink'):
    date(r.last_report_archive_day)+'<small>'+anchor(path(r),wordCount(r.last_report_files.length,'filing')+' on this day','textlink')+'</small>';
  function candidateRow(r){
    return `<tr data-candidate="${r.candidate_id}" ${rowLink(path(r))}>
      <th scope="row"><a class="table-name" href="${esc(path(r))}"><strong>${esc(r.name)}</strong><small>${r.candidate_id} · ${roster(r)}</small></a>${alertLink(r)}</th>
      <td data-label="Office">${esc(seat(r))}</td>
      <td data-label="Party">${esc(r.party)}</td>
      <td data-label="Personal net" class="moneycol">${cash(r.personal_net)}<small>${giftNote(r)}</small></td>
      <td data-label="Givers" class="moneycol">${count(r.giver_count)}</td>
      <td data-label="PAC net" class="moneycol">${cash(r.pac_net)}<small>${scopeNote(r)}</small></td>
      <td data-label="Sources">${positive(r)}</td>
      <td data-label="Last report">${lastFiled(r)}</td></tr>`;
  }
  function asTable(rs){
    return table(heading('name')+heading('state')+heading('party')+heading('personal','moneycol')+heading('givers','moneycol')+
      heading('pac','moneycol')+heading('overlap')+heading('last'),rs.map(candidateRow).join(''),'directory cand-table');
  }
  const latestReports = r=>r.last_report_files.map((id,i)=>external(r.last_report_urls[i],'FEC '+id,'textlink')).join(' · ');
  function card(r){
    return `<li data-candidate="${r.candidate_id}">
      <p>${esc(seatInfo(r))}</p><h3>${anchor(path(r),esc(r.name))}</h3>
      <small>${r.candidate_id} · ${snap} snapshot</small>
      <dl><div><dt>Personal gifts · net</dt><dd>${cash(r.personal_net)}</dd></div>
      <div><dt>Giver groups</dt><dd>${count(r.giver_count)}</dd></div></dl>
      <small>${giftNote(r)} · through ${giftEnd}</small>
      <dl><div><dt>AnthroPAC · net</dt><dd>${cash(r.pac_net)}</dd></div></dl>
      <small>${scopeNote(r)} · through ${pacEnd}</small>
      <p>Sources · ${positive(r)}</p>${federal.marcusCampaign(r)?federal.marcusNote():''}${amendment(r)}${flagged(r)?categoryException():''}
      <p>Last report · ${date(r.last_report_archive_day)}</p><small>${latestReports(r)}</small>
      <div class="cand-open">${anchor(path(r),'Open records','textlink')}${external(r.candidate_url,'FEC candidate','textlink')}</div>
      </li>`;
  }
  function listing(nav){
    const selected=selectRows(query),cards=query.layout==='cards',p=pagination(selected.length,cards?12:20);
    const visible=p.take(selected);
    setTitle('Federal gifts · Candidates');
    return container(headline('Money  /  Federal gifts','Gifts to candidates',period,[shared()])+nav+
      caption(snapshot+' A joint fundraiser’s receipts stay separate.')+filters()+tally(selected)+
      caption('Subtotals cover all matches. Givers count name groups with a positive net gift. Sources show positive net amounts. A dash means no PAC coverage. Last report covers only the entries counted here. We check when each filing first appeared in the daily FEC archive and show the latest of those dates. Registration statements and excluded gifts do not set this date.')+
      resultbar(selected.length,selected.length===1?'candidate':'candidates',
        tabs({table:'Table',cards:'Cards'},'layout',cards?'cards':'table','fed-layout')+download(selected))+
      (selected.length?(cards?'<ol class="cand-cards">'+visible.map(card).join('')+'</ol>':asTable(visible))+p.html:
        noResults('federal',{view,layout:query.layout}))+method(),'fed cand');
  }

  const setAside = (channel,status)=>Object.entries(assignments[channel]).filter(([,item])=>item.status===status)
    .map(([key])=>channel==='personal'?byLine.get(key):recordIndex.get(key));
  function categoryException(){
    const held=setAside('personal','category');
    return federal.categoryNote(held)+
      note('The campaign subtotal excludes '+cash(sum(held))+' on these June lines. '+
        held.map(x=>personalLine(x,'Line '+x.line_no)+' ('+studyLink(x)+')').join(' · ')+'.');
  }
  function excluded(showException){
    // The full two-source partition never inherits an individual candidate filter.
    const summaryList=key=>Object.entries(summary[key]).filter(([k])=>k!=='all'&&k!=='direct')
      .map(([reason,part])=>'<li><b>'+cash(part.net)+'</b> · '+wordCount(part.rows,'row')+' · '+esc(candidates.reasons[reason])+'</li>').join('');
    const source=(key,name,period)=>'<h3>'+name+'</h3>'+note(period+' The full source has '+wordCount(summary[key].all.rows,'row')+
      ' totaling '+cash(summary[key].all.net)+'. The directory assigns '+cash(summary[key].direct.net)+
      ' to direct campaign entries. These rows account for the rest.')+'<ul>'+summaryList(key)+'</ul>';
    const committeeLinks=status=>unique(setAside('personal',status).map(x=>x.recipient_id)).map(id=>
      link('federal',receivers.get(id).name+' ('+id+')','textlink',{view:'lines',committee:id})).join(' · ');
    const pacLinks=setAside('pac','shared').map(x=>pacLine(x,x.recipient+' ('+x.cid+')')).join(' · ');
    return details('Which receipts stay outside candidate totals?',
      note('Across the full sources, before any filters. '+basis)+
      source('personal','Personal gifts','Gifts from '+giftStart+' in reports through '+giftEnd+'.')+
      note('Multiple candidate IDs · '+committeeLinks('shared')+'.')+
      note('Conflicting candidate IDs · '+committeeLinks('conflict')+'. Compare FEC statements '+
        ['1927791','1963899','2045728'].map(id=>reportLink(id)).join(' · ')+'.')+
      note(link('federal','Cents corrections without a unique committee','textlink',{view:'lines',unassigned:1})+' · '+
        link('federal','All personal entries','textlink',{view:'lines'})+'.')+(showException?categoryException():'')+
      source('pac','AnthroPAC payments','Member series through '+pacEnd+'.')+
      note('Multiple candidate IDs · '+pacLinks+'. '+link('ledger','All PAC entries in the member series','textlink',{by:'pac'})+'.'));
  }
  const masterLink=(key,title)=>external(candidateSources.fec[key+'26.zip'].url,title,'textlink');
  function method(showException=true){
    return details('How the two sources fit together',
      note(snapshot+' The election year in the candidate file may differ from the filing cycle and from the election named on a gift.')+
      note(period+' '+basis)+note(netRule+' '+pacRule+' '+limitation)+note(groupRule)+
      note('The personal source uses itemized records. Some small direct gifts go unitemized. The study could not match '+
        count(givQ.unmatched)+' conduit refund lines to a gift. State gifts and later reports are outside its count.')+
      (data.main.returnChecks?.tables?.length?note(link('methodology','How the study counts receipts and returns','textlink',{section:'returns'})):'')+
      note(reportRule)+note(external(federal.sourceRoot,'Personal gift study','textlink')+' · '+
        external(candidateSources.pac_url,'AnthroPAC payment lines','textlink')+' · '+
        link('ledger','Personal giving by category','textlink',{section:'giving'}))+
      note('FEC bulk files (ZIP) · '+masterLink('cn','Candidates')+' · '+masterLink('cm','Committees')+' · '+
        masterLink('ccl','Candidate links')+'. Live files can change after the snapshot.'))+excluded(showException);
  }

  function authorizations(r){
    const place=[office[r.office],places[r.state]||r.state,r.office==='H'?'District '+r.district:'',r.party].filter(Boolean).join(' · ');
    const receiver=receivers.get(r.committee_id);
    const payer=recordIndex.get(r.pac_record_keys[0]);
    const comm=committeeName(r)+' ('+r.committee_id+')';
    const official=external(r.committee_url,comm,'textlink');
    const related=[spending.campaignLink(r),periodDirectory.reportLink(r.committee_id,'Full committee reports'),receiver&&link(federal.committeePath(receiver),'All personal entries for this committee','textlink'),
      payer?.payee&&link('recipient/'+payer.payee,'PAC payee in the member ledger','textlink')].filter(Boolean).join(' · ');
    const holder=members.get(r.bioguide);
    const member=r.bioguide?'Seat held · '+esc(seatHeld(holder))+' · '+link('member/'+r.member_key,holder.name+' · Member profile','textlink'):'Outside roster';
    const kinds={P:'Principal campaign committee',A:'Authorized committee',historical:'Campaign at the time of the assigned gifts'};
    return fieldList([['Candidate',external(r.candidate_url,r.candidate_id,'textlink')+' · '+esc(place),true],
      ['Congress · '+snap,member,true],['Committee',official,true],['Designation',kinds[r.designation]],['Other records',related,true],
      ['Sources with entries',twoSources[r.source_rows]],['Positive balances',r.source_overlap==='neither'?'Neither · fully offset':twoSources[r.source_overlap]]])+
      (r.registration_note?note(esc(r.registration_note)):'')+
      details('Office, election years and registration records',
        note(snapshot+' The candidate file lists '+esc(r.candidate_election_year)+'. The linkage file lists '+
          esc(r.linked_election_years.join(', '))+'. Neither file tells us which election a donor designated.')+
        note('FEC bulk files (ZIP) · '+masterLink('cn','Candidate row '+r.candidate_master_line)+' · '+
          masterLink('cm','Committee row '+r.committee_master_line)+' · '+
          masterLink('ccl','Linkage '+(r.linkage_rows.length===1?'row ':'rows ')+r.linkage_rows.join(', '))+
          '. Linkage IDs in order · '+esc(r.linkage_ids.join(', '))+'. Live files can change after the snapshot.')+
        (r.registration_files.length?note('Dated FEC statements · '+r.registration_files.map(id=>reportLink(id)).join(' · ')):''));
  }
  // Show the signed campaign assignment and the actual filing side by side.
  // Names are display fields only. The crosswalk and the FEC item key fix identity.
  const rowNote=(key,html)=>html?'<small data-line-'+key+'="">'+html+'</small>':'';
  const transaction=id=>'Transaction '+esc(id);
  const linksTo=links=>links.filter(Boolean).join(' · ');
  const mediaLink=(url,title)=>url&&external(url,title,'textlink');
  function committeeContext(x,d){
    const id=x.recipient_id, committee=receivers.get(id),filer=d.fec_filer_id;
    const assigned=x.recipient_status==='study';
    const source=assigned?'Study-assigned committee ID · '+id:
      (filer===id?'Source committee and filer · ':'Source committee · ')+id;
    const labels=[source];
    if(assigned||filer!==id)labels.push('Filer · '+filer);
    const caution=filer!==id?'This filing alone cannot establish what the campaign received or kept.':'';
    const different=x.committee_name!==committee.name;
    const when=committee.name_basis==='gift date';
    const other=different?linksTo([
      x.committee_name?(when?'Study line and Nov. 26, 2026 FEC file · ':'Study line · ')+esc(x.committee_name):'Committee name absent from study line',
      (when?'Name at the gift date · ':'Directory name · ')+
        (committee.name_url?mediaLink(committee.name_url,committee.name):esc(committee.name))
    ]):'';
    return rowNote('committee',linksTo(labels))+rowNote('alias',other)+rowNote('caution',caution);
  }
  function studyFields(x,d){
    if(x.kind_of_row!=='gift line')return '';
    const employer=x.employer_as_filed,occupation=x.occupation_as_filed;
    const fields=linksTo([employer?'Employer · '+esc(employer):'The study line supplies no employer.',
      occupation&&'Occupation · '+esc(occupation)]);
    const a=federal.amendmentFor(x);
    const original=a?'The study uses the original employer entry in FEC '+a.first_filed_report+
      ', received '+longDate(a.first_filed_received)+'. '+reportLink(a.amended_report,'Amendment '+a.amended_report)+
      ', received '+longDate(a.amended_received)+', lists '+esc(a.employer_amended)+' as employer.':'';
    const later=d.fec_item_date&&d.fec_item_date!==x.date;
    const share=later?'The committee recorded its share on '+date(d.fec_item_date)+'.':
      x.filing_line_or_transaction.includes('share re-dated')?
        'The committee recorded its share later. The source here gives no separate date.':'';
    return rowNote('fields',fields)+rowNote('amendment',original)+
      rowNote('share',share&&'The study uses the original gift date. '+share);
  }
  function receiptContext(p){
    const negative=p.offset_schedule==='SA11AI';
    const detail=(key,label,cents)=>linksTo([label+' '+cash(cents)+' on '+date(p[key+'_date']),
      reportLink(p[key+'_file'],'FEC '+p[key+'_file']),esc(p[key+'_schedule']),
      'Line '+esc(p[key+'_line']),transaction(p[key+'_transaction'])]);
    return rowNote('receipt',detail('receipt','Receipt',p.receipt_cents))+
      rowNote('offset',detail('offset',negative?'Negative receipt':'Refund',p.offset_cents))+
      rowNote('net','The counted net already reflects this '+(negative?'negative entry.':'refund.')+
        (p.amendment?' '+reportLink(p.amendment,'Amendment '+p.amendment)+' retains both entries.':''));
  }
  function signedContext(x){
    if(x.kind_of_row==='refund taken out')return rowNote('refund','The study deducts this refund once, on the refund date.');
    if(!x.usd_as_filed)return '';
    const full=Math.round(Number(x.usd_as_filed)*100);
    return rowNote('reference',x.kind_of_row==='cents of a filed amount'?
      'For reference, the filing lists '+cash(full)+'. The study already counted '+cash(full-x.amount)+'. This adjustment restores only the cents.':
      'The study counts part of the '+cash(full)+' earmark here. The campaign line accounts for the other part.');
  }
  function filingReference(x,d){
    const source=x.filing_line_or_transaction;
    const tag=source.match(/^line (?:\d+ )?([FS]\w+)(?: |;)/)?.[1];
    const line=source.match(/(?:^(?:conduit refund )?line |;line_no )(\d+)\b/)?.[1]||
      (x.kind_of_row==='cents of a filed amount'?source:'');
    const bulk=source.match(/;bulk;indiv26-(\d+) line (\d+) sub_id (\d+)/);
    const study=source.match(/(?:^|;)tran ([^ ;]+#[12])(?:;|$)/)?.[1];
    return rowNote('filing',linksTo([tag&&esc(tag),line&&'Line '+esc(line),
      d.fec_transaction_id?transaction(d.fec_transaction_id):'Conduit refund',
      study&&'Study reference '+esc(study),
      bulk&&'Bulk file '+bulk[1]+', line '+bulk[2]+', submission '+bulk[3]]));
  }
  function sourceLinks(x,d){
    const original=x.fec_url;
    const other=original!==d.fec_image_url&&original!==reportUrl(d.fec_file_number);
    return rowNote('media',linksTo([mediaLink(d.fec_report_url,'Report'),
      d.fec_image_url?mediaLink(d.fec_image_url,d.fec_image_scope==='transaction'?'Transaction image':'PDF from cover'):'Image unavailable',
      other&&mediaLink(original,original.includes('api.open.fec.gov')?'FEC lookup · key may be needed':'FEC lookup'),
      mediaLink(d.fec_index_url,'Filer index')]));
  }
  function item(x,personal){
    const ref=personal?assignments.personal[x.line_no]:assignments.pac[x.id];
    const type=personal?x.kind_of_row:x.amount<0?'void':'payment';
    const name=personal?(x.name_as_filed?'Filed name · ':'Study name group · ')+
      link('giver/'+x.giver_id,x.name_as_filed||x.giver_key,'textlink'):esc(x.recipient);
    const dest=personal?personalLine(x,'Open line '+x.line_no):pacLine(x,'Open payment record');
    const original=personal?studyLink(x):external(sourceTable(x),'Study row','textlink');
    const d=personal&&federal.reportFields(x);
    const pair=ref.receipt_pair;
    const report=pair?'':reportLink(ref.file_number,'FEC '+ref.file_number);
    const context=personal?studyFields(x,d)+committeeContext(x,d)+signedContext(x)+
      (pair?receiptContext(pair):filingReference(x,d)):
      rowNote('filing',linksTo(['Payee · '+esc(x.cid),'Filer · '+esc(x.filer),esc(x.schedule),'Line '+esc(x.line),transaction(x.tran)]));
    const media=personal?sourceLinks(x,d):rowNote('media',linksTo([
      mediaLink(fecPdf(x.filer,x.file),'Report'),mediaLink(archiveURL(x.file),'Daily archive (ZIP)')]));
    return '<li data-candidate-item="'+esc(personal?x.line_no:x.id)+'">'+
      '<span>'+date(x.date)+'<small>'+esc(type)+'</small></span>'+
      '<span>'+name+context+rowNote('source',linksTo([dest,original,report]))+media+'</span>'+
      '<b>'+cash(x.amount)+'</b></li>';
  }
  function itemList(rs,personal){
    const items=rs.slice().sort((a,b)=>sortText(b.date,a.date));
    const list=group=>'<ol class="cand-items">'+group.map(x=>item(x,personal)).join('')+'</ol>';
    return list(items.slice(0,8))+(items.length>8?details('Show '+count(items.length-8)+' more entries',list(items.slice(8))):'');
  }
  const lineBreakdown=(rows)=>'<dl class="cand-breakdown">'+rows.map(([label,amount])=>
    '<div><dt>'+esc(label)+'</dt><dd>'+cash(amount)+'</dd></div>').join('')+'</dl>';
  function directGifts(r){
    const rs=r.line_nos.map(key=>byLine.get(key));
    return band('Personal gifts')+caption(peopleScope+' From '+giftStart+' in reports through '+giftEnd+'. The bold amount is the signed amount counted.')+
      (rs.length?
        lineBreakdown([['Gift lines as counted',r.personal_gift_amount],['Separate refunds',r.personal_refunds],
          ['Duplicate shares removed',r.personal_shares],['Filed cents restored',r.personal_cents],['Personal net',r.personal_net]])+
        note(wordCount(r.gift_lines,'gift line')+' · '+wordCount(r.giver_count,'giver group')+' with a positive net. Some gifts already reflect refunds. Each separate adjustment appears once.')+
        itemList(rs,true):note('No personal gift line was assigned to this campaign.'));
  }
  function directPAC(r){
    const rs=r.pac_record_keys.map(key=>recordIndex.get(key));
    return band('AnthroPAC payments')+caption('Member series through '+pacEnd+'. '+pacRule)+
      (r.bioguide?note(anchor(pacDirectory.path(r),'View AnthroPAC payments by committee type','textlink')):'')+
      (rs.length?
        lineBreakdown([['Payments',r.pac_positive],['Voids',r.pac_voids],['PAC net',r.pac_net]])+
        note(wordCount(r.pac_payments,'payment')+' · '+wordCount(rs.length-r.pac_payments,'void')+'.')+
        itemList(rs,false):note(r.pac_net===null?'Outside the member source. The blank PAC fields in the download mean no coverage.':
          'The member source has no payment assigned to this campaign.'));
  }
  function detail(r,nav){
    if(!r){
      setTitle('Candidate unavailable');
      return container(headline('Money  /  Federal gifts','Candidate unavailable','This candidate ID is outside the directory.')+nav+
        home('Browse candidates'),'fed cand');
    }
    setTitle(r.name+' · Federal gifts');
    const identity=esc(seatInfo(r))+' · '+esc(r.candidate_id)+' · '+snap+' snapshot';
    const filingNotes=federal.categoryNote(r.line_nos.map(k=>byLine.get(k)));
    return container(headline('Money  /  Federal gifts',r.name,identity,[shared(),download([r])])+nav+
      home('All candidates')+stats([
        entry('Personal gifts · net',cash(r.personal_net),giftNote(r)+' · through '+giftEnd),
        entry('AnthroPAC · net',cash(r.pac_net),scopeNote(r)+' · through '+pacEnd),
        entry('Giver groups',count(r.giver_count),'Positive personal net · through '+giftEnd)])+
      note(peopleScope+' Gifts date from '+giftStart+' onward. '+basis+' '+pacRule)+
      (filingNotes?'<div id="campaign-filings">'+filingNotes+'</div>':'')+
      (flagged(r)?categoryException():'')+
      note('<b>Last report · '+date(r.last_report_archive_day)+'</b> · '+latestReports(r)+' · '+
        external(candidateSources.archive_url.replace('{yyyymmdd}',r.last_report_archive_day.replaceAll('-','')),'Daily archive (ZIP)','textlink')+
        '. Last transaction or adjustment · '+date(r.last_item_date)+'. '+reportRule)+
      authorizations(r)+directGifts(r)+directPAC(r)+method(!flagged(r)),'fed cand');
  }
  const render = nav=>query.candidate?detail(byID.get(query.candidate),nav):listing(nav);
  return {render,search,sheet,guide,path,seatInfo,peopleScope,period,snapshot,limitation};
})();
