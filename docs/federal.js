'use strict';
// The study’s federal count is a separate ledger from data.main.gifts.
// Only the pinned adapter supplies the joins. Never join on a display name.
const federal = (() => {
  const {givers, recipients: committees, lines, summary} = giving.detail;
  const donorsById = indexBy(givers,'giver_id'), committeesById = indexBy(committees,'recipient_id');
  const byDonor = groupBy(lines,'giver_id'), byCommittee = groupBy(lines,'recipient_id');
  const byLine = indexBy(lines,'line_no'), byMember = groupBy(lines,'member_key');
  const onLedger = groupBy(givers.filter(g=>g.donor_key),'donor_key');
  const payees = indexBy(committees.filter(c=>c.payee_key),'payee_key');
  // The existing amendment table keys records in the campaign ledger. Connect only
  // the same original committee, report and transaction. Names play no part.
  const byRecord=indexBy(gifts);
  const amendments = new Map(amendedRows().map(a=>{
    const g=byRecord.get(a.record_key);
    return [[g.cid,g.file,g.tran].join('/'),a];
  }));
  const amendmentFor = r=>{
    if(!r.filing_line_or_transaction.includes('amended_first_filed'))return null;
    const tran=r.filing_line_or_transaction.match(/(?:^|;)tran ([^;]+)/)?.[1];
    return amendments.get([r.committee_id,r.filing,tran].join('/'));
  };
  const labels = Object.fromEntries(giving.rows.map(r=>[r.k,r.name]));
  const kinds = {
    'gift line':'Gift',
    'refund taken out':'Adjustment · refund',
    'share held twice, taken out':'Adjustment · duplicate share removed',
    'cents of a filed amount':'Adjustment · filed cents restored'
  };
  const isGift = r=>r.kind_of_row==='gift line';
  const money = n=>(n/100).toFixed(2);
  const stampAmount = r=>r.amount>0&&!isGift(r)?'+'+cash(r.amount):cash(r.amount);
  const committeeName = id=>id?committeesById.get(id).name:'Committee unresolved';
  const profilePath = g=>'giver/'+g.giver_id;
  const committeePath = c=>'receiving/'+c.recipient_id;
  const rowPath = r=>'gift/'+r.line_no;
  const rowSource = r=>r.part.startsWith('this site')?'Committee’s filings':'Study row';
  const base = 'https://kevinnbass.github.io/frontier-ledger/';
  const sourceRoot = 'https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/tree/'+summary.revision+
    '/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record';
  const home = 'federal';
  const viewLabels = {givers:'Givers',committees:'Committees',lines:'All lines',candidates:'Candidates','pac-members':'PAC by member','pac-other':'Other PAC payees',periods:'Committee reports'};
  const dates = 'Gifts dated '+givDate(givQ.from)+' onward, in reports received through '+givDate(givQ.received)+'.';
  const whose = givWorkNote+' ';
  const own = 'The study counts personal gifts. The campaign ledger and the whole-person donor tables overlap with this count and use different rules. Keep them separate.';
  const limits = 'The study uses itemized federal reports. Some small direct gifts are unitemized. State gifts and later reports are outside this count. The study could not match '+count(givQ.unmatched)+' conduit refund lines to a gift.';
  const grouped = 'The study groups filed names, sometimes with a city and state. Two people may share a group, and one person may have several spellings.';
  const reach = 'Reach counts different committee IDs on gift lines, even if a gift was later refunded. The candidate count includes only members identified by the study on those lines. It leaves other candidates uncounted and does not measure what reached a campaign.';
  const attribution = 'Committees can collect for others. These labels follow the published study. Its rule uses committee type on the gift date. A joint committee’s full receipt may go to several participants. A gift held for a nominee does not establish that the nominee received it.';
  // Preserve the published category. The report predates the change of type.
  const inJune = r=>r.recipient_id==='C00916437' && r.filing==='1997298' && r.date.startsWith('2026-06-');
  const exception = 'The study puts three June 2026 gifts to Graham for Maine (C00916437) in Other PACs. It was still a Senate campaign committee when it received them. The committee changed its designation in October. The figures keep the study’s categories so readers can reproduce its totals.';
  const sourceFile = (id,title)=>external('https://docquery.fec.gov/dcdev/posted/'+id+'.fec',title,'textlink');
  const juneNote = rows=>rows.some(inJune)?note('<b>Category exception.</b> '+exception+' FEC filings (.fec) · '+
    sourceFile('1923347','Candidate designation')+' · '+sourceFile('1923912','Committee registration')+' · '+
    sourceFile('1997298','June receipts')+' · '+sourceFile('2027026','October amendment')+'.'):'';
  const {refund,zinc}=giving.nomineeNotes, amended=giving.memberNote;
  const donorRefund=giving.donors[byLine.get(refund.number).giver_key].find(r=>r.k==='other'&&r.p==='now'&&r.b==='off'&&r.usd<0);
  const refundText='ActBlue refunded the full '+cash(refund.cents)+' gift for the Alaska House nominee on '+longDate(refund.date)+'. The published study counts the gift without deducting this refund. The donor table lists the same return as '+cash(donorRefund.usd)+' on a whole-dollar line with a blank employer, outside the count.';
  const zincText='Zinc’s September report lists technology services from DigiDems LLC. The service entries name Chris Pappas in the candidate fields. Their memos repeat donor names from August. No transaction reference links those entries to individual gifts.';
  const mcText='McBride for Delaware first reported a '+cash(amended.cents)+' gift from Daisy Hollman. ActBlue also lists the earmark. An amendment received on '+longDate(amended.received)+' omits the name and transaction. The study counts the first report once. The filings give no reason for the change and do not establish a refund.';
  const labelText='The supplied line index labels this group as naming another employer or none. All '+numberWord(amended.numbers.length)+' entries name Anthropic. The study lists these conduit gifts separately from its Members row.';
  const refundShort='The study counts a '+cash(refund.cents)+' gift that ActBlue later refunded.';
  const giftLink=n=>link('gift/'+n,'Line '+n,'textlink');
  const hasNumber=(rows,n)=>rows.some(r=>String(r.line_no)===n);
  const filed=(id,name)=>sourceFile(id,name+' '+id);
  const refundNote=()=>note('<b>Refund missing from the count.</b> '+refundText+' '+giftLink(refund.number)+' · '+
    filed(refund.receipt,'ActBlue receipt')+' · '+filed(refund.filing,'Refund')+', line '+refund.line+' ('+refund.transaction+').');
  const mcNote=()=>note('<b>Amended campaign filing.</b> '+mcText+' '+giftLink(amended.number)+' · '+
    filed(amended.receipt,'Original')+' · '+filed(amended.actblue,'ActBlue')+' · '+filed(amended.amendment,'Amendment')+'.');
  const memberNote=rows=>hasNumber(rows,amended.number)?mcNote():'';
  // Two counted portions of the same ActBlue earmark. WG1’s conduit reconciliation links the filings.
  const craigPartial=byLine.get('1359'),craigCampaign=byLine.get('587');
  const craigWhole=Math.round(Number(craigPartial.usd_as_filed)*100);
  const splitApplies=rows=>rows.some(r=>r===craigPartial||r===craigCampaign);
  const splitText='ActBlue named Monty Evans on a '+cash(craigWhole)+' earmark for Angie Craig. Craig’s campaign listed Evans for '+cash(craigCampaign.amount)+' without ActBlue’s transaction ID. The election field reads P2025 on ActBlue’s payment and P2026 on Craig’s receipt. ActBlue’s receipt leaves that field blank. Craig’s campaign reports examined here cover transactions through September 30, 2026. In the study, that campaign line and the remaining '+cash(craigPartial.amount)+' on ActBlue’s report make up one gift.';
  const splitNote=rows=>splitApplies(rows)?note('<b>One gift on two lines.</b> '+splitText+' '+
    giftLink(craigCampaign.line_no)+' · '+filed(craigCampaign.filing,'Campaign')+' · '+
    giftLink(craigPartial.line_no)+' · '+filed(craigPartial.filing,'ActBlue')+'.'):'';
  // A comparison stays with a specific counted line, even when another group has the same name.
  const {bills,marcus}=giving.giftPairs;
  const suffix=event=>event.id.split('_')[1];
  const paidDay=event=>longDate(event.date).split(',')[0];
  const billsIntro='Steven Bills gave New Democrat Coalition Action Fund '+cash(bills.cents)+' twice. The study counts one gift dated '+longDate(bills.date)+'. The filings point to '+paidDay(bills.aprilGift)+' as the date of the gift the fund kept.';
  const billsApril='ActBlue received and forwarded the money that day under suffix '+suffix(bills.aprilIn)+'. The fund recorded receipt '+bills.aprilGift.id+'.';
  const billsJune='The fund recorded receipt '+bills.juneGift.id+'. ActBlue used suffix '+suffix(bills.juneIn)+' for this gift, its '+paidDay(bills.juneOut)+' payment to the fund, its '+paidDay(bills.donorRefund)+' refund to Bills and the return from the fund dated '+paidDay(bills.fundReturn)+'.';
  const billsLimit='The fund’s '+paidDay(bills.fundRefund)+' refund cites '+paidDay(bills.juneMemo)+', the date on its ActBlue memo '+bills.juneMemo.id+'. The refund gives no original receipt ID. These entries describe one refund.';
  const marcusIntro='ActBlue recorded two '+cash(marcus.cents)+' payments from Jonathan Marcus of New York on '+longDate(marcus.date)+'. The study counts one receipt reported by Alex Bores for NY.';
  const marcusBack='ActBlue refunded the payment with suffix '+suffix(marcus.returned)+' on '+paidDay(marcus.refund)+'.';
  const marcusSent='ActBlue sent the payment with suffix '+suffix(marcus.forwarded)+' to the campaign on '+paidDay(marcus.payout)+'. The campaign linked its '+paidDay(marcus.receipt)+' receipt '+marcus.receipt.id+' to its '+paidDay(marcus.memo)+' memo '+marcus.memo.id+'. Neither line gives the ActBlue suffix. The forwarded payment lists P2025 in the election field. The campaign receipt and memo list P2026. Both ActBlue receipts leave the field blank.';
  const billsReports=[
    ['Fund, April',bills.aprilGift,bills.aprilMemo],['ActBlue, April',bills.aprilIn,bills.aprilOut],
    ['Fund, June',bills.juneGift,bills.juneMemo,bills.fundRefund],
    ['ActBlue, June',bills.juneIn,bills.juneOut,bills.donorRefund,bills.fundReturn]
  ];
  const marcusReports=[
    ['ActBlue, returned',marcus.returned,marcus.refund],['ActBlue, forwarded',marcus.forwarded,marcus.payout],
    ['Campaign',marcus.receipt,marcus.memo]
  ];
  const filingRefs=(reports,html)=>reports.map(([label,...events])=>{
    const file=events[0].file;
    const text=(html?filed(file,label):label+' '+file)+' · '+
      events.map(e=>'line '+e.line+' ('+e.id+')').join(' · ');
    return html?note(text):text+'.';
  }).join(html?'':' ');
  const pairLink=pair=>giftLink(pair.number)+' · '+external(pair.source,'Counted study row','textlink');
  const payment=(event,label,text)=>'<p class="note" data-payment="'+suffix(event)+'"><b>'+label+'</b> '+text+'</p>';
  const billsNote=()=>'<section data-gift-pair="'+bills.number+'" aria-label="Steven Bills payments">'+
    note('<b>Two gifts, one refund.</b> '+billsIntro+' '+pairLink(bills))+
    payment(bills.aprilIn,paidDay(bills.aprilGift)+'.',billsApril)+
    payment(bills.juneIn,paidDay(bills.juneGift)+'.',billsJune)+note(billsLimit)+
    details('FEC filings for the two Bills gifts',filingRefs(billsReports,true))+'</section>';
  const marcusNote=()=>'<section data-gift-pair="'+marcus.number+'" aria-label="Jonathan Marcus payments">'+
    note('<b>Two payments, one campaign gift.</b> '+marcusIntro+' '+pairLink(marcus))+
    payment(marcus.returned,'Returned.',marcusBack)+payment(marcus.forwarded,'Forwarded.',marcusSent)+
    note('The '+external(marcus.earlier,'earlier study note','textlink')+' mentions a refund beside the forwarded payment. '+
      external(marcus.correction,'Section 19','textlink')+' identifies the other payment as the one ActBlue refunded.')+
    details('FEC filings for the two Marcus payments',filingRefs(marcusReports,true))+'</section>';
  const marcusCampaign=r=>r.candidate_id===marcus.candidate&&r.line_nos.includes(marcus.number);
  const pairGuide=[
    '• Gift '+bills.number+'. '+billsIntro+' '+paidDay(bills.aprilGift)+'. '+billsApril+' '+paidDay(bills.juneGift)+'. '+billsJune+' '+billsLimit+' '+filingRefs(billsReports,false)+' '+bills.source,
    '• Gift '+marcus.number+'. '+marcusIntro+' '+marcusBack+' '+marcusSent+' '+filingRefs(marcusReports,false)+' Earlier note '+marcus.earlier+' · Section 19 identifies the refunded payment '+marcus.correction+' · Counted row '+marcus.source
  ];
  function filingNotes(rows){
    const returned=hasNumber(rows,refund.number);
    const mc=hasNumber(rows,amended.number);
    const other=rows.some(r=>amended.numbers.includes(String(r.line_no)));
    const here=z=>Object.entries(z).filter(([n])=>hasNumber(rows,n));
    const primary=here(zinc.references), adjacent=here(zinc.adjacent);
    const matches=[...primary,...adjacent];
    const zincNote=matches.length?note('<b>New Hampshire nominee gifts.</b> '+zincText+
      ' The category tells us neither how much Zinc still held nor whether it transferred or returned a particular gift.'+
      (adjacent.length?' Zinc recorded Drake Thomas’s gift for the New Hampshire Democratic Senate nominee. The study puts it in a separate category for other member lines.':'')+
      ' '+filed(zinc.receipt,'Receipts')+' · '+filed(zinc.filing,'Services')+'. Gift and service entries with the same name · '+
      matches.map(([n,s])=>giftLink(n)+' and service line '+s).join(' · ')+'.'):'';
    const earmarks=Object.entries(amended.earmarks).filter(([n])=>hasNumber(rows,n));
    const intent=earmarks.length?note('<b>Named campaigns.</b> The Zinc receipts name the intended committees. Its technology service entries repeat the names without referencing specific gifts. These entries alone cannot establish receipt by a campaign. '+
      filed(zinc.filing,'Zinc report')+' · '+earmarks.map(([n,[a,b,name]])=>giftLink(n)+' for '+esc(name)+' (receipt '+a+', service '+b+')').join(' · ')+'.'):'';
    const parts=[returned?refundNote():'',
      hasNumber(rows,bills.number)?billsNote():'',hasNumber(rows,marcus.number)?marcusNote():'',
      zincNote,intent,splitNote(rows),mc?mcNote():'',other?note('<b>Employer label.</b> '+labelText):''].filter(Boolean);
    if(parts.length<=2)return parts.join('');
    return note('<b>Study totals.</b> '+[returned?refundShort:'',matches.length?'A nominee label does not establish a current balance.':'',
      mc?'The McBride count uses a receipt omitted from an amendment.':''].filter(Boolean).join(' '))+
      details('See the filings behind these amounts',parts.join(''));
  }
  const categoryNote=(rows=lines)=>filingNotes(rows)+juneNote(rows);
  const donorCategoryNote = key=>categoryNote(lines.filter(r=>r.giver_key===key));
  const signed = 'Only gift lines count as gifts. The study net adds all its signed rows once, including recorded refunds on their refund dates, duplicate shares removed and the cents restored to rounded amounts.';
  const pin = ()=>external(sourceRoot,'Study records at '+summary.revision.slice(0,7),'textlink');
  const sourceNote = ()=>details('How to read these records',note(own)+note(grouped)+note(signed)+note(reach)+note(attribution)+note(limits)+
    note('The Federal Election Commission (FEC) filing links and exact study rows appear on each line. '+pin()+'. '+link('ledger','See the by-category table','textlink',{section:'giving'})+'.'));
  const intro = ()=>whose+dates+(GIVING_HOLD?' Results are provisional.':'');
  const byKeyText = (a,b)=>a<b?-1:a>b?1:0;
  const byNet = (a,b)=>b.amount-a.amount||byKeyText(a.id,b.id);
  const uniqueText = (rows,k)=>unique(rows.map(r=>r[k]).filter(Boolean));
  const groupInfo = new Map(givers.map(g=>{
    const rows=byDonor.get(g.giver_id),jobs=uniqueText(rows,'occupation_as_filed');
    const name=norm([g.giver_key,g.giver_id,g.name,...uniqueText(rows,'name_as_filed')].join(' '));
    const place=norm(g.place+' '+(stateNames[g.place.slice(-2)]||''));
    return [g.giver_id,{jobs,name,place,job:jobs.map(norm)}];
  }));
  const committeeInfo = new Map(committees.map(c=>[c.recipient_id,
    norm([c.recipient_id,c.name,...uniqueText(byCommittee.get(c.recipient_id),'committee_name')].join(' '))]));
  const memberSearch = new Map(people.map(m=>[m.id,norm([m.name,m.key,m.id].join(' '))]));
  const filterFields = ['q','occupation','place','recipient','category','year','kind','member','giver','committee','unassigned','filer'];
  const anyFilters = q=>filterFields.some(k=>q[k]);
  // Search occupation at the group level, so a blank adjustment field cannot hide a refund.
  // Committee, category, year and kind restrict rows. Preserve all unassigned cents by default.
  function selectRows(source,q){
    if(!anyFilters(q))return source;
    const fields=normQuery(q);
    return source.filter(r=>{
      const person=groupInfo.get(r.giver_id);
      return (!q.year||r.year===q.year)&&(!q.category||r.category===q.category)&&
        (!q.kind||(q.kind==='adjustments'?!isGift(r):q.kind===r.kind_of_row))&&
        (!q.member||q.member===r.member_key)&&(!q.giver||q.giver===r.giver_id)&&
        (!q.filer||giving.reports.filings[giving.reports.lines[r.line_no].file].filer===q.filer)&&
        (!q.committee||q.committee===r.recipient_id)&&(!q.unassigned||!r.recipient_id)&&
        fields.q(person.name)&&fields.place(person.place)&&(!q.occupation||person.job.some(fields.occupation))&&
        (!q.recipient||fields.recipient((committeeInfo.get(r.recipient_id)||'')+' '+(memberSearch.get(r.bioguide)||'')));
    });
  }
  function normQuery(q){
    return Object.fromEntries(['q','place','occupation','recipient'].map(key=>{
      const tokens=norm(q[key]).split(' ').filter(Boolean);
      return [key,text=>tokens.every(word=>text.includes(word))];
    }));
  }
  function statsFor(rows){
    const gifts=rows.filter(isGift);
    return {amount:sum(rows),gift_lines:gifts.length,rows:rows.length,
      last:gifts.reduce((d,r)=>r.date>d?r.date:d,''),
      reach:uniqueText(gifts,'recipient_id').length,identified:uniqueText(gifts,'bioguide').length};
  }
  function groups(rows,key){
    return Array.from(groupBy(rows,key),([id,items])=>({id,items,amount:sum(items)})).sort(byNet);
  }
  function rank(rows,by){
    const grouped=groups(rows,by==='givers'?'giver_id':'recipient_id').filter(r=>r.id);
    let last=0;
    return grouped.map((r,i)=>{
      if(!i||grouped[i-1].amount!==r.amount)last=i+1;
      return {...r,...statsFor(r.items),rank:last,...(by==='givers'
        ?{name:donorsById.get(r.id).name,leading:groups(r.items,'recipient_id').filter(x=>x.id)}
        :{name:committeeName(r.id),givers:uniqueText(r.items,'giver_id').length})};
    });
  }
  function order(rows,sort){
    if(sort==='name')return sorted(rows,r=>r.name);
    if(sort==='latest')return rows.slice().sort((a,b)=>byKeyText(b.last,a.last)||byNet(a,b));
    if(['reach','givers','gift_lines'].includes(sort))return descending(rows,r=>r[sort]);
    return rows;
  }
  const giverRank = r=>{
    const g=donorsById.get(r.id),nets=Object.fromEntries(Object.keys(labels).map(k=>[k+'_usd','0.00']));
    for(const part of groups(r.items,'category'))nets[part.id+'_usd']=money(part.amount);
    const lead={};
    for(let i=1;i<=3;i++){
      const row=r.leading[i-1],k='recipient_'+i;
      lead[k+'_id']=row?row.id:'';
      lead[k+'_name']=row?committeeName(row.id):'';
      lead[k+'_usd']=row?money(row.amount):'';
    }
    return {rank:r.rank,giver_id:g.giver_id,giver_key:g.giver_key,name:g.name,place:g.place,
      profile_url:base+href(profilePath(g)),amount_usd:money(r.amount),gift_lines:r.gift_lines,
      rows:r.rows,last_gift:r.last,committees:r.reach,identified_candidates:r.identified||'',...nets,...lead};
  };
  // The filer on the submitted version can differ from the assigned recipient.
  // Keep all long identifiers as text. Only the FEC item record supplies a page.
  const reportFields = r=>{
    const ref=giving.reports.lines[r.line_no],h=giving.reports.filings[ref.file];
    return {
      fec_file_number:ref.file, fec_filer_id:h.filer, fec_form:h.form,
      fec_report_code:h.code, fec_report_type:h.type, fec_transaction_id:ref.transaction,
      fec_item_date:ref.date||'', fec_image_scope:ref.image?'transaction':h.pdf?'report':'unavailable',
      fec_image_number:ref.image||h.first||'',
      fec_image_url:ref.image?'https://docquery.fec.gov/cgi-bin/fecimg/?'+ref.image:h.pdf||'',
      fec_report_url:fecPdf(h.filer,ref.file), fec_index_url:filingDirectory(h.filer)
    };
  };
  const primaryReport = (d,cls='')=>external(d.fec_image_url||d.fec_report_url,
    {transaction:'FEC image',report:'Report PDF',unavailable:'FEC report'}[d.fec_image_scope],cls);
  const reportName = d=>d.fec_report_type+' · Form '+d.fec_form.slice(1,-1)+(d.fec_form.endsWith('A')?', amended':'');
  const imageNote = (r,d)=>{
    const scope={
      transaction:'The image opens the page with the cited transaction.',
      report:'The PDF opens on the cover. Use the filing reference to find this entry.',
      unavailable:'The saved records do not identify an image for this entry. Use the report or the filing index.'
    }[d.fec_image_scope];
    if(!isGift(r))return scope+' This row counts only the signed adjustment. The filing may show the full amount.';
    if(d.fec_item_date&&d.fec_item_date!==r.date)return scope+' The committee recorded the share on '+date(d.fec_item_date)+'. The study uses the original gift date.';
    if(r.filing_line_or_transaction.includes('share re-dated'))return scope+' The committee recorded its share later. The study uses the original gift date.';
    return scope+' The amount on the filing can differ from the amount counted here.';
  };
  const lineCsv = ({amount,...r})=>({...r,site_category:labels[r.category],recipient_name:r.recipient_id?committeeName(r.recipient_id):'',...reportFields(r)});
  const summaryCsv = ({amount,...row})=>({...row,amount_usd:money(amount)});
  const committeeCsv = row=>({...summaryCsv(row),categories:row.categories.join('|')});
  const sheets = sheet=>band('Federal gifts',link(home,'Open the directory','textlink'))+
    sheet('Gifts and signed adjustments',whose+dates+' Add usd_counted once.','giving-lines',lines,lineCsv)+
    sheet('Receiving and holding committees','One FEC committee ID per row. Corrections without a unique committee stay in the line table.','giving-recipients',committees,committeeCsv)+
    sheet('Federal giver groups','Filed names grouped by the study. Each group links to its gift lines by giver_id.','giving-givers',givers,summaryCsv)+
    sheet('Giver rankings','Net amounts by category, leading committees, last gift dates and links to the profiles.','giving-giver-ranks',rank(lines,'givers'),giverRank);
  const guide = [
    '• Federal gifts. '+whose+dates+' '+signed,
    '• giving-by-donor. '+givDonorBasisNote+' Keep the bases separate.',
    '• Sum giving-lines.usd_counted once. Match giver_id to giving-givers and giving-giver-ranks, recipient_id to giving-recipients and category to giving-by-category.category_key. The summaries describe those same rows.',
    '• '+grouped+' '+own+' '+attribution+' '+limits,
    '• '+exception+' See FEC reports 1923347, 1923912, 1997298 and 2027026.',
    '• '+refundText+' See FEC reports '+refund.receipt+' and '+refund.filing+', refund line '+refund.line+'.',
    '• '+zincText+' See FEC reports '+zinc.receipt+' and '+zinc.filing+'. The published category does not establish a remaining balance.',
    '• '+mcText+' See FEC reports '+amended.receipt+', '+amended.actblue+' and '+amended.amendment+'. '+labelText,
    '• '+splitText+' See FEC reports '+craigCampaign.filing+' and '+craigPartial.filing+'.',
    ...pairGuide,
    '• Federal gift source '+sourceRoot
  ];
  const search = q=>{
    const gs=givers.filter(g=>matches(groupInfo.get(g.giver_id).name,q));
    const cs=committees.filter(c=>matches(committeeInfo.get(c.recipient_id),q));
    return searchSection('Federal givers',gs,g=>found(href(profilePath(g)),g.name,[g.place,cash(g.amount)+' net'].filter(Boolean).join(' · '),'users'),home,q,3)+
      searchSection('Federal committees',cs,c=>found(href(committeePath(c)),c.name,c.recipient_id+' · '+cash(c.amount)+' net','receipt'),'',q,3)+
      (cs.length>3?link(home,'Find matching federal committees','textlink',{view:'committees',recipient:q}):'');
  };
  const profileLink = (path,label)=>link(path,label,'textlink');
  const donorLink = d=>onLedger.has(d.id)?note(onLedger.get(d.id).map(g=>
    profileLink(profilePath(g),'See all federal gift lines for '+g.name)).join(' · ')+'. '+dates):'';
  const payeeLink = id=>payees.has(id)?note(profileLink(committeePath(payees.get(id)),'See every federal gift line for this committee')+'. '+dates):'';
  const fundLink = id=>committeesById.has(id)?note(profileLink(committeePath(committeesById.get(id)),'See personal federal gifts to this committee')+'. '+dates):'';
  const memberLink = m=>byMember.has(m.key)?note(link(home,'See federal gift lines linked to '+m.name,'textlink',{view:'lines',member:m.key})+'. '+dates):'';
  const campaign = ()=>note(link(home,'Browse federal gifts by giver, committee or line','textlink')+'. '+dates);

  const destination = (view,q,extras={})=>href(home,{...q,view:view==='givers'?'':view,p:null,sort:null,layout:null,...extras});
  const cleanParams = q=>Object.fromEntries(filterFields.filter(k=>q[k]).map(k=>[k,q[k]]));
  const rowsAt = (q,label,cls='textlink')=>link(home,label,cls,{view:'lines',...q});
  const controls = (view,profile=false)=>{
    const choices = {'':'All categories',...labels};
    const type = {'':'Gifts and adjustments','gift line':'Gifts only',adjustments:'Adjustments only',
      'refund taken out':'Refunds','share held twice, taken out':'Duplicate shares removed','cents of a filed amount':'Filed cents restored'};
    const sorter = view==='lines'?{latest:'Newest first',oldest:'Oldest first',amount:'Largest amount',source:'Source order'}:
      {amount:'Largest net amount',...(view==='givers'?{reach:'Most committees'}:{givers:'Most giver groups'}),gift_lines:'Most gift lines',latest:'Latest gift',name:'Name A–Z'};
    const q=query, clear=profile?page+'/'+param:home;
    const keys=profile?{}:{view:q.view,layout:q.layout};
    const omit=profile&&page==='giver', recipient=profile&&page==='receiving';
    const find=(title,k)=>filter(title,k);
    const exact=[q.member&&'Study member · '+(byKey.get(q.member)?.name||q.member),
      q.committee&&'Committee · '+(committeesById.get(q.committee)?.name||q.committee),
      q.giver&&'Giver · '+(donorsById.get(q.giver)?.name||q.giver),
      q.filer&&'Filed by '+q.filer+' · The receiver can differ',
      q.unassigned&&'No unique committee'].filter(Boolean);
    return (exact.length?note('<b>'+esc(exact.join(' / '))+'</b>'):'')+
      (q.filer&&Object.hasOwn(giving.periodIndex.names,q.filer)?note(periodDirectory.to(q.filer,'Filer’s own reports')+'. The date and amounts below belong to the study.'): '')+
      '<div class="fed-filter">'+(omit?'':find('Giver name','q')+find('Reported occupation','occupation')+find('City or state','place'))+
      (recipient?'':find('Committee, FEC ID or member','recipient'))+'</div>'+
      '<div class="fed-select">'+select('category','Giving channel or recipient category',choices)+fyear(lines)+
      (view==='lines'?select('kind','Line type',type):'')+select('sort','Sort results',sorter,pick(sorter,q.sort,Object.keys(sorter)[0]))+
      (anyFilters(q)||q.sort?resetLink(clear,keys):'')+'</div>'+
      (q.occupation||q.place?caption('Occupation and place match giver groups. The amount includes their matching lines, even when a line leaves those fields blank.'):'')+
      (q.category?caption('Category · '+esc(labels[q.category]||q.category)):'');
  };
  const chooser = view=>'<nav class="fed-nav" aria-label="Federal gift directory">'+Object.entries(viewLabels).map(([v,name])=>{
    const separate=k=>k==='candidates'||k==='pac-members'||k==='pac-other'||k==='periods';
    const q=(separate(v)||separate(view))?{}:{...cleanParams(query),kind:v==='lines'?query.kind:null};
    return '<a href="'+esc(destination(v,q))+'"'+(v===view?' aria-current="page"':'')+'>'+name+'</a>';
  }).join('')+'</nav>';
  const labelAmount = q=>q.kind?'Signed subtotal':'Net amount';
  const totalLine = (rs,tag='')=>{
    const s=statsFor(rs);
    return `<div class="fed-tally" role="status" aria-live="polite">
      <span>${esc(tag||labelAmount(query))} <strong>${cash(s.amount)}</strong></span>
      <span>${wordCount(s.gift_lines,'gift line')}</span>
      <span>${wordCount(s.rows-s.gift_lines,'adjustment')}</span>
    </div>`;
  };
  const lineInfo = r=> {
    const g=donorsById.get(r.giver_id),c=committeesById.get(r.recipient_id);
    const m=members.get(r.bioguide);
    const tag = isGift(r)?'':' fed-adjustment';
    const d=reportFields(r);
    return `<li class="fed-line${tag}" data-federal-row="${esc(r.line_no)}">
      <span><a href="${href(rowPath(r))}" class="textlink">${date(r.date)}</a>
        <small>${esc(kinds[r.kind_of_row])}${amendmentFor(r)?' · employer later amended':''}</small>
        <small>${esc(d.fec_report_type)}</small></span>
      <span>${profileLink(profilePath(g),r.name_as_filed||g.name)}
        <small>${esc(g.place||r.occupation_as_filed)}</small></span>
      <span>${c?profileLink(committeePath(c),c.name):'Committee unresolved'}
        <small>${esc(labels[r.category])}${m?' · '+anchor(mlink(m),esc(m.name),'textlink'):''}</small></span>
      <b>${anchor(href(rowPath(r)),stampAmount(r))}</b>
      <span>${profileLink(rowPath(r),'Open line')}<small>${primaryReport(d)}</small><small>${external(r.source_url,rowSource(r))}</small></span>
    </li>`;
  };
  function showRows(rows,profile=false){
    const byDate=(a,b)=>byKeyText(b.date,a.date)||(+a.line_no)-(+b.line_no);
    const sortedRows=query.sort==='source'?rows:query.sort==='amount'?descending(rows,r=>r.amount):
      rows.slice().sort(query.sort==='oldest'?(a,b)=>byDate(b,a):byDate);
    const p=pagination(sortedRows.length,18);
    const filings=uniqueText(rows,'filing').length,missing=rows.filter(r=>!r.filing).length;
    const reports=rows.length?caption(wordCount(filings,'distinct numbered FEC filing')+
      (missing?' · '+wordCount(missing,'row')+' without a report number in the study’s filing field':'')+'. Dates shown are the gift or adjustment dates.'):'';
    return totalLine(rows)+reports+resultbar(rows.length,rows.length===1?'row':'rows',exportButton('giving-lines',sortedRows,lineCsv,'Download lines'))+
      (rows.length?`<ol class="fed-lines" aria-label="Gift lines and adjustments">
        <li class="fed-line fed-labels" aria-hidden="true"><span>Date and type</span><span>Giver</span><span>Committee and category</span><span>Counted</span><span>Source</span></li>
        ${p.take(sortedRows).map(lineInfo).join('')}</ol>${p.html}`:noResults(profile?page+'/'+param:home,profile?{}:{view:'lines'}));
  }
  const latest = d=>d?date(d):'No gift in selection';
  function rankingItem(r,giver,cards){
    const person=giver?donorsById.get(r.id):null;
    const path=giver?profilePath(person):committeePath(committeesById.get(r.id));
    const info=giver?groupInfo.get(r.id):null;
    const job=giver&&info.jobs.length?info.jobs[query.occupation?info.job.findIndex(normQuery(query).occupation):0]:'';
    const place=giver?person.place:r.id;
    const scope={...cleanParams(query),[giver?'giver':'committee']:r.id};
    const leaders=giver?r.leading.slice(0,3).map(c=>rowsAt({...scope,committee:c.id},committeeName(c.id)+' · '+cash(c.amount))):
      groups(r.items,'giver_id').slice(0,3).map(g=>rowsAt({...scope,giver:g.id},donorsById.get(g.id).name+' · '+cash(g.amount)));
    return `<li class="fed-rank" data-federal-id="${esc(r.id)}">
      <div class="fed-name"><small>Net rank ${count(r.rank)}</small>
        <a href="${href(path)}">${esc(r.name)}</a>
        <small>${esc([place,job].filter(Boolean).join(' · '))}</small>
        ${giver?'':periodDirectory.shortcut(r.id)}</div>
      <div class="fed-money"><b>${cash(r.amount)}</b><small>${rowsAt(scope,wordCount(r.gift_lines,'gift line'))}${r.rows>r.gift_lines?' · '+wordCount(r.rows-r.gift_lines,'adjustment'):''}</small></div>
      <div>${giver?wordCount(r.reach,'committee'):wordCount(r.givers,'giver group')}
        <small>${r.last?'Last gift · ':''}${latest(r.last)}</small></div>
      <div class="fed-leading"><small>${giver?'Leading committee':'Leading giver'}${cards?'s':''}</small>
        ${leaders.slice(0,cards?3:1).join('')||'Unassigned cents'}</div>
    </li>`;
  }
  function showRanking(rows,view){
    const giver=view==='givers',cards=query.layout==='cards';
    const ranked=order(rank(rows,view),query.sort),p=pagination(ranked.length,cards?12:20);
    const data=giver?exportButton('giving-giver-ranks',ranked,giverRank,'Download ranks'):
      exportButton('giving-recipients',ranked,r=>committeeCsv({...committeesById.get(r.id),categories:uniqueText(r.items,'category').sort(),givers:r.givers,rows:r.rows,gift_lines:r.gift_lines,amount:r.amount}),'Download committees');
    const label=(giver?'giver group':'committee')+(ranked.length===1?'':'s');
    return totalLine(rows)+resultbar(ranked.length,label,tabs({compact:'Compact',cards:'Cards'},'layout',cards?'cards':'compact','fed-layout')+data)+
      (ranked.length?`<ol class="fed-ranks${cards?' fed-cards':''}" aria-label="${giver?'Giver':'Committee'} ranking">${p.take(ranked).map(r=>rankingItem(r,giver,cards)).join('')}</ol>${p.html}`:
      noResults(home,{view,layout:query.layout}));
  }
  function missingRecipients(rows,scope=cleanParams(query)){
    const unknown=rows.filter(r=>!r.recipient_id);
    return unknown.length?note(rowsAt({...scope,unassigned:1},wordCount(unknown.length,'correction to a rounded amount','corrections to rounded amounts'))+
      ' totaling '+cash(sum(unknown))+' '+(unknown.length===1?'has':'have')+' no unique committee. Only the committee subtotal excludes '+(unknown.length===1?'it.':'them.')):'';
  }
  function directory(){
    const view=pick(viewLabels,query.view,'givers');
    if(view===periodDirectory.view)return periodDirectory.render(chooser(view));
    if(view==='candidates')return candidateDirectory.render(chooser(view));
    if(view==='pac-members'||view==='pac-other')return pacDirectory.render(chooser(view));
    const all=selectRows(lines,query),rows=view==='committees'?all.filter(r=>r.recipient_id):all;
    setTitle('Federal gifts · '+viewLabels[view]);
    return container(headline('Money','Federal gifts',intro(),[link('ledger','By category','btn subtle',{section:'giving'}),shared()])+
      chooser(view)+(view==='givers'?caption('Ranked by net dollars after adjustments. Reach counts committees on gift lines. The place search uses only the city and state in a study group.'):
      view==='committees'?caption('One entry per FEC committee ID. A committee may hold money for someone else.')+missingRecipients(all):
      caption('Open a line for the filing, the original names and how the amount entered the count. '+signed))+
      categoryNote(rows)+controls(view)+(view==='lines'?showRows(rows):showRanking(rows,view))+sourceNote(),'fed');
  }
  function categoryList(rows,q){
    return '<div class="line-list">'+groups(rows,'category').map(x=>anchor(destination('lines',{...q,category:x.id}),
      '<span>'+esc(labels[x.id])+'</span><b>'+cash(x.amount)+'</b>')).join('')+'</div>';
  }
  function leadersList(rows,giver,q){
    const gs=groups(rows,giver?'recipient_id':'giver_id').filter(r=>r.id);
    const list=gs.map(x=>{
      const obj=giver?committeesById.get(x.id):donorsById.get(x.id);
      const path=giver?committeePath(obj):profilePath(obj);
      const exact={...q,[giver?'committee':'giver']:x.id};
      return `<li><div>${profileLink(path,obj.name)}<b>${cash(x.amount)}</b></div>
          <small>${esc(giver?obj.recipient_id:obj.place||obj.giver_key)} · ${rowsAt(exact,wordCount(x.items.length,'row'))}</small>
          ${groups(x.items,'category').map(c=>'<small>'+rowsAt({...exact,category:c.id},labels[c.id]+' · '+cash(c.amount))+'</small>').join('')}
        </li>`;
    });
    const box=items=>'<ol class="fed-partners">'+items.join('')+'</ol>';
    return box(list.slice(0,4))+(list.length>4?details('Show '+count(list.length-4)+' more '+(giver?'committees':'giver groups'),box(list.slice(4))):'');
  }
  function profile(giver){
    const obj=giver?donorsById.get(param):committeesById.get(param);
    if(!obj)return missing(giver?'giver':'committee',home);
    const rows=giver?byDonor.get(param):byCommittee.get(param);
    const s=statsFor(rows),q=giver?{giver:param}:{committee:param};
    const info=giver?groupInfo.get(param):null;
    const name=giver?obj.name:committeeName(param);
    const linked=giver?obj.donor_key&&profileLink('donor/'+obj.donor_key,'Campaign donor page'):[
      obj.payee_key&&profileLink('recipient/'+obj.payee_key,'Campaign recipient page'),
      fundIndex.has(obj.recipient_id)&&profileLink('fund/'+obj.recipient_id,'Outside committee page')].filter(Boolean).join(' · ');
    const changed=rows.filter(amendmentFor);
    const replacements=uniqueText(changed.map(amendmentFor),'employer_amended').map(e=>'“'+esc(e)+'”').join(', ');
    const actions=[shared()];
    if(!giver)actions.unshift(external(obj.committee_url,'FEC committee','btn primary'));
    setTitle(name+' · Federal gifts');
    const label=giver?'Giver group':'Committee';
    const identity=giver?fieldList([['Study grouping',obj.giver_key],['Location',obj.place],
      ['Names as filed',uniqueText(rows,'name_as_filed').join(' · ')],['Employer as filed',uniqueText(rows,'employer_as_filed').join(' · ')],
      ['Occupation as filed',info.jobs.join(' · ')] ]):
      fieldList([['Committee ID',obj.recipient_id],['Names as filed',uniqueText(rows,'committee_name').join(' · ')],
        ['Name source',obj.name_url?external(obj.name_url,obj.name_basis,'textlink'):linked,true]]);
    return container(bread([[home,'Federal gifts'],[null,label]])+
      headline(label+'  /  '+(giver?obj.place||'Federal gifts':obj.recipient_id),name,intro(),actions)+
      (linked?note(linked+' · The member ledger has its own coverage and counting rules.'):'')+
      stats([entry('Net amount',cash(s.amount),wordCount(s.gift_lines,'gift line')+' · '+wordCount(s.rows-s.gift_lines,'adjustment')),
        entry(giver?'Committees reached':'Giver groups',count(giver?s.reach:obj.givers),giver?
          (s.identified?wordCount(s.identified,'identified candidate in Congress','identified candidates in Congress'):'Candidate count unavailable'):'By study grouping'),
        entry('Last gift',latest(s.last),'Excludes adjustments')])+
      details(giver?'Names, occupations and study grouping':'Committee names and sources',identity)+
      (changed.length?note('The study uses the employer as first filed for '+wordCount(changed.length,'gift')+' totaling '+
        cash(sum(changed))+'. The amended employer entry reads '+replacements+'. '+profileLink(rowPath(changed[0]),'See '+(changed.length===1?'the':'a')+' line')+'.'):'')+
      note(giver?reach:attribution)+categoryNote(rows)+
      (giver?'':periodDirectory.entryPoint(obj.recipient_id))+
      '<div class="split equal"><section>'+band('By category')+categoryList(rows,q)+
      (giver?missingRecipients(rows,q):'')+'</section><section>'+band(giver?'Leading committees':'Leading giver groups')+leadersList(rows,giver,q)+'</section></div>'+
      band('Gift lines and adjustments',rowsAt(q,'Open in directory'))+
      caption('The totals and rankings above cover the full profile. The filters below apply to the list.')+
      controls('lines',true)+showRows(selectRows(rows,query),true)+sourceNote(),'fed');
  }
  function line(){
    const r=byLine.get(param);
    if(!r)return missing('gift line',home);
    const g=donorsById.get(r.giver_id),c=committeesById.get(r.recipient_id),m=members.get(r.bioguide);
    const name=kinds[r.kind_of_row];
    const amended=amendmentFor(r);
    const title=stampAmount(r)+' · '+name;
    const d=reportFields(r);
    const fec=r.fec_url.includes('api.open.fec.gov')?'FEC API · key may be needed':
      r.fec_url.endsWith('.fec')?'FEC filing (.fec)':'FEC image';
    const status={reported:'Committee ID from the source.',study:'The study assigned the committee ID.',
      conduit:'The report and the study identify ActBlue as the conduit. '+external(summary.conduit_url,'Category source','textlink')+'.',
      unresolved:'The study could not place these cents with one committee. They count in the category and under the giver.'};
    setTitle(title+' · '+date(r.date));
    return container(bread([[home,'Federal gifts'],[null,'Line '+r.line_no]])+
      headline('Federal gifts  /  '+date(r.date),title,intro(),[primaryReport(d,'btn primary'),external(r.source_url,rowSource(r),'btn subtle'),shared()])+
      (amended?note(esc(amendedLine(amended))+' The study uses the original employer entry. '+
        external('https://docquery.fec.gov/dcdev/posted/'+amended.amended_report+'.fec','Amended FEC filing (.fec)','textlink')+'.'):'')+
      fieldList([['Giver group',profileLink(profilePath(g),g.name),true],['Study grouping',g.giver_key],
        ['Giver as filed',r.name_as_filed],['Employer as filed',r.employer_as_filed],['Occupation as filed',r.occupation_as_filed],
        ['Committee',c?profileLink(committeePath(c),c.name)+' · '+c.recipient_id:'Unresolved',true],
        ['Reported committee',r.committee_name],['Original ID field',r.committee_id],['Category',rowsAt({category:r.category},labels[r.category]),true],
        ['Member linked by study',m?anchor(mlink(m),esc(m.name),'textlink'):'',true],
        ['Counted amount',stampAmount(r)],['Study reference amount',r.usd_as_filed?cash(Math.round(Number(r.usd_as_filed)*100)):''],
        ['Study note',r.note],['Study source',r.part],
        ['Report type',reportName(d)+(d.fec_report_code?' ('+d.fec_report_code+')':'')],
        ['FEC report',external(d.fec_report_url,d.fec_file_number,'textlink')+(r.filing?'':' · Matched from the study’s FEC link.'),true],
        ['Reporting committee',external(d.fec_index_url,d.fec_filer_id+' · filing index','textlink'),true],
        ['Filing reference',r.filing_line_or_transaction],['FEC transaction',d.fec_transaction_id],
        ['Image reference',imageNote(r,d)],
        ['Original FEC link',r.fec_url===d.fec_image_url?'':external(r.fec_url,fec,'textlink'),true]])+
      note(status[r.recipient_status])+categoryNote([r])+
      periodDirectory.giftLinks(r,d)+
      (r.category==='held_for_nominee'||r.category==='joint_other'?note(attribution):'')+
      note(signed+(r.usd_as_filed?' The study reference can be a share or an adjusted balance. It can differ from the transaction on the filing. Use only the counted amount when adding rows.':''))+
      note(rowsAt({giver:g.giver_id,...(c?{committee:c.recipient_id}:{unassigned:1})},'Other lines in this group')+' · '+pin())+
      sourceNote(),'fed');
  }
  return {categoryNote,donorCategoryNote,memberNote,marcusCampaign,marcusNote,refundShort,splitNote,directory,giver:()=>profile(true),committee:()=>profile(false),line,sheets,guide,search,
    donorLink,payeeLink,memberLink,fundLink,campaign,sourceRoot,selectRows,rank,giverRank,profilePath,committeePath,rowPath,reportFields,amendmentFor};
})();
