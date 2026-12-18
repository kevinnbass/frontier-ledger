'use strict';
// Who pays for METR? One testing group's money, from documents only: tax returns, announcements, its own words, and what no document shows.
const metrData=data.safety.metr;
const metrPay=metrData.payments, metrBy=indexBy(metrPay,'id');
const metrIn=s=>metrPay.filter(r=>r.section===s);
const metrFiled=metrIn('filed'), metrAnnounced=metrIn('announced'), metrNamed=metrIn('supporter');
const [metrT24,metrT25]=metrData.totals;
const metrBarSum=k=>sum(metrPay.filter(r=>r.bar===k),r=>r.usd);
// 2024: ARC's transfer at the spin-off as METR's own return values it, the other named payments, the rest. 2025: named, the rest.
const metrBars=[
  {label:metrT24.period,total:metrT24.usd,doc:metrT24,parts:[['arc','ARC’s transfer at the spin-off',metrBarSum('2024-arc')],['named','Other named givers',metrBarSum('2024')]]},
  {label:metrT25.period,total:metrT25.usd,doc:metrT25,parts:[['named','Named givers',metrBarSum('2025')]]}];
for(const b of metrBars)b.parts.push(['rest','No document names the giver',b.total-sum(b.parts,p=>p[2])]);
const metrNamedShare=b=>sum(b.parts.filter(p=>p[0]!=='rest'),p=>p[2]);
const metrColor={arc:'var(--blue)',named:'var(--teal)',rest:'var(--faint)'};
// METR gives the Audacious amounts as approximate: shown as "About $38 million", computed from the line.
const metrApprox=r=>/^(approximately|around) /i.test(r.printed||'');
const metrAmount=r=>r.usd==null?'<span class="quiet">No amount</span>':capital(metrMoney(r));
// Amounts named in a text by line id ({P55}) or by the row's own value ({usd}), filled from the data.
const metrFill=s=>s.replace(/\{(P\d+)\}/g,(_,id)=>metrMoney(metrBy.get(id)));
const metrWhat=r=>r.what.replace('{usd}',()=>cash(r.usd*100));
const metrLoans=metrIn('loan');
const metrMoney=r=>metrApprox(r)?`about $${(r.usd/1e6).toLocaleString('en-US')} million`:r.cur==='EUR'?'€'+r.usd.toLocaleString('en-US'):cash(r.usd*100);
// The tax-return lines in two groups: to METR, then to ARC before the spin-off. ARC's transfer at the spin-off (its lines and METR's) is one row, shown at METR's value.
const metrTransfer=metrFiled.filter(r=>r.kind.startsWith('transfer')), metrTransferRow=metrTransfer.find(r=>r.bar==='2024-arc'), metrArcTotal=metrTransfer.find(r=>r.rel==='sum');
const metrFiledGroups=[['To METR',metrFiled.filter(r=>r.to==='METR'&&(r===metrTransferRow||!metrTransfer.includes(r)))],['To the Alignment Research Center, in years up to the spin-off',metrFiled.filter(r=>r.to==='ARC')],['To RAND, for Project Canary',metrFiled.filter(r=>r.to==='RAND')]];
// ARC's group: the four largest lines in the table, the rest behind a fold, each part in date order.
const metrArcRows=metrFiledGroups[1][1], metrArcTop=new Set(metrArcRows.slice().sort((a,b)=>b.usd-a.usd).slice(0,4)), metrArcMore=metrArcRows.filter(r=>!metrArcTop.has(r));
// Announced lines: a line that repeats another or is part of one (same, part, sumto) goes into a closed block under the table. The lines to ARC's evaluations team come after METR's.
const metrHidden=r=>['same','part','sumto'].includes(r.rel), metrArcTeam=r=>/^ARC.s evaluations team$/.test(r.to);
const metrShown=[...metrAnnounced.filter(r=>!metrHidden(r)&&!metrArcTeam(r)),...metrAnnounced.filter(r=>!metrHidden(r)&&metrArcTeam(r))], metrMore=metrAnnounced.filter(metrHidden);
// The order a reader meets the lines in, for "above" and "below".
const metrOrder=[...metrFiledGroups.flatMap(([,rows])=>rows.flatMap(r=>r===metrTransferRow?metrTransfer:[r])),...metrShown,...metrMore].map(r=>r.id);
// Where a line stands for a reader: the tax-return table, its fold of more lines to ARC, the announced table, or its fold of lines that repeat.
const metrPlace=x=>x.section!=='announced'?(metrArcMore.includes(x)?'arc-more':'filed'):metrMore.includes(x)?'more':'shown';
const metrPlaceWords={filed:'in Payments shown in tax returns','arc-more':'in Payments shown in tax returns, among the more lines to ARC',shown:'in Grants and pledges announced',more:'in Grants and pledges announced, among the lines that repeat'};
// "above" or "below" only for a line in the same table that a reader sees without opening a fold; otherwise the table and fold are named.
const metrInSight=(x,r)=>metrPlace(x)===metrPlace(r)||(metrPlace(x)==='filed'&&metrPlace(r)==='arc-more')||(metrPlace(x)==='shown'&&metrPlace(r)==='more');
// ARC's lines from a year that ends after the spin-off (METR's transfer row is dated at the spin-off).
const metrAfterSpin=r=>r.to==='ARC'&&r.section==='filed'&&r.sort>metrTransferRow.sort;
const metrList=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const metrShort=r=>r.giver.replace(/\s*\(.*\)$/,'').split(',')[0];
// Short words for the lines a note points to: "Jaan Tallinn’s $1,846,000 below".
function metrLabels(r){
  const here=metrOrder.indexOf(r.id), refs=r.refs.map(id=>metrBy.get(id)), by=new Map();
  for(const x of refs){const k=metrShort(x);if(!by.has(k))by.set(k,[]);by.get(k).push(x);}
  const places=[...new Set(refs.map(metrPlace))];
  const where=!refs.every(x=>metrInSight(x,r))?(places.length===1?' '+metrPlaceWords[places[0]]:''):refs.every(x=>metrOrder.indexOf(x.id)<here)?' above':refs.every(x=>metrOrder.indexOf(x.id)>here)?' below':'';
  return [...by].map(([k,xs])=>`${k}’s ${xs.map(x=>x.usd==null?'line':metrMoney(x)).join(' and ')}`).join(' and ')+where;
}
// Plain words for a line that repeats another or is part of it, computed from the line it points to.
function metrRelation(r){
  if(r.listed)return `Jaan Tallinn’s own list gives ${metrMoney(r)} on ${date(r.listed)} as paid through Founders Pledge. Founders Pledge’s return does not name the donor.`;
  if(!r.rel)return '';
  const the=metrLabels(r);
  if(r.rel==='part')return `Part of ${the}.`;
  if(r.rel==='same')return `Same money as ${the}.`;
  if(r.rel==='sum')return `${r.refs.map(id=>metrMoney(metrBy.get(id))).join(' plus ')}, the lines above.`;
  if(r.rel==='via'){const x=metrBy.get(r.refs[0]);return `Jaan Tallinn’s own list gives ${metrMoney(x)} on ${x.when} as paid through Founders Pledge${metrInSight(x,r)?'':` (the line “${x.giver}, ${x.when}” ${metrPlaceWords[metrPlace(x)]})`}. Founders Pledge’s return does not name the donor.`;}
  if(r.rel==='match')return `Same amount and year as ${the}${r.refs.length>1?', together':''}. No document links them.`;
  if(r.rel==='sumto'){const i=metrAnnounced.indexOf(r), two=metrAnnounced.slice(i-2,i);return `With ${metrShort(two[0])}’s ${two.map(metrMoney).join(' and ')}, adds up to ${the}. No document links them.`;}
  if(r.rel==='tied')return `A matching pledge with ${the}. Paid only if other money is raised.`;
  return '';
}
const metrPayCsv=r=>({line:r.id,shown_in:{loan:'Payments shown in tax returns (loans, under the ARC line)',filed:'Payments shown in tax returns',announced:'Grants and pledges announced',supporter:'Supporters named without an amount',credit:'Work with AI companies'}[r.section],giver:r.giver,to:r.to,when:r.when,amount:r.usd??'',currency:r.usd==null?'':r.cur||'USD',what:r.what,
  relation:metrRelation(r),payer_as_printed:r.payer,amount_as_printed:r.printed||'',kind:r.kind,period_as_printed:r.period||'',purpose_as_printed:r.purpose||'',document:r.doc,url:r.url,note:r.note||''});
