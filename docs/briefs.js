'use strict';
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
const briefCard=b=>b.card?`<figure class="brief-card"><img src="${briefImg(b)}" width="${b.card.w}" height="${b.card.h}" alt="${esc(b.card.alt)}"></figure>`:'';
// a card on an existing page (data/briefs.js page_cards: tools/briefs/page-cards.tsv), drawn by the same component as a brief's card
const pageCard=route=>{const c=(briefData().page_cards||[]).find(x=>x.route===route);return c?briefCard({card:c}):'';};
// one table of a brief: real row headers, links only where the page exists (the build checks), a second line under a name, a computed last
// row of this table alone (the site's total row), and a long table in pages like the site's other long tables (pagination of core.js)
function briefTable(b,t){
  const cols=t.columns;
  const head=cols.map(c=>th(c.heading,c.header?'namecol':c.numeric?'amount':'')).join('');
  const cell=(x,c)=>{let inner=x.route?link(x.route,x.text,'textlink',x.query||{}):x.url?external(x.url,x.text,'textlink'):esc(x.text);
    if(x.extra)inner+=(x.text?'; ':'')+(x.extra.url?external(x.extra.url,x.extra.text,'textlink'):esc(x.extra.text));
    if(x.sub)inner+=`<small>${esc(x.sub)}</small>`;
    return c.header?`<th scope="row"${c.format==='date'?' class="brief-date"':''}>${inner}</th>`:`<td data-label="${esc(c.heading)}"${c.numeric?' class="amount"':c.format==='date'?' class="brief-date"':!x.sub&&!x.extra&&String(x.text??'').length<=14?' class="brief-short"':''}>${inner}</td>`;};
  const pag=t.per_page?pagination(t.rows.length,t.per_page):null,rows=pag?pag.take(t.rows):t.rows;
  const total=t.total?`<tr class="giving-total">${t.total.map((x,i)=>cols[i].header?`<th scope="row">${esc(x.text)}</th>`:`<td data-label="${esc(cols[i].heading)}"${cols[i].numeric?' class="amount"':''}>${esc(x.text)}</td>`).join('')}</tr>`:'';
  const csv=briefData().base+t.csv;
  return `<section class="staff-group">${band(t.title)}${note(`From the table ${external(briefData().base+t.about,t.name)}${t.filter?', rows where '+esc(t.filter):''}. ${external(csv,'The whole table as CSV')}.`)}`+
    table(head,rows.map(r=>`<tr>${r.map((x,i)=>cell(x,cols[i])).join('')}</tr>`).join('')+total,'directory brief-table')+(pag?pag.html:'')+'</section>';
}
function briefPage(b){
  if(!b)return missing('analysis','analysis');
  setTitle(b.headline);
  const sources=[...b.sources.map(s=>external(s.url,s.label,'textlink')),external(briefData().base+b.page,'This page without scripts','textlink')];
  return container(bread([['analysis','Analysis'],[null,b.kicker]])+
    `<article class="story brief"><header><div>${stamp(b.kicker)}<h1>${esc(b.headline)}</h1><p class="lead">${esc(b.dek)}</p>
    <div class="article-meta">${shared('Copy link')}</div></div></header>
    <div class="article-body">${briefCard(b)}${prose(...b.body.map(esc))}${(b.tables||[b.table]).map(t=>briefTable(b,t)).join('')}`+
    `<section class="staff-group">${band('What this record does not show')}${prose(...b.limits.map(esc))}</section>`+
    `<nav class="reading-list" aria-label="Sources">${stamp('Sources')+links(sources)}</nav>`+
    (b.post?`<p class="note brief-post">${external(b.post.url,'The post on X','textlink')}, ${esc(b.post.shown)}.</p>${(b.post.lines||[]).length?prose(...b.post.lines.map(esc)):''}`:'')+
    (b.related.length?`<nav class="reading-list" aria-label="Related pages">${stamp('Related pages')+links(b.related.map(r=>link(r.route,r.label,'textlink',r.query||{})))}</nav>`:'')+
    `</div></article>`);
}
const briefEntry=b=>anchor(href('analysis/'+b.slug),(b.card?`<img class="posted-thumb" src="${briefImg(b)}" width="${b.card.w}" height="${b.card.h}" alt="" loading="lazy">`:'')+
  `<div>${stamp(b.kicker)}<h3>${esc(b.headline)}</h3><p>${esc(b.dek)}</p></div>`,'feature brief-entry'+(b.card?'':' brief-plain'));
// the one group the Analysis index adds: the briefs of the scope shown
function briefsGroup(){
  const list=SCOPES_ON?briefsIn(inIndustry()?'industry':'network'):briefList();
  if(!list.length)return '';
  return `<section class="posted-group briefs-group">${band('Short analyses')}${prose('Each makes one point from one of the site’s tables, with the table, what it does not show and its sources.')}<div class="more-stories">${list.map(briefEntry).join('')}</div></section>`;
}
