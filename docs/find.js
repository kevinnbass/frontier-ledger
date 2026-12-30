'use strict';
// The Data page (#/data) and the page of updates (#/updates): loaded by app.js when one of them opens (partsOf), so that no other page carries it.
const AGENT_PROMPT='Use the public records in Frontier Ledger to answer my questions. Start at https://kevinnbass.github.io/frontier-ledger/llms.txt, which has a guide for each subject and says where to fetch every table; https://kevinnbass.github.io/frontier-ledger/llms-full.txt adds what one row of each table is, and data/catalog.json what each column means and how the tables join. Give amounts and dates as the tables give them, and link the page for each record. My question:';
const recordsURL='https://kevinnbass.github.io/frontier-ledger/data/political-records.json.gz';
const downloadSize=f=>f&&f.bytes?' ('+(f.bytes/1e6).toFixed(1)+' MB)':'';
function recordsLink(){
  const label='all tables in one JSON file'+downloadSize(window.agentFiles?.political_records);
  if(window.ledgerFiles)return external(recordsURL,label);
  return '<a class="external" download="political-records.json.gz" href="./data/political-records.json.gz">'+label+icon('download',14)+'</a>';
}
function agentBlock(){
  // sizes come from data/agentfiles.js, which tools/agentdata.cjs writes from the files it makes
  const pub='https://kevinnbass.github.io/frontier-ledger/',files=window.agentFiles||{},box='white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%;margin:10px 0;padding:10px 12px;background:#f1efe8;border-radius:6px;font-size:14px;line-height:1.5';
  const size=downloadSize;
  return note('Copy this prompt into any chatbot, then add your question.')+`<pre class="agentprompt" style="${box}">${esc(AGENT_PROMPT)}</pre>`+
    `<p><button class="btn subtle small" data-action="copy-prompt">${icon('link',16)}Copy prompt</button></p>`+
    note('Or give an AI tool one file: '+external(pub+'data/frontier-ledger.sqlite.gz','all tables in one SQLite file'+size(files.sqlite))+' or '+external(pub+'data/frontier-ledger-data.zip','all tables as CSV files in one ZIP'+size(files.archive))+'. The SQLite and JSON files are packed with gzip.')+
    note('The JSON download keeps identifiers and dollar amounts as text. '+external(pub+'data/README.md','Read one amount in Python')+'.')+
    note('A coding agent can fetch and unpack the SQLite file with this command:')+`<pre class="agentprompt" style="${box}">${esc('curl -LO '+pub+'data/frontier-ledger.sqlite.gz && gunzip frontier-ledger.sqlite.gz')}</pre>`;
}
// The Data page: each module hands its tables to sheet(), which leaves a mark in the page's text. dataView reads the marks back in their order, so
// every table belongs to the heading above it, whoever adds one. The contents group the headings under the site's subjects; a heading not named
// here stands under "Other tables", and the tables of the short analyses under the subject of the analysis that shows them.
const dataHeads={elections:'Contributions|Federal gifts|Committee reports|Receipt and return checks|Money and actions|Stories told in cards|Other records|Giving by employer|Separate comparisons',
  congress:'Congress and lobbying|AI bills, statements and staff|House and Senate comparisons|Release powers',chips:'Chips and Nvidia',government:'Government',
  safety:'AI safety|Research organizations and funding',press:'State filings and public advocacy'};
