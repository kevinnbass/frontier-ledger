'use strict';
// The public study is pinned. These links open the version used for this site.
const studyRoot='https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts';
const networkRoot='https://github.com/kevinnbass/anthropic-network-money-congress';
const studyFile=(path,row)=>studyRoot+'/blob/'+sources.study+'/'+path+(row?'#L'+row:'');
const networkFile=path=>networkRoot+'/blob/'+sources.pack+'/research/'+path;
const em12='figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/';
// The corrected PN3 table supplies the late receipts and net amounts. The ledger retains both sides of each reversal.
const correctedSay=()=>{const c=sources.corrected,t='the study’s corrected table of '+longDate(c.date);return c.linked?external(studyFile(c.path+'/NOTE.md'),t):t;};
const sourcePaths={employee:'data/money/frozen_employee_gifts.tsv',conduit:'figures/BR1-blunt-rochester-campaign-refunds/record/conduit_lines.tsv',
  ld:'data/money/anthropic_lobbyist_gifts.tsv',pac:em12+'panel2_pac_gifts_lines.tsv',super:em12+'row5_superpacs_lines.tsv',pledge:em12+'row4_public_first.tsv',
  nonprofit:em12+'public_first_action_gave.tsv',expense:em12+'panel3_five_reports.tsv'};
const sourceNames={employee:'Employee contribution',conduit:'Conduit reversal',return:'Recipient refund',ld:'Lobbyist disclosure',pac:'AnthroPAC disbursement',fecLobby:'Lobbyist gift in FEC report',
  super:'Super PAC receipt',pledge:'Company announcement',nonprofit:'Nonprofit contribution',expense:'Lobbying expense'};
const refundNames={conduit:'Conduit reversal',void:'Voided payment',recipient:'Refund'};
const assignedLabels={net:'After partial refund',honoree:'Honoree differs',payee:'Payee differs',share:'Joint share'};
const ldCoverage={due:'The next LD-203 was not due at the study cutoff.',absent:'The available LD-203 for this period did not list a matching item.'};
const fectable={t1:'hard_money.csv',t2:'hard_money.csv',t4b:'lobbyist_contributions.csv',t3b:'super_pac_c4.csv.gz'};
const fecCommittee=id=>'https://www.fec.gov/data/committee/'+id+'/';
const fecPdf=(id,number)=>'https://docquery.fec.gov/cgi-bin/forms/'+id+'/'+number+'/';
const filingDirectory=id=>'https://www.fec.gov/data/filings/?committee_id='+id;
const archiveURL=number=>data.main.archiveDays[number]?'https://cg-519a459a-0ea3-42c2-b7bc-fa1143481f74.s3-us-gov-west-1.amazonaws.com/bulk-downloads/electronic/'+data.main.archiveDays[number]+'.zip':'';
function archiveLink(r){
  const day=data.main.archiveDays[r.file];
  if(!day)return '';
  const size=data.main.archiveBytes[day];
  const readSize=size>1e9?(size/1e9).toFixed(2)+' GB':(size/1e6).toFixed(1)+' MB';
  const published=date(day.slice(0,4)+'-'+day.slice(4,6)+'-'+day.slice(6));
  return details('Original FEC daily archive · '+readSize,
    note('This ZIP contains all electronic reports filed on '+published+'. Look for '+esc(r.file)+'.fec inside it'+(r.line?', then go to line '+esc(r.line):'')+'.')+
    external(archiveURL(r.file),'FEC archive · ZIP, '+readSize));
}
const ldaForm=(id,type='filing')=>'https://lda.gov/filings/public/'+type+'/'+id+'/print/';
const ldaView=url=>{
  const re=url?.match(/\/(filings|contributions)\/([a-f0-9-]{36})/i);
  return re?ldaForm(re[2],re[1].slice(0,-1)):url;
};
const billUrl=b=>{const [congress,type,number]=billParts(b.id);return 'https://www.congress.gov/bill/'+congress+'th-congress/'+billTypes[type][1]+'/'+number;};
const fmtReported=str=>str&&str===str.toUpperCase()?titleName(str):str;
// An entry marked found has its row in the study's count of all federal giving, or none (a share the study held at the joint committee only).
const sourceTable=r=>r.found?r.study||'':r.late?studyFile(sources.corrected.path+'/employee_gifts.tsv',r.correctedRow):
  sourcePaths[r.source]?studyFile(sourcePaths[r.source],r.row):fectable[r.channel]?networkFile(fectable[r.channel]):'';
