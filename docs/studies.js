'use strict';
// Every comparison retains its own universe, vintage and measures.
// A figure in a title or description is computed from the data; small counts are written as words (numberWord in government.js loads after these lists).
const titleWords=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const titleNumber=n=>n<=12?titleWords[n]:count(n), titleLead=n=>n<titleWords.length?titleWords[n][0].toUpperCase()+titleWords[n].slice(1):count(n), titleAny=r=>channelOrder.some(k=>r[k]>0);
const studyDetails=[
  ['hearing','Senate Banking','Who spoke at the export controls hearing?',`The webcast captions identify ${atlas.hearing.roster.filter(r=>r.cue).length} senators. ${titleLead(atlas.hearing.roster.filter(r=>r.cue&&titleAny(r)).length)} had a positive balance in at least one of ${titleNumber(channelOrder.length)} contribution categories. The comparison with other senators puts that number in perspective.`,'Dec 3, 2026'],
  ['chairs','House committees',`${titleLead(unique(atlas.chairEvents.map(e=>e.b)).length)} chairs, ${titleNumber(unique(atlas.chairEvents.map(e=>e.b)).length)} committee records`,`${titleLead(unique(atlas.chairEvents.map(e=>e.b)).length)} House chairs asked Nvidia’s Jensen Huang to appear. Their committees’ records include a closed roundtable, testimony from an Anthropic co-founder and a witness who disclosed advisory work.`,'Mar 2025 – Dec 2026'],
  ['same-day','Giving patterns','When colleagues give on the same day',`At ${unique(atlas.sameDay.map(r=>r.employer)).length} employers, how often did two people give to the same member on the same date? Compare what the filings show with what happens when you reshuffle the dates.`,'Gifts since Jan 2025'],
  ['chips','Export controls',`${titleLead(sum(atlas.chip,r=>r.versions.length))} chip bills and one defense proposal`,`${titleLead(atlas.chip.filter(r=>r.match!=='Not by name').length)} of ${titleNumber(atlas.chip.length)} legislative proposals appear by title or in modified form in the December 8 defense text. The fifth leaves a narrower trace.`,'Dec 8, 2026 text'],
  ['frontier','Lobbying disclosures','Who named the FRONTIER Act?',`${titleLead(atlas.forum.filter(r=>r.forum&&r.named==='yes').length)} of ${titleNumber(atlas.forum.filter(r=>r.forum).length)} companies on the Frontier Model Forum’s membership list of December 8 named H.R. 9925 in the quarter’s reports. The wider set of filings reveals how rarely a report spells out a position.`,'Third quarter of 2026'],
  ['commerce','Committee referrals','Where the House sent its AI bills',`Energy and Commerce received ${atlas.byCommittee.find(r=>r.panel==='IF00').n} of 284 measures in an early count. Compare employee gifts to members of the committee with gifts to the rest of the matched House.`,'Nov 23, 2026 snapshot'],
  ['advisers','Government service','Who represented Anthropic in Washington?','Lobbying reports give a partial picture of government experience. An advisory council announced in 2025 is a separate roster.','Reports through Sep 2026'],
  ['pauses','Two policy debates','Who backed chip limits and called for data center restrictions?',`${titleLead(atlas.overlap.length)} members appear in the records on chip export limits and in a separate search for proposed limits on data centers. The evidence ranges from bill sponsorship to a local request.`,'Records of Nov–Dec 2026'],
  ['activity','AI legislation','How often did AI show up in Washington?','A decade of lobbying reports shows growing use of AI language. Another count follows AI measures introduced in the 119th Congress.','2016–25 filings · 2025–26 bills'],
  ['states','Beyond Congress','Where the state money went',`Anthropic gave ${cash(atlas.associations.find(r=>r.name==='Republican Governors Association').amount)} to the Republican Governors Association and ${cash(atlas.associations.find(r=>r.name==='Democratic Governors Association').amount)} to the Democratic one. Separate records cover employees’ personal giving and the Texas PAC.`,'Oct 2023 – Dec 2026'],
  ['letter','Public advocacy',`The ${atlas.signers.length} signatures on the Nvidia letter`,'A letter asked the Justice Department to investigate what Nvidia knew about chip smuggling and how it responded. See the signers’ stated affiliations and how the count changes with the definition of a funding connection.','Nov 18, 2026'],
  ['advocacy','Policy advocacy',`What ${titleNumber(unique(atlas.advocacy.filter(a=>a.kind!=='alternative').map(a=>a.org)).length)} groups published on chip controls`,`The source search found ${atlas.advocacy.filter(a=>a.kind!=='alternative').length} entries, from original articles to multiple signatures on a single letter. See how the comparison changes when you count only original pieces.`,'Oct 2023 – Dec 2026'],
  ['journalism','Reporting and grants','What a byline can tell us',`Two writers who held Tarbell fellowships earned credits on ${atlas.timePages.filter(p=>p.selected).length} of TIME’s ${atlas.timePages.length} profile pages. A second set of records tracks fellowships, newsroom grants and coverage of Nvidia.`,'Aug – Nov 2026'],
  ['evaluators','Testing AI systems',`Who could evaluate the ${titleNumber(Object.keys(signatories).length)} companies?`,`The same organizations appear across the AI testing field. Compare ${Object.keys(atlas.accord).length} potential evaluators, public bodies and service providers with the ${titleNumber(Object.keys(signatories).length)} companies that signed the accord in September. Two more were announced in December.`,'Oct 9, 2026'],
  ['routes','Research funding',`${titleLead(Object.keys(broaderRoutes).length)} ways to trace a link to Anthropic`,'The direct relationship is only one question. Widen the definition to include shared funders, investors and personnel, and the pattern changes.','Oct 2026'],
  ['metr','Research funding',`Inside METR’s $${atlas.metr.total/100000000} million announcement`,'METR described new funding commitments over six months. Public grant records answer a different question. Here is how far they can take the reconstruction.','Aug 14, 2026 announcement']
];
// This chart reproduces the original first month. The window tabs in analysis.js apply only to the preceding chart.
function postingByGiftSize(){
  const key='posting-by-gift-size', rows=data.analyses.tables[key];
  const first=rows[0], last=rows[rows.length-1];
  const share=(r,col)=>pct(r.critical_posters,r[col]);
  const unit=(r,col)=>`<td><strong>${share(r,col)}</strong><span>${r.critical_posters} of ${r[col]}</span>
    <i aria-hidden="true"><b style="width:${width(r.critical_posters,r[col])}"></b></i></td>`;
  const chart=`<div class="post-brackets">
    <p>Draft study · ${date(first.post_start)} to ${date(first.post_end)} (Central time) · ${count(sum(rows,r=>r.members))} members</p>
    <p>Personal gifts from people who listed Anthropic as their employer, grouped by the study’s original net total for committees linked to each member.</p>
    <table aria-label="Members with a post criticizing Nvidia or Jensen Huang, by total employee gifts">
      <thead><tr><th scope="col">Total gifts</th><th scope="col">Among all members</th><th scope="col">Among those who posted on the topic</th></tr></thead>
      <tbody>${rows.map(r=>`<tr><th scope="row">${esc(r.gift_bracket)}</th>${unit(r,'members')}${unit(r,'subject_posters')}</tr>`).join('')}</tbody>
    </table></div>`;
  const published=first.criticism_url.split('#')[0];
  return articleView('Criticism by gift size in the first month',chart,
    'Both columns count members with at least one post criticizing Nvidia or Jensen Huang. The right column leaves out members with no recorded post on the topic. Bars run from zero to one hundred percent.')+
    prose(`From the lowest gift bracket to the highest, the share of members who posted criticism rose from ${share(first,'members')} to ${share(last,'members')}. The share posting on the topic rose from ${pct(first.subject_posters,first.members)} to ${pct(last.subject_posters,last.members)}. Among those who posted on the topic, the study found no clear trend in criticism (p = ${Number(first.among_posters_trend_p).toFixed(2)}).`,
      `The study used its original gift totals, including gifts to joint fundraisers. The receipts ran from ${date(first.gift_start)} to ${date(first.gift_end)} and overlapped the posting window. Later corrections are outside this comparison.`,
      'Reposts count. The collection could have missed accounts, media or reposts. Some groups are small. The researchers added the comparison among posters after seeing the first results. The figures cannot show that a gift caused a post.')+
    sourceLinks([exportButton(key,rows,x=>x,'Gift brackets as CSV'),external(published,'Published bracket results'),
      external(first.members_url,'First-month member table'),external(first.codebook_url,'Coding rules'),external(first.limits_url,'Study limits')],'Sources for the gift brackets');
}

