'use strict';
// Missing under an index.html kept from before this edition (rows.js, first lines)
if(!window.ledgerFirst){const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./rows.js',false);ask.send();script.textContent=ask.responseText;document.head.append(script);}
if(typeof bringGained!=='undefined')bringGained('core.js');  // a rows.js kept from before has it not: core.js asks for the new page then
// Editorial views recalculate from the very same amounts and membership keys as the directories.
const employeeRows=groups.get('employee'),pacRows=groups.get('pac'),lobbyRows=groups.get('lobbyist');
const empDonors=descending(donors.filter(d=>d.channel==='employee'),d=>d.amount);
const halfGroup=empDonors.findIndex((_,i)=>sum(empDonors.slice(0,i+1),d=>d.amount)>=totalsAll.employee/2)+1;
const orderDonors=n=>sum(empDonors.slice(0,n),d=>d.amount);
const partyGroups=groupBy(people,'party');
const partyTally=(p,c)=>sum(partyGroups.get(p),m=>m.totals[c]);
const partyGap=Math.abs(partyTally('D','employee')-partyTally('R','employee'));
const sep=sum(employeeRows.filter(r=>r.date.startsWith('2026-09')));
const jointNet=sum(employeeRows.filter(r=>r.basis==='joint'));
// the study's published rows; the gifts first filed Nov. 29 to Dec. 9, 2026 (edition-late-20261218) are apart
const preReturns=employeeRows.filter(r=>r.amount>0&&!r.late&&!r.found);
const lateRows=employeeRows.filter(r=>r.late);
// added to the ledger on Dec. 27, 2026 from the conduits’ and committees’ own reports (edition-late-20261227)
const foundRows=employeeRows.filter(r=>r.found);
const returned=employeeRows.filter(r=>r.amount<0);
const anyKey=m=>channelOrder.filter(k=>active(m,k)).join('-')||'none';
const overlap=groupBy(people,anyKey);
const allThree=overlap.get('employee-pac-lobbyist');
const namedBillPeople=people.filter(m=>m.bills.length);
const namedSenate=committees.get('SSAS');
const outsidePF=outsideRows('super').filter(r=>r.cid==='C00930503');
const pledges=outsideRows('pledge');
const spend=outsideRows('expense');
const {employers,posts}=data.context;
const companyNames={anthropic:'Anthropic',google:'Google',microsoft:'Microsoft',goldman_sachs:'Goldman Sachs',amazon:'Amazon'};
const companies=Object.keys(companyNames);
const employerTotal=employers.stats.anthropic.amount;
const fourTotal=sum(companies.slice(1),c=>employers.stats[c].amount);
const employerCsv=m=>({...personCsv(m),...Object.fromEntries(['employee','pac'].flatMap(k=>companies.map(c=>[c+'_'+k+'_usd',((employers[k][m.id]?.[c]||0)/100).toFixed(2)])))});
const windowNames={both:'Both windows',w1:'First month',w2:'Hearing week'};
const postMetrics=['Posted on the subject','Posted criticism','Criticism among subject posters'];
const postExport=()=>Object.entries(posts).flatMap(([id,v])=>v.estimates.map((r,k)=>({window:windowNames[id],outcome:postMetrics[k],gifts_with_outcome:r.cells[0],gifts_without_outcome:r.cells[1],no_gifts_with_outcome:r.cells[2],no_gifts_without_outcome:r.cells[3],odds_ratio:r.ratio,ci_low:r.lo,ci_high:r.hi,study_source:studyFile('expected/analysis_'+id+'/results_or.tsv',r.row)})));
const storyDetails=[...studyDetails,
  ['parties','The party split',`An almost even split hides a ${Math.abs(nActive(partyGroups.get('D'),'employee')-nActive(partyGroups.get('R'),'employee'))}-member gap`,
   `Democratic and Republican members are just ${cash(partyGap)} apart in employee contributions. The money reached many more Democrats.`,'Oct 2022 – Nov 2026'],
  ['concentration','Donor concentration',`${halfGroup===9?'Nine':halfGroup} donors account for half the employee money`,
   `Employee gifts total ${compact(totalsAll.employee)}. A small group of contributors accounts for more than half, and their largest gifts went to different places.`,'Oct 2022 – Nov 2026'],
  ['employers','Five employers',`More employee money than ${titleNumber(companies.length-1)} large firms combined`,
   'In a comparison using the same filing rules for '+titleNumber(companies.length)+' employers, Anthropic comes first in employee dollars. Its own PAC ranks last.','Jan 2025 – Nov 2026'],
  ['posts','Congress on X','Who posted about Nvidia? Who criticized it?',
   'Members with employee gifts posted on the subject more often. Among those who posted, the gap in criticism was much smaller.','Oct 27 – Dec 4, 2026'],
  ['seats','Committee rosters',`${compact(namedSenate.totals.employee)} tied to one Senate committee’s members`,
   'Senate Armed Services leads in employee dollars. A different picture emerges when you compare the share of members reached.', 'Dec 7, 2026 roster'],
  ['identities','Matching the filings','Which Carter? Which Moore?',
   'Two contributions listed honorees in Texas and Utah. Campaign receipts point to lawmakers in Georgia and West Virginia.','Apr 2025 – Aug 2026'],
  ['joint','Joint fundraising','Who leads depends on what you count',
   'Pete Ricketts leads when joint fundraising is included. Look only at amounts traced to members’ own committees and Mike Rounds moves to the top.', 'Oct 2022 – Nov 2026'],
  ['public-first','Outside money',`Two similar names. Where does the ${compact(sum(pledges))} belong?`,
   'Public First Action and Public First appear in different records. Following the payer separates corporate announcements from personal checks.', '2025–26 filings'],
  ['timing','Contributions over time',`The month that accounts for ${pct(sep,totalsAll.employee)} of employee money`,
   'September 2026 stands out even in a year of record contributions for this study. Look inside the surge, month by month.', 'Oct 2022 – Nov 2026'],
  ['lobbying','Lobbying & legislation',`${compact(sum(spend))} in lobbying expenses since January 2025. Which bills show up?`,
   'Quarterly reports show a rise in lobbying expenses. A separate set of disclosures identifies bills and links them to sponsors and cosponsors.', 'Expenses 2025–26, bills 2023–26'],
  ['overlap','Reach in Congress',`${allThree.length} members appear in all ${titleNumber(channelOrder.length)} categories`,
   'The same member can show up in employee, PAC and lobbyist records. Counting each member once reveals how broadly the money reached.', 'Nov 26, 2026 roster'],
  ['refunds','Inside the filings',`${titleLead(returned.length)} reversals took ${cash(-sum(returned))} off the employee total`,
   `A failed transfer and ${titleNumber(returned.filter(r=>r.allocation!=='conduit').length)} refunds change ${titleNumber(unique(returned.map(r=>r.b)).length)} member profiles. Voids in the PAC records tell a different story.`, 'Filings through Nov 2026']
];
const stories=storyDetails.map(([id,topic,title,description,period],index)=>({id,topic,title,description,period,index,search:norm([id,topic,title,description].join(' '))}));
const storyMap=indexBy(stories);
// The AI industry scope lists only the stories that are not about one company. Every other story, and every card-set page, is in Anthropic and its network.
const industryStories=['chips','frontier','pauses','activity','advocacy','evaluators'];
const inIndustry=()=>SCOPES_ON&&pageScope()==='industry';
const scopeStories=()=>inIndustry()?stories.filter(s=>industryStories.includes(s.id)):stories;
// the colors of the pictograms are those of the figures (style.css, :root)
const palette={dark:'var(--ink)',accent:'var(--orange)',faint:'var(--pale)',blue:'var(--blue)',teal:'var(--teal)',red:'var(--orange)',paper:'var(--paper)'};
function artSvg(id){
  const {dark,accent,faint,blue,teal,red,paper}=palette;
  const rect=(x,y,w,h,col,r=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" rx="${r}"/>`;
  const dot=(x,y,r,col)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
  const line=(x1,y1,x2,y2,col,w=1)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}"/>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const seats=()=>{
    const counts=[14,19,24,29,35,42,49];
    const positions=counts.flatMap((n,i)=>Array.from({length:n},(_,j)=>({r:21+8*i,t:Math.PI*(j+.5)/n}))).sort((a,b)=>a.t-b.t);
    const nD=nActive(partyGroups.get('D'),'employee'),nI=nActive(partyGroups.get('I'),'employee');
    return positions.map(({r,t},i)=>dot((90-r*Math.cos(t)).toFixed(1),(95-r*Math.sin(t)).toFixed(1),2.01,i<nD?blue:i<nD+nI?dark:red)).join('');
  };
  const trend=()=>{
    const values=Array.from({length:11},(_,i)=>sum(employeeRows.filter(r=>r.date.startsWith('2026-'+String(i+1).padStart(2,'0')))));
    const max=Math.max(...values);
    return values.map((v,i)=>{
      const h=Math.max(.8,Math.abs(v)*84/max);
      return rect(14.5+i*14,v<0?101:99-h,11,h,v===max?accent:dark);
    }).join('');
  };
  const shapes={
    employers:()=>descending(companies,k=>employers.stats[k].amount).map((k,i)=>rect(21,23+16*i,138*employers.stats[k].amount/employerTotal,10,k==='anthropic'?accent:dark)).join(''),
    posts:()=>`<path d="M22 18h95v56H55L33 91V74H22Z" fill="${dark}"/><path d="M75 53h83v42h-11v14l-17-14H75Z" fill="${accent}"/>`+repeat(3,i=>dot(46+i*20,39,5,paper))+repeat(3,i=>dot(100+i*17,74,4,paper)),
    parties:seats,
    identities:()=>repeat(2,i=>`<g transform="translate(${i?100:17} 24)"><rect width="64" height="73" fill="${paper}" stroke="${dark}" stroke-width="2"/>${dot(32,19,10,i?accent:dark)}${rect(14,31,36,8,i?accent:dark,4)}${repeat(3,j=>rect(9,47+j*7,46-j*5,2,dark))}</g>`)+dot(91,65,14,accent)+repeat(2,i=>line(85,62+i*6,97,62+i*6,paper,2.5))+line(87,71,95,59,paper,1.8),
    concentration:()=>repeat(empDonors.length,i=>dot(18.5+(i%14)*11,27+Math.floor(i/14)*11,i<halfGroup?4.35:3,i<halfGroup?accent:dark)),
    seats:()=>repeat(10,k=>line(20,95-k*3.4,160,95-k*3.4,dark,1.1))+rect(20,58,140,41,'var(--faint)')+
      dot(90,51,37,accent)+`<path d="M19 52 90 25 161 52Z" fill="${dark}"/>`+rect(19,54,142,4,dark)+repeat(7,i=>rect(28+i*19,61,10,28,dark))+rect(18,92,144,4,dark)+rect(14,98,152,3,dark),
    joint:()=>repeat(22,i=>`<path d="M12 ${59+i*.65}C85 ${59+i*.65} 101 ${31+i*.6} 164 ${31+i*.6}" stroke="${accent}" fill="none" stroke-width=".9"/>
      <path d="M12 ${61-i*.65}C85 ${61-i*.65} 101 ${86-i*.6} 164 ${86-i*.6}" stroke="${dark}" fill="none" stroke-width=".9"/>`),
    'public-first':()=>dot(65,60,39,accent)+dot(114,60,39,dark)+`<path d="M89.5 29.65a39 39 0 0 0 0 60.7 39 39 0 0 0 0-60.7" fill="${paper}"/>`,
    timing:trend,
    lobbying:()=>repeat(4,k=>rect(46+k*7,15+k*4,73,78,k%2?faint:dark))+rect(72,31,56,66,paper)+repeat(5,i=>rect(78,44+i*9,i===4?22:45,3,dark))+dot(124,86,18,accent),
    overlap:()=>[[72,70,teal],[108,70,accent],[90,42,dark]].map(([a,b,c])=>`<g style="mix-blend-mode:multiply">${dot(a,b,33,c)}</g>`).join(''),
    refunds:()=>repeat(6,i=>rect(24,23+i*14,132,1,dark))+repeat(4,i=>dot(43+31*i,43+i*7,10,accent)+rect(37+31*i,42+i*7,12,2,paper))
  };
  return `<svg viewBox="0 0 180 120" class="storyart" aria-hidden="true">${shapes[id]?shapes[id]():coverArt(id,{rect,line,dot,repeat})}</svg>`;
}
function featureLink(story,full=false){
  const s=typeof story==='string'?storyMap.get(story):story;
  const tag=full?'h2':'h3';
  return anchor(href('analysis/'+s.id),`${artSvg(s.id)}<div>${stamp(s.topic)}<${tag}>${esc(s.title)}</${tag}>${full?`<p>${esc(s.description)}</p><small>${esc(s.period)}</small>`:''}</div>`,'feature'+(full?' story-card':''));
}
const analysisPage=()=>findingsPage();
const prose=(...para)=>`<div class="prose">${para.map(t=>`<p>${t}</p>`).join('')}</div>`;
const subhead=title=>`<h2 class="story-heading">${esc(title)}</h2>`;
const sourceLinks=(items,label='Explore the evidence')=>`<nav class="reading-list" aria-label="${esc(label)}">${stamp(label)+links(items)}</nav>`;
const articleView=(title,graph,explain='',buttons='')=>`<figure class="article-figure">${band(title,buttons)}${graph}${explain?`<figcaption>${explain}</figcaption>`:''}</figure>`;
const memberText=(m,query={})=>anchor(mlink(typeof m==='string'?byKey.get(m):m,query),esc(typeof m==='string'?byKey.get(m).name:m.name),'textlink');
const storyLink=(id,label)=>link('analysis/'+id,label||storyMap.get(id).title,'textlink');