const metrCompanyCsv=r=>({company:r.company,what:metrWhat(r),date:r.day,date_is:r.kind==='read'?'date the page was read':'date of the document',value_usd:r.usd??'',document:r.doc,url:r.url});
const metrUnknownCsv=r=>({question:r.q||r.question,what_was_searched:metrFill(r.searched||r.what_was_searched),answer_found:r.answer,who_could_answer:r.who,research_wording:r.q?r.question:'',research_searched:r.q?r.what_was_searched:''});
const metrDoc=r=>external(r.url,r.doc);

// One period's bar: what METR reports, split by whether a document names the giver.
const metrBar=(b,max)=>`<div style="margin:18px 0 22px">
    <p style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px"><strong>${esc(b.label)}</strong><span>${cash(b.total*100)} reported · ${pct(metrNamedShare(b),b.total,1)} named</span></p>
    <div role="img" aria-label="${esc(b.label+': '+b.parts.map(p=>p[1]+' '+cash(p[2]*100)).join(', '))}" style="display:flex;width:${(100*b.total/max).toFixed(2)}%;height:34px;border:1px solid var(--line);background:var(--soft)">${b.parts.map(p=>`<i style="display:block;flex:none;width:${(100*p[2]/b.total).toFixed(3)}%;min-width:${p[2]?2:0}px;background:${metrColor[p[0]]}"></i>`).join('')}</div>
    <ul style="list-style:none;padding:0;margin:8px 0 0;display:flex;flex-wrap:wrap;gap:4px 18px;font-size:14px">${b.parts.map(p=>`<li><i style="display:inline-block;width:11px;height:11px;margin-right:6px;vertical-align:-1px;background:${metrColor[p[0]]};border:1px solid var(--line)"></i>${esc(p[1])} <b>${cash(p[2]*100)}</b></li>`).join('')}</ul></div>`;
