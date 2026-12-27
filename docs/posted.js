'use strict';
// Missing under an index.html kept from before this edition (rows.js, first lines)
if(!window.ledgerFirst){const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./rows.js',false);ask.send();script.textContent=ask.responseText;document.head.append(script);}
// Stories told in cards: each set of cards posted on X tells one story about one person. One function draws all eight pages from
// data.posted (sources/edition-posted-20261218); a section is drawn when the set has rows for it. No figure is written here.
const postedData=data.posted, postedSets=postedData.sets, postedMap=indexBy(postedSets,'route');
const postedIs=id=>id==='cards'||postedMap.has(id);   // 'cards' is the index of the sets
const postedImg=card=>esc(localAsset(card.img.replace(/^assets\//,'')));   // the single-file edition keeps the cards inside it
const postedDollars=c=>cash(Math.round(c/100)*100);
const postedMonth=ym=>new Date(ym+'-15T12:00:00Z').toLocaleDateString('en-US',{month:'short',year:'numeric',timeZone:'UTC'});
const postedAdRow=a=>({cid:a[0],side:a[1],candidate:a[2],usd:a[3],date:a[4],file:a[5],line:a[6],form:a[7],form_of_name:a[8]});
const postedFec=(cid,f)=>fecPdf(cid,f);   // the site's form for an FEC report: committee id, then file number
const postedIsFec=(cid,f)=>/^C\d{8}$/.test(cid)&&/^\d+$/.test(f);
const postedApMonths=['Jan.','Feb.','March','April','May','June','July','Aug.','Sept.','Oct.','Nov.','Dec.'];
const postedAp=d=>d.length===7?`${postedApMonths[+d.slice(5,7)-1]} ${d.slice(0,4)}`:`${postedApMonths[+d.slice(5,7)-1]} ${+d.slice(8,10)}, ${d.slice(0,4)}`;
const postedCaUrl=id=>`https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=${id}&amendid=0`;
const postedCache=new Map();
const postedEmp=p=>p.totals.employee;
const postedWord=w=>/^(PAC|SF|LGBTQ|AI|IBEW|FPPC|ID|AIPAC|SLF|AB|NRSC|DSCC|SEIU|METR|NEA|AFSCME|LLC|LCCC|CTW|CLC|IE|II|US|USA|NRA|COPE|ACLU|CFFE|DBA|MTS|UC|PBC|MEI|BP|GLCF|TFM|UDP|MAGA|SMP|AFP|CVA|MHB|ZN)$/.test(w)?w:({GROWUSA:'GrowUSA',OPENAI:'OpenAI',FOR:'for',AND:'and',OF:'of',THE:'the',UNIDOSUS:'UnidosUS',WINSENATE:'WinSenate',METWEST:'MetWest'})[w]||w[0]+w.slice(1).toLowerCase();
// names filed in capitals are written as a reader writes them; a name filed in mixed case stays as filed
const postedName=n=>n!==n.toUpperCase()?n:capital(n.replace(/\b\w+(?:’\w+)?/g,postedWord).replace(/'S\b/g,'’s'));
const postedDesc=(arr,fn)=>arr.slice().sort((a,b)=>fn(b)-fn(a));
const postedNice=s=>`${s.kind==='state'||s.key==='wiener'?'campaign':'committees'}`;
// Every total a page states, from the rows. The tests recount the same from the TSV files by rules of their own.
function postedCalc(s){
  if(postedCache.has(s.key))return postedCache.get(s.key);
  const live=s.gifts.filter(g=>!g.refunded), back=s.gifts.filter(g=>g.refunded), total=sum(live,g=>g.usd);
  const givers=new Set(live.map(g=>g.person)).size, n=new Set(live.map(g=>g.gift)).size;
  const months=new Map();for(const g of live){const k=g.counted.slice(0,7), m=months.get(k)||{ym:k,usd:0,gifts:new Set()};m.usd+=g.usd;m.gifts.add(g.gift);months.set(k,m);}
  const ads=s.ads.map(postedAdRow), by=new Map();
  for(const a of ads){const c=by.get(a.cid)||{cid:a.cid,name:s.committees[a.cid],usd:0,forUs:0,againstUs:0,backing:0};c.usd+=a.usd;
    const ours=a.candidate===s.candidate;if(ours&&a.side==='for')c.forUs+=a.usd;if(ours&&a.side==='against')c.againstUs+=a.usd;
    if((ours&&a.side==='for')||(!ours&&a.side==='against'))c.backing+=a.usd;by.set(a.cid,c);}
  const committees=postedDesc([...by.values()],c=>c.usd), backers=postedDesc(committees.filter(c=>c.forUs>0&&!c.againstUs),c=>c.backing), against=postedDesc(committees.filter(c=>c.againstUs>0),c=>c.againstUs);
  const chain=by.get(s.chain)||null, toChain=sorted(s.pfa.filter(r=>r.cid===s.chain),r=>r.date), anth=s.anthropic.filter(r=>r.usd);
  const out={live,back,total,givers,n,months:sorted([...months.values()].map(m=>({ym:m.ym,usd:m.usd,n:m.gifts.size})),m=>m.ym),ads,committees,backers,backersUsd:sum(backers,c=>c.backing),against,againstUsd:sum(against,c=>c.againstUs),adsUsd:sum(committees,c=>c.usd),
    chain,toChain,toChainUsd:sum(toChain,r=>r.usd),pfaUsd:sum(s.pfa,r=>r.usd),pfaTo:new Set(s.pfa.map(r=>r.cid)).size,anth,anthUsd:sum(anth,r=>r.usd)*100,chainRaised:sum(s.reports.filter(r=>r.cid===s.chain),r=>r.receipts)};
  postedCache.set(s.key,out);return out;
}
// The card figures that stand beside this site's own member totals are read from those totals here.
const postedSite={
  house_none:()=>{const h=people.filter(p=>p.chamber==='House'), m=h.filter(p=>postedEmp(p)>postedCalc(postedMap.get('wiener')).total);return m.length?`${count(h.length-m.length)} of ${count(h.length)}`:count(h.length);},
  senate_more:()=>postedDesc(people.filter(p=>p.chamber==='Senate'&&postedEmp(p)>postedCalc(postedMap.get('wiener')).total),postedEmp).map(p=>'Sen. '+p.name.split(' ')[0]+' '+p.name.split(' ').pop()).join(', ')||'none',
  house_with:()=>String(people.filter(p=>p.chamber==='House'&&postedEmp(p)>0).length),
  house_top:()=>postedDollars(Math.max(...people.filter(p=>p.chamber==='House').map(postedEmp)))};
// What each card printed, found in the card's own text, beside the record's figure today.
const postedCompare=s=>s.figures.map(f=>{const today=f.today.startsWith('site:')?postedSite[f.today.slice(5)]():f.today, same=today===f.printed;return {...f,today,same,why:same?'':f.why};});
const postedNoReason=r=>!r.same&&r.why.startsWith('The record does not show why');
const postedCompareCsv=r=>({card:r.card,figure:r.label,card_printed:r.printed,record_today:r.today,same:r.same?'yes':'no',why_they_differ:r.why,source:r.src,read_from_the_record_table:r.table,origin:r.origin});
const postedGiftCsv=r=>({date:r.date,amount_usd:(r.usd/100).toFixed(2),giver:r.name,employer_as_filed:r.employer,occupation:r.job,city:r.city,state:r.state,committee:r.committee,listed_by:r.by,filing:r.file,line:r.line,report_filed:r.filed,first_listed_in:r.first,first_filed:r.firstFiled,refunded:r.refunded,counted:r.refunded?'no, refunded':'yes',counted_on:r.counted,origin:r.origin});
const postedAdCsv=s=>a=>{const r=postedAdRow(a);return {committee_id:r.cid,committee:s.committees[r.cid],side:r.side,candidate:r.candidate,amount_usd:(r.usd/100).toFixed(2),date:r.date,form:r.form,filing:r.file,line:r.line,name_as_filed:r.form_of_name==null?'':s.names[r.form_of_name].filed,candidate_id:r.form_of_name==null?'':s.names[r.form_of_name].id};};
const postedNamedCsv=r=>({committee:r.group,side:'names the campaign',amount_usd:(r.usd/100).toFixed(2),date:r.date,payee:r.payee,purpose:r.purpose,origin:r.origin});
const postedPfaCsv=r=>({from:'Public First Action',to:r.to,to_id:r.cid,date:r.date,amount_usd:(r.usd/100).toFixed(2),fec_file:r.file,fec_line:r.line,origin:r.origin});
const postedCaCsv=r=>({row:r.id,kind:r.kind,date:r.date,period:r.period,amount_usd:r.usd==null?'':(r.usd/100).toFixed(2),payee:r.payee,filing:r.filing,form:r.form,covers:r.covers,origin:r.origin});
const postedCardCsv=s=>c=>({set:s.key,card:c.n,headline:c.head,text_as_posted:c.text,image:c.img,origin:c.origin});
const postedEndCsv=r=>({whose_money:r.whose,end:r.end,what:r.what,amount_usd:(r.usd/100).toFixed(2),what_it_assumes:r.assumes,source:r.src,origin:r.origin});
const postedEmpCsv=r=>({filings_of:r.of,kind:r.kind,rank:r.rank||'',employer_as_written:r.employer,amount_usd:(r.usd/100).toFixed(2),people:r.people||'',share_of_itemized_gifts:r.share,origin:r.origin});
const postedGroupCsv=r=>({kind:'kind of employer',employer_as_written:r.group,amount_usd:(r.usd/100).toFixed(2),people:r.donors,origin:r.origin});
const postedChannelCsv=r=>({channel:r.channel,date:r.date,amount_usd:(r.usd/100).toFixed(2),giver:r.giver,firm:r.firm,to:r.to,link:r.url,origin:r.origin});
const postedReachCsv=r=>({joint_committee_or_recipient:r.cid,what:r.what,amount_usd:(r.usd/100).toFixed(2),origin:r.origin});
// The result, where a saved official page gives it; nothing is said of a result no official page here shows.
function postedResult(s){
  if(!s.results.length)return '';
  const us=s.results.find(r=>r.candidate.includes(s.short)), next=postedDesc(s.results.filter(r=>r!==us),r=>+r.votes.replace(/,/g,''))[0], who=r=>r===us?s.short:r.candidate;
  const [kind,round]=us.status.split(', ');
  return `The ${us.by}’${/s$/.test(us.by)?'':'s'} ${kind} ${kind==='count'?'gives':'give'} ${who(us)} ${us.votes} votes (${us.percent}%) and ${who(next)} ${next.votes} (${next.percent}%)${round?' in the '+round:''}, with ${us.reporting}${us.asOf?', as of '+us.asOf:''}.`.replace(/\.\.$/,'.');
}
const postedSaysWon=card=>/\belected governor|-elect\b|[Rr]e-elected|\bWins the U\.S\. House|\bwon on Nov|\bGeneral Nov\. 3/.test(card.text);
function postedTimeline(s){
  const c=postedCalc(s), chainMonths=new Map();
  if(c.chain)for(const a of c.ads)if(a.cid===s.chain){const k=a.date.slice(0,7);chainMonths.set(k,(chainMonths.get(k)||0)+a.usd);}
  const keys=sorted([...new Set([...c.months.map(m=>m.ym),...chainMonths.keys(),...s.events.map(e=>e.date.slice(0,7))])]);
  return {rows:keys.map(k=>({ym:k,gifts:c.months.find(m=>m.ym===k)||{usd:0,n:0},ads:chainMonths.get(k)||0,events:s.events.filter(e=>e.date.slice(0,7)===k)}))};
}
const postedTimeCsv=r=>({month:r.ym,employee_gifts_usd:(r.gifts.usd/100).toFixed(2),employee_gifts:r.gifts.n,chain_ads_usd:(r.ads/100).toFixed(2),events:r.events.map(e=>`${e.date}${e.to&&e.to!==e.date?' to '+e.to:''} ${e.tag}: ${e.text} (${e.src}${e.url?', '+e.url:''})`).join(' | ')});
const postedTh=(head)=>head.map(([t,c])=>th(t,c||'')).join('');
const postedRow=(name,small,cells)=>`<tr><th scope="row"><span class="table-name"><strong>${esc(name)}</strong></span>${small?`<small>${esc(small)}</small>`:''}</th>${cells.map(([label,html,cls])=>`<td data-label="${esc(label)}"${cls?` class="${cls}"`:''}>${html}</td>`).join('')}</tr>`;
const postedNone='<span class="quiet">None</span>';
function postedTimelineHtml(s){
  const t=postedTimeline(s), c=postedCalc(s), maxG=Math.max(...t.rows.map(r=>r.gifts.usd)), maxA=Math.max(...t.rows.map(r=>r.ads)), ch=c.chain?postedName(c.chain.name):'';
  const bar=(v,max,color)=>`<span class="posted-bar" aria-hidden="true"><i style="width:${(100*v/max).toFixed(1)}%;background:${color}"></i></span>`;
  const body=t.rows.map(r=>postedRow(postedMonth(r.ym),'',[['Employees’ gifts',r.gifts.usd?`${bar(r.gifts.usd,maxG,'var(--orange)')}${cash(r.gifts.usd)}<small>${wordCount(r.gifts.n,'gift')}</small>`:postedNone,'amount'],
    ...(ch?[[ch+' ads',r.ads?`${bar(r.ads,maxA,'var(--quiet)')}${postedDollars(r.ads)}`:postedNone,'amount']]:[]),
    ['What happened',r.events.map(e=>`<small><b>${esc(postedAp(e.date)+(e.to&&e.to!==e.date?' to '+postedAp(e.to):''))} · ${esc(e.tag)}</b> ${esc(e.text)}${/[.!?]”?$/.test(e.text)?'':'.'} ${e.url?external(e.url,e.src):`<span class="quiet">${esc(e.src)}</span>`}</small>`).join('')||'<span class="quiet">—</span>']])).join('');
  return `<section class="staff-group">${band('The gifts and the acts, by date',postedExport(s,'timeline'))}`+
    prose(`Each row is one month. Months with nothing on record are left out. Employees’ gifts are dated as the filings date them${ch?`; ${esc(ch)}’s ads by the day the committee reported them run or paid`:''}. The bars are drawn to each column’s largest month.`)+
    table(postedTh([['Month','namecol'],['Employees’ gifts','amount'],...(ch?[[ch+' ads','amount']]:[]),['What happened']]),body,'directory staff-grid posted-timeline')+
    note('The record shows the dates, not why anyone gave.')+postedNotes(s,'timeline')+'</section>';
}
function postedCardBlock(s,card,rows){
  const shown=rows.filter(r=>r.card===card.n), nr=s.notCompared.filter(x=>x.card===card.n), notes=s.cardNotes.filter(x=>x.card===card.n), result=postedSaysWon(card)?postedResult(s):'';
  const line=r=>postedRow(r.label,r.src,[['Card printed',esc(r.printed)],['Record today',esc(r.today),'amount'],['Note',(r.same?'Same':`<small class="posted-diff">${esc(r.why)}</small>`)+(r.table?`<small class="posted-read">Read from the record’s table ${esc(r.table)}, not rebuilt here.</small>`:'')]]);
  const tbl=shown.length?table(postedTh([['Figure','namecol'],['Card printed'],['Record today','amount'],['Note']]),shown.map(line).join(''),'directory staff-grid posted-compare'):'';
  const differ=shown.filter(r=>!r.same).length;
  return `<article class="posted-card" id="card-${card.n}"><h3 class="posted-head"><span class="eyebrow">Card ${card.n} of ${s.cards.length}</span>${esc(card.head)}</h3>
    <a class="posted-img" href="${postedImg(card)}" target="_blank" rel="noopener"><img src="${postedImg(card)}" width="${card.w}" height="${card.h}" loading="lazy" alt="${esc(`Card ${card.n} as posted. ${card.text}`)}"></a>
    <details class="details"><summary>Read the text of card ${card.n}</summary><div><p>${esc(card.text)}</p></div></details>
    ${shown.length>30?`<details class="details posted-long"><summary>${esc(`Compare ${count(shown.length)} figures with the record today: ${differ?wordCount(differ,'differs','differ'):'all the same'}`)}</summary><div>${tbl}</div></details>`:tbl||note('This card prints no figure to compare.')}
    ${differ&&shown.length>30?table(postedTh([['Figure that differs','namecol'],['Card printed'],['Record today','amount'],['Note']]),shown.filter(r=>!r.same).map(line).join(''),'directory staff-grid posted-compare'):''}
    ${[...notes.map(x=>x.text),...(result?[`The card gives the election result. ${result}`]:[])].map(t=>note(esc(t))).join('')}
    ${nr.length?note('Not compared here: '+nr.map(x=>`${esc(x.what)}. ${esc(x.why)}`).join(' ')):''}</article>`;
}
function postedRange(s){
  const c=postedCalc(s), ch=c.chain?postedName(c.chain.name):'', R=i=>s.range.find(r=>r.item===i), rc=i=>Math.round(Number(R(i).value)*100);
  const word={'documented':'Documented','at most':'At most','other side':'Other side','after the ads':'After the ads'};
  const part=w=>s.ends.filter(r=>r.whose===w), rows=w=>part(w).map(r=>postedRow(`${word[r.end]}: ${r.what[0].toLowerCase()==='p'?r.what:r.what}`,r.src,[['Amount',cash(r.usd),'amount'],['What it assumes',esc(r.assumes)]])).join('');
  const head=postedTh([['Line','namecol'],['Amount','amount'],['What it assumes']]), cls='directory staff-grid posted-ends';
  let html=`<section class="staff-group posted-range">${band(`Employees’ gifts, and the company’s money through ${s.chain?'Public First Action':'committees'}`,postedExport(s,'range'))}`+
    prose('These are two different things and are not added together. The first is money that people who work at Anthropic gave as their own. The second is the company’s money, and how much of it could have reached this race through committees. The low end counts only what a filing shows. The high end counts every dollar that could have, so the truth may be anywhere between. The dates count: only money a committee had been given on or before the day it paid for an ad can have paid for that ad.')+
    `<h3>Anthropic’s employees: their own gifts</h3>`+table(head,rows('employees'),cls);
  if(s.range.length)html+=note(`The documented gifts are ${R('A share of receipts').value}% of the ${cash(rc('campaign receipts'))} the campaign raised.`);
  else if(s.receipts)html+=note(`The documented gifts are ${pct(c.total,s.receipts,1)} of the ${cash(s.receipts)} in ${esc(s.receiptsOf)} the campaign reported.`);
  html+=`<h3>Anthropic, the company</h3>`+table(head,rows('company'),cls);
  if(c.chain)html+=note(`No filing shows money moving from Anthropic to Public First Action; that step is Anthropic’s own announcement. Public First Action names no donors, and Anthropic says its gifts cannot be used to influence an election. The high end also assumes each committee spent what it received on these ads.`)+
    table(postedTh([['Step','namecol'],['Amount','amount'],['Where it is reported']]),[
      postedRow('Anthropic to Public First Action',`${wordCount(c.anth.length,'gift')}, ${c.anth.map(r=>postedAp(r.date)).join(' and ')}, by Anthropic’s own announcements`,[['Amount',cash(c.anthUsd),'amount'],['Where it is reported',c.anth.map(r=>external(r.url,'Announcement, '+postedAp(r.date))).join(''),'gov-links']]),
      postedRow(`Public First Action to ${ch}`,`${wordCount(c.toChain.length,'gift')}: ${c.toChain.map(r=>postedAp(r.date)).join(', ')}. ${pct(c.toChainUsd,c.chainRaised,1)} of the ${postedDollars(c.chainRaised)} it raised`,[['Amount',cash(c.toChainUsd),'amount'],['Where it is reported',[...new Set(c.toChain.map(r=>r.file))].map(f=>external(postedFec(s.chain,f),'FEC report '+f)).join(''),'gov-links']]),
      postedRow(`${ch}’s ads in the race`,`${count(c.ads.filter(a=>a.cid===s.chain).length)} counted lines`,[['Amount',cash(c.chain.usd),'amount'],['Where it is reported','FEC reports and 24- and 48-hour notices']])].join(''),'directory staff-grid posted-chain')+
    note(`Public First Action gave ${cash(c.pfaUsd)} to ${numberWord(c.pfaTo)} political committees in all, by those committees’ reports.`);
  return html+postedNotes(s,'company')+'</section>';
}
function postedGifts(s){
  const c=postedCalc(s), files=sorted([...new Map(s.gifts.filter(g=>postedIsFec(g.cid,g.file)&&g.by!=='ActBlue').map(g=>[g.file,g])).values()],g=>g.filed), odd=c.live.filter(g=>!/^anthropic(,? pbc)?$/i.test(g.employer.trim())), ab=c.live.filter(g=>g.by==='ActBlue'), sh=c.live.filter(g=>g.by.includes('share'));
  const bits=[`${wordCount(s.gifts.length,'line')} with employer Anthropic as written on the filing.`,
    c.back.length?`${wordCount(c.back.length,'gift')} given back is listed and not counted.`:'',c.live.some(g=>g.usd<0)?'A refund is listed as a line of its own and taken off the gift it gives back.':'',
    ...odd.map(g=>`One ${cash(g.usd)} gift lists the employer as “${esc(g.employer)}”.`),
    ab.length?`${capital(numberWord(ab.length))} of the lines, ${cash(sum(ab,g=>g.usd))}, are on ActBlue’s report.`:'',
    sh.length?`${capital(numberWord(sh.length))} lines, ${cash(sum(sh,g=>g.usd))}, are the committees’ own shares of ${numberWord(new Set(sh.map(g=>g.gift)).size)} gifts to a joint committee shared with other candidates.`:''].filter(Boolean).join(' ');
  const amends=g=>{const x=s.gifts.find(y=>y.file===g.file&&y.cid===g.cid&&y.first);return x?`, amending report ${x.first}, filed ${postedAp(x.firstFiled)}`:'';};
  return `<section class="staff-group">${band('The gifts, line by line',postedExport(s,'gifts'))}${note(bits)}`+(files.length?`<div class="gov-links posted-files">${files.map(g=>external(postedFec(g.cid,g.file),`FEC report ${g.file}, filed ${postedAp(g.filed)}${amends(g)}`)).join('')}</div>`:'')+
    (s.reach.length?note(postedReachText(s)):'')+postedNotes(s,'gifts')+'</section>';
}
function postedReachText(s){
  const g=r=>s.reach.filter(x=>x.what.startsWith(r)), given=sum(g('given'),r=>r.usd), own=sum(g('own'),r=>r.usd), party=g('party');
  return `A joint fundraising committee shares what it receives. Of ${cash(given)} that Anthropic’s employees gave to ${esc(s.short)}’s joint committees by those committees’ own reports, ${esc(s.short)}’s other committees report receiving ${cash(own)} in the givers’ names`+(party.length?`, and party committees report ${cash(sum(party,r=>r.usd))} (${esc([...new Set(party.map(r=>r.what.replace('party committee: ','')))].join(', '))})`:'')+'.'+(given>own+sum(party,r=>r.usd)?' The rest is in no recipient’s report read here.':'');
}
function postedChannels(s){
  if(!s.channels.length)return s.noChannels?`<section class="staff-group">${band('Anthropic’s PAC, and lobbyists named for Anthropic')}${note(esc(s.noChannels))}</section>`:'';
  const by=groupBy(s.channels,'channel');
  return `<section class="staff-group">${band('Anthropic’s PAC, and lobbyists named for Anthropic',postedExport(s,'channels'))}${note([...by].map(([k,v])=>`${esc(k)}: ${cash(sum(v,r=>r.usd))} in ${wordCount(v.length,'gift')}.`).join(' ')+' These are not employees’ gifts and are in no total above. An outside firm has other clients, and a lobbyist’s gift is that person’s own money.')}`+
    table(postedTh([['Giver','namecol'],['Date'],['Amount','amount'],['To'],['Where it is reported']]),s.channels.map(r=>postedRow(r.giver,r.firm||'The company’s PAC',[['Date',esc(postedAp(r.date))],['Amount',cash(r.usd),'amount'],['To',esc(postedName(r.to))],['Where it is reported',external(r.url,r.firm?'LD-203 report':'FEC report '+r.file),'gov-links']])).join(''),'directory staff-grid')+'</section>';
}
const postedPayments=s=>s.notes.some(n=>n.place==='payments')?`<section class="staff-group">${band('Paid to Anthropic, the company')}${postedNotes(s,'payments')}</section>`:'';
function postedEmployers(s){
  const out=[];for(const [of,rows] of groupBy(s.employers,'of')){const tot=rows.find(r=>r.kind==='total');out.push({of,tot,rows:rows.filter(r=>r.kind==='employer').map(r=>({...r,share:pct(r.usd,tot.usd,2)})),ours:rows.filter(r=>r.kind==='Anthropic as written').map(r=>({...r,share:pct(r.usd,tot.usd,2)}))});}
  return out;
}
function postedEmployerHtml(s){
  const c=postedCalc(s);if(!s.employers.length)return s.noEmployers?`<section class="staff-group">${band('The largest employers in the same filings')}${note(esc(s.noEmployers))}</section>`:'';
  return `<section class="staff-group">${band('The largest employers in the same filings',postedExport(s,'employers'))}`+postedEmployers(s).map(e=>`<h3>${esc(postedName(e.of))}</h3>`+
    table(postedTh([['Employer, as written','namecol'],['Amount','amount'],['People','amount'],['Share','amount']]),e.rows.map(r=>postedRow(postedName(r.employer),'',[['Amount',cash(r.usd),'amount'],['People',count(r.people),'amount'],['Share',r.share,'amount']])).join(''),'directory staff-grid posted-employers')+
    note(`The ${numberWord(e.rows.length)} largest employers in these filings. Gifts with no employer given, and from people who wrote retired or self-employed, are left out. Share: of the ${cash(e.tot.usd)} in ${esc(e.tot.employer)}${e.tot.people?` (${count(e.tot.people)} ${e.tot.people===1?'person':'people'})`:''}.`+(c.back.length&&e.rows.some(r=>/^anthropic$/i.test(r.employer))?` The Anthropic line includes the one gift the campaign gave back (${cash(sum(c.back,g=>g.usd))}).`:'')+(e.ours.length>1||e.ours.length&&!e.rows.some(r=>r.employer===e.ours[0].employer)?` Names are counted as written. Filed with Anthropic: ${e.ours.map(r=>`“${esc(r.employer)}” ${cash(r.usd)} from ${wordCount(r.people,'person','people')}`).join('; ')}.`:e.ours.length?'':postedOtherSpelling(c,e)))).join('')+'</section>';
}
// Names are counted as written, so a second spelling of Anthropic is a line of its own.
function postedOtherSpelling(c,e){
  const row=e.rows.find(r=>/^anthropic$/i.test(r.employer)), more=row?sum(c.live,g=>g.usd)-row.usd:0;
  return row&&c.live.every(g=>g.by.startsWith('the committee'))&&new Set(c.live.map(g=>g.cid)).size===1&&more>0?` Names are counted as written: another ${cash(more)} from Anthropic’s employees is filed under other spellings of the name.`:'';
}
const postedGroupsHtml=s=>!s.groups.length?'':`<section class="staff-group">${band('Donors by kind of employer',postedExport(s,'employers'))}`+
  table(postedTh([['Group','namecol'],['Donors','amount'],['Gifts','amount'],['Share','amount']]),postedDesc(s.groups,r=>r.usd).map(r=>postedRow(r.group,'',[['Donors',count(r.donors),'amount'],['Gifts',cash(r.usd),'amount'],['Share',pct(r.usd,sum(s.groups,x=>x.usd),1),'amount']])).join(''),'directory staff-grid')+
  note('Groups come from the employer written on each filing. A donor is counted once; dollars are the lines in each group.')+'</section>';
// every form of the person's name on the ad lines, and how each was matched
function postedNamesHtml(s){
  if(!s.names.length)return '';
  return `<details class="details posted-names"><summary>${esc(`The ${wordCount(s.names.length,'form')} of the name on the ad lines`)}</summary><div>${note('A line is matched by the candidate id it gives; where it gives none, or a committee’s id, by the name. Every form counted is listed.')}`+
    table(postedTh([['Name as filed','namecol'],['Candidate id'],['Matched by'],['Lines','amount'],['For','amount'],['Against','amount']]),s.names.map(r=>postedRow(r.filed,'',[['Candidate id',r.id?esc(r.id):postedNone],['Matched by',esc(r.by==='name'?'The name':'The candidate id')],['Lines',count(r.lines),'amount'],['For',r.forUsd?cash(r.forUsd):postedNone,'amount'],['Against',r.againstUsd?cash(r.againstUsd):postedNone,'amount']])).join(''),'directory staff-grid')+'</div></details>';
}
// the spending lines that name the campaign, where the record has them line by line
function postedNamedHtml(s){
  if(!s.named.length)return '';
  const by=postedDesc([...groupBy(s.named,'group')].map(([g,rows])=>({g,rows,usd:sum(rows,r=>r.usd)})),x=>x.usd);
  return `<h3>Spending lines that name the campaign</h3>${note(`${capital(wordCount(s.named.length,'line'))} of spending by ${numberWord(by.length)} outside groups name${s.named.length===1?'s':''} the campaign, ${cash(sum(s.named,r=>r.usd))} in all. Some also name other candidates.`)}`+
    table(postedTh([['Group','namecol'],['Amount','amount'],['Lines','amount'],['What the lines say']]),by.map(x=>postedRow(x.g,'',[['Amount',cash(x.usd),'amount'],['Lines',count(x.rows.length),'amount'],['What the lines say',x.rows.slice(0,3).map(r=>`<small>${esc(postedAp(r.date))}: ${esc(r.purpose)}, ${cash(r.usd)}</small>`).join('')+(x.rows.length>3?`<small>and ${count(x.rows.length-3)} more lines in the download</small>`:'')]])).join(''),'directory staff-grid posted-named')+`<div class="posted-more">${postedExport(s,'ads','Download the lines')}</div><h3>What each outside group spent in all</h3>`;
}
// Every committee the record lists with ads or spending in the race, with its largest funders.
function postedFunderRows(s){
  const c=postedCalc(s);
  return postedDesc(s.funders.filter(f=>f.kind==='committee').map(f=>{const a=c.committees.find(x=>x.cid===f.cid)||null;
    return {cid:f.cid,committee:f.committee,ads:a?a.usd:f.ads,forUs:a?a.forUs:0,againstUs:a?a.againstUs:0,rest:a?a.usd-a.forUs-a.againstUs:0,lines:!!a,funders:s.funders.filter(x=>x.kind==='funder'&&x.cid===f.cid&&x.committee===f.committee),origin:f.origin};}).concat(c.committees.filter(x=>!s.funders.some(f=>f.kind==='committee'&&f.cid===x.cid)).map(x=>({cid:x.cid,committee:x.name,ads:x.usd,forUs:x.forUs,againstUs:x.againstUs,rest:x.usd-x.forUs-x.againstUs,lines:true,funders:[],origin:'ads.tsv, its ad lines'}))),x=>x.ads);
}
const postedFunderCsv=r=>({committee:r.committee,committee_id:r.cid,ads_or_spending_usd:(r.ads/100).toFixed(2),for_usd:r.lines?(r.forUs/100).toFixed(2):'',against_usd:r.lines?(r.againstUs/100).toFixed(2):'',other_candidates_usd:r.lines?(r.rest/100).toFixed(2):'',
  largest_funders:r.funders.map(f=>`${f.funder} ${(f.usd/100).toFixed(2)}${f.note?` (${f.note})`:''}`).join(' | '),origin:r.origin});
function postedOutsideHtml(s){
  const c=postedCalc(s), all=postedFunderRows(s), top=all.slice(0,8);if(!all.length)return `<section class="staff-group">${band('Outside money in the race')}${note(esc(s.noAds))}</section>`;
  const list=(rows,fn)=>rows.slice(0,8).map(x=>`${esc(postedName(x.name))} ${cash(fn(x))}`).join('; ')+(rows.length>8?`; and ${count(rows.length-8)} more`:'');
  const lead=c.ads.length?`Outside ads in the race: ${cash(c.adsUsd)} by ${wordCount(c.committees.length,'committee')}. `+(c.backers.length?`${cash(c.backersUsd)} by the ${count(c.backers.length)} that ran ads for ${esc(s.short)} and none against, counting their ads against other candidates. ${cash(sum(c.committees,x=>x.forUs))} of the ads were for ${esc(s.short)}. `:`None of them ran an ad for ${esc(s.short)} by name. `)+(c.against.length?`${cash(c.againstUsd)} in ads against ${esc(s.short)} by ${wordCount(c.against.length,'committee')}: ${list(c.against,x=>x.againstUs)}.`:`No ad against ${esc(s.short)} by name is on file.`):esc(s.noAds);
  return `<section class="staff-group">${band('Outside money in the race, and who paid for it',postedExport(s,'funders'))}${prose(lead)}${postedNamedHtml(s)}`+
    table(postedTh([['Committee','namecol'],[c.ads.length?'All its ads in the race':'What it spent','amount'],...(c.ads.length?[['For '+s.short,'amount'],['Against '+s.short,'amount']]:[]),['Largest funders']]),top.map(r=>postedRow(postedName(r.committee),'',[[c.ads.length?'All its ads in the race':'What it spent',cash(r.ads),'amount'],...(c.ads.length?[['For '+s.short,r.forUs?cash(r.forUs):postedNone,'amount'],['Against '+s.short,r.againstUs?cash(r.againstUs):postedNone,'amount']]:[]),
      ['Largest funders',r.funders.length?r.funders.map(f=>`<small>${esc(postedName(f.funder))} ${cash(f.usd)}${f.note?' ('+esc(f.note)+')':''}</small>`).join(''):'<span class="quiet">None in the record</span>']])).join(''),'directory staff-grid posted-outside')+
    note(`${all.length>top.length?`The ${numberWord(top.length)} largest of ${count(all.length)}; the download has them all. `:''}Funders are each committee’s own receipts as its reports write them. A funder’s money is not traced to a given ad.`)+
    (c.ads.length?`<div class="posted-more">${postedExport(s,'ads','Download every ad line')}</div>${postedNamesHtml(s)}`:'')+'</section>';
}
function postedCalifornia(s){
  if(!s.california.length)return '';
  const named=s.bills.filter(b=>b.fact==='named in a report'), author=s.bills.find(b=>b.fact==='author');
  return `<section class="staff-group">${band('Anthropic in California',postedExport(s,'california'))}${table(postedTh([['Date','namecol'],['What'],['Amount','amount'],['Where it is reported']]),
    sorted(s.california,r=>r.date).map(r=>postedRow(postedAp(r.date),'',[['What',esc({registration:'Anthropic registers to lobby',report:`Anthropic’s quarterly report${r.period?' for '+r.period.replace('-',' '):''}${named.some(b=>b.filing===r.filing)?', naming '+named.filter(b=>b.filing===r.filing).map(b=>b.bill).join(' and '):''}`,'payment to firm':'Payment to '+r.payee,'state gift':'An employee’s gift to '+r.payee}[r.kind])],
      ['Amount',r.usd==null?'<span class="quiet">—</span>':cash(r.usd),'amount'],['Where it is reported',r.filing?external(postedCaUrl(r.filing),'Filing '+r.filing):'California campaign filing','gov-links']])).join(''),'directory staff-grid posted-ca')}`+
    note(`The payments cover every California issue the firm worked on, not only these bills. ${author?`The bill record names SB 53’s author: “${esc(author.passage)}.” ${external(author.url,'Read SB 53')}`:''}`)+'</section>';
}
const postedPfaHtml=s=>!s.pfa.length?'':`<section class="staff-group">${band('Public First Action’s gifts',postedExport(s,'public-first'))}${note(`${wordCount(s.pfa.length,'gift')} to ${numberWord(postedCalc(s).pfaTo)} committees, ${cash(postedCalc(s).pfaUsd)}, read from the committees’ FEC reports.`)}</section>`;
function postedLimits(s){
  const n=s.notices;
  return `<section class="staff-group">${band('Limits')}`+prose('A record is not an allegation. A contribution is not a vote. A gift from an employee is that person’s own money, not the company’s. A lobbying report names a bill, not a position. This page states dates, not a motive.',
    s.kind==='state'?'Employers and occupations are as filed. The state filings read here end at the dates printed on the cards; a later report can add gifts.':'Employers are as filed. Reports read here run through those filed by early December 2026; a later report or an amended one can change a figure.',
    ...(n.length||s.pending.length?[`Not public yet: ${n.length?`${wordCount(n.length,'notice')} of ads in the race, filed within 24 or 48 hours, that no report line matches yet (${cash(sum(n,r=>r.usd))} at most). They are not counted here. `:''}${s.pending.map(p=>esc(capital(p.item.replace(/\.$/,''))+'.')).join(' ')}`]:[]))+'</section>';
}
function postedSourcesHtml(s){
  const r=s.results[0], camp=s.kind==='federal'&&s.campaign?external(`https://www.fec.gov/data/committee/${s.campaign}/`,`${postedName(s.campaignName)} at the FEC`,'textlink'):'';
  const member=people.find(p=>p.chamber==='Senate'&&p.name.split(' ').pop()===s.short&&p.name.split(' ')[0]===s.name.split(' ')[0]);
  return sourceLinks([member?link('member/'+member.key,s.name+' on this site','textlink'):s.key==='wiener'?link('network/CAND:H8CA11116',s.name+' in the wider network study','textlink'):'',s.bills.length?link('release','Who could stop a release? (SB 53 is read there)','textlink'):'',camp,
    r&&r.url?external(r.url,`Election result, ${r.by}`,'textlink'):'',s.postedUrl?external(s.postedUrl,'The post on X','textlink'):'',s.pfa.length?orgLink('public-first-action','Public First Action'):'',orgLink('anthropic','Anthropic'),s.funders.length&&s.kind==='federal'?link('funds','Outside committees','textlink'):'',link('analysis/cards','The other sets of cards','textlink')].filter(Boolean));
}
// The downloadable tables: one family for all the sets, each row with its set; a page's button gives that set's rows of the same table.
// The page, the Data page and the tests read this list. A column that no row fills is left out.
const postedFamilies=[['cards','the cards','The text of each posted card.'],['compare','card figures and the record today','Each figure on the posted cards beside the record’s figure today.'],
  ['gifts','employees’ gifts','Each gift line with employer Anthropic.'],['timeline','the gifts and the acts, by date','One row per month for each set: gifts, ads and dated events.'],
  ['range','employees’ gifts and the company’s money','Kept apart, with what each end assumes.'],['reach','where the joint committees’ money went','What the recipients report.'],
  ['channels','Anthropic’s PAC and lobbyists named for Anthropic','Each gift.'],['employers','the largest employers, and donors by kind of employer','As the filings write them.'],
  ['funders','outside committees and who paid for them','Each committee with its ads or spending and its largest funders.'],['ads','outside ads','Each counted ad line by committee and side, with the name as filed; for Alaska, the spending lines that name the campaign.'],
  ['california','Anthropic in California','Registration, quarterly reports, payments to the lobbying firm and a state gift.'],['public-first','Public First Action’s gifts','Its gifts to political committees, from the recipients’ reports.']];
function postedSetRows(s,id){
  const of=(rows,write)=>rows.map(write);
  return {cards:()=>of(s.cards,postedCardCsv(s)),compare:()=>of(postedCompare(s),postedCompareCsv),gifts:()=>of(s.gifts,postedGiftCsv),timeline:()=>of(postedTimeline(s).rows,postedTimeCsv),range:()=>of(s.ends,postedEndCsv),
    reach:()=>of(s.reach,postedReachCsv),channels:()=>of(s.channels,postedChannelCsv),employers:()=>[...of(postedEmployers(s).flatMap(e=>[...e.rows,...e.ours]),postedEmpCsv),...of(s.groups,postedGroupCsv)],
    funders:()=>of(postedFunderRows(s),postedFunderCsv),ads:()=>[...of(s.ads,postedAdCsv(s)),...of(s.named,postedNamedCsv)],california:()=>of(s.california,postedCaCsv),'public-first':()=>of(s.pfa,postedPfaCsv)}[id]();
}
const postedTableCache=new Map();
function postedTable(id){
  if(postedTableCache.has(id))return postedTableCache.get(id);
  const ads=postedSets.find(s=>s.ads.held)?.ads,known=heldFacts()?.posted[id];
  if(ads&&known)return standIn(ads.held.names,known[0],known[1],[],()=>postedTable(id));
  let rows=postedSets.flatMap(s=>postedSetRows(s,id).map(r=>({...r,set:s.key})));
  // two sets show the same gifts by Public First Action: each gift is one row, with both sets named
  if(id==='public-first'){const by=new Map();for(const r of rows){const k=[r.to_id,r.date,r.amount_usd,r.fec_file,r.fec_line].join('|');if(by.has(k))by.get(k).set+=', '+r.set;else by.set(k,r);}rows=[...by.values()];}
  const keys=['set',...new Set(rows.flatMap(r=>Object.keys(r)))].filter((k,i,a)=>a.indexOf(k)===i&&rows.some(r=>r[k]!==''&&r[k]!=null));
  const out=rows.map(r=>Object.fromEntries(keys.map(k=>[k,r[k]??''])));postedTableCache.set(id,out);return out;
}
const postedTables=()=>postedFamilies.map(([id,title,about])=>[id,title,about,postedTable(id)]);
const postedOwn=(s,id)=>postedTable(id).filter(r=>r.set.split(', ').includes(s.key));
function postedExport(s,id,title){const rows=postedOwn(s,id);return title?exportButton(`posted-${id}-${s.key}`,rows,x=>x,title):exportButton(`posted-${id}-${s.key}`,rows);}
// the plain lines that belong to one section of the page, each with its filings
const postedNotes=(s,place)=>s.notes.filter(n=>n.place===place).map(n=>note(esc(n.text)+(n.links.length?' '+n.links.map(([t,u])=>external(u,t)).join(' '):''))).join('');
function postedPage(s){
  if(!s)return postedIndex();
  const c=postedCalc(s), rows=postedCompare(s), diff=rows.filter(r=>!r.same), none=diff.filter(postedNoReason);
  setTitle(s.name+': the story told in cards');
  const title=`${c.givers} people who list Anthropic as employer gave ${s.name}’s ${s.to} ${cash(c.total)}`, printed=+(s.cards[0].text.match(/\b1 \/ (\d+)\b/)||[])[1], result=postedResult(s);
  return container(bread([['analysis','Analysis'],['analysis/cards','Stories told in cards'],[null,s.name]])+
    `<article class="story posted-page"><header><div>${stamp('Stories told in cards')}<h1>${esc(title)}</h1><p class="lead">${esc(`${s.lead}${result?' '+result:''} This page shows the ${numberWord(s.cards.length)} cards posted on X about ${s.short}, then each card’s figures as the record gives them today, then the gifts and the acts by date.`)}</p>
    <div class="article-meta"><span>${esc(s.office)}</span>${shared('Copy story link')}</div></div></header>
    <div class="article-body">${typeof pageCard==='function'?pageCard('analysis/'+s.route):''}`+
    prose(esc(s.postedNote)+(s.postedUrl?' '+external(s.postedUrl,'Open the post'):'')+(printed>s.cards.length?` The cards number themselves 1 to ${printed}; cards 1 to ${s.cards.length} were posted and are shown here.`:'')+' The cards are shown as posted.'+(s.noResult?' '+esc(s.noResult):''),
      `Under each card, its figures are counted again from the filings on file today. ${diff.length?`${capital(wordCount(rows.length,'figure'))} are compared and ${count(diff.length)} differ. The note beside each difference gives the reason${none.length?`; for ${numberWord(none.length)} of them the record does not show why, or not in full`:''}.`:`${capital(wordCount(rows.length,'figure'))} are compared and all are the same.`} Card text is quoted as posted.`)+
    `<section class="staff-group posted-cards">${band('The cards as posted',postedExport(s,'compare','Download the comparison'))}${s.cards.map(card=>postedCardBlock(s,card,rows)).join('')}</section>`+
    postedTimelineHtml(s)+postedRange(s)+postedGifts(s)+postedChannels(s)+postedPayments(s)+postedEmployerHtml(s)+postedGroupsHtml(s)+postedOutsideHtml(s)+postedCalifornia(s)+postedPfaHtml(s)+
    `<section class="staff-group">${band('The cards’ text',postedExport(s,'cards'))}${note('The text of each card as posted, with its image file.')}</section>`+postedLimits(s)+postedSourcesHtml(s)+`</div></article>`);
}
const postedEntry=s=>anchor(href('analysis/'+s.route),`<img class="posted-thumb" src="${postedImg(s.cards[0])}" width="${s.cards[0].w}" height="${s.cards[0].h}" alt="" loading="lazy"><div><span class="eyebrow">${esc(`${s.office} · ${wordCount(s.cards.length,'card')}`)}</span><h3>${esc(s.name)}</h3><p>${esc(s.cards[0].head)}</p></div>`,'feature');
const postedList=()=>`<div class="more-stories posted-list">${postedSets.map(postedEntry).join('')}</div>`;
function postedIndex(){
  setTitle('Stories told in cards');
  return container(bread([['analysis','Analysis'],[null,'Stories told in cards']])+
    `<article class="story"><header><div>${stamp('Analysis')}<h1>Stories told in cards</h1><p class="lead">${esc(`${capital(numberWord(postedSets.length))} sets of cards were posted on X, each about one person: the money, then what the person did, then the dates side by side. Each page shows the cards as posted and, beside every figure, what the record gives today.`)}</p>
    <div class="article-meta"><span>${esc(`${wordCount(sum(postedSets,s=>s.cards.length),'card')}`)}</span>${shared('Copy link')}</div></div></header><div class="article-body"><section class="staff-group">${band('The sets')}${note('The line under each name is the first card’s own headline, as posted. The figure today is on the page.')}${postedList()}</section></div></article>`);
}
const postedGroup=()=>`<section class="posted-group">${band('Stories told in cards',link('analysis/cards','All the sets','textlink'))}${prose('Sets of cards posted on X, each telling one story about one person. Each page shows the cards as posted and the record behind them today.')}${postedList()}</section>`;
const postedSheets=sheet=>band('Stories told in cards')+note('One table of each kind for all the sets; the first column names the set.')+postedTables().map(([id,t,d,rows])=>sheet(capital(t),d,'posted-'+id,rows)).join('');