const primaryFiling=r=>r.source==='expense'?ldaForm(r.uid):r.file&&(r.filer||r.cid)?fecPdf(r.filer||r.cid,r.file):ldaView(r.url)||'';
const recipientLink=r=>r.payee?link('recipient/'+r.payee,r.recipient,'textlink'):r.source&&fundIndex.has(r.cid)?link('fund/'+r.cid,r.recipient,'textlink'):r.cid?.match(/^C\d{8}$/)?external(fecCommittee(r.cid),r.recipient||r.cid):esc(r.recipient);
function filingLinks(r){
  const table=sourceTable(r),primary=primaryFiling(r);
  const fed=primary?.startsWith('https://api.open.fec.gov');
  const doc=r.url?.startsWith('https://docquery.fec.gov');
  const id=r.cid?.match(/^C\d{8}$/);
  const ref=r.payerId?.match(/^C\d{8}$/);
  const urlName=r.source==='pledge'?'Anthropic statement':r.source==='expense'?'LD-2 report':r.file?'FEC filing '+r.file:r.url?.includes('lda.')?'Lobbyist disclosure':fed?'OpenFEC query (key required)':'Original document';
  return links([
    table?external(table,r.found?'Study row '+count(+table.split('#L')[1]):r.correctedRow?'Corrected study row '+count(r.correctedRow):r.row?'Study row '+count(r.row):'Network table'):'',
    primary&&!fed?external(primary,urlName):'',
    doc&&primary!==r.url?external(r.url,'FEC image'):'',
    r.file?external(filingDirectory(r.filer||r.cid),'Filing index'):'',
    id?external(fecCommittee(r.cid),'FEC recipient'):'',
    ref?external(fecCommittee(r.payerId),'FEC spender'):'',
    r.lobbying?external(ldaView(r.lobbying),'Lobbying report'):'',
    fed?external(primary,urlName):''
  ],'source-links');
}
const giftCsv=r=>({
  date:r.date,amount_usd:(r.amount/100).toFixed(2),source:chan[r.channel],...personCsv(members.get(r.b)),contributor:r.name,
  name_as_filed:r.asFiled||r.name,donor_key:r.donor,donor_group:r.group,registrant:r.firm,employer:r.employer,occupation:r.job,city:r.city,donor_state:r.state,
  payee:r.recipient,recipient_key:r.payee,payee_id:r.cid,type:r.kind,attribution:r.basis,allocation:r.allocation,via:r.via,owned_usd:r.owned==null?'':(r.owned/100).toFixed(2),
  other_usd:r.other==null?'':(r.other/100).toFixed(2),untraced_usd:r.open==null?'':(r.open/100).toFixed(2),report:sourceNames[r.source],
  refund:r.refund,reversed:r.reversed,purpose:r.purpose,honoree:r.honoree,filer:r.filer,file_number:r.file,filing_line:r.line,schedule:r.schedule,
  transaction:r.tran,sub_id:r.sub,item:r.item,pack_references:r.pack,source_table:sourceTable(r),filing_url:primaryFiling(r),source_url:r.url,lobbying_filing:r.lobbying,
  record_key:r.id,related:r.related?.join(' | '),archive_day:data.main.archiveDays[r.file],archive_url:archiveURL(r.file),archive_bytes:data.main.archiveBytes[data.main.archiveDays[r.file]],
  ld203_coverage:ldCoverage[r.coverage],memo_code:r.memo,study_rule:r.evidence?.rule,
  original_ld203_usd:r.evidence?(r.evidence.asReported/100).toFixed(2):'',matching_basis:assignedLabels[r.evidence?.kind],
  supporting_filer:r.evidence?.filer,supporting_date:r.evidence?.date,supporting_file:r.evidence?.file,supporting_line:r.evidence?.line,
  supporting_schedule:r.evidence?.schedule,supporting_transaction:r.evidence?.tran,supporting_usd:r.evidence?(r.evidence.amount/100).toFixed(2):'',
  supporting_filing:r.evidence?primaryFiling(r.evidence):'',supporting_archive:archiveURL(r.evidence?.file)
});
const otherCsv=r=>({record_key:r.id,type:sourceNames[r.source],date:r.date,amount_usd:(r.amount/100).toFixed(2),payer:r.name,recipient:r.recipient,committee_id:r.cid,quarter:r.quarter,
  form:r.form,versions:r.versions,employer:r.employer,occupation:r.job,file:r.file,line:r.schedule,tran:r.tran,study_table:sourceTable(r),filing_url:primaryFiling(r),archive_url:archiveURL(r.file)});
// Company gifts to the 2025 inaugural committee (tools/inaugural.py): each company's own money, kept out of `other` so that `funds` does not take the committee in.
const inaugural=data.government.inaugural;
const inaugFiled=s=>titleName(s).replace(/\b(Pbc|Llc|Llp|Ibm)\b/g,m=>m.toUpperCase());
const inaugCommittee=inaugFiled(inaugural.committee);
const inaugCash=r=>decimalCash.format(r.amount/100);
const inaugCsv=r=>({company:r.company,organization_id:r.org||'',name_as_filed:r.name,entry:r.entry,date:r.date,amount_usd:(r.amount/100).toFixed(2),in_kind:String(r.inKind),
  description_as_filed:r.desc||'',recipient:r.recipient,committee_id:r.cid,file:r.file,line:r.line,transaction:r.tran,in_original_report_1889684:String(r.original),filing_url:r.url});
const inaugOwn=inaugural.rows.filter(r=>r.org==='anthropic');
const inaugOwnNote=(()=>{const gave=inaugOwn.filter(r=>r.entry==='donation'),back=inaugOwn.filter(r=>r.entry==='refund');
  return `${esc(inaugFiled(inaugOwn[0].name))} gave ${gave.map(r=>inaugCash(r)+(r.inKind?' in kind':'')+' to the '+esc(inaugCommittee)+', dated '+longDate(r.date)).join('; ')}, by the committee’s report to the FEC. This is the company’s own money, not a gift by its employees or by AnthroPAC. `+
    (back.length?`The report shows ${back.length===1?'a refund':'refunds'} of ${back.map(r=>decimalCash.format(-r.amount/100)+', dated '+longDate(r.date)).join('; ')}.`:'The report shows no refund of it.');})();
