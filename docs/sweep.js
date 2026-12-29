'use strict';
// Missing under an index.html kept from before this edition (rows.js, first lines)
if(!window.ledgerFirst){const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./rows.js',false);ask.send();script.textContent=ask.responseText;document.head.append(script);}
if(typeof bringGained!=='undefined')bringGained('core.js');  // a rows.js kept from before has it not: core.js asks for the new page then
// The chamber of dots, the ties in full and the industry front page. One dot a seat, divided by the kinds of record the member has.
// Two views: "Anthropic and its network" (the story series' current cover, read from data/story.js, which tools/network454.py builds from a
// pinned table and stops unless the counts the current story build prints hold, then joins the site's own gift records of the three money channels:
// employees, AnthroPAC, lobbyists; a member the join changes keeps the story's own groups in `story` and its channels in `joined`) and "Anthropic alone" (four families computed from data/signals.js and the site's own data).
// No number is typed here.
const SWEEP_LAYOUT='split'; // 'split': the dot is divided evenly among the kinds present; 'quarters': each kind owns a fixed quarter
// The four colours of the figures, in their fixed order (style.css, :root).
const sweepColours=['var(--orange)','var(--blue)','var(--teal)','var(--ochre)'];
const sweepFaint='var(--pale)';
const storyData=data.story||null;
const storyById=storyData?new Map(storyData.members.map(x=>[x.b,x])):new Map();
// Seats run left to right by party, as members sit in the chamber, then by state and name.
const partyOrder={D:0,I:1,R:2};
const chamberOrder=()=>people.slice().sort((a,b)=>partyOrder[a.party]-partyOrder[b.party]||sortText(a.state,b.state)||sortText(a.name,b.name));
// The four families of "Anthropic alone", each from the code of the page that holds its records.
// Ads that name the member, for or against, on or after Public First Action's first gift to the committee (the same rule as every "after" figure).
const pfaRaces=key=>sig.races.filter(r=>r.via==='pfa'&&r.names===key&&r.after>0);
const aloneRecords={
  money:m=>{const r=sigOf(m.key);return [['employee',channelRows(m.items,'employee').length,r.employee],['pac',channelRows(m.items,'pac').length,r.pac],['lobbyist',channelRows(m.items,'lobbyist').length,r.lobbyist]].filter(x=>x[2]>0);},
  // the count is of committees: the site's ad records cannot be counted for every member under the same rule (see Records in full)
  ads:m=>{const rs=pfaRaces(m.key);return rs.length?[['ads',unique(rs.map(r=>r.cid)).length,sum(rs,r=>r.after)]]:[];},
  bills:m=>[['bills',m.bills.length,null],['staff',sigStaff(m).length,null]].filter(x=>x[1]>0),
  words:m=>[['statements',sigStatements(m).length,null],['letters',sigLetters(m).length,null]].filter(x=>x[1]>0)};
const sweepViews={
  network:{label:'Anthropic and its network',
    kinds:[['campaign','Campaign gifts'],['for','Outside spending for members'],['against','Outside spending against members'],['other','Other records, such as public statements and bill mentions']],
    has:m=>(storyById.get(m.id)?.g||[0,0,0,0]).map(Boolean),
    say:()=>`Members of Congress serving on ${longDate(studyDate)} with at least one record that involves Anthropic’s network: a campaign gift from the network’s people, PACs or lobbyists; outside spending for or against them by committees that took network money, from all their donors; or another public record. A member can have several kinds. A record is not an allegation.`},
  alone:{label:'Anthropic alone',
    kinds:[['money','Money to the member’s committees'],['ads','Ads that name the member'],['bills','Bills and lobbying'],['words','Words on record']],
    has:m=>Object.values(aloneRecords).map(f=>f(m).length>0),
    say:()=>`Members of Congress serving on ${longDate(studyDate)} with at least one of four kinds of record that involve Anthropic itself: gifts to their committees from its employees, AnthroPAC or its lobbyists; ads that name them, for or against, by committees Public First Action paid, on or after its first gift to the committee; bills they sponsored or cosponsored that Anthropic’s lobbying reports name, or their former staff who lobby for Anthropic; statements naming Anthropic or joint letters. A member can have several kinds. A record is not an allegation.`}};
const sweepViewList=()=>Object.keys(sweepViews).filter(v=>v!=='network'||storyData);
const sweepDefault=()=>sweepViewList()[0];
const sweepSeatsCache={};
function sweepSeats(view){
  if(sweepSeatsCache[view])return sweepSeatsCache[view];
  const v=sweepViews[view],order=chamberOrder(),spots=chamberSpots(order.length);
  return sweepSeatsCache[view]=order.map((m,i)=>({m,has:v.has(m),...spots[i]}));
}
function sweepCounts(view){
  const seats=sweepSeats(view);
  return {any:seats.filter(s=>s.has.some(Boolean)).length,all:seats.length,kinds:sweepViews[view].kinds.map((k,i)=>seats.filter(s=>s.has[i]).length),
    filled:storyData&&view==='network'?seats.filter(s=>storyById.get(s.m.id)?.filled).length:null};
}
// The seats of the chamber: the rows and spacing of the Congress overview's semicircle (spark('reach')), each spot with its angle.
function chamberSpots(n){
  const layers=[23,29,35,41,47,53,59,65,71,77,83,89],total=sum(layers,x=>x),pts=[];
  layers.forEach(r=>{const k=Math.round(n*r/total);for(let j=0;j<k;j++)pts.push({a:(j+.5)/k,r});});
  while(pts.length<n)pts.push({a:.5,r:17+3*(n-pts.length)});
  return pts.slice(0,n).sort((a,b)=>a.a-b.a||b.r-a.r);
}
// One dot: wedges clockwise from the top. split: the kinds present share the dot evenly, in the fixed order; quarters: kind i owns quarter i.
const wedge=(x,y,r,a0,a1,fill,cls)=>{
  const p=a=>[(x+r*Math.sin(a*2*Math.PI)).toFixed(2),(y-r*Math.cos(a*2*Math.PI)).toFixed(2)],[x0,y0]=p(a0),[x1,y1]=p(a1);
  return `<path class="${cls}" d="M${x.toFixed(2)} ${y.toFixed(2)}L${x0} ${y0}A${r} ${r} 0 ${a1-a0>.5?1:0} 1 ${x1} ${y1}Z" fill="${fill}"/>`;
};
function sweepDot(x,y,r,has,layout){
  const present=has.map((h,i)=>h?i:-1).filter(i=>i>=0);
  if(!present.length)return `<circle class="seg none" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(r-.6).toFixed(2)}" fill="none" stroke="${sweepFaint}" stroke-width="1.1"/>`;
  if(layout==='quarters'){
    const ring=`<circle class="seg ring" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(r-.5).toFixed(2)}" fill="none" stroke="${sweepFaint}" stroke-width="1"/>`;
    return ring+present.map(i=>wedge(x,y,r,i/4,(i+1)/4,sweepColours[i],'seg k'+i)).join('');
  }
  if(present.length===1)return `<circle class="seg k${present[0]}" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r}" fill="${sweepColours[present[0]]}"/>`;
  return present.map((i,j)=>wedge(x,y,r,j/present.length,(j+1)/present.length,sweepColours[i],'seg k'+i)).join('');
}
const seatWords=(view,s)=>{const ks=sweepViews[view].kinds.filter((k,i)=>s.has[i]).map(k=>k[1]);
  return `${s.m.name}, ${s.m.chamber==='Senate'?'Senate':'House'}, ${stateNames[s.m.state]}: ${ks.length?ks.join('; '):'no record of these kinds'}`;};
const SWEEP_W=600,SWEEP_H=318,SWEEP_R=5.4;
function sweepSvg(view,layout=SWEEP_LAYOUT,{standalone=false}={}){
  const seats=sweepSeats(view),k=SWEEP_W/188;
  const dots=seats.map((s,i)=>{const x=SWEEP_W/2-s.r*k*Math.cos(s.a*Math.PI),y=(95-s.r*Math.sin(s.a*Math.PI))*k+4;
    return `<g class="seat" id="sw-${view}-${i}" data-seat="${i}" data-key="${esc(s.m.key)}" role="option" aria-selected="false" aria-label="${esc(seatWords(view,s))}">${sweepDot(x,y,SWEEP_R,s.has,layout)}</g>`;}).join('');
  const label=`${sweepViews[view].label}: one dot for each of the ${seats.length} seats, divided by the kinds of record the member has`;
  if(standalone)return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SWEEP_W} ${SWEEP_H+40}" width="${SWEEP_W}" height="${SWEEP_H+40}" role="img" aria-label="${esc(label)}"><title>${esc(label)}</title><rect width="100%" height="100%" fill="#faf9f5"/>${dots.replace(/ role="option" aria-selected="false"/g,'')}${
    sweepViews[view].kinds.map(([,name],i)=>`<g transform="translate(${10+(i%2)*300},${SWEEP_H+8+Math.floor(i/2)*16})">${sweepDot(6,0,5,[0,1,2,3].map(j=>j===i),'quarters')}<text x="16" y="4" font-family="Inter,Arial,sans-serif" font-size="11" fill="#17252d">${esc(name)} · ${count(sweepCounts(view).kinds[i])}</text></g>`).join('')}</svg>`;
  return `<svg viewBox="0 0 ${SWEEP_W} ${SWEEP_H}" role="presentation" focusable="false">${dots}</svg>`;
}
// The key: each kind with its colour, its place in the dot and its count.
function sweepKey(view,layout=SWEEP_LAYOUT){
  const c=sweepCounts(view),place=i=>['Top right quarter','Bottom right quarter','Bottom left quarter','Top left quarter'][i];
  return `<ul class="sweep-key">${sweepViews[view].kinds.map(([key,name],i)=>`<li data-kind="${key}" data-count="${c.kinds[i]}"><svg viewBox="0 0 16 16" aria-hidden="true">${sweepDot(8,8,7,[0,1,2,3].map(j=>j===i),layout)}</svg><span><strong>${esc(name)}</strong><small>${layout==='quarters'?esc(place(i))+' · ':''}${wordCount(c.kinds[i],'member')}</small></span></li>`).join('')}
    <li data-kind="none" data-count="${c.all-c.any}"><svg viewBox="0 0 16 16" aria-hidden="true">${sweepDot(8,8,7,[0,0,0,0],layout)}</svg><span><strong>No record of these kinds</strong><small>A faint ring · ${wordCount(c.all-c.any,'member')}</small></span></li></ul>`+
    (layout==='split'?caption('A dot with several kinds is divided evenly among them, clockwise from the top in the order of this key.'):caption('Each kind keeps its own quarter; a quarter with no record stays a faint ring.'));
}
// The block on the front page: the switch, the number, the sentence, the chips, the figure, the key and the links.
// The figure of the earlier published build, beside the current one: both read from data/story.js.
// What the join adds to the story's table, beside the big number: both counts and the hollow seats it fills, read from data/story.js.
const sweepJoined=()=>storyData&&storyData.printed?`<p class="sweep-posted sweep-joined" data-story="${storyData.printed.any}" data-added="${storyData.added}" data-from-hollow="${storyData.fromHollow}">The story series counts ${count(storyData.printed.any)}; ${count(storyData.added)} more ${storyData.added===1?'member has':'members have'} a gift in this site’s own records that its table does not count.${storyData.fromHollow?` The same records hold a gift of the network’s own people or groups for ${wordCount(storyData.fromHollow,'member')} whose records in the story are outside spending or lobbyists’ own gifts and nothing else.`:''}</p>`:'';
const sweepPosted=()=>storyData&&storyData.posted?`<p class="sweep-posted" data-posted="${storyData.posted.any}">An earlier build of this figure, published in ${longDate(storyData.posted.when)}, gave ${count(storyData.posted.any)}. The record has changed since then, and ${count(sweepCounts('network').any)} is the current number.</p>`:'';
function sweepBlock(view=sweepDefault(),layout=SWEEP_LAYOUT){
  const v=sweepViews[view],c=sweepCounts(view),views=sweepViewList();
  const sw=views.length>1?`<div class="sweep-switch" role="group" aria-label="Which records">${views.map(x=>`<button type="button" data-sweep-view="${x}" aria-pressed="${x===view}">${esc(sweepViews[x].label)}</button>`).join('')}</div>`:'';
  const chips=`<div class="sweep-chips" role="group" aria-label="Show one kind">${[['','All kinds'],...v.kinds].map(([k,name],i)=>`<button type="button" data-sweep-only="${i?'k'+(i-1):''}" aria-pressed="${!k}">${esc(name)}</button>`).join('')}</div>`;
  const filled=c.filled==null?'':`<p class="sweep-fill" data-filled="${c.filled}">${count(c.filled)} of them have a record of the network’s own people or groups; for the other ${count(c.any-c.filled)}, the records are outside spending or lobbyists’ own gifts and nothing else.</p>`;
  return `<div class="sweep-block" data-view="${view}" data-layout="${layout}">${sw}
    <div class="front-numbers"><div><strong data-figure="sweep-${view}">${count(c.any)}<span> of ${count(c.all)}</span></strong><p>members of Congress with a record of at least one of these kinds</p></div></div>${view==='network'?sweepJoined():''}
    <p class="sweep-say">${esc(v.say())}</p>${filled}${view==='network'?sweepPosted():''}${chips}
    <div class="sweep-fig" data-only="" role="listbox" tabindex="0" aria-label="${esc(v.label)}: ${count(c.all)} seats. Use the arrow keys to move between seats and Enter to open a member." aria-activedescendant="">${sweepSvg(view,layout)}</div>
    <p class="sweep-read" aria-live="polite">Point at, tap or move to a seat for the name, state and kinds of record.</p>
    ${sweepKey(view,layout)}${links([link('kinds','The same records as a table','textlink',view==='network'?{}:{view})],'linkset sweep-links')}</div>`;
}
// Browser behaviour: switch, chips, pointing, tapping, focus and the arrow keys. Not run in the node checks (no document events there).
if(typeof document!=='undefined'&&typeof document.addEventListener==='function'){
  let lastPointer='mouse';
  const fig=el=>el.closest('.sweep-block');
  const seatAt=(b,i)=>b.querySelector('#sw-'+b.dataset.view+'-'+i);
  const show=(b,i,keep)=>{
    const g=seatAt(b,i);if(!g)return;const f=b.querySelector('.sweep-fig');
    for(const x of b.querySelectorAll('.seat[aria-selected="true"]'))x.setAttribute('aria-selected','false');
    g.setAttribute('aria-selected','true');f.setAttribute('aria-activedescendant',g.id);f.dataset.active=i;
    const m=byKey.get(g.dataset.key);b.querySelector('.sweep-read').innerHTML=esc(g.getAttribute('aria-label'))+' · '+anchor(mlink(m),'Open the member’s page','textlink');
  };
  document.addEventListener('pointerdown',e=>{lastPointer=e.pointerType||'mouse';});
  // A fingertip is wider than a seat: a tap inside the figure that lands between seats goes to the nearest seat within reach.
  const nearSeat=e=>{const f=lastPointer==='touch'&&e.target.closest?.('.sweep-fig');if(!f)return null;let best=null,d=28;
    for(const g of f.querySelectorAll('.seat')){const r=g.getBoundingClientRect(),q=Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY);if(q<d){d=q;best=g;}}
    return best;};
  document.addEventListener('click',e=>{
    const t=e.target.closest('[data-sweep-view],[data-sweep-only],.sweep-fig .seat')||nearSeat(e);if(!t)return;const b=fig(t);if(!b)return;
    if(t.dataset.sweepView){b.outerHTML=sweepBlock(t.dataset.sweepView,b.dataset.layout);return;}
    if(t.dataset.sweepOnly!==undefined){b.querySelector('.sweep-fig').dataset.only=t.dataset.sweepOnly;for(const x of b.querySelectorAll('[data-sweep-only]'))x.setAttribute('aria-pressed',String(x===t));return;}
    const i=+t.dataset.seat;
    if(lastPointer==='touch'&&b.querySelector('.sweep-fig').dataset.active!==String(i)){show(b,i);return;}
    location.hash=mlink(byKey.get(t.dataset.key));
  });
  document.addEventListener('pointerover',e=>{const t=e.target.closest?.('.sweep-fig .seat');if(t&&(e.pointerType||lastPointer)!=='touch')show(fig(t),+t.dataset.seat);});
  document.addEventListener('focusin',e=>{const f=e.target.closest?.('.sweep-fig');if(f&&!f.dataset.active)show(fig(f),0);});
  document.addEventListener('keydown',e=>{
    const f=e.target.closest?.('.sweep-fig');if(!f)return;const b=fig(f),n=b.querySelectorAll('.seat').length,i=+(f.dataset.active||0);
    const to={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:n-1}[e.key];
    if(to!==undefined){e.preventDefault();show(b,Math.max(0,Math.min(n-1,to)));}
    else if(e.key==='Enter'){e.preventDefault();location.hash=mlink(byKey.get(seatAt(b,i).dataset.key));}
  });
}
// Records in full: one row per member per kind of record, for both views.
const tieWhat={employee:'Employees’ gifts',pac:'AnthroPAC gifts',lobbyist:'Lobbyists’ own gifts',ads:'Ads that name the member by committees Public First Action paid, on or after its first gift',bills:'Bills in Anthropic’s lobbying reports',
  staff:'Former staff who lobby for Anthropic',statements:'Statements naming Anthropic',letters:'Joint letters'};
const tieOpen={employee:m=>mlink(m,{view:'records',by:'employee'}),pac:m=>mlink(m,{view:'records',by:'pac'}),lobbyist:m=>mlink(m,{view:'records',by:'lobbyist'}),
  ads:m=>mlink(m),bills:m=>mlink(m,{view:'bills'}),staff:m=>mlink(m,{view:'public'}),statements:m=>mlink(m,{view:'public'}),letters:m=>mlink(m,{view:'public'})};
const storySource='the cover of “Anthropic’s network and Congress.” Its table shows the records before Frontier Ledger adds its own gift data';
// A gift of the member's in the site's own records that the story's table does not count (data/story.js `joined`): the row says so.
const joinedChannels={employee:'employees’ gifts',pac:'AnthroPAC gifts',lobbyist:'lobbyists’ own gifts'};
const joinedWords=chs=>chs.map(c=>joinedChannels[c]).join(', ');
const joinedMark=s=>!s.joined?'':[s.joined.campaign?'added: '+s.joined.campaign.join(' '):'',s.joined.filled?'filled: '+s.joined.filled.join(' '):''].filter(Boolean).join('; ');
function networkTies(m){
  const s=storyById.get(m.id);if(!s)return [];
  const w=wide?.people.get(m.id),items=w?.items||[];
  const held=[items.filter(r=>['t1','t2','t4b'].includes(r.channel)),items.filter(r=>r.channel==='t3b'&&r.side==='support'),items.filter(r=>r.channel==='t3b'&&r.side==='oppose'),null];
  const what=['Gifts from network people, PACs or lobbyists to the member’s committees','Outside spending for the member by committees that took network money, from all their donors','Outside spending against the member by the same committees, from all their donors',''];
  return sweepViews.network.kinds.map(([kind,label],i)=>{
    if(!s.g[i])return null;
    if(i===0&&s.joined?.campaign){
      const chs=s.joined.campaign,gs=m.items.filter(r=>chs.includes(r.channel));
      return {view:'network',kind,kindLabel:label,m,what:'Gifts in this site’s own records that the story’s table does not count: '+joinedWords(chs),n:gs.length,usd:sum(chs,c=>m.totals[c]),
        url:chs.length===1?tieOpen[chs[0]](m):mlink(m,{view:'records'}),held:true,shown:0,whatShown:'',joined:joinedMark(s)};
    }
    const rows=held[i];
    const story=s.kinds.filter(k=>i===3?!['gifts from network people','gifts from network PACs','lobbyists’ own gifts','state-level gifts','outside spending'].includes(k):i===0?['gifts from network people','gifts from network PACs','lobbyists’ own gifts','state-level gifts'].includes(k):k==='outside spending');
    const base={view:'network',kind,kindLabel:label,m,what:(i===3?'In the story: '+story.join('; '):what[i])+(i===0&&s.joined?.filled?'. This site’s own records also hold '+joinedWords(s.joined.filled)+' to the member, which the story’s table does not count; they make the seat one with a record of the network’s own people':''),
      joined:i===0?joinedMark(s):''};
    if(rows&&rows.length){
      const ch=unique(rows.map(r=>r.channel)),q=i===0?(ch.length===1?{by:ch[0]}:{}):{by:'t3b',side:i===1?'support':'oppose'};
      // the Wider network page filters by one channel and one side; a group of several channels opens them all and says how many are its own
      const shown=items.filter(r=>(!q.by||r.channel===q.by)&&(!q.side||r.side===q.side)).length;
      return {...base,n:rows.length,usd:sum(rows),url:href('network/'+m.id,q),held:true,shown,
        whatShown:shown>rows.length?`${count(rows.length)} of the ${count(shown)} records that link opens are of this kind`:''};
    }
    return {...base,n:null,usd:null,url:'',held:false,why:i===3?'This site does not hold these rows. The kinds come from '+storySource+'.':'This site’s wider network records hold none of these rows for the member (the story also counts state-level gifts). The group comes from '+storySource+'.'};
  }).filter(Boolean);
}
// The member's public view lists statements, joint letters, staff moves and funded travel: a row there says how many of the entries are its own.
const publicShown=m=>m.statements.length+sigSigned(m).length+m.staff.length+m.trips.length;
const tieShown={statements:m=>[sigStatements(m).length,publicShown(m)],letters:m=>[sigLetters(m).length,publicShown(m)],staff:m=>[m.staff.filter(r=>r.kind==='lobbyist').length,publicShown(m)],
  bills:m=>[m.bills.length,billsShown(m)]};
// The member's bills view lists the bills in Anthropic's lobbying reports and then the member's AI and chip export bills: the different bills it opens.
const billsShown=m=>unique([...m.bills.map(x=>x.bill.id),...m.laws.map(x=>x.law.id)]).length;
const tieNoun={bills:'bills'};
// Ads rows count committees, not ads: the link opens the member page, whose block lists each committee's ads that name the member.
const adsOpen=m=>`The count is of committees, not ads. That link opens the member page: its block gives each committee’s total for ads that name ${m.name}, with their dates, beside the member’s other records.`;
function aloneTies(m){
  return sweepViews.alone.kinds.flatMap(([kind,label])=>aloneRecords[kind](m).map(([k,n,usd])=>{const [own,shown]=tieShown[k]?tieShown[k](m):[0,0];
    return {view:'alone',kind,kindLabel:label,m,what:tieWhat[k],rec:k,n,usd,url:tieOpen[k](m),held:true,shown,unit:k==='ads'?'committee':'',
      whatShown:k==='ads'?adsOpen(m):shown>own?`${count(own)} of the ${count(shown)} ${tieNoun[k]||'entries'} that link opens are of this kind`:''};}));
}
let tieCache=null;
const tieRows=()=>tieCache||(tieCache=[...(storyData?people.flatMap(networkTies):[]),...people.flatMap(aloneTies)]);
const tieSorts={name:'Member',kind:'Kind of record',what:'Records',n:'Count',usd:'Dollars'};
function tieSort(rows,k){
  const last=r=>r.m.name.split(' ').at(-1),byName=(a,b)=>last(a).localeCompare(last(b))||a.m.name.localeCompare(b.m.name);
  if(k==='name')return rows.slice().sort((a,b)=>byName(a,b)||a.kindLabel.localeCompare(b.kindLabel));
  if(k==='kind'||k==='what')return rows.slice().sort((a,b)=>(k==='kind'?a.kindLabel:a.what).localeCompare(k==='kind'?b.kindLabel:b.what)||byName(a,b));
  return rows.slice().sort((a,b)=>(b[k]??-1)-(a[k]??-1)||byName(a,b));
}
const tieCsv=r=>({view:sweepViews[r.view].label,member:r.m.name,bioguide:r.m.id,member_key:r.m.key,chamber:r.m.chamber,state:r.m.state,party:r.m.party,kind:r.kindLabel,records:r.what,
  count:r.n??'',usd:r.usd==null?'':(r.usd/100).toFixed(2),open:r.held?r.url:'',note:r.held?(r.whatShown||''):r.why,joined:r.joined||''});
function tiesPage(){
  setTitle('Records in full');
  const views=sweepViewList(),view=views.includes(query.view)?query.view:views[0],v=sweepViews[view];
  const kinds=Object.fromEntries(v.kinds);
  const sort=Object.hasOwn(tieSorts,query.sort)?query.sort:'name';
  const all=tieRows().filter(r=>r.view===view);
  const rows=tieSort(all.filter(r=>(!query.kind||r.kind===query.kind)&&memberFilter(r.m)&&matches(r.m.search,query.q)),sort);
  const pag=pagination(rows.length,50);
  const head=sortable('Member','name','name','namecol')+sortable('Kind of record','kind','name','')+sortable('Records','what','name','')+sortable('Count','n','name')+sortable('Dollars','usd','name')+th('Open');
  const body=pag.take(rows).map(r=>`<tr data-tie="${esc(r.m.key)}|${esc(r.rec||r.kind)}"><th scope="row" class="namecol">${oneName(r.m,subline(r.m))}</th><td data-label="Kind of record">${esc(r.kindLabel)}</td><td data-label="Records">${esc(r.what)}</td>
    <td data-label="Count" class="moneycol">${r.n==null?'<span class="quiet">—</span>':`<span data-n="${r.n}">${r.unit?wordCount(r.n,r.unit):count(r.n)}</span>`}</td><td data-label="Dollars" class="moneycol">${r.usd==null?'<span class="quiet">—</span>':`<span data-usd="${r.usd}">${cash(r.usd)}</span>`}</td>
    <td data-label="Open">${r.held?anchor(r.url,'Open the records','textlink')+(r.whatShown?`<small data-shown="${r.shown}">${esc(r.whatShown)}</small>`:''):`<span class="quiet">${esc(r.why)}</span>`}</td></tr>`).join('');
  const any=hasFilters(['q','party','house','state','kind'])?resetLink('kinds',{view:query.view}):'';
  const viewTabs=views.length>1?`<div class="tabs">${views.map(x=>`<a href="${esc(href('kinds',{view:x===views[0]?'':x}))}" class="${x===view?'active':''}" ${x===view?'aria-current="true"':''}>${esc(sweepViews[x].label)}</a>`).join('')}</div>`:'';
  return container(headline('One row per member per kind of record','Records in full','The records behind the chamber of dots on the page Anthropic and its network, member by member and kind by kind. Each row opens the records where this site holds them. A record is not an allegation.',[shared()])+
    viewTabs+filterbar([filter('Find a member or state'),fchamber(),fparty(),fstate()])+tabs({'':'All kinds',...kinds},'kind',query.kind||'','kind-tabs')+
    resultbar(rows.length,'of '+count(all.length)+' rows',any+exportButton('records-in-full',rows,tieCsv))+
    (rows.length?table(head,body,'directory ties-grid')+pag.html:noResults('kinds',{view:query.view}))+
    note(view==='network'?'Counts and dollars here are the rows this site holds in the wider network study. Where the site does not hold the rows behind a group, the row says so and names where the group comes from.':'Dollars are net of refunds, from the member’s own contribution records. Ads are those that name the member, by committees Public First Action paid, on or after its first gift to the committee; the dollars are those ads, and the count is of the committees that paid for them.')+
    links([link('','The chamber of dots','textlink'),link('patterns','Money and actions','textlink'),link('network','Wider network','textlink')]));
}
const tiesSheets=sheet=>sheet('Records in full','One row per member per kind of record, both views of the chamber of dots.','records-in-full',tieRows(),tieCsv);
// The AI industry pages are drawn in industry.js; the blocks below stand on its tab Employees’ giving.
// The two published employee series have one rule and their own period.
// Each row stores two independent amounts in integer cents, with no ranking.
const twoCompaniesTable='two-companies-by-member';
function twoCompaniesCsv(r){
  const t=giving.twoCompanies,m=members.get(r.b);
  return {member_key:m.key,bioguide:m.id,member:m.name,chamber:m.chamber,state:m.state,party:m.party,
    anthropic_employee_usd:(r.anthropic/100).toFixed(2),nvidia_employee_usd:(r.nvidia/100).toFixed(2),
    gifts_from:t.since,filings_through:t.through,roster_date:t.roster,
    member_url:(briefData().base||'https://kevinnbass.github.io/frontier-ledger/')+mlink(m),source_url:t.links.study};
}
function twoCompaniesSection(){
  const t=giving.twoCompanies;
  const order={name:'Last name A–Z',anthropic:'Anthropic, high to low',nvidia:'Nvidia, high to low'};
  const sort=pick(order,query.sort,'name');
  const alpha=sorted(t.rows.filter(r=>personMatches(members.get(r.b),query.q)),r=>compareName(members.get(r.b)));
  const rows=sort==='name'?alpha:descending(alpha,r=>r[sort]),pager=pagination(rows.length,6);
  const head=sortable('Member','name','name','namecol')+th('Chamber','chambercol')+
    sortable('Anthropic employees','anthropic','name')+sortable('Nvidia employees','nvidia','name');
  const cell=(label,value)=>'<td class="moneycol" data-label="'+label+'" data-cents="'+value+'">'+cash(value)+'</td>';
  const body=pager.take(rows).map(r=>{
    const m=members.get(r.b);
    return '<tr '+rowLink(mlink(m))+'><th scope="row">'+oneName(m,subline(m))+'</th><td class="chambercol">'+esc(m.chamber)+'</td>'+
      cell('Anthropic employees',r.anthropic)+cell('Nvidia employees',r.nvidia)+'</tr>';
  }).join('');
  const clear=query.q?'<a class="textlink" data-stay href="'+esc(update({q:null,p:null}))+'">Clear search</a>':'';
  const source=(k,text)=>external(t.links[k],text,'textlink');
  return '<section id="'+twoCompaniesTable+'" class="employers-giving">'+
    band('Personal gifts linked to members of Congress',caption('Roster of '+longDate(t.roster)))+
    '<div class="em-pair"><p>People who listed Anthropic or Nvidia as their employer gave to campaigns, leadership PACs and joint fundraisers linked to these members.</p>'+
    '<p>The study applies the same rule to both groups. It counts gifts dated '+longDate(t.since)+' or later in filings received through '+longDate(t.through)+'.</p></div>'+
    note('Joint fundraisers can pass some of the money to other recipients. These figures count personal gifts to committees and exclude payments by companies and PACs. The figures alone cannot show where a member stands.')+
    filterbar([filter('Find a member, state or district'),select('sort','Sort by',order,sort)])+
    resultbar(rows.length,'of '+wordCount(t.rows.length,'member'),clear+exportButton(twoCompaniesTable,rows,twoCompaniesCsv))+
    (rows.length?table(head,body,'directory donors-grid')+pager.html:empty('No matching members','Try a different name, state or district.'))+
    note('On '+longDate(giving.foundHere.day)+' this site added '+cash(giving.foundHere.usd+giving.foundHere.moved)+' to the Anthropic column: seven small gifts and one share of a joint gift that the study does not count for a member. The Nvidia column was not searched for such gifts.')+
    note('A zero means no net amount is counted for that employer. Member profiles cover a longer period. Keep these figures separate from the ledger and other employer comparisons.')+
    '<details class="details"><summary>How the study counts joint gifts and amendments</summary><div>'+
    note('The study keeps gifts as first filed, even when an amendment later changes the record. It includes a member’s reported share of gifts to a shared joint committee.')+
    note('The Nvidia series can miss an employer withheld or misspelled in every filing. It omits '+esc(t.omitted)+' joint committees with no participants on file. For shared joint committees, the study publishes each member’s share without an itemized list of the gifts behind it.')+
    links([source('roster','Member roster'),source('check','Study checks'),empTable(twoCompaniesTable,'Column definitions')])+'</div></details>'+
    links([source('study','Methods and limits'),source('anthropic','Anthropic employee gifts'),source('nvidia','Nvidia employee gifts')])+'</section>';
}
// Company gifts to the 2025 inaugural committee: every line of the table, A to Z by company as tools/inaugural.py orders them; no total, ranking or bar.
function inaugSection(){
  const rows=inaugural.rows,kind=rows.filter(r=>r.inKind).length,back=rows.filter(r=>r.entry==='refund').length,firms=new Set(rows.map(r=>r.company)).size;
  const short=s=>inaugFiled(s).replace(/,?\s+(Inc\.?|Incorporated|Corporation|Corp\.?|LLC|LLP)$/i,'');
  const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
  const gap=inaugural.gap.map(short);
  const head=th('Company','namecol')+th('Name as filed')+th('Date')+th('Gift')+th('Amount','moneycol')+th('Filing');
  const body=rows.map(r=>`<tr data-inaugural="${esc(r.tran)}"><th scope="row" class="namecol">${esc(r.company)}</th><td data-label="Name as filed" class="reported">${esc(inaugFiled(r.name))}</td>
    <td data-label="Date" class="datecol">${date(r.date)}</td><td data-label="Gift">${r.entry==='refund'?'Refund':r.inKind?esc('In kind: '+r.desc.replace(/^IN-KIND:\s*/,'').toLowerCase()):'Cash'}</td>
    <td data-label="Amount" class="moneycol"><span data-usd="${r.amount}">${esc(inaugCash(r))}</span></td><td data-label="Filing">${external(r.url,'Line '+r.line)}</td></tr>`).join('');
  return `<section class="inaugural-gifts" id="inaugural-gifts">${band('Company gifts to the 2025 inaugural committee',caption(esc(wordCount(rows.length,'line')+' of '+wordCount(firms,'company','companies'))))}`+
    prose(`The ${esc(inaugCommittee.replace(/,\s*Inc\.$/,''))} reported these gifts from the companies themselves. This table excludes personal and PAC contributions. This table covers a separate selection of ${esc(wordCount(firms,'company','companies'))} in the inaugural filing. ${capital(numberWord(kind))} ${kind===1?'line is an in-kind gift':'lines are in-kind gifts'}, not cash. `+
      (back?`${capital(numberWord(back))} ${back===1?'line is a refund':'lines are refunds'}, shown as filed.`:'The report shows no refund to these companies.'))+
    table(head,body,'directory inaugural-table')+
    note(`Other companies in the filing, including ${esc(list(gap))}, fall outside this selection. See ${external(rows[0].url,'the committee’s report to the FEC')}, file ${esc(rows[0].file)}, the amendment received ${longDate(inaugural.received)}.`)+'</section>';
}
// Methodology: what the chamber of dots and the records in full count.
const sweepMethods=()=>[['sweep','The chamber of dots',prose(
  'The page Anthropic and its network draws one dot for each seat of '+longDate(studyDate)+', Democrats from the left, then independents, then Republicans, each party by state and name, in the rows of the Congress overview’s semicircle. A dot is divided by the kinds of record the member has; a member with none is a faint ring.',
  'Anthropic and its network: the four groups of the story series’ opening slide, which overlap. They are read from the story’s own per-member data in its current build, pinned with the site’s sources, and the build stops unless they give the counts that build prints. The site then joins its own gift records of Anthropic’s employees, AnthroPAC and its lobbyists, by the rule of the story’s own table: a member with such a gift counts among the campaign gifts, and a gift of employees or AnthroPAC is a record of the network’s own people; a lobbyist’s own gift alone is not. The story counts '+count(storyData?storyData.printed.any:0)+'; the joined count is '+count(storyData?storyData.joinedCounts.any:0)+'. Records in full marks each row the join adds or changes. The figure posted on X in '+longDate(storyData?storyData.posted.when:'')+' came from an earlier build; its table is kept and printed beside the current figure. Outside spending is by committees that took network money, from all their donors.',
  'Anthropic alone: money to the member’s committees from Anthropic’s employees, AnthroPAC or its lobbyists (net, as on the member page); ads that name the member, for or against, by committees Public First Action paid, on or after its first gift to the committee; bills the member sponsored or cosponsored that Anthropic’s lobbying reports name, and former staff who lobby for Anthropic; statements naming Anthropic and joint letters. Each is computed from the same data as the Money and actions page.',
  'Records in full gives one row per member per kind of record. A row opens the records where this site holds them; where it does not, the row says so and names where the group comes from. A record is not an allegation.')+links([link('','The chamber of dots','textlink'),link('kinds','Records in full','textlink')])]];

// Giving by employer (round 26, e26): three published entries of the gifts study (WG2, EM12, EM13), as tools/employers.py checks them.
// Every number below is read from data.giving.employers; the study's pictures are its own files, byte for byte (assets/study/).
const empData=()=>giving.employers;
const empUsd=(v,whole)=>{const c=Math.round(Number(v)*100),d=Math.floor(Math.abs(c)/100),r=Math.abs(c)%100;return (c<0?'-':'')+'$'+String(d).replace(/\B(?=(\d{3})+(?!\d))/g,',')+(whole?'':'.'+String(r).padStart(2,'0'));};
const empAll=()=>empData().byEmployer.filter(r=>r.category==='ALL');
// a figure the entry prints (the table giving-by-employer-facts): never typed here
const empFact=k=>{const r=empData().facts.find(f=>f.fact===k);if(!r)throw new Error('no fact '+k);return r.value;};
const empBlob=p=>'https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/'+empData().source[p].commit+'/'+empData().source[p].path;
const empPicture=(file,alt)=>{
  const url=esc(localAsset('study/'+file));
  return `<figure class="study-picture"><a href="${url}" target="_blank" rel="noopener"><img src="${url}" alt="${esc(alt)}" loading="lazy"></a><figcaption><a href="${url}" target="_blank" rel="noopener" class="textlink">Open full size</a> · ${external(empBlob('EM12/LIMITS.md'),'How to read the chart','textlink')}</figcaption></figure>`;
};
const empTable=(name,label)=>external(briefData().base+'data/tables/'+name+'.md',label,'textlink');
function employersSection(){
  const E=empData(),all=empAll(),first=all[0],second=all[1];
  const common=E.perDonor.filter(r=>r.basis==='second'),a=common.find(r=>r.company==='Anthropic'),pool=common.find(r=>r.company.startsWith('pooled'));
  const largest=all.slice(0,3).map(r=>`<li class="rank-row"><span class="rank-label">${esc(r.employer)}</span>${barMark(Number(r.counted_once_usd),Number(first.counted_once_usd),esc(empUsd(r.counted_once_usd)))}</li>`).join('');
  const fact=k=>esc(empFact(k));
  return `<section class="employers-giving" id="giving-by-employer">${band('Giving by employer',caption(esc(wordCount(all.length,'employer'))))}
    <div class="em-pair">
      <div><h3>Personal gifts in federal filings</h3>
        <p>Donors linked to ${esc(first.employer)} gave the most, followed by those linked to ${esc(second.employer)}. The study matched company names in the employer or occupation field. It counted gifts dated ${fact('period_from')} or later in filings received through ${fact('filings_received_to')}.</p>
        <p>${link('analysis/giving-by-employer','See all '+numberWord(all.length)+' employers and the original chart','textlink')}</p>
      </div>
      <div><ol class="rank-rows em-bars" style="--v:16ch" aria-label="Highest totals after matched refunds">${largest}</ol>
        ${caption('Personal contributions after matched refunds. These amounts exclude corporate gifts.')}
      </div>
    </div>
    <p class="em-detail">The order turns on ${esc(numberWord(Number(empFact('first_two_lines_count'))))} receipts for ${esc(empUsd(empFact('first_two_lines_amount')))} each from ${fact('first_two_lines_giver')}. The study counts both as filed. Counting one would put the ${esc(first.employer)} group below the ${esc(second.employer)} group. ${external(empBlob('WG2/tables/largest_lines.tsv'),'Largest gifts','textlink')}</p>
    ${note('A gift that two reports list under different employers counts once here. The study counts it under both. These sums also leave out other gifts the study counted twice, and refunds it missed, and add back refunds it took off twice. Names, refunds and duplicate records can still affect the totals. The separate Anthropic ledger treats some amendments and refunds differently. '+external(empBlob('WG2/LIMITS.md')+'#L62-L71','How the study reconciled the counts','textlink')+' · '+empTable('giving-by-employer','Gifts by category and employer')+' · '+empTable('giving-by-employer-facts','Sources for the figures'))}
    ${band('Average gift total per donor',caption(esc(wordCount(common.length-1,'employer'))))}
    <div class="em-pair">
      <div><h3>Gifts to committees tied to members of Congress</h3>
        <p>For donors who listed Anthropic, the average was <strong>${esc(empUsd(a.average_usd))}</strong>. Across the other ${esc(numberWord(common.length-2))} employers combined it was <strong>${esc(empUsd(pool.average_usd))}</strong>. A few large gifts can raise the average.</p>
      </div>
      <div><dl class="em-values">
        <div><dt>Anthropic</dt><dd>${esc(a.donors.toLocaleString('en-US'))} donor names</dd><dd>Median ${esc(empUsd(a.median_usd))}</dd></div>
        <div><dt>Other employers combined</dt><dd>${esc(pool.donors.toLocaleString('en-US'))} donor names</dd><dd>Median ${esc(empUsd(pool.median_usd))}</dd></div>
      </dl></div>
    </div>
    <p class="em-detail">The study counted gifts dated ${fact('em13_period_from')} or later that filers itemized. It included campaign committees, leadership PACs and joint fundraisers tied to the ${fact('em13_members')} members serving on ${fact('em13_roster')}. The ${fact('em13_archive')} archive includes conduit reports through ${fact('em13_conduit')}. Other committees’ cutoff dates vary.</p>
    ${note('The comparison applies the same filing corrections across employers. Employer matching and refund checks varied. A name counts once per employer when its net total is positive. Shared names can merge people, and spelling differences can split them. '+empTable('average-per-donor','Download definitions and both published calculations')+' · '+external(empBlob('EM13/LIMITS.md'),'How the study counts donors','textlink'))}
    </section>`;
}
// A picture of the study drawn anew from the entry's own tables (tools/figures.py, data/study.js); the published picture stays one link away.
const empDrawn=(id,fact)=>{const h=(data.study||{})[id];
  return h?h.replace('</p></figcaption>',` · <a href="${esc(localAsset('study/'+id+'.png'))}" target="_blank" rel="noopener" class="textlink">The picture as published</a> · ${external(empBlob('EM12/LIMITS.md'),'How to read the chart','textlink')}</p></figcaption>`):empPicture(id+'.png',fact);};
// The two charts of the study, on the AI industry overview
function industryCharts(){
  const E=empData(),fact=k=>esc(empFact(k));
  const m=E.byMonth,sum=(side)=>m.filter(r=>r.side===side).reduce((a,r)=>a+Math.round(Number(r.dollars_usd)*100),0)/100;
  const lastQuarter=m.filter(r=>r.picture_row==='r3').map(r=>r.period).sort().at(-1);
  return `<section class="employers-giving" id="industry-charts">${band('Personal giving and company lobbying')}
    <div class="em-pair em-figures">
      ${empDrawn('em12-money-by-month',empFact('em12_headline'))}
      <div><h3>Where the money went</h3>
      <p>The first chart compares people who listed Anthropic with those who listed Google, Microsoft, Goldman Sachs or Amazon. It uses the earlier ${link('analysis/employers','five-employer study','textlink')} for gifts to committees tied to members of Congress. ${fact('em12_last_months_note')}.</p>
      <p>The next set of bars tracks personal gifts to super PACs through ${fact('em12_pac_end')}. It excludes hybrid PACs.</p>
      <p>The bottom chart shows each company’s own quarterly lobbying expenses through ${esc(lastQuarter)}. Microsoft used a different reporting method. The charts exclude the companies’ own PAC gifts. Each measures a separate kind of spending.</p>
      </div>
    </div>
    <div class="em-pair em-figures">
      ${empDrawn('em12-public-first',empFact('em12_headline_b'))}
      <div><h3>Public First Action and Public First</h3>
      <p>Anthropic announced ${esc(empUsd(sum('announced')))} for the nonprofit Public First Action. Anthropic said both gifts were restricted to public education and policy. The outlined bars mark announcements. The filings here do not establish the payment dates or trace those funds to a candidate or super PAC.</p>
      <p>The solid bars show ${esc(empUsd(sum('filed')))} in personal gifts that the super PAC Public First reported from people listing Anthropic as their employer. Those receipts already appear in the super PAC total above.</p>
      <p>${empTable('money-by-month','Chart data by month and quarter')}</p></div>
    </div></section>`;
}
const employersSheets=sheet=>band('Giving by employer')+
  sheet('Giving by employer','Personal federal giving grouped by company across '+empAll().length+' employers, after matched refunds.','giving-by-employer',empData().byEmployer)+
  sheet('Sources for the employer figures','The figures the site uses from the published study and where each appears.','giving-by-employer-facts',empData().facts)+
  sheet('Money by month','Separate series for gifts to committees tied to members, gifts to super PACs, lobbying, Public First and Public First Action. The personal gifts to Public First are included in the super PAC series.','money-by-month',empData().byMonth)+
  sheet('Average per donor','Gifts, donor counts, means and medians by employer. The main series uses mixed filing corrections. The second applies the same correction rule to every employer.','average-per-donor',empData().perDonor)+
  sheet('Gifts from Anthropic and Nvidia employees by member','Personal gifts to member-linked committees under one rule for both groups. Gifts from '+longDate(giving.twoCompanies.since)+' in filings received through '+longDate(giving.twoCompanies.through)+'. Keep separate from other comparisons.',twoCompaniesTable,giving.twoCompanies.rows,twoCompaniesCsv);