const tableSearch=new Map();
const dataFile=name=>(window.ledgerFiles?briefData().base:'./')+'data/tables/'+name+'.md';
// the names of a table's columns, from its first and last row: some tables join two kinds of row
const tableColumns=t=>t.rows.held?t.rows.columns:unique([t.rows[0],t.rows.at(-1)].flatMap(r=>Object.keys(t.mapper(r,0,t.rows))));
function tableRow(t,q){
  const first=firstSentence(t.text),rest=t.text.slice(first.length).trim(),own=norm([t.title,t.text,t.name].join(' '));
  const cols=q&&!finds(own,q)?t.columns.filter(c=>norm(q).split(' ').some(w=>!finds(own,w)&&finds(norm(c),w))):[];
  return `<div class="sheet"><h3>${esc(t.title)}</h3><div class="sheet-text">${rest?`<details><summary>${esc(first)} </summary><p>${esc(rest)}</p></details>`:`<p>${esc(first)}</p>`}${cols.length?`<p class="sheet-cols">Column${cols.length>1?'s':''}: ${esc(cols.slice(0,6).join(', '))}</p>`:''}</div><span class="sheet-rows">${wordCount(t.rows.length,'row')}</span><a class="textlink" href="${esc(dataFile(t.name))}" target="_blank" rel="noopener">Columns<span class="sr-only"> of ${esc(t.title)}</span></a>${t.button}</div>`;
}
function dataView(html,sheets){
  const blocks=[],shown=new Map(),asked=new Map();let head='',own='';
  // the questions of the pages that show a table lead to it too
  for(const b of briefList())for(const t of b.tables||[b.table])if(b.question)asked.set(t.name,[...asked.get(t.name)||[],b.question,...b.ask||[]]);
  for(const b of briefList())for(const t of b.tables||[b.table])if(!shown.has(t.name))shown.set(t.name,b.subject);
  for(const [k,names] of Object.entries(briefData().rest||{}))for(const n of names)if(!shown.has(n))shown.set(n,k);
  html.split(/\0(\d+)\0/).forEach((x,i)=>{
    if(i%2===0){
      const h=[...x.matchAll(/<h2>([^<]*)<\/h2>/g)].at(-1);if(h){head=h[1].replaceAll('&amp;','&');own=Object.keys(dataHeads).find(k=>dataHeads[k].split('|').includes(head))||'';}
      if(x.trim()||!i)blocks.push({html:x,items:[]});return;
    }
    const t=sheets[x],study=head==='Tables of the short analyses';
    t.subject=study?shown.get(t.name)||'':own;t.section=study?'analyses-'+(t.subject||'other'):norm(head).replaceAll(' ','-');t.label=study?'Tables of short analyses':head;
    blocks.at(-1).items.push(t);
  });
  // a file name as it is downloaded, or ?table= (the links of #/updates), opens that one table
  const typed=query.q||'',q=typed.replace(/^capitol-ledger-|\.(csv|md)$/g,''),one=sheets.find(t=>t.name===(typed?(q===typed?'':q):query.table)),groups=[...briefSubjects(),{key:'',label:'Other tables'}];
  const text=t=>{if(!tableSearch.has(t.name)){t.columns=tableColumns(t);tableSearch.set(t.name,{columns:t.columns,text:norm([t.title,t.text,t.name,...t.columns,...asked.get(t.name)||[]].join(' '))});}const s=tableSearch.get(t.name);t.columns=s.columns;return s.text;};
  const at=sheets.find(t=>t.section===query.section),hits=one?[one]:sheets.filter(t=>finds(q?text(t):'',q&&typeof askedWords==='function'?askedWords(q):q)),keep=new Set(at&&!one?hits.filter(t=>t.section===at.section):hits),all=!q&&!at&&!one;
  const chips=groups.map(g=>{const by=groupBy(sheets.filter(t=>t.subject===g.key),'section');return by.size?`<div><h3>${esc(g.label)}</h3><div class="briefs-subjects">${[...by].map(([k,l])=>anchor(update({section:k,q:null}),`${esc(l[0].label)} <span>${count(l.length)}</span>`)).join('')}</div></div>`:'';}).join('');
  const where=at&&!one?' in '+(at.label==='Tables of short analyses'?groups.find(g=>g.key===at.subject).label+', tables of short analyses':at.label):'';
  const naming=q&&!keep.size?briefList().filter(b=>briefWhy(b,q)!==null).length:0;
  return filterbar([filter('Find a table, file or column')])+
    resultbar(keep.size,'of '+count(sheets.length)+' tables'+where,all?link('updates','What was added when','textlink'):link('data','Show all tables','textlink'))+
    (at&&!one&&hits.length>keep.size?note(link('data',wordCount(hits.length-keep.size,'more table')+' in the other sections','textlink',{q:query.q})):'')+
    (all?`<nav class="data-contents" aria-label="Tables by subject"><h2 class="sr-only">Tables by subject</h2>${chips}</nav>`:'')+
    (keep.size?'':empty('No table matches these words','Try one word, or search the whole site: people, bills, companies and analyses.',(naming?link('analysis',wordCount(naming,'analysis has','analyses have')+' these words','btn subtle',{q})+' ':'')+searchButton(q)+' '+link('data','Show all tables','btn subtle')))+
    blocks.map(b=>{const rows=b.items.filter(t=>keep.has(t));return rows.length||all?b.html+rows.map(t=>tableRow(t,q)).join(''):'';}).join('');
}
function dataPage(){
  setTitle('Download data');
  const sheets=[],sheet=(title,text,name,rows,fn=x=>x)=>{const button=exportButton(name,rows,fn);return button?'\0'+(sheets.push({title,text,name,rows,mapper:fn,button})-1)+'\0':'';};
  const seats=panels.flatMap(p=>p.seats.map(s=>({date:p.date,committee:p.id,panel:p.name,chamber:p.chamber,title:s.title,name_as_listed:s.label,source_id:s.sourceId,
    member_id:s.b,member:members.get(s.b)?.name,counted:!s.flag,reason:seatFlags[s.flag],roster:p.date===committeeDate?studyFile('data/committees/MA1-all-committees/seats.tsv',s.row):p.source})));
  const sponsorships=bills.flatMap(b=>b.backers.map(r=>({...personCsv(members.get(r.b)),...billCsv(b),role:r.role,date:r.date})));
  const reportsRows=bills.flatMap(b=>b.filings.map(uid=>({congress:b.congress,bill:b.bill,report:uid,quarter:reports[uid].quarter,posted:reports[uid].posted,form:reports[uid].form,registrant:reports[uid].registrant,
    in_house:reports[uid].internal,url:ldaForm(uid)})));
  return container(headline('Research library','Download data','Choose a CSV table below, download the ZIP with its field guide, or get '+recordsLink()+'. Use the directories to export a filtered selection.',['<button class="btn primary" data-action="all">'+icon('download',17)+'Download all · ZIP</button>',link('methodology','Methodology','btn subtle'),shared()])+
    dataView(band('Contributions',external(directoryURL(),'Printable directory','textlink'))+
    sheet('Member directory','All November seats, net amounts by source and member identifiers.','members',people,membersCsv)+
    sheet('Contribution ledger','Individual entries, returns, reported recipients and links to filings.','contributions',gifts,giftCsv)+
    sheet('Donor groups','Employee groups, AnthroPAC and lobbyist identifiers.','donors',donors,donorCsv)+
    sheet('Recipient directory','FEC committees and separately reported LD-203 payees.','recipients',recipients,payeeCsv)+
    givingSheets(sheet)+
    federal.sheets(sheet)+
    candidateDirectory.sheet(sheet)+
    pacDirectory.sheets(sheet)+
    periodDirectory.sheet(sheet)+
    returnChecks.sheets(sheet)+
    band('Congress and lobbying')+
    sheet('Panel directory','Committee totals, reach, snapshot dates and source links.','panels',panels,panelCsv)+
    sheet('Committee assignments','Listed seats with matching and exclusion reasons. Vacancies are outside this list.','seats',seats)+
    sheet('Named bills','Titles, bill numbers, Congress and related measures.','bills',bills,billCsv)+
    sheet('Sponsors and cosponsors','Matched member roles and dates.','bill-roles',sponsorships)+
    sheet('Reports by bill','Each named bill and its associated disclosure forms.','reports-by-bill',reportsRows)+
    moduleSheets(sheet)+
    band('Other records')+
    sheet('Outside committees','Super PAC receipts and transfers from Public First Action, tracked separately.','outside-committees',funds,fundCsv)+
    Object.entries(otherTypes).filter(([key])=>key!=='inaugural').map(([key,title])=>sheet(title,outsideNotes[key],key,outsideRows(key),otherCsv)).join('')+
    sheet('Company gifts to the 2025 inaugural committee','Each company’s own gift as the committee filed it, one row per line, for the companies this site follows.','inaugural-gifts',inaugural.rows,inaugCsv)+
    employersSheets(sheet)+
    band('Separate comparisons')+
    sheet('Five employers by member','Second employee count and associated PACs from January 2025. Definitions differ from the main ledger.','employer-comparison',people,employerCsv)+
    sheet('Posting outcomes','Draft study counts and published confidence intervals for each window.','posting-comparison',postExport())+
    band('Wider network')+note(networkText)+
    sheet('Member and candidate index','Each source type and outside spending direction in separate columns.','network-index',wide.all,networkCsv)+
    sheet('Counted financial records','Only rows included by the wider study’s member index.','network-records',wide.records,wideRowCsv)+
    atlasSheets(sheet)+updatesSheet(sheet)+band('Original studies')+sourceRepositories()+extraRepositoryLinks()+note('The directories draw on fixed public releases and supplementary research. '+link('methodology','Read the scope and coverage before combining records','textlink')+'.')+
    band('Use it with an AI')+agentBlock()+
    band('Credits')+licenseLinks(),sheets));
}
function bundleGuide(tables=exportData){
  return [
    'FRONTIER LEDGER','',
    'All tables in one JSON file are available separately at '+recordsURL,
    'Each row is an array of strings in column order. A blank stays empty. Read dollar amounts as exact decimals. See the field guide and Python example at https://kevinnbass.github.io/frontier-ledger/data/README.md.','',
    'Research snapshot. Roster as of '+studyDate+'. Check the website methodology for coverage, dates and qualifications.',
    'Campaign amounts are in US dollars. Other funding lists retain their stated units. Dates can be years, months or full dates in year-month-day order. Preserve identifiers as text when importing these UTF-8 files.',
    'In the campaign summary a zero indicates no positive net amount. A blank congressional panel total means no usable matched roster. An unavailable filing period has blank amounts.',
    '',
    'How to join the tables',
    ...federal.guide,
    ...candidateDirectory.guide,
    ...pacDirectory.guide,
    ...spending.guide,
    ...periodDirectory.guide(),
    ...returnChecks.guide(),
    '• Match contributions to members by bioguide, to donors by donor_key and to recipients by recipient_key. Use record_key to identify an entry. Multiple allocations can share a filing or transaction.',
    '• Sum amount_usd, including negative adjustments, by bioguide and source. Keep employees, AnthroPAC and lobbyists separate. A routed gift can include amounts for party organizations.',
    '• LD-203 entries can have a shared item identifier. The net column amount_usd already includes partial refunds. Use the supporting filing fields to inspect the campaign line. The original amount can repeat across shares.',
    '• Use seats.committee with panels.code and seats.member_id with members.bioguide. Only seats marked counted=true enter the published panel totals. A member may serve on several panels. Panel totals belong to members and overlap.',
    '• Match roles and lobbying reports to bills on both congress and bill. Report links document disclosure of an issue. They do not establish an official position or explain a vote.',
    '• Separate payments, announcements, outside committee receipts and spending. Some describe different steps in a single flow of money.',
    '• The employer comparison has its own period and counting rules. The posting comparison is a draft study with a separate sample. Neither replaces the main contribution ledger.',
    '• Match network-records.member_id with network-index.id. Direction matters for outside spending. The wider study overlaps the main ledger and covers a different period.',
    '',
    ...publicGuide(),
    ...govGuide(),
    ...safeGuide(),
    ...prsGuide(),
    ...atlasGuide(),
    'Chip licence terms',
    ...Object.entries(chipData.licenceTerms).map(([name,source])=>'• '+name+' — '+source.note),'',
    'Research releases',studyRoot+'/tree/'+sources.study,networkRoot+'/tree/'+sources.pack,
    'The site also incorporates supplementary committee, lobbying, filing and bill records described in Methodology.',
    '','Included tables',...tables.map(t=>csvName(t.name)+'  '+wordCount(t.rows.length,'row')),''
  ].join('\r\n');
}
// Use ZIP's stored format so the same download works offline and without a library.
function zipTables(tables=exportData){
  const encode=s=>new TextEncoder().encode(s);
  const crc=new Uint32Array(256);
  for(let i=0;i<256;i++){
    let r=i;
    for(let n=0;n<8;n++)r=(r>>>1)^((r&1)?0xedb88320:0);
    crc[i]=r;
  }
  const body=[],central=[];
  let size=0,directorySize=0;
  const append=(name,value)=>{
    const file=encode(name),bytes=encode(value);
    let r=-1;
    for(const byte of bytes)r=crc[(r^byte)&255]^(r>>>8);
    const header=new DataView(new ArrayBuffer(30));
    header.setUint32(0,0x04034b50,true);
    header.setUint16(4,20,true);
    header.setUint16(6,0x800,true);
    header.setUint16(12,((2026-1980)<<9)|(12<<5)|14,true);
    header.setUint32(14,~r,true);
    header.setUint32(18,bytes.length,true);
    header.setUint32(22,bytes.length,true);
    header.setUint16(26,file.length,true);
    const directory=new DataView(new ArrayBuffer(46));
    directory.setUint32(0,0x02014b50,true);
    directory.setUint16(4,20,true);
    new Uint8Array(directory.buffer,6,26).set(new Uint8Array(header.buffer,4));
    directory.setUint32(42,size,true);
    body.push(header,file,bytes);
    central.push(directory,file);
    size+=30+file.length+bytes.length;
    directorySize+=46+file.length;
  };
  append('README.txt',bundleGuide(tables));
  for(const t of tables)append(csvName(t.name),csvString(t.rows,t.mapper));
  const end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,central.length/2,true);
  end.setUint16(10,central.length/2,true);
  end.setUint32(12,directorySize,true);
  end.setUint32(16,size,true);
  return new Blob([...body,...central,end],{type:'application/zip'});
}
// Statements that were wrong after they were public (tools/briefs/site-corrections.tsv, in data/updates.js), newest first, on #/updates and as a table
const correctionTitle=r=>(briefList().find(b=>'analysis/'+b.slug+'.html'===r.page)||{}).headline||r.title||r.page;
function correctionLink(r){
  const slug=r.page.match(/^analysis\/([a-z0-9-]+)\.html$/);
  if(r.page.startsWith('#/')||slug)return `<a class="textlink" href="${esc(slug?'#/analysis/'+slug[1]:r.page)}">${esc(correctionTitle(r))}</a>`;
  return external((window.ledgerFiles?briefData().base:'./')+r.page,correctionTitle(r),'textlink');
}
function correctionsBlock(){
  const all=data.corrections||[],n=all.length;if(!n)return '';
  const days=unique(all.map(r=>r.date));
  return `<section class="corrections" id="corrections">${band('Corrections',link('data','Table','textlink',{table:'site-corrections'}))}`+
    note(`${wordCount(n,'statement')} on this site ${n===1?'was':'were'} wrong or left out something that mattered when published, and ${n===1?'has':'have'} been corrected. Each entry gives the old words, the new words, the reason and a source. Numbers that moved because new filings came in are not corrections; each page names the day of its records.`)+
    days.map(d=>{const rows=all.filter(r=>r.date===d);
      return `<details><summary>${d?longDate(d):'Newest update'}: ${wordCount(rows.length,'correction')}</summary>${rows.map(r=>`<article class="correction"><h3>${correctionLink(r)}</h3>${fieldList([['It said',r.said],['It says now',r.now],['Why',r.why],['Source',external(r.source,new URL(r.source).hostname.replace(/^www\./,'')),true],['First published',longDate(r.first)]])}</article>`).join('')}</details>`;}).join('')+'</section>';
}
const correctionsSheet=sheet=>(data.corrections||[]).length?sheet('Corrections','One statement on this site that was wrong after it was published, with the words that replaced it and the reason.','site-corrections',data.corrections,
  r=>({date_corrected:r.date,page_title:correctionTitle(r),page_address:'https://kevinnbass.github.io/frontier-ledger/'+r.page,what_it_said:r.said,what_it_says_now:r.now,why:r.why,source:r.source,first_published:r.first})):'';