function rankRows(rows,{max=Math.max(...rows.map(r=>r.n)),c='employee',numbered=false}={}){
  const said=r=>r.text||cash(r.n);
  return `<div class="rank-rows ${c}" style="${barRoom(rows.map(said))}">${rows.map((r,i)=>{
    const inner=(numbered?marker(i+1):'')+`<div class="rank-label"><strong>${esc(r.name)}</strong>${r.sub?`<small>${esc(r.sub)}</small>`:''}</div>
    ${barMark(r.n,max,esc(said(r)))}`;
    const cls='rank-row '+(numbered?'numbered ':'')+(r.cls||'');
    return r.href?anchor(r.href,inner,cls):`<div class="${cls}">${inner}</div>`;
  }).join('')}</div>`;
}
function partyStory(){
  const c=channel(), metrics={amount:'Dollars',reach:'Members',average:'Per recipient'},metric=pick(metrics,query.metric,'amount');
  const info=Object.entries(parties).map(([key,party])=>{
    const members=partyGroups.get(key),value=partyTally(key,c),reached=nActive(members,c);
    const n=metric==='amount'?value:metric==='reach'?reached:reached?Math.round(value/reached):0;
    return {href:href('members',{party:key,by:c,sort:c}),name:party+'s',cls:key,n,text:metric==='reach'?count(n):metric==='average'&&!reached?'—':cash(n),
      sub:reached+' of '+members.length+' · '+pct(value,totalsAll[c],1)+' of funds'};
  });
  const summary=`<div class="chart-toolbar">${tabs(chan,'by',c)}${select('metric','Metric',metrics,metric)}</div>`+rankRows(info);
  const demo=partyTally('D','employee'),rep=partyTally('R','employee'),rd=nActive(partyGroups.get('R'),'employee'),dd=nActive(partyGroups.get('D'),'employee');
  const partiesTop=['D','R'].map(p=>`<section>${stamp(parties[p]+'s')+topList(ranking(partyGroups.get(p),c).slice(0,4),c)}</section>`).join('');
  return prose(`In the November roster, committees linked to Democrats account for <strong>${cash(demo)}</strong> of employee contributions. The Republican figure is <strong>${cash(rep)}</strong>. The difference is less than one third of one percent of the full employee total.`,
    `The number of recipients tells a different story. Employee money appears in the records of ${dd} Democrats and ${rd} Republicans. Among members with a positive balance, that works out to about ${cash(Math.round(demo/dd/100)*100)} per Democrat and ${cash(Math.round(rep/rd/100)*100)} per Republican.`)+
    articleView('Dollars and reach by party',summary,`${fmtSourceDate(c)} · ${channelNotes[c]} Shares are parts of ${cash(totalsAll[c])} in all. Per-recipient figures divide net amounts by members with a positive balance. Select a party to open the matching profiles.`)+
    subhead('The PAC and lobbyists lean toward the GOP')+
    prose(`Republicans account for ${pct(partyTally('R','pac'),totalsAll.pac,1)} of AnthroPAC disbursements and ${pct(partyTally('R','lobbyist'),totalsAll.lobbyist,1)} of the personal contributions from named lobbyists. The groups differ in size, the kinds of donors they include and the dates they cover.`,
      'The party labels come from each member’s November seat. Employee totals include joint fundraising amounts, some of which went to other participants.')+
    articleView('Largest balances in each major party',`<div class="split equal story-tops">${partiesTop}</div>`,fullChan[c]+' · '+fmtSourceDate(c)+'. Ties appear in roster order.',tabs(chan,'by',c))+
    sourceLinks([link('members','All members','textlink',{by:c}),link('ledger','Contribution rows','textlink',{by:c}),storyLink('joint','How joint gifts are counted')]);
}
function donorStory(){
  const choices={1:'Top donor',5:'Top five',[halfGroup]:'First '+halfGroup,10:'Top ten',20:'Top twenty',50:'Top fifty'};
  const n=+pick(choices,query.top,String(halfGroup));
  const amount=orderDonors(n);
  const arr=empDonors.slice(0,n);
  const chart=`<div class="big-reading"><b>${pct(amount,totalsAll.employee,1)}</b><p>${cash(amount)} from ${n===1?'the largest donor':'the top '+n+' donors'}</p></div>
    <div class="donor-band">${empDonors.map((d,i)=>`<a class="${i<n?'lit':''}" style="flex-grow:${Math.max(0,d.amount)}" aria-label="${esc(d.name+' · '+cash(d.amount))}" title="${esc(d.name+' · '+cash(d.amount))}" href="${dlink(d)}"></a>`).join('')}</div>
    <div class="scale-labels"><span>Largest donor</span><span>All ${empDonors.length} entries</span></div>`;
  const top=empDonors[0];
  const reach=Array.from(groupBy(arr.flatMap(d=>d.items),'b').values()).filter(rs=>sum(rs)>0).length;
  const entries=arr.map(d=>({name:d.name,n:d.amount,sub:wordCount(d.recipients,'member')+' · '+wordCount(d.items.length,'record'),href:dlink(d)}));
  return prose(`The first ${halfGroup-1} employee donors, ranked by net contributions, account for ${pct(orderDonors(halfGroup-1),totalsAll.employee,1)}. Add ${esc(empDonors[halfGroup-1].name)} and the share crosses 50%. The remaining ${empDonors.length-halfGroup} donor groups account for the other ${pct(totalsAll.employee-orderDonors(halfGroup),totalsAll.employee,1)}.`)+
    articleView('How many donors make up the total?',chart,'Each segment scales with the donor’s net amount. Figures use the study’s employee name groups and the November roster. Contributions dated '+chanThrough('employee')+chanRefunds('employee')+`. The full total is ${cash(totalsAll.employee)}, of which ${cash(totalsAll.employee-orderDonors(halfGroup))} comes from the donor groups after the first ${titleNumber(halfGroup).toLowerCase()}.`,select('top','Number of donors',choices,String(n)))+
    subhead('One name reaches dozens of campaigns')+
    prose(`${anchor(dlink(top),esc(top.name),'textlink')} ranks first at ${cash(top.amount)} across ${top.recipients} members with a positive balance. The selected ${n===1?'donor appears':'donors appear'} in the net records of ${wordCount(reach,'distinct member')}. Counting each donor’s reach separately would count some members more than once.`)+
    articleView('Inside the selected group',rankRows(entries,{numbered:true}),'Open any contributor for reported names, affiliations and recipient committees. A record may represent one share of a joint gift. The study’s identity groupings can split or combine similar names.',select('top','Displayed donors',choices,String(n)))+
    sourceLinks([link('donors','All employee donors','textlink',{by:'employee'}),link('ledger','Employee filings','textlink',{by:'employee'}),storyLink('timing','See contributions by month')]);
}
function seatsStory(){
  const c=channel();
  const metric=pick({dollars:1,reach:1,per:1},query.metric,'dollars');
  const opts={dollars:'Net dollars',reach:'Share reached',per:'Per panel member'};
  const side=pick({House:1,Senate:1},query.house,'Senate');
  const arr=mainPanels.filter(p=>p.chamber===side);
  const base=decByChamber.get(side);
  const reached=p=>nActive(p.voters,c);
  const ratio=p=>reached(p)/p.voters.length;
  const fn=metric==='reach'?ratio:metric==='per'?p=>Math.round(p.totals[c]/p.voters.length):p=>p.totals[c];
  const all=descending(arr,fn).map(p=>({name:p.label,n:fn(p),text:metric==='reach'?pct(reached(p),p.voters.length,1):cash(fn(p)),
    sub:reached(p)+' of '+p.voters.length+' members',href:plink(p)}));
  const rows=rankRows(query.length==='all'?all:all.slice(0,8),{numbered:true,c,max:metric==='reach'?1:undefined});
  const control=`<div class="chart-toolbar">${tabs({Senate:'Senate',House:'House'},'house',side)}${select('by','Funding source',chan,c)+select('metric','Rank committees by',opts,metric)}</div>`;
  const view=control+`<p class="frame-intro">Across the ${side}, ${nActive(base,c)} of ${base.length} members (${pct(nActive(base,c),base.length,1)}) have a positive balance in this category.</p>`+rows+
    `<a class="textlink extend" href="${esc(update({length:query.length==='all'?null:'all'}))}" data-stay>${query.length==='all'?'Show top eight':'Show all '+arr.length+' committees'}</a>`;
  const committeeName=key=>anchor(plink(committees.get(key)),esc(committees.get(key).label),'textlink');
  const memberAmount=(key)=>cash(committees.get(key).totals.employee);
  const reachText=key=>nActive(committees.get(key).voters,'employee')+' of '+committees.get(key).voters.length;
  return prose(`${committeeName('SSAS')} has the largest employee total among the ${mainPanels.length} panels in the study’s December ranking. Committees linked to ${reachText('SSAS')} members account for ${memberAmount('SSAS')}. In the House, ${committeeName('IF00')} leads with ${memberAmount('IF00')} across ${reachText('IF00')} members.`)+
    articleView('Rank the committees',view,`Dec 7, 2026 seats · ${fmtSourceDate(c)} contributions. “Per panel member” includes people with zero balances. Open a committee to compare it with the rest of its chamber.`)+
    subhead('A smaller panel can have a higher share')+
    prose(`On ${committeeName('SLET')}, ${reachText('SLET')} members have employee contributions. On ${committeeName('SLIN')}, the figure is ${reachText('SLIN')}. The intelligence panel also lists four ex officio seats that the study sets aside.`,
      'These figures describe people who shared a committee assignment on one date. A contribution may have been made before the member joined. Panel memberships overlap, and one person’s fundraising can appear in many of these totals.')+
    sourceLinks([link('committees','All panel rosters','textlink'),external(studyFile('data/committees/MA1-all-committees/seats.tsv'),'December seat list'),link('methodology','Counting rules','textlink')]);
}