function metrFigure(){
  const max=Math.max(...metrBars.map(b=>b.total));
  return `<section class="inline-figure metr-figure">${band('What METR reports, and the part a document names')}`+metrBars.map(b=>metrBar(b,max)).join('')+
    caption(`Contributions as METR reports them: its federal return for ${esc(metrT24.period)} and its Washington charity filing for ${esc(metrT25.period)}. The named parts are lines in other bodies’ tax returns. Vanguard Charitable’s ${cash(metrBy.get('P07').usd*100)} was paid in its year from July 2024 to June 2025, so it could fall in either period. It is left out of both bars. ARC’s own return gives ${cash(metrBy.get('P03').usd*100)} for the spin-off, ${cash((metrBy.get('P03').usd-metrBy.get('P04').usd)*100)} more than METR’s figure used here.`)+'</section>';
}
function metrFiledRow(r){
  if(r===metrTransferRow){
    const docs=[r,metrArcTotal].filter((x,i,a)=>a.findIndex(y=>y.url===x.url)===i);
    return `<tr><th scope="row"><span class="table-name"><strong>${esc(r.giver)}</strong></span><small>${esc(`The spin-off, as METR’s return values it. ARC’s return gives ${metrMoney(metrArcTotal)}`)}</small><small>${esc(metrLoanText())}</small></th><td data-label="Year">${esc(r.when)}</td><td data-label="Amount" class="amount">${metrAmount(r)}</td><td data-label="Document" class="gov-links">${docs.map(metrDoc).join('')}</td></tr>`;
  }
  return `<tr><th scope="row"><span class="table-name"><strong>${esc(r.giver)}</strong></span>${r.what!=='Paid'?`<small>${esc(r.what)}</small>`:''}${metrAfterSpin(r)?`<small class="metr-late">${esc(`Year ends ${longDate(r.sort)}, after the spin-off`)}</small>`:''}${r.rel||r.listed?`<small>${esc(metrRelation(r))}</small>`:''}</th><td data-label="Year">${esc(r.when)}</td><td data-label="Amount" class="amount">${metrAmount(r)}</td><td data-label="Document" class="gov-links">${metrDoc(r)}</td></tr>`;
}
// The loans both 2024 returns show between ARC and METR, in each return's own figures.
function metrLoanText(){
  const f=(doc,from)=>metrLoans.filter(r=>r.what.includes(doc)&&r.giver===from);
  const one=doc=>`${metrMoney(f(doc,'Alignment Research Center')[0])} from ARC to METR and ${metrMoney(f(doc,'METR')[0])} from METR to ARC`;
  return `Both returns also show loans or loan guarantees between ARC and METR in 2024. METR’s return gives ${one('METR’s')}. ARC’s return gives ${one('ARC’s')}. These are loans, not gifts, and are not in the chart.`;
}
function metrFiledTable(){
  return `<section class="staff-group">${band('Payments shown in tax returns',exportButton('metr-payments',metrPay,metrPayCsv))}`+
    metrFiledGroups.map(([head,rows],i)=>{
      const head4=th('Giver','namecol')+th('Year')+th('Amount','amount')+th('Document'), grid=rows=>table(head4,rows.map(metrFiledRow).join(''),'directory staff-grid metr-filed');
      if(i===1){
        const late=metrArcRows.filter(metrAfterSpin), lateEnd=[...new Set(late.map(r=>r.sort))];
        const team=metrArcRows.filter(r=>/EVALS/i.test(r.purpose||'')), matched=metrArcRows.filter(r=>r.rel==='match');
        return `<h3 class="metr-sub">${esc(head)}</h3>`+grid(metrArcRows.filter(r=>metrArcTop.has(r)))+
          (metrArcMore.length?`<details class="details metr-more metr-arc-more"><summary>Show ${wordCount(metrArcMore.length,'more line')} to ARC</summary><div>${table(head4,metrArcMore.map(metrFiledRow).join(''),'directory staff-grid metr-filed-more')}</div></details>`:'')+
          note(`These ${metrArcRows.length} lines were paid to ARC in years up to the spin-off. ${late.length&&lateEnd.length===1?`${capital(numberWord(late.length))} of them, ${metrList(late.map(r=>`${metrShort(r)}’s ${metrMoney(r)}`))}, are for a year ending ${longDate(lateEnd[0])}, so part of that money may have come after the spin-off. Lines for calendar 2024 are left out for that reason. `:''}Only ${team.map(r=>`${metrShort(r)}’s ${metrMoney(r)} of ${r.when}`).join(' and ')} names ARC’s evaluations team, and ${matched.map(r=>`${metrShort(r)}’s ${metrMoney(r)}`).join(' and ')} matches a recommendation for that team. None of the other lines names the evaluations team. A donor fund such as Vanguard Charitable or the Silicon Valley Community Foundation does not name the donor behind a grant.`);
      }
      if(i===2)return `<h3 class="metr-sub">${esc(head)}</h3>`+grid(rows)+note(`${capital(numberWord(rows.length))} foundation returns for 2024 show ${cash(sum(rows,r=>r.usd)*100)} paid to RAND for Project Canary, which RAND and METR run together. These payments went to RAND, so they are not in the bars. No document shows how much of the Canary money reached METR. These ${numberWord(rows.length)} lines may be part of the ${metrMoney(metrBy.get('P19'))} that METR says was raised through Audacious, so do not add them to it.`);
      return `<h3 class="metr-sub">${esc(head)}</h3>`+grid(rows);
    }).join('')+'</section>';
}
function metrAnnouncedTable(){
  const head=th('Who','namecol')+th('When')+th('Amount','amount')+th('What it is');
  const to=r=>metrArcTeam(r)?`To ARC’s evaluations team, ${(r.when.match(/\d{4}/)||[''])[0]}`.replace(/, $/,''):'To '+r.to.replace(/^A /,'a ');
  const line=r=>`<tr><th scope="row"><span class="table-name"><strong>${esc(r.giver)}</strong></span><small>${esc(to(r))}</small></th><td data-label="When">${esc(r.when)}</td><td data-label="Amount" class="amount">${metrAmount(r)}</td><td data-label="What it is" class="stated">${external(r.url,r.what)}${r.rel?`<small>${esc(metrRelation(r))}</small>`:''}</td></tr>`;
  return `<section class="staff-group">${band('Grants and pledges announced')}${prose('These come from the givers’ own pages, their lists and METR’s posts. A recommendation or pledge is not proof of payment.')}`+
    table(head,metrShown.map(line).join(''),'directory staff-grid metr-announced')+
    (metrMore.length?`<details class="details metr-more"><summary>Show ${wordCount(metrMore.length,'line')} that repeat or are part of these</summary><div>${table(head,metrMore.map(line).join(''),'directory staff-grid metr-announced-more')}</div></details>`:'')+
    note(`Do not add this table to the one above. A recommendation is often paid through a charity whose return then shows the same money, so a sum of both would count it twice. Jaan Tallinn’s list as read ends at ${longDate('2025-03-31')}, so it cannot show whether later recommendations were paid.`)+'</section>';
}
function metrSupporters(){
  const about=metrNamed[0];
  return `<section class="staff-group">${band('Supporters METR names without an amount')}${prose(`METR’s ${external(about.url,'About page')}, read on ${longDate('2026-11-24')}, names these ${metrNamed.length} supporters with no amount or date: ${metrNamed.map(r=>esc(r.giver)).join(', ')}. A copy read on ${longDate('2026-12-10')} has the same list. ${metrNamed.some(r=>r.giver==='AI Security Institute')?' The AI Security Institute is a UK government body.':''} The page also says a small part of its income comes from a contract with the European AI Office.`)}</section>`;
}
function metrFunder(){
  const gv=metrFiled.filter(r=>r.giver==='Good Ventures Foundation'), rand=metrBy.get('P21');
  return `<section class="staff-group">${band('The large AI safety funder',link('safety','Who pays for AI safety work','textlink'))}${prose(
    `No document read shows a payment from ${orgLink('coefficient','Coefficient Giving')} or ${orgLink('goodventures','Good Ventures')} to METR. The funder’s own list of ${safe.grants.length} grants for work on advanced AI has none in METR’s name.`,
    `Good Ventures paid ${orgLink('arc')}, where METR began, ${cash(sum(gv,r=>r.usd)*100)} in its years to June 2022 and June 2023, for general support and for research on AI alignment. Neither line mentions evaluations. In ${esc(rand.when)} the funder, then called Open Philanthropy, ${external(rand.url,'announced')} ${cash(rand.usd*100)} over three years to ${orgLink('rand','RAND')} for Project Canary, which RAND and METR run together. No document says how much of it reaches METR.`)}</section>`;
}
// Lines with the same text, date and source are one row that lists the companies. The download keeps one line per company.
function metrCompanyRows(){
  const by=new Map();
  for(const r of metrData.companies){const k=[r.what,r.day,r.kind,r.url].join('\t');if(!by.has(k))by.set(k,[]);by.get(k).push(r);}
  return [...by.values()];
}
function metrCompanies(){
  const c=metrData.companies, credits=c.filter(r=>r.usd);
  const said=metrData.says.find(r=>r.id==='S04');
  return `<section class="staff-group">${band('Its work with AI companies',exportButton('metr-companies',c,metrCompanyCsv))}${prose(`METR says it takes no payment from AI companies. Its About page says: “${esc(said.text)}.” It reports free use of their models and tokens. It has put a value on ${numberWord(credits.length)} cases: ${credits.map(r=>`${cash(r.usd*100)} for ${esc(r.company==='OpenAI'?'OpenAI credits used in one investigation':'credits from an unnamed developer that attackers used up')}`).join(', and ')}, both its own estimates.`)}`+
    table(th('Companies','namecol')+th('What')+th('Date')+th('Source'),metrCompanyRows().map(g=>{const r=g[0];return `<tr><th scope="row"><span class="table-name"><strong>${esc(g.map(x=>x.company==='xAI'?x.company:capital(x.company)).join(', '))}</strong></span></th><td data-label="What">${esc(capital(metrWhat(r)))}</td><td data-label="Date" class="metr-date">${date(r.day)}</td><td data-label="Source" class="gov-links">${metrDoc(r)}${r.kind==='read'?'<small>The date is when the page was read</small>':''}</td></tr>`;}).join(''),'directory staff-grid metr-companies')+'</section>';
}
function metrQuotes(){
  // The six passages ranked: what bears most on payment, independence and conflicts.
  const rows=sorted(metrData.says.filter(r=>r.show),r=>r.show);
  return `<section class="staff-group">${band('What METR says about its money')}<div class="statements own">${rows.map(r=>`<article><div><p class="caption">${date(r.day)} · ${esc(r.where)}</p><blockquote>${esc(r.text)}</blockquote>${external(r.url,'Open the source')}</div></article>`).join('')}</div></section>`;
}
function metrUnknown(){
  const all=metrData.unknown, rows=sorted(all.filter(r=>r.show),r=>r.show);
  return `<section class="staff-group">${band('What no public document shows',exportButton('metr-unknown',all,metrUnknownCsv))}`+
    table(th('Question','namecol')+th('What was searched'),rows.map(r=>`<tr><th scope="row"><span class="table-name"><strong>${esc(r.q)}</strong></span></th><td data-label="What was searched">${esc(metrFill(r.searched))}</td></tr>`).join(''),'directory staff-grid metr-unknown')+
    note(`The download has all ${all.length} open questions, with the answer found so far and who could answer each.`)+'</section>';
}
function metrPage(){
  const b24=metrBars[0], b25=metrBars[1], promised=metrBy.get('P23');
  return prose(`${orgLink('metr','METR')} (Model Evaluation and Threat Research) is a nonprofit that tests frontier AI models, among them Anthropic’s and OpenAI’s. Its own reports give ${usd(b24.total)} in contributions for May to December 2024 and ${usd(b25.total)} for 2025.`,
      `Tax returns name the giver of only part of it: ${pct(metrNamedShare(b24),b24.total,1)} of the 2024 amount, most of it ARC’s transfer at the spin-off, as METR’s own return values it, and ${pct(metrNamedShare(b25),b25.total,1)} of the 2025 amount. On ${longDate('2026-08-14')}, METR said it had raised commitments of ${promised.printed} in six months, without saying who made those commitments or how much each gave.`)+
    metrFigure()+metrFiledTable()+metrAnnouncedTable()+metrSupporters()+metrFunder()+metrCompanies()+metrQuotes()+metrUnknown()+
    sourceLinks([storyLink('metr','The analysis of METR’s August 2026 announcement'),orgLink('metr','METR’s organization page'),orgLink('arc','ARC’s organization page'),link('safety','Who pays for AI safety work','textlink')]);
}
const metrTitle=()=>['Who pays for METR?',`What tax returns, announcements and METR’s own pages show about the money behind one group that tests AI models, and what they do not show.`];
// A line on METR's organization page.
const metrRole=()=>roleLink('safety/metr','Who pays for METR?',`${metrFiledGroups[0][1].length} payments in tax returns, ${metrShown.length} grants and pledges announced, and what no document shows`);
const metrSheets=sheet=>sheet('Who pays for METR','Payments in tax returns, grants and pledges announced and supporters named, one row per line.','metr-payments',metrPay,metrPayCsv)+
  sheet('METR and AI companies','Work, model access and free credits METR reports with each company.','metr-companies',metrData.companies,metrCompanyCsv)+
  sheet('What no document shows about METR’s money','Open questions, what was searched and who could answer.','metr-unknown',metrData.unknown,metrUnknownCsv);
const metrMatch=q=>matches(norm('who pays for metr model evaluation and threat research funding donors money'),q);
const metrFound=q=>metrMatch(q)?searchSection('AI safety pages',[1],()=>found(href('safety/metr'),'Who pays for METR?','AI safety · Tax returns, grants and what is unknown','receipt'),'safety/metr',q,1):'';
