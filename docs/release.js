'use strict';
// Who could stop a release? Bills, laws and rules read against ten questions, from official texts only. Every count below is computed from data.safety.release.
const rel=data.safety.release;
const relDocs=rel.docs, relBy=indexBy(relDocs);
const relCell=(d,q)=>rel.cells.find(c=>c.doc===d.id&&c.q===q);
const relGroups=[['federal','Federal bills and the Commerce requirement'],['california','California'],['newyork','New York'],['eu','European Union']];
const relText=relDocs.filter(d=>d.law!=='none'), relNone=relDocs.filter(d=>d.law==='none');
// Status kinds: pending, enacted, order, stopped, replaced (none: no official text). The headline counts cover only live texts, pending or enacted.
const relLive=relDocs.filter(d=>d.kind==='pending'||d.kind==='enacted'), relGone=relDocs.filter(d=>d.kind==='stopped'||d.kind==='replaced');
// Question 2 is two facts in cells.tsv, each yes, no or open: official (an official or body can stop a first release or must approve it)
// and wait (the text bars a first release until a step is taken). Every count and list below is taken from these two columns.
const relFact=(d,k)=>(relCell(d,2)||{})[k]||'', relBy2=(k,v)=>relLive.filter(d=>relFact(d,k)===v);
const relNeither=()=>relLive.filter(d=>relFact(d,'official')==='no'&&relFact(d,'wait')==='no');
const relVerdict=(d,q)=>(relCell(d,q)||relCell(d,0)).verdict;
const relLaw=relDocs.filter(d=>d.kind==='enacted'), relBills=relDocs.filter(d=>d.kind==='pending'), relOrders=relDocs.filter(d=>d.kind==='order');
// A narrow wait has a kind: own-step (the step is the developer's own) or one-class (the wait covers only one class of work).
const relNarrow=kind=>relLive.filter(d=>kind?relFact(d,'narrow')===kind:relFact(d,'narrow'));
// The four figures of question 2 over the live texts: the strip at the top of the page and the rules screen of the front page read them here.
const relFour=()=>{const outside=relBy2('wait','yes').filter(d=>!relFact(d,'narrow'));
  return [{k:'official',docs:relBy2('official','yes'),label:'An official or public body can stop it or must approve it'},
    {k:'outside',docs:outside,label:'It must wait for something the developer cannot do alone'},
    {k:'narrow',docs:relNarrow(),label:'It must wait, but the wait is narrow',sub:'A step of the developer’s own, or one class of work'},
    {k:'neither',docs:relNeither(),label:'Neither holds'}].map(r=>({...r,n:r.docs.length}));};
const relFourNote=()=>{const all=relFour().flatMap(r=>r.docs),seen=unique(all).length;
  return (all.length>seen?'A text can count in more than one group. ':'')+(relLive.length>seen?`${capital(numberWord(relLive.length-seen))} of the ${numberWord(relLive.length)} ${relLive.length-seen===1?'is':'are'} in no group, because the text leaves the point open.`:'');};