function jointStory(){
  const options={profile:'Profile total',owned:'Member’s committees',direct:'Direct only',joint:'Joint only'};
  const measure=pick(options,query.measure,'profile');
  const aggregate=(r,k)=>k==='profile'?r.amount:k==='owned'?r.owned:k===r.basis?r.amount:0;
  const value=(m,k=measure)=>sum(channelRows(m.items,'employee'),r=>aggregate(r,k));
  const ranked=descending(people,m=>value(m));
  const leader=ranked[0];
  const observed=sum(employeeRows,r=>r.owned);
  const toOther=sum(employeeRows,r=>r.other);
  const gap=sum(employeeRows,r=>r.open);
  const p=byKey.get('ricketts');
  const os=byKey.get('ossoff');
  const chart=`<div class="joint-leader">${face(leader,62)}<p><strong>${esc(leader.name)}</strong> leads on this measure at <b>${cash(value(leader))}</b>.</p></div>`+
    topList(ranked.slice(0,8),'employee',{value:m=>value(m)});
  const slices=[['Member’s committees',observed,'employee'],['Party or other recipients',toOther,'rest'],['Untraced',gap,'muted-bar']];
  return prose(`Start with ${memberText(p)}. Of the ${cash(p.totals.employee)} linked to his profile, ${cash(value(p,'joint'))} came through joint fundraising. The study traces ${cash(value(p,'owned'))} of the overall figure to his own committees. The study assigns part of the balance to other recipients. This edition leaves the rest untraced.`,
    `The same distinction matters for ${memberText(os)}. His profile shows ${cash(os.totals.employee)}, including ${cash(value(os,'joint'))} in joint fundraising. The study traces ${cash(value(os,'owned'))} to his own committees.`)+
    articleView('Change the definition',chart,'Eight largest balances among the November roster. “Direct” and “joint” describe the route of the contribution. The amount traced to a member’s committees can include both routes. Oct 2022 – Nov 2026.',select('measure','What is counted',options,measure))+
    subhead('The path of a dollar')+
    prose(`A joint fundraiser can collect one check for several participants. The study counts a gift to a single member’s joint committee in full and a shared gift by the member’s share. A party or another group can receive some of the money.`,
      `Joint fundraising accounts for ${cash(jointNet)} or ${pct(jointNet,totalsAll.employee,1)} of employee contributions in the study. The table uses the allocation records in this edition for both routes. A later report can show where more of the money went.`)+
    articleView('Where this edition traces the money',rankRows(slices.map(([name,n,cls])=>({name,n,cls,sub:pct(n,totalsAll.employee,1)+' of total'})),{max:totalsAll.employee}),
      'The three categories account for the full net employee total. Untraced amounts remain in the profile balance. No conclusion about their destination follows from a missing report.')+
    sourceLinks([link('ledger','Joint fundraising entries','textlink',{type:'joint'}),link('compare','Compare the three senators','textlink',{m0:p.key,m1:os.key,m2:'rounds'}),link('methodology','Attribution rules','textlink')]);
}
function publicFirstStory(){
  const all=outsideRows('super'),np=outsideRows('nonprofit'),transfer=np.filter(r=>r.cid==='C00930503');
  const rows=descending(outsidePF,r=>r.amount).map(r=>({href:recordUrl(r),name:fmtReported(r.name),n:r.amount,sub:date(r.date)}));
  const signals=`<div class="pledges">${pledges.map(r=>anchor(recordUrl(r),`<time>${longDate(r.date)}</time><b>${cash(r.amount)}</b><small>Anthropic to Public First Action</small>`)).join('')}</div>`;
  return prose('One word distinguishes two organizations. Public First <em>Action</em> is the nonprofit Anthropic named in its announcements. Public First is a super PAC with an FEC committee ID. The distinction changes what can be said about the source of the money.')+
    articleView('What the company announced',signals,'Source · '+external(pledges[0].url,'February announcement')+' and '+external(pledges[1].url,'July statement')+'. The announcements do not supply a payment record.')+
    prose(`Anthropic described the money as restricted to policy and public education. In July the company said both donations could not be used to influence elections. That statement describes the company’s terms. It does not track the nonprofit’s transactions.`)+
    subhead('The super PAC reported personal checks')+
    prose(`The Public First super PAC reported ${cash(sum(outsidePF))} in receipts from people who listed Anthropic as employer. Its ${outsidePF.length} entries include a ${cash(outsidePF[0].amount)} gift from Dario Amodei. The wider set of ${unique(all.map(r=>r.cid)).length} super PACs reported ${cash(sum(all))} from such individuals between ${date(all[0].date)} and ${date(all.at(-1).date)}.`)+
    articleView('Employee gifts to Public First',rankRows(rows),'Public First · FEC committee C00930503 · May and June 2026. Each bar opens the corresponding receipt.')+
    subhead('What crossed between the organizations?')+
    prose(`A separate ${anchor(recordUrl(transfer[0]),cash(sum(transfer))+' receipt','textlink')} at Public First names Public First Action as the contributor. Across the collected filings, ${unique(np.map(r=>r.cid)).length} committees reported ${cash(sum(np))} from that nonprofit. Those receipts identify the nonprofit as the source. They do not establish which of its donors funded a particular transfer.`,
      'The announcements, personal checks and nonprofit transfers should stay separate. None of these amounts enters the member profiles.')+
    sourceLinks([link('outside','Super PAC records','textlink',{by:'super'}),link('outside','Nonprofit transfers','textlink',{by:'nonprofit'}),external(fecCommittee('C00930503'),'Public First at the FEC')]);
}
function timingStory(){
  const c=channel();
  const base=groups.get(c);
  const monthsGrouped=groupBy(base,r=>r.date.slice(0,7));
  const years=Object.fromEntries(unique(base.map(r=>r.date.slice(0,4))).sort().map(y=>[y,y]));
  const year=pick(years,query.year,'2026');
  const list=Array.from({length:12},(_,i)=>{const key=year+'-'+String(i+1).padStart(2,'0');const items=monthsGrouped.get(key)||[];return {key,items,n:sum(items),i};});
  const max=Math.max(...list.map(x=>x.n),1);
  const series=list.map(x=>{
    const label=date(x.key)+' · '+cash(x.n);
    const bar=`<span class="vcol ${x.n===max?'peak':''} ${x.n<0?'loss':''}"><i style="height:${width(Math.abs(x.n),max)}"></i></span><span class="vmonth">${months[x.i].slice(0,3)}</span>`;
    return x.items.length?`<a href="${href('ledger',{by:c,month:x.key})}" title="${label}" aria-label="${label}">${bar}</a>`:`<span class="quiet">${bar}</span>`;
  }).join('');
  const top=descending(list,x=>x.n)[0];
  const yearNet=sum(list,x=>x.n);
  const september=employeeRows.filter(r=>r.date.startsWith('2026-09'));
  const filingRows=descending(Array.from(groupBy(september,'donor'),([key,rs])=>({name:donorMap.get(key).name,n:sum(rs),href:href('ledger',{donor:key,month:'2026-09'}),sub:wordCount(rs.length,'record')})),r=>r.n).slice(0,6);
  const chart=`<div class="chart-toolbar">${tabs(chan,'by',c)}${select('year','Select year',years,year)}</div>
    <div class="frame-intro">Net in ${year} · <b>${cash(yearNet)}</b> <span>Highest month · ${date(top.key)} · <b>${cash(top.n)}</b></span></div>
    <div class="vchart ${c}">${series}</div>${list.filter(x=>x.n<0).map(x=>caption(date(x.key)+' · '+cash(x.n)+' net as returns or voids outweighed payments.')).join('')}
    ${details('View monthly amounts',fieldList(list.filter(x=>x.items.length).map(x=>[date(x.key),link('ledger',cash(x.n)+' · '+wordCount(x.items.length,'record'),'textlink',{by:c,month:x.key}),true]))) }`;
  return prose(`Of the ${cash(totalsAll.employee)} in employee contributions, ${cash(sep)} appears in September 2026 alone. The study counts ${september.length} entries from ${unique(september.map(r=>r.donor)).length} employee groups that month. A joint gift may generate multiple entries.`)+
    articleView('Giving by month',chart,'Select a bar to examine the entries. A blank month has no rows, which can include months outside the observation period. October and November 2026 are incomplete: later reports can add gifts. '+channelNotes[c])+
    subhead('Inside September')+prose(`The largest employee group by dollars that month was ${esc(filingRows[0].name)} at ${cash(filingRows[0].n)}. Across all years, ${anchor(dlink(empDonors[0]),empDonors[0].name,'textlink')} leads the employee ranking. A single month gives a different view of the contributors.`)+
    articleView('Six largest employee totals in September',rankRows(filingRows,{numbered:true}),'September 2026 · net of returns dated in that month. Use the donor links to see the underlying rows.')+
    sourceLinks([link('ledger','All September employee records','textlink',{by:'employee',month:'2026-09'}),storyLink('concentration','Donor concentration'),storyLink('refunds','Refund dates')]);
}