const sortDates={recent:'Newest first',old:'Oldest first',amount:'Largest amount',small:'Smallest amount'};
const orderedRecords=arr=>pick(sortDates,query.sort)==='amount'?descending(arr,r=>r.amount):query.sort==='small'?descending(arr,r=>-r.amount):query.sort==='old'?sorted(arr,r=>r.date):sorted(arr,r=>r.date).reverse();
const yearMatches=r=>!query.year||r.date?.startsWith(query.year);
const giftSearch=(r,q)=>!q|| (districtQuery(q)?personMatches(members.get(r.b),q):matches(r.search,q));
function giftMatches(r,options){
  const person=members.get(r.b);
  return giftSearch(r,query.q)&&yearMatches(r)&&(options.channel||!query.by||r.channel===query.by)&&
    (!query.type||r.source===query.type||r.basis===query.type||r.kind===query.type||
      (query.type==='returns'&&r.amount<0)||(query.type==='positive'&&r.amount>0)||(query.type==='void'&&r.refund==='void')||
      (query.type==='matched'&&r.evidence)||(query.type==='partial'&&r.evidence?.kind==='net'))&&
    (!options.global||memberFilter(person))&&(!query.month||r.date.startsWith(query.month));
}
function giftTable(items,options={}){
  const {path='ledger',extras={},file='ledger',member,global}=options;
  const gathered=items.filter(r=>giftMatches(r,options));
  const arr=orderedRecords(gathered);
  const pag=pagination(arr.length,25);
  const allTypes={'':'All record types',positive:'Positive amounts',returns:'Negative entries',direct:'Employee · direct',joint:'Employee · joint',
    ...purposeNames,ld:'Lobbyist · LD-203',fecLobby:'Lobbyist · FEC',matched:'Lobbyist · special cases',partial:'Lobbyist · partial refunds',void:'PAC · voids'};
  const chosen=Object.fromEntries(Object.entries(allTypes).filter(([k])=>k===''||query.type===k||items.some(r=>r.kind===k||r.source===k||r.basis===k||
    (k==='returns'&&r.amount<0)||(k==='positive'&&r.amount>0)||(k==='void'&&r.refund==='void')||
    (k==='matched'&&r.evidence)||(k==='partial'&&r.evidence?.kind==='net'))));
  const filters=filterbar([filter(member?'Search donors or filings':'Search names, payees or filings'),...(!options.channel?[fchannel()]:[]),fyear(items),select('type','Record type',chosen),...(global?commonFilters():[])],'records-filter');
  const clear=hasFilters(['type','q','by','year','house','party','state','month','payee','panel','donor','member','match','group','combo'])?resetLink(path,extras):'';
  const controls=resultbar(arr.length,'records',clear+resultOrder(sortDates,'recent')+exportButton(file,arr,giftCsv));
  const rowHead=th('Date','datecol')+th('Contributor')+(member?'':th('Member','record-member'))+th('Reported recipient','reported')+th('Amount','moneycol');
  const body=pag.take(arr).map(r=>{
    const d=donorMap.get(r.donor),m=members.get(r.b);
    const url=recordUrl(r);
    return `<tr ${rowLink(url)}><td class="datecol">${date(r.date)}</td>
      <th scope="row">${anchor(url,`<strong>${esc(d.name)}</strong><small>${badge(r.channel,r.source==='fecLobby'?'Lobbyist · FEC':chan[r.channel])}</small>`,'table-name')}</th>
      ${member?'':`<td class="record-member" data-label="Member">${anchor(mlink(m),esc(m.name),'table-link')}<small>${esc(partySeat(m))}</small></td>`}
      <td class="reported" data-label="Recipient">${anchor(rlink(recipientMap.get(r.payee)),esc(fmtReported(r.recipient)),'table-link')}<small>${esc(r.kind?fmtKind(r.kind):r.source==='ld'?'LD-203':'FEC')}</small></td>
      <td class="moneycol">${anchor(url,`<b>${cash(r.amount)}</b>${r.refund?`<small class="negative">${refundNames[r.refund]}</small>`:r.reversed?`<small>${r.reversed==='void'?'Later void':'Reversed'}</small>`:r.evidence?`<small>${assignedLabels[r.evidence.kind]}</small>`:''}`)}
      </td></tr>`;
  }).join('');
  const rollup=global?channelTally(arr,{sub:(k,rs)=>wordCount(rs.length,'record')+' in selection'}):'';
  const single=channel('')||options.channel;
  const picked=single&&arr.length&&!global?caption('Selected '+chan[single]+' · '+cash(sum(arr))):'';
  return filters+rollup+controls+picked+(arr.length?table(rowHead,body,'records')+pag.html:noResults(path,extras));
}
function ledger(){
  if(query.section==='giving')return givingView();
  setTitle('Contribution records');
  const p=committees.get(query.panel), d=donorMap.get(query.donor), m=byKey.get(query.member), t=recipientMap.get(query.payee);
  const ids=new Set(p?.voters.map(m=>m.id));
  const valid=(!query.panel||p)&&(!query.donor||d)&&(!query.member||m)&&(!query.payee||t);
  const subset=query.match||query.group||query.combo;
  const pool=subset?new Set(people.filter(m=>inSelection(m,query.match,query.group,query.combo)).map(m=>m.id)):null;
  const items=valid?gifts.filter(r=>(!p||ids.has(r.b))&&(!d||d.id===r.donor)&&(!m||m.id===r.b)&&(!t||t.id===r.payee)&&(!pool||pool.has(r.b))):[];
  const applied=[p?.label,d?.name,m?.name,t?.name,query.month?date(query.month):null,
    query.match?'Member search “'+query.match+'”':'',query.group?'Members · '+fundingFilters[query.group]:'',
    query.combo?'Only '+groupName(query.combo):''].filter(Boolean);
  return container(headline('Money  /  119th Congress','Contribution records',
    'Open a row to inspect the filing, amount and recipient as reported. The totals reflect the current filters. A refund can appear in a later month than the gift it reverses.',[shared()])+
    (!valid?info('This filter no longer matches the directory. '+resetLink()):applied.length?info('Selected · '+esc(applied.join(' · '))+' '+resetLink()):'')+
    (query.type==='returns'?note('These are standalone negative entries. Two additional lobbyist amounts already reflect partial refunds. '+link('ledger','See the net amounts','textlink',{type:'partial'})+'.'):'')+
    (['matched','partial'].includes(query.type)?note('The ledger uses the amount attributed to each member. Open an entry to compare both disclosures. '+storyLink('identities','Read how the records match')+'.'):'')+
    givingPointer()+federal.campaign()+giftTable(items,{global:true})+sourceNote());
}
function evidenceNote(r){
  const x=r.evidence;
  if(!x)return '';
  const text={
    share:`The lobbyist disclosed one ${cash(x.asReported)} gift. This member’s committee reported a ${cash(r.amount)} share. The other share has a separate member entry.`,
    net:`The lobbyist disclosed ${cash(x.asReported)}. The campaign refunded ${cash(x.amount)} on ${date(x.date)}, leaving ${cash(r.amount)}. The ledger counts only that balance.`,
    honoree:'The honoree field names a different representative. The study follows the receiving campaign’s filing, which reports the same donor, amount and gift date.',
    payee:'The payee field lists the contributor’s name. The study follows the honoree and the committee receipt. The amount belongs to the committee identified in the receipt.'
  };
  return '<h3>'+assignedLabels[x.kind]+'</h3>'+note(text[x.kind])+
    fieldList([['LD-203 amount',cash(x.asReported)],['Counted here',cash(r.amount)],['FEC committee',external(fecCommittee(x.filer),x.filer),true],
      [x.kind==='net'?'Refund':'Reported receipt',date(x.date)+' · '+cash(x.amount)],['Filing line',x.line+' · '+x.schedule],['Transaction',x.tran]])+
    links([external(primaryFiling(x),'FEC filing '+x.file),external(filingDirectory(x.filer),'Filing index'),storyLink('identities','Read the comparison')],'source-links')+
    archiveLink(x)+details('Study text on this match',note(esc(x.rule)));
}

