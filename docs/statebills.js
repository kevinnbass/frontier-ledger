'use strict';
// State bills: the measures of the states, the District, Puerto Rico and Guam, and of cities and counties, on AI. Three views: the list
// (#/state-bills), one state (#/state-bills/CA) and one measure (#/state-bill/<key>). The two data files are large. They load when one of
// these pages (or the Data page) asks for them, never before. Every number is computed from the rows.
const stateBills=(()=>{
  const index=()=>data.main.stateBills||{pin:'',measures:0,edition:''};
  const listReady=()=>data.statebills?.pin===index().pin, detailReady=()=>data.statebilldetails?.pin===index().pin;
  const owns=p=>p==='state-bills'||p==='state-bill';
  const ready=p=>p==='state-bill'?listReady()&&detailReady():listReady();
  const loading=new Map();
  function fetchLayer(file,ok){
    if(ok())return Promise.resolve();
    if(loading.has(file))return loading.get(file);
    const job=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      const fail=()=>{script.remove();reject(new Error('State bills unavailable'));};
      script.src='./data/'+file+'.js';script.onload=()=>ok()?resolve():fail();script.onerror=fail;
      document.head.append(script);
    }).finally(()=>loading.delete(file));
    loading.set(file,job);
    return job;
  }
  const load=p=>Promise.all([fetchLayer('statebills',listReady),...(p==='state-bill'?[fetchLayer('statebilldetails',detailReady)]:[])]);

  // Names that acts give themselves in their text and not in their title
  const known=[['ny-20252026-S6953','Responsible AI Safety and Education Act (RAISE Act)','New York S 6953'],['ca-20252026-SB53','Transparency in Frontier Artificial Intelligence Act','California SB 53'],
    ['tx-2025-HB149','Texas Responsible Artificial Intelligence Governance Act','Texas HB 149']];

  // ---------- the rows ----------
  let store=null;
  const split=s=>s?s.split('; '):[];
  const codes=Object.fromEntries(Object.entries(stateNames).map(([k,v])=>[v,k]));
  const codeOf=state=>codes[state]||({'District of Columbia':'DC','Puerto Rico':'PR',Guam:'GU'})[state]||'';
  // SB53 as the legislature prints it: SB 53. A number of a city or county stays as it is.
  const numberOf=r=>r.kind==='Bill'||r.kind==='Resolution'?r.number.replace(/^([A-Z]+)(?=\d)/,'$1 '):r.number;
  // Laws and measures that can still move come first, then drafts, rules and resolutions, then what died.
  const moving=['Introduced','In committee','Out of committee','Passed one chamber','Passed both chambers','Proposed'], died=['Did not pass','Left in committee','Vetoed','Replaced by another bill','Sent to a study','Withdrawn or rescinded','Placed on file','Carried over to the next year','Other',''];
  // A measure without an action for two years is not called moving, even if no record says that it died
  const canMove=r=>moving.includes(r.status)&&r.last_action_date>=String(+index().edition.slice(0,4)-1);
  const groupOf=r=>r.status==='Became law'||r.status==='Became local law'||canMove(r)?0:died.includes(r.status)||moving.includes(r.status)?2:1;
  function all(){
    if(store)return store;
    const cols=data.statebills.columns, n=(cols[0][2]||cols[0][1]).length;
    const rows=Array.from({length:n},(_,i)=>Object.fromEntries(cols.map(([name,values,at])=>[name,at?values[at[i]]:values[i]])));
    for(const r of rows){
      r.code=codeOf(r.state);r.day=r.status_date||r.last_action_date;r.year=r.day.slice(0,4);r.group=groupOf(r);r.subjectList=split(r.subjects);
      r.search=norm([r.measure_key,r.number,numberOf(r),r.docket_number,r.title,r.state,r.place,r.first_sponsor,r.subjects,r.law_number,r.kind,r.session,...known.filter(k=>k[0]===r.measure_key).map(k=>k[1])].join(' '));
    }
    const reasons=new Map(data.statebills.reasons.map(x=>[x.reason_id,x.reason]));
    store={rows,byKey:new Map([...rows.filter(r=>r.docket_number).map(r=>[r.measure_key.replace(/[^-]+$/,r.docket_number),r]),...rows.map(r=>[r.measure_key,r])]),reasons,coverage:data.statebills.coverage,states:sorted(unique(rows.map(r=>r.state))),columns:cols.map(c=>c[0])};
    return store;
  }
  const csv=r=>Object.fromEntries(all().columns.map(c=>[c,r[c]]));
  const readDay=()=>longDate(index().edition);
  // The key of a special session without a number holds a question mark, which would end the path of an address
  const pathOf=r=>'state-bill/'+r.measure_key.replaceAll('?','%3F');
  const to=(r,label)=>link(pathOf(r),label||numberOf(r),'textlink');
  // A measure listed in two years of one legislature counts once; two bills with the same text in both chambers count twice.
  const once=rows=>new Set(rows.map(r=>r.counted_as)).size;
  const narrow=r=>r.broad_act!=='yes';
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const placeOf=r=>r.kind==='Local measure'?r.place+', '+r.state:r.state;
  // A day never stands alone: it is the day of the status itself (vetoed on, became law on) or the day of the last action, and says which.
  const onDay=(r,words)=>(r.status==='In effect'?'since ':r.status_date.length<10?'in ':'on ')+words(r.status_date);
  const statusNote=r=>[[r.status_date?onDay(r,date):r.last_action_date?'last action on '+date(r.last_action_date):'',r.law_number].filter(Boolean).join(' · '),r.session_ended?'session ended '+date(r.session_ended):''].filter(Boolean);
  const finalWords={yes:'yes','yes, in an earlier text':'yes, in the last text we could open',no:'no, taken out','only older law on AI':'only older law on AI, printed again','cannot be told':'cannot be told','a related tool, AI not named':'a related tool, AI is not named','AI only as background':'AI only as background','no text read names AI':'no text we read names AI','not yet read':'not yet read'};
  const finalText=r=>r.ai_part_in_final_text?'AI part in the final text: '+finalWords[r.ai_part_in_final_text]:'';
  const statusWords={'In committee':'It waits in a committee. This can be a committee of the second chamber, after the first has passed the bill.','Passed one chamber':'One chamber has passed it, and the record names no committee of the other yet.','Out of committee':'Its committee is done with it. It waits for the floor, or a committee of both chambers settles its text.','Did not pass':'It was voted down, or time ran out before it passed.','Left in committee':'The committee did not move it forward. The session it was carried over to has not ended, so it is not listed as “Did not pass”.','Sent to a study':'The committee sent it to a study instead of moving it forward.','Replaced by another bill':'The legislature went on with another bill in its place.',
    'Draft, not introduced':'A draft at the legislature’s drafting office. No member has introduced it.','Carried over to the next year':'The same bill goes on in the second year of the legislature.'};
  // Who spoke or lobbied, in words. An empty cell says why it is empty: read whole, read in part, or not printed.
  const names=(k,w)=>wordCount(k,'organization')+' '+w;
  const onFile=r=>[...[['organizations_for','for'],['organizations_against','against'],['organizations_other','with no plain side']].filter(([k])=>Number(r[k])).map(([k,w])=>names(+r[k],w)),
    ...(Number(r.testimony)?[wordCount(+r.testimony,'witness entry','witness entries')]:[]),...(Number(r.lobbying_organizations)?[wordCount(+r.lobbying_organizations,'lobbying client')]:[])];
  const nothing=r=>{const a=[r.positions_answer,r.testimony_answer,r.lobbying_answer];
    return a.every(x=>x==='none found')?'Nobody on record':a.some(x=>x.startsWith('not public'))?'Not public yet':a.includes('none found')?'Nobody in the records we could read':'No record we could read';};

  const sorts={live:'Laws and moving bills first',newest:'Newest first',oldest:'Oldest first',number:'State and number',positions:'Most organizations for or against',lobbying:'Most organizations lobbying'};
  const plus=(r,...k)=>k.reduce((n,x)=>n+Number(r[x]||0),0);
  const latest=(a,b)=>a.day<b.day?1:a.day>b.day?-1:0;
  const order={live:(a,b)=>a.group-b.group||latest(a,b),newest:latest,oldest:(a,b)=>(a.day||'9')<(b.day||'9')?-1:a.day===b.day?0:1,
    number:(a,b)=>sortText(a.state,b.state)||sortText(a.number,b.number)||sortText(a.session_year,b.session_year),
    positions:(a,b)=>plus(b,'organizations_for','organizations_against')-plus(a,'organizations_for','organizations_against'),lobbying:(a,b)=>plus(b,'lobbying_organizations')-plus(a,'lobbying_organizations')};
  const options=(rows,first,key)=>({'':first,...Object.fromEntries(sorted(unique(rows.flatMap(key).filter(Boolean))).map(v=>[v,cap(v)]))});
  // SB 53, S.B. 53 and sb53 are one number; New York prints a letter after it for a later version
  const numberIn=q=>{const m=/^\s*([a-z][a-z. ]{0,6}?)[ .]*0*(\d+)([a-z]?)\s*$/i.exec(q||'');return m?[m[1].replace(/[^a-z]/gi,'').toUpperCase()+m[2],m[3].toUpperCase()]:null;};
  const bare=r=>r.number.replace(/[^A-Za-z0-9]/g,'').replace(/^([A-Z]+)0+/,'$1').toUpperCase();
  const isNumber=(r,n)=>!!n&&(bare(r)===n[0]+n[1]||r.docket_number===n[0]||(!n[1]||r.state==='New York')&&bare(r)===n[0]);
  const fields=['q','state','subject','status','year','kind','broad'];
  // One list for the page of all places and for the page of one state
  function listing(pool,path,own){
    const S=all(), has=(k,v)=>Object.hasOwn(k,query[v]||'')?query[v]||'':'';
    const subjects=options(pool,'All subjects',r=>r.subjectList), statuses={'':'Any status',moving:'Still moving',...options(pool,'Any status',r=>[r.status])}, kinds=options(pool,'Bills, rules and orders',r=>[r.kind]);
    const years={'':'Any year',...Object.fromEntries(unique(pool.map(r=>r.year).filter(Boolean)).sort().reverse().map(y=>[y,y]))};
    const places={'':'All places',...Object.fromEntries(S.states.map(s=>[codeOf(s),s]))}, broad={'':'With broad acts',no:'Without broad acts',yes:'Broad acts only'};
    const at={state:own?'':has(places,'state'),subject:has(subjects,'subject'),status:has(statuses,'status'),year:has(years,'year'),kind:has(kinds,'kind'),broad:has(broad,'broad')};
    const num=numberIn(query.q), asked=num?num[0].replace(/^([A-Z]+)/,'$1 '):query.q, by=pick(sorts,query.sort,'live'), ranks=by==='positions'||by==='lobbying', noBroad=ranks&&at.broad!=='yes';
    const rows=pool.filter(r=>(!at.state||r.code===at.state)&&(!at.subject||r.subjectList.includes(at.subject))&&(!at.status||(at.status==='moving'?canMove(r):r.status===at.status))&&(!at.year||r.year===at.year)&&
      (!at.kind||r.kind===at.kind)&&(!at.broad||(at.broad==='yes')===(r.broad_act==='yes'))&&(!noBroad||narrow(r))&&(isNumber(r,num)||matches(r.search,asked)));
    const arr=rows.slice().sort((a,b)=>isNumber(b,num)-isNumber(a,num)||order[by](a,b)||sortText(a.measure_key,b.measure_key)), pag=pagination(arr.length);
    const head=th('Measure','namecol')+th('Status','status')+th('First sponsor','sponsor')+th('Subjects')+th('Who spoke or lobbied');
    const body=pag.take(arr).map(r=>`<tr data-row="${esc(r.measure_key)}" ${rowLink(href(pathOf(r)))}><th scope="row">${anchor(href(pathOf(r)),
        `<small>${esc([placeOf(r),numberOf(r)+(r.docket_number?' (filed as '+r.docket_number.replace(/^([A-Z]+)/,'$1 ')+')':''),r.kind==='Bill'?'':r.kind,r.broad_act==='yes'?'Broad act':''].filter(Boolean).join(' · '))}</small><strong>${esc(clip(r.title,170))}</strong>`,'table-name')}</th>
      <td data-label="Status" class="status">${esc(r.status||'Cannot be told')}${statusNote(r).map(x=>`<small>${esc(x)}</small>`).join('')}${finalText(r)?`<small>${esc(finalText(r))}</small>`:''}</td>
      <td data-label="First sponsor" class="sponsor">${esc(r.first_sponsor||'None printed')}${+r.sponsors>1?`<small>and ${count(+r.sponsors-1)} more</small>`:''}</td>
      <td data-label="Subjects" class="sponsor">${esc(r.subjectList.slice(0,3).map((s,i)=>i?s:cap(s)).join('; ')||(r.subjects_reason_id?'Cannot be told':'None of the list'))}${r.subjectList.length>3?`<small>and ${r.subjectList.length-3} more</small>`:''}</td>
      <td data-label="Who spoke or lobbied" class="sponsor">${onFile(r).map(esc).join('<br>')||`<span class="muted">${esc(nothing(r))}</span>`}</td></tr>`).join('');
    const used=hasFilters(fields), law=at.status==='Became law', still=rows.filter(r=>/^yes/.test(r.ai_part_in_final_text)).length, wide=rows.filter(r=>!narrow(r)).length;
    return filterbar([filter('Number, title, sponsor or subject'),...(own?[]:[select('state','State',places,at.state)]),select('subject','Subject',subjects,at.subject),select('status','Status',statuses,at.status),
        select('year','Year',years,at.year),select('kind','Kind',kinds,at.kind),select('broad','Broad acts',broad,at.broad)])+
      (at.state?info(esc(places[at.state])+': '+link('state-bills/'+at.state,'its numbers and what the state prints','textlink')+'.'):'')+
      (law?info('“Became law” says that the bill passed. '+(rows.length?'For '+esc(count(still))+' of the '+esc(count(rows.length))+' shown here, the last text we could open still has a part on AI.':'')+(wide?' '+cap(wordCount(wide,'budget or other broad act is','budgets and other broad acts are'))+' among them.':'')):'')+
      (at.status==='moving'?info('Not yet decided on the day we read the record, with an action since January '+(+index().edition.slice(0,4)-1)+'.'):'')+(noBroad?info('Broad acts, such as budgets, are left out of this order: most groups that named them cared about something else.'):'')+
      resultbar(arr.length,'of '+wordCount(pool.length,'measure'),(used?resetLink(path):'')+resultOrder(sorts,'live')+exportButton('state-ai-measures',arr,csv))+
      (arr.length?table(head,body,'directory laws-table state-bills')+pag.html:noResults(path));
  }
  const countRule='A bill listed in both years of one legislature is one line for each year. A Massachusetts bill filed under a docket number and then given a bill number is one line. Two bills with the same text in both chambers are two bills. A broad act, such as a budget, has only a passage on AI.';
  const differ='States differ in how many bills they take in and in what they print, so these numbers do not rank them.';
  function listPage(){
    const S=all(), one=k=>S.rows.filter(k).length, local=one(r=>r.kind==='Local measure'), legislatures=one(r=>r.kind==='Bill'||r.kind==='Resolution');
    const each=S.states.map(s=>{const n=one(r=>r.state===s);return anchor(href('state-bills/'+codeOf(s)),`<span><strong>${esc(s)}</strong><small>${esc(wordCount(n,'measure'))}</small></span>${icon('next',16)}`);});
    if(query.view==='states'){
      setTitle('State bills on AI, by state');
      return container(bread([['state-bills','State bills'],[null,'By state']])+headline('States  /  State bills','AI bills, state by state','Choose a state to see its bills, where they stand and what it prints about them.',[shared()])+`<div class="line-list">${each.join('')}</div>`+note(differ));
    }
    setTitle('State bills on AI');
    const ways=`<p class="state-ways">${link('state-bills','Became law','textlink',{status:'Became law'})} · ${link('state-bills','Still moving','textlink',{status:'moving'})} · ${link('state-bills','By state','textlink',{view:'states'})}</p>`;
    return container(headline('States  /  State bills','State bills on AI',
        `Search ${esc(count(S.rows.length))} state and local measures on artificial intelligence: ${esc(count(legislatures))} bills and resolutions, ${esc(count(S.rows.length-legislatures-local))} state agency rules and governors’ orders, and ${esc(count(local))} measures of cities and counties. ${esc(count(one(r=>r.broad_act==='yes')))} of them are budgets and other broad acts with only a passage on AI, ${esc(count(one(r=>r.status==='Draft, not introduced')))} are drafts that no member has introduced, and ${esc(count(one(r=>r.about==='chip exports')))} are only about chip exports.`,[shared()])+
      ways+listing(S.rows,'state-bills',false)+note('“Still moving” and “In committee” say where a bill stood when its record was read, for nearly every bill between '+readSpan()+'. A bill still waiting when its legislature ends goes no further. '+countRule+' '+differ+' '+link('data','Download the whole table','textlink')+'.')+
      details('One page for each state',`<div class="line-list">${each.join('')}</div>`,false)+how());
  }
  const readSpan=()=>{const d=all().rows.map(r=>r.read_on).filter(x=>x>=index().edition.slice(0,7)).sort();return longDate(d[0])+' and '+longDate(d.at(-1));};
  const how=()=>details('How the list was made',prose(
    'In the list: measures that name artificial intelligence, or a use of it such as chatbots, deepfakes or automated decisions, in their title, subject line or summary, and others whose text was found to be about it.',
    'Not in the list: most bills that name AI only somewhere in their text. A search of the texts in Open States found '+count(data.statebills.text_only)+' such state bills that are not here.',
    'It was put together from the legislatures’ own records, Open States (a public domain collection of state legislative data) and the bill tables of the National Conference of State Legislatures. Measures of cities and counties come from the places that publish their files in a form a program can read, so that part is far from complete.',
    'This is the edition of '+readDay()+'. Nearly every status was read between '+readSpan()+'; the page of a bill gives its day.',
    'A bill that was vetoed or became law has the day on which that happened, where the record prints one. So has a resolution that was adopted, an order that was issued and a rule that took effect. Every other day is that of the last action. The years and the order by date go by these days.',
    'The status follows the last step in the record. A bill that one chamber passed and that then went to a committee of the other counts as “In committee”, and as “Out of committee” once that committee has reported it.',
    '“Did not pass” means that the bill was voted down, that its committee did not act in time, or that its session ended. A bill whose twin became law can stand here as “Did not pass” or “Replaced by another bill”; its page names the other bill where the record does.',
    'Subjects were given by two readers who did not see each other’s work. A third settled the differences.',
    'Organizations for and against are those a committee list, a hearing record, a lobbying register or their own letter prints. Naming a bill in a lobbying report is not a position. The count is of organizations: spellings of one name are joined where a register, a document or the spelling shows that they are one. Others stand apart, so a count can still be a little high. Private persons are counted and not named.'));

  // ---------- one state ----------
  const recordName={testimony:'Who testified',positions:'Who was for and against',lobbying:'Who lobbied on it'};
  // Addresses inside a sentence of the source become links
  const linked=text=>esc(text).replace(/https?:\/\/[^\s<]+?(?=[.,;)]?(?:\s|$))/g,u=>`<a class="textlink" href="${u}" target="_blank" rel="noopener noreferrer">${esc(new URL(u.replaceAll('&amp;','&')).host)}</a>`);
  // the plain page of a state (tools/state_pages.py). Guam has none, and the one-file copy of the site does not hold them.
  const plainURL=state=>!state||state==='Guam'||window.ledgerDirectory?'':'./states/'+codeOf(state).toLowerCase()+'.html';
  const plainLink=state=>plainURL(state)?note(`<a class="textlink" href="${plainURL(state)}">${esc(state)} and AI on one plain page</a>: laws, bills, vetoes, lobbying, company money, data centers and its members of Congress.`):'';
  function statePage(code){
    const S=all(), state=S.states.find(s=>codeOf(s)===code);
    if(!state)return missing('state','state-bills');
    setTitle(state+' · State bills on AI');
    const rows=S.rows.filter(r=>r.state===state), own=rows.filter(r=>r.kind==='Bill'||r.kind==='Resolution'), about=own.filter(narrow), broad=own.length-about.length;
    const n=k=>rows.filter(r=>r.kind===k).length, part=(r,k)=>r.status===k;
    const years=unique(own.map(r=>r.session)).length;
    const tally=[...groupBy(about.flatMap(r=>r.subjectList.map(s=>({s,k:r.counted_as}))),'s')].map(([s,list])=>({name:cap(s),key:s,n:new Set(list.map(x=>x.k)).size}));
    const top=descending(tally,x=>x.n).slice(0,8);
    const law=own.filter(r=>r.status==='Became law'), still=law.filter(r=>/^yes/.test(r.ai_part_in_final_text)).length, lawBroad=law.filter(r=>!narrow(r)).length;
    const steps=[...groupBy(own,'status')].map(([s,list])=>({name:s||'Cannot be told',n:list.length})).sort((a,b)=>b.n-a.n);
    const records=S.coverage.filter(r=>r.state===state);
    const body=records.map(r=>`<tr><th scope="row">${esc(recordName[r.record])}</th><td data-label="By bill">${esc(cap(r.answer))}</td><td data-label="What is printed">${linked(r.what_is_printed)}</td>
      <td data-label="Found for">${esc(r.found)} of ${esc(r.bills_and_resolutions)}</td></tr>`).join('');
    return container(bread([['state-bills','State bills'],[null,state]])+headline('States  /  State bills',state,
        `${esc(wordCount(own.length,'bill or resolution','bills and resolutions'))} on AI from ${esc(wordCount(years,'session'))}`+(broad?`, ${esc(String(broad))} of them ${broad===1?'a broad act':'broad acts'} with a passage on it`:'')+`. Edition of ${esc(readDay())}.`,[shared()])+
      plainLink(state)+
      stats([entry('Bills',count(n('Bill'))),entry('Resolutions',count(n('Resolution'))),entry('State rules and orders',count(n('State agency rule')+n('Governor’s order'))),entry('City and county measures',count(n('Local measure')))])+
      `<div class="split equal">${top.length?`<section>${band('What they are about')}${indBars(top.map(x=>({name:x.name,n:x.n,text:count(x.n),url:href('state-bills/'+code,{subject:x.key})})),'Subjects of the bills and resolutions')}${caption('Broad acts left out. A bill can have several subjects. '+(once(about)<about.length?'A bill listed in two years counts once.':'Bills with the same text in both chambers count twice.'))}</section>`:''}
      <section>${band('Where they stand')}${indBars(steps.map(x=>({name:x.name,n:x.n,text:count(x.n),url:x.name==='Cannot be told'?'':href('state-bills/'+code,{status:x.name})})),'Status of the bills and resolutions')}${law.length?caption('“Became law” says that the bill passed. '+(still===law.length?(law.length===1?'It still has':'All '+count(law.length)+' still have'):count(still)+' of the '+count(law.length)+' still '+(still===1?'has':'have'))+' a part on AI in the last text we could open.'+(lawBroad?' '+cap(wordCount(lawBroad,'broad act is','broad acts are'))+' among them.':'')):''}</section></div>`+
      band('What the state prints',caption('For its '+wordCount(own.length,'bill or resolution','bills and resolutions')))+table(th('Record')+th('By bill')+th('What is printed')+th('Found for'),body,'directory brief-table')+
      note('A record that could not be read is not a “no”. Compare two states only with this table beside both.')+
      band('All measures of '+state)+listing(rows,'state-bills/'+code,true)+note(countRule)+how());
  }

  // ---------- one measure ----------
  const sideNames={support:'For','support if amended':'For, if amended',oppose:'Against','oppose unless amended':'Against, unless amended',neutral:'Neutral',other:'Comment, no plain side'};
  const joinedNote='One line an organization, with its latest record and one of its names as printed. Spellings are joined where a register, a document or the spelling shows one body.';
  const lobbyRule='A lobbying report that names a bill does not say whether the client was for or against it.';
  function billPage(path){
    const key=path.replaceAll('%3F','?'), S=all(), r=S.byKey.get(key);
    if(!r)return missing('bill','state-bills');
    setTitle(numberOf(r)+' · '+placeOf(r)+' · '+clip(r.title,80));
    const D=data.statebilldetails, w=i=>D.words[i], d=D.rows[key]||{}, broad=r.broad_act==='yes';
    const sponsors=(d.s||[]).map(([n,role])=>[w(n),w(role)]), names=role=>sponsors.filter(s=>s[1]===role).map(s=>s[0]);
    const rowsOf=(d.p||[]).map(([o,s,a,day,rec,url])=>({organization:w(o),side:w(s),as_printed:w(a),day:w(day),record:w(rec),url:w(url)}));
    const clients=(d.c||[]).map(([n])=>w(n)), texts=(d.t||[]).map(([v,day,url])=>({version:w(v),day:w(day),url:w(url)}));
    const why=id=>id?linked(S.reasons.get(id)):'';
    const went=r.status==='Sent to a study'?'The study order is':'The legislature went on with';
    const partners=(list,text)=>split(list).map(k=>S.byKey.get(k)).filter(Boolean).map(x=>`${esc(text)} ${to(x,(x.state===r.state?'':x.state+' ')+numberOf(x)+(x.session===r.session?'':', '+x.session))}: ${esc((x.status||'status not known').toLowerCase())}.`);
    const pairs=[...partners(r.twins,'The same text also stands as'),...partners(r.carried_over,'The same bill is also listed as'),...partners(split(r.went_on_with).filter(k=>!split(r.twins).includes(k)).join('; '),went),...split(r.went_on_with_number).map(n=>esc(went+' '+n.replace(/^([A-Z]+)/,'$1 ')+', which is not in this list.'))];
    const opens={'its page':'Official page','its text':'Official text','a list or record that names it':'Official record'}[r.address_opens];
    const unknown=(id,answer)=>answer==='none found'?'None is on file. The source was read whole.':answer.startsWith('not public')?'Nothing is public yet. '+why(id):why(id);
    const partly=(id,answer)=>answer==='partly'?note('This may not be all. '+why(id)):'';
    const sides=Object.fromEntries(Object.entries(sideNames).filter(([k])=>rowsOf.some(x=>x.side===k))), side=pick(sides,query.side);
    const shown=rowsOf.filter(x=>(!side||x.side===side)&&matches(norm(x.organization+' '+sideNames[x.side]+' '+x.as_printed),query.q)), pag=pagination(shown.length,20);
    const lines=pag.take(shown).map(x=>`<tr><th scope="row">${esc(x.organization)}</th><td data-label="Side">${esc(sideNames[x.side])}</td><td data-label="As printed">${x.as_printed?'“'+esc(x.as_printed)+'”':'<span class="muted">Not a single phrase</span>'}</td>
      <td data-label="Day" class="brief-date">${x.day?date(x.day):'Not printed'}</td><td data-label="Record">${x.url?external(x.url,x.record,'textlink'):r.official_url?external(r.official_url,x.record+', on the bill’s page','textlink'):esc(x.record)}</td></tr>`).join('');
    const unnamed=+r.positions_not_named?' '+cap(wordCount(+r.positions_not_named,'more entry is from a private person or names','more entries are from private persons or name'))+' no organization. They are counted here, not named.':'';
    const positions=broad?note('This act covers many subjects. Most of what organizations said and lobbied on concerns the rest of it, so their names are left out here.')
      :rowsOf.length?(rowsOf.length>8?filterbar([filter('Find an organization'),select('side','Side',{'':'Every side',...sides},side)]):'')+
        resultbar(shown.length,'of '+wordCount(rowsOf.length,'line'),(hasFilters(['q','side'])?resetLink(pathOf(r)):'')+exportButton('positions-'+key,shown,x=>({measure_key:key,number:r.number,state:r.state,...x,url:x.url||r.official_url})))+
        (shown.length?table(th('Name as printed','namecol')+th('Side')+th('As printed')+th('Day','brief-date')+th('Record'),lines,'directory brief-table')+pag.html:noResults(pathOf(r)))+
        note(esc(wordCount(+r.organizations,'organization'))+'. '+joinedNote+unnamed)+partly(r.positions_reason_id,r.positions_answer)
      :+r.positions_not_named?note(unnamed.trim())+partly(r.positions_reason_id,r.positions_answer):note(unknown(r.positions_reason_id,r.positions_answer));
    const lob=Number(r.lobbying_organizations||0), known=clients.length&&clients.length<=25;
    const lobbying=broad?'':band('Lobbying')+(lob?note(esc(wordCount(lob,'organization'))+' named it in lobbying reports. '+lobbyRule+(r.state==='California'?' Counted are the clients that their own report or their lobbying firm’s report names, attachments included, for the time in which the bill’s text spoke of AI.':''))+
        (known?details('Who they are',`<ul class="plain-names">${clients.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`,clients.length<=8):'')+partly(r.lobbying_reason_id,r.lobbying_answer):note(unknown(r.lobbying_reason_id,r.lobbying_answer)))+
      (lob&&data.statebills.other_count.includes(key)&&briefIs('lobbying-on-state-ai-bills')?note('The page on '+link('analysis/lobbying-on-state-ai-bills','lobbying on state AI bills','textlink')+' counts in another way, so its number differs. It takes the two chambers’ copies of a bill as one.'):'')+
      (/^(ca-20232024-SB1047|ca-20252026-SB53|ny-20252026-(S6953|A6453))$/.test(key)&&briefIs('state-ai-safety-bill-lobbying')?note(link('analysis/state-ai-safety-bill-lobbying','Who reported lobbying on it, one line a company or group','textlink')+'. That page reads only the clients’ own reports, and it takes New York’s two bills together. So its number differs.'):'');
    const people=(list,label)=>list.length?`<p><strong>${esc(label)}</strong> ${esc(list.slice(0,12).join(', '))}${list.length>12?' and '+count(list.length-12)+' more':''}.</p>`+(list.length>12?details('All '+count(list.length)+' names',`<p>${esc(list.join(', '))}.</p>`,false):''):'';
    const intro=[r.status?esc(r.status)+(r.status_date?' '+onDay(r,longDate):r.last_action_date?'. Last action on '+longDate(r.last_action_date):'')+(r.law_number?' ('+esc(r.law_number)+')':'')+'.'+(r.session_ended?' The session ended on '+longDate(r.session_ended)+'.'+(r.last_action_date>r.session_ended?' The record was closed after the last sitting day.':''):''):why(r.status_reason_id),statusWords[r.status]||''].filter(Boolean).join(' ');
    return container(bread([['state-bills','State bills'],['state-bills/'+r.code,r.state],[null,numberOf(r)]])+
      headline([numberOf(r),placeOf(r),r.session].join('  /  '),clip(r.title,220),intro,[r.official_url?external(r.official_url,opens,'btn primary'):'',shared()])+
      wordsLink(r.measure_key)+insideLink(r.measure_key)+
      pairs.map(x=>info(x)).join('')+
      fieldList([['Full title',r.title.length>220?r.title:''],['Kind',r.kind],['Issued or handled by',['State agency rule','Governor’s order'].includes(r.kind)?r.place:''],['Latest action, as printed',r.status_as_printed+(r.status_date&&r.status_date!==r.last_action_date?' ('+longDate(r.last_action_date)+')':'')],['Status read on',r.read_on?longDate(r.read_on):''],['Filed as',r.docket_number.replace(/^([A-Z]+)/,'$1 ')],
        ['AI part in the final text',r.ai_part_in_final_text?cap(finalWords[r.ai_part_in_final_text])+(r.final_text_note?'. '+r.final_text_note:''):''],['Subjects',r.subjectList.length?r.subjectList.map(s=>link('state-bills',cap(s),'textlink',{subject:s})).join(', '):r.subjects_reason_id?why(r.subjects_reason_id):'None of the 46 subjects of the list',true],
        ['Text near an AI or chip word',r.ai_share_pct?r.ai_share_pct+'%':'No text on file'],['Broad act',broad?'Yes. Only a passage of it concerns AI.':''],['Key in the table',r.measure_key]])+
      band('Sponsors',r.sponsors?caption(wordCount(+r.sponsors,'name')):'')+(sponsors.length?people(names('Issued by'),'Issued by')+people(names('Sponsor'),names('Sponsor').length===1?'Sponsor':'Sponsors')+people(names('Cosponsor'),'Cosponsors')+people(names('Asked for by'),'Asked for by'):note('The record prints no sponsor.'))+
      band('Who was for and against')+positions+
      band('Testimony')+(Number(r.testimony)?note(esc(wordCount(+r.testimony,'witness entry','witness entries'))+' in the hearing records. Private persons are counted, not named.')+partly(r.testimony_reason_id,r.testimony_answer):note(unknown(r.testimony_reason_id,r.testimony_answer)))+
      lobbying+
      (texts.length?band('Its texts')+details(wordCount(texts.length,'printed version'),`<div class="line-list">${texts.map(t=>`<a target="_blank" rel="noopener noreferrer" href="${esc(t.url)}"><span><strong>${esc(t.version)}</strong>${t.day?`<small>${date(t.day)}</small>`:''}</span>${icon('external',16)}</a>`).join('')}</div>`,texts.length<=6):'')+
      note((r.status_source.startsWith('Open States')?'The latest action was read through Open States, a public domain collection of state legislative data. ':'')+(r.official_url?'':'No address of this one measure was found. ')+'Everything else here is from the edition of '+readDay()+'.'));
  }

  // ---------- the Data page and the search ----------
  const sheet=make=>make('State measures on AI','One bill, resolution, rule, order or local measure of a state, the District of Columbia, Puerto Rico or Guam.','state-ai-measures',all().rows,csv)+
    make('State measures: why a record is unknown','One reason why a status, subject, position, witness or lobbying record of a state measure cannot be told.','state-ai-measure-reasons',data.statebills.reasons)+
    make('What each state prints about its bills','One kind of record in one state: whether testimony, positions or lobbying can be read by bill.','state-ai-records-by-state',data.statebills.coverage)+
    (data.statebills.laws.length?make('State laws with a part on AI','Bills introduced and laws with an AI part in the last text: in all places, or in one year, state or subject.','state-ai-laws',data.statebills.laws):'');
  // named: only an act or a bill by its name or number, which stands first
  function searchHit(q,named1=false){
    const words=norm(q).split(' ').filter(Boolean), places=[...Object.values(stateNames),'District of Columbia','Puerto Rico','Guam'];
    const subject=words.some(x=>/^(bills?|laws?|legislation|legislatures?|ai|acts?)$/.test(x)), one=numberIn(q), state=words.some(x=>x==='state'||x==='states');
    const named=places.filter(s=>(' '+norm(q)+' ').includes(' '+norm(s)+' ')).sort((a,b)=>b.length-a.length)[0];
    const act=!one&&words.length>1&&known.find(k=>norm(k[1]).includes(norm(q))), congress=one&&/^(S|HR|H|HRES|SRES|HJRES|SJRES|HCONRES|SCONRES)\d/.test(one[0]);
    const all=count(index().measures)+' bills, rules, orders and local measures', said=String(q).trim();
    const seat=/^([a-z]{2})[ -]?\d{1,2}$/i.exec(said.trim())?.[1].toUpperCase();  // NJ 7 is a seat of the House first, O000174 a member's own number, C00946111 a committee's
    if(named1!==!!(act||one&&!congress&&!stateNames[seat]&&!/^([a-z]\d{6,}|[hsp]\d[a-z]{2}\d{5})$/i.test(said.trim())))return '';
    const hit=act?[href('state-bill/'+act[0]),act[1],act[2]]:one&&!congress?[href('state-bills',{q:said}),'Search state bills for “'+said+'”',all]:subject&&(state||named)?
      [href(named?'state-bills/'+codeOf(named):'state-bills'),named?named+': state bills on AI':'State bills on AI',all]:null;
    return hit?searchSection('State bills',[1],()=>found(...hit,'file'),'',q,1):'';
  }
  const page=()=>param?statePage(param):listPage(), bill=()=>billPage(param);
  return {owns,ready,load,all,page,bill,sheet,searchHit,index,codeOf,pathOf};
})();