function lobbyingStory(){
  const ordered=sorted(spend,r=>r.quarter);
  const metrics={reports:'Most reports',members:'Most sponsors & cosponsors'};
  const metric=pick(metrics,query.metric,'reports');
  const n=b=>metric==='reports'?b.filings.length:b.backers.length;
  const ranked=descending(bills,n).slice(0,6).map(b=>({n:n(b),text:String(n(b)),name:b.bill,sub:b.title,href:href('bill/'+b.id)}));
  const chart=rankRows(ordered.map(r=>({href:recordUrl(r),name:r.quarter,n:r.amount,sub:r.versions>1?wordCount(r.versions,'reported version'):''})));
  const first=ordered[0],last=ordered.at(-1),q3=ordered[2];
  const most=descending(bills,b=>b.filings.length)[0];
  const all=Object.values(reports);
  return prose(`Anthropic’s in-house lobbying expenses rose from ${cash(first.amount)} in the first quarter of 2025 to ${cash(last.amount)} in the third quarter of 2026. Compare the same quarter in consecutive years and expenses grew by ${pct(last.amount-q3.amount,q3.amount,1)}, from ${cash(q3.amount)}. The total here starts in 2025. Anthropic’s own reports for 2024 add ${cash(sum(gov.reports.filter(r=>r.own&&r.q.startsWith('2024')),r=>r.usd)*100)}.`)+
    articleView('Seven quarters of lobbying expenses',chart,'Anthropic includes payments to outside firms in its own expenses. The total excludes separate reports by those firms. Select a quarter to open its LD-2 report. This series uses the latest filing available in the study for each quarter, so an amended report replaces the earlier amount.')+
    subhead('What the lobbying reports name')+
    prose(`A separate review of in-house and outside lobbying reports from 2023 through 2026 links ${bills.length} numbered bills to ${all.length} reports. ${namedBillPeople.length} members on the November roster sponsored or cosponsored at least one. The same bill can appear in several filings.`,
      `${link('bill/'+most.id,most.bill+', the '+most.title,'textlink')}, appears in ${most.filings.length} reports and has ${most.backers.length} matched sponsors and cosponsors. The reports do not allocate lobbying expense to individual bills.`)+
    articleView('Which bills appear most often?',rankRows(ranked),'Reports count distinct filing identifiers per bill. The member view counts sponsors and cosponsors in the November roster. '+billCaution,select('metric','Rank bills by',metrics,metric))+
    sourceLinks([link('bills','All numbered bills','textlink',{topic:'named'}),link('outside','Expense reports','textlink',{by:'expense'}),link('ledger','Lobbyists’ personal gifts','textlink',{by:'lobbyist'})]);
}
function overlapStory(){
  const labels={'employee-pac-lobbyist':'All three','employee-lobbyist':'Employees + lobbyists','employee-pac':'Employees + PAC','pac-lobbyist':'PAC + lobbyists',employee:'Employees only',pac:'PAC only',lobbyist:'Lobbyists only',none:'No positive balance'};
  const chosen=pick(labels,query.group,'employee-pac-lobbyist');
  const group=overlap.get(chosen);
  const justLobby=overlap.get('lobbyist').length;
  const rows=descending(Object.entries(labels).map(([id,name])=>({name,n:overlap.get(id).length,text:String(overlap.get(id).length),href:href('members',{combo:id}),cls:id==='none'?'muted-bar':''})),r=>r.n);
  const rep=allThree.filter(m=>m.party==='R').length;
  return prose(`The employee series reaches ${countedMembers.employee} members, AnthroPAC reaches ${countedMembers.pac} and lobbyists reach ${countedMembers.lobbyist}. Some of the same names recur. Together these records reach <strong>${totalCovered} distinct members</strong>, or ${pct(totalCovered,people.length,1)} of the study roster.`,
    `Among the ${allThree.length} members with a positive balance in every category, ${rep} are Republicans and ${allThree.length-rep} are Democrats. Another ${justLobby} have only lobbyist contributions in these records.`)+
    articleView('Count each member once',rankRows(rows),'The eight groups are mutually exclusive. Open a bar to see the full list. Each member belongs to the group in which they have positive balances after refunds and voids.')+
    subhead('Who is in each group?')+
    articleView(labels[chosen],peopleLinks(sorted(group,compareName)),'Members on Nov 26, 2026 · '+wordCount(group.length,'member')+'. '+zeroNote,select('group','Members included',labels,chosen))+
    sourceLinks([link('members','Member directory','textlink'),link('methodology','Coverage periods','textlink')]);
}
function refundsStory(){
  const voids=pacRows.filter(r=>r.refund==='void'),issued=pacRows.filter(r=>r.amount>0);
  const original=sum(people,m=>m.originalPac);
  const refunds=descending(returned,r=>-r.amount).map(r=>({name:members.get(r.b).name,sub:date(r.date)+' · '+refundNames[r.refund],href:recordUrl(r),n:-r.amount,text:cash(r.amount)}));
  const earlier=sum(preReturns);
  const examples=`<div class="calc"><div><span>Original employee series</span><b>${cash(earlier)}</b></div><div><span>Four reversals</span><b>${cash(sum(returned))}</b></div>${lateRows.length?`<div><span>First filed Nov. 29 to Dec. 9, 2026</span><b>${cash(sum(lateRows))}</b></div>`:''}${foundRows.length?`<div><span>Added Dec. 27, 2026</span><b>${cash(sum(foundRows))}</b></div>`:''}<div><span>Updated net</span><b>${cash(totalsAll.employee)}</b></div></div>`;
  return prose(`The original employee table assigns ${cash(earlier)} to the November roster. Four reversals reduce it to ${cash(earlier+sum(returned))}.${lateRows.length?` ${wordCount(lateRows.length,'gift','gifts')} first filed in reports received Nov. 29 to Dec. 9, 2026 add ${cash(sum(lateRows))}.`:''}${foundRows.length?` ${wordCount(foundRows.length,'entry','entries')} this ledger added on Dec. 27, 2026 ${foundRows.length===1?'adds':'add'} ${cash(sum(foundRows))}.`:''} The net is ${cash(totalsAll.employee)}. Of these four, three were returned by recipients. The largest reversal happened before the money could reach a campaign.`+(briefIs('blunt-rochester-refunds')?` Refunds that the study had already taken out are not here. ${memberText('bluntrochester')}’s campaign also received and returned gifts of other Anthropic employees in September 2026. ${link('analysis/blunt-rochester-refunds','See those refunds','textlink')}.`:'')+` Committees of ${['craig','carter','degette','gottheimer','krishnamoorthi','magaziner'].map(k=>memberText(k)).join(', ')} and ${memberText('pappas')} returned some employee gifts too, and only what they kept is counted. ${link('methodology','How returns were checked','textlink',{section:'returns'})}.`)+
    articleView('From published rows to net dollars',examples+rankRows(refunds),'Source · '+external(studyFile(sourcePaths.employee),'Original employee entries')+'. Select a refund to see its filing and possible related entries.')+
    subhead('The check that never arrived')+
    prose(`An earmark for ${memberText('bluntrochester')} appeared on the conduit’s Sept 20, 2026 report lines. A second entry on that same date reversed it. Matching identifiers link the entries. Treating the ${cash(-returned.find(r=>r.source==='conduit').amount)} as campaign money would leave out half the record.`,
      `The other three refunds are in committee filings linked to ${memberText('khanna')}, ${memberText('markey')} and ${memberText('matsui')}. The ledger pairs each with the same donor and committee, preserving uncertainty where two receipts are possible.`)+
    subhead('How to count a voided PAC check')+
    prose(`AnthroPAC reports ${cash(sum(issued))} in positive disbursements and ${voids.length} voids worth ${cash(-sum(voids))}, leaving ${cash(totalsAll.pac)}. Earlier published member totals summed to ${cash(original)}. The ledger here uses the PAC’s own lines through the later reporting cutoff and keeps recipient-side corrections separate.`,
      'When a recipient reported a second receipt for a payment, the study’s reconciliation kept the single disbursement. Subtracting a recipient-side reversal again could turn one payment into two adjustments.')+
    articleView('AnthroPAC voids',rankRows(voids.map(r=>({name:members.get(r.b).name,sub:date(r.date),n:-r.amount,text:cash(r.amount),href:recordUrl(r)})),{c:'pac'}),'Voids show the amount that reversed. A member can still have a positive balance from another payment.')+
    sourceLinks([link('ledger','All negative entries','textlink',{type:'returns'}),storyLink('identities','Partial lobbyist refunds'),external(studyFile(sourcePaths.conduit),'Conduit lines'),external(studyFile(sourcePaths.pac),'PAC disbursements')]);
}
function identitiesStory(){
  const cases=lobbyRows.filter(r=>r.evidence);
  const withKind=k=>cases.filter(r=>r.evidence.kind===k);
  const matching=withKind('honoree'),shares=withKind('share'),partial=withKind('net');
  const payee=withKind('payee')[0];
  const block=(entries,label)=>'<div class="line-list">'+entries.map(r=>{
    const m=members.get(r.b);
    return anchor(recordUrl(r),`<span><strong>${esc(m.name)} · ${shortSeat(m)}</strong><small>${esc(label(r))}</small></span><b>${cash(r.amount)}</b>`);
  }).join('')+'</div>';
  const netted=sum(partial,r=>r.evidence.amount);
  return prose(
    `Look up two entries on lobbyist ${external(ldaView(matching[0].url),'Stoney Burke’s disclosure','textlink')} and you will find the names of ${memberText('carter-tx')} of Texas and ${memberText('moore-ut')} of Utah. Follow the money by donor, date and amount and you arrive in two different states.`,
    `The committee linked to Georgia’s ${memberText('carter-ga')} reported the ${cash(matching[0].amount)} contribution. The committee linked to West Virginia’s ${memberText('moore-wv')} reported the ${cash(matching[1].amount)} contribution. Together, those two entries account for ${cash(sum(matching))}.`)+
    articleView('Whose campaign reported the receipt?',block(matching,r=>date(r.date)+' · Honoree as filed · '+r.honoree),
      'Each row starts with the member linked to the receiving committee. The second line preserves the honoree on the LD-203 disclosure. Select a row to compare the two filings.')+
    prose('The study gives priority to the identifying number on the campaign receipt. The difference changes the assignment of these particular entries. It says nothing about whether the named lawmakers appear elsewhere in the ledger, or why the forms differ.')+
    subhead('One contribution, two senators')+
    prose(`A joint fundraising committee can appear on a single disclosure and in multiple member records. Amy Tejral listed ${cash(shares[0].evidence.asReported)} for the Coons Hickenlooper Victory Fund. Each senator’s campaign reported its share on the following day.`)+
    articleView('One gift divided between campaigns',block(shares,r=>date(r.evidence.date)+' · '+r.evidence.filer),
      'The two attributed amounts add up to the original gift. The common disclosure identifier connects the shares in the download.')+
    subhead('When a campaign gives money back')+
    prose(`Two further entries show how the date of a gift can differ from the date that determines its net value. Kirsten Chadwick disclosed ${cash(sum(partial,r=>r.evidence.asReported))} across these gifts. The two campaigns later returned ${cash(netted)}, leaving ${cash(sum(partial))} in the study.`)+
    articleView('Amounts after partial refunds',block(partial,r=>cash(r.evidence.asReported)+' disclosed · '+cash(r.evidence.amount)+' returned '+date(r.evidence.date)),
      'These lobbyist records already include the refunds. Employee and PAC reversals appear separately as negative entries in the ledger.')+
    subhead('One more reason to read both forms')+
    prose(`A ${anchor(recordUrl(payee),cash(payee.amount)+' disclosure','textlink')} lists “${esc(payee.recipient)}” as payee and “${esc(payee.honoree)}” as honoree. The receiving committee’s filing links the contribution to ${memberText(members.get(payee.b))}. In the recipient directory, the original payee spelling stays visible so the match can be retraced.`,
      'These are personal contributions by lobbyists registered to work for Anthropic during the relevant quarter. Registration alone cannot show that the company directed a gift.')+
    sourceLinks([link('ledger','All seven member entries','textlink',{type:'matched'}),external(studyFile(sourcePaths.ld),'Published lobbyist table'),storyLink('refunds','Other returns and voids')]);
}
function storyPage(s){
  if(!s)return missing('analysis','analysis');
  setTitle(s.title);
  const views={...studyViews,parties:partyStory,concentration:donorStory,employers:employerStory,posts:postingStory,seats:seatsStory,identities:identitiesStory,joint:jointStory,'public-first':publicFirstStory,timing:timingStory,lobbying:lobbyingStory,overlap:overlapStory,refunds:refundsStory};
  const near=findings().filter(f=>f.slug!==s.id&&f.place===storyPlace[s.id]).sort((a,b)=>b.update-a.update).slice(0,3);
  return container(bread([[null,s.topic]])+
    `<article class="story"><header><div>${stamp(s.topic)}<h1>${esc(s.title)}</h1><p class="lead">${esc(s.description)}</p>
    <div class="article-meta"><span>${esc(s.period)}</span>${shared('Copy story link')}</div></div>${artSvg(s.id)}</header>
    <div class="article-body">${typeof pageTop==='function'?pageTop('analysis/'+s.id,views[s.id]()):views[s.id]()}${note('The records describe documented activity and connections. They do not establish a motive or an effect on a decision. '+link('methodology','Read the methodology','textlink')+'.')}</div>
    </article><section>${band('More on this subject',link('subject/'+shelfHome(...storyPlace[s.id].split('-')).key,'All on this subject','textlink'))}<div class="find-lines">${near.map(f=>findingLine(f,'','h3')).join('')}</div></section>`);
}

