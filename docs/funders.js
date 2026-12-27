'use strict';
// Missing under an index.html kept from before this edition (rows.js, first lines)
if(!window.ledgerFirst){const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./rows.js',false);ask.send();script.textContent=ask.responseText;document.head.append(script);}
// The publishers count different things. Keep the adapter rows untouched for every export.
const safetyFunders=(()=>{
  const path='safety/funders', combined='safety-funder-records';
  const lists=()=>safe.funders;
  const value=(s,alt='Unstated')=>esc(s||alt);
  const wording=s=>s.join(' · ');
  const field=(term,text)=>`<div><dt>${esc(term)}</dt><dd>${value(text)}</dd></div>`;
  const fields=entries=>`<dl class="funder-facts">${entries.filter(Boolean).map(([k,v])=>field(k,v)).join('')}</dl>`;
  const name=r=>r.project_id?r.project:r.recipient||r.project||'Unnamed record';
  const when=r=>r.listing_id?r.program:r.source_id?r.round:r.date;
  // Never parseFloat, re-round fractional amounts, or infer an ISO code from "$".
  function money(amount,currency){
    if(amount==='')return 'Amount unstated';
    const [integer,fraction]=amount.split('.');
    const prefix=currency==='$'?'$':currency?currency+' ':'';
    return prefix+integer.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(fraction===undefined?'':'.'+fraction);
  }
  const amount=r=>['Reported grant with conflicting amounts','Gift with conflicting amounts'].includes(r.kind)&&!r.amount?'Conflicting amounts':
    r.id==='aria-fy25-26-p033-02'&&!r.amount?'Amount unclear':money(r.amount,r.currency);
  const position=(s,r)=>href(path,{source:s.key,item:r.id});
  const brief=(s,r)=>s.key==='manifund'?
    [r.funder||(r.source_type==='project donation'?'Name unstated':''),r.allocator&&'Directed by '+r.allocator,r.regrantor&&'Regrantor '+r.regrantor,r.round,r.status]:
    [r.funder,s.key!=='sff'?r.program:'',r.receiving_charity&&r.receiving_charity!==r.recipient?'Receiving charity · '+r.receiving_charity:''];
  const warning=r=>[['Reported grant with conflicting amounts','Gift with conflicting amounts','Offer awaiting confirmation','Confirmation request'].includes(r.kind)&&r.note,
    r.id.startsWith('wise-kaufman-')&&(r.kind==='Joint amount via donor-advised fund'||r.locator.includes('footnote 3'))&&r.note,
    ['aria-fy24-25-p017-02','aria-fy24-25-p017-03','aria-fy25-26-p033-02','aria-fy24-25-p045-03'].includes(r.id)&&r.note,
    r.discrepancy,r.project_note,r.listing_id&&r.note,r.project_id&&r.kind!=='Project allocation'&&r.kind!=='Regrant allocation'&&r.note].filter(Boolean);
  const fold=s=>s.normalize('NFD').toLowerCase().replace(/[\p{M}'’"“”]/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const index=new WeakMap();
  const topics=r=>(r.id.startsWith('sentinel-')?r.program.split(';'):(r.project_tags||'').split('|')).map(x=>x.trim()).filter(Boolean);
  const recordIDs=new WeakMap();
  function matching(s,filters){
    const queryID=(filters.q||'').trim();
    if(queryID&&!recordIDs.has(s))recordIDs.set(s,new Set(s.rows.map(row=>row.id)));
    const exact=queryID&&recordIDs.get(s).has(queryID);
    const terms=fold(filters.q||'').split(' ').filter(Boolean);
    return s.rows.filter(r=>{
      if(filters.year&&!r.date.startsWith(filters.year))return false;
      for(const k of ['kind','program','round','status','project_id','source_type','funder']){
        if(filters[k]&&r[k]!==filters[k])return false;
      }
      if(filters.topic&&!topics(r).includes(filters.topic))return false;
      if(filters.ledger&&!r.regrantor)return false;
      if(exact)return r.id===queryID;
      if(!terms.length)return true;
      if(!index.has(r))index.set(r,fold([s.title,s.label,...Object.keys(r).filter(k=>!k.endsWith('url')).map(k=>r[k])].join(' ')));
      return terms.every(term=>index.get(r).includes(term));
    });
  }
  function search(q){
    if(!fold(q))return '';
    rowsNeeded(lists().map(s=>s.rows));
    return lists().map(s=>searchSection(s.label+' · '+s.unit,matching(s,{q}),
      r=>found(position(s,r),name(r),wording([when(r),r.kind,amount(r)]),'receipt'),path,q,2,{source:s.key})).join('');
  }
  // a list whose rows are not here says its numbers as the build counted them
  function number(s){
    if(s.rows.held)return s.tally;
    const n=key=>count(new Set(s.rows.map(r=>r[key])).size);
    const lines=count(s.rows.length)+' '+s.unit;
    if(s.key==='schmidt')return count(s.rows.filter(r=>r.kind==='featured project').length)+' featured projects and '+count(s.rows.filter(r=>r.kind==='fellowship').length)+' fellows';
    if(s.key==='bluedot')return count(s.rows.filter(r=>r.kind==='Listed grant').length)+' listed grants and '+count(s.rows.filter(r=>r.kind==='Grantee profile').length)+' profiles';
    if(s.key==='fli')return count(s.rows.filter(r=>r.kind==='Grant recommendation').length)+' recommendations and '+count(s.rows.filter(r=>r.kind==='Fellowship winner').length)+' fellowship winners';
    if(s.key==='longview')return count(s.rows.filter(r=>r.kind==='Grant recommendation').length)+' recommendations and '+count(s.rows.filter(r=>r.kind.startsWith('Reported grant')).length)+' reported grants';
    if(s.key==='sff')return lines+' on '+n('listing_id')+' listings';
    if(s.key==='manifund')return lines+' on '+n('project_id')+' projects';
    return lines;
  }
  function coverage(s){
    if(s.rows.held)return s.covered;
    if(s.key==='sff')return number(s)+'. Group amounts by listing ID. Several amounts can appear on one line.';
    if(s.key==='ea-funds')return number(s)+' across '+wordCount(new Set(s.rows.map(r=>r.program)).size,'fund label')+' and '+wordCount(new Set(s.rows.map(r=>r.round)).size,'round label')+'.';
    if(s.key==='manifund'){
      const n=type=>count(s.rows.filter(r=>r.source_type===type).length);
      return 'The index lists '+n('project donation')+' project donations. Of these, '+count(s.rows.filter(r=>r.regrantor).length)+' also appear in the regranting ledger. There are '+n('withdraw')+' separate withdrawal entries and '+n('Project comment')+' selected notices.';
    }
    return number(s)+'.';
  }
  function sources(s){
    const nav=lists().map(list=>{
      const url=href(path,{source:list.key,q:query.q});
      return `<a href="${esc(url)}" ${list===s?'aria-current="page"':''}><strong>${esc(list.label)}</strong><span>${esc(number(list))}</span></a>`;
    }).join('');
    return `<nav aria-label="Funding lists" class="funder-choices">${nav}</nav>`;
  }
  function scope(s){
    return `<section class="funder-source" aria-label="Source and limits">
      <h2>${esc(s.title)}</h2><span>${esc(s.span)}</span>
      <span class="funder-tally">${esc(number(s))}</span><p>${esc(s.scope)}</p>
      <details><summary>Sources and limits</summary>
        <p>Public list captured ${esc(s.captured)} UTC. ${esc(coverage(s))}</p>
        ${s.limits.map(l=>`<p>${esc(l)}</p>`).join('')}
        ${links(s.links.map(([t,u])=>external(u,t)))}
      </details></section>`;
  }
  function controls(s){
    const choose=(k,label,all)=>{
      const options=unique(k==='topic'?s.rows.flatMap(topics):s.rows.map(r=>r[k]).filter(Boolean)).sort();
      if(!options.length)return '';
      if(k==='round'&&s.key==='ea-funds')options.reverse();
      return select(k,label,{'':all,...Object.fromEntries(options.map(x=>[x,x]))});
    };
    const entries=[filter('Search names, terms or IDs')];
    if(s.rows.some(r=>r.date))entries.push(fyear(s.rows));
    if(s.key==='sff')entries.push(choose('program','SFF round','All rounds'),choose('kind','Amount type','All types'),
      choose('status','Comparison with round report','All findings'),choose('funder','Funding source','All sources'));
    else if(s.key==='ea-funds')entries.push(choose('program','Fund','All funds'),choose('round','EA Funds round','All rounds'));
    else if(s.key==='manifund')entries.push(choose('topic','Manifund project tag','All project tags'),choose('kind','Record type','All types'),choose('status','Project status','All statuses'),
      choose('round','Project round','All rounds'),choose('source_type','Original entry type','All entries'));
    else if(s.key==='tallinn')entries.push(choose('kind','Record type','All types'),choose('program','Disbursed via','All channels'));
    else if(s.key==='returns')entries.push(choose('funder','Filer as listed','All filer names'),choose('kind','Amount type','All types'),choose('program','Form and schedule','All forms and schedules'));
    else if(s.key==='sentinel')entries.push(choose('kind','Record type','All types'),choose('topic','Project topic','All topics'));
    else entries.push(choose('kind','Record type','All types'),choose('program','Program','All programs'));
    const shortcuts={
      sff:[['Conditional pledges',{kind:'Conditional matching pledge'}],['Disputed matches',{kind:'Disputed matching amount'}],
        ['Possible repeats',{status:'Possible repeat'}]],
      'ea-funds':[['Long-Term Future Fund',{program:'Long-Term Future Fund'}]],
      bluedot:[['Rapid Grants',{program:'Rapid Grants'}],['Career Transition Grants',{program:'Career Transition Grants'}]],
      tallinn:[['Disbursements',{kind:'Disbursement'}],['Returns',{kind:'Grant return'}],['Listed costs',{kind:'Listed cost'}]],
      'wise-kaufman':[['Shared amounts',{kind:'Joint amount via donor-advised fund'}],['One recipient',{kind:'Reported donation'}]],
      coefficient:[['Contract listings',{kind:'Contract in grant list'}],['MATS Research',{q:'MATS Research'}]],
      macroscopic:[['Commitments',{kind:'Grant commitment'}]],
      sentinel:[['Biosecurity and AI',{topic:'Biosecurity and AI'}],['Conflicting amounts',{kind:'Gift with conflicting amounts'}]],
      aria:[['Grants',{kind:'Grant'}],['Contracts',{kind:'Contract'}],['Active projects',{kind:'Project (Active)'}]],
      acx:[['Joint announcements',{kind:'Joint award announcement'}],['Offer awaiting confirmation',{kind:'Offer awaiting confirmation'}]],
      fli:[['Grant recommendations',{kind:'Grant recommendation'}],['Fellowship winners',{kind:'Fellowship winner'}]],
      schmidt:[['Trustworthy AI projects',{kind:'featured project'}],['AI2050 fellows',{kind:'fellowship'}]],
      manifund:[['Technical AI safety',{topic:'Technical AI safety'}],['AI governance',{topic:'AI governance'}],['Regranting ledger',{ledger:'1'}],['Withdrawals',{source_type:'withdraw'}],['Selected notices',{source_type:'Project comment'}]]
    }[s.key]||[];
    const jumps=shortcuts.filter(([,args])=>!Object.keys(args).every(k=>query[k]===args[k]))
      .map(([label,args])=>link(path,label,'',{source:s.key,...args}));
    if(query.project_id){
      const project=s.rows.find(r=>r.project_id===query.project_id);
      jumps.unshift(`<strong>Project · ${value(project?.project,'Unknown project')}</strong>`);
    }
    const tags=['year','kind','program','round','status','source_type','funder','ledger','topic'].filter(k=>query[k]).map(k=>{
      const label=k==='ledger'?'Regranting ledger':k==='topic'?(s.key==='sentinel'?'Topic · ':'Project tag · ')+query[k]:query[k];
      return clickable(update({[k]:null,p:null}),esc(label)+' '+icon('close',12),'funder-tag','Remove filter '+label);
    });
    return filterbar(entries.filter(Boolean),'funder-filters')+(jumps.length?`<div class="funder-jumps">${jumps.join('')}</div>`:'')+
      (tags.length?`<div class="funder-tags">${tags.join('')}</div>`:'');
  }
  const sourceName=r=>r.source_id?'Original CSV':r.listing_id?'SFF overview':r.source_type==='Project comment'?'Public notice':r.project_id?'Project record':'Source record';
  const rowLinks=r=>[external(r.url,sourceName(r)),r.round_url&&external(r.round_url,'Round report'),
    r.id==='aria-fy25-26-p033-02'&&external('https://aria.org.uk/media/0usfmzui/aria-end-of-q2-fy25-26.pdf#page=9','Second-quarter report, page 9'),
    r.id.startsWith('aria-fy24-25-p013-')&&r.recipient==='Individual Creator*'&&external(r.url.split('#')[0]+'#page=18','Note on names, page 18'),
    r.qualification_url&&external(r.qualification_url,'Supporting record'),r.profile_url&&external(r.profile_url,'Fellow profile')];
  function card(s,r){
    const context=s.key==='clr'
      ?['Published by '+r.funder,r.note.match(/Disbursed by [^.]+/)[0]]
      :brief(s,r).filter(Boolean);
    const url=update({item:r.id});
    const description=r.project&&r.project!==name(r)?`<p>${esc(r.project)}</p>`:'';
    const flagged=unique(warning(r));
    if(r.id==='clr-2020-06-29-johannes-treutlein'){
      flagged.push('The initial grant names the University of Toronto as recipient. The amount covers the full listing.');
    }
    const type=r.listing_id&&r.status!=='Listed'?r.kind+' · '+r.status:r.kind;
    return `<article class="funder-row">
      <div class="funder-date">${value(when(r),'Undated')}${r.date_basis?`<small>${esc(r.date_basis)}</small>`:''}</div>
      <div class="funder-project">
        <h3>${anchor(url,esc(name(r)),'table-link')}</h3>
        ${context.length?`<div class="funder-meta">${esc(wording(context))}</div>`:''}
        ${description}
        ${flagged.length?`<p class="funder-warning">${esc(flagged.join(' '))}</p>`:''}
        ${links([anchor(url,r.listing_id?'Full listing':'Details','textlink'),external(r.url,sourceName(r))])}
      </div>
      <div class="funder-number"><strong>${esc(amount(r))}</strong><span>${esc(type)}</span></div>
    </article>`;
  }
  function details(s,r){
    const siblings=r.listing_id?s.rows.filter(x=>x.listing_id===r.listing_id):[r];
    const related=r.project_id?s.rows.filter(x=>x.project_id===r.project_id):[];
    const back=anchor(update({item:null}),'Back to '+s.label+' results','textlink');
    const intro=r.listing_id?[['Amount as printed',r.listed_amount],['Sources as printed',r.listed_sources],['Comparison',r.status],
      r.discrepancy&&['Difference',r.discrepancy],['Round',r.program],['Round year',r.date],['Purpose',r.project],['Receiving charity',r.receiving_charity]]:
      r.project_id?[['Project round',r.round],['Status at capture',r.status],['Project tags',r.project_tags],
        ['Project goal',money(r.project_goal_usd,'USD')],['Project minimum',money(r.project_minimum_usd,'USD')],['Project ID',r.project_id],
        r.project_note&&['Project notice',r.project_note]]:[];
    function component(x){
      const data=x.listing_id?[
        ['Named source',x.funder],x.prior_grant&&['Earlier grant for the listing',money(x.prior_grant,x.currency)],
        x.pledge_limit&&['Matching cap',money(x.pledge_limit,x.currency)],x.pledge_rate&&['Match ratio',x.pledge_rate],
        x.pledge_deadline&&['Donation deadline',x.pledge_deadline],x.round_amount&&['Funding cell from the round report',x.round_amount],
        x.round_locator&&['Location in the round report',x.round_locator],['Listing ID',x.listing_id]]:
        x.source_id?[['Fund',x.program],['Round',x.round],['Round year',x.date],['Description',x.project],['Issuer ID',x.source_id],
          x.highlighted&&['Highlighted by EA Funds',x.highlighted]]:
        x.project_id?[[x.date_basis,x.date],['Original entry type',x.source_type],x.source_time&&['Recorded time',x.source_time],
          ['Listed destination',x.recipient],x.source_type==='project donation'&&['Listed name or fund',x.funder],
          x.allocator&&['Directed by',x.allocator],x.regrantor&&['Regrantor in the ledger',x.regrantor]]:
        x.listing?[['Publisher',x.funder],['Program',x.program],['Listing',x.listing],x.date&&['Cohort year',x.date],
          [x.profile_url?'Fellow':'Team',x.recipient],[x.profile_url?'Role and affiliation':'Affiliations',x.institution_or_role],x.project&&['Project',x.project]]:
        s.key==='tallinn'?[['Ledger',x.funder],['Disbursed via',x.program],['Date',x.date],
          [x.kind==='Grant return'?'Returned by':'Listed recipient',x.recipient],['Purpose',x.project]]:
        s.key==='clr'?[['Publisher',x.funder],['Program',x.program],['First payment',x.date],['Listed recipient',x.recipient],['Project',x.project]]:
        s.key==='longview'?[['Manager',x.funder],['Fund',x.program],['Report date',x.date],['Listed name',x.recipient],['Project',x.project]]:
        s.key==='returns'?[['Filer',x.funder],['Form and schedule',x.program],['Tax year',x.date],['Listed recipient',x.recipient||'No recipient named on this line'],['Purpose',x.project]]:
        s.key==='wise-kaufman'?[['Reported by',x.funder],['Date in the table',x.date],[x.kind==='Joint amount via donor-advised fund'?'Recipients and stated shares':'Listed recipient',x.recipient]]:
        s.key==='coefficient'?[['Funder',x.funder],['Program',x.program],['Award date',x.date],['Listed name',x.recipient],['Award title',x.project]]:
        s.key==='sentinel'?[['Publisher',s.title],x.funder!==s.title&&['Funding source',x.funder],['Topic',x.program],['Project month',x.date],['Listed name',x.recipient],['Project',x.project]]:
        s.key==='macroscopic'?[['Publisher',x.funder],['Program',x.program],['Profiled organization',x.recipient],['Project',x.project]]:
        s.key==='aria'?(x.date?[['Publisher',x.funder],['Program',x.program],['Award date',x.date],['Supplier',x.recipient]]:
          [['Publisher',x.funder],['Program',x.program],['Portfolio project',x.project]]):
        s.key==='acx'?[['Published list',s.title],x.funder!==s.title&&['Funding source',x.funder],['Round',x.program],['Announcement date',x.date],['Listed name',x.recipient],['Description',x.project]]:
        ['foresight','ftx','uk-aisi'].includes(s.key)?[[s.key==='uk-aisi'?'Funding source':'Publisher',x.funder],['Program',x.program],['Date',x.date],['Listed name',x.recipient],['Project',x.project]]:
        [['Funder',x.funder],['Program',x.program],['Date',x.date],['Recipient',x.recipient],['Project',x.project]];
      return `<section class="funder-part" data-funder-id="${esc(x.id)}">
        <h3>${esc(x.kind)} <strong>${esc(amount(x))}</strong></h3>
        ${x.note?`<p>${esc(x.note)}</p>`:''}
        ${x.id==='longview-2025-metr'?link('safety/metr','METR funding and tax returns','textlink'):''}
        ${fields([...data,['Source location',x.locator],['Record ID',x.id]])}
        ${links([...rowLinks(x),x.database_url&&external(x.database_url,'Grants Database')])}
      </section>`;
    }

    return `<div class="funder-detail">
      <div class="funder-back">${back}${exportButton(s.table,siblings,x=>x,r.listing_id?'Listing CSV':'Record CSV')}</div>
      ${stamp(s.title)}<h2>${esc(name(r))}</h2>
      ${r.listing_id?'<p>All amounts on this line appear below. Earlier grants, caps and round figures are for comparison only.</p>':''}
      ${r.project_id?link(path,'View '+wordCount(related.length,'record')+' for this project','textlink',{source:s.key,project_id:r.project_id}):''}
      ${fields(intro)}${siblings.map(component).join('')}
      ${scope(s)}
    </div>`;
  }
  function additional(){
    const shared=lists().filter(s=>s.table===combined);
    const rows=rowsJoined(shared.map(s=>s.rows));
    return '<section class="funder-source funder-shared" aria-label="Additional funders">'+
      '<h2>Additional funders</h2><p>The combined download contains the lists below. Choose a list for individual records, searches and the original sources.</p>'+
      '<p>Read each list on its own terms. Recommendations, commitments and payments can refer to the same award.</p>'+
      resultbar(rows.length,'records across '+wordCount(shared.length,'list'),exportButton(combined,rows,x=>x,'Download all'))+
      shared.map(s=>'<section><h3>'+link(path,s.title,'table-link',{source:s.key})+'</h3>'+
        '<p>'+esc(number(s))+' · '+esc(s.span)+'</p><p>'+esc(s.scope)+'</p></section>').join('')+
      '</section>';
  }
  function pageView(){
    if(query.source==='additional')return additional();
    const s=query.source?lists().find(list=>list.key===query.source):lists()[0];
    if(!s)return empty('Unknown funding list','',link(path,'View funding lists','textlink'));
    const opening='Opening '+(s.rows.length===1?'the record':'the '+count(s.rows.length)+' records')+' of this list…';
    if(query.item)return later(()=>{
      const r=s.rows.find(r=>r.id===query.item);
      return r?details(s,r):empty('Record unavailable','',link(path,'View '+s.label,'textlink',{source:s.key}));
    },{say:opening,tall:600});
    const shared=s.table===combined?link(path,'All lists in the combined download','textlink',{source:'additional'}):'';
    return sources(s)+scope(s)+shared+later(()=>found20(s),{say:opening,tall:900});
  }
  function found20(s){
    const rows=matching(s,query),pg=pagination(rows.length,20);
    const clean=!Object.keys(query).some(k=>k!=='source'&&k!=='p'&&query[k]);
    const actions=(clean?'':resetLink(path,{source:s.key}))+exportButton(s.table,rows);
    return controls(s)+resultbar(rows.length,'of '+count(s.rows.length)+' '+s.unit,actions)+
      (rows.length?`<section aria-label="${esc(s.title)} results" class="funder-rows">${pg.take(rows).map(r=>card(s,r)).join('')}</section>`+pg.html:noResults(path,{source:s.key}));
  }
  function sheets(sheet){
    const individual=lists().filter(s=>s.table!==combined);
    const extra=rowsJoined(lists().filter(s=>s.table===combined).map(s=>s.rows));
    return individual.map(s=>sheet(s.title+' · '+s.unit,s.scope,s.table,s.rows)).join('')+
      (extra.length?sheet('Additional funders',lists().filter(s=>s.table===combined).map(s=>s.title).join(' · ')+'. One source record per row. Read each list’s coverage and terms separately.',combined,extra):'');
  }
  function guide(){
    return ['• Other funders cover multiple causes. Keep these lists separate from the advanced AI grants. Preserve decimal amounts as text. A blank means unknown or inapplicable. Where reported amounts conflict, see the record’s note.',
      ...lists().flatMap(s=>['• '+s.table+' · '+s.title+' · '+s.span+' · captured '+s.captured+' UTC.',s.scope,coverage(s),...s.limits,
        ...s.links.map(([label,url])=>label+' · '+url)])];
  }
  return {page:pageView,search,sheets,guide,number,coverage};
})();
