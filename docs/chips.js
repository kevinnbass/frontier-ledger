'use strict';
// Chips and Nvidia: one timeline of the fight over exports of advanced AI chips to China, and an index of published studies on the subject.
// Every event opens its own source. The studies are linked, not copied. Every number is counted from data.chips.
const chipData=data.chips, chipEvents=chipData.events, chipStudies=chipData.studies, chipStudy=indexBy(chipStudies,'id');
const chipKinds={Congress:'Congress',President:'President',rule:'Rules','company':'Companies','court or investigation':'Courts and investigations',China:'China',press:'Press and research'};
const chipYears=unique(chipEvents.map(r=>r.date.slice(0,4)));
const chipShort=chipEvents.filter(r=>r.short), chipCited=chipEvents.filter(r=>r.study);
// The studies named beside at least one event, and the rest, listed as further reading.
const chipNamed=chipStudies.filter(s=>chipEvents.some(r=>r.study===s.id)), chipFurther=chipStudies.filter(s=>!chipNamed.includes(s));
const chipMemberLinks=chipData.links.filter(l=>l.kind==='member'), chipOtherLinks=chipData.links.filter(l=>l.kind!=='member');
const chipLinksFor=id=>chipData.links.filter(l=>l.events.includes(id));
for(const r of chipEvents)r.search=norm([r.text,r.who,r.source,chipKinds[r.kind],r.date,r.study?chipStudy.get(r.study).name:''].join(' '));
// The site's own page for a name: a member of Congress, an organization or a person.
function chipSiteLink(l,label=l.name){
  if(l.kind==='member'){const m=members.get(l.id);return anchor(mlink(m),esc(label),'textlink');}
  if(l.kind==='person')return link('person/'+l.id,label,'textlink');
  return orgLink(l.id,label);
}
const chipKindLabel={member:'Member of Congress',organization:'Organization',person:'Person'};
// The sentence with the first mention of each name this site has a page for linked; names the sentence does not print follow it.
function chipSentence(r){
  const spots=[], rest=[];
  for(const l of chipLinksFor(r.id)){const i=r.text.indexOf(l.name);if(i<0||spots.some(s=>i<s.end&&i+l.name.length>s.i))rest.push(l);else spots.push({i,end:i+l.name.length,l});}
  spots.sort((a,b)=>a.i-b.i);
  let html='',at=0;
  for(const s of spots){html+=esc(r.text.slice(at,s.i))+chipSiteLink(s.l);at=s.end;}
  return {html:html+esc(r.text.slice(at)),rest};
}
// A date the source gives only as a week prints as the week, never as a day.
const chipDate=r=>r.month?date(r.date.slice(0,7)):r.week?'Week of '+date(r.date):date(r.date);
const chipStudyName=id=>chipStudy.get(id).name;
// A study that sets acts beside money or ties: the limit its own README states, with a link to it.
const chipLimit=s=>s.limit?`The study says: “${esc(s.limit)}” ${external(s.repo,'README')}`:'';
function januaryScope(r){
  const record=chipData.licenceTerms['chips-events'].january;
  return r.id===record.event?'<p class="caption">'+esc(record.text)+'</p>':'';
}
// Dated background on the wording of two rules. Each rule retains its own text and source.
function chipTerm(r,short=false){
  const term=chipData.licenceTerms['chips-events'];
  if(!term.events.includes(r.id))return '';
  if(short)return external(term.url,term.short_label);
  return '<p class="caption">'+esc(term.text)+' '+external(term.url,term.label)+'</p>';
}
function chipEvent(r){
  const s=chipSentence(r);
  return `<li><div><time datetime="${r.date}">${chipDate(r)}</time>${stamp(chipKinds[r.kind])}</div><div><p>${s.html}</p>${januaryScope(r)}`+
    (s.rest.length?`<p class="caption">On this site: ${s.rest.map(l=>chipSiteLink(l)).join(', ')}</p>`:'')+
    `<div class="event-links">${external(r.url,r.source)}${r.study?`<span>In the study: ${external(chipStudy.get(r.study).page,chipStudyName(r.study))}</span>`:''}</div>${chipTerm(r)}${r.study&&chipStudy.get(r.study).limit?`<p class="caption">${chipLimit(chipStudy.get(r.study))}</p>`:''}</div></li>`;
}
const chipEventCsv=r=>({id:r.id,date:r.date,date_precision:r.month?'month':r.week?'week':'day',kind:chipKinds[r.kind],in_the_short_version:r.short?'yes':'',event:r.text,people_and_organizations:r.who,
  source:r.source,url:r.url,quote:r.quote,study:r.study?chipStudyName(r.study):'',study_page:r.study?chipStudy.get(r.study).page:'',study_file:r.file||'',
  studies_citing:(r.cite||[]).map(id=>chipStudy.get(id).repo).join('; '),saved_utc:r.saved});