const comparisonPath='figures/EM11-gifts-by-month-anthropic-beside-four-employers/';
function employerStory(){
  const fields={employee:'Employee gifts',pac:'Company PACs',super:'Super PAC receipts',lobbying:'Lobbying expenses'};
  const values={employee:Object.fromEntries(companies.map(c=>[c,employers.stats[c].amount])),...employers.totals};
  const field=pick(fields,query.measure,'employee'),metric=values[field];
  const label={
    employee:'Net employee gifts to committees of members on the '+date(studyDate)+' roster, Jan 2025 – Nov 2026. The last two months have incomplete coverage. Employer wording and subsidiary coverage differ.',
    pac:'Member-linked contributions from the company PACs, including voids and returns. Jan 2025 through Nov 23, 2026. The study found a gap in Google PAC coverage for Oct 15–24, 2026.',
    super:'Individual receipts reported by FEC-classified super PACs, Jan 2025 through Nov 23, 2026. Hybrid PACs and joint fundraising memo entries are excluded.',
    lobbying:'In-house expenses, Jan 2025 – Sep 2026. Microsoft uses a different accounting method. Separately registered subsidiaries are outside the totals. Reported amounts are rounded.'
  };
  const rows=descending(companies,c=>metric[c]).map(c=>({name:companyNames[c],n:metric[c],cls:c==='anthropic'?'employee':'rest',
    sub:field==='employee'?cash(employers.stats[c].median)+' median gift · '+count(employers.stats[c].names)+' names':''}));
  const arr=Object.entries(employers.stats);
  const g=employers.stats.google;
  const chart=rankRows(rows)+`<div class="calc"><div><span>Anthropic</span><b>${cash(metric.anthropic)}</b></div><div><span>Four other firms together</span><b>${cash(sum(companies.slice(1),c=>metric[c]))}</b></div></div>`;
  const selected=pick({employee:true,pac:true},query.series,'employee');
  const fave=pick(companyNames,query.firm,'anthropic');
  const focus=employers[selected];
  const val=m=>focus[m.id]?.[fave]||0;
  const ms=descending(people.filter(m=>personMatches(m,query.q)),val);
  const pag=pagination(ms.length,10);
  const roster=pag.take(ms).map(m=>({name:m.name,sub:partySeat(m)+' · '+m.chamber,n:val(m),href:mlink(m,{view:'sources'})}));
  const tools=filterbar([filter('Member or district'),select('firm','Employer',companyNames,fave),select('series','Comparison series',{employee:'Employees',pac:'PAC'},selected)]);
  const lookup=tools+resultbar(ms.length,'members',(query.q?resetLink('analysis/employers',{measure:field,firm:fave,series:selected}):'')+exportButton('five-employers',ms,employerCsv,'All five in CSV'))+
    (ms.length?rankRows(roster,{max:Math.max(1,...people.map(val)),c:selected})+pag.html:noResults('analysis/employers'));
  return prose(`In this matched comparison, people who listed Anthropic as their employer accounted for <strong>${cash(employerTotal)}</strong> in contributions linked to the November roster. People who listed Google, Microsoft, Goldman Sachs or Amazon accounted for <strong>${cash(fourTotal)}</strong> combined.`,
    `The number of contributors does little to explain the difference. The study groups ${employers.stats.anthropic.names} names under Anthropic, with a median gift of ${cash(employers.stats.anthropic.median)}. Google alone has ${count(g.names)} names and a median of ${cash(g.median)}. A name under one employer can represent more than one person, and the same person can appear under different employers.`)+
    articleView('Compare the five employers',chart,label[field]+' These four measures use different records and must remain separate.',select('measure','Comparison measure',fields,field))+
    subhead('The PAC comparison runs the other way')+
    prose(`The four other companies’ PACs reported ${cash(sum(companies.slice(1),c=>employers.totals.pac[c]))} to member-linked committees. AnthroPAC reported ${cash(employers.totals.pac.anthropic)}. The other four each exceed AnthroPAC on this measure. The employee figures describe personal contributions.`)+
    info(`<b>Why this page differs from the directory.</b> All five companies here use a second count of filings from January 2025 onward. The archive includes filings through Dec 3, 2026, with varying coverage and conduit reports through Nov 23. The study matches entries across reports, applies corrections, removes the reversed earmark and keeps positive member balances for each employer. Its Anthropic total covers ${employers.stats.anthropic.members} members. The main profiles use an earlier file starting in 2022 with the four returns shown in the ${storyLink('refunds','refund analysis')}. These overlapping totals answer different questions.`)+
    articleView('Look up a member in the comparison',lookup,'This table uses the five-employer basis above. Open a name to see the member’s standard profile and sources. A negative PAC figure reflects net returns. The CSV includes both measures for all five firms.')+
    sourceLinks([external(studyFile(em12+'EM11/totals.tsv'),'Five-employer totals'),external(studyFile(comparisonPath+'record/lines_recipe.tsv'),'Line corrections'),external(studyFile(comparisonPath+'LIMITS.md'),'Matching limits'),external(studyFile(em12.replace('record/','LIMITS.md')),'PAC and expense coverage')]);
}


