'use strict';
// Inside an AI law: #/inside (the list) and #/inside/<key>?v=<print> (one law, version by version, with a slider). This file and its data load only when one of these pages
// opens (parts in app.js); a law's versions lie in data/inside/<key>.js. Everything here is counted by one rule (NOTE below), made by tools/inside57.py.
const insideLaw=(()=>{
  const LOOK='.il-say{font:480 clamp(25px,2.9vw,38px)/1.12 var(--serif);letter-spacing:-.025em;margin:22px 0 6px;max-width:24em;text-wrap:pretty}.il-say b{font-weight:600;color:var(--accent);font-variant-numeric:lining-nums}.il-also{font-size:16px;line-height:1.5;color:var(--body);max-width:44em}.il-chart{margin-top:26px;border-top:1px solid var(--ink);padding-top:12px}.il-chart h2{font:600 15px/1.35 var(--sans)}.il-cols{display:flex;align-items:flex-end;gap:clamp(4px,1vw,14px);height:190px;margin-top:12px}.il-col{flex:1 1 0;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;gap:1px;padding:0;border:0;background:none;cursor:pointer;border-radius:3px 3px 0 0;opacity:.5}.il-col i{display:block;background:var(--il);min-height:0}.il-col:hover{opacity:.85}.il-col[aria-pressed=true]{opacity:1}.il-days{display:flex;gap:clamp(4px,1vw,14px);margin-top:6px}.il-days span{flex:1 1 0;min-width:0;font-size:12px;line-height:1.25;text-align:center;color:var(--muted)}.il-days .on{color:var(--ink);font-weight:600}.il-key{display:flex;flex-wrap:wrap;gap:4px 20px;margin-top:12px;font-size:14px;color:var(--muted)}.il-key span{display:inline-flex;align-items:center;gap:7px}.il-key i{display:block;width:14px;height:14px;background:var(--il)}.il-key .il-ramp{width:54px;background:linear-gradient(90deg,#f3bfa4,#cf4d2b 60%,#8d2f16)}.il-rail{position:sticky;top:var(--il-top,0);z-index:4;background:var(--paper);margin-top:26px;padding:10px 0 12px;border-block:1px solid var(--ink)}.il-rail>div{display:flex;align-items:center;gap:12px}.il-rail p{flex:1 1 auto;min-width:0;font-size:15px;line-height:1.35}.il-rail p b{font-weight:600}.il-rail p span{color:var(--muted)}.il-rail .btn{min-width:46px;justify-content:center}.il-rail input{display:block;width:100%;height:30px;margin:6px 0 0;accent-color:var(--orange);cursor:pointer}.il-body{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:clamp(26px,4vw,58px);align-items:start;margin-top:22px}.il-side{position:sticky;top:calc(var(--il-top,0px) + 118px);font-size:15px;line-height:1.5}.il-side h2{font:520 24px/1.15 var(--serif);letter-spacing:-.02em;margin-bottom:8px}.il-side p{margin-top:8px;color:var(--body)}.il-side .btn{margin-top:10px;width:100%;justify-content:center}.il-text{min-width:0}.il-p{display:grid;grid-template-columns:112px minmax(0,1fr);gap:0 14px}.il-p>small{font-size:12px;line-height:1.35;color:var(--muted);padding-top:7px;overflow-wrap:anywhere}.il-p>p{border-left:3px solid var(--il,var(--line));padding:3px 0 9px 14px;font:400 18px/1.5 var(--serif);overflow-wrap:anywhere;max-width:44em}.il-p del{color:#58656b;text-decoration-thickness:1px}.il-p ins{text-decoration:underline;text-decoration-color:var(--orange);text-decoration-thickness:2px;text-underline-offset:3px}.il-p mark,.il-key mark{background:#fbe3b6;color:inherit;padding:0 1px}.il-p.at>p{background:#f6f2e6}.il-cut,.il-front{margin:4px 0 10px 126px;font-size:14px}.il-cut summary,.il-front summary{cursor:pointer;color:var(--accent);font-weight:550;padding:5px 0}.il-cut p{font:400 17px/1.5 var(--serif);color:#58656b;border-left:3px dotted #8b979b;padding:2px 0 7px 14px;max-width:44em;overflow-wrap:anywhere}.il-front,.il-fold{margin-left:0}.il-fold>summary{cursor:pointer;color:var(--muted);font-size:14px;font-weight:550;padding:9px 0 9px 126px;border-block:1px solid var(--faint)}.il-front p{font:400 16px/1.5 var(--serif);color:var(--muted);margin-top:6px;overflow-wrap:anywhere}.il-notes{margin-top:44px;border-top:1px solid var(--ink);padding-top:16px;max-width:52em}.il-notes li{margin:0 0 8px;font-size:15px;line-height:1.5;color:var(--body)}.il-notes ul{padding-left:19px;margin-top:10px}.il-laws{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 clamp(28px,4vw,56px);margin-top:12px}.il-law{display:block;padding:12px 0 14px;border-top:1px solid var(--line);min-width:0}.il-law strong{font:530 20px/1.2 var(--serif);letter-spacing:-.02em}.il-law small{display:block;font-size:14px;line-height:1.4;color:var(--muted);margin-top:3px;overflow-wrap:anywhere}.il-law:hover strong{color:var(--accent)}.il-bar{display:flex;height:8px;margin:8px 0 5px;background:#eac3ad;max-width:460px}.il-bar i{display:block;background:#33505f}@media(max-width:900px){.il-body{grid-template-columns:minmax(0,1fr)}.il-side{position:static;order:-1}.il-laws{grid-template-columns:minmax(0,1fr)}}@media(max-width:730px){.il-p{grid-template-columns:minmax(0,1fr)}.il-p>small{padding:8px 0 0 17px}.il-cut{margin-left:0}.il-fold>summary{padding-left:17px}.il-cols{height:140px}.il-days span:not(.on):not(:first-child):not(:last-child){visibility:hidden}.il-days span{white-space:nowrap;display:flex;justify-content:center}.il-days span:first-child{justify-content:flex-start}.il-days span:last-child{justify-content:flex-end}.il-days span:nth-last-child(2),.il-days span:nth-child(2){visibility:hidden}.il-p>p{font-size:17px}}@media print{.il-rail{position:static}}';
  // the words the count looks for (tools/inside57.py holds the same list; test_inside57.py compares the two)
  const TERMS=/artificial intelligence|artificially intelligent|\bA\.?I\.?(?=\W|$)|machine[- ]learning|generative|algorithm(?:s|ic|ically)?\b|automated decision|automated[- ]decision|chatbots?\b|deep ?fakes?\b|synthetic (?:media|content|performer)|(?:facial|face) recognition|(?:frontier|foundation|covered|large language|language) models?\b|neural network|digital(?:ly)? (?:replica|altered|manipulated)|computer[- ]generated/gi;
  const list=()=>window.LEDGER.insidelist||[], laws=()=>window.LEDGER.inside||{}, has=key=>list().some(r=>r[0]===key), pathOf=key=>'inside/'+key;
  if(document.head){const el=document.createElement('style');el.textContent=LOOK;document.head.append(el);}
  const FIRST='#33505f';
  // the first draft in dark blue; every later layer in orange, the later the darker
  const tone=(h,last)=>{if(h<=0)return FIRST;const t=last<2?1:(h-1)/(last-1),mix=(a,b)=>Math.round(a+(b-a)*t);return t<=.6?`rgb(${[[243,207],[191,77],[164,43]].map(([a,b])=>Math.round(a+(b-a)*t/.6)).join()})`:`rgb(${[[207,141],[77,47],[43,22]].map(([a,b])=>Math.round(a+(b-a)*(t-.6)/.4)).join()})`;};
  const nOf=(n,m)=>`<b>${count(n)} of ${count(m)}</b>`;
  const pas=n=>wordCount(n,'passage');
  let law=null,at=0;
  const lastOf=()=>law.prints.length-1;
  const offline=()=>!!window.ledgerFiles;   // the one-file edition holds the list, not the laws
  function need(key){
    if(offline()||!key||!has(key)||laws()[key])return null;
    return ()=>new Promise((ok,no)=>{const el=document.createElement('script');el.src='./data/inside/'+key+'.js';el.onload=()=>laws()[key]?ok():no(new Error('empty'));el.onerror=()=>{el.remove();no(new Error('Could not load the versions of this law'));};document.head.append(el);});
  }
  const NOTE=()=>[
    'A passage is a sentence or a numbered part of the bill’s own text with five words or more. It counts as standing in an earlier version when at least half of its runs of five words in a row stand there. For that count, bare numbers and list letters are left out. A line that only says which section of the law is changed counts only when the same section was named there. A passage rewritten more heavily than that counts as new, even when the idea is old.',
    'A bill also prints the older law that it changes. Those lines count too, so a passage can be older than the bill itself.',
    'Some first drafts are only a few lines that say what the bill is for. Then nearly the whole law came in later.',
    'The same text can fall into a few more or fewer passages in two versions, because states set their texts differently.',
    'Word for word means that the words and numbers of a passage stand there in one unbroken stretch. Only the letter or number in front of a part may differ.',
    'Orange underlines mark words and numbers, such as a new deadline, that do not stand in the passage it comes from. Words the state prints as crossed out are shown crossed out and count for nothing. California’s texts are shown without the words it crossed out.',
    'Yellow marks words for AI and its uses. The search can miss some.',
    'The first draft is the first version held here. Versions of the whole bill are compared; an amendment on its own paper appears with the next version. A veto of single parts does not show.',
    'The record shows when words came in. It does not show who asked for them.',
    'The text was taken from the state’s files by a program. The state’s own version is the one that counts.'];
  const rule=()=>`These are the ${count(list().length)} state laws on this site’s list of AI laws that are not large acts on many subjects, such as budgets, have at least four dated versions of the whole bill, end with a version marked as the enacted text, and name AI in at least five passages of it.`;
  // ---------- the list ----------
  function listPage(){
    setTitle('Inside an AI law');
    const all=[...list()].sort((a,b)=>a[1]===b[1]?a[8]/a[7]-b[8]/b[7]:a[1]<b[1]?-1:1);
    const none=all.filter(r=>r[11]===0).length,most=all.filter(r=>r[8]*2>r[7]).length;
    const row=r=>anchor(href(pathOf(r[0])),`<strong>${esc(r[1]+' '+r[2])}</strong><small>${esc(clip(r[3],110))}</small><span class="il-bar" aria-hidden="true"><i style="width:${(100*r[8]/r[7]).toFixed(1)}%"></i></span><small>${count(r[8])} of ${pas(r[7])} stood in the first draft · ${wordCount(r[4],'version')}, ${date(r[5])} to ${date(r[6])}</small>`,'il-law');
    return container(headline('State bills','Inside an AI law','Slide through the versions of a bill, from the first draft to the law, and see which words were there from the start and which came in later.',[link(pathOf('ca-20252026-SB53'),'Open California’s SB 53','btn primary')])+
      `<p class="il-say"><b>In ${count(none)} of ${count(all.length)}</b> laws, no passage that names AI stood in the first draft.</p><p class="il-also">In ${count(most)}, more than half of the whole text did, older law that the bill reprints included. The bars show the share of each law that stood in the first draft.</p>`+
      band('The laws, by state',`<span class="briefs-count">${wordCount(all.length,'law')}</span>`)+`<div class="il-laws">${all.map(row).join('')}</div>`+notes(true));
  }
  const notes=whole=>`<section class="il-notes"><h2>How this is counted</h2><ul>${(whole?[rule()]:[]).concat(NOTE()).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="note">${link('analysis/ai-laws-words-that-came-later','A wider count of AI laws','textlink')} compares only the sentences on AI, word for word.</p></section>`;
  // ---------- one law ----------
  function words(p,plain){
    return p[0].map(x=>{const [t,k]=typeof x==='string'?[x,0]:x;if(k===1)return plain?'':`<del>${esc(t)}</del>`;const h=plain?esc(t):marked(t);return k===2&&!plain?`<ins>${h}</ins>`:h;}).join('');
  }
  function marked(t){let out='',i=0;for(const m of t.matchAll(TERMS)){out+=esc(t.slice(i,m.index))+`<mark>${esc(m[0])}</mark>`;i=m.index+m[0].length;}return out+esc(t.slice(i));}
  const nameOf=i=>`version ${i+1}, ${date(law.prints[i].day)}`;
  const origin=p=>p[1]<0?'':p[1]===0?(p[2]===0?'First draft':'First draft, reworded'):`Came in with ${nameOf(p[1])}`;
  function textOf(i){
    const v=law.prints[i],seq=law.seq[i],last=lastOf(),cuts={};let was=null,html='';
    for(const [a,q] of v.cuts)(cuts[a]=cuts[a]||[]).push(q);
    const cut=j=>cuts[j]?`<details class="il-cut"><summary>${cuts[j].length===1?'1 passage was':count(cuts[j].length)+' passages were'} cut here</summary>${cuts[j].map(q=>`<p>${words(law.p[q],true)}</p>`).join('')}</details>`:'';
    if(v.head)html+=`<details class="il-front"><summary>What stands before the bill’s own text: number, sponsors, summary (not counted)</summary>${seq.slice(0,v.head).map(q=>`<p>${words(law.p[q],true)}</p>`).join('')}</details>`;
    html+=cut(v.head-1);if(v.head>0)html+=cut(-1);
    // a very long law: runs of passages that do not name AI are folded
    const long=v.tail-v.head>300,quiet=j=>j<v.tail&&!law.p[seq[j]][3];let shut=0;
    for(let j=v.head;j<v.tail;j++){
      const p=law.p[seq[j]],o=origin(p);
      if(long&&!shut&&quiet(j)){let e=j;while(quiet(e))e++;if(e-j>=10){shut=e;was=null;html+=`<details class="il-fold"><summary>${count(e-j)} passages that do not name AI</summary>`;}}
      const say=o&&o!==was;if(o)was=o;
      html+=`<div class="il-p" data-p="${seq[j]}"${p[1]<0?'':` data-o="${p[1]}" style="--il:${tone(p[1],last)}"`}${p[3]?' data-ai':''}><small>${say?esc(o):''}</small><p>${words(p)}</p></div>`+cut(j);
      if(shut===j+1){html+='</details>';shut=0;was=null;}
    }
    if(v.tail<seq.length)html+=`<details class="il-front"><summary>What stands after the bill’s own text: signatures, statements (not counted)</summary>${seq.slice(v.tail).map(q=>`<p>${words(law.p[q],true)}</p>`).join('')}</details>`;
    return html;
  }
  function sayOf(i){
    const v=law.prints[i],n0=law.prints[0].n;
    if(!i)return `<b>The first draft</b> has ${pas(v.n)}${v.ai?`, ${count(v.ai)} of them naming AI`:', and none of them names AI'}.`;
    const of=`passages of ${i===lastOf()?'the law':'this version'} stood in the first draft.`;
    return v.first?`${nOf(v.first,v.n)} ${of}`:`<b>None</b> of the ${count(v.n)} ${of}`;
  }
  function alsoOf(i){
    const v=law.prints[i],n0=law.prints[0].n;
    if(!i)return 'Move the slider to see what the bill became.';
    return `${!v.first?'':v.exact===v.first?(v.first===1?'It':'All of them')+' stood there word for word. ':(v.exact?count(v.exact):'None')+' stood there word for word. '} ${v.ai?`Of the ${pas(v.ai)} that name${v.ai===1?'s':''} AI, ${v.aif?count(v.aif):'none'} stood in the first draft.`:'No passage of this version names AI.'} ${n0<=3?`The first draft was ${n0===1?'a single passage':'only '+count(n0)+' passages'} long.`:`The first draft had ${pas(n0)}.`}`;
  }
  function sideOf(i){
    const v=law.prints[i];
    return `<h2>${esc(v.label)}</h2><p>${longDate(v.day)}</p>${v.step?`<p class="note">The state’s record: “${esc(v.step)}”</p>`:''}${i?`<p>${v.new?pas(v.new)+' came in':'Nothing came in'} with this version and ${v.cut?count(v.cut)+(v.cut===1?' was':' were')+' cut':'nothing was cut'}.</p>`:''}
      ${v.new&&i?'<button type="button" class="btn subtle" data-inside="new">Next passage that came in</button>':''}${v.ai?'<button type="button" class="btn subtle" data-inside="ai">Next passage that names AI</button>':''}
      <p>${external(v.url,law.state==='California'?'The bill at the Legislature':'The state’s own version','textlink')}</p>${i===lastOf()&&law.signed?`<p>${external(law.signed[1],'The signed copy','textlink')}, ${date(law.signed[0])}</p>`:''}`;
  }
  function chart(){
    const last=lastOf(),size=v=>v.words.reduce((a,b)=>a+b,0),top=Math.max(...law.prints.map(size));
    return `<section class="il-chart" aria-labelledby="il-made"><h2 id="il-made">What each version is made of, by words</h2><div class="il-cols">${law.prints.map((v,i)=>`<button type="button" class="il-col" data-print="${i}" aria-pressed="false" aria-label="Version ${i+1}, ${esc(v.label)}, ${date(v.day)}: ${count(size(v))} words, ${count(v.words[0])} of them in passages from the first draft" title="${esc(v.label)}, ${date(v.day)}">${v.words.map((n,h)=>n?`<i style="--il:${tone(h,last)};height:${(100*n/top).toFixed(2)}%"></i>`:'').reverse().join('')}</button>`).join('')}</div><div class="il-days" aria-hidden="true">${law.prints.map(v=>`<span>${date(v.day)}</span>`).join('')}</div>
      <div class="il-key"><span><i style="--il:${FIRST}"></i>Stood in the first draft</span><span><i class="il-ramp"></i>Came in later, the darker the later</span><span><ins style="text-decoration-color:var(--orange);text-decoration-thickness:2px;text-underline-offset:3px">word</ins>New wording</span><span><mark>AI</mark>Words for AI</span></div></section>`;
  }
  function lawPage(key){
    if(offline()&&has(key))return container(empty('This law is on the website','This one-file edition holds the list of the laws and, on the Data page, the counts of each version.',external('https://kevinnbass.github.io/frontier-ledger/#/'+pathOf(key),'Open the website','btn primary')+' '+link('inside','All laws','btn subtle'),'h1'));
    law=laws()[key];if(!law)return missing('page','inside');
    const n=Number(query.v),last=lastOf();at=query.v&&Number.isInteger(n)&&n>=1&&n<=last+1?n-1:last;
    setTitle(law.state+' '+law.bill+', version by version');
    return container(bread([['inside','Inside an AI law'],[null,law.state+' '+law.bill]])+headline(law.state,law.bill+', version by version',esc(clip(law.title,230)),[link('bill-text/'+key,'Its sentences on AI','btn subtle')].filter(()=>wordsLink(key)))+
      `<p class="il-say" id="il-say">${sayOf(at)}</p><p class="il-also" id="il-also">${alsoOf(at)}</p>`+chart()+
      `<div class="il-rail"><div><p id="il-where" aria-live="polite"></p><button type="button" class="btn subtle" data-step="-1" aria-label="Earlier version">←</button><button type="button" class="btn subtle" data-step="1" aria-label="Later version">→</button></div><input type="range" id="il-range" min="1" max="${last+1}" value="${at+1}" aria-label="Version of the bill"></div>
      <div class="il-body"><div class="il-text" id="il-text" aria-label="Text of the version">${textOf(at)}</div><aside class="il-side" id="il-side">${sideOf(at)}</aside></div>`+notes(),'inside-law');
  }
  function paint(i,keep=true){
    const box=$('#il-text');if(!box)return;
    // the reader's place: the first passage on screen that also stands in the other version stays where it is
    const top=($('.il-rail')?.getBoundingClientRect().bottom||0),seen=keep&&box.getBoundingClientRect().top<top?$$('.il-p',box).map(x=>[x.dataset.p,x.getBoundingClientRect()]).filter(([,r])=>r.height&&r.bottom>top&&r.top<innerHeight*2):[];
    at=i;const v=law.prints[i];
    box.innerHTML=textOf(i);$('#il-say').innerHTML=sayOf(i);$('#il-also').textContent='';$('#il-also').innerHTML=alsoOf(i);$('#il-side').innerHTML=sideOf(i);
    marks();
    for(const [p,r] of seen){const x=$(`.il-p[data-p="${p}"]`,box);if(x){scrollBy(0,x.getBoundingClientRect().top-r.top);break;}}
    history.replaceState(history.state,'',href(pathOf(law.key),i===lastOf()?{}:{v:i+1}));
  }
  function marks(){
    const v=law.prints[at],last=lastOf(),range=$('#il-range');
    $('#il-where').innerHTML=`<b>Version ${at+1} of ${last+1}</b> · ${esc(v.label)} <span>${date(v.day)}</span>`;
    range.value=at+1;range.setAttribute('aria-valuetext',`Version ${at+1}, ${v.label}, ${date(v.day)}`);
    $$('.il-col').forEach((x,i)=>x.setAttribute('aria-pressed',i===at));$$('.il-days span').forEach((x,i)=>x.classList.toggle('on',i===at));
    $$('[data-step]').forEach(x=>{x.disabled=at+ +x.dataset.step<0||at+ +x.dataset.step>last;});
  }
  function next(kind){
    const rail=$('.il-rail').getBoundingClientRect().bottom,on=$$('#il-text .il-p').filter(x=>kind==='ai'?x.dataset.ai!==undefined:+x.dataset.o===at),was=on.findIndex(x=>x.classList.contains('at'));
    if(!on.length)return;
    const go=on[was>=0&&on[was].getBoundingClientRect().bottom>rail-1?(was+1)%on.length:Math.max(0,on.findIndex(x=>x.getBoundingClientRect().top>rail+4))];
    $$('.il-p.at').forEach(x=>x.classList.remove('at'));go.classList.add('at');const fold=go.closest('details');if(fold)fold.open=true;scrollBy(0,go.getBoundingClientRect().top-rail-24);
  }
  function after(){
    if(!law||!$('#il-range'))return;
    document.documentElement.style.setProperty('--il-top',(getComputedStyle($('#header')).position==='sticky'?$('#header').offsetHeight:0)+'px');marks();
    $('#il-range').addEventListener('input',e=>paint(+e.target.value-1));
    main.querySelector('.inside-law').addEventListener('click',e=>{
      const c=e.target.closest('[data-print]'),s=e.target.closest('[data-step]'),n=e.target.closest('[data-inside]');
      if(c)paint(+c.dataset.print);else if(s){const i=at+ +s.dataset.step;if(i>=0&&i<=lastOf())paint(i);}else if(n)next(n.dataset.inside);
    });
  }
  return {page:()=>param?lawPage(param):listPage(),need,after,has,pathOf,TERMS};
})();