const studyViews={hearing:hearingStudy,chairs:chairsStudy,'same-day':daysStudy,chips:chipsStudy,frontier:frontierStudy,commerce:commerceStudy,advisers:lobbyStudy,pauses:pausesStudy,activity:activityStudy,states:statesStudy,letter:letterStudy,advocacy:advocacyStudy,journalism:journalismStudy,evaluators:testingStudy,routes:routesStudy,metr:metrStudy};
const topics={
  gifts:['same-day','timing','parties','concentration','employers','seats','identities','joint','overlap','refunds'],
  government:['hearing','chairs','chips','commerce','frontier','advisers','activity','pauses','lobbying','posts'],
  public:['states','public-first','letter','advocacy','journalism'],
  testing:['evaluators','routes','metr']
};
const topicNames={all:'All analysis',gifts:'Campaign giving',government:'Congress & policy',public:'Beyond Congress',testing:'AI evaluation'};
function gallery(){
  const list=scopeStories(), names=Object.fromEntries(Object.entries(topicNames).filter(([k])=>k==='all'||list.some(s=>topics[k].includes(s.id))));
  const view=pick(names,query.topic,'all');
  const needle=query.q||'';
  const match=list.filter(s=>(view==='all'||topics[view].includes(s.id))&&finds(s.search,needle));
  return filterbar([filter('Find a topic or title'),select('topic','Subject',names,view)])+
    (needle?foundLine(match.length):resultbar(match.length,'of '+list.length+' analyses',view!=='all'?resetLink():''))+
    (match.length?`<div class="story-grid">${match.map(s=>featureLink(s,true)).join('')}</div>`:needle?'':noResults());
}
function coverArt(id,draw){
  const {dark,accent,faint,teal,blue,paper}=palette;
  const {rect:R,line:L,dot:D,repeat:N}=draw;
  const lattice=(x,y,w,h,step,fn)=>N(w*h,i=>fn(x+i%w*step,y+Math.floor(i/w)*step,i));
  const trace=(pts,c,w)=>`<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const sheet=(x,y,c)=>R(x,y,63,76,c,2)+N(6,i=>R(x+9,y+10+i*8,i===5?29:45,3,paper));
  const chip=(x,y,c)=>R(x,y,56,56,c,3)+R(x+9,y+9,38,38,paper,1)+R(x+14,y+14,28,28,c)+N(6,i=>R(x-7,y+7+i*8,8,3,c)+R(x+54,y+7+i*8,9,3,c)+R(x+7+i*8,y-7,3,8,c)+R(x+7+i*8,y+54,3,9,c));
  const mic=(x,y,c,h)=>D(x,y,10,c)+R(x-10,y,20,18,c)+D(x,y+18,10,c)+
    `<path d="M${x-16} ${y+16}a16 16 0 1 0 32 0" fill="none" stroke="${c}" stroke-width="3"/>`+R(x-2,y+33,4,h,c)+R(x-13,y+33+h,26,3,c);
  const art={
    hearing:()=>mic(45,41,dark,12)+mic(90,19,accent,34)+mic(135,41,dark,12)+R(17,94,146,6,dark),
    chairs:()=>N(3,i=>R(23+i*47,43-17*(i%2),40,37+17*(i%2),i===1?accent:dark,12)+R(20+i*47,73,46,19,i===1?accent:dark,3)+R(25+i*47,90,4,12,dark)+R(57+i*47,90,4,12,dark)),
    'same-day':()=>R(24,20,132,80,dark,3)+R(28,36,124,60,paper,1)+lattice(38,45,7,3,17,(x,y,i)=>D(x,y,5,[2,3,10,11,12,16,17].includes(i)?accent:faint))+R(46,12,5,17,teal)+R(129,12,5,17,teal),
    chips:()=>chip(26,32,dark)+chip(99,32,accent),
    commerce:()=>N(5,i=>L(38,60,127,20+i*20,i===2?accent:dark,i===2?6:2)+D(132,20+i*20,7,i===2?accent:dark))+D(37,60,18,accent),
    advisers:()=>N(5,i=>D(30+30*i,48-13*(i%2),13,i%2?accent:dark)+R(18+30*i,66-13*(i%2),24,32,i%2?accent:dark,5)),
    pauses:()=>chip(27,32,dark)+R(103,26,17,68,accent)+R(131,26,17,68,accent),
    activity:()=>N(9,i=>R(22+i*16,97-(10+i*i),11,10+i*i,i<6?dark:accent))+L(17,100,166,100,dark,2),
    states:()=>D(58,60,36,blue)+D(123,60,36,accent)+L(90,13,90,107,paper,4)+R(43,57,30,5,paper)+R(108,57,30,5,paper),
    advocacy:()=>N(4,i=>R(22+i*34,20+i*8,28,76-i*8,i===0?accent:dark)+N(4,j=>R(28+i*34,32+i*8+8*j,16,2,paper))),
    letter:()=>R(23,21,134,78,dark)+trace('22,22 90,70 158,22',paper,3)+D(90,71,13,accent),
    journalism:()=>R(20,18,140,85,dark,1)+R(29,27,122,13,paper)+R(29,47,52,47,accent)+N(6,i=>R(89,48+8*i,i===5?30:62,3,paper)),
    evaluators:()=>lattice(35,21,6,4,22,(x,y,i)=>D(x,y+4,(i%5)?7:4,[2,9,10,16,17,21].includes(i)?accent:i%5?dark:teal)),
    routes:()=>N(4,i=>L(36,21+i*26,133,60,i===2?accent:dark,3)+D(34,21+i*26,8,i===2?accent:dark))+D(133,60,23,accent)+D(133,60,12,paper),
    metr:()=>D(88,60,45,dark)+D(88,60,29,paper)+R(87,14,4,46,accent)+D(88,60,8,accent),
    frontier:()=>sheet(38,17,dark)+sheet(79,26,accent)
  };
  return art[id]();
}
const readNote=(title,copy,actions='')=>`<div class="source-callout">${stamp(title)}<p>${copy}</p>${actions}</div>`;
const fullDateTime=t=>t?t.split('.')[0]:'No label';
const snipURL=k=>href('analysis/'+k);
const lineBar=(value,max,css='')=>`<span class="study-track ${css}" aria-hidden="true"><i style="width:${width(value,max)}"></i></span>`;
const numeric=(k,digits=1)=>Number(k).toLocaleString('en-US',{maximumFractionDigits:digits});
const studyDetailsLink=(title,key)=>figRef(key,title,'LIMITS.md');
const actionUrl=(v,label)=>anchor(update({...v,p:null}),esc(label),'textlink');
function labeledRows(rows,head,css=''){
  return `<div class="study-list ${css}"><div class="study-head" aria-hidden="true">${head.map(k=>`<span>${esc(k)}</span>`).join('')}</div>${rows.map(fields=>`<div class="study-row">${fields.map((c,i)=>`<div data-label="${esc(head[i])}">${c}</div>`).join('')}</div>`).join('')}</div>`;
}

const hearingCounts={any:'Any of the three',employee:'Employees',pac:'PAC',lobbyist:'Lobbyists'};
const hearingRosters={matched:'Captioned speakers',all:'Full committee',other:'Other senators'};
const hearingRoll=()=>({matched:atlas.hearing.roster.filter(r=>r.cue),all:atlas.hearing.roster,other:atlas.hearing.other});
const seatsWith=(arr,key)=>arr.filter(r=>key==='any'?channelOrder.some(k=>r[k]>0):r[key]>0).length;
const hearingUrl='https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls/';
function hearingStudy(){
  const roll=hearingRoll(), key=pick(hearingCounts,query.by,'any');
  const rows=Object.entries(roll).map(([k,v])=>{
    const pos=seatsWith(v,key);
    return {name:hearingRosters[k],n:pos/v.length,text:pct(pos,v.length,1),sub:pos+' of '+v.length,cls:k==='other'||k==='all'?'rest':''};
  });
  const captioned=roll.matched;
  const balance=stats(channelOrder.map(c=>entry(hearingCounts[c],cash(sum(captioned,t=>t[c])),wordCount(seatsWith(captioned,c),'senator')+' of 23',c)));
  const all=pick({all:1,matched:1},query.list,'all');
  const method=pick({ld:1,plus:1},query.book,'ld');
  const membersShown=roll[all];
  const roster=membersShown.map(r=>{
    const display=r.lobbyist+(method==='plus'?r.added:0);
    return [anchor(mlink(members.get(r.b)),byline(members.get(r.b),34,`<small>${fullDateTime(r.cue)}</small>`)),moneyCell(r.employee),moneyCell(r.pac),moneyCell(display)];
  });
  return prose('On December 3, Senate Banking questioned Jensen Huang about U.S. export controls. The hearing study counted senators identified in the webcast captions, then checked three lines of giving to political committees linked to those senators.')+
    articleView('How common was a positive balance?',tabs(hearingCounts,'by',key,'study-switch')+rankRows(rows,{max:1}),
      'The 23 are part of the 24. The last group contains the 76 senators outside the committee. One senator can appear in multiple gift categories.')+
    prose('The difference between 19 of 23 and 58 of 76 is 6.3 percentage points. That gap is consistent with chance in the study’s two-sided Fisher test (p = 0.78). A speaker label says nothing about how a senator questioned the witness.')+
    subhead('Three separate lines for the 23 senators')+balance+
    note('Individual gifts by people listing Anthropic, AnthroPAC disbursements and gifts reported by outside lobbyists on LD-203 forms. The study used filings on hand November 26 and checked refunds and voids through December 9.')+
    readNote('A correction to the December 3 chart','The updated record removes a $7,000 gift that was refunded and a $3,500 PAC disbursement that was voided. Both involved committees linked to '+legislatorLink('B001303')+'.',links([figRef('BH1','Excluded entries','record/cut/lines_left_out.tsv'),storyLink('refunds','Track refunds')]))+
    subhead('The committee, in caption order')+
    prose('The time beside each name is the first matching caption label. Tim Scott opened before his first label. No label matched Tina Smith. The captions cannot establish whether she attended or spoke.')+
    filterbar([select('list','Roster',{all:'All 24 members',matched:'23 with a label'},all),select('book','Lobbyist records',{ld:'Hearing study · LD-203',plus:'Ledger · includes FEC'},method)])+
    resultbar(roster.length,'members',exportButton('banking-hearing',membersShown,hearingCsv))+
    labeledRows(roster,['Senator · first label','Employees','PAC','Lobbyists'],'hearing-list')+
    note('The member profiles also include FEC records for '+roll.all.filter(r=>r.added).map(r=>legislatorLink(r.b)+' (+'+cash(r.added)+')').join(', ')+'. Switch to the ledger to see those amounts in the last column. The comparison above always follows the hearing study.')+amendedHearing(roll.all)+
    sourceLinks([external(hearingUrl,'Senate hearing and video'),link('committee/SSBK','Senate Banking','textlink'),figRef('BH1','Webcast cues','record/who_spoke.tsv'),figRef('BH1','Contribution rows','record/card_rows.tsv'),studyDetailsLink('Counting rules','BH1'),storyLink('chairs','The House inquiry')]);
}
const houseRepo='huang-hearings-eight-leaders';
const houseFile='data/congress/research/money-trace-20261126/special/huang-hearings/all/tables/landmarks.tsv';
function chairsStudy(){
  const roster=atlas.chairEvents.map(e=>members.get(e.b)), c=channel();
  const actions=atlas.chairEvents.map(e=>{
    const p=committees.get(chairProfiles[e.b]);
    const extra=e.b==='M001199'?links([link('bill/119-hr6875','AI OVERWATCH Act','textlink'),ref(chairsRepo,'Committee vote','data/lobbying/raw/house/FA00/20260121/CRPT-119-FA00-Vote002-20260121.pdf')]):'';
    const contact=e.b==='M001199'?'Roundtable':'Testimony';
    return `<section><div class="pair-title"><h3>${legislatorLink(e.b)}</h3>${stamp(date(e.date))}</div>${link('committee/'+p.id,p.label,'textlink')}
      <p>${esc(e.text)}</p>${external(e.link,contact==='Roundtable'?'House recap':'Written statement')}${extra}</section>`;
  }).join('');
  const grp=roster.map(m=>committees.get(chairProfiles[m.id]));
  return prose('In November, the chairs of Foreign Affairs, Intelligence and the Select Committee on China asked for closed interviews. A November 23 announcement put Jensen Huang on December 1 and Nvidia general counsel Tim Teter on December 2. Both interviews took place on those days. The chairs of Foreign Affairs and the China panel released the transcripts on '+external('https://foreignaffairs.house.gov/news/press-releases/chairmen-mast-and-moolenaar-release-complete-transcript-of-jensen-huang-transcribed-interview','December 4')+' and '+external('https://foreignaffairs.house.gov/news/press-releases/chairmen-mast-and-moolenaar-release-complete-transcript-of-tim-teter-transcribed-interview','December 7')+'.')+
    articleView('The chairs’ campaign records',tabs(chan,'by',c,'study-switch')+
      rankRows(descending(roster,m=>m.totals[c]).map(m=>({name:m.name,n:m.totals[c],sub:committees.get(chairProfiles[m.id]).label+' · '+shortSeat(m),href:mlink(m)})),{c}),
      'All three profiles use the main congressional ledger. The lobbyist amounts require an individual match to Anthropic’s disclosures in the relevant quarter.')+
    subhead('How the committees compare')+rankRows(grp.map(p=>({name:p.label,sub:nActive(p.voters,c)+' of '+p.voters.length+' matched members',n:nActive(p.voters,c)/p.voters.length,text:pct(nActive(p.voters,c),p.voters.length,1),href:plink(p)})),{c,max:1})+
    note('Share with positive '+fullChan[c].toLowerCase()+' on the December 7 rosters. Some members serve on more than one committee. '+legislatorLink('K000389')+' was the ranking member of the China panel.')+
    subhead('What the House record shows')+`<div class="record-cards">${actions}</div>`+
    readNote('Following a proposal','Foreign Affairs voted 42–2 to report Brian Mast’s H.R. 6875 as amended on January 21, 2026. The committee vote and the later appearance of related language in a defense proposal are distinct steps.',storyLink('chips','Trace the language'))+
    sourceLinks([ref(houseRepo,'Interview announcements',houseFile),ref(chairsRepo,'Committee appearances','data/committees/rows/testimony.tsv'),ref(chairsRepo,'Legislative actions','data/lobbying/rows/committee_actions.tsv'),storyLink('hearing','Senate webcast')]);
}
const cuts={all:'All gifts',big:'$1,000 or more'};
function daysStudy(){
  const k=pick(cuts,query.cut,'all');
  const low=query.size==='all', size=low?'all':'hundred';
  const full=atlas.sameDay.filter(r=>r.cut===k);
  const a=full.find(r=>r.employer==='anthropic');
  const displayed=descending(full.filter(r=>low||r.lines>=100),r=>r.ratio??-1);
  const max=Math.max(...displayed.map(r=>r.ratio||0),1);
  const graph=displayed.map(r=>`<div class="ratio-row ${r.employer==='anthropic'?'highlight':''}"><div><strong>${esc(r.name)}</strong><small>${count(r.lines)} gifts</small></div>
    <div class="ratio-line">${lineBar(r.ratio||0,max)}<span style="left:${width(1,max)}"></span></div>
    <strong>${r.ratio===null?'—':r.ratio.toFixed(2)+'×'}</strong>
    <small>${count(r.same_day)} observed · ${numeric(r.mean,3)} average</small></div>`).join('');
  return prose('A gift counts when another giver listing the same employer gave to the same member that day. Both gifts count. A large donor pool creates more opportunities for dates to line up, so each employer gets its own comparison.')+
    articleView('Observed gifts divided by the shuffle average',
      filterbar([select('cut','Minimum gift',cuts,k),select('size','Sample size',{hundred:'100+ gifts',all:'All 21 employers'},size)])+
      `<div class="ratio-key"><span></span>1× marks the average of 1,000 shuffles</div><div class="ratio-table">${graph}</div>`,
      'Each bar compares counts for one employer. At 1×, the observed number equals the average after shuffling. A dash means the average was zero. The display threshold follows the selected gift size.',
      exportButton('same-day-'+k,displayed,dayCsv))+
    readNote('Inside the Anthropic bar',count(a.same_day)+' of '+count(a.lines)+' qualifying gifts line up with another giver’s date. The shuffles average '+numeric(a.mean,3)+'. '+count(a.runs_at_or_above)+' of '+count(a.runs)+' reached the observed count.')+
    subhead('Change the minimum gift')+
    prose('Across all qualifying amounts, OpenAI’s ratio is 1.99× and Anthropic’s is 1.97×. Among employers with at least 100 gifts of $1,000 or more, Meta leads at 3.10×. OpenAI has 90 such gifts. Choose “All 21 employers” to include smaller samples.',
      'The comparison starts January 1, 2025. It uses positive employee entries and excludes gifts marked fully refunded. Shuffling reassigns days within an employer and month, leaving the giver, member, committee and amount in place. The separate filing corrections in this study change the earlier published ratios.',
      'Dates can cluster around fundraisers, reporting schedules or popular campaigns. Even an unusual ratio cannot establish that an employer organized the gifts.')+
    sourceLinks([figRef('SD6','Counts and shuffles','record/employers.tsv'),studyDetailsLink('Corrections and method','SD6'),storyLink('timing','The September spike'),storyLink('employers','Five employers compared')]);
}

const defenseText='https://docs.house.gov/billsthisweek/20261207/NDAA27_HR_xml.pdf';
const chipModes={all:'All five proposals',title:'By title',text:'Revised language',partial:'Partial overlap'};
const chipMatch=x=>x.included?(x.match==='By title'?'title':'text'):'partial';
const chipSummary={
  chip_security:'The proposal takes the House committee’s approach. Location verification becomes one of four options for checking that chips reach their intended users.',
  overwatch:'The July 13 Senate amendment provides the closest match. The text retains a licensing requirement and 15-day notice, leaving out the earlier joint resolution procedure.',
  match:'The text narrows which equipment is covered and adds a five-year sunset relative to the introduced Senate bill.',
  blade:'The proposal appears under its own title in Subtitle B. The original legislation has one Senate bill in this set.',
  gain_ai:'A supply certification and a memory-bandwidth provision remain. The right of first refusal and the pricing test fall out. The study counts this as partial overlap only.'
};
function chipsStudy(){
  const mode=pick(chipModes,query.match,'all');
  const rows=atlas.chip.filter(a=>mode==='all'||chipMatch(a)===mode);
  const paths=rows.map(r=>`<section class="bill-track ${chipMatch(r)}"><div>${stamp(chipModes[chipMatch(r)])}<h3>${esc(r.name)}</h3>${caption(esc(r.where))}</div><div><p>${esc(chipSummary[r.id])}</p>
    ${r.versions.map(v=>`<div class="bill-step"><strong>${link('bill/'+v.id,legislation.get(v.id).bill,'textlink')}</strong><span>${legislatorLink(v.sponsor)} · ${date(v.introduced)}</span></div>`).join('')}</div></section>`).join('');
  return prose('Anthropic’s lobbying reports named nine bills from five proposals on chip exports. The House and Senate versions often shared a title or purpose. Comparing their provisions with the December 8 version of H.R. 11244 gives a more precise picture than a title search.')+
    stats([entry('By title','2 acts','3 bills'),entry('Revised language','2 acts','4 bills'),entry('Partial overlap','1 act','2 bills')])+
    subhead('Follow each proposal')+
    filterbar([select('match','How the text matches',chipModes,mode)])+resultbar(rows.length,'of 5 proposals',exportButton('chip-bills',chipRows(rows)))+
    `<div class="bill-tracks">${paths}</div>`+note('Each date is the bill’s introduction. Open the bill number for sponsors, referrals and lobbying reports. A mention in a filing alone cannot establish a lobbyist’s position.')+
    readNote('What the House voted on','On December 10 the House rejected H.Res. 1691, the rule for considering the defense measure, 197–224. On December 16 it voted down H.R. 11244, a defense bill with rules on chip exports, 205–216; the bill needed two thirds. S. 6088, a separate bill on chip exports, then passed the Senate on December 20 and the House on December 21, 331–0, and went to the President. This comparison covers the text of December 8 only.',links([...(briefIs('how-the-chip-bill-passed')?[link('analysis/how-the-chip-bill-passed','How the chip bill passed','textlink')]:[]),external(defenseText,'December 8 text'),external('https://clerk.house.gov/Votes/2026351','House roll call 351')]))+
    sourceLinks([figRef('MB1','Nine bill histories','record/bills.tsv'),figRef('MB7','Five text comparisons','record/acts.tsv'),studyDetailsLink('How the provisions were matched','MB7'),storyLink('hearing','The Senate hearing'),storyLink('pauses','Related data center proposals')]);
}
function frontierStudy(){
  const named=atlas.frontier, odd=named.filter(r=>!r.words.includes('9925'));
  const scope=pick({six:1,all:1},query.group,'six');
  const firms=atlas.forum.filter(r=>scope==='all'||r.forum);
  const cols=firms.map(r=>{
    const k=r.label.toLowerCase();
    return [orgMap.has(k)?orgLink(k,r.name):esc(r.name),count(r.reports),r.named==='yes'?'<strong class="employee">Yes</strong>':r.reports?'No':'No filing found'];
  });
  const chosen=pick({all:1,stated:1,none:1},query.position,'all');
  const rows=named.filter(r=>(chosen==='all'||(chosen==='stated'?!!r.position:!r.position))&&matches(norm(r.name+' '+r.firm+' '+r.words),query.q));
  const pg=pagination(rows.length,8);
  return prose('The study started with the six companies on the Frontier Model Forum membership page on December 8. It then searched third-quarter filings by those companies and their outside firms for the number of '+link('bill/119-hr9925','H.R. 9925','textlink')+'. Nvidia and SpaceXSI joined the forum '+external('https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/','on December 21')+' and are not in this comparison.')+
    articleView('Which companies named the bill?',tabs({six:'Forum members on December 8',all:'Four more companies included'},'group',scope,'study-switch')+
      labeledRows(cols,['Company','Reports read','H.R. 9925 named'],'three-list'),
      'The study groups Google with Alphabet. OpenAI named the Secure Frontier AI Act, a different title. The expanded list keeps xAI and X Corp. separate. A filing can discuss the subject without naming the bill.')+
    subhead('What the filings actually say')+
    prose('Across all clients the study found 26 reports naming the bill.'+(odd.length===1?' One of them, by '+esc(titleName(odd[0].name).replace(/ Inc$/,''))+', gives the bill’s name with another number.':'')+' Two stated opposition and two sought changes or particular provisions. The other 22, including Anthropic’s, name the bill without stating a position.')+
    filterbar([filter('Client, firm or words in a report'),select('position','Statement',{all:'All reports',stated:'Explicit position',none:'No position stated'},chosen)])+
    resultbar(rows.length,'of 26 reports',exportButton('frontier-filings',rows,frontierCsv))+
    (rows.length?frontierCards(pg.take(rows))+pg.html:noResults('analysis/frontier'))+
    sourceLinks([figRef('ME3','Company list','record/companies.tsv'),figRef('ME3','Reports','record/clients_naming.tsv'),figRef('ME3','Position wording','record/positions.tsv'),studyDetailsLink('Search and exclusions','ME3'),link('bill/119-hr9925','FRONTIER Act','textlink'),...(briefIs('who-lobbied-on-the-frontier-act')?[link('analysis/who-lobbied-on-the-frontier-act','Every report on the bill, by title or number','textlink')]:[])]);
}
const energyLabel=seat=>seat?'Energy and Commerce':'Other matched House members';
const reconciliationLabels={figure:'Published chart',pair_two:'First two pairs of entries',pair_three:'Three pairs of entries',plus_memos:'With memo entries reconciled',published_matching:'Published matching method'};
function commerceStudy(){
  const key=pick({mean:1,positive:1,total:1},query.value,'mean');
  const comparison=atlas.comparison.map(({total,positive,n},i)=>{
    const rate=key==='positive',v=rate?positive/n:key==='total'?total:Math.round(total/n);
    return {name:energyLabel(i===0),n:v,text:rate?pct(positive,n,1):cash(v),sub:positive+' positive · '+n+' members',cls:i?'rest':''};
  });
  const all=query.list==='all';
  const table=atlas.byCommittee.slice(0,all?undefined:7).map(r=>({name:committees.get(r.panel).label,href:plink(committees.get(r.panel)),n:r.n,text:count(r.n),cls:r.panel==='IF00'?'employee':'rest'}));
  const check=atlas.energyChecks.map(r=>[esc(reconciliationLabels[r.test]),cash(Math.round(r.group/54)),cash(Math.round(r.other/377)),r.ratio.toFixed(3)+'×']);
  const filterSet=atlas.energyMembers.filter(r=>matches(members.get(r.b).search,query.q));
  const pg=pagination(filterSet.length,12);
  const byMember=pg.take(descending(filterSet,r=>r.net)).map(r=>[legislatorLink(r.b),r.seat?'On panel':'Other House',cash(r.net)]);
  return prose('From January 1, 2025 through November 23, 2026, 284 measures met this study’s AI title rule. The House sent 55 to Energy and Commerce. The next largest count was 49 for the Senate Commerce Committee.')+
    articleView('AI bill referrals by committee',rankRows(table)+tabs({top:'Top seven',all:'All 31 panels'},'list',all?'all':'top','study-switch'),
      'A single bill can have more than one referral. The earlier count ends November 23. The quarterly series extends through December 4 and uses its own title rules.')+
    subhead('A like-for-like House comparison')+
    prose('Reports linked personal gifts to Anthropic through the donor’s employer or occupation. The study matched 54 panel members and 377 other House members, with the two groups kept disjoint. Both averages include members with zero dollars.')+
    articleView('The difference per member',tabs({mean:'Average',positive:'Share receiving',total:'Total'},'value',key,'study-switch')+
      rankRows(comparison,{max:key==='positive'?1:undefined}),'Average contributions reached $19,269.63 on the committee and $7,340.77 elsewhere. Dividing the unrounded means gives 2.63×. The study does not establish why members received different amounts.')+
    details('What if reports repeated a gift?',note('October and November filings were incomplete in this snapshot. The study compared five ways to handle possible repeated entries. All round to 2.6×.')+
      labeledRows(check,['Calculation','On panel','Other House','Ratio'],'hearing-list')+ref(energyRepo,'Reconciliation method','METHODS.md'))+
    subhead('Check the November amounts')+
    note('These net amounts use the November 23 study’s reporting window. Member profiles open the main ledger, which uses a longer period and later adjustments.')+
    filterbar([filter('Member, state or district')])+resultbar(filterSet.length,'of 431 members',exportButton('energy-members',filterSet,commerceCsv))+
    (filterSet.length?labeledRows(byMember,['Member','House group','Net amount'],'three-list')+pg.html:noResults('analysis/commerce'))+
    sourceLinks([ref(energyRepo,'Study and timing'),ref(energyRepo,'Referral totals','reference/BILLS_BY_COMMITTEE.tsv'),ref(energyRepo,'Committee and comparison groups','reference/GROUPS.tsv'),storyLink('activity','Quarterly series'),link('committee/IF00','December committee roster','textlink')]);
}
function lobbyStudy(){
  const all=atlas.lobbyists, byFirm=Array.from(groupBy(all,'org'),([id,rs])=>({id,rs}));
  const graph=descending(byFirm,r=>r.rs.length).map(({id,rs})=>({name:orgName(orgMap.get(id)),n:rs.length,sub:rs.filter(r=>r.job).length+' with a covered position entered',text:''+rs.length,href:href('organization/'+id),cls:id==='anthropic'?'employee':'rest'}));
  const role=pick({all:1,prior:1,inside:1,outside:1,gifts:1},query.role,'all');
  const rows=all.filter(r=>({all:true,prior:!!r.job,inside:r.inside,outside:!r.inside,gifts:donorMap.has('l-'+r.id)})[role]&&matches(norm(r.name+' '+r.firm+' '+r.job),query.q));
  const pg=pagination(rows.length,10);
  return prose('Federal lobbying reports and registrations list 49 lobbyist IDs for Anthropic from 2023 through the third quarter of 2026. Of those, 39 had a covered government position entered on a filing. An ID is the unit here. A person can hold more than one.')+
    articleView('Lobbyists by registrant',rankRows(graph),'The company listed ten in-house IDs. The remainder appeared at nine outside firms. The counts concern federal lobbying disclosures. They do not measure time, spending or work on a particular bill.')+
    subhead('Read the prior positions')+
    prose('The text comes from the latest nonempty covered-position field for each ID. Its filing date can be earlier than the last quarter the person appeared. Missing entries leave the employment history open.')+
    filterbar([filter('Lobbyist, firm or former office'),select('role','Roster subset',{all:'All lobbyists',prior:'Position listed',inside:'In-house',outside:'Outside firms',gifts:'Contribution records'},role)])+
    resultbar(rows.length,'of 49 lobbyist IDs',exportButton('lobbyists',rows,lobbyCsv))+
    (rows.length?lobbyCards(pg.take(rows))+pg.html:noResults('analysis/advisers'))+
    subhead('The advisory council')+
    prose('On August 27, 2025, Anthropic named 11 people to a National Security and Public Sector Advisory Council. This list follows that announcement. The council has changed since, and '+link('government/people','a newer list is here','textlink')+'. An advisory role alone does not indicate registration as a lobbyist.')+
    `<div class="fact-list">${atlas.council.map(r=>`<div><strong>${r.name==='Jon Tester'?legislatorLink('T000464'):r.name==='Roy Blunt'?legislatorLink('B000575'):esc(r.name)}</strong>${caption(esc(r.work))}</div>`).join('')}</div>`+
    sourceLinks([external(councilPage,'Council announcement'),figRef('AR2','Positions as filed','record/rows.tsv'),figRef('AR2','Council roster','record/council.tsv'),studyDetailsLink('Names and disclosure limits','AR2'),link('donors','Personal contributions','textlink',{by:'lobbyist'})]);
}

const pauseLabels={a:'Pause bill',b:'Post for a pause',c:'Other statement',d:'“Rein in” wording'};
const pauseSides={any:'All records',pause:'Explicit pause',bills:'Bills only'};
const simplifyQuote=s=>s.replace(/https?:\/\/[^\s;]+/g,'').replace(/ *; */g,' · ').replace('deciding words: ','').replace(/on the roster of HK1 by own posts/,'Qualified through the member’s own posts').replace(/\s+·\s+·/g,' · ').trim();
function pausesStudy(){
  const k=pick(pauseSides,query.test,'any');
  const rows=atlas.overlap.map(r=>({...r,evidence:r.evidence.filter(t=>k==='any'||(k==='pause'?t.kind!=='d':t.kind==='a'))})).filter(r=>r.evidence.length);
  const billOnly=unique(atlas.allRight.filter(r=>r.kind==='a').map(r=>r.b));
  const both=billOnly.filter(k=>atlas.chipGroup.includes(k));
  const other=billOnly.filter(k=>!atlas.chipGroup.includes(k));
  const graph=[{name:'Chip group',n:both.length/124,sub:both.length+' of 124',text:pct(both.length,124,1)}, {name:'Other members',n:other.length/409,sub:other.length+' of 409',text:pct(other.length,409,1),cls:'rest'}];
  const selectors=tabs(pauseSides,'test',k,'study-switch');
  const bothSides=rows.map(r=>`<section><div class="pair-title"><h3>${legislatorLink(r.b)}</h3>${subline(members.get(r.b))}</div>${details('Chip export record',note(esc(simplifyQuote(r.chip))))}
    ${r.evidence.map(t=>`<div class="decision">${stamp(pauseLabels[t.kind])}<p>${esc(simplifyQuote(t.record))}</p>${t.source?external(t.source,'Original post'):''}</div>`).join('')}</section>`).join('');
  return prose('Of the 124 members in the chip group, 117 sponsored or cosponsored legislation in five chip export bill families, in the bill records of mid-November 2026. Members who joined such a bill later are not counted. Seven more qualified through their own posts. The data center search included pause bills, posts, other statements and the words “rein in.”')+
    articleView('Who also backed a pause bill?',rankRows(graph),'These are sponsors or cosponsors of S. 4214, H.R. 9442 or S. 5889 in the records read December 11. The denominator is 533 members. A pause bill was less common in the chip group.')+
    details('The 20 sponsors and cosponsors outside the chip group',peopleLinks(sorted(other.map(k=>members.get(k)),m=>m.name)))+
    subhead('Change the definition')+prose('“Explicit pause” keeps conditional and local pauses but drops records based only on the phrase “rein in.” “Bills only” requires sponsorship or cosponsorship for the data center side.')+
    selectors+resultbar(rows.length,'of 124 members',exportButton('policy-overlap',crossRows(rows)))+
    `<div class="record-cards">${bothSides}</div>`+
    details('All 124 members in the chip group',peopleLinks(sorted(atlas.chipGroup.map(k=>members.get(k)),m=>m.name)))+
    readNote('Why nine is a lower bound','The systematic posts window ran from October 27 through December 4. The additional search for statements did not cover all 124 members equally. A local pause can differ from a national ban. Advocating controls on chip exports and limits on data centers can be part of the same policy position.')+
    sourceLinks([figRef('HK3','Chip group','record/left_side_124.tsv'),figRef('HK3','Data center evidence','record/right_side.tsv'),studyDetailsLink('Search boundaries and contrary examples','HK3'),storyLink('chips','Bill text comparison'),storyLink('posts','Posting study')]);
}
function activityStudy(){
  const strict=query.terms==='phrase',rate=query.scale==='share';
  const lobby=atlas.byYear.map(r=>({name:String(r.year),n:strict?r.clients_by_the_two_words:r.clients,sub:count(strict?r.reports_by_the_two_words:r.reports)+' reports',text:count(strict?r.clients_by_the_two_words:r.clients)}));
  const series=atlas.activity.map(r=>({name:r.quarter.replace('-',' '),n:rate?r.ai/r.total:r.ai,text:rate?pct(r.ai,r.total,2):count(r.ai),sub:(r.quarter==='2026-Q4'?'Through Dec 4 · ':'')+count(r.total)+' measures',cls:r.quarter==='2026-Q4'?'rest':'employee'}));
  return prose('In 2016, seven distinct lobbying clients had reports naming artificial intelligence or using the abbreviation AI. In 2022 the count was 197. In 2025 it was 994. The result depends on the words you count.')+
    articleView('Clients naming AI, by year',tabs({either:'AI or full phrase',phrase:'Full phrase only'},'terms',strict?'phrase':'either','study-switch')+rankRows(lobby),
      'The stricter rule requires “artificial intelligence” in the issue text. The other also counts AI as a standalone term. Each bar uses the latest quarterly reports in a register snapshot from April 2026. A client can appear in multiple years.',
      exportButton('ai-clients',atlas.byYear,yearCsv))+
    subhead('Bills and joint resolutions')+
    prose('In a separate count, the number of measures meeting the study’s AI title rule rose from 17 in the first quarter of 2025 to 66 in the third quarter of 2026. The last quarter is incomplete.')+
    articleView('AI measures introduced',tabs({count:'Number',share:'Share of all measures'},'scale',rate?'share':'count','study-switch')+rankRows(series),
      'The denominator for each share includes all bills and joint resolutions introduced in that quarter. The count ends December 4, 2026. Measures that address AI only in their text or summary can fall outside this rule.',exportButton('ai-measures',atlas.activity,quarterCsv))+
    stats([entry('Democratic sponsors','147','AI measures'),entry('Republican sponsors','138','AI measures'),entry('Independent sponsors','3','AI measures')])+
    note('These counts measure introductions. Seven of the 288 had passed the House in the record saved on December 8. Two more, '+link('bill/119-hr2385','H.R. 2385','textlink')+' and '+link('bill/119-hr5584','H.R. 5584','textlink')+', passed it on December 14. The lobbying and legislative time series use different units and dates. They cannot show that one drove the other.')+
    sourceLinks([figRef('AL1','Annual client table','record/bars.tsv'),studyDetailsLink('Search terms and false positives','AL1'),figRef('AB1','Quarterly table','record/quarters.tsv'),studyDetailsLink('Bill selection','AB1'),storyLink('commerce','Committee referrals')]);
}
const statePayers={company:'Company',people:'Individuals',pac:'Texas PAC'};
const stateKinds={state:'State politics',ballot:'Ballot measures',g527:'Section 527'};
const stateJump=(payer,q,title)=>link('analysis/states',title,'textlink',{payer,q,section:'entries'});
const stateInput='data/inputs/congress/research/money-trace-20261126/';
const alaskaStatement='https://elections.alaska.gov/doc/oep/2026/KREISS-TOMKINS,%20JONATHAN%20S.%20JKT_Gov_Eng_06.26.26-PWeb.pdf';
// Register lines the study's table lacks, added by this site (tools/state_additions.py).
const stateAdded={joined:'Second of two equal payments in the register',late:'Payment the study’s table lacks',refund:'Refund of a payment in the study’s table, under that payment’s date',new:'Payment after the study’s last date'};
const stateNote=()=>{
  const own=atlas.stateLines.filter(r=>r.payer==='company'), more=own.filter(r=>r.added), of=k=>more.filter(r=>r.added===k);
  const twice=of('joined'), rest=more.filter(r=>r.added!=='joined'), days=rest.map(r=>r.date).sort(), before=sum(own.filter(r=>!r.added));
  const was=name=>cash(sum(own.filter(r=>!r.added&&r.recipient.startsWith(name))));
  return `<b>Corrected on Dec. 23, 2026.</b> Florida’s register lists ${titleNumber(twice.length*2)} payments of ${cash(twice[0].amount)} that the study’s table had joined into ${titleNumber(twice.length)}: `+
    twice.map(r=>titleNumber(2)+' to '+(r.recipient.startsWith('Republican Party')?'the ':'')+esc(r.recipient)+' on '+date(r.date)).join(' and ')+`. This page now counts each one, so the company’s Florida total goes from ${cash(atlas.floridaGifts.before)} to ${cash(atlas.floridaGifts.after)}. `+
    `It also adds ${count(rest.length)} entries the table lacks, dated ${date(days[0])} to ${date(days[days.length-1])}, for ${cash(sum(rest))} after ${titleNumber(of('refund').length)} refunds. The company total goes from ${cash(before)} to ${cash(sum(own))}. The added Washington entries link to the report itself. The others link to the register’s search or download page.</p><p>Entries after Nov. 17, 2026 come from Illinois and Washington. Other registers were not all searched to the same date. The study’s own table still shows ${was('Republican Governors Association')} for the Republican Governors Association and ${was('Democratic Legislative Campaign Committee')} for the Democratic Legislative Campaign Committee.`;
};
const stateOpen=()=>`<b>Not counted.</b> GOPAC, a national Republican group, reports ${cash(atlas.stateOpen.gopac)} in 2026 from a contributor named Anthropic at an address in Tallahassee, Fla. The six national groups on this page list the company at San Francisco addresses. ActBlue’s nonfederal committee reports ${cash(atlas.stateOpen.actblue)} on ${date(atlas.stateOpen.actblueDate)} under the company’s name and San Francisco address. ActBlue passes gifts on to other groups, and its report does not name the final recipient.`;
const stateSource=r=>r.source?r.source:r.detail?repoPath(assoc,stateInput+(r.payer==='people'?'donor_state.tsv':'outside/company_read.tsv'))+'#L'+r.detail:repoPath(assoc,'tables/state_lines.tsv')+'#L'+r.row;
const stateSearch=r=>norm([r.recipient,r.date,r.giver,r.area,r.transfer,r.governor?'Governor':''].join(' '));
const stateNamesFiled=Array.from(groupBy(atlas.stateLines,r=>r.payer+'|'+r.recipient),([_,rs])=>({name:rs[0].recipient,payer:rs[0].payer,n:rs.length,search:norm(rs[0].recipient)}));
const namedCampaigns={'BLACKBURN, MARSHA':'B001243','Klobuchar, Amy Gov Committee':'K000367','Becerra for Governor 2026':'B000287','Katie Porter for Governor 2026':'P000618','BENNET FOR GOVERNOR':'B001267','Re-Elect Scott Wiener for State Senate 2024':'CAND:H8CA11116'};
function statesStudy(){
  const k=pick(statePayers,query.payer,'company');
  const base=atlas.stateLines.filter(r=>r.payer===k);
  const rows=base.filter(r=>(!query.type||r.kind===query.type||query.type==='governor'&&r.governor)&&matches(stateSearch(r),query.q));
  const pg=pagination(rows.length,14);
  const lines=pg.take(sorted(rows,r=>r.date)).map(r=>{
    const extra=r.giver?[r.giver,r.area.split(';').join(' / '),r.governor?'Governor campaign':''].filter(Boolean).join(' · '):r.transfer?'Into the company’s own PAC in '+r.transfer:r.added?stateAdded[r.added]+' · Added Dec. 23, 2026':'';
    return [(r.org?orgLink(r.org):esc(r.recipient))+(extra?caption(esc(extra)):''),external(stateSource(r),date(r.date)),cash(r.amount)];
  });
  const governors=Array.from(groupBy(atlas.stateLines.filter(r=>r.governor),'recipient'),([name,entries])=>({name,sub:fullNames[entries[0].area]+' · '+wordCount(entries.length,'entry','entries'),href:href('analysis/states',{payer:'people',q:name,section:'entries'}),n:sum(entries)}));
  const ofCompany=atlas.stateLines.filter(r=>r.payer==='company'),companyDays=ofCompany.map(r=>r.date).sort();
  const graph=atlas.associations.map(r=>({name:orgName(orgMap.get(r.org)),href:href('organization/'+r.org),n:r.amount,sub:wordCount(ofCompany.filter(x=>x.org===r.org).length,'entry','entries')}));
  const labels=Object.keys(namedCampaigns);
  const top=Array.from(groupBy(rows,'recipient'),([name,entries])=>({name,n:sum(entries),sub:wordCount(entries.length,'entry','entries'),href:update({q:name,p:null,section:'entries'})}));
  return prose('The state study separates payments by the company from personal gifts by people who listed it as their employer. A Texas PAC in the company’s name filed its own reports. The state table also includes ballot committees and national political organizations.')+
    stats(Object.entries(statePayers).map(([key,title])=>{
      const tx=atlas.stateLines.filter(x=>x.payer===key);
      return entry(title,cash(sum(tx)),wordCount(tx.length,'entry','entries'));
    }),'state-sums')+
    note(stateNote())+note(stateOpen())+
    note('The company column includes $530,000 to its own Tennessee PAC and $82,000 to its Georgia PAC. The study counts those transfers once. For Texas it counts the PAC’s payments and leaves out personal transfers into that PAC. Keep these figures separate from the congressional total.')+
    articleView('Company money to six national groups',rankRows(graph),`Company entries from ${date(companyDays[0])} to ${date(companyDays.at(-1))}. `+'Section 527 receipts in the company series, grouped by recipient. Open a group for its tax identifier and the contribution dates.')+
    articleView('Individual gifts to campaigns for governor',rankRows(descending(governors,r=>r.n)),
      'The published study marks 80 entries across ten campaigns for governor. Select a campaign to see the individual filings, including adjustments. The comparison covers the records found in each state. Search coverage and state rules differ.')+
    subhead('California and Alaska')+
    prose('The personal-giving table records $805,000 across 31 entries for Becerra for Governor 2026. A separate set of six entries names Jonathan Kreiss-Tomkins and totals $372,000. The figures cover only the contributions in this employer-based study.')+
    prose(legislatorLink('B000287')+' represented California in the House and served as U.S. health and human services secretary. '+external(alaskaStatement,'Jonathan Kreiss-Tomkins')+' described his 2013–2023 service in the Alaska House in the candidate statement he submitted for the 2026 governor’s race.')+
    links([stateJump('people','Becerra','Becerra gifts'),stateJump('people','Kreiss-Tomkins','Kreiss-Tomkins gifts'),stateJump('people','Katie Porter','Porter gifts'),stateJump('people','Bennet','Bennet gifts')])+
    details('State and federal campaigns',labels.map(x=>note(legislatorLink(namedCampaigns[x])+' · '+stateJump('people',x,x))).join('')+caption('These links connect the same candidates across different offices. The federal study’s donor universe, contribution limits and dates differ. Scott Wiener’s state campaign has a separate committee from his House campaign.'))+
    '<h2 class="story-heading" id="read-entries">Read the entries</h2>'+
    note('Open a date for the source row. In the individual records the name beneath each recipient is the giver as filed, followed by the state register or registers.')+
    filterbar([filter(k==='people'?'Recipient, giver or date':'Recipient or date'),select('payer','Source',statePayers,k),select('type','Kind of record',{'':'All kinds',...stateKinds,...(k==='people'?{governor:'Governor campaigns'}:{})})])+
    resultbar(rows.length,'of '+base.length+' entries',resetLink('analysis/states')+exportButton('state-lines',rows,stateCsv))+
    (rows.length?stats([entry('Selected amount',cash(sum(rows)),statePayers[k]),entry('Recipient names',count(top.length),'Separate spellings')])+
      (top.length>1?details('Largest recipient names in this selection',rankRows(descending(top,r=>r.n).slice(0,8))):'')+
      labeledRows(lines,['Recipient','Source date','Amount'],'three-list state-list')+pg.html:noResults('analysis/states'))+
    note('Each row keeps the name in the published table or, for an added entry, in the register. Variants can refer to the same entity. Negative rows reduce the net amount. An employer field cannot establish that a company directed a gift.')+
    sourceLinks([ref(assoc,'All state entries','tables/state_lines.tsv'),ref(assoc,'Section 527 groups','tables/company_527.tsv'),ref(assoc,'Individual filings',stateInput+'donor_state.tsv'),ref(assoc,'State coverage',stateInput+'donor_state_searchable.tsv'),ref(assoc,'Company and PAC records',stateInput+'outside/company_read.tsv'),ref(assoc,'Counting rules','docs/METHOD.md'),storyLink('public-first','Public First Action'),orgLink('anthropac')]);
}

const signatureLabels={list:'Coefficient award list',core:'Other funder records',role_only:'Separate nonprofit role',with:'Sponsored commission',former:'Former public service',other:'No qualifying funding record'};
const signatureWays={list:'Award list only',core:'All named funders',role_only:'Include co-founder',with:'Include commission'};
const signatureExtra={
  list:'Six people named five organizations on Coefficient Giving’s grant list. Two people listed Americans for Responsible Innovation.',
  core:'The wider funding search adds three people. Encode and the Center for AI Safety Action Fund appear in records of giving by Jaan Tallinn and of recommendations by the Survival and Flourishing Fund. The Schmidt Fund reported restricted payments to the Foundation for Defense of Democracies for work on the Cyberspace Solarium Commission.',
  role_only:'Brad Carson and Chris Stewart co-founded Public First Action. Carson already qualifies through Americans for Responsible Innovation. Counting the co-founders adds only Stewart, who signed as a former congressman. Anthropic announced $40 million for the nonprofit. That announcement says nothing about a payment to either signer.',
  with:'David Feith listed Hudson Institute. A tax return records restricted payments for the Bipartisan Commission on Biodefense, which Hudson housed. This broadest count includes the fiscal sponsor relationship.'
};
const signatureTier=(r,k)=>Object.keys(signatureWays).slice(0,Object.keys(signatureWays).indexOf(k)+1).includes(r.scope);
function letterStudy(){
  const k=pick(signatureWays,query.rule,'core');
  const list=atlas.signers, n=list.filter(r=>signatureTier(r,k)).length;
  const included=list.filter(r=>signatureTier(r,k));
  const rest=list.filter(r=>!signatureTier(r,k));
  const result=[...included,...rest].map(r=>{
    const t=signatureTier(r,k);
    const linkGroup=r.org?orgLink(r.org,r.group):esc(r.group);
    const who=r.scope==='role_only'?legislatorLink('S001192'):r.name==='Brad Carson'?legislatorLink('C001044'):personLink('signers',r.name,r.name,'textlink');
    return `<div class="signer ${t?'match':''}"><span class="status-tag">${t?'Included':'Outside'}</span><div><strong>${who}</strong>${caption(esc(r.title))}${r.scope==='role_only'||r.name==='Brad Carson'?caption(personLink('signers',r.name,'All roles','textlink')):''}</div><div>${linkGroup}${caption(esc(signatureLabels[r.scope]))}</div></div>`;
  }).join('');
  const chart=`<div class="rule-count"><strong>${n}<span> / 15</span></strong><div class="letter-dots" aria-hidden="true">${list.map((r,i)=>`<i class="${i<n?'in':''}"></i>`).join('')}</div></div>`;
  return prose('On November 18, 2026, 15 people signed a '+external(atlas.letterUrl,'letter to the Justice Department')+' about the diversion of chips to China. They urged the department to investigate what Nvidia knew about chip smuggling and how it responded. They acknowledged that the smuggling cases alone did not establish that Nvidia broke the law.',
    'The funding study started with investors named in Anthropic’s financing announcements. It traced public records for organizations connected to Dustin Moskovitz, Jaan Tallinn and Eric Schmidt. Investments in Anthropic and grants to policy groups are separate transactions.')+
    articleView('How many signatures qualify?',filterbar([select('rule','Definition',signatureWays,k)])+chart+
      prose(signatureExtra[k]),letterCredit,exportButton('signers-'+k,list,r=>({...signerCsv(r),definition:signatureWays[k],included:signatureTier(r,k)})))+
    details('How the count grows from 6 to 11',fieldList(Object.entries(signatureExtra).map(([a,text])=>[signatureWays[a],text])))+
    subhead('All 15 signers')+`<div class="signer-list">${result}</div>`+
    note('The broader definitions build on the narrower ones. David Buckley and Randy Manner signed with former public titles. The search found no qualifying funding record for Geoffrey Cain or Colin McGlynn. These four remain outside every count. See the organization pages for payees, restricted grants and dates.')+
    readNote('Two co-founders, one additional signer',legislatorLink('C001044')+' signed as president of '+orgLink('ari')+'. '+legislatorLink('S001192')+' used a former public title. Both co-founded '+orgLink('public-first-action')+', a nonprofit distinct from the federal super PAC '+orgLink('public-first')+'.')+
    sourceLinks([external(atlas.letterUrl,'Letter and signatures'),ref(letterRepo,'Affiliations as printed',letterFolder+'inputs/signers_roster.tsv'),ref(letterRepo,'Funding and role evidence',letterFolder+'record.tsv'),ref(letterRepo,'Methods and exclusions','audit/wide-map-v2/LIMITS.md'),storyLink('advocacy','Publication and signature counts')]);
}
const actionTypes={own:'Own publication',signed:'Signed as an organization',repost:'Repost',signature:'Staff signature',alternative:'Alternative argument'};
const policySearchLimit='The search covered eight organizations’ sites, with the Council on Foreign Relations and the Center for a New American Security limited to their analysis sections. It missed some PDFs and excluded podcasts, videos, social posts and writing elsewhere. A published author’s view may differ from the institution’s position.';
function actionList(rows,full=true){
  return `<div class="fact-list">${rows.map(r=>`<div>${stamp(date(r.date)+' · '+actionTypes[r.kind])}<h3>${external(r.link,r.title)}</h3>${full?orgLink(r.org):''}</div>`).join('')}</div>`;
}
function advocacyStudy(){
  const key=pick({full:1,own:1},query.view,'full');
  const r=atlas.advocacy;
  const more=r.filter(a=>a.kind==='alternative');
  const full=r.filter(a=>a.kind!=='alternative');
  const acted=key==='own'?full.filter(a=>a.kind==='own'):full;
  const names=unique(full.map(a=>a.org));
  const diagram=descending(names.map(id=>({name:orgName(orgMap.get(id)),n:acted.filter(a=>a.org===id).length,href:href('organization/'+id)})),a=>a.n).map(a=>({...a,text:count(a.n)}));
  const shown=acted.filter(a=>(!query.org||query.org===a.org)&&matches(norm(a.title+' '+actionTypes[a.kind]+' '+a.date),query.q));
  const pg=pagination(shown.length,10);
  return prose('An eight-organization search traced published arguments and signatures favoring restrictions on China’s access to Nvidia chips. It covered October 1, 2023 through December 5, 2026. The unit matters. One letter with several signers can generate several entries.')+
    articleView('Which organizations appear?',tabs({full:'All 71 entries',own:'46 original pieces'},'view',key,'study-switch')+rankRows(diagram),'The full count includes 46 original pieces, 12 letters signed as organizations, 9 reposts and 4 staff signatures on the November 18 letter. Counts are a lower bound on what the search could document.')+
    note(policySearchLimit)+
    subhead('Open the public records')+
    filterbar([filter('Title, date or type'),select('org','Organization',{'':'All organizations',...Object.fromEntries(names.map(id=>[id,orgName(orgMap.get(id))]))})])+
    resultbar(shown.length,'of '+acted.length+' entries',exportButton('policy-publications',shown,actionCsv))+
    (shown.length?actionList(pg.take(shown))+pg.html:noResults('analysis/advocacy'))+
    subhead('Other views in the same sources')+
    prose('The source study retained four examples outside this count. They discuss alternatives such as renting access instead of selling chips, allowing some sales under tighter conditions, or questioning controls on chips themselves. These examples are context, not a complete survey of contrary views.')+actionList(more)+
    sourceLinks([ref(letterRepo,'Selection table',letterFolder+'inputs/acts_census.tsv'),ref(letterRepo,'Other examples',letterFolder+'inputs/acts_other_side.tsv'),ref(letterRepo,'Search limits',letterFolder+'inputs/acts_census_search_lines.txt'),storyLink('letter','The November letter')]);
}
const timeFolder='figures/tarbell_and_the_time100/';
const timeWriters=['Harry Booth','Tharin Pillay'];
function journalismStudy(){
  const pages=atlas.timePages;
  const writers=unique(pages.flatMap(r=>r.authors));
  const counts=descending(writers.map(w=>({name:w,n:pages.filter(p=>p.authors.includes(w)).length})),r=>r.n);
  const plot=counts.slice(0,query.authors==='all'?counts.length:6).map(a=>({...a,text:String(a.n),cls:timeWriters.includes(a.name)?'employee':'rest',href:update({q:a.name,scope:'all',p:null})}));
  const subset=pick({all:1,two:1,rest:1},query.scope,'all');
  const results=pages.filter(p=>(subset==='all'||(subset==='two'?p.selected:!p.selected))&&matches(norm(p.title+' '+p.authors.join(' ')),query.q));
  const pg=pagination(results.length,8);
  const f=atlas.press;
  const sizes=f.by_outlet_saved.map(([name,num])=>({name,n:num,text:String(num)}));
  const sampled=pg.take(results).map(r=>`<div>${external(r.link,r.title)}${caption(esc(r.authors.join(' and ')||'No byline recorded'))}</div>`).join('');
  return prose('The 2026 TIME100 AI list has 95 profile pages because some profiles cover multiple people. Tarbell’s past fellows roster lists Harry Booth at TIME in 2024–25 and Tharin Pillay in 2024–26.')+
    articleView('Who wrote the profiles?',rankRows(plot)+tabs({top:'Six most credited',all:'All 18 writers'},'authors',query.authors==='all'?'all':'top','study-switch'),
      'Booth had 13 credits and Pillay had 12. The count includes shared bylines. Two pages list two writers and one has no recorded byline, leaving 96 credits across 95 pages. Select a writer to filter the pages below.')+
    readNote('What the records establish','The two writers appear on 25 distinct pages, or 26.3%. The study checked those pages on December 5 and found no visible Tarbell mention. The bylines identify who wrote the profiles. They cannot identify who chose the honorees or establish an effect on coverage.')+
    subhead('Browse TIME’s August 27 profiles')+
    filterbar([filter('Writer or person profiled'),select('scope','Profile group',{all:'All 95 pages',two:'Booth or Pillay',rest:'Remaining pages'},subset)])+
    resultbar(results.length,'of 95 pages',resetLink('analysis/journalism')+exportButton('time-credits',results,timeCsv))+
    (results.length?`<div class="fact-list">${sampled}</div>`+pg.html:noResults('analysis/journalism'))+
    subhead('Grants to Tarbell')+prose(fundingLimit)+grantRecords(atlas.funding.filter(r=>r.org==='tarbell'))+
    subhead('Grants from Tarbell')+prose('Tarbell separately announced '+cash(atlas.pressGrants[0].amount)+' for '+orgLink('npr','NPR’s Power and Influence team')+' and '+cash(atlas.pressGrants[1].amount)+' for '+orgLink('machine-gods')+'. A fellowship, a grant to a reporting team and a byline are three different records.')+
    articleView('Nvidia coverage across nine outlets',rankRows(sizes),
      'The November 9–24 search counted 33 distinct pieces by current or recent former fellows with a saved article page, excluding 15 headline-only items. It groups NPR work published on the KQED and OPB sites under NPR. An outlet’s appearance here does not establish that it received a grant or that any grant funded a story.')+
    note('The search did not count all stories about Nvidia. It cannot give the share of coverage written by fellows.')+
    sourceLinks([external('https://www.tarbellcenter.org/fellows','Fellowship roster'),ref(chipRepo,'All TIME profiles',timeFolder+'record/time100_ai_2026_profiles.tsv'),ref(chipRepo,'The 25-page check',timeFolder+'record/two_reporter_profiles.tsv'),ref(letterRepo,'Nvidia coverage',letterFolder+'inputs/fellow_pieces.tsv'),ref(letterRepo,'Funding sources',letterFolder+'record.tsv'),orgLink('tarbell')]);
}

const studyKinds={evaluator:'37 evaluator candidates',adjacent:'3 service providers',government:'3 public bodies'};
const auditGroups={'':'All 43 organizations',...studyKinds};
const auditedKeys=Object.keys(atlas.accord);
const fieldFilter=id=>(!Object.hasOwn(studyKinds,query.area)||atlas.evalClasses[id]===query.area)&&matches(orgRows.find(o=>o.id===id).search,query.q);
const fieldControls=(more=[])=>filterbar([filter('Organization name'),select('area','Group',auditGroups),...more]);
const testResult=(v,label)=>`<span class="tie-dot ${documented(v)?'solid':v===0?'empty-dot':'unknown'}" title="${esc(label)}"><span aria-hidden="true">${documented(v)?v:v===0?'○':v==='not public'?'P':'?'}</span><span class="sr-only">${esc(label)}</span></span>`;
const matrixLegend=()=>caption('Number · supporting rows in the study   ○ · no match in the sources searched   P · records not public   ? · a source could not be reached');
function testingStudy(){
  const keys=Object.keys(signatories);
  const selected=pick(signatories,query.lab);
  const counts=keys.map(lab=>({name:signatories[lab],n:auditedKeys.filter(id=>documented(atlas.accord[id][lab])).length,href:href('organization/'+lab),cls:lab==='anthropic'?'employee':'rest'}));
  const rows=auditedKeys.filter(id=>fieldFilter(id)&&(!selected||documented(atlas.accord[id][selected])));
  const labels=keys.map(k=>`<span>${esc(signatories[k])}</span>`).join('');
  const matrix=rows.map(id=>`<div class="tie-row">${orgLink(id)}<div>${keys.map(k=>testResult(atlas.accord[id][k],signatories[k]+' · '+directLabel(atlas.accord[id][k]))).join('')}</div></div>`).join('');
  return prose('Six companies signed the White House Accord on Super Intelligence on September 29, 2026. It called for each to choose an independent external auditor or evaluator. On '+external('https://www.washingtonexaminer.com/news/white-house/4837113/trump-amazon-microsoft-sign-white-house-ai-accord/','December 16')+' the President announced that Amazon and Microsoft would sign too. They are not in this comparison. The research mapped 37 potential evaluators, three testing service providers and three public bodies.')+
    articleView('Documented connections by company',rankRows(counts.map(r=>({...r,text:r.n+' of 43'})),{max:43}),
      'The four categories cover paid or in-kind support, work together, people with roles at both organizations, and investments. Google includes Alphabet and Google DeepMind. A company’s other investors and funders fall outside this comparison.')+
    stats([entry('Four or more companies','27','Including the eight with all six'),entry('All six','8','At least one link to each'),entry('None documented','4','Within the study’s coverage')])+
    subhead('Look up the individual comparisons')+
    fieldControls([select('lab','Documented connection',{'':'Any result',...signatories},selected)])+
    resultbar(rows.length,'of 43 organizations',(hasFilters(['area','lab','q'])?resetLink('analysis/evaluators'):'')+exportButton('company-matrix',matrixRows(rows)))+
    matrixLegend()+(rows.length?`<div class="tie-matrix"><div class="tie-row matrix-top"><strong>Organization</strong><div>${labels}</div></div>${matrix}</div>`:noResults('analysis/evaluators'))+
    note('A larger number means more underlying records. It does not measure the strength of a relationship. Open an organization for source documents and the five-company breakdown. '+directLimit)+
    readNote('How the scope changes','The next analysis asks about four routes to Anthropic, including shared investors. It uses a broader definition than this six-company comparison.',storyLink('routes','See the broader view'))+
    sourceLinks([ref(evalRepo,'Published comparison','ev9-who-could-audit.html'),ref(evalRepo,'Five-company search results','data/derived/signatory_cells.csv'),ref(evalRepo,'Map and individual sources'),link('organizations','Organization directory','textlink')]);
}
function routesStudy(){
  const choices={'':'All four routes',...broaderRoutes};
  const via=pick(broaderRoutes,query.via);
  const ids=auditedKeys.filter(id=>fieldFilter(id)&&(!via||atlas.routes[id].includes(via)));
  const rows=descending(ids,id=>atlas.routes[id].length);
  const n=[4,3,2,1,0].map(i=>auditedKeys.filter(id=>atlas.routes[id].length===i).length);
  const plot=n.map((q,i)=>({name:wordCount(4-i,'route'),n:q,text:String(q),cls:i>1?'rest':''}));
  const list=rows.map(id=>{
    const routes=atlas.routes[id];
    return `<div class="route-record"><div><h3>${orgLink(id)}</h3>${caption(routes.length?routes.map(k=>broaderRoutes[k]).join(' · '):'No documented route under this test')}</div>
       <div class="route-lights" aria-hidden="true">${Object.keys(broaderRoutes).map(k=>`<i class="${routes.includes(k)?'active':''}"></i>`).join('')}</div></div>`;
  }).join('');
  return prose('A narrower test asks whether a company and an evaluator had a direct connection. The second published analysis also followed specific sources of funding, shared investors and people with a role at Coefficient Giving.')+
    articleView('How many routes per organization?',rankRows(plot,{max:Math.max(...n)}),'The unit is an organization. Each route counts at most once. Of the same 43 organizations, '+(n[0]+n[1])+' had three or four routes.')+
    subhead('What each route means')+fieldList([
      ['Linked funding source','A record involving Coefficient Giving or Good Ventures, Jaan Tallinn or SFF, or one of three named intermediaries tied to Anthropic through investment or support.'],
      ['Shared investor','Documentation identifies an investor in the organization who also invested in Anthropic.'],
      ['Direct work','An evaluation, client relationship or partnership involving Anthropic.'],
      ['Shared personnel','A person had a documented role at the organization and at Anthropic or Coefficient Giving.']
    ])+note('The three intermediaries are the Center for Emerging Risk Research, Macroscopic Ventures and the Frontier Model Forum’s AI Safety Fund. A shared funder does not establish that money flowed from Anthropic. The study first counted Anthropic staff named on an article of '+orgLink('openmined')+' as shared personnel. The article marks them as Anthropic’s only, so that route is not counted here.')+
    subhead('Trace an organization')+
    fieldControls([select('via','Route',choices,via)])+
    resultbar(rows.length,'of 43 organizations',(hasFilters(['area','via','q'])?resetLink('analysis/routes'):'')+exportButton('anthropic-routes',rows,routeCsv))+
    (rows.length?`<div class="route-list">${list}</div>`:noResults('analysis/routes'))+
    note('The indicators follow the order of the definitions above. The routes overlap. They cannot establish who performed a specific evaluation or how independent the work was.')+
    sourceLinks([ref(evalRepo,'Four-route figure','ev8-tiers.html'),ref(evalRepo,'Source tables','data/tables',true),storyLink('evaluators','Direct comparisons'),storyLink('metr','METR’s announcement')]);
}
function metrStudy(){
  const m=atlas.metr, types={transfer:'Transfer',commitment:'Commitment',recommendation:'Recommendation',filed_grant:'Reported grant'};
  const pr={transfer:'A transfer from a predecessor does not identify new support in 2026.',commitment:'This earlier 2024 announcement falls outside the six months.',recommendation:'The recommendation predates the window. It does not document a new 2026 commitment.',filed_grant:'The tax period ended in June 2025, before the statement’s window.'};
  const graph=`<div class="commitment"><div>${stamp('New commitments · approximately')}<strong>${compact(m.total)}</strong></div>
    <div class="commitment-bar"><span style="width:${width(m.compatible,m.total)}"></span></div><div class="commitment-legend">
    <div><strong>${cash(m.compatible)}</strong><small>Compatible listing · about ${pct(m.compatible,m.total,1)}</small></div>
    <div><strong>≈ ${compact(m.total-m.compatible)}</strong><small>Unassigned even if included</small></div></div></div>`;
  const rows=m.examples.map(r=>`<div><div class="pair-title"><h3>${external(r.link,r.name)}</h3><strong>${cash(r.amount)}</strong></div>${caption(types[r.kind]+' · '+esc(r.date))}<p>${esc(pr[r.kind])}</p></div>`).join('');
  return prose('On August 14, 2026, '+orgLink('metr')+' reported raising about $71 million in new commitments during the preceding six months. A study by this site’s author searched for records that fit the currency, type of support and time window.')+
    articleView('How much could the public records explain?',graph,'The orange segment is a possible match. The announcement rounds the total, so any remainder is approximate.')+
    prose('The only compatible item in that reconstruction was a $350,000 grant from the David and Lucile Packard Foundation. The listing is dated July 6, 2026. It gives the award year without the exact commitment date. The grant could fall in the window, but METR did not identify it as part of the $71 million.',
      'On AI companies METR wrote: “We have not accepted funding from these companies, and we do not accept donations made by or at the direction of their staff. However, frontier AI companies currently provide a significant amount of free tokens for our evaluations, research, and engineering.”')+
    readNote('What remains unknown','The study did not identify who made the remaining commitments. An unnamed donor cannot be assigned to an investor, a foundation or a company by matching amounts or dates.')+
    subhead('Four amounts that stay outside')+`<div class="record-cards">${rows}</div>`+
    note('A recommendation, a commitment and a transfer describe different events. Donor-advised fund records can identify the sponsor while leaving the original donor unknown. The archived study was compiled in September 2026.')+
    sourceLinks([external(m.source,'METR announcement'),external(m.foundation,'Packard Foundation listing'),ref('metr-deep','Commitment reconciliation','research/commitment_reconciliation.csv'),ref('metr-deep','Source study'),orgLink('metr','METR profile')]);
}

const amountText=x=>x==null?'':(x/100).toFixed(2);
const arrText=a=>a.join(' | ');
const orgCsv=o=>({organization_id:o.id,organization:o.name,area:o.area,context:o.text,related:arrText(o.related||[]),source:o.source==='testing'?repoPath(evalRepo):o.source==='letter'?repoPath(letterRepo):o.source==='state'?repoPath(assoc):o.source==='frontier'?studyFile(figPath('ME3','record/clients_naming.tsv')):o.source==='filers'?studyFile(figPath('AR2','record/rows.tsv')):studyRoot+'/tree/'+sources.study});
const edgeCsv=r=>({from_id:r.start,from:orgMap.get(r.start).name,to_id:r.end,to:orgMap.get(r.end).name,record:recordTypes[r.kind],description:r.description,money_type:r.type,year:r.year,source_document:r.link});
const grantCsv=r=>({from_id:r.payer,source:orgMap.get(r.payer).name,organization_id:r.org,organization:orgMap.get(r.org).name,type:r.verb,amount_usd:amountText(r.amount),entries:r.n,first:r.start,last:r.end,via:arrText(r.via),payees:arrText(r.payees),purposes:arrText(r.purpose),restricted_usd:amountText(r.restricted),outside_definition:r.outside,note:lineNote[r.code],source_record:r.code});
const hearingCsv=r=>({bioguide:r.b,member:members.get(r.b).name,first_caption_cue:r.cue,caption:r.label,employee_usd:amountText(r.employee),pac_usd:amountText(r.pac),ld203_usd:amountText(r.lobbyist),supplementary_fec_usd:amountText(r.added)});
const dayCsv=r=>({minimum:r.cut==='all'?'Positive':'1000 USD',employer:r.name,gifts:r.lines,givers:r.givers,members:r.members,same_day:r.same_day,shuffle_average:r.mean,ratio:r.ratio,runs:r.runs,at_least_observed:r.runs_at_or_above,low:r.shuffle_lowest,high:r.shuffle_highest,seed:r.seed});
const chipRows=acts=>acts.flatMap(r=>r.versions.map(v=>({proposal:r.name,bill_key:v.id,bill:legislation.get(v.id).bill,reference:billUrl(legislation.get(v.id)),sponsor_id:v.sponsor,sponsor:members.get(v.sponsor).name,introduced:v.introduced,cosponsors:v.cosponsors,action:v.stage,action_date:v.when,match:chipModes[chipMatch(r)],location:r.where,scope:chipSummary[r.id]})));
const frontierCsv=r=>({client:r.name,organization_id:r.org,client_id:r.id,registrant:r.firm,filed:r.date,role:r.where,bill_language:r.words,position:r.position,filing:ldar(r.filing)});
const commerceCsv=r=>({bioguide:r.b,member:members.get(r.b).name,group:energyLabel(r.seat),through:'2026-11-23',net_usd:amountText(r.net)});
const lobbyCsv=r=>({lobbyist_id:r.id,name:r.name,organization_id:r.org,registrant:r.firm,in_house:r.inside,quarters:r.quarters,filings:r.n,covered_position_as_filed:r.job,caution:r.sharedText?printJob(r):'',position_filed:r.date,report:r.filing?ldar(r.filing):''});
const crossRows=rows=>rows.flatMap(r=>r.evidence.map(t=>({bioguide:r.b,member:members.get(r.b).name,chip_record:r.chip,type:pauseLabels[t.kind],data_center_record:t.record,post:t.source})));
const yearCsv=r=>({year:r.year,clients_either:r.clients,reports_either:r.reports,clients_phrase:r.clients_by_the_two_words,reports_phrase:r.reports_by_the_two_words});
const quarterCsv=r=>({quarter:r.quarter,all_measures:r.total,ai_titles:r.ai,democratic:r.d,republican:r.r,independent:r.i,partial_through:r.quarter==='2026-Q4'?'2026-12-04':''});
const stateCsv=r=>({date:r.date,source:statePayers[r.payer],category:stateKinds[r.kind],recipient:r.recipient,amount_usd:amountText(r.amount),organization_id:r.org,giver_as_filed:r.giver,employer_as_filed:r.employer,register:r.area,governor_campaign:r.governor,company_to_own_pac:r.transfer,office:r.office,election:r.race,detail:stateSource(r),row:r.source||repoPath(assoc,'tables/state_lines.tsv')+'#L'+r.row,added:r.added?stateAdded[r.added]:''});
const signerCsv=r=>({name:r.name,role:r.title,as_printed:r.group,organization_id:r.org,classification:signatureLabels[r.scope],letter:atlas.letterUrl});
const actionCsv=r=>({organization_id:r.org,organization:orgMap.get(r.org).name,date:r.date,type:actionTypes[r.kind],included:r.kind!=='alternative',title:r.title,url:r.link});
const timeCsv=r=>({date:r.date,title:r.title,writers:arrText(r.authors),booth_or_pillay:r.selected,url:r.link});
const matrixRows=ids=>ids.flatMap(id=>Object.entries(atlas.accord[id]).map(([lab,n])=>({organization_id:id,organization:orgMap.get(id).name,group:atlas.evalClasses[id],signatory:signatories[lab],as_of:'2026-10-09',result:documented(n)?'documented':n===0?'no match':n,rows:Number.isInteger(n)?n:''})));
const routeCsv=id=>({organization_id:id,name:orgMap.get(id).name,...Object.fromEntries(Object.keys(broaderRoutes).map(k=>[k,atlas.routes[id].includes(k)])),routes:atlas.routes[id].length});
const bioCsv=([id,r])=>({member_id:id,name:memberById(id).name,background:r.text,source:r.source,url:r.url,candidate_state:r.campaign?.state,candidate_district:r.campaign?.district,candidate_party:r.campaign?.party,election_year:r.campaign?.year,committee:r.campaign?.principal});
const termsCsv=()=>Object.entries(atlas.bios).flatMap(([id,r])=>(r.service||[]).map(t=>({bioguide:id,name:memberById(id).name,seat:t.seat,chamber:t.chamber,start:t.start,end:t.end,how:t.how,as_of:'2026-12-16',source:r.vacancy&&t.chamber==='House'&&t.end>'2026-11-26'?studyFile('data/committees/MA1-all-committees/chamber_changes.tsv'):bioRoll})));
function atlasSheets(sheet){
  return band('Background and registration')+
    sheet('Career notes','Biographies keyed to the congressional and wider indexes, including FEC candidacies.','background',Object.entries(atlas.bios),bioCsv)+
    sheet('Congressional service','Seat changes, term dates, special elections and appointments through December 16.','service',termsCsv())+
    sheet('Organizations','Directory notes and the reference studies behind them.','organizations',orgRows,orgCsv)+
    sheet('FEC registrations','Committee master records indexed by federal ID and cycle.','registrations',Object.entries(atlas.fec),([id,r])=>({committee_id:id,...r,committee_type:regTypes[r.type],role:regPurpose[r.designation],source:fecCommittee(id)}))+
    band('House and Senate comparisons')+
    sheet('Senate Banking','Captioned speaker labels and committee amounts. The last column is outside the hearing measure.','banking-hearing',atlas.hearing.roster,hearingCsv)+
    sheet('Other senators','Positive balance flags for senators outside Banking. Each flag is zero or one.','banking-comparison',atlas.hearing.other,r=>({bioguide:r.b,member:members.get(r.b).name,employee:r.employee,pac:r.pac,ld203:r.lobbyist}))+
    sheet('Three House committees','Testimony and the closed roundtable, with source documents.','house-appearances',atlas.chairEvents,r=>({chair_id:r.b,chair:members.get(r.b).name,committee:chairProfiles[r.b],type:r.kind,date:r.date,context:r.text,source:r.link}))+
    sheet('Same-day giving','Two gift thresholds for each of 21 employers. Ratios with zero shuffle averages are blank.','same-day',atlas.sameDay,dayCsv)+
    sheet('Bill and committee actions','Named bills in the 119th Congress. Activity and letter exchanges retain their own labels.','committee-actions',atlas.referrals,r=>({bill_key:r.bill,bill:legislation.get(r.bill).bill,committee:r.panel,action:r.kind,wording:r.text}))+
    sheet('December 8 defense proposal','Nine bills and five proposals under the text comparison rule.','chip-bills',chipRows(atlas.chip))+
    sheet('FRONTIER Act company comparison','Forum membership as of December 8 and Q3 disclosure counts.','frontier-companies',atlas.forum)+
    sheet('FRONTIER Act filings','Reports naming H.R. 9925 and explicit position language where present.','frontier-filings',atlas.frontier,frontierCsv)+
    sheet('Energy and Commerce study','Member amounts for the January 2025 to November 23, 2026 comparison.','energy-members',atlas.energyMembers,commerceCsv)+
    sheet('AI measure referrals','Committee referral counts through November 23. A measure can appear more than once.','ai-referrals',atlas.byCommittee,r=>({committee_id:r.panel,committee:r.name,chamber:r.chamber,measures:r.n}))+
    sheet('Lobbying roster','Positions as reported by registrants. Blank entries leave employment history open.','lobbyists',atlas.lobbyists,lobbyCsv)+
    sheet('Advisory council','The August 2025 announcement, with the prior positions selected in the study.','advisers',atlas.council,r=>({...r,source:councilPage}))+
    sheet('Chip and data center policy','The nine overlapping members, one row per data center record.','policy-overlap',crossRows(atlas.overlap))+
    sheet('Data center proposals','All qualifying records, including members outside the chip group.','data-centers',atlas.allRight,r=>({bioguide:r.b,member:members.get(r.b).name,chip_group:atlas.chipGroup.includes(r.b),type:pauseLabels[r.kind],evidence:r.record,link:r.source}))+
    sheet('Chip group','Members meeting the bill or public statement rule.','chip-group',atlas.chipGroup,id=>({bioguide:id,member:members.get(id).name,also_data_centers:atlas.pauseGroup.includes(id)}))+
    sheet('AI lobbying clients','Annual client and report counts using two text rules.','ai-clients',atlas.byYear,yearCsv)+
    sheet('AI bills and resolutions','Quarterly measures through December 4, 2026.','ai-measures',atlas.activity,quarterCsv)+
    band('State filings and public advocacy')+
    sheet('State entries','Company, individual and Texas PAC entries. Keep the sources separate.','state-gifts',atlas.stateLines,stateCsv)+
    sheet('The November 18 letter','Signers, printed roles and funding classifications.','signers',atlas.signers,signerCsv)+
    sheet('Policy and reporting grants','These records overlap across sources. Preserve the verbs, payees and purposes.','policy-funding',atlas.funding,grantCsv)+
    sheet('Chip policy publications','Entries in the published count and four alternative arguments.','advocacy',atlas.advocacy,actionCsv)+
    sheet('TIME100 AI credits','One entry per profile page. The number of credits differs from the number of pages.','time-credits',atlas.timePages,timeCsv)+
    sheet('Reporting on Nvidia','Distinct pieces on saved pages by outlet, November 9–24.','reporting',atlas.press.by_outlet_saved,([outlet,n])=>({outlet,pieces:n}))+
    band('Research organizations and funding')+
    sheet('The six signatories','One result per organization and company. Supporting rows measure documentation.','company-matrix',matrixRows(auditedKeys))+
    sheet('Five-company detail','The published category table excludes Anthropic. It distinguishes unavailable sources from a negative search.','search-results',Object.entries(atlas.matrix).flatMap(([key,v])=>Object.entries(v).map(([aspect,result])=>({organization_id:key.split('/')[0],company:signatories[key.split('/')[1]],category:tiesByKind[aspect],result:resultTypes[result]}))))+
    sheet('Four Anthropic routes','Broader funding, personnel, work and investment links.','anthropic-routes',auditedKeys,routeCsv)+
    sheet('Evaluation study records','Map entries and a source document for each. Amounts and roles can overlap.','evaluation-records',atlas.evalEdges,edgeCsv)+
    sheet('METR commitments','The announcement, a compatible listing and four examples outside the calculation.','metr-commitments',
      [{name:'METR estimate',amount:atlas.metr.total,date:'2026-08-14',kind:'approximate commitments',link:atlas.metr.source},
       {name:'Packard Foundation',amount:atlas.metr.compatible,date:'2026-07-06',kind:'compatible listing only',link:atlas.metr.foundation},...atlas.metr.examples],
      r=>({name:r.name,amount_usd:amountText(r.amount),date:r.date,type:r.kind,url:r.link}));
}
const moreRepos={[energyRepo]:'Energy and Commerce', [chairsRepo]:'Three House chairs',[houseRepo]:'House interviews',[assoc]:'State giving',[chipRepo]:'AI policy and bylines',[letterRepo]:'Advocacy and grants',[evalRepo]:'AI evaluators','metr-deep':'METR funding'};
const extraRepositoryLinks=()=>links(Object.entries(moreRepos).map(([k,v])=>ref(k,v)));
function atlasGuide(){
  return ['Profiles and independent comparisons',
    '• Link background.member_id to network-index.id. Congressional service uses Bioguide IDs. Blank end dates mean no end recorded by 2026-12-16. The original roster is still dated 2026-11-26.',
    '• Match organizations by organization_id. Keep FEC committee IDs, lobbying IDs and organization keys separate. Spellings alone cannot establish that two names identify the same group.',
    '• The Senate Banking comparison uses LD-203 only for lobbyists. Other senators have yes/no flags. The supplementary FEC column belongs to the broader ledger.',
    '• Same-day and Energy and Commerce comparisons use their own definitions and dates. State money, grant records, announcements and spending can overlap. Do not add across tables.',
    '• The six-company study tests direct links. The Anthropic routes study also follows shared investors and funders. It cannot establish the independence of an evaluation.',
    '• Read each analysis for its scope and limitations. Public records describe activity and do not establish causation.',
    '',...Object.keys(moreRepos).map(k=>repoPath(k)),bioRoll,fecMaster,''];
}
function atlasMethods(){
  return [['background','People and organizations',prose(
    'Each legislator’s history follows the Bioguide identifier. Career summaries draw on the Biographical Directory of the United States Congress, congressional websites and individual public biographies linked on the profile. Three profiles use federal candidate IDs. A listing in the historical index alone does not imply a contribution.',
    chambersByDate+' The House vacancy record supplies the resignation dates for Kevin Hern and Jimmy Gomez. The later career information leaves the November membership and December roster calculations intact.',
    'Each recipient profile with an FEC ID uses the latest matching committee master in the 2020–26 snapshots. A master entry can reflect a different cycle from a transaction. Lobbyist disclosures that give only a payee spelling have separate profiles. Lobbyists are grouped by registration ID, and the covered positions are text reported on forms.',
    'The organization directory keeps campaigns, charitable intermediaries, funders, policy organizations and research teams distinct. A profile can link several studies. A directed line describes which source names which organization. It can represent research work, a recommendation, a contract or a grant.'
  )+links([external(bioRoll,'Term files'),external('https://bioguide.congress.gov/','Biographical Directory'),external(fecMaster,'FEC master file'),external(fecTypeUrl,'FEC committee types'),link('organizations','Browse organizations','textlink')])],
  ['supplement','Additional comparisons',prose(
    'The related studies retain their own dates and denominators. The Senate hearing comparison uses only LD-203 reports for personal giving by lobbyists. The profile ledger includes supplementary FEC filings. The November Energy and Commerce analysis and the same-day study use distinct gift rules.',
    fundingLimit+' State and federal filings can cover transfers between organizations. A letter signature, news credit, lobbying mention and advisory role each document a different kind of participation.',
    'The six-company matrix follows the direct relationships published for October 9. The wider four-route test also includes certain investors and funders. Each is a dated picture. '+directLimit,
    'The analysis pages link to the underlying public versions, their methods and corrections. Dated material may change, and external documents may move. Each downloadable table follows its own study’s unit of observation.'
  )+extraRepositoryLinks()]];
}