const relStrip=()=>stats(relFour().map(r=>entry(r.label,`<span data-four="${r.k}">${r.n} of ${relLive.length}</span>`,esc(r.sub||''))),'release-four')+caption(`The first release of an AI model, under the ${numberWord(relLive.length)} pending bills and enacted laws read here, as of ${longDate(rel.read)}. ${relFourNote()}`);
// Short names for lists in sentences.
function relShort(d){
  if(d.law==='order')return d.name.split(',')[0];
  if(d.group==='federal')return d.name.split(',')[0];
  if(d.group==='california')return 'California’s '+d.name.split(' (')[0];
  if(d.group==='newyork')return d.law==='replaced'?'New York’s first RAISE Act text':d.law==='yes'?'New York’s RAISE Act as amended':'New York’s '+d.name.split(' (')[0];
  return 'the EU AI Act';
}
const relJoin=n=>n.length<2?n.join(''):n.slice(0,-1).join(', ')+' and '+n[n.length-1];
const relList=ds=>relJoin(ds.map(relShort));
const relWith=(ds,k)=>ds.map(d=>`${esc(relShort(d))} (${esc(d[k])})`).join('; ');
// Powers of ten as the saved texts print them (10\26\, 10-25, 10 25) are shown with a superscript.
// The power is also given in words, so that 10 with a raised 26 is never read as 1026.
const relPow=n=>`10<sup>${n}</sup> <span class="release-power">[10 to the ${n}th power]</span>`;
const relWords=s=>esc(s).replace(/\b10\\(\d\d)\\/g,(m,n)=>relPow(n)).replace(/\b10-(25|26) integer/g,(m,n)=>relPow(n)+' integer').replace(/than 10 25\b/g,'than '+relPow(25));
const relPowWords=c=>[c.quote,c.quote2||''].map(q=>(q.match(/\b10(?:\\|-| )(25|26)\b/g)||[]).map(m=>'10 to the '+m.slice(-2)+'th power')).flat().filter((x,i,a)=>a.indexOf(x)===i).join('; ');
const relAnswer=c=>c.verdict?`<strong class="release-verdict">${esc(c.verdict)}</strong>${esc(c.answer.slice(c.verdict.length))}`:esc(c.answer);
const relQuote=c=>`<details class="release-words"><summary>${esc(c.section)}${c.quote2?' · '+esc(c.section2):''} · the words</summary><blockquote>“${relWords(c.quote)}”</blockquote>${c.quote2?`<blockquote><span>${esc(c.section2)}</span> “${relWords(c.quote2)}”</blockquote>`:''}</details>`;
const relCellHtml=(c,label)=>`<td data-label="${esc(label)}" class="release-cell">${relAnswer(c)}${relQuote(c)}</td>`;
const relBillLinks=d=>(d.bills||[]).map(id=>link('bill/'+id,lawMap.get(id).bill+' on this site','textlink')).join('');
function relDocHead(d){
  return `<th scope="row"><span class="table-name"><strong>${esc(d.name)}</strong></span><small>${esc(d.status)}</small>`+
    `<span class="gov-links">${(d.reports||[]).map(r=>external(r.url,r.label)).join('')}${external(d.link,d.law==='none'?'The search':'Official text')}${relBillLinks(d)}</span></th>`;
}
const relCols=['Who decides','Stop or delay a first release','Order or request a released model withdrawn or limited'];
function relRow(d){
  if(d.law==='none'){const c=relCell(d,0);return `<tr id="release-${d.id}">${relDocHead(d)}<td data-label="All questions" class="release-cell release-none" colspan="3">${relAnswer(c)}${relQuote(c)}</td></tr>`;}
  const others=rel.cells.filter(c=>c.doc===d.id&&c.q>3);
  return `<tr id="release-${d.id}">${relDocHead(d)}${[1,2,3].map((q,i)=>relCellHtml(relCell(d,q),relCols[i])).join('')}</tr>`+
    `<tr class="release-more"><td colspan="4"><details class="details"><summary>All ten questions: ${esc(relShort(d))}</summary><div><p class="note">Questions 1 to 3 are in the row above.${d.note?' '+esc(d.note):''}${others.length<7?` The research table has no answer for ${numberWord(7-others.length)} of the other questions on this version.`:''}</p>`+
    `<dl class="release-list">${others.map(c=>`<div><dt>${c.q}. ${esc(c.question)}</dt><dd>${relAnswer(c)}${relQuote(c)}</dd></div>`).join('')}</dl></div></details></td></tr>`;
}
// The first New York text was repealed and a new article added (S. 8828 § 2); only its start date was amended (§ 3).
function relReplaced(d){const n=relDocs.find(x=>x.group===d.group&&x.kind==='enacted');
  return `${capital(esc(relShort(d)))}: chapter 96 of 2026 (S. 8828), signed ${date(n.date)}, repealed its article 44-B and added a new article 44-B in its place (§ 2), and moved the start date to ${date(n.applies)} (§ 3).`;}