// Round 24 (g24): the table first-filed-then-amended (tools/amended.py, from the gifts study's entry BK1): ledger lines whose report as
// first filed gives Anthropic as the employer and whose amended report gives otherwise. Every figure comes from that table; the lines stay
// in every count. Neither amended report says why these lines changed, and these notes say what each version reads and no more.
const AMENDED='first-filed-then-amended';
const amendedRows=()=>(((window.LEDGER||{}).analyses||{}).tables||{})[AMENDED]||[];
const amendedSource=()=>((((window.LEDGER||{}).analyses||{}).sources||{})['gifts-study-BK1'])||null;
const amendedTableUrl=()=>((window.LEDGER||{}).briefs||{base:''}).base+'data/tables/'+AMENDED+'.md';
const AP_MONTHS=['Jan.','Feb.','March','April','May','June','July','Aug.','Sept.','Oct.','Nov.','Dec.'];
const apDay=s=>{const [y,m,d]=s.split('-');return AP_MONTHS[+m-1]+' '+Number(d)+', '+y;};
const amendedOf=id=>amendedRows().find(r=>r.record_key===id)||null;
const amendedCents=rs=>rs.reduce((a,r)=>a+Math.round(Number(r.amount_usd)*100),0);
const amendedList=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const amendedAll=(rs,k)=>[...new Set(rs.map(r=>r[k]))];
// the record drawer: one line
const amendedLine=r=>`As first filed (report ${r.first_filed_report}, received ${apDay(r.first_filed_received)}). The amended report (${r.amended_report}, received ${apDay(r.amended_received)}) gives the employer as '${r.employer_amended}'.`;
// the member page: one note under the gifts of people who name Anthropic as their employer (emp: the member's employee lines)
function amendedNote(b,emp){
  const rs=amendedRows().filter(r=>r.bioguide===b);
  if(!rs.length)return '';
  const s=amendedSource(),same=rs.every(r=>r.giver_date_amount_occupation_unchanged==='yes');
  const days=k=>amendedList(amendedAll(rs,k).map(apDay));
  return note(`<b>As first filed, and as amended.</b> ${count(rs.length)} of the ${count(emp.length)} lines from people who name Anthropic as their employer (${decimalCash.format(amendedCents(rs)/100)} of ${cash(sum(emp))}) name Anthropic only in the reports as first filed: reports ${amendedList(amendedAll(rs,'first_filed_report'))}, received ${days('first_filed_received')}. `+
    `The amended reports, ${amendedList(amendedAll(rs,'amended_report'))}, received ${days('amended_received')}, give the employer on these lines as ${amendedList(amendedAll(rs,'employer_amended').map(x=>'“'+esc(x)+'”'))}`+
    `${same?'; the giver, date, amount and occupation read the same':''}. The site counts each line as first filed. Neither amended report says why these lines changed. `+
    (s?external(s.entry,'The gifts study’s entry','textlink')+' · ':'')+external(amendedTableUrl(),'The table '+AMENDED,'textlink'));
}
// the hearing page (analysis/hearing): one sentence for a senator of its table with such lines (employee: the amount the page's table gives)
function amendedHearing(roster){
  return roster.map(x=>{const rs=amendedRows().filter(r=>r.bioguide===x.b);if(!rs.length)return '';
    return note(`Of ${legislatorLink(x.b)}’s ${cash(x.employee)} from employees in this table, ${count(rs.length)} lines (${decimalCash.format(amendedCents(rs)/100)}) give Anthropic as the employer only in the reports as first filed (received ${amendedList(amendedAll(rs,'first_filed_received').map(apDay))}); the amended reports (received ${amendedList(amendedAll(rs,'amended_received').map(apDay))}) give ${amendedList(amendedAll(rs,'employer_amended').map(x=>'“'+esc(x)+'”'))}, and the study counts the employer as first filed. `+external(amendedTableUrl(),'The table '+AMENDED,'textlink'));}).join('');
}

