'use strict';
// Missing under an index.html kept from before this edition (rows.js, first lines)
if(!window.ledgerFirst){const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./rows.js',false);ask.send();script.textContent=ask.responseText;document.head.append(script);bringAdded();}
// Two pages: the front page of the site (frontPage), and Anthropic and its network in screens, one point a screen (anthropicPage). Every number comes from the
// code that the section's own page uses.
const frontAmount=s=>{const [,n,unit]=s.match(/^(\S+)(?: (.+))?$/);return esc(n)+(unit?`<span> ${esc(unit)}</span>`:'');};
// A figure with the number (data-figure names it for the checks), the words under it, and beside it the tiny bar graph of its series, if it has one.
const frontNumber=([key,value,words,graph='',cls=''])=>`<div class="${graph?'has-spark '+cls:''}"><div><strong data-figure="${key}">${frontAmount(value)}</strong><p>${esc(words)}</p></div>${graph}</div>`;
const frontFigure=(title,graph,explain)=>`<figure class="article-figure"><div class="band"><h3>${esc(title)}</h3></div>${graph}<figcaption>${explain}</figcaption></figure>`;
// Dollars in words for the fixed lines: $40 million, $30.3 million.
const frontMillions=cents=>'$'+String(Number((cents/1e8).toFixed(1)))+' million';
// A series by year (or by Congress) for a tiny bar graph, with its text alternative.
function frontSeries(rows,keyOf,valueOf,say,what){
  const keys=sorted(unique(rows.map(keyOf))),vals=keys.map(k=>sum(rows.filter(r=>keyOf(r)===k),valueOf));
  return sparkBars(vals,`${what}: ${keys.map((k,i)=>k+' '+say(vals[i])).join(', ')}.`);
}
const frontGifts=c=>sparkBars(sparkMonths(c),`${fullChan[c]} by month, Jan to Nov 2026 only; the figure beside it covers ${frontSpan(c)}: ${sparkMonths(c).map((n,i)=>months[i].slice(0,3)+' '+compact(n)).join(', ')}.`);
// The years a channel's figure covers, from its own rows (the bars beside it cover 2026 by month only, and say so).
const frontSpan=c=>{const ys=groups.get(c).filter(r=>r.date).map(r=>r.date.slice(0,4)).sort();return ys[0]===ys.at(-1)?ys[0]:ys[0]+' to '+ys.at(-1);};
// What the network is: the study's own sentence in full (congress PLAN.md, section 1.1a), quoted, and the Wider network page's list.
const networkDefinition='People and organisations tied, by money, governance or employment, to Anthropic or to the funders behind the AI-safety policy ecosystem Anthropic sits in. Ties are documented, material and dated; a tie that ended before 2016 does not count.';
const frontNetworkSay=()=>'Anthropic’s network, in the study’s own words: “'+networkDefinition+'” '+networkText.replace(/^This separate study includes/,'The wider network study on this site includes');
function frontRules(){
  const live=relLive.length,four=relFour(),n=k=>four.find(r=>r.k===k).n;
  return {numbers:[['release-official',`${n('official')} of ${live}`,'texts under which an official or public body can stop a first release or must approve it'],['release-laws',count(relLaw.length),`of the ${live} are enacted laws`],
      ['bills-n',count(laws.length),'bills in Congress on this site',frontSeries(laws,b=>b.congress+'th',()=>1,n=>wordCount(n,'bill'),'Bills by Congress'),'reach']],
    say:`Of ${live} pending bills and enacted laws read here, ${numberWord(n('official'))} let an official or public body stop a first release or require its approval. Under ${numberWord(n('outside'))}, a release must wait for something the developer cannot do alone.`,
    figure:frontFigure('What stands before a first release?',rankRows(four.map(r=>({name:r.label,sub:r.sub,n:r.n,text:String(r.n),cls:['official','outside'].includes(r.k)?'employee':'rest'}))),esc('Number of texts by what their official words say. '+relFourNote()))};
}
// The committee money: fixed lines, every number read from data/signals.js through sigChain() (patterns.js), the same figures as Money and actions.
// Ads are those of the committees Public First Action paid, on or after its first gift to each.
function frontMoney(){
  const ch=sigChain();
  return `Anthropic says it gave Public First Action ${frontMillions(ch.stated)}. Public First Action’s money reached ${numberWord(ch.pfaN)} committees (${frontMillions(ch.pfa)} by their filings). Those committees reported ${frontMillions(ch.after)} of ads in ${count(ch.afterRaces)} races for seats in Congress after Public First Action’s money reached them. The filings do not show how much of that money was Anthropic’s.`;
}
// Everyone the committees' ads name on or after Public First Action's first gift to the committee, with the total of those ads; serving
// marks a member of the roster. The amounts are the committees' ads; the filings do not show which donors' money paid for which ad.
function frontAdsPeople(){
  const serving=new Set(sigRows().filter(r=>!r.candidate).map(r=>r.key)),g=new Map();
  for(const x of sig.races){if(!(x.after>0))continue;const k=x.race+'|'+x.candidate,o=g.get(k)||{name:sigName2(x.candidate),key:x.names,serving:serving.has(x.names),n:0};o.n+=x.after;g.set(k,o);}
  return [...g.values()].sort((a,b)=>b.n-a.n);
}
// The serving members those ads name, largest first: the first serving rows of Money and actions in its own order.
const FRONT_ADS=6;
function frontAdsRows(){
  return sigSort(sigRows(),'ads').filter(r=>!r.candidate&&r.adsNamed>0).slice(0,FRONT_ADS).map(r=>{const f=r.split.forMeAfter>0,a=r.split.againstMeAfter>0;
    return {key:r.key,name:r.name,n:r.adsNamed,text:compact(r.adsNamed),cls:'employee',href:mlink(r.m),
      sub:(r.chamber==='Senate'?'Senate':'House')+', '+r.state+' · '+(f&&a?'ads for and against':f?'ads for':'ads against')};});
}
function frontAdsNote(){
  const all=frontAdsPeople(),out=all.filter(p=>!p.serving).slice(0,2);
  return `Ads for or against each member, reported by the ${numberWord(sigChain().pfaN)} committees Public First Action paid, on or after its first gift to the committee. These are original item amounts. The separate candidate ranking excludes estimates, refunds and disputed follow-ups. The filings do not show which donors’ money paid for which ad. The ads name ${count(all.length)} people in all; the two largest totals name candidates who were not serving members, ${out.map(p=>`${p.name} (${compact(p.n)})`).join(' and ')}.`;
}
const frontScreens=()=>[
  {id:'network',label:'Anthropic and its network',open:'network',
    numbers:[['net-orgs',count(orgRows.length),'organizations with a page of their own'],['net-people',count(prsAll.length),'people with a page of their own']],
    say:frontNetworkSay(),
    figure:`<nav class="front-net" aria-label="The network">${[['organizations','Organizations','Who they are and the records that put them here'],['people','People','One page each, with posts, roles and gifts'],['network','Wider network','The separate study of more giving and spending'],['methodology','Methodology','How the records are counted']].map(([p,t,s])=>anchor(href(p),`<strong>${esc(t)}</strong><small>${esc(s)}</small>`)).join('')}</nav>`},
  {id:'congress',label:'Congress  /  Capitol Ledger',open:'congress',sweep:true},
  givingScreen(),
  {id:'money',label:'Money to committees',open:'patterns',
    numbers:channelOrder.map(c=>['gifts-'+c,compact(totalsAll[c]),{employee:'from Anthropic’s employees to members’ committees, after refunds',pac:'from AnthroPAC to members’ committees, after refunds',lobbyist:'from Anthropic’s lobbyists’ own gifts to members’ committees, after refunds'}[c]+', '+frontSpan(c)+'. Bars: 2026 by month',frontGifts(c),c]),
    say:frontMoney(),
    figure:frontFigure('Serving members the committees’ ads name, largest first',rankRows(frontAdsRows()),esc(frontAdsNote()))},
  {id:'government',label:'Government',open:'government',
    numbers:[['gov-four',`${govFourHeld} of ${govAround.length}`,'former officials around Anthropic served at the four offices shown here'],['gov-lobby',`${govFourLobby} of ${govMe.all}`,'of its lobbyists list a past post at one of them']],
    say:`At least ${govAround.length} people who lobby for Anthropic, work for it, direct it or advise it, or once did, have held a federal executive post, and ${govFourHeld} of them served in the White House, the State Department, defense or intelligence.`,
    figure:frontFigure('Where they had served',rankRows(govOfficeRows().filter(r=>govFour.includes(r.k))),'People around Anthropic, by office. A person who served in two places counts in both.')},
  {id:'safety',label:'AI safety funding',open:'safety',
    numbers:[['grants-usd',usd(safeTotal),'awarded by one funder',frontSeries(safe.grants,r=>r.date.slice(0,4),r=>r.usd,usd,'Grants awarded by year'),'reach'],['grants-n',count(safe.grants.length),'grants for work on advanced AI']],
    say:`Coefficient Giving has made these grants since ${safeYears[0]}, it has awarded grants to ${safe.testers.length} of ${safeGroups.length} groups that test AI models, and ${numberWord(safe.ties.length)} people have had roles at both it and Anthropic.`,
    figure:frontFigure('Awarded each year',safeYearColumns(),`Millions of dollars by year of award, from the funder’s own list as read on ${longDate(safe.read)}.`)},
  {id:'metr',label:'Who pays for METR',open:'safety/metr',
    numbers:[['metr-total',usd(metrBars[1].total),`in contributions reported for ${metrBars[1].label}`],['metr-named',pct(metrNamedShare(metrBars[1]),metrBars[1].total,1),'of it has a giver named in a tax return']],
    say:`METR, a nonprofit that tests frontier AI models, reports ${usd(metrBars[1].total)} in contributions for ${metrBars[1].label}, and tax returns name who gave ${cash(metrNamedShare(metrBars[1])*100)} of it.`,
    figure:frontFigure('The part a document names',metrBar(metrBars[1],metrBars[1].total),'The total is from METR’s charity filing. The named part is from the givers’ tax returns.')},
  {id:'rules',label:'The rules in play',open:'release',...frontRules()},
  {id:'chips',label:'Chips',open:'chips',
    numbers:[['chips-events',count(chipEvents.length),`dated events, ${chipYears[0]} to ${chipYears.at(-1)}`,frontSeries(chipEvents,r=>r.date.slice(0,4),()=>1,n=>wordCount(n,'event'),'Events by year'),'reach'],['chips-studies',count(chipStudies.length),'published studies']],
    say:`The timeline follows exports of advanced AI chips to China through posts, rules, bills, company filings and court cases, each event with its source, and lists the ${numberWord(chipStudies.length)} studies it draws on.`,
    figure:frontFigure('Events by year',yearColumns(chipYears.map(y=>({y,n:chipEvents.filter(r=>r.date.startsWith(y)).length})),count,n=>wordCount(n,'event')),'The number of events in the timeline. It is not a count of everything that happened.')},
  {id:'people',label:'People',open:'people',
    numbers:[['people',count(prsAll.length),'people with a page of their own']],
    say:'Each page gathers what this site’s tables hold on one person: posts, roles, lobbying, letters and campaign gifts, with the sources.',
    figure:`<form class="front-names" data-names role="search" aria-label="Find a person"><h3>Find a name</h3><div><label class="filter-search">${icon('search',18)}<input type="search" name="q" aria-label="Name of a person or an organization" placeholder="Name or organization" autocomplete="off"></label><button class="btn primary" type="submit">Search</button></div>${caption('Members of Congress have their own directory: '+link('members','Members','textlink'))}</form>`}];
const frontOpen=s=>anchor(href(s.open),'Open the records'+icon('next',15)+`<span class="sr-only">: ${esc(s.label)}</span>`,'btn subtle');
const frontScreen=s=>s.sweep?`<section class="front-screen front-sweep" id="front-${s.id}"><div class="wrap"><div class="front-text"><h2 class="eyebrow">${esc(s.label)}</h2>${sweepBlock()}${frontOpen(s)}</div></div></section>`:
  `<section class="front-screen${s.figure?'':' front-wide'}" id="front-${s.id}"><div class="wrap"><div class="front-text"><h2 class="eyebrow">${esc(s.label)}</h2><div class="front-numbers">${s.numbers.map(frontNumber).join('')}</div>
  <p class="front-say">${esc(s.say)}</p>${frontOpen(s)}</div>${s.figure||''}</div></section>`;
// Anthropic: every finding that names it, by subject, then the study this site began with, one point a screen. Until Dec. 28, 2026 the study was the front page.
const inHeadline=f=>/\b(?:Anthropic|AnthroPAC|Claude)\b/.test(f.headline)?1:0;
function anthropicPage(){
  setTitle('Anthropic');
  const all=findingsAnthropic(),groups=menu.map(m=>[m,shelfOrder(m,all.filter(f=>findingHome(f)===m)).sort((a,b)=>inHeadline(b)-inHeadline(a))]).filter(([,l])=>l.length),top=picked(frontPicks.anthropic,3);
  return container(headline('One company','Anthropic',esc(anthropicMenu.line),[link('ledger','Gifts on record','btn primary')])+
      `<div class="find-top">${top.map(b=>anchor(href('analysis/'+b.slug),`<span class="find-art">${briefDrawing(b)}</span>${bigNumber(b.headline)}<p>${esc(b.headline)}</p>`,'find-lead')).join('')}</div>`+
      band('Findings that name Anthropic',`<span class="briefs-count">${wordCount(all.length,'finding')}</span>`)+`<div class="find-shelves">${groups.map(([m,l])=>`<section class="find-shelf" aria-labelledby="anthropic-${m.key}"><h3 id="anthropic-${m.key}">${esc(m.label)}</h3>${shelfLines(l,'anthropic-'+m.key,3,m.label)}</section>`).join('')}</div>`+
      band('Look up the records')+recordGrid(anthropicMenu)+
      band('The money and the people, point by point')+`<nav class="linkset" aria-label="On this page">${frontScreens().map(x=>`<button type="button" class="textlink" data-action="jump" data-key="front-${x.id}">${esc(x.label)}</button>`).join('')}</nav>`)+
    frontScreens().map(frontScreen).join('')+`
    <section class="front-screen front-checks" id="front-checks"><div class="wrap"><h2 class="eyebrow">How it is checked</h2>
      <ul><li>Records link to the filings and pages they come from.</li><li>Each new section is checked a second time against its sources before it goes out.</li><li>Every table can be downloaded.</li></ul>
      <p class="front-say">A record is not an allegation, and a contribution alone cannot establish influence.</p>
      ${links([link('methodology','Methodology','btn subtle'),link('kinds','Records in full','btn subtle'),link('data','Download data','btn subtle')],'actions')}</div></section>`;
}
// The front page of the whole site: what it is, a search, my state and my member, one finding a subject, the subjects, what is new, what was wrong.
const correctionsMade=()=>heldFacts()?.corrections??(data.corrections||[]).length;
function frontPage(){
  setTitle('Public records on frontier AI');
  const asked=picked(frontPicks.ask,6),shown=menu.map(m=>[m,picked(frontPicks.front[m.key]||[],1)[0]||(findingsOf(m).find(f=>f.brief&&f.brief.card)||{}).brief]).filter(([,b])=>b),wrong=correctionsMade();
  return `<section class="hero home-hero"><div class="wrap hero-main"><div class="hero-content"><h1>Frontier Ledger</h1>
      <p>Who pays, who lobbies and who decides on artificial intelligence in the United States, from public records. Every number leads to its source.</p>
      <button class="search-open" data-action="search">${icon('search',22)}<span>Ask a question or type a name</span><kbd>/</kbd></button></div>
    <div class="hero-image"><img alt="" src="${localAsset('capitol.webp')}" width="1536" height="1024" fetchpriority="high"></div></div></section>
  <div class="wrap home">
    <section class="home-start" aria-label="Start here"><div class="home-mine"><h2>Look up your own</h2>${stateSelect()}${memberSelect()}</div>
      <div class="home-asked"><h2>Questions people ask</h2><ul>${asked.map(b=>`<li>${link('analysis/'+b.slug,b.question,'textlink')}</li>`).join('')}</ul></div></section>
    <section class="home-anthropic">${band('Anthropic',link('anthropic','All '+count(findingsAnthropic().length)+' findings about it','textlink'))}<div class="find-cards">${picked(frontPicks.anthropic,4).map(b=>findingCard({slug:b.slug,brief:b,headline:b.headline},findingHome(findings().find(f=>f.slug===b.slug)).label)).join('')}</div></section>
    <section>${band('What the records show',link('analysis','All '+count(findings().length)+' findings','textlink'))}<div class="find-cards">${shown.map(([m,b])=>findingCard({slug:b.slug,brief:b,headline:b.headline},m.label)).join('')}</div></section>
    <section class="home-inside">${band('Inside an AI law',link('inside','All laws','textlink'))}<p>${link('inside/ca-20252026-SB53','Slide through California’s SB 53','textlink')}, the law on large AI developers, from its first draft to the enacted text, and see which words came in when.</p></section>
    <section>${band('Every subject')}${subjectTiles()}</section>
    ${briefsNewest()}
    <section class="home-honest">${band('How far you can trust this')}<div><p>${link('updates','What we got wrong','textlink')}${wrong?': '+wordCount(wrong,'statement')+' on this site '+(wrong===1?'was':'were')+' wrong or left out something that mattered. Each is listed with the old words and the new ones.':''}</p>
      <p>${link('methodology','How this is made','textlink')}: the sources, the counting rules and their limits. A record is not an allegation, and a contribution alone cannot establish influence.</p>
      <p>${link('data','Download the data','textlink')}: every table on this site, for people and for programs.</p></div></section></div>`;
}
