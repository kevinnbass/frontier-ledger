'use strict';
// The words of AI bills, sentence by sentence: #/bill-text (search and three lists) and #/bill-text/<key> (one bill). This file and its data load
// only when one of these pages opens (parts in app.js). A bill lies in one packed file with its neighbors; the word index lies in parts.
const billText=(()=>{
  const store={}, waiting=new Map();
  // The look of these pages comes with this file, so no other page loads it
  const LOOK='.bt-search{display:flex;gap:10px;margin:26px 0 8px;max-width:790px}.bt-search .filter-search{flex:1 1 auto;min-height:54px}.bt-search input{font-size:17px!important;height:52px!important;padding-left:43px!important}.bt-search .btn{min-height:54px}.bt-doors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 36px;margin-top:40px;border-top:1px solid var(--ink)}.bt-door{display:block;padding:20px 0 24px;border-bottom:1px solid var(--line)}.bt-door b{display:block;font:500 52px/1 var(--serif);letter-spacing:-.04em;color:var(--orange);font-variant-numeric:lining-nums}.bt-door strong{display:block;margin:10px 0 6px;font-size:17px;line-height:1.35}.bt-door span{display:block;font-size:15px;line-height:1.5;color:var(--muted)}.bt-door:hover strong{color:var(--accent)}#bt-results section{margin-top:34px}#bt-results .band h2{font-size:27px}.bt-hit{padding:14px 0;border-bottom:1px solid var(--line);max-width:860px}.bt-hit a{display:block;overflow-wrap:anywhere}.bt-hit a:hover strong{color:var(--accent)}.bt-hit small{display:block;margin-top:3px;font-size:14px;color:var(--muted)}.bt-quote{margin-top:8px;padding-left:14px;border-left:2px solid var(--line);font:400 17px/1.5 var(--serif);overflow-wrap:anywhere}.bt-quote small{display:inline;font-family:var(--sans)}mark{background:#fbe3b6;color:inherit;padding:0 1px}.bt-prints{list-style:none;margin:14px 0 0;padding:0;border-top:1px solid var(--ink);max-width:860px}.bt-prints li{position:relative;display:grid;grid-template-columns:190px minmax(0,1fr);gap:4px 22px;padding:11px 0 11px 28px;border-bottom:1px solid var(--faint)}.bt-prints li:before{content:"";position:absolute;left:6px;top:0;bottom:0;width:1px;background:var(--line)}.bt-prints li:first-child:before{top:18px}.bt-prints li:last-child:before{bottom:auto;height:18px}.bt-dot{position:absolute;left:1px;top:15px;width:11px;height:11px;border-radius:50%;background:var(--paper);border:2px solid #506772}.bt-prints .last .bt-dot{background:#506772}.bt-when b,.bt-when span{display:block;font-size:15px;line-height:1.4}.bt-when span{color:var(--muted)}.bt-what{font-size:15px;line-height:1.45;min-width:0;overflow-wrap:anywhere}.bt-what small{display:block;font-size:14px;color:var(--muted)}.bt-what small a.textlink{color:var(--muted);font-weight:450}.bt-bar{display:flex;gap:2px;height:7px;margin:5px 0 4px;max-width:420px}.bt-bar i{display:block;min-width:0;height:7px}.bt-bar .in{background:var(--orange)}.bt-bar .ch{background:repeating-linear-gradient(135deg,var(--orange) 0 2px,var(--paper) 2px 5px)}.bt-bar .out{background:#a9b3b6}.bt-bar .back{background:#506772}.bt-start{margin-top:34px}.bt-start ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 36px}.bt-start li a{display:block;height:100%;padding:12px 0;border-bottom:1px solid var(--line);overflow-wrap:anywhere}.bt-start small{display:block;margin-top:3px;font-size:14px;color:var(--muted)}.bt-start a:hover strong{color:var(--accent)}.bt-key{display:flex;flex-wrap:wrap;gap:4px 20px;margin-top:10px;font-size:14px;color:var(--muted)}.bt-key span{display:inline-flex;align-items:center;gap:7px}.bt-key .bt-bar{width:22px;margin:0}.bt-key .bt-bar i{width:22px}.bt-asks{list-style:none;margin:8px 0 0;padding:0;border-top:1px solid var(--line);max-width:860px}.bt-asks li{padding:12px 0;border-bottom:1px solid var(--line)}.bt-asks .external,.bt-travel .external{font-size:15px;display:inline}.bt-small{font-size:14px;line-height:1.5;color:var(--muted)}.bt-small button.textlink{font-size:14px}.bt-text{margin-top:14px;border-top:1px solid var(--ink)}.bt-s{display:grid;grid-template-columns:190px minmax(0,1fr);gap:4px 22px;padding:14px 0}.bt-mark{font-size:14px;line-height:1.4;color:var(--muted);border-top:2px solid var(--line);padding-top:5px;align-self:start}.bt-mark span{display:block}.bt-mark b{color:var(--ink);font-weight:570}.bt-s.new .bt-mark{border-top-color:var(--orange)}.bt-s.changed .bt-mark{border-top:2px dashed var(--orange)}.bt-words{font:400 19px/1.55 var(--serif);max-width:720px;overflow-wrap:anywhere;color:var(--ink)}.bt-near{margin-left:212px;max-width:720px;padding:4px 0;font:400 17px/1.5 var(--serif);color:var(--muted);overflow-wrap:anywhere}.bt-gap{margin-left:212px;color:var(--muted)}.bt-links{list-style:none;margin:6px 0 0;padding:0;font-size:14px;line-height:1.5;color:var(--muted)}.bt-links .external{display:inline}.bt-change{margin-top:6px;font-size:14px;max-width:720px}.bt-change summary{color:var(--accent);font-weight:550;padding:3px 0}.bt-change p{margin-top:8px;font:400 17px/1.55 var(--serif);overflow-wrap:anywhere}.bt-change p.bt-small{font:400 14px/1.5 var(--sans)}.bt-change p strong{font:600 13px/1.5 var(--sans);margin-right:6px}.bt-change del{color:#58656b;text-decoration:line-through;text-decoration-thickness:2px;background:#ecebe4}.bt-change ins{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px;background:#fbe6de}.bt-bill .page-intro h1{font-size:clamp(32px,3.5vw,46px)}.bt-one .bt-s{grid-template-columns:minmax(0,1fr)}.bt-one .bt-mark{display:none}.bt-one :is(.bt-near,.bt-gap){margin-left:0}.details ul.bt-links{padding:0;font-size:14px;line-height:1.5}.bt-gone .bt-words{color:var(--body)}.bt-found{background:#f6f2e6}.bt-from{margin:14px 0 0;font-size:16px}.bt-from .textlink{font-size:16px}.bt-travel{margin-top:18px;border-top:1px solid var(--ink)}.bt-travel article{padding:18px 0;border-bottom:1px solid var(--line);max-width:860px}.bt-travel .details{border:0;margin:4px 0 0}.bt-travel .details summary{padding:4px 24px 4px 0;display:inline-block;font-size:14px;color:var(--accent)}.bt-travel .details summary:after{right:4px;font-size:18px}.bt-travel article>p+p{margin-top:6px}.bt-asks .external svg,.bt-links .external svg,.bt-travel .external svg{margin-left:3px}.bt-members .textlink{display:inline-block;margin:0 14px 4px 0}.bt-ways,.state-ways{margin-top:16px}.bt-laws .num{text-align:right;font-variant-numeric:tabular-nums}@media(max-width:900px){.bt-doors,.bt-start ul{grid-template-columns:minmax(0,1fr)}}@media(max-width:730px){.bt-s,.bt-prints li{grid-template-columns:minmax(0,1fr)}.bt-mark{display:flex;flex-wrap:wrap;gap:0 5px}.bt-near,.bt-gap{margin-left:0}.bt-words{font-size:18px}.bt-when{display:flex;gap:8px}.bt-laws .num{text-align:left}}@media(max-width:420px){.bt-search{flex-direction:column}}';
  if(document.head){const el=document.createElement('style');el.textContent=LOOK;document.head.append(el);
    document.addEventListener('submit',e=>{if(e.target.matches('[data-words-form]')){e.preventDefault();submit(e.target);}});
    document.addEventListener('click',e=>{const b=e.target.closest?.('[data-jump]');if(b)jump(b.dataset.jump);});}
  const info=()=>data.billindex;
  // ---------- packed files ----------
  function script(file,ok){
    if(ok())return Promise.resolve();
    if(waiting.has(file))return waiting.get(file);
    const job=new Promise((done,fail)=>{
      const el=document.createElement('script'),stop=()=>{el.remove();fail(new Error('Could not load '+file));};
      el.src='./data/bill-text/'+file+'.js';el.onload=()=>ok()?done():stop();el.onerror=stop;document.head.append(el);
    }).finally(()=>waiting.delete(file));
    waiting.set(file,job);return job;
  }
  async function bytesOf(code){
    if(typeof DecompressionStream==='undefined')throw new Error('old browser');
    const raw=atob(code),bytes=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  }
  const packs=()=>window.LEDGER.billpacks||{}, jsonOf=async code=>JSON.parse(new TextDecoder().decode(await bytesOf(code)));
  async function group(n){
    if(store['g'+n])return store['g'+n];
    await script('group-'+n,()=>packs()['group-'+n]);
    const p=packs()['group-'+n];
    return store['g'+n]={...await jsonOf(p.z),meta:p.meta};
  }
  async function layer(name){
    if(store[name])return store[name];
    await script(name,()=>packs()[name]);
    return store[name]=(await Promise.all(packs()[name].z.map(jsonOf))).flat();
  }
  // ---------- names of bills ----------
  // which group holds a bill: data/bill-text/map.js, "place-session" -> "SB53.12 AB1018.12"
  const home=key=>{const m=/^(.*)-([^-]+)$/.exec(key),s=m&&Object.hasOwn(data.billwords,m[1])?(' '+data.billwords[m[1]]+' ').split(' '+m[2]+'.')[1]:null;return s?parseInt(s,10):-1;};
  const placeNames={us:'Congress',dc:'District of Columbia',pr:'Puerto Rico',gu:'Guam'};
  const numberWords={HR:'H.R.',S:'S.',HRES:'H.Res.',SRES:'S.Res.',HJRES:'H.J.Res.',SJRES:'S.J.Res.',HCONRES:'H.Con.Res.',SCONRES:'S.Con.Res.'};
  const placeOf=key=>{const a=key.split('-')[0];return placeNames[a]||stateNames[a.toUpperCase()]||a.toUpperCase();};
  function numberOf(key){const m=/-([A-Z]+)0*(\d+)([A-Z]*)$/.exec(key);if(!m)return key.split('-').at(-1);return (key.startsWith('us-')?numberWords[m[1]]||m[1]:m[1])+' '+m[2]+m[3];}
  const yearOf=key=>{const s=key.split('-')[1]||'';return key.startsWith('us-')?'':/^\d{8}$/.test(s)?s.slice(0,4)+'–'+s.slice(4):s.slice(0,4);};
  const shortName=key=>(key.startsWith('us-')?'':placeOf(key)+' ')+numberOf(key)+(key.startsWith('us-')?' ('+ordinal(key.split('-')[1])+' Congress)':yearOf(key)?' ('+yearOf(key)+')':'');
  const ordinal=n=>{n=+n;const t=n%100;return n+(t>10&&t<14?'th':['th','st','nd','rd'][n%10]||'th');};
  const pathOf=key=>'bill-text/'+key.replaceAll('?','%3F');
  const has=key=>home(key)>=0;
  // bills a person must read first (held_bills.json of the source): a line in the lists, no page, no number
  const HELD_LINE='This bill’s page is being checked.', isHeld=key=>(' '+(data.billwords.held||'')+' ').includes(' '+key+' ');
  const heldView=key=>{setTitle('The words of '+shortName(key));return container(bread([['bill-text','The words of AI bills'],[null,shortName(key)]])+headline('Bill text',shortName(key),HELD_LINE,[link('bill-text','All bills','btn primary')]),'bt-bill');};

  // ---------- one bill ----------
  const stepWords={introduced:'Introduced',committee:'In committee','committee print':'Committee print',floor:'On the floor',conference:'Conference committee',amended:'Amended',passed:'As passed',law:'Became law',first:'First version we hold'};
  // The sentence of a request (q.say) is made once, in the source, so that every page and table says the same
  const stands=q=>q.stays.startsWith('cannot be told')?'The minutes do not say which words were changed.':q.after?'The change stands in the version of '+date(q.after)+'.'+(q.stays==='no'?' It is not in the last version.':q.stays==='in part'?' The last version has it only in part.':''):'';
  const besides=q=>[stands(q),q.rec?esc(q.rec):'',q.nb?esc(q.nb):'',q.nc?'Not in our counts.':''].filter(Boolean).join(' ');
  // Words of two sentences side by side: the longest common run of words, by dynamic programming
  function compare(a,b){
    const A=a.split(/(\s+)/).filter(x=>x.trim()),B=b.split(/(\s+)/).filter(x=>x.trim()),n=A.length,m=B.length;
    if(n*m>400000)return [esc(a),esc(b)];
    const same=(x,y)=>x.replace(/[’]/g,"'")===y.replace(/[’]/g,"'"),L=Array.from({length:n+1},()=>new Uint16Array(m+1));
    for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=same(A[i],B[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
    const x=[],y=[];let i=0,j=0;
    while(i<n||j<m){if(i<n&&j<m&&same(A[i],B[j])){x.push([0,A[i++]]);y.push([0,B[j++]]);}else if(j>=m||(i<n&&L[i+1][j]>=L[i][j+1]))x.push([1,A[i++]]);else y.push([1,B[j++]]);}
    const out=(list,tag)=>{let html='',open=false;for(const [f,w] of list){if(f&&!open)html+=(html?' ':'')+'<'+tag+'>';else html+=(!f&&open?'</'+tag+'>':'')+(html?' ':'');open=!!f;html+=esc(w);}return html+(open?'</'+tag+'>':'');};
    return [out(x,'del'),out(y,'ins')];
  }
  const earlier=(G,e)=>{
    if(!e)return '';
    const [kind,id,label,day,url,whole]=e,name=G.t[id],lead=(whole?'Most of the same words':'Some of the same words')+' earlier in ',when=day?', '+date(day):', in an earlier session';
    if(kind===0)return lead+(has(name)?link(pathOf(name),shortName(name),'textlink'):esc(shortName(name)))+esc(when);
    const said=kind===1?(/^[a-z]{2}-/.test(name)?'the law '+shortName(name):name):'a published model text, “'+clip(G.t[label],70)+'”';
    return lead+external(G.t[url],said,'textlink')+esc(kind===1&&!day?'':when);
  };
  // The lines of the bill that open the list a sentence stands in, outermost first, but for those that stand above it on the page already. An exclusion without "does not include any of the
  // following" reads as its opposite. The same rule as in words51.py
  let above=new Set();
  const NOT_TOLD='An item of a list. The line that opens the list was not found.';
  const overLines=(G,b,i)=>{
    const k=b.k[i],T=G.t[b.s[i][0]];
    if(!b.s[i][1]&&!k){above.add(T);return '';}
    const lines=(k||[]).map(x=>G.t[x]),show=k===0?[NOT_TOLD]:lines.filter(x=>!above.has(x)).map(x=>'Stands under: '+x);
    above=new Set([...lines,T]);
    return show.map(x=>`<p class="bt-near">${esc(x)}</p>`).join('');
  };
  function sentenceRow(G,b,i,opts={}){
    const [text,ai,at,how,from,out,els,asks]=b.s[i],T=G.t[text],p=b.p[at],told=b.o&&how!==4;
    const over=overLines(G,b,i);
    if(!ai&&!asks&&!opts.topic)return `<p class="bt-near">${esc(T)}</p>`;
    const mark=!b.o||at<0?'':opts.gone?'':how===0?'<span>First version</span>':how===3?'<span>Older act</span>':!told?`<span>In the version of</span> <b>${date(p[0])}</b><span>May be older law</span>`:
      `<span>${p[6]===1?'First appeared in a committee print':how===2?'Changed in the version of':'New in the version of'}</span> <b>${date(p[0])}</b>${p[6]===2?'<span>The words may have stood in the bill before.</span>':''}`;
    const q=(asks||[]).map(k=>b.q[k]), links=[earlier(G,els),...q.map(x=>external(x.url,x.say,'textlink'))].filter(Boolean);
    let body=`<p class="bt-words">${esc(T)}</p>`;
    if(from>=0&&b.s[from]&&!opts.gone){
      const [was,is]=compare(G.t[b.s[from][0]],T);
      body+=`<details class="bt-change"><summary>Before and after</summary><p><strong>Before</strong> ${was}</p><p><strong>After</strong> ${is}</p><p class="bt-small">Struck words are gone, underlined words are new. The change can alter what the law requires.</p></details>`;
    }
    const cls=opts.gone?'gone':!told||how===0?'first':how===3?'older':how===2?'changed':'new';
    return over+`<div class="bt-s ${cls}" id="s${i}"><div class="bt-mark">${opts.gone?`<span>In the version of</span> <b>${date(p?.[0])}</b><span>Not in the version of</span> <b>${date(b.p[out]?.[0])}</b>`:mark}</div><div>${body}${links.length?`<ul class="bt-links">${links.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div></div>`;
  }
  // A law whose words on AI were struck can speak of something else (m[4], from words51.py): its sentences in version v, none of them on AI
  const onTopic=(G,b,m,v)=>m[4]?b.s.map((r,i)=>i).filter(i=>{const r=b.s[i];return !r[1]&&G.t[r[0]].toLowerCase().includes(m[4])&&r[2]<=v&&(r[5]<0||r[5]>v);}):[];
  function timeline(G,b,m){
    const told=b.o,max=Math.max(1,...b.p.map(p=>p[7]+p[8]+p[9]+p[11]));
    // Every version adds up: the AI sentences before, plus came in, came back, stood without a word on AI, built from others and older law, less went out, lost their word and went into others (tools/test_words51.py)
    const line=p=>[[7,'came in'],[8,'changed'],[11,'came back'],[12,'stood before without a word on AI'],[13,'was built from sentences the bill already had','were built from sentences the bill already had'],[14,'is or may be older law','are or may be older law'],[9,'went out'],[15,'lost its word on AI','lost their word on AI'],[16,'went into another sentence','went into other sentences']]
      .map(([k,one,more])=>p[k]?count(p[k])+' '+(p[k]===1?one:more||one):'').filter(Boolean).join(' · ');
    return `<ol class="bt-prints">${b.p.map((p,i)=>`<li${i===b.l?' class="last"':''}><span class="bt-dot" aria-hidden="true"></span><div class="bt-when"><b>${p[0]?date(p[0]):'No day proven'}</b><span>${esc(stepWords[p[1]]||p[1])}</span>${!i&&p[1]!=='introduced'&&p[1]!=='first'?'<span>First version we hold</span>':''}</div>
      <div class="bt-what"><span>${onTopic(G,b,m,i).length?[p[10]?wordCount(p[10],'AI sentence'):'No AI sentence',count(onTopic(G,b,m,i).length)+' on '+m[4],line(p)].filter(Boolean).join(' · '):!told?wordCount(p[10],'AI sentence'):i===0?(p[10]?wordCount(p[10],'AI sentence'):'No AI sentence')+' in the first version':line(p)||(p[10]?'No AI sentence changed':'No AI sentence')}</span>${told&&i&&(p[7]+p[8]+p[9]+p[11])?`<span class="bt-bar" aria-hidden="true"><i class="in" style="width:${(100*p[7]/max).toFixed(1)}%"></i><i class="ch" style="width:${(100*p[8]/max).toFixed(1)}%"></i><i class="out" style="width:${(100*p[9]/max).toFixed(1)}%"></i><i class="back" style="width:${(100*p[11]/max).toFixed(1)}%"></i></span>`:''}
      <small>${external(G.t[p[3]],p[2]||'The text','textlink')}${p[5]&&p[5]<p[0]?' · Public since '+date(p[5]):''}${p[6]===1?' · The chamber did not adopt this version':''}</small></div></li>`).join('')}</ol>`;
  }
  // Illinois: the version took in amendments that were filed, and so public, on earlier days. The same words as in words51.py
  const takenIn=(b,a)=>note('The version of '+date(b.p[a[0]][0])+' took in '+(a[2]?'amendments filed from '+date(a[1])+' on':'an amendment filed on '+date(a[1]))+'. Words new in it can have been public since then.');
  // California S.B. 1047: what the author's office itself said, whole and word for word (w11/read-asks51/sb1047)
  const office='https://sd11.senate.ca.gov/news/';
  // S.B. 53: a sentence of the committee paper that names a company and no request; kept beside the requests and out of the counts
  const LISTED='This list holds only requests for changes that came in later, in full or in part, and objections to words that later changed. Others may have asked too. Supporters who asked for no change are not listed.';
  const extra={'ca-20252026-SB53':()=>note('A committee paper of Sep 10, 2025 says: “To address opposition concerns, the bill has since been narrowed in several significant ways”. Among them it names the attorney general’s power, contractors, publicly available information and statements made in good faith. The paper does not say who had raised which concern. '+external('https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202520260SB53','The paper','textlink'))+note('The committee paper of Jul 15, 2025 says of the money line: “Under the amendments, a “large developer” must also have annual gross revenues exceeding $100,000,000, a threshold recently referenced by Anthropic in its description of their transparency framework.” It does not say that Anthropic asked for it. The line came in with the version of Jul 17, 2025. In the law it is $500,000,000. Not in our counts. '+external('https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202520260SB53','The paper','textlink')),
    'ca-20232024-SB1047':()=>note('Anthropic’s letter of Jul 23, 2024 holds 18 requests. The 13 whose change came in stand above, some only in part. Five did not come in: an end to customer checks by sellers of computing power; whistleblower rules only on the company’s safety plan; no military use under “critical harm”; no vague catch-all under “critical harm”; 15 days, not 72 hours, to report an incident.')+note('Senator Wiener, the author, said in a release of Aug 15, 2024: “While the amendments do not reflect 100% of the changes requested by Anthropic—a world leader on both innovation and safety—we accepted a number of very reasonable amendments proposed, and I believe we’ve addressed the core concerns expressed by Anthropic and many others in the industry.” '+
    external(office+'senator-wieners-groundbreaking-artificial-intelligence-bill-advances-assembly-floor-amendments','Release of Aug 15','textlink'))+
    note('In a release of Aug 17 the senator said: “stakeholders in the open source space, such as GitHub, provided invaluable feedback that led us to amend the bill to ensure open source AI can continue to thrive. Anthropic recently provided us valuable feedback that also led us to amend the bill in very helpful ways.” The release does not say which amendment came from whom. '+
    external(office+'senator-wiener-responds-speaker-emerita-pelosis-opposition-sb-1047','Release of Aug 17','textlink'))};
  const requestList=b=>`<ul class="bt-asks">${b.q.map(q=>`<li><p>${external(q.url,q.say,'textlink')}${q.page?' <span class="muted">(page '+esc(q.page)+')</span>':''}</p><p class="bt-small">${esc(q.asked)} ${besides(q)}${q.s>=0&&b.x.includes(q.s)?` <button class="textlink" type="button" data-jump="s${q.s}">Show the sentence</button>`:''}</p></li>`).join('')}</ul>`;
  function billView(key){
    const G=store['g'+home(key)],b=G.b[key],m=G.meta[key],[n,first,came,changed,gone,older,untold]=b.n,later=came+changed;
    const only=b.p.length===1,last=b.p[b.l],asked=b.q.length,find=norm(query.q||'');
    setTitle('The words of '+shortName(key)+' · '+clip(m[0],70));
    const lead=[m[3]?'<strong>'+esc(m[3])+'</strong>':'',esc(m[1]),
      !n?`The last version has no sentence that names AI${gone?'; '+wordCount(gone,'AI sentence')+' stood in earlier versions':''}.`:
      only?`${b.e.length?'Of the '+count(b.e.length+1)+' versions we hold, only '+(last[0]?'that of '+longDate(last[0]):'one')+' names AI':last[0]?'We hold one version, of '+longDate(last[0]):'We hold one version'}. It has ${wordCount(n,'sentence')} that ${n===1?'names':'name'} AI.`:
      !b.o?`We hold ${count(b.p.length)} versions, and their order is not proven. So this page shows one text and earlier matches, and does not say when a sentence came in.`:
      (n===1?`The one sentence on AI in the last version ${first?'was':'was not'} in the first one${first?'':' word for word'}.`:`Of the ${count(n)} sentences on AI in the last version, ${first===n?'all were':first?count(first)+(first===1?' was':' were'):'none was'} in the first.`)+(later||older?' '+[came?count(came)+(came===1?' was':' were')+' added later':'',changed?count(changed)+(changed===1?' was':' were')+' changed':'',older?count(older)+(older===1?' stands':' stand')+' in an older act':''].filter(Boolean).join(', ').replace(/, ([^,]*)$/,' and $1')+'.':'')+(untold?` For ${n===1?'it':count(untold)} we cannot tell when: these texts do not show which words were struck, so it may be older law.`:''),
      b.w===1?'The bill began as a placeholder or on another subject.':b.w===2?'Nearly all of its first text was replaced on the way.':''].filter(Boolean).join(' ');
    const searched=link('bill-text','What we searched','textlink',{view:'asked'});
    const silent=!later||asked?'':note(b.pr?`A news report${b.pr[1]?' of '+date(b.pr[1]):''} names who recommended or asked for changes: ${esc(b.pr[0])}. We found no public document that ties a change to one of them, so we count none. ${external(b.pr[2],'The report','textlink')}`:
      b.h?'We read records on this bill, but none is counted here as a request for a change that came in. '+searched:(b.z?'No public record we found says who asked for the ':'We have not searched who asked for the ')+wordCount(later,'sentence')+' that came in or changed later. '+searched);
    const goneRows=b.o?b.s.map((r,i)=>i).filter(i=>b.s[i][1]&&b.s[i][5]>=0&&!b.x.includes(i)&&!b.s.some(r=>r[4]===i)):[];
    above=new Set();
    const text=b.x.map(i=>i<0?'<p class="bt-gap" aria-label="Other parts of the bill are left out here">…</p>':sentenceRow(G,b,i)).join('');
    const own=m[2],topic=onTopic(G,b,m,b.l);
    return container(bread([['bill-text','The words of AI bills'],[null,shortName(key)]])+
      headline([placeOf(key),numberOf(key),key.startsWith('us-')?ordinal(key.split('-')[1])+' Congress':yearOf(key)].join('  /  '),clip(m[0],200),lead,[own?link(own,'The bill’s page','btn primary'):'',shared()])+insideLink(key)+
      band(only?'Its version':'Its versions')+timeline(G,b,m)+(b.o&&b.p.some(p=>p[7]+p[8]+p[9]+p[11])?'<div class="bt-key" aria-hidden="true"><span><span class="bt-bar"><i class="in"></i></span>came in</span><span><span class="bt-bar"><i class="ch"></i></span>changed</span><span><span class="bt-bar"><i class="out"></i></span>went out</span><span><span class="bt-bar"><i class="back"></i></span>came back</span></div>':'')+(b.a||[]).map(a=>takenIn(b,a)).join('')+(key.startsWith('ca-')&&!only?note('California shows all versions on one page: choose the date there.'):'')+(b.e.length?note('Also on file, without a sentence on AI: '+b.e.map(([d,l,u])=>external(G.t[u],(l||'a version')+(d?', '+date(d):''),'textlink')).join(' ')):'')+
      (asked?band('Who is on record asking')+requestList(b)+note(LISTED)+(b.q.some(q=>q.nc)?note('The requests marked “not in our counts” stand on this page only.'):'')+(extra[key]?extra[key]():'')+note('A request that came first does not show that it led to the change.'):silent)+
      (n?band('The sentences on AI in the '+(only?'text':'last version'),external(G.t[last[3]],'The full text','textlink'))+`<div class="bt-text${b.o?'':' bt-one'}">${text}</div>`:'')+
      (topic.length?band('The sentences on '+esc(m[4])+' in the last version',external(G.t[last[3]],'The full text','textlink'))+note('They do not name AI.')+`<div class="bt-text">${b.x.filter(i=>topic.includes(i)).map(i=>sentenceRow(G,b,i,{topic:true})).join('')}</div>`:'')+
      (goneRows.length?`<details class="details bt-gone"${n?'':' open'}><summary>${wordCount(goneRows.length,'AI sentence')} that went out</summary><div>${goneRows.map((i,n)=>{if(!n)above=new Set();return sentenceRow(G,b,i,{gone:true});}).join('')}</div></details>`:'')+how(true),'bt-bill');
  }
  const how=one=>details('How to read this','<div class="prose">'+[
    'An AI sentence is a sentence, an item of a list or a heading in a bill that names AI, its makers or a use of it, such as an algorithm, a chatbot or a deepfake. A sentence that stands twice in a version counts once. The sentence before and after each stands beside it in gray.',
    'Above an item of a list stands the line of the bill that opens the list, such as “does not include any of the following”, unless it stands above already.',
    'A version is the text of a bill as the legislature printed it at one step. The first version is the earliest one we hold.',
    'New, or came in: no sentence of an earlier version is at least half like it, measured in groups of three words. So a new sentence can hold an old duty in other words, or repeat part of a longer one. The day is that of the first version that holds the sentence; the words can be days or weeks older. A sentence that only moved or got a new number does not count as new.',
    'Changed: at least half of the wording, taken the same way, stands in one sentence of an earlier version. The change can alter what the law requires.',
    'The numbers of a version add up: the AI sentences of the version before, plus those that came in, came back, stood without a word on AI, were built from others or are older law, less those that went out, lost their word on AI or went into others. A changed sentence was there before and is there after.',
    'Came back: the sentence stood in an earlier version, was missing from the one before, and stands here again.',
    'Older act: an earlier law of the same state already has this sentence, but for dates and numbers. It is not new law.',
    'May be older law: this state’s texts do not show which words were struck, so we cannot tell whether the sentence is new.',
    'Committee print: a version a committee wrote and the chamber did not adopt.',
    '“Most of the same words earlier in” compares two dated texts. It means 12 or more words in a row, or at least 60 percent of the wording. It does not say who wrote either. The two chambers’ copies of one bill are left out.',
    'Who asked is told in three ways: the record names who asked; the record says that the change answers a body’s concern; or a dated document asked for it, or objected to the words, before it came in. We found no law that makes legislators say who asked for a sentence.'
  ].map(x=>`<p>${esc(x)}</p>`).join('')+(one?'':'<p>The eight laws above are chosen by one rule: of the laws compared with four versions or more, the one with the most sentences on AI from each state (of two with the same number, the newer); then the eight with the most.</p>')+'</div>',false);

  // ---------- the start page ----------
  const rowsOf=()=>store.rows||(store.rows=(()=>{const c=data.billrows,k=Object.keys(c),n=c.key.length;let at=0;
    return Array.from({length:n},(_,i)=>{const r=Object.fromEntries(k.map(x=>[x,c[x][i]]));r.start=at;at+=r.ai;r.search=norm(shortName(r.key)+' '+numberOf(r.key).replace(/[ .]/g,'')+' '+r.title+' '+(info().names[r.key]||''));return r;});})());
  const later=r=>r.came+r.changed;
  const summary=r=>isHeld(r.key)?HELD_LINE:[r.status,r.last?wordCount(r.last,'AI sentence'):'',later(r)?count(later(r))+' came in or changed later':''].filter(Boolean).join(' · ');
  const billLine=(r,more='')=>isHeld(r.key)?`<div class="bt-hit"><strong>${esc(shortName(r.key))}</strong> <span>${esc(clip(r.title,150))}</span><small>${HELD_LINE}</small></div>`:`<div class="bt-hit" data-bill="${esc(r.key)}">${anchor(href(pathOf(r.key),query.q&&more?{q:query.q}:{}),`<strong>${esc(shortName(r.key))}</strong> <span>${esc(clip(r.title,150))}</span><small>${esc(summary(r))}</small>`)}${more}</div>`;
  const plainWords=q=>String(q).toLowerCase().replace(/[’']/g,'').match(/[a-z0-9áéíóúñü]+/g)||[];
  const numberIn=q=>{const m=/^\s*(?:([a-z ]+?)\s+)?([a-z][a-z.]{0,6})[ .]*0*(\d+)\s*$/i.exec(q||'');if(!m)return null;return [m[2].replace(/[^a-z]/gi,'').toUpperCase()+m[3],norm(m[1]||'')];};
  const hash=s=>{let x=2166136261;for(const c of new TextEncoder().encode(s)){x^=c;x=Math.imul(x,16777619)>>>0;}return x;};
  async function postings(word){
    const n=hash(word)%info().parts,file='words-'+n;
    if(!store[file]){
      await script(file,()=>packs()[file]);
      const b=await bytesOf(packs()[file].z),m=new Map();let i=0;const num=()=>{let v=0,s=0,c;do{c=b[i++];v|=(c&127)<<s;s+=7;}while(c>127);return v;},text=new TextDecoder();
      while(i<b.length){const l=num(),w=text.decode(b.subarray(i,i+=l)),c=num(),size=num(),ids=[];let id=-1;const end=i+size;for(let k=0;k<c;k++)ids.push(id+=num());i=end;m.set(w,ids);}
      store[file]=m;
    }
    return store[file].get(word)||[];
  }
  const isStop=w=>info().stop.includes(w);
  // Sentences that hold every word asked for; then the bills that hold them, with the ids of the sentences
  async function sentencesWith(q){
    const words=unique(plainWords(q)).filter(w=>!isStop(w));
    if(!words.length)return {words,bills:[]};
    const lists=(await Promise.all(words.map(postings))).sort((a,b)=>a.length-b.length);
    let ids=lists[0];for(const l of lists.slice(1)){const s=new Set(l);ids=ids.filter(x=>s.has(x));}
    const rows=rowsOf(),out=new Map();let k=0;
    for(const id of ids){while(rows[k].start+rows[k].ai<=id)k++;(out.get(rows[k])||out.set(rows[k],[]).get(rows[k])).push(id-rows[k].start);}
    return {words,bills:[...out].filter(([r])=>!isHeld(r.key)).map(([r,n])=>({r,n}))};
  }
  const marked=(t,words)=>{const set=new Set(words);return t.split(/([A-Za-z0-9áéíóúñü’']+)/).map((x,i)=>i%2&&set.has(plainWords(x)[0])?'<mark>'+esc(x)+'</mark>':esc(x)).join('');};
  const allBills=()=>script('bills',()=>data.billrows);
  let turn=0;
  async function search(q,box){
    const mine=++turn;
    if(!data.billrows){box.innerHTML='<p class="note" role="status">Searching…</p>';try{await allBills();}catch(e){if(mine===turn&&box.isConnected)box.innerHTML=note('The list of bills could not load. Check your connection and try again.');return;}}
    if(mine!==turn||!box.isConnected)return;
    const rows=rowsOf(),one=numberIn(q),want=norm(q);
    const named=want&&(one||plainWords(q).some(w=>!isStop(w)))?rows.filter(r=>one?numberOf(r.key).replace(/[ .]/g,'')===one[0]&&(!one[1]||r.search.includes(one[1])):r.search.includes(want)||matches(r.search,q)):[];
    const rank=r=>(isHeld(r.key)?2e6:r.law?0:1e6)-later(r)-(r.year||0)/1e4;
    named.sort((a,b)=>one?(b.year||0)-(a.year||0):rank(a)-rank(b));
    const first=named.length?`<section>${band(named.length===1?'One bill by number or name':count(named.length)+' bills by number or name')}${named.slice(0,8).map(r=>billLine(r)).join('')}${named.length>8?note('The first 8 of '+count(named.length)+'. Add a state or another word to narrow it.'):''}</section>`:'';
    if(one){box.innerHTML=first||empty('No AI bill with this number','Try the name of the bill, or words of a sentence.');return;}
    box.innerHTML=first+'<p class="note" role="status">Searching the sentences…</p>';
    let hit;try{hit=await sentencesWith(q);}catch(e){if(mine===turn&&box.isConnected)box.innerHTML=first+note(esc(e.message==='old browser'?'This browser is too old to search the sentences.':'The word index could not load. Check your connection and try again.'));return;}
    if(mine!==turn||!box.isConnected)return;
    const list=hit.bills.sort((a,b)=>rank(a.r)-rank(b.r)),shown=list.slice(0,+query.n||8),total=list.reduce((n,x)=>n+x.n.length,0);
    box.innerHTML=first+(list.length?`<section>${band(wordCount(total,'sentence')+' with these words')}${note('In '+wordCount(list.length,'bill')+'. Laws first, then the bills with most later changes.')}${shown.map(x=>billLine(x.r,'<div class="bt-quote" data-quote>…</div>')).join('')}${list.length>shown.length?`<p>${link('bill-text','Show more','textlink',{q,n:shown.length+12})}</p>`:''}</section>`:
      named.length?'':empty('No sentence on AI has all of these words','Whole words count, in any order. Try fewer words.'));
    if(!list.length&&!hit.words.length&&!named.length)box.innerHTML=empty('These words are too common','Add a word that is not in every sentence.');
    for(const x of shown){
      try{const G=await group(home(x.r.key));if(mine!==turn||!box.isConnected)return;
        const B=G.b[x.r.key],own=B.s.map((r,i)=>i).filter(i=>B.s[i][1]),open=B.k[own[x.n[0]]],el=[...box.querySelectorAll('[data-bill]')].find(e=>e.dataset.bill===x.r.key&&e.querySelector('[data-quote]'))?.querySelector('[data-quote]');
        if(el)el.innerHTML=(open===0?`<small>${NOT_TOLD}</small><br>`:open?.length?`<small>Stands under: ${esc(clip(G.t[open.at(-1)],300))}</small><br>`:'')+marked(clip(G.t[B.s[own[x.n[0]]][0]],420),hit.words)+(x.n.length>1?` <small>and ${count(x.n.length-1)} more</small>`:'');
      }catch(e){const el=box.querySelector('[data-quote]');if(el&&el.textContent==='…')el.textContent='';}
    }
  }
  const C=()=>info().counts;
  const door=(view,n,title,line)=>anchor(href('bill-text',{view}),`<b>${count(n)}</b><strong>${esc(title)}</strong><span>${esc(line)}</span>`,'bt-door');
  const searchField=()=>`<form class="bt-search" data-words-form><label class="filter-search">${icon('search',20)}<input type="search" id="bt-q" aria-label="A bill number, a name or words of a sentence" placeholder="SB 205, or words such as hiring" value="${esc(query.q||'')}" autocomplete="off"></label><button class="btn primary" type="submit">Search</button></form>`;
  const head=(title,lead)=>bread([['bill-text','The words of AI bills'],[null,title]])+headline('States  /  The words of AI bills',title,lead,[shared()]);
  const startLaw=([key,title,year,first,n])=>`<li>${anchor(href(pathOf(key)),`<strong>${esc(shortName(key).replace(/ \([^)]*\)$/,''))}</strong> <span>${esc(title)}, ${year}</span><small>${first?count(first)+' of '+wordCount(n,'AI sentence'):'None of its '+wordCount(n,'AI sentence')} stood in the first version</small>`)}</li>`;
  function startPage(){
    const c=C();setTitle('The words of AI bills');
    return container(headline('States  /  Bill text','The words of AI bills','Pick a bill. See which sentences on AI were there from the start, which came later, and who is on record asking for them.')+
      searchField()+`<div id="bt-results" aria-live="polite"></div>`+
      (query.q?'':`<div class="bt-doors">${door('laws',c.laws_none_in_first,'laws where no sentence on AI stood word for word in the first version',`${count(c.laws_compared)} laws that mention AI were compared, by the last version we hold.`)}
        ${door('travel',c.families,'sentences that travel from state to state','The same sentence on AI, or nearly the same, stands in bills of three states or more.')}
        ${door('asked',c.requests,'changes that somebody asked for, or objected before',`In ${count(c.request_bills)} bills a public document shows who asked, or whose concern the change answers.`)}</div>
        <section class="bt-start">${band('Eight laws to start with')}<ul>${info().start.map(startLaw).join('')}</ul></section>`)+
      note(`${esc(count(c.bills))} bills and resolutions of the states and of Congress with ${esc(count(c.prints))} versions. Amendments that failed are not part of any text here. `+link('data','Download the tables','textlink')+'.')+how(false));
  }
  function lawsView(){
    const all=rowsOf().filter(r=>r.base),none=all.filter(r=>r.none),c=C(),rows=(query.all?all:none).sort((a,b)=>later(b)-later(a)),pag=pagination(rows.length,25);
    const cells=r=>isHeld(r.key)?`<td colspan="4">${HELD_LINE}</td>`:[['In the last version',r.last],['In the first version',r.first],['Changed later',r.changed],['Added later',r.came]].map(([k,v])=>`<td class="num" data-label="${k}">${count(v)}</td>`).join('');
    const name=r=>`<small>${esc(shortName(r.key))}</small><strong>${esc(clip(r.title,120))}</strong>`;
    return container(head('Laws whose words on AI came in later',`No sentence on AI in the last version we hold stood word for word in the first one: this holds for ${esc(count(c.laws_none_in_first))} of ${esc(count(c.laws_compared))} laws that mention AI. In ${esc(count(c.laws_none_and_no_ai_at_first))} of them the first version did not name AI at all.`)+
      note(`Compared are state and federal laws with two versions or more in a proven order. Left out are the large acts whose AI part we read only in extracts, most of them budget and defense acts. Some smaller spending bills remain. Of ${esc(count(c.law_sentences))} AI sentences in these laws ${esc(count(c.law_sentences_first))} stood in the first version, ${esc(count(c.law_sentences_changed))} were changed later and ${esc(count(c.law_sentences_new))} were added later. Another ${esc(count(c.law_sentences_older))} stand in an older act, and for ${esc(count(c.law_sentences_not_told))} it cannot be told.`)+
      `<p class="state-ways">${query.all?link('bill-text','Only laws with no AI sentence from the first version','textlink',{view:'laws'}):link('bill-text','All '+count(c.laws_compared)+' laws','textlink',{view:'laws',all:1})}</p>`+
      table(th('Law','namecol')+th('In the last version','num')+th('In the first version','num')+th('Changed later','num')+th('Added later','num'),pag.take(rows).map(r=>`<tr><th scope="row">${isHeld(r.key)?name(r):anchor(href(pathOf(r.key)),name(r),'table-name')}</th>${cells(r)}</tr>`).join(''),'directory bt-laws')+pag.html);
  }
  function travelView(){
    const F=store.travel,pag=pagination(F.length,20);
    return container(head('Sentences that travel from state to state',`${esc(count(F.length))} sentences on AI stand, the same or nearly the same, in bills of three states or more. ${esc(count(C().families5))} stand in five or more.`)+
      note('Among the texts we hold. That two texts share a sentence does not say who wrote either. The copy of a bill in the other chamber counts as a bill of its own.')+
      `<div class="bt-travel">${pag.take(F).map(f=>`<article>${f[8]===0?note(NOT_TOLD):f[8].map(x=>note('Stands under: '+esc(clip(x,300)))).join('')}<p class="bt-words">${esc(clip(f[0],600))}</p><p><b>${wordCount(f[1],'state')}</b> · ${wordCount(f[2],'bill')}${f[3]?' · '+wordCount(f[3],'law'):''}</p><p class="bt-small">${f[4]?'First, among the texts we hold: ':'An early text: '}${f[5].slice(0,5).map(k=>/^[a-z_]+-/.test(k)?has(k)?link(pathOf(k),shortName(k),'textlink'):esc(shortName(k)):esc(k)).join(', ')}${f[5].length>5?' and '+count(f[5].length-5)+' more':''}${f[4]?', '+date(f[4]):', day not proven'}${f[7]?' · '+external(f[7],'the text','textlink'):''}</p>${details('All its bills',`<p class="bt-members">${f[6].map(k=>has(k)?link(pathOf(k),shortName(k),'textlink'):'<span>'+esc(shortName(k))+'</span>').join(' ')}</p>`,false)}</article>`).join('')}</div>`+pag.html);
  }
  function askedView(){
    const A=store.asked,c=C(),g=query.grade||'',L=info().laws_asked,n=c.grades;
    const names=[['','All'],['1','The record names who asked'],['2','The record says it answers a concern'],['3','Asked before it came in'],['4','Objected before it came in']],kind=q=>q.g===3&&q.ob?'4':String(q.g);
    const rows=A.filter(x=>!g||kind(x[1])===g).sort((a,b)=>+kind(a[1])-+kind(b[1])||((a[1].after||'')<(b[1].after||'')?1:-1)),pag=pagination(rows.length,20);
    return container(head('Changes somebody asked for, or objected before',`${esc(count(c.requests))} changes in ${esc(count(c.request_bills))} bills. In ${count(n[0])} the record names who asked. In ${count(n[1])} it says that the change answers a body’s concern. In ${count(n[2])} a dated document asked for it before it came in, and in ${count(n[3])} the body had objected to the words.`)+
      note(`We searched ${esc(count(L.laws))} state laws with a part on AI; for the others the bill’s page says that we have not searched. In at least ${esc(count(L.changed))} of them words on AI changed after the first version. In the ${esc(count(L.kinds[0][0]))} states that post the papers people hand in to lawmakers, a public document shows for at least ${esc(count(L.kinds[0][1]))} of ${esc(count(L.kinds[0][2]))} such laws who had asked for a change that came in, or had objected to the words that changed. In the ${esc(count(L.kinds[1][0]))} states that post requests only in part that holds for ${esc(count(L.kinds[1][1]))} of ${esc(count(L.kinds[1][2]))}, and in the ${esc(count(L.kinds[2][0]))} others for ${esc(count(L.kinds[2][1]))} of ${esc(count(L.kinds[2][2]))}. In ${esc(count(L.objected))} of these ${esc(count(L.asked))} laws the body only objected to words that then changed, and in ${esc(count(L.drafted))} it backed a change already drafted. The other bills here were chosen, so they give no share.`)+
      note('A request that came first does not show that it led to the change. We found no law that makes legislators say who asked for a sentence.')+
      `<p class="state-ways">${names.map(([k,v])=>k===g?`<strong>${esc(v)}</strong>`:link('bill-text',v,'textlink',{view:'asked',grade:k})).join(' · ')}</p>`+
      `<div class="bt-travel">${pag.take(rows).map(([key,q,title])=>`<article><p>${link(pathOf(key),shortName(key),'textlink')} <span class="muted">${esc(clip(title,90))}</span></p><p class="bt-words">${esc(q.asked)}</p><p class="bt-small">${external(q.url,q.say,'textlink')} ${besides(q)}</p></article>`).join('')}</div>`+pag.html);
  }

  // ---------- opening ----------
  const views={laws:lawsView,travel:travelView,asked:askedView};
  const ready=()=>typeof data.billindex==='object'&&typeof data.billwords==='object';
  const offline=()=>!!window.ledgerFiles;   // the one-file edition holds the tables, not the texts
  async function tables(){if(data.billtables.tables)return;const [t,...more]=await Promise.all(data.billtables.z.map(jsonOf));for(const x of more)for(const n in t)t[n].rows=t[n].rows.concat(x[n].rows);data.billtables.tables=t;}
  function need(){
    if(page==='data')return data.billtables&&!data.billtables.tables?tables:null;
    if(offline())return null;
    if(param){const n=home(param.replaceAll('%3F','?'));return n<0||store['g'+n]?null:()=>group(n);}
    const v=query.view;
    if(!data.billindex||v==='laws'&&!data.billrows||(v==='travel'||v==='asked')&&!store[v])return async()=>{await Promise.all([script('index',()=>data.billindex),v==='laws'?allBills():null,v==='travel'||v==='asked'?layer(v):null]);};
    return null;
  }
  const failed=e=>empty(e.message==='old browser'?'This page needs a newer browser':'The bill text could not load',e.message==='old browser'?'The same sentences stand on plain pages for the laws and the bills that changed most.':'Check your connection and retry.',(e.message==='old browser'?external('./bill-text/index.html','Plain pages','btn primary'):'<button class="btn primary" data-action="retry">Try again</button>')+' '+link('state-bills','State bills','btn subtle'),'h1');
  // the four tables of the Data page
  const about=[['Versions of AI bills','One version of a bill or resolution that names AI in at least one of its versions.','ai-bill-prints'],['Sentences on AI in the laws','One sentence on AI in the last version of a law: when it came in, where the words stood before, who asked.','ai-law-sentences'],
    ['Sentences that travel between states','One sentence on AI that stands in bills of three states or more.','traveling-sentences'],['Changes asked for','One change to the words of an AI bill that a public document asked for, or objected to the words before, and a later version has.','changes-asked-for']];
  const sheet=make=>{const t=data.billtables?.tables;return t?about.map(([title,line,name])=>make(title,line,name,t[name].rows,r=>Object.fromEntries(t[name].columns.map((c,i)=>[c,r[i]])))).join(''):'';};
  const show=()=>{
    if(offline())return container(empty('The bill texts are on the website','This one-file edition holds their four tables, on the Data page.',external('https://kevinnbass.github.io/frontier-ledger/#/bill-text','Open the website','btn primary')+' '+link('data','Data','btn subtle'),'h1'));
    if(param){const key=param.replaceAll('%3F','?');return has(key)?billView(key):isHeld(key)?heldView(key):missing('bill','bill-text');}
    return (Object.hasOwn(views,query.view||'')?views[query.view]:startPage)();
  };
  // app.js calls this once the page stands
  function after(){
    const box=document.getElementById('bt-results');document.getElementById('bt-q')?.addEventListener('focus',()=>allBills().catch(()=>{}),{once:true});if(box&&query.q)search(query.q,box);
    if(param&&query.q){const words=plainWords(query.q).filter(w=>w.length>1);for(const el of document.querySelectorAll('.bt-text .bt-words')){const have=new Set(plainWords(el.textContent));if(words.every(w=>have.has(w))){el.innerHTML=marked(el.textContent,words);if(!document.querySelector('.bt-found'))el.closest('.bt-s').classList.add('bt-found');}}
      document.querySelector('.bt-found')?.scrollIntoView({block:'center'});}
  }
  const submit=form=>{const q=form.querySelector('input').value.trim();navigate(href('bill-text',q?{q}:{}),{stay:true});};
  const jump=id=>{const el=document.getElementById(id);if(el){el.scrollIntoView({block:'center'});el.setAttribute('tabindex','-1');el.focus({preventScroll:true});}};
  return {has,isHeld,HELD_LINE,home,need,failed,sheet,page:show,after,submit,jump,search,ready,group,layer,store,shortName,numberOf,placeOf,pathOf,compare,sentencesWith,rowsOf,hash,plainWords,billView,bytesOf};
})();