function noteFor(r){
  if(r.refund==='conduit'||r.reversed==='conduit')return 'The conduit reversed this earmark on the same day. The paired entries net to zero. The evidence does not show that the campaign received this money.';
  if(r.found)return r.allocation==='share'?'The member’s share of a gift to a joint fundraising committee, as the member’s leadership PAC reported it. The study counted the whole gift at the joint committee. This site moved the share here on Dec. 27, 2026.':
    'Added on Dec. 27, 2026. The study counts this gift in its table of all federal giving but not in its list of gifts to members. '+(r.date>='2026-11-01'?'The report that shows it reached the FEC in December.':'The FEC’s bulk file leaves this small gift out. It stands in the conduit’s own report.');
  if(r.late)return 'First filed in a report received Nov. 29 to Dec. 9, 2026. This entry comes from '+correctedSay()+'.'+(r.basis==='joint'?' This edition counts the whole gift at the joint committee. Some of it may have gone to other participants.':'');
  if(r.added)return 'Refund added from the committee’s filing; the study’s table does not hold it yet. The amount here is negative so it reduces the balance for this donor and committee.';
  if(r.refund==='recipient')return 'The receiving committee filed a refund. The amount here is negative so it reduces the balance for this donor and committee.';
  if(r.refund==='void'||r.reversed==='void')return 'The PAC voided a payment. This ledger keeps the disbursement and the negative entry so that the void reduces the balance once.';
  if(r.source==='pac')return 'This amount comes from AnthroPAC’s own disbursement report. Recipient filings can use a different date or show a second entry for the same payment.';
  if(r.source==='ld')return 'The lobbyist listed this payee and honoree on an LD-203 disclosure. The study links the lobbyist to Anthropic in the quarter of the gift. These are personal funds.';
  if(r.source==='fecLobby')return 'This additional personal contribution comes from a receiving committee’s FEC report. The study matched the giver to a lobbyist working for Anthropic that quarter. '+ldCoverage[r.coverage]+(r.memo?' The committee marked this as a memo entry.':'');
  if(r.source==='employee')return r.basis==='joint'?'The donor gave through a joint fundraising arrangement. The amount is the portion counted in this member’s profile. It can include money allocated to a party or other participants.':'The study counts this direct personal gift in its employee series. A conduit can appear as the filer.';
  if(networkTypes[r.channel])return r.channel==='t3b'?wideWarning:networkText;
  return outsideNotes[r.source]||'';
}
function relatedEntries(r){
  const related=(r.related||[]).map(id=>recordIndex.get(id));
  if(!related.length&&r.source)related.push(...gifts.filter(entry=>entry.related?.includes(r.id)));
  if(!related.length)return '';
  const caveat=related.length>1&&r.amount<0?note('More than one receipt could match. The available identifiers do not select a single one.'):'';
  return `<h3>Related entries</h3>${caveat}<div class="line-list">${related.map(x=>anchor(recordUrl(x),`<span>${date(x.date)}<small>${esc(x.tran||sourceNames[x.source])}</small></span><strong>${cash(x.amount)}</strong>`)).join('')}</div>`;
}
const closePanel=()=>`<button class="icon-btn" data-action="close" aria-label="Close record">${icon('close',23)}</button>`;
function panelBody(id){
  const r=recordIndex.get(id)||wide?.index.get(id);
  const control=`<div class="drawer-top">${stamp('Record detail')}${links([shared(),closePanel()],'actions')}</div>`;
  if(!r)return control+'<h2 id="paneltitle">Record unavailable</h2>'+note('The record identifier in the link does not match this edition. '+link('ledger','See all records','textlink')+'.');
  const isNet=Object.hasOwn(networkTypes,r.channel);
  const m=isNet?wide.people.get(r.b):members.get(r.b);
  const memberURL=m?(isNet?href('network/'+m.id):mlink(m)):'';
  const title=sourceNames[r.source]||networkTypes[r.channel];
  const d=donorMap.get(r.donor);
  const own=r.owned!==undefined&&r.source==='employee'&&r.basis==='joint'?
    `<h3>Where the study traced it</h3>${fieldList([['Member’s committees',cash(r.owned)],['Party or others',cash(r.other)],['Untraced',cash(r.open)]])}`:'';
  const rel=relatedEntries(r);
  const duplicates=r.duplicateReceipts?`<h3>Why the receipt differs</h3>${note('The committee reported two equal receipts and one return. The PAC reported one payment. This ledger counts it once.')}
    ${r.duplicateReceipts.map(x=>fieldList([['Return filing',external(fecPdf(r.cid,x.file),'FEC filing '+x.file),true],['Date',date(x.date)],['Line',x.line],['Transaction',x.tran]])).join('')}`:'';
  const person=m?anchor(memberURL,esc(m.name),'textlink'):'';
  const identity=d?anchor(dlink(d),esc(d.name),'textlink'):esc(r.name);
  const values=[
    [r.source==='expense'?'Registrant':r.channel==='t3b'?'Spender':r.source==='pledge'?'Announced by':'Contributor',identity,true],
    [r.channel==='t3b'?'Candidate as filed':r.source==='ld'?'Payee as filed':'Recipient',recipientLink(r),true],
    [r.channel==='t3b'?'Candidate':'Linked member',person,true],['Direction',r.side?titleName(r.side):r.channel==='t3b'?'No direction filed':''],
    ['Quarter',r.quarter],['Report form',r.form],['Filed versions',r.versions],['Reported name',r.asFiled||r.name],['Honoree',r.honoree],
    ['Employer',r.employer],['Occupation',r.job],['City and state',[r.city,r.state].filter(Boolean).join(', ')],['Registrant',r.firm],
    ['Recipient type',r.kind?titleName(r.kind):''],['Basis',r.basis?titleName(r.basis):''],['Allocation',r.allocation],['Via',r.via],['Purpose',r.purpose]
  ];
  const filing=[['Payee ID',r.cid],['Filer',r.filer],['Payer ID',r.payerId],['File number',r.file],['Report line',r.line],['Form or schedule',r.schedule],
    ['Transaction',r.tran],['FEC sub-ID',r.sub],['Disclosure item',r.item],['Filing UUID',r.uid],['Network references',r.pack],['Network reference',isNet?r.id:'']];
  return control+`<div class="drawer-hero">${badge(r.channel||r.source,title)}<h2 id="paneltitle">${cash(r.amount)}</h2>
    <p>${r.quarter?'Filed ':''}${longDate(r.date)} ${r.refund?' · '+refundNames[r.refund]:''}</p></div>
    ${fieldList(values)}${note(noteFor(r))}${r.source==='pac'?note(anchor(pacDirectory.linePath({record_key:r.id,bioguide:r.b}),'Open AnthroPAC’s payment and filing details','textlink')):''}${amendedOf(r.id)?note(esc(amendedLine(amendedOf(r.id)))):''}${evidenceNote(r)}${own}${duplicates}${rel}
    <h3>Sources</h3>${filingLinks(r)}${fieldList(filing)}${archiveLink(r)}
    ${note('Agency links may require a separate visit to the filing index. '+link('methodology','How this entry is counted','textlink')+'.')}`;
}
const outsideNotes={
  super:'Receipts reported by independent-expenditure committees from individuals listing Anthropic as employer. They sit outside the member contribution totals.',
  pledge:'Anthropic announced support for the nonprofit Public First Action. An announcement alone cannot establish that a payment occurred. The company described restrictions on election use.',
  nonprofit:'Recipient filings identify Public First Action as the contributor. The money’s source inside the nonprofit is unknown. These entries cannot be assigned to Anthropic.',
  expense:'Anthropic’s in-house lobbying expenses, using the latest report in the study for each quarter. The dates are filing dates. Lobbying expenses are separate from political contributions.',
  inaugural:inaugOwnNote
};
const outsideRows=k=>k==='inaugural'?inaugOwn:other.filter(r=>r.source===k);
function outsidePage(){
  const k=pick(otherTypes,query.by,'super');
  setTitle(otherTypes[k]);
  const base=outsideRows(k);
  const rows=orderedRecords(base.filter(r=>yearMatches(r)&&matches(norm([r.name,r.recipient,r.cid,r.quarter,r.date,r.file,r.employer].join(' ')),query.q)));
  const isExpense=k==='expense', isAnnouncement=k==='pledge', isGift=k==='inaugural';
  const head=th(isExpense?'Date filed':'Date')+th(isExpense?'Registrant':'Source')+th(isExpense?'Quarter':'Recipient')+th('Amount','moneycol');
  const body=rows.map(r=>isGift?`<tr data-inaugural="${esc(r.tran)}"><td class="datecol">${date(r.date)}</td>
    <th scope="row"><span class="table-name">${esc(inaugFiled(r.name))}</span></th>
    <td class="reported" data-label="Recipient">${esc(inaugFiled(r.recipient))}</td>
    <td class="moneycol"><b>${esc(inaugCash(r))}</b><small>${external(r.url,'FEC file '+r.file+', line '+r.line)}</small></td></tr>`:`<tr ${rowLink(recordUrl(r))}><td class="datecol">${date(r.date)}</td>
    <th scope="row">${anchor(recordUrl(r),esc(fmtReported(r.name)),'table-name')}</th>
    <td class="reported" data-label="${isExpense?'Quarter':'Recipient'}">${esc(isExpense?r.quarter:fmtReported(r.recipient))}</td>
    <td class="moneycol">${anchor(recordUrl(r),`<b>${cash(r.amount)}</b>`)}</td></tr>`).join('');
  return container(headline('Money','Other money','Explore super PAC receipts, company announcements, nonprofit transfers, lobbying reports and Anthropic’s own gift to the inaugural committee separately. None goes into the member contribution balances.',[shared()])+
    filterbar([select('by','Record category',otherTypes,k),filter('Search filings'),fyear(base)])+
    `<section class="record-stat">${stamp(otherTypes[k])}<h2>${cash(sum(rows))} ${isAnnouncement?'announced':isExpense?'in expenses':isGift?'given':'in receipts'}</h2>${note(outsideNotes[k])}
    ${links(isGift?[link('industry/giving','Every company’s gift, on the AI industry pages','textlink')]:[link('analysis/'+(isExpense?'lobbying':'public-first'),'Read the analysis','textlink'),isExpense?'':link('funds','Browse outside committees','textlink')])}</section>`+
    resultbar(rows.length,'of '+base.length+' records',(hasFilters(['q','year'])?resetLink('outside',{by:k}):'')+resultOrder(sortDates,'recent')+exportButton(k,rows,isGift?inaugCsv:otherCsv))+
    (rows.length?table(head,body,'records outside-table'):noResults('outside',{by:k})));
}