const chipStudyCsv=s=>({study:s.name,repository_name:s.id,what_it_shows:s.shows,limit_the_study_states:s.limit||'',page:s.page,repository:s.repo,last_change:s.date,
  events_citing:chipEvents.filter(r=>(r.cite||[]).includes(s.id)).length,events_linked_here:chipEvents.filter(r=>r.study===s.id).length});
function chipIntro(){
  const y0=chipYears[0], y1=chipYears.at(-1), nKinds=Object.keys(chipKinds).length;
  return prose(`This page puts ${count(chipEvents.length)} dated events from ${y0} to ${y1} on one timeline: posts by the President, U.S. rules, bills in Congress, company filings, court cases and investigations, China’s own measures and press reports on exports of advanced AI chips to China. Each event links to the source it rests on, in ${numberWord(nKinds)} kinds you can filter.`,
    `${count(chipCited.length)} of the ${count(chipEvents.length)} events name a published study that cites the same document. They name ${numberWord(chipNamed.length)} of the ${numberWord(chipStudies.length)} studies listed below; the other ${numberWord(chipFurther.length)} are further reading. The studies are linked, not copied here.`);
}
function chipShortList(){
  return `<section class="staff-group">${band('The short version')}${prose(`The short version holds ${numberWord(chipShort.length)} of the ${count(chipEvents.length)} events, oldest first: the ones a newcomer needs to follow the rest.`)}`+
    table(th('Date','chips-date')+th('Event','namecol')+th('Source'),chipShort.map(r=>`<tr><td data-label="Date" class="chips-date">${chipDate(r)}</td><th scope="row" class="chips-what"><span class="table-name">${esc(r.text)}</span>${januaryScope(r)}</th><td data-label="Source" class="gov-links">${external(r.url,r.source)}${chipTerm(r,true)}</td></tr>`).join(''),'directory staff-grid chips-short')+'</section>';
}
function chipTimeline(){
  const kind=pick(chipKinds,query.kind,''), rows=chipEvents.filter(r=>(!kind||r.kind===kind)&&matches(r.search,query.q));
  const years=chipYears.map(y=>[y,rows.filter(r=>r.date.startsWith(y))]).filter(([,rs])=>rs.length);
  return `<section class="staff-group chips-timeline">${band('The timeline')}`+
    filterbar([filter('Find an event, a person or a source'),select('kind','Kind',{'':'All kinds',...chipKinds},kind)])+
    resultbar(rows.length,'of '+chipEvents.length+' events',(hasFilters(['q','kind'])?resetLink('chips'):'')+exportButton('chips-events',rows,chipEventCsv))+
    (rows.length?`<div class="gov-events chips-events">${years.map(([y,rs])=>`<h3 class="metr-sub">${y} · ${wordCount(rs.length,'event')}</h3><ol>${rs.map(chipEvent).join('')}</ol>`).join('')}</div>`:noResults('chips'))+
    note('The CSV download gives a passage quoted from the source of each event. A script finds each passage again in the saved copy of that source. The order of events does not show that one caused another.')+'</section>';
}
function chipStudiesTable(){
  const rows=list=>table(th('Study','namecol')+th('What it shows')+th('Links')+th('Last change'),list.map(s=>`<tr><th scope="row"><span class="table-name"><strong>${esc(s.name)}</strong></span></th><td data-label="What it shows" class="stated">${esc(s.shows)}${s.limit?`<p class="caption">${chipLimit(s)}</p>`:''}</td><td data-label="Links" class="gov-links">${s.page===s.repo?external(s.repo,'Repository'):external(s.page,'Page')+external(s.repo,'Repository')}</td><td data-label="Last change" class="chips-date">${date(s.date)}</td></tr>`).join(''),'directory staff-grid chips-studies');
  return `<section class="staff-group">${band('The studies',exportButton('chips-studies',chipStudies,chipStudyCsv))}`+
    `<h3 class="metr-sub">Named in the timeline · ${wordCount(chipNamed.length,'study','studies')}</h3>`+rows(chipNamed)+
    (chipFurther.length?`<h3 class="metr-sub">Further reading on the subject · ${wordCount(chipFurther.length,'study','studies')}</h3>`+rows(chipFurther):'')+
    note(`All ${numberWord(chipStudies.length)} studies are published from one GitHub account. This page does not check their findings. Each event names at most one study; the CSV download of the timeline lists every study that cites the event’s document.`)+'</section>';
}
function chipAlso(){
  const row=l=>`<tr><th scope="row"><span class="table-name">${chipSiteLink(l,l.kind==='member'?members.get(l.id).name:l.site)}</span><small>${esc(chipKindLabel[l.kind])}</small></th><td data-label="Events" class="stated">${l.events.map(id=>{const r=chipEvents.find(e=>e.id===id);return `<span class="chips-in">${chipDate(r)}: ${esc(clip(r.text,90))}</span>`;}).join('')}</td></tr>`;
  return `<section class="staff-group">${band('Also on this site')}${prose(`${capital(numberWord(chipMemberLinks.length))} members of Congress and ${numberWord(chipOtherLinks.length)} other names in the timeline have a page here.`)}`+
    chipStudies.filter(s=>s.id==='congress-nvidia-posts-anthropic-gifts').map(s=>note(`Members’ pages here also show any recorded gifts from Anthropic employees. On setting such gifts beside posts about Nvidia, the study “${esc(s.name)}” says: “${esc(s.limit)}” ${external(s.repo,'README')}`)).join('')+
    table(th('Name','namecol')+th('Events'),[...chipMemberLinks,...chipOtherLinks].map(row).join(''),'directory staff-grid chips-also')+'</section>';
}
// What is not in the timeline because no first-hand source could be saved: one sentence from the table not_saved.tsv.
function chipMissing(){
  const w=chipData.missing.map(r=>r.what), list=w.length>1?w.slice(0,-1).join('; ')+'; and '+w.at(-1):w[0];
  return note(`${capital(numberWord(w.length))} ${w.length===1?'thing is':'things are'} not in the timeline because no first-hand source for them could be saved: ${list}.`);
}
function chipsPage(){
  setTitle('Chips and Nvidia');
  return container(headline('Chips','Chips and Nvidia',`Exports of advanced AI chips to China, ${chipYears[0]} to ${chipYears.at(-1)}: ${count(chipEvents.length)} dated events, each with its source, and ${numberWord(chipStudies.length)} published studies on the subject.`,[shared()])+
    chipIntro()+chipShortList()+chipTimeline()+chipStudiesTable()+chipAlso()+chipMissing()+
    note(`The timeline holds only events whose source was opened and saved by ${longDate(chipData.read)}.`)+
    sourceLinks([...(briefIs('how-the-chip-bill-passed')?[link('analysis/how-the-chip-bill-passed','How the chip bill passed','textlink')]:[]),link('safety','AI safety funding','textlink'),storyLink('chips'),link('data','Download data','textlink')]));
}
// A line where the Analysis page lists its studies.
const chipsAnalysisLine=()=>note(`Chips and Nvidia: ${count(chipEvents.length)} dated events on exports of advanced AI chips to China, ${chipYears[0]} to ${chipYears.at(-1)}, and ${numberWord(chipStudies.length)} published studies on the subject. ${link('chips','Open the timeline','textlink')}`);
const chipsSheets=sheet=>band('Chips and Nvidia')+
  sheet('Chips and Nvidia: events','Dated events on exports of advanced AI chips to China, each with its source, quote and the study that cites it.','chips-events',chipEvents,chipEventCsv)+
  sheet('Chips and Nvidia: studies','Published studies on the subject, with their pages and repositories and the number of events that name each.','chips-studies',chipStudies,chipStudyCsv);
const chipsMatch=q=>matches(norm('chips and nvidia export controls china h20 h200 timeline smuggling megaspeed huang'),q);
const chipsFound=q=>chipsMatch(q)?searchSection('Chips',[1],()=>found(href('chips'),'Chips and Nvidia','Timeline of chip exports to China · '+chipEvents.length+' events','receipt'),'chips',q,1):'';
