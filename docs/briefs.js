'use strict';
// Beside a core.js and an index.html kept from before the subjects: the new page is asked for (core.js, first lines)
if(typeof askAnew==='undefined'&&!document.querySelector?.('script[src^="./subjects.js"]')&&document.querySelector?.('script[src^="./core.js"]'))try{const n=+(sessionStorage.getItem('asked-anew')||0);if(n<2){sessionStorage.setItem('asked-anew',String(n+1));n?location.replace('./?new='+Date.now().toString(36)+location.hash):location.reload();}}catch{}
// Missing under an index.html kept from before this edition (rows.js, first lines)
if(!window.ledgerFirst){const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./rows.js',false);ask.send();script.textContent=ask.responseText;document.head.append(script);}
// Short analyses ("briefs"): one point each from one of the site's tables. Each page has a spec (tools/briefs/<slug>.json); the agent-data
// step (tools/briefs.cjs) fills it from the rows the table files are written from and writes data/briefs.js. One function draws every page.
const briefData=()=>(window.LEDGER&&window.LEDGER.briefs)||{base:'',pages:[]};
const briefList=()=>briefData().pages;
const briefOf=slug=>briefList().find(b=>b.slug===slug);
const briefIs=slug=>!!briefOf(slug);
const briefScope=slug=>{const b=briefOf(slug);return b?b.set:null;};
// the briefs a scope's Analysis index lists: a brief of set "both" in both
const briefsIn=scope=>briefList().filter(b=>b.set==='both'||b.set===scope);
const briefImg=b=>esc(localAsset(b.card.src.replace(/^assets\//,'')));
// round 26 (e26b): a published figure under the text, as published, its caption linking the entry at the pinned commit (tools/briefs.cjs figureOf)
const briefFigure=b=>b.figure?`<figure class="brief-figure study-picture"><img src="${esc(localAsset(b.figure.src.replace(/^assets\//,'')))}" width="${b.figure.w}" height="${b.figure.h}" alt="${esc(b.figure.alt)}" loading="lazy" style="max-width:100%;height:auto"><figcaption class="muted"><a href="${esc(localAsset(b.figure.src.slice('assets/'.length)))}" target="_blank" rel="noopener" class="textlink">Open full size</a> · ${external(b.figure.url,b.figure.caption,'textlink')}</figcaption></figure>`:'';
// The figure of a page (tools/figures.py), drawn when the site is built; the picture for sharing stands behind a quiet link beside the source
const shareLink=b=>`<a href="${briefImg(b)}" target="_blank" rel="noopener" class="textlink">Picture for sharing</a>`;
const briefCard=b=>!b.card?'':b.card.fig?b.card.fig.replace(/<\/p><\/figcaption><\/figure>$/,()=>` <span class="sh-link">· ${shareLink(b)}</span></p></figcaption></figure>`):`<p class="note">${shareLink(b)}</p>`;
// a figure on an older page (data/briefs.js page_cards: tools/briefs/page-cards.tsv), drawn by the same function; its file (data/rows/card-<card>.js) comes with the page
const pageCard=route=>{const c=(briefData().page_cards||[]).find(x=>x.route===route);
  return c?later(()=>briefCard({card:heldFacts()?{...c,...rowsPiece('card-'+c.card)}:c}),{say:'Opening the figure…',tall:420,fail:'The figure of this page could not be loaded.'}):'';};
// The top of an older page with a card. Where the page's own chart says the same (chart: its title), that chart comes first, once, with the card's numbers that the
// page does not print elsewhere and the link to the picture for sharing; else the card's figure stands above the page as it is.
function pageTop(route,html){
  const c=(briefData().page_cards||[]).find(x=>x.route===route);if(!c||!c.chart)return pageCard(route)+html;
  const own=(html.match(/<figure class="article-figure">[\s\S]*?<\/figure>/g)||[]).find(f=>f.includes('>'+esc(c.chart)+'<'));if(!own)return pageCard(route)+html;
  const printed=html.replace(/-\$/g,'−$'),more=(c.big||[]).filter(([n])=>!printed.includes(esc(n))).map(([n,l])=>`<p class="fg-say"><b>${esc(n)}</b> <span>${esc(l)}</span></p>`).join('');
  const at=own.lastIndexOf('<figcaption>'),end='</figcaption></figure>',body=at>0?own.slice(0,at):own.slice(0,-9),words=at>0?own.slice(at,-end.length)+' ':'<figcaption>';
  const top=body+more+words+`<span class="sh-link">· ${shareLink({card:c})}</span>`+end;
  return top+html.replace(own,()=>'');
}
// one table of a brief: real row headers, links only where the page exists (the build checks), a second line under a name, a computed last
// row of this table alone (the site's total row), and a long table in pages like the site's other long tables (pagination of core.js)
// A table with "pick" (tools/briefs.cjs): the reader narrows it by a choice for each named column. The choice stands in the address, so a cell of
// another table can link to it. All such tables of a page follow one filter, which stands over the first of them. A narrowed table shows all its rows.
function briefPicked(b,t){
  const all=b.tables||[b.table],first=all.find(x=>x.pick),at=p=>first.columns.findIndex(c=>c.key===p.column),{pick,...one}=t,chosen=pick.filter(p=>query[p.column]);
  if(chosen.length){one.per_page=null;one.rows=t.rows.filter(r=>chosen.every(p=>r[t.columns.findIndex(c=>c.key===p.column)].text===query[p.column]));}
  const tables=all.map(x=>x===t?one:x),had=query.open;
  if(chosen.length)query.open=[had,'t'+all.indexOf(t)].filter(Boolean).join('.');
  const none=chosen.length&&!one.rows.length?note('The table has no row for '+esc(chosen.map(p=>query[p.column]).join(', '))+'.'):'';
  const drawn=briefTable({...b,tables},one),html=none?drawn.replace(/<\/section>$/,()=>none+'</section>'):drawn;
  if(had===undefined)delete query.open;else query.open=had;
  if(t!==first)return html;
  const options=p=>({'':p.all,...Object.fromEntries([...new Set(t.rows.map(r=>r[at(p)].text))].map(x=>[x,x]))});
  if(chosen.length&&typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{
    const el=document.getElementById('picked');if(!el||(window.history.state||{}).y>0||document.activeElement?.matches('[data-field]'))return;
    el.scrollIntoView({block:'start'});el.setAttribute('tabindex','-1');el.focus({preventScroll:true});});
  return `<div id="picked">${filterbar(pick.map(p=>select(p.column,p.label,options(p))).concat(chosen.length?[resetLink('analysis/'+b.slug)]:[]))}</div>`+html;
}
function briefTable(b,t){
  if(t.pick)return briefPicked(b,t);
  const cols=t.columns;
  const head=cols.map(c=>th(c.heading,c.header?'namecol':c.numeric?'amount':'')).join('');
  const cell=(x,c)=>{let inner=x.parts?x.parts.map(y=>y.route?link(y.route,y.text,'textlink',{}):y.url?external(y.url,y.text,'textlink'):esc(y.text)).join(esc(x.sep)):x.route?link(x.route,x.text,'textlink',x.query||{}):x.url?external(x.url,x.text,'textlink'):esc(x.text);
    if(x.extra)inner+=(x.text?'; ':'')+(x.extra.url?external(x.extra.url,x.extra.text,'textlink'):esc(x.extra.text));
    // a section number with two brackets, as in 22757.12(b)(1), a model name with a number, as in DeepSeek-V4-Pro, and the number of a court case stay on one line
    if(x.sub)inner+=`<small>${esc(x.sub).replace(/(?<![\w-])(?:\d[\d.]*(?:\(\w{1,3}\)){2,}|\d:\d\d-c[vr]-\d{3,6}|[A-Za-z]{2,12}-[A-Z]?\d[\w.]{0,4}(?:-[A-Z][a-z]{1,5})?)(?![\w-])/g,w=>`<span class="nowrap">${w}</span>`)}</small>`;
    return c.header?`<th scope="row"${c.format==='date'?' class="brief-date"':''}>${inner}</th>`:`<td data-label="${esc(c.heading)}"${c.numeric?' class="amount"':c.format==='date'?' class="brief-date"':!x.sub&&!x.extra&&String(x.text??'').length<=14?' class="brief-short"':''}>${inner}</td>`;};
  const nth=(b.tables||[b.table]).filter(x=>x.per_page).indexOf(t),key=nth>0?'p'+(nth+1):'p';
  const pag=t.per_page?pagination(t.rows.length,t.per_page,key):null,rows=pag?pag.take(t.rows):t.rows;
  const total=t.total?`<tr class="giving-total">${t.total.map((x,i)=>cols[i].header?`<th scope="row">${esc(x.text)}</th>`:`<td data-label="${esc(cols[i].heading)}"${cols[i].numeric?' class="amount"':''}>${esc(x.text)}</td>`).join('')}</tr>`:'';
  const csv=briefData().base+t.csv;
  // a long table shows its first ten rows; the others stand in a second body behind the button of openMore, kept in the address for Back. A page turned to is shown whole.
  const mark='t'+(b.tables||[b.table]).indexOf(t),line=r=>`<tr>${r.map((x,i)=>cell(x,cols[i])).join('')}</tr>`,cut=rows.length>12&&!query[key]&&!(query.open||'').split('.').includes(mark);
  // its pages of rows come into sight with the other rows: their links keep the table open, so that the way back to page 1 leads to the same rows
  let turns=pag?pag.html:'';if(cut&&turns){const had=query.open;query.open=[had,mark].filter(Boolean).join('.');turns=pagination(t.rows.length,t.per_page,key).html;if(had===undefined)delete query.open;else query.open=had;}
  const body=cut?rows.slice(0,10).map(line).join('')+`</tbody><tbody id="more-${mark}" hidden>`+rows.slice(10).map(line).join('')+'</tbody><tbody>'+total:rows.map(line).join('')+total;
  const button=cut?`<button class="textlink briefs-more" data-action="more" data-key="${mark}">${pag&&pag.html?'Show more of the '+count(t.rows.length)+' rows':'Show all '+count(rows.length)+' rows'}<span class="sr-only"> of ${esc(t.title)}</span></button>`:'';
  return `<section class="staff-group"${pag&&pag.html?' data-results="'+key+'" aria-label="'+esc(t.title)+'"':''}>${band(t.title)}${note(`From the table ${external(briefData().base+t.about,t.name)}${t.filter?(t.filter_words?', rows ':', rows where ')+esc(t.filter):''}. ${external(csv,'The whole table as CSV')}.${t.coded?' '+esc(t.coded_note||'The table holds the repository’s codes; this page shows them in words.'):''}`)}`+
    table(head,body,'directory brief-table')+button+turns+
    // a table cut to its first rows links the whole table; each line under the table carries one link (tools/briefs.cjs more, lines)
    (t.more?note(`${esc(t.more.text)} ${external(csv,'CSV')}, ${external(briefData().base+t.about,t.name)}.`):'')+(t.lines||[]).map(l=>note(external(l.url,l.text,'textlink'))).join('')+'</section>';
}
function briefPage(b){
  if(!b)return missing('analysis','analysis');
  setTitle(b.headline);
  return container(bread([[null,b.kicker]])+
    `<article class="story brief"><header><div>${stamp(b.kicker)}${b.question?`<p class="brief-question">${esc(b.question)}</p>`:''}<h1>${esc(b.headline)}</h1><p class="lead">${esc(b.dek)}</p>
    <div class="article-meta">${shared('Copy link')}</div></div></header>
    <div class="article-body">`+later(()=>briefBody(heldFacts()?{...b,...rowsPiece('page-'+b.slug)}:b),{say:'Opening the text and the table…',tall:1400,fail:'The text and the table of this analysis could not be loaded.'})+
    `</div></article>`);
}
// data/first/briefs.js holds what the lists show of a page; its text, card and tables come with the page (data/rows/page-<slug>.js)
function briefBody(b){
  const sources=[...b.sources.map(s=>external(s.url,s.label,'textlink')),external(briefData().base+b.page,'This page without scripts','textlink')];
  return `${briefCard(b)}${prose(...b.body.map(esc))}${briefFigure(b)}${(b.tables||[b.table]).map(t=>briefTable(b,t)).join('')}`+
    `<section class="staff-group">${band('What this record does not show')}${prose(...b.limits.map(esc))}</section>`+
    `<nav class="reading-list" aria-label="Sources">${stamp('Sources')+(b.study?note(esc(b.study)):'')+links(sources)}</nav>`+
    (b.post?`<p class="note brief-post">${external(b.post.url,'The post on X','textlink')}, ${esc(b.post.shown)}.</p>${(b.post.lines||[]).length?prose(...b.post.lines.map(esc)):''}`:'')+
    (b.related.length?`<nav class="reading-list" aria-label="Related pages">${stamp('Related pages')+briefLinks(b.related)}</nav>`:'')+
    ((b.more||[]).length?`<nav class="reading-list" aria-label="More on this subject">${stamp('More on this subject')+briefLinks(b.more.map(m=>({route:'analysis/'+m.slug,label:m.label})),[...briefShelf(b),link('subject/'+shelfHome(b.subject,b.shelf).key,'All on this subject','textlink')])}</nav>`:'');
}
const briefDay=b=>{const d=(briefData().days||{})[b.update];return d?longDate(d):'Newest update';};
// small drawings of the same figures (tools/figures.py drawing), one file each, loaded when a line comes near the screen
const briefDrawing=b=>!b||!b.card?'':b.card.full?`<img class="posted-thumb" src="${briefImg(b)}" width="${b.card.w}" height="${b.card.h}" alt="" loading="lazy">`:
  `<img class="fg-mini" src="${esc(localAsset(b.card.src.replace(/^assets\/cards\//,'thumbs/').replace('.png','.svg')))}" width="120" height="80" alt="" loading="lazy">`;
// links to other pages: the short analyses with their drawings, then the others in one line
function briefLinks(items,rest=[]){
  const art=[],plain=[];
  for(const r of items){const m=/^analysis\/([a-z0-9-]+)$/.exec(r.route),d=m&&!r.query?briefDrawing(briefOf(m[1])):'';if(d)art.push(anchor(href(r.route),`${d}<span class="textlink">${esc(r.label)}</span>`,'art-link'));else plain.push(link(r.route,r.label,'textlink',r.query||{}));}
  return (art.length?links(art,'art-links'):'')+(plain.length+rest.length?links([...plain,...rest]):'');
}
// the shelf of a page, as a link to its place on the Analysis page
const briefShelf=b=>((briefSubject(b)||{}).shelves||[]).filter(x=>x.key===b.shelf).map(x=>link('analysis',x.label,'textlink',{section:b.subject+'-'+x.key}));
const briefEntry=(b,day,tag='h4',why='')=>anchor(href('analysis/'+b.slug),briefDrawing(b)+
  `<div>${stamp(b.kicker)}<${tag}>${esc(b.headline)}</${tag}><p>${esc(firstSentence(b.dek))}</p>${why?`<p class="brief-why">In its text or table: ${esc(why)}</p>`:''}${day===true?`<small>${briefDay(b)}</small>`:''}</div>`,'feature brief-entry'+(b.card?'':' brief-plain'));
const byUpdate=list=>list.slice().sort((a,b)=>b.update-a.update);
// The newest pages, the first of each subject first
function briefsNewest(cls=''){
  const n={},list=byUpdate(SCOPES_ON?briefsIn(inIndustry()?'industry':'network'):briefList()),place=new Map(list.map(b=>[b,n[b.update+b.subject]=(n[b.update+b.subject]||0)+1]));
  const top=list.sort((a,b)=>b.update-a.update||place.get(a)-place.get(b)).slice(0,3);
  return top.length?`<section class="front-new ${cls}">${band('Newest findings',link('analysis','All, newest first','textlink',{order:'newest',section:'newest'}))}<div class="find-newest">${top.map(b=>findingLine({slug:b.slug,brief:b,question:briefDay(b)+' · '+b.kicker,headline:b.headline},'','h3')).join('')}</div></section>`:'';
}
// The rest of a list behind its button (shelfLines, subjects.js), kept in the address for Back
function openMore(btn){
  const el=document.getElementById('more-'+btn.dataset.key);
  el.hidden=false;btn.remove();$('a',el)?.focus({preventScroll:true});
  query.open=[query.open,btn.dataset.key].filter(Boolean).join('.');
  history.replaceState(history.state,'',update({}));shownPage=cleanURL();
}
// The subjects and shelves of tools/subjects.json, in data/briefs.js; the list of all findings stands in subjects.js
const briefSubjects=()=>briefData().subjects||[];
const briefSubject=b=>briefSubjects().find(s=>s.key===b.subject);
const briefSearch=b=>norm([b.slug,b.kicker,b.headline,b.dek,(briefSubject(b)||{}).label,b.question,...b.ask||[]].join(' '));
// The answer to a page's question: its headline and the sentences of its line that its file names (tools/questions.cjs answer: the same rule)
function briefAnswer(b){
  const deks=[];for(let rest=b.dek;rest;){const s=firstSentence(rest);deks.push(s);rest=rest.slice(s.length+1);}
  return b.answer.map(x=>x==='headline'?b.headline:deks[+x.slice(4)-1]).map(t=>/[.!?][”"’]?$/.test(t)?t:t+'.').join(' ');
}
// A search typed as a question: the words that only ask are left out
const ASKING=new Set('a about am an and any are as at be been being but by can could did do does doing for from had has have how i if in into is it its just long many me much my of often on or our should so some such tell than that the their them there these they this those to was we were what when where which who whom whose why will with would you your'.split(' '));
function askedWords(q){const all=norm(q).split(' '),left=all.filter(w=>!ASKING.has(w));return (left.length?left:all).join(' ');}
// The pages that answer a search, the best first. A word counts more in the question than in the line under the headline, and a rare word more than a common one.
// Every page that holds all the words is found; for three words and more also a page whose question or headline holds most of them.
const askedCache=new WeakMap();
function askedFields(b){
  if(!askedCache.has(b)){const ways=[b.question||'',...b.ask||[]].map(norm);askedCache.set(b,{ways,parts:[[4,ways[0]],[3,ways.slice(1).join(' ')],[3,norm(b.headline)],[2,norm(b.kicker+' '+b.slug)],[1,norm(b.dek)]]});}
  return askedCache.get(b);
}
function briefsRanked(q,whole=()=>false){
  const list=briefList(),typed=norm(q).split(' ').length,words=searchWords(askedWords(q)),fields=list.map(askedFields);
  const weight=words.map(w=>{const n=fields.filter(f=>f.parts.some(([,t])=>hasWord(t,w))).length;return n?Math.log(1+list.length/n):0;}),all=weight.reduce((a,x)=>a+x,0);
  return list.map((b,i)=>{
    const {ways,parts}=fields[i];let score=0,held=0,close=0;
    words.forEach((w,k)=>{const best=Math.max(0,...parts.filter(([,t])=>hasWord(t,w)).map(([n])=>n));score+=best*weight[k];if(best)held+=weight[k];if(best>2)close+=weight[k];});
    score+=3*Math.max(...ways.map(t=>words.reduce((a,w,k)=>a+(hasWord(t,w)?weight[k]:0),0)));
    return {b,score,near:typed>2&&weight.filter(Boolean).length*2>=words.length&&held>=.5*all&&close>=.4*all&&all>0};
  }).filter(x=>x.near||whole(x.b)).sort((x,y)=>y.score-x.score);
}
const briefsFound=q=>briefsRanked(q,b=>briefHolds(b,q)!==null).map(x=>x.b);
// The Analysis page shows, where no page holds all the words, the pages nearest to the question
let askedLast={};
function briefNear(b,q){
  if(askedLast.q!==q||askedLast.list!==briefList())askedLast={q,list:briefList(),near:norm(q).split(' ').length<3||briefList().some(x=>briefHolds(x,q)!==null)?new Set():new Set(briefsRanked(q).slice(0,9).map(x=>x.b))};
  return askedLast.near.has(b);
}
// The names in a page's text, figures and tables
const nameCache=new Map();
function briefNames(b){
  if(heldFacts())return rowsPiece('brief-names')[b.slug].map(n=>[norm(n),n]);
  if(!nameCache.has(b)){
    const text=[...b.body||[],...b.limits||[]].map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' '),found=Object.values(b.facts||{}).filter(f=>f.format==='text').map(f=>String(f.shown));
    for(const m of text.matchAll(/[A-Z][\w’&-]*(?: (?:(?:of|the|for|and) ){0,2}[A-Z][\w’&-]*)*/g))if(m[0].includes(' ')||/[a-z,] $/.test(text.slice(0,m.index).slice(-2)))found.push(m[0].replace(/^(At|In|The|By|For|Of|To|On|From|And) /,''));
    for(const m of JSON.stringify([...b.tables||[b.table]].map(t=>t.rows)).matchAll(/"(?:text|sub)":"([A-Z][^"\\\\]{2,79})"/g))found.push(m[1]);
    // capitals but for small words; no date
    const name=n=>n.split(/[ /]/).every(w=>/^([^a-z]|(of|the|for|and|on|in|at|to|a|an|by|de|van|von)$)/.test(w))&&!/^[A-Z][a-z]+\.? \d+, \d{4}/.test(n);
    nameCache.set(b,[...new Set(found)].filter(name).sort((x,y)=>x.length-y.length).map(n=>[norm(n),n]));
  }
  return nameCache.get(b);
}
// Does a page answer a search? '' by its headline, a name by its text or tables, null: no
function briefWhy(b,q){const why=briefHolds(b,q);return why===null&&briefNear(b,q)?'':why;}
function briefHolds(b,q){
  if(!q)return '';
  const text=briefSearch(b),left=searchWords(askedWords(q)).filter(f=>!hasWord(text,f));
  if(!left.length)return '';
  const names=briefNames(b),holds=fs=>names.find(([n])=>fs.every(f=>hasWord(n,f))),name=holds(searchWords(q))||holds(searchWords(askedWords(q)))||holds(left);
  return name?name[1]:null;
}
// #/analysis?section=<subject> or <subject>-<shelf> opens at that group once the page is drawn; not while a filter is in use or on the way back to a place further down
function briefsJump(){
  if(typeof requestAnimationFrame!=='function')return;
  requestAnimationFrame(()=>{
    const group=(page==='analysis'&&!param||page==='subject')&&document.getElementById('read-'+sectionNow(query.section));
    if(!group||(window.history.state||{}).y>0||document.activeElement?.matches('[data-field]'))return;
    group.scrollIntoView({block:'start'});group.setAttribute('tabindex','-1');group.focus({preventScroll:true});
  });
}
// The tables made for the short analyses of round 24 (tools/analyses.py, data/analyses.js): one sheet each on the Data page, rows as built.
const ANALYSES_SHEETS=[
  ['times-spy-claim-statements','Times statements of the spy claim','Each place where a New York Times report states, by both readers of a published study, that Alice Huang worked for Chinese intelligence, with its source.'],
  ['times-attributions-by-kind','Times attributions by report and kind','Every attribution in the Times reports on Jensen Huang, counted by report and kind of source, in two readings.'],
  ['h200-licence-applications','H200 licence applications','The Commerce status table of applications to sell Nvidia H200 or AMD MI325X chips, as of May 11, 2026, released by the House Foreign Affairs Committee.'],
  ['huang-claims-by-day','Statements on the Huang claims by day','A repository’s coded statements on two claims about Alice Huang, counted by day, claim group, how stated, whom put to and kind of source.'],
  ['huang-claims-stance-check','Check of 120 coded statements','A second reading of 120 statements drawn at random from the same repository, with the verdict on each code.'],
  ['lutnick-hearing','Senators at the Lutnick hearing','The 24 senators who spoke at the Senate Banking hearing of Dec. 17, 2026, with three lines of gifts, from the gifts study’s record.'],
  ['lutnick-comparison','The other 76 senators','The senators not on the Senate Banking Committee, with the same three lines of gifts.'],
  ['anthropic-testimony','Hearings with a witness from Anthropic','Each congressional hearing in this record at which a person from Anthropic testified, from the official pages.'],
  ['hearings','Hearings in the record','Each congressional hearing that this site’s tables touch, with its official page.'],
  ['times-influence-claims','Times claims about Nvidia','Each claim in an automated study of a Times report on Nvidia, with the study’s verdict and record links.'],
  ['times-headline-and-text','The Times headline and the article','Each statement a study tagged for an intelligence allegation, by its location, aspect and wording.'],
  ["anthropic-access-cases", "Reported changes in access to Claude", "One selected case of a reported change in Claude access, with its stated outcome."],
  ["anthropic-account-reports", "Anthropic’s account reports", "One half-year of banned accounts, appeals and appeal overturns as Anthropic reported them."],
  ['first-filed-then-amended','Lines first filed with Anthropic, amended','Each contribution line whose report as first filed gives Anthropic as the employer and whose amended report gives otherwise, from the gifts study’s entry BK1.'],
  // round 27 (tools/analyses_f27a.py)
  ['safe-ai-draft-402','Examinations in the SAFE AI Act discussion draft','A provision of section 402 of the discussion draft or another provision on access, notice or civil penalties.'],
  ['safe-ai-draft-documents','The SAFE AI Act draft and its release','A document published by the House members who released the discussion draft.'],
  ['frontier-act-statement-groups','Groups named in Rep. Trahan’s FRONTIER Act release','A group named in Rep. Trahan’s FRONTIER Act release as a speaker or a speaker’s affiliation.'],
  ['beijing-chip-records','Beijing and chip buyers','A dated record in the published study’s figure on Beijing and its AI companies.'],
  ['megaspeed-unshown','What the Megaspeed account leaves open','A point about chips, sales, ownership or official steps that a published account says the record leaves open.'],
  // round 26 (tools/hearings26.py): four hearings' witnesses from the saved official pages, and the pause bills by party from the site's own tables
  ['rogue-ai-witnesses','Witnesses at the rogue AI hearing','The witnesses of the Senate Homeland Security subcommittee hearing on rogue AI, with the titles the committee page prints.'],
  ['ai-american-dream-witnesses','Witnesses at “AI and the American Dream”','The witnesses of the Senate Banking hearing “AI and the American Dream”, with the titles the committee page prints.'],
  ['house-ai-arms-race-witnesses','Witnesses at the House AI arms race hearing','The witnesses of the House Foreign Affairs hearing “Winning the AI Arms Race Against the Chinese Communist Party”, with the titles the committee repository prints.'],
  ['winning-ai-race-witnesses','Witnesses at “Winning the AI Race”','The witnesses of the Senate Commerce hearing “Winning the AI Race”, with the titles and statement pages of the printed hearing.'],
  ['pause-bills-by-party','Pause bills by party','Each party’s members serving and how many sponsor or cosponsor a data center pause bill, computed from the members and data-centers tables.'],
  ["members-reached-by-date","Members reached by date","One year end or the last gift date, with net personal gifts to committees linked to members."],
  ["committee-leaders-gifts","Committee leaders and gifts","One chair or ranking member on the selected committees, with personal gifts to linked committees."],
  ["tao-lin-by-category","Tao Lin’s federal gifts by category","One category in the gifts study’s whole-person count for Tao Lin."],
  ["house-intelligence-gifts","House Intelligence and gifts","One representative on the House Intelligence roster in the published gifts study."],
  ["house-intelligence-session-record","House Intelligence session records","One official House account of the closed hearing with Jensen Huang."],
  ["pentagon-dispute-hearings","Senate examples on federal restrictions","One selected example of a senator discussing federal restrictions on Anthropic in a hearing record."],
  ["political-money-parts","Parts of a published political money count","One component of the published political money figure, with its dates and type."],
  ["published-money-facts","Figures in the published studies","One amount, count, date or label from a published study, with a link to its source."]];
// Short analyses from the House interview record and the two AI proposals.
ANALYSES_SHEETS.push(
  ["house-china-huang-interview", "Gifts linked to House China panel members", "One member on the Dec. 7, 2026 House Select Committee on China roster, also on the Clerk roster saved Dec. 4."],
  ["house-china-huang-interview-record", "The House interview with Jensen Huang", "One public House record documenting the request, plans, calendar or confirmation of the Dec. 1, 2026 interview."],
  ["frontier-act-provisions", "The FRONTIER Act beside Anthropic’s framework", "One selected subject in Anthropic’s June 2026 Advanced AI Framework and the House text of the FRONTIER Act as introduced."]);
// Match the order in tools/analyses_f28money.py.
ANALYSES_SHEETS.push(
  ["anthropic-holders", "Anthropic’s ownership table", "One row of the prospectus ownership table, including separate proxy, total and group rows."],
  ["anthropic-share-classes", "Anthropic’s share classes", "One class of common stock after the offering and concurrent private placement without the underwriters’ option."],
  ["pfa-ads", "Public First Action ads by member", "One ad item naming a member in the published study of the nonprofit Public First Action."],
  ["tarbell-by-newsroom", "Tarbell mentions by newsroom", "One newsroom in the published study of visible mentions on story pages by Tarbell fellows."],
  ["september-gift-revision", "Historical September tallies of direct contributions", "One historical edition of the direct contribution study. Both September editions counted the same ARI PAC gift to Friends of Mark Warner twice."]
);
// Campaign receipts and refunds, then sponsored bills in lobbying activities.
ANALYSES_SHEETS.push(
  ["blunt-rochester-campaign-lines", "Lisa Blunt Rochester’s Senate campaign refunds", "One receipt or refund in the Senate campaign’s July–September 2026 report for a donor who listed Anthropic as employer."],
  ["cotton-bill-mentions", "Tom Cotton’s bills in lobbying reports for Anthropic", "One reference to a Senate bill in one lobbying activity filed for Anthropic, where the bill record lists Tom Cotton as sponsor."]);
ANALYSES_SHEETS.push(
  ['claude-development-limits','Claude and model development','The limits described in a system card and the company’s estimates of their reach.'],
  ['posting-by-gift-size','Criticism by gift size','The draft study’s first month, comparing all members with those who posted on the topic in each gift bracket.']);
// Legislative comparisons from analyses_acts34.py.
ANALYSES_SHEETS.push(
  ["chip-bill-versions", "How chip bills changed", "One provision in one dated text in a comparison of chip export proposals."],
  ["slotkin-ai-committee", "Proposals for AI committees", "One public document from Senator Elissa Slotkin’s office or the separate resolution Senator Ruben Gallego submitted."]
);
ANALYSES_SHEETS.push(
  ["employee-share-plan", "Anthropic’s employee share plan", "One decision, disclosure limit or figure in the published account of Anthropic’s employee matching plan and voting proxies."],
  ["mcguire-checks", "Chris McGuire’s chip claims", "One of Kevin Bass’s published checks of a statement by Chris McGuire."]
);
// Main roles of former officials and payments to the Long-Term Benefit Trust.
ANALYSES_SHEETS.push(
  ["biden-officials-destinations", "Main destinations of Biden officials", "One person on the Dec. 19, 2026 list of selected Biden administration officials."],
  ["anthropic-trust-funding", "Payments to the Trust and annual rates", "One payment period for Anthropic’s Long-Term Benefit Trust or one annual cash rate for trustee service."]);
ANALYSES_SHEETS.push(["anthropic-own-rules", "Anthropic’s rules for releasing models", "One selected provision in one effective version of Anthropic’s Responsible Scaling Policy."]);
ANALYSES_SHEETS.push(
  ["anthropic-customer-terms", "Anthropic’s customer terms", "One saved copy of a usage policy or set of console, business or consumer terms."],
  ["anthropic-product-safeguards", "Anthropic’s product safeguards", "One step for released models or the separate exception for internal research models."]);
// Who funds the AI safety field, from analyses_funders41.py.
ANALYSES_SHEETS.push(
  ["funder-awards-by-year", "Coefficient Giving’s awards by group and year", "One organization in one award year on Coefficient Giving’s list of grants, all subjects."],
  ["first-money-by-group", "First money of 68 groups", "One group and the first outside money that a public record shows for it."],
  ["ftx-grantees-next-funder", "After FTX", "One organization on the FTX Future Fund’s grant lists and the money it got after the fund collapsed."],
  ["ai-journalism-grants", "Money for AI journalism", "One grant, payment, pledge or gift for journalism about AI."],
  ["funder-fields-compared", "One funder, four fields", "One of four fields in which Coefficient Giving, formerly Open Philanthropy, makes grants, with two measures of the groups it funds."],
  ["safety-nonprofits-record", "Who has the AI money", "One name on Coefficient Giving’s list of AI grants, as a public repository read it on Dec. 21, 2026."]
);
// The large lobbying tables (analyses_lobby41.py) keep each distinct value once. Rows are made on first use, on the Data page or for a download.
function unpackTable({length:rows,columns}){
  const out=Array.from({length:rows},()=>({}));
  // two passes: an address is joined from columns that can stand after it
  for(const joined of [false,true])for(const [key,how,a,b] of columns)for(let i=0;i<rows;i++)
    if(how!=='join')out[i][key]=how==='rows'?a[i]:a[b[i]];
    else out[i][key]=joined?a.map((x,j)=>j%2?out[i][x]:x).join(''):'';
  return out;
}
for(const [name,held] of Object.entries((data.analyses||{}).tables||{}))if(!held.held&&held.columns){
  let rows;
  Object.defineProperty(data.analyses.tables,name,{enumerable:true,configurable:true,get:()=>rows??=unpackTable(held)});
}
ANALYSES_SHEETS.push(
  ["ai-lobbying-growth", "Lobbying growth by company", "One company or advocacy body, with its own lobbying expenses for January to September of 2024, 2025 and 2026."],
  ["ai-lobbying-ai-share", "How much lobbying names AI", "One company, with the lines of its own lobbying reports and how many name AI, for each year from 2021."],
  ["ai-lobbyists-former-posts", "Lobbyists with past government posts", "One company, with the people named as its lobbyists and how many list a covered government post."],
  ["ai-lobbyist-offices", "Offices in those past posts", "One office, with the number of lobbyists whose listed posts name it."],
  ["ai-lobbying-quarters", "AI company lobbying by quarter", "One company and quarter, with its own expenses and its outside firms’ income in separate columns."],
  ["ai-lobbying-filings", "AI company lobbying reports", "One federal lobbying report in force, for an AI company, a large technology company or an advocacy body."],
  ["ai-lobbying-firms", "Lobbying firms of AI companies", "One outside firm and one company it lobbied for."],
  ["ai-lobbying-issues", "What the lobbying reports name", "One issue line of one report, as filed, with the AI words, bill numbers and offices in it."],
  ["ai-lobbyists", "Lobbyists named for AI companies", "One lobbyist, registrant and company, with the covered government posts as filed."],
  ["ai-lobbying-bills", "Bills in the lobbying reports", "One bill named by number in these reports, with how many companies’ reports name it."]);
// Federal committees active on AI policy, from analyses_pacs41.py.
ANALYSES_SHEETS.push(
  ["ai-political-committees", "AI political committees", "One federal political committee on the list of eleven active on AI policy in the 2026 cycle."],
  ["ai-committee-donors", "Donors to AI committees", "One donor to one listed committee, with that donor’s receipts added together."],
  ["ai-committee-transfers", "Transfers between AI committees", "One payment from one listed committee to another, as the receiving committee reported it."],
  ["ai-committee-sources", "Sources of AI committees’ money", "One listed committee with its receipts divided by kind of source."],
  ["ai-committee-money-by-race", "AI committees’ spending by race", "One candidate in one federal race with the listed committees’ independent spending for and against that candidate."]);
// People and holdings from analyses_people41.py.
ANALYSES_SHEETS.push(
  ["lab-shareholders", "Holders of AI lab stakes", "One holder of a stake in Anthropic or OpenAI, as a public record names it."],
  ["people-moves", "Dated roles across organizations", "One role held by one person, with the dates its records give."],
  ["government-ai-posts", "Government AI posts", "One person on one of three dated lists of government AI posts."],
  ["grant-seats", "Offices around a grant", "One person and one award, with the offices that tax returns and other records list on both sides."]
);
// Federal contracts, in the order of tools/analyses_contracts41.py.
ANALYSES_SHEETS.push(
  ["ai-federal-contracts", "Federal contracts and AI companies", "One federal award: a contract with an AI company, or an order from another seller that names an AI product."],
  ["ai-contracts-by-agency", "Contract money by company and agency", "One company and one agency, or one company and all agencies together."],
  ["ai-onegov-offers", "GSA’s AI offers for the government", "One AI offer for the whole government, announced by the General Services Administration."]
);
// Hearings on AI and chips from analyses_witness41.py.
ANALYSES_SHEETS.push(
  ["ai-hearings-all", "Hearings on AI and chips", "One congressional hearing whose title names AI, chips or autonomous vehicles or vessels."],
  ["ai-hearing-witnesses", "Witnesses at AI and chip hearings", "One witness at one hearing in the table ai-hearings-all, as the committee lists them."],
  ["ai-witness-kinds", "Kinds of witnesses at AI and chip hearings", "One kind of organization among the witnesses at hearings on AI or chips."],
  ["ai-witness-organizations", "Organizations of witnesses at AI and chip hearings", "One organization listed for a witness at a hearing on AI or chips."],
  ["ai-hearings-by-committee", "AI and chip hearings by committee", "One committee, or two that sat together, with its hearings on AI or chips by year."],
  ["ai-hearing-titles-checked", "Hearing titles checked for AI and chips", "One title that names a listed word or comes close to one."]
);
// Seven later entries of the gifts study, in the order of analyses_studya41.py.
ANALYSES_SHEETS.push(
  ["employee-and-pac-gifts", "Employee gifts beside each company’s PAC", "One company, with the members its own PAC paid and how many of them also reached the gift line in personal gifts."],
  ["first-gifts-by-member", "First personal gift and first AnthroPAC payment", "One member paid by AnthroPAC, with the first personal gift and the first PAC payment that stood."],
  ["lutnick-statements-and-records", "Statements at the export controls hearing and the record", "One statement by the Commerce Secretary or a senator at the Dec. 17, 2026 hearing, beside an official record."],
  ["bis-funding-vote", "Banking senators on the fiscal 2026 spending law", "One member of the Senate Banking Committee, with the vote on passage of H.R. 6938."],
  ["bis-funding-amounts", "Money asked for and given to the export control bureau", "One amount for the Bureau of Industry and Security at one step of a fiscal year’s budget."],
  ["entity-list-vote-rule", "How the Entity List committee votes", "One step in how U.S. agencies decide who is on the Entity List."],
  ["entity-list-november-additions", "The November 2026 additions to the Entity List", "One entry added to the Entity List by the rule effective Nov. 23, 2026."],
  ["pause-bill-text", "The bill to pause advanced AI", "One provision of S. 5493, one cosponsor count from a dated file, or one senator’s post calling for a pause."],
  ["nvidia-ecosystem-warning", "What Nvidia said about rivals and China", "One passage in an Nvidia filing, or one press account, about export limits and competitors."],
  ["chip-bill-in-committee", "Senators and the Chip Security Act", "One senator on the study’s list of Dec. 7, 2026, with any role on S. 1705."],
  ["chip-bill-dates", "Dates in the Chip Security Act’s path", "One dated step for S. 1705, a related House bill or the export controls hearing."]);
// Short analyses of eight public studies, in the order of analyses_studyb41.py.
ANALYSES_SHEETS.push(
  ["model-testing-bills-gifts", "Backers of bills for a government check of AI models", "One sponsor or cosponsor of six bills that would have a government body test or evaluate an AI model."],
  ["model-testing-gift-groups", "Backers of the six bills beside all other members", "One group of members, with how many had gifts from people who name Anthropic."],
  ["model-testing-bills", "Ten AI bills and what each asks of a developer", "One bill on AI developers: eight the study read in full, and two newer ones known by title only."],
  ["s6088-senators", "Gifts to the senators on S. 6088 and four committee leaders", "One of eight senators on S. 6088 or four Armed Services Committee leaders, with gifts since Jan. 1, 2025 by the employer the giver named."],
  ["s6088-counting-rules", "The same comparison under eight counting rules", "One way to count personal gifts to the eight senators on S. 6088."],
  ["posts-in-48-hours", "Members who posted on AI, chips or China in 48 hours", "One member of Congress found posting on the listed subjects from Dec. 17 to 19, 2026, with gifts from three kinds of giver."],
  ["posts-in-48-hours-list", "The posts found in those 48 hours", "One post on X by a member of Congress on AI, chips, Nvidia, the Commerce Secretary, China and technology, Big Tech or data centers."],
  ["posts-in-48-hours-comparison", "Members who posted beside everyone else, by chamber", "One chamber and one kind of gift, for members found posting and for all other members."],
  ["bores-race-money", "Outside spending in New York’s 12th District primary", "One committee that spent on its own for or against Alex Bores in the 2026 primary."],
  ["bores-gifts-by-employer", "Employers named by givers to the Bores campaign", "One employer named on the campaign’s first report, for late 2025, with $20,000 or more in gifts."],
  ["anthropic-outside-firms", "Anthropic’s outside lobbying firms in 2026", "One outside firm that reported lobbying income from Anthropic in 2026."],
  ["anthropic-lobbyists-by-quarter", "Lobbyists named for Anthropic, by quarter", "One quarter, with the people named as lobbyists on reports by or for Anthropic."],
  ["reid-hoffman-giving", "Reid Hoffman’s political money by kind of recipient", "One kind of political recipient, with the money the public filings carry in Reid Hoffman’s name."],
  ["reid-hoffman-recipients", "Every recipient of Reid Hoffman’s political money in the count", "One recipient of political money in Reid Hoffman’s name, all election cycles added."],
  ["metr-published-record", "METR on how it reviewed Anthropic’s models", "One passage from METR’s reports of Dec. 22, 2026 on who did the work, who checked it and what Anthropic could do."],
  ["metr-review-roles", "Who did what in METR’s review", "One question about who did part of METR’s review of Anthropic’s models, with the answer in METR’s report."]);
// Reported trades from analyses_trades42.py.
ANALYSES_SHEETS.push(
  ["member-ai-trades", "Reported trades in AI and chip companies", "One trade in a listed AI or chip company that a sitting member of Congress reported."],
  ["member-ai-trades-by-member", "Reported trades by member", "One sitting member who reported a trade in a listed AI or chip company."],
  ["member-ai-trades-by-company", "Reported trades by company", "One company on the fixed list of AI and chip companies, with its reported trades."],
  ["member-trade-reports-not-read", "Trade reports not read", "One trade report by a sitting member that this count could not read."]);
// Gifts by employer and member, from analyses_employers41.py.
ANALYSES_SHEETS.push(
  ["employer-gifts-by-member", "Gifts by employer and member", "One employer and one member whose own committees received gifts from its people. One row an employer holds all gifts not assigned to a member."],
  ["employer-gifts-by-recipient-kind", "Gifts by employer and kind of committee", "One employer and one kind of receiving committee."],
  ["members-by-employers", "Members by number of employers", "One member on the roster, with the number of the 21 employers whose people gave to the member’s own committees."],
  ["employers-member-reach", "How far each employer’s people reached", "One of the 21 employers, with the members its people reached at any amount and at $200, $1,000 and $3,500 or more."]);
// Tax returns of AI groups from analyses_finances43.py.
ANALYSES_SHEETS.push(
  ["safety-group-returns", "Tax returns of AI groups", "One yearly tax return of one nonprofit or foundation that this site names."],
  ["safety-group-pay", "Pay on those returns", "One person on one return of an AI group or funder."],
  ["safety-group-pay-compared", "Best-paid officers beside similar charities", "One AI charity and its best-paid full-time officer in a year that ended in 2024."],
  ["safety-groups-without-returns", "Groups without a return", "One group, project or fund named on this site with no US tax return of its own in safety-group-returns."]
);
// Payments by company PACs, from analyses_pacpay43.py.
ANALYSES_SHEETS.push(
  ["ai-company-pac-payments", "Payments by company PACs", "One payment by a company’s own PAC to a political committee, or one voided or returned payment."],
  ["ai-company-pac-reach", "Members paid by company PACs", "One company’s own PAC, with the members of Congress whose committees it paid and its other payments."]);
// Twice-yearly payment reports from analyses_events43.py.
ANALYSES_SHEETS.push(
  ["ai-company-contribution-lines", "AI company payment lines under the lobbying law", "One payment line on a twice-yearly contribution report of an AI company or of a lobbyist it employs."],
  ["ai-company-contribution-reports", "AI company contribution reports", "One twice-yearly contribution report in force, by an AI company or a lobbyist it employs."],
  ["ai-company-event-payments", "Event payments by payee, company and year", "One payee, company and year, with the event payments the company reported."],
  ["ai-company-event-totals", "Event payments by company", "One company that files its own lobbying reports, with its reported event payments by year."],
  ["ai-company-event-payees", "Event payments by payee", "One payee of the event payments, with the amounts by year."],
  ["ai-company-event-members", "Event payments that name one member", "One member of Congress named as the only honoree of at least one event payment."],
  ["ai-company-inaugural-gifts", "Inaugural gifts of AI companies", "One AI company and one inauguration, 2025 or 2021, with the gift in the committee’s list or in the company’s lobbying-law report."],
  ["ai-company-library-gifts", "Gifts to presidential library foundations", "One presidential foundation and one company, or its in-house lobbyists, with the gifts reported."]);
// Recorded votes from analyses_votes43.py.
ANALYSES_SHEETS.push(
  ["ai-roll-call-votes", "Recorded votes on AI", "One recorded vote in the House or Senate on AI or chip exports since January 2019."],
  ["ai-member-votes", "How each member voted on AI", "One member on one of the recorded votes in ai-roll-call-votes."],
  ["ai-measures-passed-without-names", "AI measures passed without names", "One time a chamber passed an AI or chip export measure, or agreed to an amendment about AI, without recording names."],
  ["ai-bills-floor-summary", "AI bills on the floor, in brief", "One count of AI and chip export bills on the floor of Congress since January 2019."],
  ["house-shortcut-votes-by-party", "House shortcut votes by party", "One party’s yes and no votes in House votes that used the two-thirds shortcut, on all subjects or on AI and chip export bills, over all days or in one period."]);
// Members who voted no on AI bills, and the debates. From analyses_novotes54.py.
ANALYSES_SHEETS.push(
  ["ai-no-votes-by-member", "No votes on AI bills, by member", "One member of the House who voted no on at least one AI or chip export bill."],
  ["ai-bill-debates", "House debates on AI bills", "One House debate on an AI or chip export bill that then had a recorded vote."]);
// AI tools in the federal inventories, in the order of tools/analyses_usecases43.py.
ANALYSES_SHEETS.push(
  ["agency-ai-use-cases", "AI uses that name a company or model", "One entry of a federal AI inventory that names a company or its AI model."],
  ["agency-ai-inventories", "AI inventories by agency and year", "One agency in one year of the federal AI inventories, also where the agency is not in the file."],
  ["agency-ai-names-by-year", "AI names in the inventories, by year", "One company or AI product name, counted by year in the federal AI inventories."],
  ["claude-entries-in-later-lists", "Claude in the agencies’ later lists", "One 2025 entry or short-form line that names Claude, looked up in the list its agency posts now."],
  ["claude-order-and-list-dates", "Order, court and AI lists, by date", "One dated event: the order to stop using Anthropic’s technology, a court ruling, a deadline for the lists, or a saved list that names Claude."]
);
// Comments on AI and chip rules, in the order of tools/analyses_comments41.py.
ANALYSES_SHEETS.push(
  ["ai-rule-comments", "Comments on federal AI and chip rules", "One comment by an AI company, policy group or trade association on one federal request about AI or chips."],
  ["ai-rule-requests", "Federal requests for comments on AI and chips", "One federal rule or request for comments on AI or advanced chips."],
  ["ai-rule-commenters", "Who answered which request", "One commenter, with a column for each request."]
);
// Lobbying in two states, in the order of tools/analyses_statelobby43.py.
ANALYSES_SHEETS.push(
  ["state-ai-lobbying", "Lobbying reports in two states", "One lobbying report filed in California or New York by an AI company, technology company, investor or AI policy group."],
  ["state-ai-lobbying-years", "Lobbying in two states by year", "One company or group in one state, with the lobbying total it reported there for each year since 2021."],
  ["state-ai-lobbying-bills", "Who named three AI safety bills", "One company or group that reported lobbying on SB 1047, SB 53 or New York’s RAISE Act."],
  ["state-ai-lobbying-firms", "Lobbying firms in two states", "One lobbying firm paid by one company or group in one state."],
  ["state-ai-lobbying-payees", "Payments to other organizations", "One organization that one filer paid to influence California’s government, other than a lobbying firm."]
);
// White House visits, from analyses_visits43.py.
ANALYSES_SHEETS.push(
  ["wh-ai-visits", "White House visits by people in AI", "One entry in the White House visitor logs for one person at an AI company, funder or policy group, confirmed by a fact about the visitor."],
  ["wh-ai-visits-by-organization", "White House meetings by organization", "One company, funder or policy group, with its confirmed White House meetings and the people who came, by year."],
  ["wh-ai-visits-by-person-visited", "White House meetings by person visited", "One person visited, as the logs name them, with the confirmed meetings."],
  ["wh-visitor-log-files", "White House visitor files", "One visitor file the White House published, with its number of records and the matches found in it."]);
// Gifts and AI committees’ spending in one race, from analyses_races43.py.
ANALYSES_SHEETS.push(
  ["race-gifts-and-ads", "Gifts and AI committees’ spending in one race", "One candidate in one 2026 race for Congress where both a listed AI committee spent money and people who name Anthropic as employer gave to a candidate."],
  ["race-gifts-by-employer", "Races with gifts and AI committees’ spending, by employer", "One employer, with the number of races where people who name it gave to a candidate and AI committees spent money."]);
// AI tools bought by House offices and committees, from analyses_buyers45.py.
ANALYSES_SHEETS.push(
  ["house-ai-subscriptions", "AI payments by House offices", "One payment line in the House’s spending report that names an AI company or its product as the seller, or Copilot as the program."],
  ["house-ai-offices", "House offices and the AI tools they bought", "One House office that paid for an AI tool."],
  ["house-ai-by-quarter", "House spending on AI tools by quarter", "One quarter of the House’s spending report."],
  ["campaign-ai-purchases", "AI payments by federal committees", "One payment line in a federal committee’s report whose payee is an AI company or its product."],
  ["campaign-ai-buyers", "Federal committees that bought AI tools", "One federal committee that paid for an AI tool."],
  ["ai-names-in-spending-records", "AI names searched in spending records", "One AI name searched in one set of spending records."]);
// Company gifts in six states, in the order of tools/analyses_states45.py.
ANALYSES_SHEETS.push(
  ["company-state-gifts", "Company gifts in six states", "One gift from a tech company’s own funds to a candidate, party or committee in one of six states."],
  ["company-state-gifts-by-state", "Company gifts by state", "One tech company, with its gifts in six states since January 2025."],
  ["california-company-committees", "Who received the companies’ money in California", "One candidate, party or committee that a tech company gave to in California since January 2025."],
  ["company-committee-spending", "What the companies’ committees paid for", "One candidate, firm or group that one of three committees spent money on."],
  ["board-member-california-gifts", "Reed Hastings’s gifts in California", "One candidate or committee in California that Reed Hastings gave to since January 2025."]
);
// Nvidia stock sold by insiders and held by public funds, from analyses_nvidia45.py.
ANALYSES_SHEETS.push(
  ["nvidia-insider-sales", "Nvidia stock sold by insiders", "One day of stock sales by one Nvidia officer or director, as one SEC form reports it."],
  ["nvidia-insiders", "Nvidia insiders who sold stock", "One officer or director who sold Nvidia stock."],
  ["nvidia-insider-years", "Nvidia insider sales by year", "One year of stock sales by Nvidia’s officers and directors."],
  ["nvidia-public-funds", "Public funds that held Nvidia", "One public pension fund, state fund or central bank that reported Nvidia shares."]);
// Data centers in lobbying reports, bills and two places, from analyses_centers45.py.
ANALYSES_SHEETS.push(
  ["data-center-lobbying", "Clients that named data centers in lobbying reports", "One client whose quarterly lobbying reports named data centers."],
  ["data-center-lobbying-by-year", "Data center lobbying by year", "One year of lobbying reports that named data centers."],
  ["data-center-lobbying-subjects", "Data center lobbying by subject", "One subject heading of lobbying reports under which clients named data centers."],
  ["data-center-bills", "Bills on data centers in this Congress", "One bill of the 119th Congress that names data centers in a title or official summary, from status files of Dec. 23, 2026."],
  ["oregon-data-center-tax-breaks", "Data centers in Oregon’s tax break lists", "One entry of a data center company, or of a tech company whose property is not described, in an Oregon list of property tax exemptions."],
  ["oregon-tax-break-totals", "Oregon’s tax break programs by year", "One yearly Oregon list of property tax exemptions."],
  ["prince-william-data-centers", "Data center projects in Prince William County", "One data center project in Prince William County, Virginia."],
  ["prince-william-data-center-status", "Data center buildings in Prince William County", "One status of data center buildings in Prince William County, Virginia."]);
// Lobbying: other clients, companies abroad and offices, from analyses_lobbyists45.py.
ANALYSES_SHEETS.push(
  ["anthropic-outside-lobbyists", "Anthropic’s outside lobbyists", "One person an outside firm named as lobbyist for Anthropic since 2025."],
  ["anthropic-lobbyist-clients", "Other clients of Anthropic’s lobbyists", "One other client for which the same firm named one of Anthropic’s outside lobbyists."],
  ["anthropic-firms-technology-clients", "Technology companies at Anthropic’s firms", "One technology company and one lobbying firm that also works for Anthropic, or a company that shares neither."],
  ["outside-lobbyist-client-counts", "Clients of outside lobbyists, by company", "One company, with the number of other clients its outside lobbyists have."],
  ["foreign-technology-lobbying", "Lobbying by technology companies abroad", "One Chinese technology company, chip maker abroad or joint venture that reports federal lobbying."],
  ["foreign-technology-lobbying-years", "Lobbying from abroad, by year", "One such company in one year."],
  ["foreign-technology-lobbying-reports", "Lobbying from abroad, every report", "One quarterly lobbying report for such a company."],
  ["ai-company-offices-by-year", "Offices AI companies name, by year", "One AI company in one year, with the number of lobbying reports that name each group of offices."],
  ["ai-company-offices-as-printed", "Offices AI companies name, as printed", "One federal office named in one AI company’s lobbying reports of one year."]);
// Tech spending, pools named after AI labs and the Entity List, from analyses_money45.py.
ANALYSES_SHEETS.push(
  ["big-tech-spending-reports", "Big tech spending on property, by report", "One amount a company reported for property and equipment: a fiscal year, or the months since."],
  ["big-tech-spending-by-company", "Big tech spending on property, by company", "One of five technology companies, with its spending on property and equipment by fiscal year."],
  ["ai-lab-named-pools", "Private pools named after AI labs", "One private pool with Anthropic, OpenAI or xAI in its name that filed a Form D notice."],
  ["ai-lab-pools-by-lab", "AI lab pools by company named", "One AI company, with the private pools that carry its name."],
  ["ai-lab-pools-by-month", "AI lab pools by month", "One month, with the pools whose first notice was filed in it."],
  ["entity-list-china-names", "Names in China on the Entity List", "One name, or bare address, in China or Hong Kong that the Commerce Department put on its Entity List."],
  ["entity-list-china-years", "Entity List names in China by year", "One year of additions to and removals from the Entity List."],
  ["entity-list-china-days", "Entity List names in China by day", "One day on which names in China or Hong Kong went on the Entity List."]);
// The chip rules and the chip bill, from analyses_chips44.py.
ANALYSES_SHEETS.push(
  ["chip-bill-path", "Earlier bills in the chip bill S. 6088", "One earlier bill of the 119th Congress, with the words it shares with the House defense bill and with S. 6088."],
  ["chip-bill-sections", "Sections of the defense bill beside S. 6088", "One section of the House defense bill H.R. 11244, with the words that also stand in S. 6088."],
  ["chip-bill-steps", "Steps of the chip bill", "One dated step of the House defense bills H.R. 8800 and H.R. 11244 or of the chip bill S. 6088."],
  ["chip-export-conditions", "Chip export rules by date", "One change of 2026 to the U.S. export rules for advanced chips, chip know-how or AI model weights, one repeat of an older rule, or one date set for later."],
  ["chip-control-costs", "Costs companies tie to export limits", "One dollar amount that a company tied to U.S. export limits in a filing with the Securities and Exchange Commission."],
  ["chip-money-benefits", "Chip money, credits and licensed sales", "One award, receipt, booked sum, tax credit, loan or licensed sale of one firm."]);
// AI and export control bills, from analyses_bills44.py.
ANALYSES_SHEETS.push(
  ["ai-chip-bills-since-2013", "AI and export control bills since 2013", "One bill or resolution in Congress since 2013 with a provision on AI or on export controls."],
  ["ai-chip-bill-roles", "Signatures on AI and export control bills", "One member’s signature on one AI or export control bill, as sponsor or cosponsor."],
  ["ai-chip-bills-by-congress", "AI and export control bills by Congress", "One two-year Congress, with its AI bills by sponsor and result, its export control bills, and all bills and resolutions introduced."],
  ["ai-chip-bill-members", "Members on AI and export control bills", "One member of Congress, past or present, who signed at least one AI or export control bill since 2013."],
  ["ai-bill-committee-votes", "Committee votes on AI and export control bills", "One committee vote of the 119th Congress to approve an AI or export control bill."],
  ["ai-bill-backer-positions", "Backers’ positions in committee", "One member who had signed an AI or export control bill before their committee voted on it in the 119th Congress."],
  ["ai-bill-backers-on-the-floor", "Backers on the House floor", "One backer of an AI or export control bill and their vote when the House passed it, for bills a committee had approved."]);
// Lobbying clients on AI and chip export bills, from analyses_lobbybills44.py.
ANALYSES_SHEETS.push(
  ["ai-chip-bill-lobbying", "Lobbying clients by AI and chip export bill", "One AI or chip export bill in Congress since 2013, with the lobbying clients whose federal reports print its number."],
  ["ai-chip-bill-lobbying-clients", "Clients that named each bill", "One bill and one lobbying client whose federal reports print its number."],
  ["frontier-act-clients", "Clients naming the FRONTIER Act", "One lobbying client whose report for the third quarter of 2026 names the FRONTIER Act or a bill called much like it."],
  ["anthropic-bills-other-clients", "Other clients on Anthropic’s bills", "One bill named by number in Anthropic’s federal lobbying reports, with the other clients that named it."]);
// AI bills in the states, from analyses_states44.py.
ANALYSES_SHEETS.push(
  ["anthropic-state-lobbying", "Anthropic on state lobbying registers", "One state whose lobbying register lists Anthropic."],
  ["ai-companies-in-state-registers", "AI companies on state lobbying registers", "One state lobbying list, with whether it shows Anthropic and other AI companies."],
  ["anthropic-state-bills", "State bills that registers tie to Anthropic", "One bill that a state lobbying register or report ties to Anthropic."],
  ["state-bill-positions", "Company positions on the same state bills", "One bill in Nebraska or Colorado, with the word the register prints for each company."],
  ["state-ai-size-lines", "State AI bills with a size line", "One state AI bill whose text sets a line by size or exempts small business."],
  ["state-ai-size-changes", "How size lines changed", "One change of a size line, between versions of a bill or by a later law."],
  ["state-ai-bills-by-state", "State AI bills read, by state", "One state, with the AI bills this site read and those that set a size line."],
  ["model-weights-in-law", "Model weights in law", "One law, rule or bill in which releasing a model’s weights changes what is asked."]);
// Signers, meetings, penalties and chip cases, from analyses_officials44.py.
ANALYSES_SHEETS.push(
  ["chip-rule-signers", "Officials who signed chip export documents", "One official who signed a chip export document of the Federal Register, with a private job before or after on record."],
  ["chip-rule-documents", "Signed chip export documents", "One document of the Federal Register on exports of chips, chipmaking equipment or fast computers, with the official who signed it."],
  ["diffusion-rule-meetings", "White House meetings on chip rules", "One meeting of the Office of Information and Regulatory Affairs on the AI Diffusion rule or on a chip rule of October 2023, held or missed."],
  ["chip-rule-meeting-counts", "White House meetings per chip rule", "One chip export rule number with the meetings that the office lists for it."],
  ["ai-penalties", "AI and chip penalties", "One case with an amount ordered, agreed or paid, or one law written for AI with no payment found."],
  ["chip-smuggling-cases", "Defendants in AI chip smuggling cases", "One person or company named by the Justice Department in a case about AI chips sent to China."]);
// Late reports and committee seats from analyses_trades46.py.
ANALYSES_SHEETS.push(
  ["late-ai-stock-reports", "AI stock trades reported after day 45", "One trade in a listed AI or chip company first reported more than 45 days after it."],
  ["late-ai-stock-reports-by-member", "Late trade reports by member", "One sitting member with at least one such trade."],
  ["late-ai-stock-reports-by-group", "Late trade reports by year and group", "One group of trades, such as a chamber, a year or a length of delay."],
  ["ai-stock-reports-checked", "Trades that only looked late", "One trade that stands in a report filed over 45 days after it and is not counted as late."],
  ["ai-stock-trades-by-committee", "AI stock trades by committee", "One committee that handles AI or chips, or a group of members."],
  ["ai-stock-trades-by-seat", "AI stock trades by member and committee", "One sitting member and one of the twelve committees they sat on since January 2023."]);
// Officials’ trades from analyses_officials46.py.
ANALYSES_SHEETS.push(
  ["officials-ai-trades", "Officials’ trades in AI and chip companies", "One trade in a listed AI or chip company in a report of an executive branch official."],
  ["officials-ai-trades-by-official", "Officials’ trades by official", "One of 36 officials whose reports were looked up."],
  ["officials-ai-trades-by-company", "Officials’ trades by company", "One company on the fixed list, with the trades officials reported in it."],
  ["officials-trade-reports", "Officials’ disclosure reports", "One disclosure report of these officials in the ethics office’s public index."]);
// Congress and the executive branch side by side, from analyses_both46.py.
ANALYSES_SHEETS.push(
  ["ai-stock-trades-people", "AI stock trades, Congress and officials", "One member of Congress or executive branch official whose reports were looked up, with trades in AI and chip companies since Jan. 20, 2025."]);
// Positions on AI bills, in the order of tools/analyses_positions46.py.
ANALYSES_SHEETS.push(
  ["ai-bill-positions", "Positions on AI bills", "One statement of an AI company or a large group on one AI bill."],
  ["ai-bill-position-counts", "Positions on AI bills, counted", "One AI company or group, with the bills it backed and opposed."],
  ["ai-bill-position-outcomes", "What became of the bills", "One group and side, with the bills that became law."]
);
// The AI committees’ spending of 2026 and the members of the new Congress. From analyses_newcongress46.py.
ANALYSES_SHEETS.push(
  ["ai-spending-new-congress", "AI committees’ spending and the new Congress", "One member of the new Congress in whose 2026 race a listed AI committee spent money."],
  ["ai-spending-not-elected", "AI committees’ spending on candidates who did not take the seat", "One candidate a listed AI committee spent for or against in 2026 who did not win the seat."]);
// Grants from donor-advised funds to AI groups. From analyses_donorfunds46.py.
ANALYSES_SHEETS.push(
  ["donor-fund-grants", "Grants to AI groups from donor-advised funds", "One line of a donor-advised fund’s tax return that names an AI group."],
  ["donor-fund-years", "Donor-advised funds, year by year", "One yearly tax return of one donor-advised fund."],
  ["donor-fund-income-shares", "Fund grants beside the groups’ income", "One AI group in one calendar year, with its income and the grants from funds with the same year."]);
// Federal awards to policy groups. From analyses_policyfed46.py.
ANALYSES_SHEETS.push(
  ["policy-group-federal-awards", "Federal awards to policy groups, by agency", "One group, federal fiscal year, agency and kind of award."],
  ["policy-group-federal-years", "Federal awards to policy groups, by year", "One group in one federal fiscal year."],
  ["policy-group-federal-totals", "Federal awards to policy groups, six years", "One group with its federal awards of six fiscal years."]);
// Lawsuits against OpenAI and Anthropic, from analyses_suits46.py.
ANALYSES_SHEETS.push(
  ["ai-company-lawsuits", "Lawsuits against OpenAI and Anthropic", "One federal lawsuit that names OpenAI or Anthropic as a defendant."],
  ["ai-company-lawsuit-subjects", "Those lawsuits by subject", "One subject of these lawsuits."]);
// Visa filings, from analyses_pay46.py.
ANALYSES_SHEETS.push(
  ["ai-company-visa-pay", "Pay in AI companies’ visa filings", "One AI company in one year of visa filings."],
  ["ai-company-visa-technical-staff", "Technical staff in AI companies’ visa filings", "Technical staff of one AI company in one year of visa filings."],
  ["ai-company-visa-job-titles", "Visa filings by job title", "One job title of one AI company with at least three visa filings in 2026."]);
// Lobbying on state AI bills, in the order of tools/analyses_statelobby46.py.
ANALYSES_SHEETS.push(
  ["state-ai-bill-lobbying", "Lobbying on state AI bills", "One client that named one state AI bill in one lobbying register."],
  ["state-ai-bills-lobbied", "State AI bills lobbied", "One state bill on AI, with the number of clients that named it."],
  ["state-ai-bill-clients", "Clients on state AI bills", "One company or group, with the state AI bills it named."],
  ["state-ai-bill-registers", "State lobbying registers and bill numbers", "One state or territory, with what its lobbying register prints."]
);
// Who is behind AI bills, in the order of tools/analyses_origins46.py.
ANALYSES_SHEETS.push(
  ["ai-bill-proposers", "Who is behind AI bills", "One document that names a group or office behind one AI bill."],
  ["ai-bill-model-text-matches", "AI bills and model texts", "One AI bill and one published model text that share a passage."]
);
// From analyses_wording44.py.
ANALYSES_SHEETS.push(
  ["frontier-act-shared-wording", "Shared wording with the FRONTIER Act", "One text compared with the FRONTIER Act as introduced, at one length of word run."],
  ["frontier-act-wording-by-section", "Shared wording by section of the act", "One section of the FRONTIER Act, with the eight-word runs it shares with the June 2026 discussion draft."],
  ["frontier-act-wording-baseline", "Long House bills compared with the act", "One long House bill sent to the Energy and Commerce Committee, with the eight-word runs it shares with the FRONTIER Act."]);
// Holdings in House members' annual reports, from analyses_owners48.py.
ANALYSES_SHEETS.push(
  ["house-members-ai-shares", "House members’ shares in AI companies", "One holding in a listed AI or chip company in a House member’s annual report."],
  ["house-members-ai-shares-by-member", "Shares in AI companies by House member", "One voting House member, with the annual report that was read."],
  ["house-members-ai-shares-by-company", "House members’ shares by company", "One company on the fixed list, with the members who listed it."]);
// AI bills at the end of a Congress and the next committee chairs, from analyses_end48.py.
ANALYSES_SHEETS.push(
  ["ai-bills-at-the-end", "AI bills at the end of a Congress", "One AI bill or resolution of the 118th or 119th Congress, with how far it got and whether it came back."],
  ["congress-bills-by-result", "Bills by result, AI and all", "One Congress, with either its AI bills or all its bills, by how far they got."],
  ["ai-committee-chairs-2027", "Next chairs of the AI committees", "One congressional committee that gets many AI bills or writes the spending bills, with its old and its next chair."],
  ["ai-committee-seats-2027", "Seats on the AI committees", "One voting member’s seat on one of these committees on Dec. 24, 2026, with whether its holder sits in the next Congress."],
  ["ai-committee-chairs-compared", "Next chairs beside all members", "One group of members, such as the next chairs or all voting members, with gifts and AI bills signed."]);
// House trips paid by technology sponsors. From analyses_trips48.py.
ANALYSES_SHEETS.push(
  ["house-technology-trips", "House trips paid by technology sponsors", "One trip of a House member or staff member since 2023 that a technology sponsor paid for."],
  ["house-trip-sponsors", "Who pays for House trips", "One sponsor of House trips since 2023: every technology sponsor counted, the largest of all kinds, and those near the line."],
  ["house-trip-names", "AI companies named in House trip forms", "One AI company or AI group named in the form of one trip that a technology sponsor paid for."]);
// AI projects members asked for. From analyses_aiprojects48.py.
ANALYSES_SHEETS.push(
  ["ai-projects-asked-for", "AI projects members asked for", "One project with AI in its name that members of Congress asked for in the spending bills of fiscal 2026 or 2027."],
  ["house-project-requests-by-party", "Project requests in the House, by party", "One party in one budget year, with its requests for projects of all kinds and for AI projects."]);
// AI that decides about people. From analyses_gov48.py.
ANALYSES_SHEETS.push(
  ["high-impact-ai-tools", "AI tools of high impact in use", "One tool that a federal agency lists as in use and of high impact, with its answers on eight safeguards."],
  ["high-impact-ai-by-agency", "AI tools of high impact, by agency", "One agency that lists, or listed, AI tools of high impact in use, with how many have the five checks done."],
  ["high-impact-ai-safeguards", "Safeguards of AI tools, by agency", "One safeguard at one agency, with the answers for its AI tools of high impact in use."]);
// The government as a tester of AI. From analyses_gov48.py.
ANALYSES_SHEETS.push(
  ["government-ai-model-tests", "Model tests that the government’s AI center has published", "One test of a named AI model that the center at NIST has published."],
  ["government-ai-test-agreements", "Companies that agreed to government tests", "One AI company with an agreement on tests that the center at NIST has announced."]);
// What the president asked for. From analyses_gov48.py.
ANALYSES_SHEETS.push(
  ["ai-order-deadlines", "Time limits in the presidential orders on AI", "One time limit in a presidential order on AI or data centers since January 2025, and the public document found for it."]);
// AI contracts, hosting jobs and the defense law, from analyses_sellers48.py.
ANALYSES_SHEETS.push(
  ["ai-contract-awards", "Contracts that mention AI", "One federal contract whose record holds the words artificial intelligence, with an action in fiscal 2023 to 2026."],
  ["ai-contract-sellers", "Sellers of these contracts", "One seller of these contracts, subsidiaries counted with the parent company that the records name."],
  ["ai-contracts-by-year", "AI contracts by fiscal year", "One fiscal year of these contracts."],
  ["ai-contracts-what-is-bought", "What AI contracts buy", "One answer to the question what the contracts buy, for one group of contracts read by hand."],
  ["data-hosting-jobs-by-year", "Data hosting jobs by year", "One year of private jobs in data processing and hosting in the United States, beside the spending of five technology companies."],
  ["data-hosting-jobs-by-state", "Data hosting jobs by state", "One state or territory and year of private jobs in data processing and hosting."],
  ["data-hosting-jobs-change", "Data hosting jobs, change", "One state or territory with its private jobs in data processing and hosting in 2023 and 2025."],
  ["data-hosting-jobs-by-month", "Data hosting jobs by month", "One month of private jobs in data processing and hosting in the United States."],
  ["defense-law-ai-sections", "AI sections of the defense law", "One section with AI in its heading, in a yearly defense law or in one of three bills for fiscal 2027."],
  ["defense-law-ai-texts", "Defense laws and AI", "One yearly defense law or bill, with the number of its sections on AI."]);
// Federal rules and AI. From analyses_rules50.py.
ANALYSES_SHEETS.push(
  ["federal-rules-naming-ai", "Federal rules and proposals that name AI", "One document in the rules or proposed rules section of the Federal Register since January 2019 that names AI."],
  ["federal-rules-about-ai", "Federal rules that are about AI", "One matter: a rule, proposal, guidance or petition about AI, with its proposal and final text joined."],
  ["federal-rules-by-year", "Federal rules by year, and how many name AI", "One year of the Federal Register’s rules and proposed rules sections."]);
// Yearly reports that name Anthropic or OpenAI, from analyses_yearly50.py.
ANALYSES_SHEETS.push(
  ["yearly-reports-naming-labs", "Yearly reports that name AI labs", "One company, one year and one lab, Anthropic or OpenAI, that the company names in its yearly report."],
  ["yearly-report-passages", "What the yearly reports say", "One passage of a yearly report that names Anthropic, or OpenAI in a report filed in 2026."],
  ["yearly-report-names-by-year", "AI labs in yearly reports by year", "One year and one form, with the number of companies that name each lab or model."],
  ["yearly-report-names-by-kind", "AI labs in yearly reports by kind", "One kind of mention in reports filed in 2026, with the number of operating companies for each lab."],
  ["yearly-report-amounts", "Amounts in yearly reports", "One dollar amount that a yearly report prints in connection with Anthropic or OpenAI."]);
// AI bills that came back in the next Congress, from analyses_return50.py.
ANALYSES_SHEETS.push(
  ["ai-bills-left-unfinished", "AI bills left unfinished", "One House or Senate bill on AI that ended without becoming law with the 115th to 118th Congress."],
  ["ai-bills-introduced-again", "AI bills introduced again", "One bill on AI that ended with its Congress, paired with one bill of the next Congress that brought it back."],
  ["ai-bill-families", "AI proposals in several Congresses", "One proposal on AI with all its bills in two or more Congresses."],
  ["returned-bills-by-congress", "Returned bills by Congress", "One Congress that ended, with either its AI bills or all its House and Senate bills, and how many came back."],
  ["returned-bills-checked", "Returned bills, checked by eye", "One check by eye of the rule that finds returned bills: two readers with a draw each, then all."]);
// Backers of AI bills, from analyses_backers50.py.
ANALYSES_SHEETS.push(
  ["congress-ai-bill-groups", "Supporters of AI bills", "One organization that supports at least three AI bills of the 119th Congress or opposes one."],
  ["congress-ai-bill-backers", "AI bills by supporters", "One AI bill of the 119th Congress, with the number of organizations that support, praise or oppose it."],
  ["congress-ai-bill-statements", "Statements on AI bills", "One statement of an organization on one AI bill of the 119th Congress."],
  ["congress-ai-bill-counts", "Supporters of AI bills, counts", "The counts of the page on backers of AI bills, for one edition."]);
// AI companies named in speeches in Congress, from analyses_floor50.py.
ANALYSES_SHEETS.push(
  ["ai-names-in-speeches", "AI companies named in Congress", "One speech or statement by a member of Congress and one AI company or product it named."],
  ["ai-names-in-speeches-by-year", "AI companies named in Congress by year", "One AI company or product in one year of the Congressional Record."],
  ["ai-names-in-speeches-totals", "AI companies named in Congress, totals", "One AI company or product, with the floor speeches that named it."]);
// Where the words of AI laws come from, from analyses_pages51.py.
ANALYSES_SHEETS.push(
  ["ai-law-first-versions", "AI laws and their first versions", "One law that mentions AI, with its final text compared with the first version of its bill."],
  ["ai-law-first-versions-totals", "AI laws and their first versions, totals", "Laws that mention AI, added up: all, by how the bill began, or by place."],
  ["ai-law-sentence-origins", "Where the sentences of AI laws stood", "One answer to where the sentences on AI of the laws stood, or what became of those of the first versions."],
  ["california-ai-law-steps", "California AI laws, by step", "One step at which sentences on AI came into California laws after the first version."],
  ["ai-law-change-requests", "Changed AI laws and who asked or objected", "One state law whose words on AI changed after the first version, with the plainest public paper on who asked for a change or objected."],
  ["ai-law-change-requests-totals", "Changed AI laws, totals", "Changed state AI laws with a paper, added up by what the state posts, by best proof or by side."],
  ["ai-law-papers-by-state", "What states post of letters", "One state and what it posts of the papers people hand in to lawmakers."],
  ["ai-law-change-cases", "Changes to AI laws, eight cases", "One change to an AI law that a public paper asked for, with the words before and after."],
  ["ai-law-words-taken-out", "Words taken out of AI laws", "One paper that asks to take words on AI out of a bill, or objects to them. The first version had the words and the law does not. One case for each body; where a body has several, the oldest paper."],
  ["ai-sentences-in-many-states", "Sentences on AI in many states", "One sentence on AI that stands, the same or nearly the same, in bills of eight states or more: for each first text the one found in the most states."],
  ["ai-shared-sentence-totals", "Shared sentences on AI, totals", "One count of sentences on AI that several texts share."]);
// State attorneys general on AI, from analyses_attorneys52.py.
ANALYSES_SHEETS.push(
  ["attorney-general-ai-acts", "State attorneys general on AI", "One act of one or more state attorneys general on an AI company, an AI product or rules for AI."],
  ["attorney-general-ai-signers", "Signers of these acts", "One office that took part in one of these acts."],
  ["attorney-general-ai-states", "Acts by state", "One state, or the District of Columbia, with its acts."],
  ["attorney-general-ai-companies", "Acts by company", "One company with the acts that name it."]);
// Government stakes in chip companies, from analyses_stakes52.py.
ANALYSES_SHEETS.push(
  ["government-chip-stakes", "Government stakes in companies with CHIPS Act awards", "One stake, or promise of one, that a company gave the federal government."],
  ["chips-act-awards", "CHIPS Act awards, first sum to payment", "One award, proposal or letter of intent under the CHIPS Act for one recipient."],
  ["chips-act-totals", "CHIPS Act totals of the auditors", "One total on CHIPS Act money or stakes as the government’s auditors print it."],
  ["china-chip-sales-share", "Government share and duty on chip sales to China", "One share of sales or import duty that a company or a proclamation ties to chip sales to China."]);
// What AI companies asked for before the AI Action Plan, from analyses_actionplan52.py.
ANALYSES_SHEETS.push(
  ["ai-plan-asks", "What AI companies and groups asked for", "One ask in a letter on the AI Action Plan, with the later official words on it."],
  ["ai-plan-letters", "Letters on the AI Action Plan", "One letter by a company or group on the AI Action Plan, with the results of its asks counted."],
  ["ai-plan-letter-subjects", "Subjects in each letter", "One letter and one of seven subjects, with the words that ask for something on it."],
  ["ai-plan-subjects", "Subjects of the asks", "One of seven subjects, with the companies and groups that ask for something on it."]);
// Federal boards that advise on AI. From analyses_advisers52.py.
ANALYSES_SHEETS.push(
  ["advisory-board-seats", "Seats on federal boards that advise on AI and chips", "One person on one federal board that advises on AI, chips or science, with the employer an official paper prints."],
  ["advisory-boards", "Federal boards that advise on AI and chips", "One federal board, with its state and its seats by kind of employer."],
  ["advisory-board-companies", "Companies whose people sat on these boards", "One company named as employer of a member on at least one of the boards."]);
// Letters from members of Congress to companies about AI, from analyses_letters52.py.
ANALYSES_SHEETS.push(
  ["letters-to-ai-companies", "Letters to AI companies", "One letter from members of Congress to one or more AI and technology companies, January 2023 to December 24, 2026."],
  ["ai-letter-companies", "Companies that got letters", "One company that got such a letter."],
  ["ai-letter-subjects", "Subjects of the letters", "One subject of the letters."],
  ["ai-letters-set-apart", "Letters not counted", "One letter that was looked at and is not counted, with the reason."],
  ["ai-letter-search-test", "What the first search had", "One member, or all three, with the letters that the first search had and those added later."]);
// Task forces and councils on AI that states made. From analyses_taskforce52.py.
ANALYSES_SHEETS.push(
  ["state-ai-bodies", "Task forces and councils on AI", "One task force, council, commission or other group on AI that a state made by law or by a governor’s order since 2019."],
  ["state-ai-body-seats", "Seats on the AI groups", "One seat, or one kind of seat, that the law or order names."],
  ["state-ai-seat-kinds", "Whom the seats are for", "One kind of member, with the number of AI groups that must have one."],
  ["state-ai-body-reports", "Reports of the AI groups", "One report that the law or order asks for, or that came out."]);
// Medical devices with AI. From analyses_devices52.py.
ANALYSES_SHEETS.push(
  ["medical-ai-devices", "Medical devices with AI on the FDA’s list", "One device decision on the FDA’s list of devices with AI: one submission number."],
  ["medical-ai-devices-by-year", "Medical devices with AI by year", "One year of FDA decisions on the devices of the list."],
  ["medical-ai-device-paths", "Ways to be allowed: medical devices with AI", "One way a device on the list was allowed."],
  ["medical-ai-device-companies", "Companies with medical devices with AI", "One company name, with the spellings the list prints for it."],
  ["medical-ai-device-recalls", "Recalls of medical devices with AI", "One recall that names a device of the list by its number."]);
// What governors said and ordered on AI, from analyses_governors52.py.
ANALYSES_SHEETS.push(
  ["governor-addresses", "Governors’ yearly addresses", "One state and year: the governor’s yearly address, with what it says on AI and data centers."],
  ["governor-addresses-by-year", "Governors’ addresses by year and party", "One year, for all governors or one party, with how many addresses named AI and data centers."],
  ["governor-addresses-asks", "Subjects of governors’ words on AI", "One subject of the passages on AI or data centers, with the number of addresses in each year."],
  ["governor-ai-orders", "Governors’ orders on AI and data centers", "One governor’s order that tells agencies what to do about AI or data centers, since 2023."]);
// What new members of Congress wrote on AI, from analyses_freshmen52.py.
ANALYSES_SHEETS.push(
  ["new-members-campaign-words", "What new members wrote on AI", "One new member of Congress and one subject: AI, data centers or children online."],
  ["new-members-campaign-sites", "Campaign sites of new members", "One new member of Congress and the member’s campaign site."],
  ["new-members-campaign-counts", "New members on AI, counted", "One subject or word and one group of members, with the number of new members who named it."]
);
// Watchdog reports on AI. From analyses_watchdogs52.py.
ANALYSES_SHEETS.push(
  ["ai-watchdog-reports", "Watchdog reports on AI in government", "One report of a government watchdog with recommendations on AI, biometrics, automated decisions or export controls."],
  ["ai-watchdog-recommendations", "What the watchdogs told agencies to do about AI", "One recommendation, in the watchdog’s words."],
  ["ai-watchdog-follow-up", "Watchdog recommendations on AI still open", "One department, or the 19 agencies of one report together, with the recommendations whose later state could be read."],
  ["ai-watchdog-gaps", "Watchdog sites that refused", "One official site that refused this site’s program."]);
// Names on the Entity List over AI chips, from analyses_blacklist53.py.
ANALYSES_SHEETS.push(
  ["ai-chip-blacklist-names", "AI chip names on the Entity List", "One name listed under one place over AI chips or supercomputers, in an Entity List rule since October 2022."],
  ["ai-chip-blacklist-places", "AI chip diversion listings by place", "One place under which names are listed over diversion of AI chips."],
  ["ai-chip-blacklist-rules", "Entity List rules read for AI chips", "One rule of the export bureau since October 2022 that mentions the Entity List."]);
// Layoff notices in California. From analyses_layoffs53.py.
ANALYSES_SHEETS.push(
  ["california-layoff-lines", "Lines of California layoff notices", "One line of the state’s list for one of 33 companies or a firm it owns: one work site in one notice."],
  ["california-layoff-companies", "Companies in California layoff notices", "One of 33 AI, chip and big tech companies, with or without a notice."],
  ["california-layoff-days", "Days of California layoff notices", "All lines with one date of notice from one company or owned firm."],
  ["california-layoff-by-year", "California layoff notices by year", "One year of the state’s list, all employers and the 33 companies."],
  ["california-layoff-rules", "Rules and side numbers of California layoff notices", "One number of the rule or of the state’s list, with the words or lines it rests on."]);
// Requests to pass AI bills in the Senate, from analyses_consent53.py.
ANALYSES_SHEETS.push(
  ["senate-consent-requests", "Senate requests to pass AI bills", "One request to pass a bill by unanimous consent, who asked, who objected and in what words."],
  ["senate-ai-bills-refused", "AI bills stopped by an objection", "One AI bill that a senator’s objection stopped, with what happened since."]);
// Firms that use AI, from analyses_firms53.py.
ANALYSES_SHEETS.push(
  ["firms-ai-use-by-round", "Share of U.S. firms using AI, by survey round", "One round of the Census Bureau’s survey of firms with employees, with the share using AI."],
  ["firms-ai-use-by-group", "Share of firms using AI, by size, industry and state", "One size class, industry or state in the newest round of the survey of firms with employees."],
  ["firms-ai-effect-on-staff", "What firms that use AI say it did to their staff", "One answer to one question on staff, in one round, for one group of firms."],
  ["firms-ai-survey-questions", "The words of the survey’s questions on AI", "One question of the survey on AI, in one wording."]);
// Lobbying of New York City, from analyses_nyc53.py.
ANALYSES_SHEETS.push(
  ["nyc-ai-lobbying-reports", "Lobbying reports to New York City", "One report to New York City’s lobbying register by a lobbyist for one of the listed AI and tech companies."],
  ["nyc-ai-lobbying-companies", "Companies that lobbied New York City", "One listed company, with its pay for lobbying New York City by year."],
  ["nyc-ai-lobbying-years", "New York City lobbying by year", "One year, January to October, for all listed companies together."],
  ["nyc-ai-lobbying-offices", "New York City offices lobbied", "One city office or council member named in the reports of the listed companies."],
  ["nyc-council-ai-bills", "The New York City Council’s AI bills of 2026", "One bill before the City Council’s hearing on AI, with the listed companies whose reports give its number."]);
// Posts that decide on AI and chips. From analyses_posts53.py.
ANALYSES_SHEETS.push(
  ["ai-chip-posts", "Posts that decide on AI and chips", "One post that needs the Senate’s consent."],
  ["ai-chip-post-nominations", "Nominations for AI and chip posts since 2021", "One nomination paper sent to the Senate."]);
// Texas data centers with a sales tax break, from analyses_texas53.py.
ANALYSES_SHEETS.push(
  ["texas-data-centers", "Data centers with the Texas sales tax break", "One registration in the Texas Comptroller’s list of data centers with a state sales tax break."],
  ["texas-data-centers-by-name", "Texas data centers by occupant", "One name that stands as occupant in the Texas list, or was looked for there."],
  ["texas-data-centers-by-period", "Texas data centers by first day", "One year, or span of years, in which registrations in the Texas list began."],
  ["texas-data-center-tax-cost", "Cost of the Texas data center tax break", "One fiscal year in one report of the Texas Comptroller, with the estimated cost of the data center sales tax break."]);
// Crash reports on self-driving cars. From analyses_driverless53.py.
ANALYSES_SHEETS.push(
  ["driverless-crashes", "Reported crashes of self-driving cars", "One crash that companies reported to the federal safety agency."],
  ["driverless-crashes-by-company", "Reported crashes of self-driving cars by company", "One company that ran the cars."],
  ["driverless-crashes-deadly-or-serious", "Deadly and serious crashes of self-driving cars", "One crash in which a report marks a death or a serious injury."],
  ["crash-accounts-withheld", "Crash accounts withheld as business information", "One company and one kind of system."],
  ["waymo-california-trips-and-crashes", "Waymo in California: trips, miles and reported crashes", "One month of Waymo’s passenger service without a driver in California."],
  ["driverless-software-recalls", "Recalls of driverless software", "One recall of an automated driving system."]);
// First sponsors of state AI laws, from analyses_lawmakers53.py.
ANALYSES_SHEETS.push(
  ["state-ai-law-sponsors", "State AI laws and their first sponsors", "One state law with a part on AI, with its first sponsor."],
  ["state-ai-law-lawmakers", "Lawmakers who are first sponsors of state AI laws", "One lawmaker who is first sponsor of a state law with a part on AI."],
  ["state-ai-law-sponsor-groups", "First sponsors of state AI laws by party", "One party, or committees, or governors’ bills, with the laws they are first sponsor of."]);
// Government requests for user data. From analyses_requests53.py.
ANALYSES_SHEETS.push(
  ["chat-firm-user-data-requests", "Requests to OpenAI and Anthropic", "One half-year in OpenAI’s or Anthropic’s reports on government requests for user data."],
  ["user-data-request-reports", "Reports on government requests", "One of eleven companies and services, with or without a published count of government requests."],
  ["user-data-request-lines", "Lines of the request reports", "One kind of request in one company’s report for one half-year."],
  ["national-security-request-ranges", "National security ranges", "One range of national security orders that a company printed for one period."]);
// What Congress’s own experts write on AI. From analyses_experts53.py.
ANALYSES_SHEETS.push(
  ["crs-ai-reports", "Reports by Congress’s researchers on AI, chips and data centers", "One report of the Congressional Research Service whose title was read."],
  ["crs-ai-reports-by-year", "Those reports by year", "One year in which counted reports began."],
  ["ai-bill-cost-estimates", "Cost estimates for AI bills", "One bill of the 119th Congress with AI in its text that got past a committee, yearly bills and resolutions left out."]);
// Foundations of AI founders and chiefs, from analyses_founders53.py.
ANALYSES_SHEETS.push(
  ["founder-foundations", "Foundations of AI founders and chiefs", "One foundation, with what it paid in its newest year on file and three years before."],
  ["founder-foundation-recipients", "Largest recipients of founders’ foundations", "One of the five largest recipients of a foundation in one of two years."]);
// Imports of computers and chips, from analyses_imports53.py.
ANALYSES_SHEETS.push(
  ["computer-imports-by-year", "U.S. imports of computers and chips, by year", "One kind of computers, parts or chips in one year, with its value and the countries it came from."],
  ["computer-imports-by-country", "U.S. imports of computers and chips, by country", "One country of origin for one kind of computers, parts or chips, January to October 2026 and 2025."],
  ["computer-import-codes", "The trade codes counted for computers and chips", "One kind of goods with the official code it was counted by."]);
// The word Federal Register papers use for AI, from analyses_superint53.py.
ANALYSES_SHEETS.push(
  ["super-intelligence-papers", "Federal Register papers and their word for AI", "One paper of the Federal Register since October 2, 2026 that names AI, with the word it uses."],
  ["super-intelligence-by-period", "The word for AI by month and week", "One month or week, with the papers that say super intelligence, artificial intelligence or both."],
  ["super-intelligence-by-issuer", "The word for AI by issuer", "One department or body, with the papers in which it uses each word for AI."],
  ["super-intelligence-order-parts", "The order to say Super Intelligence, part by part", "One part of the order of September 29, 2026 to say Super Intelligence for AI."]);
// Donor lists of policy institutes, from analyses_thinktanks53.py.
ANALYSES_SHEETS.push(
  ["think-tank-donor-listings", "Donor list entries of AI and tech companies", "One entry of an AI, chip or software company on a policy institute’s donor list, or among the partners of the governors’ association, as printed."],
  ["think-tank-donor-lists", "Large Washington policy institutes and their donor lists", "One large policy institute in or near Washington, with the companies on its newest donor list."],
  ["ai-companies-by-donor-lists", "AI and tech companies by number of donor lists", "One company, with the number of donor lists that name it."]);
// Companies’ gifts to state political groups, from analyses_govgroups53.py.
ANALYSES_SHEETS.push(
  ["ai-company-party-group-gifts", "AI and chip companies’ gifts to state political groups", "One entry of a gift from an AI or chip company to a political group that reports to the IRS, or of money paid back."],
  ["ai-company-party-group-totals", "Gifts to the parties’ state groups by company", "One AI or chip company or unit that was looked for, with its gifts to the two parties’ state groups."],
  ["meta-state-groups-money", "Money of Meta’s state groups", "One payment into, between or out of the three state groups connected with Meta."],
  ["ai-policy-nonprofit-gifts", "Gifts of AI-policy nonprofits to state political groups", "One gift by a nonprofit that works on AI policy to a political group that reports to the IRS."]);
// Every print of AI laws side by side, from inside57.py; its page is Inside an AI law (inside.js).
ANALYSES_SHEETS.push(
  ["inside-ai-law-prints", "AI laws, version by version", "One version of a state AI law on its way through the legislature, with how much of it stood in the first draft."]);
// Local votes on data centers, from analyses_localvotes53.py.
ANALYSES_SHEETS.push(
  ["data-center-votes", "Local votes on data centers", "One local vote of 2026 on data centers: the place, what was asked, the votes for yes and no, and the side that won."],
  ["data-center-votes-apart", "Data center votes not counted", "One vote on data centers that is kept out of the counts, with the reason and the count reported."],
);
// Tech trade groups beside AI safety groups, from analyses_tradegroups53.py.
ANALYSES_SHEETS.push(
  ["tech-groups", "Tech trade groups beside AI safety groups", "One group: ten trade groups that speak for tech and data centers, nine nonprofits that lobby on AI safety."],
  ["tech-group-returns", "Tax returns of those groups", "One yearly tax return of one of these groups, for years ending in 2021 or later."],
  ["tech-group-lobbying", "Lobbying reports of those groups, by quarter", "One quarter’s lobbying report by a group, or by a firm it hired."],
  ["tech-group-members", "Ten AI companies on seven pages of members or partners", "One of ten companies and one trade group’s page of members or partners, read on December 25, 2026."],
  ["tech-group-companies", "On how many trade group pages each company stands", "One of ten large companies in AI."]);
// AI bills filed for 2027, from analyses_prefiled53.py.
ANALYSES_SHEETS.push(
  ["state-ai-bills-2027", "State AI bills filed for 2027", "One bill, resolution or draft on AI for a 2027 state session."],
  ["state-ai-bills-2027-by-state", "State AI bills for 2027 by state", "One state, with its bills and drafts on AI for 2027 where its list was read."]);
// Speeches in Congress on data centers, from analyses_datatalk53.py.
ANALYSES_SHEETS.push(
  ["data-center-speeches", "Speeches in Congress on data centers", "One speech or statement by a member of Congress that speaks of data centers."],
  ["data-center-speeches-by-year", "Speeches in Congress on data centers by year", "One year of the Congressional Record, with the floor speeches that speak of data centers."],
  ["data-center-speeches-by-topic", "Speeches in Congress on data centers by topic", "One topic that members tied to data centers in floor speeches since January 2023."]);
// AI amendments to the yearly defense bill. From analyses_amend53.py.
ANALYSES_SHEETS.push(
  ["defense-bill-house-ai-amendments", "House defense bill amendments that name AI", "One amendment to the yearly House defense bill whose summary names AI."],
  ["defense-bill-amendments-by-year", "House defense bill amendments by year", "One yearly House defense bill, with the amendments filed and let onto the floor."],
  ["defense-bill-amendments-by-party", "House defense bill amendments by sponsors’ party", "One yearly House defense bill and one kind of sponsor."],
  ["defense-bill-senate-ai-amendments", "Senate defense bill amendments that name AI", "One amendment to a Senate defense bill whose text names AI."],
  ["defense-bill-senate-totals", "Senate defense bill amendments in all", "One Senate defense bill, with the amendments filed to it."]);
// State bills on AI that a governor vetoed, from analyses_vetoes53.py.
ANALYSES_SHEETS.push(
  ["ai-bill-vetoes", "State bills on AI that governors vetoed", "One state bill on AI that a governor vetoed."],
  ["ai-bill-vetoes-by-state", "Vetoed AI bills and AI laws by state", "One place or group of places, with its vetoed bills on AI and its laws with a part on AI."],
  ["ai-bill-veto-reasons", "Why governors vetoed AI bills", "One reason, with the number of vetoed bills whose message gives it first."]);
// State resolutions to Congress on AI, from analyses_statesask54.py.
ANALYSES_SHEETS.push(
  ["state-resolutions-to-congress-on-ai", "State resolutions to Congress on AI", "One state resolution or memorial that asks Congress or the president to act, or not to act, on AI."],
  ["state-resolutions-on-ai-by-request", "What they ask for", "One request, with the resolutions that make it."],
  ["state-lawmaker-letters-on-ai", "Letters of state lawmakers", "One letter to Congress on AI signed by lawmakers of many states."]);
// AI bills introduced after the election, from analyses_late54.py.
ANALYSES_SHEETS.push(
  ["ai-bills-after-the-election", "AI bills after the election", "One AI bill or resolution introduced after the election of 2026, 2024 or 2022, with its sponsor and what became of it."],
  ["ai-bills-after-the-election-by-congress", "Late AI bills by Congress", "One Congress, with its AI bills and how many came after the election."],
  ["ai-bills-after-the-election-by-title", "Late bills that name AI, not counted", "One bill introduced after the election of 2026 that names AI in a title and whose text was not published when the list was closed."]);
// Data centers with air permits. From analyses_airpermits54.py.
ANALYSES_SHEETS.push(
  ["air-permit-data-centers", "Data centers in the federal air permit file", "One line of EPA’s air permit file with the industry code for data processing or a data center name."],
  ["air-permit-data-centers-by-state", "Data centers with air permits by state", "One state with its sites marked as operating in the air permit file."],
  ["air-permit-data-centers-by-company", "Data centers with air permits by company", "One company and the sites marked as operating that print its name."],
  ["air-permit-data-center-orders", "Formal air actions against data centers", "One formal enforcement action against a counted site."],
  ["air-permit-data-centers-other-codes", "Sites under other industry codes in the air permit file", "One line of EPA’s air permit file marked as operating that the page does not count: code 541513, or a listed company’s name."]);
// What AI companies say they trained on. From analyses_training54.py.
ANALYSES_SHEETS.push(
  ["ai-training-law-items", "The 12 items of California’s law on AI training data", "One of the 12 items of California’s law on AI training data."],
  ["ai-training-data-companies", "Papers on training data by 13 AI companies", "One of 13 AI companies."],
  ["ai-training-data-answers", "What 13 AI companies say on each item of the law", "One item of the law in the paper of one company."],
  ["ai-training-law-suit", "X.AI v. Bonta, both sides and the court", "One question in the lawsuit X.AI v. Bonta."]);
// Gifts from people at Anthropic by the way they came, from analyses_mm6.py.
ANALYSES_SHEETS.push(
  ["anthropic-gifts-by-route", "Gifts from people at Anthropic, direct or through joint fundraisers", "One member of Congress, one party or all members, with the gifts of people at Anthropic by the way they came."]);
// Gifts by employer and election, from analyses_sixelections52.py.
ANALYSES_SHEETS.push(
  ["employer-giving-by-election", "Giving by employer and election", "One company as employer and one federal election since 2016, with the gifts of people who name it."],
  ["employer-giving-side-by-side", "Giving by employer, elections side by side", "One company as employer, with gifts and people for six elections."],
  ["employer-giving-largest-gifts", "Largest gifts by employer and election", "One of the three largest gifts of people who name a company, for one election."]);
// AI safety laws and the papers of ten companies. From analyses_duties52.py.
ANALYSES_SHEETS.push(
  ["ai-safety-law-duties", "Duties under two state laws on AI safety", "One duty of California’s S.B. 53 or New York’s RAISE Act."],
  ["ai-safety-law-companies", "AI companies beside the lines of the two laws", "One of ten makers of large AI models."],
  ["ai-safety-law-papers", "Safety papers of ten AI companies", "One kind of safety paper of one company."],
  ["ai-safety-framework-changes", "Safety frameworks changed since the California law took force", "One new version of a company’s safety framework since January 2026."]);
// Labor board cases. From analyses_labor54.py.
ANALYSES_SHEETS.push(
  ["labor-board-cases", "Labor board cases of tech companies", "One charge or petition at a company on the list of 33, or at a firm it owns."],
  ["labor-board-companies", "Companies at the labor board", "One of 33 AI, chip and big tech companies, with or without a charge."],
  ["labor-board-outcomes", "How labor board charges end", "One group of employers, with what became of the charges against them."],
  ["labor-board-by-year", "Labor board cases by year", "One year of the board’s list, all employers and the companies on the list of 33."]);
// New lobbying registrations on AI. From analyses_newreg53.py.
ANALYSES_SHEETS.push(
  ["new-ai-lobbying-registrations", "New lobbying registrations that name AI", "One new federal lobbying registration that names artificial intelligence."],
  ["new-ai-lobbying-by-year", "New lobbying registrations on AI by year", "One year, with the new registrations that name artificial intelligence and all new registrations."],
  ["new-ai-lobbying-by-kind", "New AI lobbying clients by kind", "One kind of client, with the clients that named artificial intelligence in a new registration."]);
// Export license requests. From analyses_licenses53.py.
ANALYSES_SHEETS.push(
  ["export-license-years", "Export license requests and average days", "One year of requests to the Commerce Department for export licenses, for all goods it licenses, with what became of them and the average days."],
  ["export-license-statements", "What the export office says on China and chips", "One statement of the export office on China, advanced chips or blacklisted names, word for word."],
  ["export-license-gaps", "Export office reports not found", "One yearly report of the export office that this site did not find."]);
ANALYSES_SHEETS.push(["us-china-pauses", "U.S.-China trade truce", "What the United States and China have put on hold against each other, with the papers, the end days and the printed words."]);
ANALYSES_SHEETS.push(["house-ai-plan-recommendations", "House AI plan: recommendations", "One recommendation of the House AI task force of 2024, with the paper on the same subject that got furthest."], ["house-ai-plan-pairings", "House AI plan: papers beside it", "One paper set beside one recommendation of the House AI task force, counted or not, with the words of both."], ["house-ai-task-force-members", "House AI task force: members", "One member of the House AI task force of 2024, and whether the member is on the House Clerk’s list for the next Congress."], ["house-ai-caucus-leaders", "House AI caucuses: leaders", "One leader of a House caucus with AI in its name."]);
ANALYSES_SHEETS.push(
  ["letters-to-ai-companies-by-signer", "Letters to AI companies, by signer", "One letter to a company and one member of Congress its table entry names as a signer."],
  ["defense-bill-ai-amendments-by-sponsor", "Amendments to the defense bill that name AI, by member", "One amendment that names AI, offered to a yearly defense bill, and one member who filed or joined it."],
  ["ai-bill-debate-speakers", "Who spoke in House debates on AI bills", "One House debate before a vote on a bill about AI or chip exports and one member who spoke."],
  ["member-at-a-glance", "Members at a glance", "One sitting member of Congress and one kind of record on AI, as one sentence with its count and days."]);
// From analyses_words44.py.
ANALYSES_SHEETS.push(
  ["chip-bill-speakers", "Sponsors of chip export bills who spoke about them", "One House member who had signed a chip export bill and spoke about one, with their votes on two bills in December 2026."],
  ["chip-bill-praise-and-votes", "Statements for chip export bills and later votes", "One statement by a House member for a chip export bill, with the member’s votes on two bills in December 2026."],
  ["chip-votes-of-the-house", "Two House votes in December 2026, by party", "One party and one pair of votes: the defense bill on December 16 and the chip bill on December 21, 2026."],
  ["chip-bill-status", "Status of the chip export bill", "What the official record of the chip export bill S. 6088 showed on the day it was read: before the President, signed, law without a signature or vetoed."],
  ["named-bill-testimony", "Witnesses who asked for a named AI bill", "One request by a hearing witness that Congress pass a named AI bill."],
  ["other-bill-testimony", "Witnesses who asked for a named bill on another subject", "One witness at a searched AI or chip hearing who asked Congress to pass a named bill that is not in the table ai-bills."],
  ["ai-hearing-prints-searched", "Printed AI and chip hearings searched", "One AI or chip hearing since 2021 with an official printed record, searched for requests to pass a named AI bill."]);
ANALYSES_SHEETS.push(["chatbots-in-congress", "Chatbots in Congress", "What members of Congress told hearings a chatbot had answered or written, with the day, the chatbot and the printed words."]);
// Official texts of AI hearings. From analyses_missing17.py.
ANALYSES_SHEETS.push(
  ["ai-hearing-records", "Official texts of hearings on AI or chips", "One hearing on AI or chips since 2023, with its printed record or House transcript."],
  ["ai-hearing-record-kinds", "Where AI hearings can be read", "One kind of official text, with the number of hearings on AI or chips."],
  ["ai-hearing-record-pace", "How long printed records of hearings take", "One group of hearings from 2023 through 2025, in all or in one chamber, with the time to the printed record."],
  ["ai-hearing-records-by-committee", "Printed records of hearings by committee", "One committee, with the printed records of its AI hearings and of its others."],
  ["hearing-records-2023-2025", "Printed records of all hearings of these committees", "One hearing from 2023 through 2025 of a committee that also held one on AI or chips."]);
// Reports and briefings on AI that Congress asked for. From analyses_orders17.py.
ANALYSES_SHEETS.push(
  ["ai-reports-ordered-by-congress", "AI reports and briefings that Congress asked for", "One request to an agency for a report, briefing, plan or update on AI, in a defense law or a spending committee’s report."],
  ["fiscal-2027-bills-and-ai-reports", "What became of the bills for fiscal 2027", "One bill on spending or defense policy for fiscal 2027."]);
// Disclosure forms of witnesses at House AI hearings. From analyses_foreign17.py.
ANALYSES_SHEETS.push(
  ["ai-witness-forms", "Disclosure forms of witnesses at House AI hearings", "One witness at one House hearing on AI since January 2025, with the answers on foreign and federal money."],
  ["ai-witness-forms-by-hearing", "Witness disclosure forms by hearing", "One House hearing on AI since January 2025, with the forms posted and how they answer."],
  ["ai-witness-answers", "How witness disclosure forms answer", "One kind of answer, with the number of forms that give it on foreign and on federal money."],
  ["ai-witness-foreign-payers", "Foreign payers named by witnesses at House AI hearings", "One payer that a witness names in the answer on foreign governments."],
  ["ai-witness-form-rule", "What House witnesses must disclose", "One passage of the House rule on what witnesses disclose, or one question of a committee’s form."]);
// The tax returns of OpenAI’s nonprofit. From analyses_nonprofit17.py.
ANALYSES_SHEETS.push(
  ["openai-nonprofit-holdings", "What OpenAI’s nonprofit holds", "One thing the OpenAI Foundation held at the end of 2025, with its amount on the books and in the notes."],
  ["openai-nonprofit-years", "Tax returns of OpenAI’s nonprofit", "One yearly tax return of OpenAI’s nonprofit, for 2023, 2024 or 2025."],
  ["openai-nonprofit-pay", "Pay of the people OpenAI’s nonprofit lists", "One person listed in a return of OpenAI’s nonprofit, with pay from it and from related organizations."],
  ["openai-nonprofit-grants", "Grants of OpenAI’s nonprofit", "One grant line to a U.S. organization in a return of OpenAI’s nonprofit."],
  ["nonprofit-returns-by-company", "Which AI companies have a nonprofit’s tax return", "One AI company and whether a nonprofit’s yearly tax return was found for it."]);
// What the AI political committees had left after the election. From analyses_leftover17.py.
ANALYSES_SHEETS.push(
  ["ai-committee-cash", "What the AI political committees had left", "One AI political committee, with what it took in, paid out and held after the 2026 election."],
  ["ai-committee-money-by-group", "Money of the AI political committees by group", "One group of AI political committees, with money in, out and left after the 2026 election."],
  ["ai-committee-payees", "Who the AI political committees paid for or against candidates", "One payee, by the name on the bill, that AI political committees paid for spending for or against candidates."],
  ["ai-committee-google-ads", "Google and YouTube ads of the AI political committees", "One advertiser account at Google of an AI political committee, or of a nonprofit that gave to one."],
  ["ai-campaign-nonprofits", "Two nonprofits that gave to the AI political committees", "One of the two nonprofits that gave the AI political committees the most, with its first tax return."]);
// Chatbot prices for public buyers. From analyses_prices17.py.
ANALYSES_SHEETS.push(
  ["government-chatbot-offers", "Federal offers of AI chatbots, December 2026", "One offer on the federal list of AI offers of December 15, 2026."],
  ["california-chatbot-prices", "What California’s offices are asked to pay for chatbots", "One price or discount for a chatbot in a paper of California’s Department of Technology."],
  ["virginia-chatbot-orders", "Virginia’s orders of AI chatbots", "One line of a 2026 purchase order by a Virginia state agency that names an AI chatbot."],
  ["university-chatbot-prices", "Chatbot prices at public universities", "One price of an AI chatbot on a page of a public university."]);
// AI in printed hearings. From analyses_hearings17.py.
ANALYSES_SHEETS.push(
  ["ai-in-hearings-by-year", "Hearings that name AI, by year", "One year of printed congressional hearings, with the number that name AI."],
  ["ai-in-hearings-by-congress", "Hearings that name AI, by Congress", "One two-year Congress, with its printed hearings and those that name AI."],
  ["ai-in-hearings-by-committee", "Hearings that name AI, by committee", "One committee, with its printed hearings and those that name AI, since 2023 and before."],
  ["ai-companies-in-hearings", "AI companies named in hearings", "One of ten companies, with the hearings since 2023 that name AI and the company."],
  ["hearings-that-name-ai", "Every hearing that names AI", "One printed hearing since 2015 that names AI."]);
// Copyright registrations with AI material. From analyses_copyreg17.py.
ANALYSES_SHEETS.push(
  ["ai-copyright-registrations", "Copyright registrations that name AI material", "One copyright registration that names AI-generated material, counted or left out with the reason."],
  ["ai-copyright-by-year", "Copyright registrations with AI material by year", "One year, with the copyright registrations that say AI generated some of the material and all registrations."],
  ["ai-copyright-by-month", "Copyright registrations with AI material by month", "One month since January 2025, with the copyright registrations that say AI generated some of the material and all registrations."],
  ["ai-copyright-by-kind", "Copyright registrations with AI material by kind", "One kind of work, with the copyright registrations that say AI generated some of the material and all registrations."],
  ["ai-copyright-notes", "Common notes on AI material in copyright claims", "One of the ten most common notes on what a copyright claim leaves out as made by AI."],
  ["ai-copyright-claimants", "Organizations with the most copyright registrations naming AI material", "One organization with at least 40 copyright registrations that say AI generated some of the material."],
  ["ai-copyright-rule", "What must be said about AI material in a copyright claim", "One passage of the Copyright Office’s policy or of the law on registering works with AI material."]);
// SEC staff letters to AI companies. From analyses_secletters17.py.
ANALYSES_SHEETS.push(
  ["sec-letters-listings", "Large first share sales and SEC staff letters", "One first share sale of $1 billion or more since January 2025, with the SEC staff letters on file."],
  ["sec-letters-letters", "SEC staff letters before large first share sales", "One SEC staff letter with comments to a company before its first share sale."],
  ["sec-letters-comments", "SEC staff comments to Anthropic, SpaceX and CoreWeave", "One numbered comment of the SEC staff to Anthropic, SpaceX or CoreWeave, in full."],
  ["sec-letters-subjects", "Subjects of the SEC staff comments", "One subject, with the number of SEC staff comments to Anthropic, SpaceX and CoreWeave that name it."],
  ["sec-letters-quotes", "Quoted SEC staff comments and the answers", "One quoted SEC staff comment and what the company answered."],
  ["sec-letters-by-year", "SEC staff letters that name AI by year", "One year, with all SEC staff letters and those that name AI."],
  ["sec-letters-by-month", "SEC staff letters that name AI by month", "One month since January 2025, with all SEC staff letters and those that name AI."],
  ["sec-letters-ai", "SEC staff letters found by a search for AI", "One SEC staff letter found by a search for AI words, counted or left out with the reason."],
  ["sec-letters-rule", "Rules for the tables on SEC staff letters", "One rule used for the tables on SEC staff letters."]);
// AI tools of federal agencies that match faces. From analyses_faces17.py.
ANALYSES_SHEETS.push(
  ["face-matching-ai-tools", "AI tools of federal agencies that match faces", "One AI tool of a federal agency that matches faces, by the agency’s own list for 2024 or 2025."],
  ["face-matching-ai-by-office", "AI tools that match faces, by office", "One office, with its AI tools that match faces in the lists for 2024 and 2025."],
  ["face-words-not-counted", "Entries on faces and photos that were read and not counted", "One entry with words on faces, photos or identity checks that was read and not counted as matching faces."],
  ["face-matching-ai-facts", "Numbers and words on face matching from agency lists and pages", "One number or passage about face matching from an agency’s list or page."]);
// The tariff on AI chips and the trade court. From analyses_tariff17.py.
ANALYSES_SHEETS.push(
  ["chip-tariff-bands", "AI chips that pay the tariff", "One band of AI chips that pay the tariff."],
  ["chip-tariff-uses", "Uses spared the AI chip tariff", "One use of AI chips that does not pay the tariff."],
  ["chip-tariff-papers", "Later papers that name the AI chip tariff", "One later paper in the Federal Register that names the AI chip tariff."],
  ["chip-tariff-money", "Duties due under national security tariffs", "One group of goods under a national security tariff, with the duties due since October 2025."],
  ["chip-tariff-cases-by-year", "New cases at the trade court by year", "One year of new cases at the Court of International Trade."],
  ["chip-tariff-makers", "Trade court cases of chip and server makers", "One trade court case with a maker of servers or chips, or a firm near the line, as first plaintiff."],
  ["chip-tariff-complaints", "Trade court complaints read", "One complaint at the trade court that was read."],
  ["chip-tariff-big-names", "Large companies searched for at the trade court", "One large AI or technology company searched for among trade court cases."],
  ["chip-tariff-rule", "Rules and dates for the AI chip tariff", "One rule, date or quotation used for the page on the AI chip tariff."]);
// Copyright suits against AI companies. From analyses_copysuits17.py.
ANALYSES_SHEETS.push(
  ["ai-copyright-suits", "Copyright suits against AI companies", "One federal copyright suit over AI against an AI company, with its state on Dec. 26, 2026."],
  ["ai-copyright-companies", "Copyright suits by AI company", "One AI company, with the copyright suits over AI that name it."],
  ["ai-copyright-kinds", "Copyright suits against AI companies by kind of work", "One kind of works, with the copyright suits against AI companies over it."],
  ["ai-copyright-status", "What became of the copyright suits against AI companies", "One outcome, with the copyright suits against AI companies that had it on Dec. 26, 2026."],
  ["ai-copyright-years", "Copyright suits against AI companies by year", "One year, with the copyright suits against AI companies first filed in it."],
  ["ai-copyright-courts", "Copyright suits against AI companies by court", "One federal district court, with its copyright suits against AI companies and the newest docket entry seen."],
  ["ai-copyright-left-out", "Suits left out of the count of copyright suits against AI companies", "One suit that was read and not counted, with the reason."],
  ["ai-copyright-facts", "Figures on copyright suits against AI companies", "One figure of the page on copyright suits against AI companies."]);
// False citations in appeals court papers, and ChatGPT in federal opinions. From analyses_citations17.py.
ANALYSES_SHEETS.push(
  ["appeals-court-ai-citations", "False citations in appeals court papers, AI named", "One case in which a federal appeals court found a false citation in a paper filed with it and named AI."],
  ["appeals-court-false-citations-no-ai", "False citations in appeals court papers, AI not named", "One case in which a federal appeals court found a false citation in a paper filed with it and did not name AI."],
  ["appeals-court-citations-not-counted", "Appeals court cases on citations that were read and not counted", "One appeals court case on false or wrong citations that was read and not counted."],
  ["federal-opinions-chatgpt-by-year", "Federal court opinions that mention ChatGPT, by year", "One year, with the federal court opinions that hold the word ChatGPT and all opinions in the same collection."],
  ["appeals-court-ai-citations-by-court", "False citations in appeals court papers, by court", "One federal appeals court, with its cases on false citations and all its opinions of 2026."]);
ANALYSES_SHEETS.push(["state-internet-law-suits", "Suits over state tech laws", "Suits by tech trade groups, companies and the U.S. government against state laws on AI, social media, children online and app stores, with what the courts did."]);
// Data centers that ask to join the Texas grid, from analyses_texasgrid17.py.
ANALYSES_SHEETS.push(
  ["texas-grid-survey", "Survey of planned Texas data centers", "One number from the grid operator’s survey of planned Texas data centers."],
  ["texas-grid-customers", "Customers of planned Texas data centers", "One answer to the survey’s question whether the customers of the computers are known."],
  ["texas-grid-check", "First check of large Texas power requests", "One group of large requests in the grid operator’s first check."]);
// PJM’s auctions for power supply. From analyses_pjm17.py.
ANALYSES_SHEETS.push(
  ["pjm-capacity-auctions", "PJM’s last five auctions for power supply", "One yearly auction in which PJM buys power supply in advance."],
  ["pjm-capacity-cost-and-causes", "What the papers say on causes, the cap and bills", "One statement in an official paper on the causes of the gap, the price cap or the cost."]);
// Power plants ordered to stay open. From analyses_coal17.py.
ANALYSES_SHEETS.push(
  ["emergency-power-orders", "Emergency orders for power plants", "One emergency order of the Energy Department for a power plant or a grid, 2020 to Dec. 18, 2026."],
  ["plants-ordered-to-stay-open", "Power plants ordered to stay open", "One power plant that was due to close and was ordered to stay open."],
  ["emergency-power-orders-by-year", "Emergency orders for power by year", "One year of the Energy Department’s emergency orders."],
  ["planned-power-plant-closings", "Planned closings of power units", "One generating unit that was due to close within two years on the federal list of November 2020, 2022 or 2024."],
  ["planned-closings-by-list", "Planned closings by list", "One federal list and one fuel: units due to close within two years and how many did."],
  ["plant-order-papers", "Passages on the orders", "One passage of a ruling, a decision or an order that the page relies on."]);
// Home power prices and data centers. From analyses_homepower17.py.
ANALYSES_SHEETS.push(
  ["home-power-prices-by-state", "What homes pay for power and who uses it, by state", "One state, Washington, D.C., or the country."],
  ["power-use-by-state-and-year", "Power use and home price by state since 2010", "One place and twelve months to October."],
  ["home-power-and-data-centers", "Home power prices in states with many and with few data centers", "One group of states and one first year."]);
// AI and decision systems in state lists. From analyses_decide17.py.
ANALYSES_SHEETS.push(
  ["state-ai-lists", "State lists of AI and decision systems", "One state whose law or governor orders a list of AI or decision systems in its agencies."],
  ["state-ai-about-people", "Systems about people on state lists", "One system on a state’s list whose words tie it to a step in a person’s case."],
  ["state-ai-entries-set-aside", "Entries withdrawn or set aside", "One entry that an agency withdrew or that this site read and did not count."],
  ["state-ai-list-facts", "Numbers and words from state papers on AI lists", "One number or passage from a state’s paper on its AI or decision systems."]);
// State laws and bills that pause data centers. From analyses_pauses17.py.
ANALYSES_SHEETS.push(
  ["data-center-pause-results", "What became of state proposals to pause data centers", "One outcome."],
  ["data-center-pause-bills", "Laws and bills to pause new data centers", "One proposal: a bill, or the same bill in both chambers."],
  ["data-center-pause-near-misses", "Close cases that are not statewide pause bills", "One case left out of the count."],
  ["new-york-data-center-law", "New York: the law and the governor’s release", "One question."],
  ["new-york-data-center-law-votes", "New York: votes on the data center law", "One party in one chamber, or a whole chamber."]);
// AI in schools and colleges. From analyses_schools17.py.
ANALYSES_SHEETS.push(
  ["school-ai-laws", "AI and education laws", "One measure marked schools and universities and Became law in the state list."],
  ["school-ai-by-state", "School AI requirements by state", "One of the fifty states."],
  ["school-ai-policy-groups", "AI rules in schools and colleges", "One group of states by duties written into law."]
);
// Crime reports to the FBI. From analyses_scams17.py.
ANALYSES_SHEETS.push(
  ["fbi-ai-age", "AI references in complaints to the FBI", "One total or age group in the Internet Crime Complaint Center annual report."],
  ["fbi-ai-crime-types", "FBI complaints about AI by kind of crime", "One crime type in the annual report’s AI table, beside that type in the overall table."],
  ["fbi-ai-locations", "Reports mentioning AI by location", "One place in the FBI’s state reports, using the victim tables."],
  ["fbi-ai-comparisons", "Different bases for reported fraud", "One published comparison series."],
  ["fbi-ai-reports", "Which FBI reports show an AI section", "One annual report checked for a separate AI section."]
);
// Medicare’s WISeR trial. From analyses_medicare17.py.
ANALYSES_SHEETS.push(
  ["wiser-decisions", "Medicare WISeR decisions", "One review route or the published combined result, Jan. 5 through June 30, 2026."],
  ["wiser-audit", "Medicare WISeR accuracy audit", "One outcome and route or a combined outcome in the first audit period."],
  ["wiser-states", "Medicare WISeR companies by state", "One participating company and its assigned state."],
  ["wiser-services", "Services in the WISeR guide", "One service category in section 6.2 of the provider guide, including delayed items."],
  ["wiser-payments", "How Medicare calculates WISeR payments", "One review route in the participant guide."]
);
// AI in daily life. From analyses_people17.py.
ANALYSES_SHEETS.push(
  ["adult-ai-use", "How adults use AI and what concerns them", "A Census response or union of responses within an adult group."],
  ["ai-in-paid-work", "Generative AI at work in the Fed survey", "A possible response for workers or for users at work."],
  ["adult-ai-survey-wording", "What the Census Bureau asked", "A survey question and its counting rules."]
);
// Chips in trade agreements. From analyses_deals17.py.
ANALYSES_SHEETS.push(
  ["reciprocal-trade-controls", "Export control terms in reciprocal trade agreements", "One signed agreement on the U.S. trade office list."],
  ["reciprocal-trade-start", "When the reciprocal trade agreements take effect", "The entry terms and a dated status for one agreement."],
  ["malaysia-purchase-plan", "Malaysia’s proposed purchases from U.S. companies", "An industry in appendix 1 to annex IV."],
  ["reciprocal-trade-clauses", "How many texts use each clause", "A test applied independently to all listed agreements."],
  ["reciprocal-trade-papers", "Dates and provisions for the chip agreements", "The additional figures and dates on the page."]
);
// Company lists in the U.S. and China. From analyses_blacklists17.py.
ANALYSES_SHEETS.push(
  ["pentagon-company-list", "Chinese military companies, by June heading", "A heading with a stated reason in the Defense Department notice"],
  ["pentagon-june-removals", "Names marked for removal in June", "A name the June notice removes from the January list"],
  ["company-list-rulings", "Challenges to military company designations", "A court ruling on a challenge"],
  ["china-company-notices", "China’s export control and unreliable entity notices", "A numbered notice reviewed for U.S. additions"],
  ["china-company-entries", "Names in China’s notices", "An entry in a notice of addition"],
  ["company-list-scope", "Company lists and procurement dates", "The coverage and dates used here"]
);
// Servers and chips in Asia. From analyses_asiaservers17.py.
ANALYSES_SHEETS.push(
  ["asia-trade-periods", "Imports and exports over the same months", "A reporting economy and flow in a matched period"],
  ["asia-trade-years", "Trade in processing units and circuits by year", "A reporting area in a full year"],
  ["asia-trade-months", "Monthly trade in processing units and circuits", "A monthly world total for a reporter, product and direction"],
  ["asia-trade-partners", "Trade by partner in processing units and circuits", "A published partner entry for a period, reporter, code and direction"],
  ["malaysia-import-origins", "Malaysia’s imports of processing units by source", "A partner in either January–October period"],
  ["asia-trade-comparisons", "Trade reported at both ends", "An export and the corresponding import over the same period and product code"],
  ["taiwan-us-trade-codes", "U.S. imports and Taiwan exports under related codes", "A month in the Federal Reserve comparison"],
  ["china-taiwan-circuit-tables", "Electronic integrated circuits in national tables", "An import or export entry in a monthly bulletin"],
  ["taiwan-processing-exports", "Taiwan’s processing unit exports in ministry charts", "A publication figure on exports or the share going to the United States"]
);
// AI companies in Brussels and London. From analyses_europe17.py.
ANALYSES_SHEETS.push(
  ["ai-europe-companies", "AI companies in EU and British disclosures", "A company or name group followed across the files"],
  ["ai-europe-meeting-files", "Which meeting files this site counted", "A published meeting file"],
  ["ai-uk-minister-meetings", "British technology ministers’ meeting entries", "A selected meeting record or a decision about a date or name"],
  ["ai-eu-office-meetings", "European commissioners and their offices", "A Commission meeting entry naming a selected firm"],
  ["ai-eu-lobbying-declarations", "Annual EU lobbying costs and people declared", "A separate registration representing its own interests"],
  ["ai-eu-parliament-passes", "European Parliament accreditations", "An accreditation entry linked to a selected registration"],
  ["ai-eu-code-signatories", "Who appears on the general-purpose AI code list", "A listed signatory including the separate entry for a single chapter"],
  ["ai-eu-name-decisions", "Similar names in the EU register", "A registration kept separate from the indicated name"]
);
// Who wants AI slowed down. From analyses_slow28.py.
ANALYSES_SHEETS.push(
  ["ai-slowdown-positions", "Positions on slowing AI", "One position on slowing AI, by one person or group on one day."],
  ["ai-slowdown-speakers", "Speakers on slowing AI", "One speaker with at least one counted position on slowing AI."],
  ["ai-slowdown-kinds", "Kinds of position on slowing AI", "One kind of position on slowing AI, with the number of speakers and positions."],
  ["ai-slowdown-searches", "Searches for a position on slowing AI", "One group searched for a position on slowing AI, with a control search."]);
// The interests map. From analyses_map29.py.
ANALYSES_SHEETS.push(
  ["ai-interest-fields", "Interests map: cells", "One cell of the map: one company and one kind of bill, with its answer, lobbying entries and committee counts."],
  ["ai-interest-evidence", "Interests map: evidence", "One line of evidence: words, day and address, or one entry in a lobbying report."],
  ["ai-interest-companies", "Interests map: companies", "One company of the map, with its answers on each kind of bill and its political committee."],
  ["ai-interest-kinds", "Interests map: kinds of bill", "One kind of bill of the map, with the number of companies for, against and mixed."],
  ["ai-interest-pac-signers", "Interests map: committees and signers", "One company’s political committee and one list of bills: members paid and not paid who signed them."],
  ["ai-interest-large-gifts", "Interests map: large gifts", "One large gift by a company of the map, or by a person who leads it, to a political group."]);
// Trump’s accounts, Nvidia and chip decisions. From analyses_trump29.py.
ANALYSES_SHEETS.push(
  ["trump-nvidia-trade-tests", "Tests of Trump’s Nvidia trades", "One group of days in one test: how many had a trade of Nvidia in President Trump’s accounts nearby."],
  ["trump-nvidia-chip-decisions", "Chip decisions and the nearest trade", "One dated step of the Trump administration on AI chips, with the Nvidia trades nearest to it."],
  ["trump-nvidia-single-trades", "Single Nvidia trades and chip news", "One Nvidia trade that looks telling, with the chip decision nearest to it."],
  ["trump-nvidia-weekdays", "Weekdays and Nvidia trades nearby", "One weekday, with the Nvidia trades of President Trump’s accounts that day and nearby."]);
// Amazon on California’s AI bills. From analyses_amazon29.py.
ANALYSES_SHEETS.push(
  ["amazon-california-ai-bills", "California AI bills Amazon lobbied on", "One California AI bill that lobbying reports of Amazon or its lobbying firms name."],
  ["ai-bill-sides-by-client", "AI bills lobbied on and sides on record", "One company, trade group or union with the California AI bills it lobbied on and those where a side is on record."],
  ["ai-bill-side-pairs", "Clients, AI bills and sides", "One client and one California AI bill it lobbied on, with any side on record."],
  ["amazon-sides-on-other-bills", "Other California bills with a side of Amazon", "One other California bill since 2019 on which a committee or floor report prints a side of Amazon or its robotaxi company Zoox."],
  ["amazon-ai-bill-reports-read", "Bill reports searched for Amazon", "One committee or floor report on a bill that Amazon lobbied on."],
  ["lobbying-side-rules", "What lobbying reports must say", "One passage on what California’s lobbying reports must say about a bill."]);
// Lobbyists who give to a former boss in Congress. From analyses_bosses29.py.
ANALYSES_SHEETS.push(
  ["former-boss-ties", "Former boss ties", "One lobbyist and one member of Congress for whom the lobbyist once worked."],
  ["former-boss-lobbyists", "Lobbyists with a former boss in Congress", "One lobbyist with at least one former boss who sits in Congress."],
  ["former-boss-gifts", "Gifts to a former boss", "One campaign gift by a lobbyist to a former boss in Congress."],
  ["former-boss-comparison", "Gifts to former bosses and to others", "One comparison of gifts to former bosses with gifts to others."],
  ["former-boss-members", "Members with former staff among the lobbyists", "One member of Congress with at least one former staff member among these lobbyists."],
  ["former-boss-companies", "Former bosses by company", "One company or group and its lobbyists with a former boss in Congress."]);
// Company PACs and the members who objected. From analyses_pacs29.py.
ANALYSES_SHEETS.push(
  ["tech-pac-gifts-to-candidates", "Gifts by tech company PACs to candidates", "One payment by a company’s PAC to a candidate’s own campaign committee."],
  ["tech-pac-shares-to-objectors", "Share of tech PAC gifts to members who objected", "One PAC or group of PACs in one period, with the share of its gifts that went to the 147."],
  ["tech-pac-stops-after-january-6", "Tech companies that stopped PAC gifts after January 6", "One company’s words on stopping its PAC’s gifts, with the PAC’s first gift to one of the 147 afterwards."],
  ["election-objectors-2021", "Members who objected to the 2020 election result", "One member of Congress who voted for an objection to the 2020 presidential election result."],
  ["tech-pac-gifts-to-other-committees", "Gifts by tech company PACs to leadership PACs and party committees", "One payment by one of the eight PACs that stopped to a committee that is not a candidate’s own campaign."]);
// Credits to Tarbell from analyses_tarbell43.py.
ANALYSES_SHEETS.push(
  ["tarbell-credit-by-newsroom", "Credits to Tarbell by newsroom", "One newsroom where Tarbell fellows were placed, with the stories read and how many name Tarbell on the page."],
  ["tarbell-credit-by-cohort", "Credits to Tarbell by year of fellowship", "One year of Tarbell fellowships, with the stories read and how many name Tarbell on the page."]
);
// Gifts to the members of the new Congress on its first day. From analyses_newgifts46.py.
ANALYSES_SHEETS.push(
  ["new-congress-gifts", "Gifts to the members of the new Congress", "One of the 535 members of the Congress that begins on January 3, 2027, with gifts from people at seven companies."],
  ["new-congress-gifts-by-company", "Members with gifts, by company, two Congresses", "One company, with the members of two Congresses who had gifts from people who name it as employer."]);
const analysesSheets=sheet=>{const T=(data.analyses||{tables:{}}).tables;return band('Tables of the short analyses')+ANALYSES_SHEETS.filter(([n])=>T[n]).map(([n,t,d])=>sheet(t,d,n,T[n])).join('');};