function reportLinks(b){
  const arr=sorted(b.filings.map(uid=>reports[uid]),o=>o.posted);
  return `<div class="line-list">${arr.map(f=>`<a target="_blank" rel="noopener" href="${ldaForm(f.id)}"><span><strong>${esc(f.registrant)}</strong><small>${f.quarter} · Filed ${date(f.posted)} · ${f.internal?'In-house':'Outside firm'}${f.form.endsWith('A')?' · Amendment':''}</small></span>${icon('external',16)}</a>`).join('')}</div>`;
}
const billCsv=b=>({congress:b.congress,bill:b.bill,title:b.title,introduced:b.date,congress_url:billUrl(b),related_bill:b.companion,title_match:b.titleMatch,matched_sponsors:b.backers.length,reports:b.filings.length,report_links:b.filings.map(id=>ldaForm(id)).join(' | ')});
const billCaution='A numbered bill in a lobbying disclosure identifies a subject of lobbying. It does not say how a lobbyist wanted a member to vote or document contact with that member.';
const roleDesc='Only sponsors and cosponsors matched to the November member roster appear here. Congress.gov lists the full history.';
let wide=null,widePromise=null;
const networkText='This separate study includes Anthropic, its funders, AI safety funders and organizations they support, along with officers, PACs and lobbyists. Its records overlap with the main profiles.';
const wideWarning='Outside spending covers campaign activity by groups that received network funds, starting with the first such contribution. The records cannot trace those dollars to individual ads. These amounts are neither gifts to candidates nor amounts attributed to Anthropic.';
const netCohorts={sitting:'Study roster',former_or_other:'Former members & others',candidate:'Candidate only'};
function loadWider(){
  if(wide)return Promise.resolve(wide);
  if(widePromise)return widePromise;
  widePromise=new Promise((res,rej)=>{
    if(data.network){res();return;}
    const script=document.createElement('script');
    script.src=typeof heldFacts==='function'&&heldFacts()?.network||'./data/network.js';  // whole under an index.html kept from before
    script.onload=()=>data.network?res():rej(new Error('Missing network data'));
    script.onerror=()=>{script.remove();rej(new Error('Could not load network data'));};
    document.head.append(script);
  }).then(()=>{
    const {who,records,context}=data.network;
    const items=groupBy(records,'b');
    const all=who.map(x=>{
      const m=members.get(x.id);
      return {...x,main:m,name:m?.name||x.name,type:x.type||'sitting',party:m?.party||x.party,state:m?.state||x.state,chamber:m?.chamber||x.chamber,
        search:m?.search||norm([x.id,x.name,x.party,x.state,stateNames[x.state],x.chamber].join(' ')),items:items.get(x.id)||[]};
    });
    wide={all,people:indexBy(all),records,index:indexBy(records),context};
    return wide;
  }).catch(err=>{widePromise=null;throw err;});
  return widePromise;
}
const networkCsv=x=>({id:x.id,name:x.name,cohort:netCohorts[x.type],chamber:x.chamber,state:x.state,party:x.party,individual_usd:(x.t1/100).toFixed(2),pac_usd:(x.t2/100).toFixed(2),
  lobbyist_usd:(x.t4b/100).toFixed(2),outside_support_usd:(x.support/100).toFixed(2),outside_oppose_usd:(x.oppose/100).toFixed(2),outside_no_direction_usd:((x.t3b-x.support-x.oppose)/100).toFixed(2)});