// #/updates: what was added when, from data/updates.js (tools/updates.cjs); and the table of the same days
function updatesPage(){
  setTitle('What was added when');
  const file=(name,label)=>external((window.ledgerFiles?briefData().base:'./')+name,label,'textlink');
  return container(headline('Updates','What was added when','Every short analysis and every table, under the update that first published it. Days are US Central time. The first update is the day the tables became plain files; some of them stood on the site before.',[file('updates.xml','Feed of new analyses'),file('updates.html','This page without scripts')])+correctionsBlock()+
    data.updates.map((u,i)=>{const pages=briefList().filter(b=>b.update===u.update);
      return `<section class="update">${band(u.day?longDate(u.day):'Newest update',`<span class="briefs-count">Update ${u.update}</span>`)}`+
        (pages.length?`<h3>${wordCount(pages.length,'new analysis','new analyses')}</h3><ul>${pages.map(b=>`<li>${link('analysis/'+b.slug,b.headline)}</li>`).join('')}</ul>`:'')+
        (u.tables.length?`<details${i||pages.length?'':' open'}><summary>${wordCount(u.tables.length,'new table')}</summary><ul>${u.tables.map(([name,title])=>`<li>${link('data',title,'',{table:name})}</li>`).join('')}</ul></details>`:'')+'</section>';}).join(''));
}
const updatesSheet=sheet=>briefList().length?band('About this site')+sheet('Short analyses by update','Each short analysis page, with its subject and the update and day that first published it.','site-updates',briefList(),
  b=>({page_key:b.slug,headline:b.headline,subject:(briefSubject(b)||{}).label,side:b.set==='both'?'both':scopes[b.set].label,update:b.update,first_published:(briefData().days||{})[b.update]||'',address:briefData().base+b.page}))+correctionsSheet(sheet):'';