const relTerms=()=>`<h3 class="release-sub">Terms in the table</h3><dl class="release-list release-terms">${rel.terms.map(t=>`<div><dt>${esc(t.term)}</dt><dd>${relWords(t.meaning)}<details class="release-words"><summary>${esc(relBy.get(t.doc).name.split(',')[0].split(' (')[0])}, ${esc(t.section)} · the words</summary><blockquote>“${relWords(t.quote)}”</blockquote></details></dd></div>`).join('')}</dl>`;
function relMain(){
  const head=th('Document','namecol')+relCols.map(t=>th(t)).join('');
  return `<section class="staff-group">${band('What each text says',exportButton('release-cells',rel.cells,relCsv))}`+
    relGroups.map(([g,h])=>`<h3 class="release-sub">${esc(h)}</h3>`+table(head,relDocs.filter(d=>d.group===g&&!relGone.includes(d)).map(relRow).join(''),'directory staff-grid release-table release-'+g)).join('')+
    (relGone.length?`<h3 class="release-sub">No longer live</h3>`+prose(...relGone.map(d=>d.kind==='stopped'?`${capital(esc(relShort(d)))}: its enacting clause was stricken on ${date(d.date)}, the day it was introduced, so it cannot become law as printed.`:relReplaced(d)),'Their answers are shown here and are not in the counts above.')+
      table(head,relGone.map(relRow).join(''),'directory staff-grid release-table release-gone'):'')+
    note('Each answer is a summary of the quoted words, which are under each answer. “Open” means only that the text does not settle the question. “No official text found” means that only press reports were found; they are linked in the row, and they answer none of the questions.')+relTerms()+'</section>';
}
function relNewYork(){
  const s=relDocs.find(d=>d.group==='newyork'&&d.law==='replaced'), a=relDocs.find(d=>d.group==='newyork'&&d.law==='yes');
  const s2=relCell(s,2), s10=relCell(s,10), a2=relCell(a,2), a10=relCell(a,10);
  return `<section class="staff-group">${band('New York: two versions')}${prose(
    `In order: New York’s RAISE Act was first signed on ${date(s.date)} (chapter 699 of 2025). Chapter 96 of 2026 (S. 8828), signed on ${date(a.date)}, repealed its article 44-B and added a new one in its place (§ 2), and moved the start date (§ 3). The new article applies from ${date(a.applies)}.`,
    `As first signed, ${esc(s2.section)} said: “${esc(s2.quote)}.” ${esc(s2.section2)} said: “${esc(s2.quote2)}”, with a list of the developer’s own steps. ${esc(s10.section)} set its start: “${esc(s10.quote)}.” ${esc(s10.answer.split('. ')[0])}. ${external(s.link,'Text as first signed')}`,
    `${esc(s10.answer.split('. ').slice(1).join('. '))} Its words (${esc(s10.section2)}): “${esc(s10.quote2)}.” Under the new article, ${esc(a2.answer.replace(/^Yes, a wait, only for /,'a first release waits only for '))} Its words, ${esc(a2.section)}: “${esc(a2.quote)}.” ${external(a.link,'Text of S. 8828')}`)}</section>`;
}
function relOpen(){
  return `<section class="staff-group">${band('What the texts do not settle',exportButton('release-open',rel.open,relOpenCsv))}`+
    table(th('Question','namecol')+th('What was read and searched'),rel.open.map(o=>`<tr><th scope="row"><span class="table-name"><strong>${esc(o.point)}</strong></span><small>${o.docs.map(id=>esc(relShort(relBy.get(id)).replace(/^the /,'The '))).join(' · ')}</small></th><td data-label="What was read and searched" class="stated">${esc(o.searched)}</td></tr>`).join(''),'directory staff-grid single release-open')+
    note('Whether a federal bill would override a state law is not one of the ten questions, so this page does not answer it.')+
    note(relText.every(d=>d.checked)?`Of the ${numberWord(relDocs.length)} documents, ${numberWord(relText.length)} have an official text. Each answer was checked a second time against the official text.`:
      `The answers for ${esc(relList(relText.filter(d=>d.checked)))} were checked a second time against the official text. ${capital(esc(relList(relText.filter(d=>!d.checked))))} ${relText.filter(d=>!d.checked).length>1?'were':'was'} added after that check.`)+'</section>';
}
function relNotRead(){
  if(!rel.notread||!rel.notread.length)return '';
  return `<section class="staff-group">${band('Not read',exportButton('release-notread',rel.notread,relNotReadCsv))}`+
    table(th('Document','namecol')+th('What is reported')+th('What was tried'),rel.notread.map(n=>`<tr><th scope="row"><span class="table-name"><strong>${esc(n.document)}</strong></span></th><td data-label="What is reported" class="stated">${esc(n.reported)}</td><td data-label="What was tried" class="stated">${esc(n.tried)}</td></tr>`).join(''),'directory staff-grid release-notread')+
    note('These documents are not in the counts above, because their official text was not saved.')+'</section>';
}
const relCsv=c=>{const d=relBy.get(c.doc);return {document:d.name,group:relGroups.find(g=>g[0]===d.group)[1],status:d.status,status_kind:d.kind,date:d.date?date(d.date):'',enacted:{yes:'yes',no:'no, a bill',replaced:'signed, replaced by a later chapter',none:'no official text found',order:'no, an executive order'}[d.law],applies_from:d.applies?date(d.applies):'',
  question_number:c.q||'all',question:c.question,verdict:c.verdict||'',official:c.official||'',wait:c.wait||'',how:c.how||'',narrow:c.narrow||'',answer:c.answer,section:c.section,quote:c.quote,second_section:c.section2||'',second_quote:c.quote2||'',powers_in_words:relPowWords(c),official_text:d.url,version_as_found:d.version};};