const wideRowCsv=r=>({source_group:networkTypes[r.channel],reference:r.id,member:wide.people.get(r.b).name,member_id:r.b,date:r.date,amount_usd:(r.amount/100).toFixed(2),paid_by:r.name,payer_id:r.payerId,
  recipient:r.recipient,payee_id:r.cid,position:r.side,source_url:r.url,source_table:sourceTable(r)});
const netSub=x=>[netCohorts[x.type],x.chamber,x.party,x.state].filter(Boolean).join(' · ');
function widePage(){
  setTitle('Wider network');
  const opts={t1:'Individual contributions',t2:'PAC contributions',t4b:'Lobbyist contributions',t3b:'Outside spending',name:'Name A–Z'};
  const gathered=wide.all.filter(m=>personMatches(m,query.q)&&memberFilter(m)&&(!query.cohort||m.type===query.cohort)&&(!query.by||m[query.by]>0));
  const arr=sortList(gathered,'t1',{t1:m=>m.t1,t2:m=>m.t2,t4b:m=>m.t4b,t3b:m=>m.t3b});
  const head=sortable('Name','name','t1','namecol')+Object.entries(networkTypes).map(([key,label])=>sortable(label,key,'t1')).join('');
  const pag=pagination(arr.length);
  const rows=pag.take(arr).map(x=>`<tr ${rowLink(href('network/'+x.id))}><th scope="row">${anchor(href('network/'+x.id),`<strong>${esc(x.name)}</strong><small>${esc(netSub(x))}</small>`,'table-name')}</th>
    ${Object.entries(networkTypes).map(([k,l])=>`<td data-label="${l}" class="moneycol">${moneyCell(x[k])}</td>`).join('')}</tr>`).join('');
  return container(headline('Separate study','Wider network',networkText,[shared()])+
    info(wideWarning+' '+link('methodology','Scope and dates','textlink')+'.')+
    filterbar([filter('Search members and candidates'),select('cohort','Cohort',{'':'All cohorts',...netCohorts}),select('by','Has funding',{'':'All records',...networkTypes}),fchamber(),fstate()])+
    resultbar(arr.length,'people and candidates',(hasFilters(['q','by','house','state','cohort'])?resetLink():'')+resultOrder(opts,'t1')+exportButton('wider-network',arr,networkCsv))+
    (arr.length?table(head,rows,'directory wide-grid')+pag.html:noResults())+
    note('Coverage varies by source, from Feb 2012 to Sep 2026. Only records counted by the network study appear here. Keep this history separate from the main member totals. '+external(networkFile('members_network.csv'),'Published member table')+'.'));
}

function wideMember(x){
  if(!x)return missing('network profile','network');
  setTitle(x.name+' · Wider network');
  const selectChannel=pick(networkTypes,query.by);
  const display=x.items.filter(r=>(!selectChannel||selectChannel===r.channel)&&yearMatches(r)&&(!query.side||(query.side==='unset'?r.channel==='t3b'&&!r.side:r.side===query.side))&&matches(norm([r.id,r.name,r.recipient,r.side,r.cid,r.payerId,r.date].join(' ')),query.q));
  const arr=orderedRecords(display), pag=pagination(arr.length);
  const any=x.t3b-x.support-x.oppose;
  const dirOpts={'':'All directions',support:'Support',oppose:'Oppose',...(any?{unset:'No direction'}:{})};
  const balances=stats(['t1','t2','t4b'].map(k=>entry(networkTypes[k],x[k]?anchor(href('network/'+x.id,{by:k}),cash(x[k]),'amt-link'):cash(x[k]),narrowRange(x.items.filter(r=>r.channel===k)))));
  const spending=stats([entry('Support',x.support?link('network/'+x.id,cash(x.support),'amt-link',{by:'t3b',side:'support'}):cash(0)),
    entry('Oppose',x.oppose?link('network/'+x.id,cash(x.oppose),'amt-link',{by:'t3b',side:'oppose'}):cash(0)),entry('No direction',any?link('network/'+x.id,cash(any),'amt-link',{by:'t3b',side:'unset'}):cash(0))]);
  const head=th('Date','datecol')+th('Contributor or spender')+th('Recipient or candidate','reported')+th('Amount','moneycol');
  const rows=pag.take(arr).map(r=>`<tr ${rowLink(recordUrl(r))}><td class="datecol">${date(r.date)}</td>
    <th scope="row">${anchor(recordUrl(r),`<strong>${esc(fmtReported(r.name))}</strong><small>${esc(networkTypes[r.channel])}</small>`,'table-name')}</th>
    <td class="reported" data-label="Named recipient">${esc(fmtReported(r.recipient))}${r.channel==='t3b'?`<small>${esc(r.side?titleName(r.side):'Direction unspecified')}</small>`:''}</td>
    <td class="moneycol">${anchor(recordUrl(r),`<b>${cash(r.amount)}</b>`)}</td></tr>`).join('');
  const file='network-'+x.id.replace(':','-');
  const toolbar=filterbar([filter('Find a donor, spender or filing'),select('by','Funding type',{'':'All sources',...networkTypes}),fyear(x.items),...(x.t3b?[select('side','Spending direction',dirOpts)]:[])]);
  return container(bread([['network','Wider network'],[null,x.name]])+headline(netSub(x),x.name,networkText,
    [x.main?link('member/'+x.main.key,'Main profile','btn primary'):'',shared()])+
    career(x,true)+band('Network contributions')+balances+
    band('Outside spending',caption('Reported by spending groups'))+spending+info(wideWarning)+
    band('Network records')+
    (x.searchRecord?note('The member index also includes a search record with no amount. It contributes no dollars. '+external(networkFile('hard_money.csv'),'Source table')+'.'):'')+
    (x.items.length?toolbar+resultbar(arr.length,'of '+x.items.length+' records',(hasFilters(['q','by','side','year'])?resetLink('network/'+x.id):'')+resultOrder(sortDates,'recent')+exportButton(file,arr,wideRowCsv))+
      (arr.length?table(head,rows,'records')+pag.html:noResults('network/'+x.id)):info('The network index has no counted payment records for this person in the four categories shown.'))+
    note('Kept separate from the November roster’s main series. '+external(networkFile('members_network.csv'),'Source index')+'.'));
}