function postingStory(){
  const w=pick(windowNames,query.window,'both'),x=posts[w];
  const dates={w1:'Oct 27 – Nov 26, 2026',w2:'Nov 27 – Dec 4, 2026',both:'Oct 27 – Dec 4, 2026'};
  const n=Object.keys(x.people).length;
  const [first,second,last]=x.estimates;
  const h=(row,role=0)=>{
    const a=row.cells[role*2],b=row.cells[role*2+1];
    return {n:a/(a+b),name:role?'Without employee gifts':'With employee gifts',cls:role?'rest':'employee',sub:a+' of '+(a+b)+' members',text:pct(a,a+b,1)};
  };
  const chart=x.estimates.map((r,i)=>`<section class="posting-row"><h3>${postMetrics[i]}</h3>
    ${rankRows([h(r),h(r,1)],{max:1})}
    ${caption('Odds ratio '+r.ratio.toFixed(2)+' · 95% confidence interval '+r.lo.toFixed(2)+'–'+r.hi.toFixed(2))}</section>`).join('');
  const source='expected/analysis_'+w+'/';
  const combined=posts.both.estimates;
  const menu=tabs(windowNames,'window',w);
  return info('<b>Draft research.</b> The study had two AI models classify each post separately under the same codebook. The post collection and the links between accounts, members and filings still await an independent source audit.')+
    prose(`Across both windows, ${h(combined[1]).text} of members with employee contributions posted criticism of Nvidia or Jensen Huang, compared with ${h(combined[1],1).text} of those without. But a member who never wrote about the topic also counted as someone who never criticized them.`,
      `Restrict the comparison to members who posted on the subject and the rates draw closer, to ${h(combined[2]).text} and ${h(combined[2],1).text}. The study’s topic includes Nvidia and Huang as well as advanced chip exports, diversion and smuggling involving China.`)+
    articleView('Change the time window',menu+`<p class="frame-intro">${dates[w]} · ${n} members in the study</p>`+chart,
      'The first two comparisons include all covered members. The last includes only those who posted on the subject. Odds ratios compare the gift group with the group without gifts. Intervals come from the original study. The full width stands for 100%.')+
    subhead('Why the denominator matters')+
    prose(`In this view, ${h(first).sub} with gifts posted on the topic, as did ${h(first,1).sub} without gifts. That difference in participation changes the overall criticism rate. Among the posters, the 95% confidence interval for the odds ratio runs from ${last.lo.toFixed(2)} to ${last.hi.toFixed(2)}. It includes 1, the value for equal odds. It does not establish that the groups are identical.`,
      'The researchers added the participation comparison after seeing the first results. Members also differ in party, committee assignments and posting frequency. These comparisons cannot show that a gift changed a post. The study classified a post as critical or hostile only when both primary classifications agreed. The models received no donation data or separate author labels, though a post could identify its author.')+
    later(postingByGiftSize,{say:'Opening the gift brackets…',tall:560})+
    subhead('What went into the study')+
    prose('The first window covers all 533 members. Five lacked complete account coverage for the later window, so the hearing-week and pooled results cover 528. Collection ended just before 6:44:10 p.m. Central on December 4, 2026. The analysis keeps the original study’s frozen employee-gift indicator. The website’s later refund changes do not enter this comparison.',
      'The author also posted on the topic. Two collected posts quoted him. The study reports that setting them aside left the main member counts unchanged. '+external(studyFile('expected/author_posts_sensitivity.tsv'),'See that comparison')+'.')+
    sourceLinks([exportButton('posting-comparison',postExport()),external(studyFile(source+'member_table.tsv'),'Window member table'),external(studyFile(source+'results_or.tsv',second.row),'Published estimates'),external(studyFile('METHODS.md'),'Coding and coverage'),external(studyFile('expected/analysis_report.md'),'Full draft report')],'Sources for the time windows');
}