const relNotReadCsv=n=>({document:n.document,what_is_reported:n.reported,what_was_tried:n.tried});
const relOpenCsv=o=>({question:o.point,documents:o.docs.map(id=>relBy.get(id).name).join(' | '),what_was_read_and_searched:o.searched});
function releasePage(){
  setTitle('Who could stop a release?');
  // Question 2 by its two columns, over live texts (pending or enacted).
  const off=relBy2('official','yes'), offOpen=relBy2('official','open'), wait=relBy2('wait','yes'), waitOpen=relBy2('wait','open'), neither=relNeither(), narrow=relNarrow(), own=relNarrow('own-step'), one=relNarrow('one-class'), outside=wait.filter(d=>!narrow.includes(d)), narrowOff=narrow.filter(d=>off.includes(d)), bans=relLive.filter(d=>d.bans);
  const law=ds=>ds.filter(d=>d.kind==='enacted'), lawPull=relLaw.filter(d=>relVerdict(d,3)==='Yes');
  const are=(n,a,b)=>n.length>1?a:b;
  const lawLine=[law(off).length?`Under ${esc(relList(law(off)))} an official can stop a first release or must approve it.`:'',
    law(wait).length?`Under ${esc(relList(law(wait)))} the text makes a first release wait${law(wait).every(d=>own.includes(d))?' for a step of the developer’s own':''}.`:'',
    law(neither).length?`Under ${esc(relList(law(neither)))} no official can stop a first release, and the text does not make it wait.`:'',
    law(offOpen).length?`Under ${esc(relList(law(offOpen)))} the text does not settle whether an official can act before a first release.`:'',
    lawPull.length?`${capital(esc(relList(lawPull)))} ${are(lawPull,'give','gives')} an official or body a power to have a released model withdrawn or limited.`:''].filter(Boolean).join(' ');
  const enacted=relLaw.map(d=>`${relShort(d)} (${d.status.split('; ')[1]||'enacted'})`);
  const orderLine=relOrders.map(d=>`${esc(relShort(d))} is in force and gives ${relVerdict(d,2)==='No'?'no':'a'} power to stop a release.`).join(' ');
  // Of a group of texts: which are bills that have not passed, and which are enacted laws.
  const passed=ds=>{const b=ds.filter(d=>d.kind==='pending'),l=ds.filter(d=>d.kind==='enacted');
    if(!l.length)return ` All ${numberWord(b.length)} are bills that have not passed.`;
    return ` Of these ${numberWord(ds.length)}, `+(b.length?`${numberWord(b.length)} ${are(b,'are bills that have','is a bill that has')} not passed (${esc(relList(b))}) and `:'')+`${numberWord(l.length)} ${are(l,'are enacted laws','is an enacted law')} (${esc(relList(l))}).`;};
  return container(headline('Bills and rules','Who could stop a release?',`Under each bill, law or rule, could anyone in government stop or delay the first release of an AI model, or order a released model withdrawn or limited? The answers come from the official texts only.`,[shared()])+relStrip()+
    prose(`This page covers ${numberWord(relDocs.length)} documents: ${numberWord(relText.length)} with an official text read, and ${numberWord(relNone.length)} with none found (${relNone.map(d=>`the ${esc(relShort(d))}, reported by ${esc(d.reports[0].label)}`).join(' and ')}). The counts here cover the ${numberWord(relLive.length)} that are live texts: ${numberWord(relBills.length)} pending bills and ${numberWord(relLaw.length)} enacted laws. That was their state on ${longDate(rel.read)}. The others are ${relOrders.map(d=>esc(relShort(d))).join(', ')} and ${numberWord(relGone.length)} texts no longer live (${esc(relList(relGone))}), shown at the end of the table.`,
      // the order of the lead: who can stop it; a wait on others; a narrow wait; neither; left open; flat bans
      `Under ${numberWord(off.length)} of the ${numberWord(relLive.length)} live texts an official or public body can stop a first release or must approve it (${esc(relList(off))}).${off.length?passed(off):''}`,
      `Under ${numberWord(outside.length)} of the ${numberWord(relLive.length)} the text makes a first release wait for something the developer cannot do alone: ${relWith(outside,'outside')}.${outside.length?passed(outside):''}`,
      `Under ${numberWord(narrow.length)} more the only wait is narrow.${own.length?` Under ${numberWord(own.length)} of these the step is the developer’s own: ${relWith(own,'narrow')}.`:''}${one.length?` Under ${numberWord(one.length)} the wait covers only one class of work: ${relWith(one,'narrow')}.`:''}${narrow.length?passed(narrow):''}`+
      `${narrowOff.length?` ${capital(esc(relList(narrowOff)))} ${are(narrowOff,'are','is')} also on the first list, because an official can act there too.`:''}`,
      `The rule here: a wait is counted whenever the text bars a first release until a step is taken, however small the step, and it is called narrow when the step is the developer’s own or the wait covers only one class of work. By that rule ${numberWord(wait.length)} of the ${numberWord(relLive.length)} make a release wait. A wait is not a power to stop: once the step is taken, that wait no longer holds the release back.`,
      [neither.length?`Under ${numberWord(neither.length)} of the ${numberWord(relLive.length)} (${esc(relList(neither))}) neither holds: no official can stop a first release, and the text does not make it wait.`:'',
      offOpen.length?`Under ${numberWord(offOpen.length)} (${esc(relList(offOpen))}) the text does not settle whether an official can stop a first release.`:'',
      waitOpen.length?`Under ${numberWord(waitOpen.length)} (${esc(relList(waitOpen))}) the text does not settle whether a release must wait.`:''].filter(Boolean).join(' '),
      ...(bans.length?[`${capital(numberWord(bans.length))} of the ${numberWord(relLive.length)} also ${are(bans,'forbid','forbids')} some releases outright, whatever step is taken: ${relWith(bans,'bans')}.`]:[]),
      `${capital(numberWord(relLaw.length))} are enacted: ${esc(relJoin(enacted))}. ${lawLine} ${orderLine}`)+
    relMain()+relNewYork()+relOpen()+relNotRead()+
    sourceLinks([link('bills','AI bills in Congress','textlink'),link('data','Download the table','textlink')]));
}
// One line at the top of the Bills page and on the Analysis page.
const releaseLine=()=>info(`${link('release','Who could stop a release?','textlink')} ${numberWord(relDocs.length)} bills, laws and rules (${numberWord(relText.length)} with an official text read) for one question: could anyone in government stop or delay the first release of an AI model?`);
const releaseSheets=sheet=>band('Release powers')+
  sheet('Who could stop a release',`Ten questions on each of ${numberWord(relText.length)} bills, laws and rules with an official text, with the answer, the section and the quoted words; and the search for ${numberWord(relNone.length)} with no official text found.`,'release-cells',rel.cells,relCsv)+
  sheet('What the texts do not settle','Open points and what was read and searched.','release-open',rel.open,relOpenCsv)+
  sheet('Not read','Documents whose official text could not be saved, with what was tried.','release-notread',rel.notread,relNotReadCsv);
const releaseMatch=q=>matches(norm('who could stop a release first release ai model withdraw recall pause approval frontier act monitor act raise act sb 53 sb 21 ab 1 sb 11 eu ai act commerce license'),q);
const releaseFound=q=>releaseMatch(q)?searchSection('Bills and rules',[1],()=>found(href('release'),'Who could stop a release?','Bills and rules · '+relText.length+' texts read','book'),'release',q,1):'';