const historical=data.context.historical.map(m=>({...m,search:norm([m.id,m.name,m.party,m.state,stateNames[m.state],m.chamber].join(' '))}));
const funds=Array.from(groupBy(other.filter(t=>t.cid),'cid'),([id,items])=>{
  const name=fmtReported(items[0].recipient);
  const tally=k=>sum(items.filter(t=>t.source===k));
  return {id,name,items,super:tally('super'),nonprofit:tally('nonprofit'),search:norm([name,id,...items.map(r=>r.name)].join(' '))};
});
const fundIndex=indexBy(funds);
const fundCsv=f=>({name:f.name,committee_id:f.id,employee_receipts_at_super_pac_usd:f.super?(f.super/100).toFixed(2):'',reported_from_public_first_action_usd:f.nonprofit?(f.nonprofit/100).toFixed(2):'',reports:f.items.length,fec_profile:fecCommittee(f.id)});
// What the table covers, beside the by-category row that counts super and hybrid PACs together. Every figure and date: tools/outside_scope.py.
function fundsScope(){
  const s=data.giving.outsideScope,kinds=wordCount(s.hybrid.n,'hybrid PAC')+' and '+numberWord(s.super.n)+' super PAC with a '+cash(s.super.usd)+' gift';
  return `This table covers super PACs that reported money from people who list Anthropic as employer, dated ${longDate(s.from.slice(0,7))} to ${givDate(s.to)}, and every committee that reported money from Public First Action. It leaves out those people’s gifts to hybrid PACs. The `+
    link('ledger','table of all federal giving by category','textlink',{section:'giving'})+` counts their gifts to both kinds: ${cash(s.both)}, which is ${cash(s.more)} more than the employee receipts here, to ${count(s.committees)} committees not listed here (${kinds}).`;
}
function fundsPage(){
  setTitle('Outside committees');
  const names={super:'Employee receipts',nonprofit:'Public First Action',name:'Committee A–Z'};
  const filtered=funds.filter(f=>matches(f.search,query.q)&&(!query.type||f[query.type]));
  const arr=sortList(filtered,'super',{super:f=>f.super,nonprofit:f=>f.nonprofit});
  const head=sortable('Committee','name','super','namecol')+sortable('Employee receipts','super','super')+sortable('Public First Action','nonprofit','super');
  const rows=arr.map(f=>`<tr ${rowLink(href('fund/'+f.id))}><th scope="row">${anchor(href('fund/'+f.id),`<strong>${esc(f.name)}</strong><small>${esc(f.id)}</small>`,'table-name')}${periodDirectory.shortcut(f.id)}</th>
    <td class="moneycol" data-label="Employee receipts">${cash(f.super||null)}</td><td class="moneycol" data-label="Public First Action">${cash(f.nonprofit||null)}</td></tr>`).join('');
  return container(headline('Money  /  2025–26','Outside committees','These organizations appear in two sets of filings. One covers super PAC receipts from people listing Anthropic as employer. The other covers receipts from the nonprofit Public First Action.',[shared()])+
    note(periodDirectory.browse()+' · Open each filer’s full receipts and disbursements by period.')+
    note(fundsScope())+
    filterbar([filter('Find a committee, donor or FEC ID'),select('type','Receipt source',{'':'All committees',super:'Employee receipts',nonprofit:'Public First Action'})])+
    resultbar(arr.length,'committees',(hasFilters(['q','type'])?resetLink():'')+resultOrder(names,'super')+exportButton('outside-committees',arr,fundCsv))+
    (arr.length?table(head,rows,'directory funds-grid'):noResults())+
    note('A dash means the study has no entry for this committee in that series. These figures cannot establish the original source of money transferred by the nonprofit. '+link('analysis/public-first','Read the analysis','textlink')+'.'));
}
function fundPage(f){
  if(!f)return missing('outside committee','funds');
  setTitle(f.name);
  const field=['super','nonprofit'];
  const amounts=stats(field.map(k=>{
    const xs=f.items.filter(r=>r.source===k);
    return entry(k==='super'?'Employee receipts at a super PAC':'Reported from Public First Action',cash(f[k]||null),xs.length?wordCount(xs.length,'record')+' · '+narrowRange(xs):'No entry in this series');
  }));
  const rows=sorted(f.items,r=>r.date).map(r=>anchor(recordUrl(r),`<span><strong>${esc(fmtReported(r.name))}</strong><small>${date(r.date)} · ${r.source==='super'?'Individual contribution':'Nonprofit transfer'}</small></span><b>${cash(r.amount)}</b>`)).join('');
  return container(bread([['funds','Outside committees'],[null,f.id]])+
    headline('Outside committees  /  '+f.id,f.name,'Receipts in the study’s 2025–26 filings. This page covers the two sources below and excludes other fundraising by this committee.',[external(fecCommittee(f.id),'FEC profile','btn primary'),shared()])+
    registration(f.id,f.items,true)+amounts+federal.fundLink(f.id)+periodDirectory.entryPoint(f.id)+(f.nonprofit?info(outsideNotes.nonprofit):'')+
    band('Filed receipts',exportButton('receipts-'+f.id,f.items,otherCsv))+
    `<div class="line-list">${rows}</div>`+
    sourceLinks([link('outside','Other money','textlink'),storyLink('public-first','Why the source matters'),link('methodology','Coverage and limits','textlink')]));
}
