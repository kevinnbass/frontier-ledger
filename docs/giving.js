'use strict';
// The final table is pinned (sources/edition-wide-20261218, RULING.md sections 15 to 17, its table superseded by section 18 and again by section 19; section 20 places a gift by what the committee was on its date). If the study's owner holds the total again, set this to
// true: the pages then say the figures are not final.
const GIVING_HOLD=false;
// All federal giving on file, by category: the section on the Money page, the numbers of the front page's screen, the block on a donor's page
// and two downloads. Every number is read from data/giving.js (tools/wide.py), which the build checks against the study's ruling, or from
// this site's own contribution rows. Two bases, never mixed: the study’s federal categories (section, front page) and the whole person (a donor).
const giving=data.giving, givQ=giving.quoted, givRow=k=>giving.rows.find(r=>r.k===k);
const givLimit='no limit on the size of a gift';
const givPeopleScope='The study counts personal gifts from people it links to Anthropic through their reported work. An individual line can list Anthropic under occupation or leave the employer blank.';
const givWorkNote=givPeopleScope+' The study table also includes variant spellings and entries with both fields blank.';
const givDonorBasisNote='The study uses “Names Anthropic on the line” as a label. Some entries list Anthropic under occupation or use a variant spelling. Others leave both employer and occupation blank in the study table.';
// the three thin conduit rows (the owner's card shows them together as "Other conduit lines"; this page keeps them apart under the owner's three names)
const givThin=['members_other_lines','held_for_nominee','other'];
const givSeven=()=>giving.rows.filter(r=>!givThin.includes(r.k));
// the owner's word (section 19, message of Dec. 18, 2026): the givers are names as filed, an upper bound on people; "about 340 people"
const givAbout='about '+givQ.about+' people';
const givFound='found by the reconciliation of Dec. 18, 2026';
// Dates in this section as the ruling writes them: Nov. 29, Dec. 9, 2026.
const givDate=s=>date(s).replace(/^(Sep|Jun|Jul) /,(_,m)=>({Sep:'Sept',Jun:'June',Jul:'July'})[m]+' ').replace(/^(Jan|Feb|Aug|Sept|Oct|Nov|Dec) /,'$1. ');
const givReceived='in filings received to '+givDate(givQ.received), givLate='reports received Nov. 29 to Dec. 9, 2026';
// This site's own figure for employees' gifts to members' committees after refunds equals the record's Members figure from 2025 on (refunded
// money out), plus the lines before 2025, plus the late column's Members figure (PN3, also checked against edition-late-20261218), to
// the cent (tools/wide.py stops the build otherwise; this page stops too).
function givReconcile(){
  const own=sum(gifts.filter(r=>r.channel==='employee')),m=givRow('members').record,late=givRow('members').late;
  const here=giving.foundHere;   // gifts of the study’s other columns that this ledger has held since Dec. 27, 2026 (tools/late.py)
  return {own,members:m,early:giving.early,late,here:here.usd,equal:own===m+giving.early+late+here.usd};
}
const givList=xs=>xs.length<2?xs.join(''):xs.slice(0,-1).join(', ')+' and '+xs.at(-1);
function givReconcileSay(){
  const g=givReconcile();if(!g.equal)throw new Error('The two counts of gifts to members do not reconcile');
  const n=giving.lateNew;
  return `The record’s donors gave members’ committees ${cash(g.members)} from 2025 on, refunds taken out; ${cash(g.early)} is on lines dated before 2025; and gifts first filed in ${givLate} come to ${cash(g.late)}`+
    (n.givers?`, of it ${cash(n.usd)} from ${wordCount(n.givers,'person','people')} outside the record`:'')+`. ${capital(numberWord(giving.foundHere.lines))} small gifts from the table’s other columns, added to this site’s records on ${givDate(giving.foundHere.day)}, come to ${cash(g.here)}. Together: ${cash(g.members+g.early+g.late+g.here)}, this site’s own figure for employees’ gifts to members’ committees after refunds. `+
    `The table’s Members row also holds ${cash(giving.quoted.lobbyistUsd)} from the company’s registered in-house lobbyist, which this site counts under Lobbyists, and ${numberWord(giving.foundHere.cents)} cents the study restored to a gift. `+
    `On the same day this site moved ${cash(giving.foundHere.moved)} from the row of joint fundraising committees to the Members row: one member’s share of a gift, which the member’s leadership PAC reports. The sum of all federal giving stays the same.`;
}
function givRefundsSay(){
  const r=giving.refunded,by=r.by;
  const found=giving.refunds.filter(x=>x.part==='found');
  return `<b>Refunds the study deducted.</b> ${cash(r.usd)} in ${count(r.cases)} cases: Members of Congress ${cash(by.members)}; candidates not in Congress ${cash(by.candidates)}; joint fundraising committees ${cash(by.joint_other)}; and ${cash(by.members_other_lines)} on a line naming no employer. Of it, ${cash(r.off)} was on lines that name no employer or another one, which are apart from this table; ${cash(sum(found,x=>x.usd))} is ${wordCount(found.length,'refund')} of gifts the reconciliation found, entered with them.`;
}
const givRefundCsv=r=>({person_key:r.giver,part:giving.parts[r.part],category_key:r.k,category:givDonorName(r.k,r.b==='back'),refunded_usd:(r.usd/100).toFixed(2),committee_id:r.cid,
  basis:givBasisWords[r.b],filing_lines:r.lines,committee_page:fecCommittee(r.cid),
  ...givCampaignStudy(r)});
function givCampaignStudy(r){
  // The campaign series is distinct from this ActBlue reversal. A link adds no dollar or case.
  const match=r.cid==='C00843391'&&r.giver==='MARKOV,TODOR'&&r.k==='members'&&r.b==='back'&&
    r.lines.includes('f2033365 l14411940 ');
  return {committee_label:match?'Lisa Blunt Rochester for Senate':'',campaign_study_url:match?'https://kevinnbass.github.io/frontier-ledger/analysis/blunt-rochester-refunds.html':''};
}
const givDates=()=>`Gifts dated ${givDate(givQ.from)} or later, ${givReceived}.`;
const givCsv=r=>({category_key:r.k,category:r.name,record_donors_usd:(r.record/100).toFixed(2),outside_the_record_usd:(r.outside/100).toFixed(2),first_filed_nov29_to_dec9_2026_usd:(r.late/100).toFixed(2),found_by_reconciliation_dec18_2026_usd:(r.found/100).toFixed(2),together_usd:(r.both/100).toFixed(2),givers:r.givers,lines:r.lines,
  refunds_taken_out_usd:(r.back/100).toFixed(2),basis:'personal gifts the study links to Anthropic through reported work, with the study’s recorded adjustments only',dated_from:givQ.from,filings_received_to:givQ.received});
function givingSection(){
  const t=giving.total,amount=(label,n)=>`<td data-label="${label}" class="moneycol">${moneyCell(n)}</td>`;
  const row=r=>`<tr data-giving="${r.k}"><th scope="row"><span class="table-name"><a class="textlink" href="${esc(href('federal',{view:'lines',category:r.k}))}"><strong>${esc(r.name)}</strong></a>${r.k==='super_hybrid'?`<small>${givLimit}</small>`:''}</span></th>
    ${amount('The record’s donors',r.record)}${amount('People outside the record',r.outside)}${amount('First filed Nov. 29 to Dec. 9',r.late)}${amount('Found by the reconciliation',r.found)}${amount('Together',r.both)}<td data-label="Giver groups" class="moneycol">${count(r.givers)}</td></tr>`;
  const total=`<tr data-giving="all" class="giving-total"><th scope="row"><span class="table-name"><strong>All federal</strong></span></th>${amount('The record’s donors',t.record)}${amount('People outside the record',t.outside)}${amount('First filed Nov. 29 to Dec. 9',t.late)}${amount('Found by the reconciliation',t.found)}${amount('Together',t.both)}<td data-label="Giver groups" class="moneycol">${count(t.givers)}</td></tr>`;
  const a=giving.apart,q=givQ;
  return `<section class="giving" id="read-giving">${band('Federal gifts by category',exportButton('giving-by-category',giving.rows,givCsv))}
    ${caption(esc(givDates())+' Each gift is counted once.')}
    ${note(givWorkNote)}
    ${link('federal','Find a giver, a committee or a line','textlink')}
    ${federal.categoryNote()}
    ${table(th('Category','namecol')+th('The record’s donors','moneycol')+th('People outside the record','moneycol')+th('First filed Nov. 29 to Dec. 9','moneycol')+th('Found by the reconciliation','moneycol')+th('Together','moneycol')+th('Giver groups','moneycol'),giving.rows.map(row).join('')+total,'directory giving-grid')}
    ${note(esc(givReconcileSay()))}
    ${note(givRefundsSay())}
    ${exportButton('giving-refunds',giving.refunds,givRefundCsv,'Download the '+count(giving.refunded.cases)+' refund cases')}
    ${note(`<b>Who is in it.</b> The record’s donors gave to a sitting member or to one of the two other candidates the study follows. “People outside the record” covers gifts from other donors. “First filed Nov. 29 to Dec. 9” covers ${count(giving.late.lines)} gift lines first filed in ${givLate}, whoever gave, dated ${givDate(giving.late.first)} to ${givDate(giving.late.last)}. ${givFoundSay()} Of the ${cash(givRow('members').outside)} to members from outside the record, ${cash(q.lobbyistUsd)} is from the company’s registered in-house lobbyist, whose gifts this site also counts under Lobbyists. A name that gave in two categories counts in both rows.`)}
    ${note(`<b>Giver groups.</b> The ${count(giving.detail.lines.filter(r=>r.kind_of_row==='gift line').length)} gift lines contain ${count(new Set(giving.detail.lines.filter(r=>r.kind_of_row==='gift line').map(r=>r.name_as_filed)).size)} name spellings. The study grouped them under ${count(t.givers)} keys, using location for ${count(giving.detail.givers.filter(g=>g.place).length)}. The directory shows the most frequent spelling for each group. That gives ${count(new Set(giving.detail.givers.map(g=>g.name)).size)} distinct display names. A group counts in a category when its net there is positive. It can count in more than one category.`)}
    ${note(`<b>Why ${givAbout}.</b> Different people can share a name. The same person may appear under more than one key. ${capital(numberWord(q.pairsAll))} pairs of names may each be one person, which would make ${count(t.givers-q.pairsAll)} groups. Two keys of the record that each count as filed are probably one person, which would make ${count(t.givers-1)} groups and ${count(givRow('members').givers-1)} in the Members of Congress row, with no dollar moved. “About ${givQ.about} people” is the wording of the study’s owner, stated on ${givDate(q.ruled)}.`)}
    ${note(`<b>Counted once.</b> When both a conduit and the recipient report the same gift, the study counts it once. A joint fundraising gift and the shares passed on from it are one gift. A transaction in both the FEC’s bulk file and an electronic filing counts once. Memo lines are out. An earlier review excluded ${count(giving.conduit.lines)} earmarked lines (${cash(giving.conduit.usd)}) at Zinc Collective PAC. The study later counted ${numberWord(Object.keys(giving.nomineeNotes.zinc.references).length)} of those receipts in the nominee category.`)}
    ${note(givTakenSay())}
    ${note(givNineteenSay())}
    ${note('<b>The study’s rule.</b> '+givTwentySay())}
    ${note(`<b>Apart, never added.</b> ${cash(a.off)} on lines of the record’s donors that name no employer or another one (${a.offDonors} donors with a sum above zero). ${cash(a.leads)} in leads, lines that may or may not be the person’s. ${cash(a.before)} on lines dated before 2025 that the study holds. State gifts of ${cash(q.stateUsd)} from ${q.stateDonors} donors, as the study stated on ${givDate(q.ruled)}; not every state’s register could be searched.`)}
    ${note(`<b>What the table is short of or uncertain in,</b> as the study stated on ${givDate(q.ruled)}: gifts under $200 given straight to a committee (not itemized); reports filed after ${givDate(q.received)}; state gifts; the identity of people outside the record (name, city and state as filed); ${q.unmatched} conduit refund lines that name no committee, not matched to any gift.`)}
    ${GIVING_HOLD?note('<b>Not final.</b> The study that made this table is taking out more refunds and counting more gifts; it will issue the table again, and these figures will change.'):''}
    ${note(`<b>The two largest lines outside the record.</b> ${giving.largest.map(r=>`${esc(r.name)} (as filed), ${cash(r.usd)} on ${givDate(r.date)} to ${external(fecCommittee(r.cid),fmtReported(r.to))}`).join('; ')}. Public First is a super PAC.`)}
  </section>`;
}
// What the reconciliation of section 19 added (tools/wide.py checks each figure against the ruling and the pinned lists).
function givFoundSay(){
  const n=giving.taken.nineteen,f=giving.total;
  return `“Found by the reconciliation” shows what the study found on ${givDate(givQ.ruled)} when it matched this table line by line against a count of the same day made by one method: ${count(n.added[0])} lines naming Anthropic that its tables did not hold (${cash(n.added[1])}), less ${wordCount(n.addedRefunds[0],'refund')} of those gifts (${cash(-n.addedRefunds[1])}), and the filed cents on ${count(n.cents[0])} lines its tables held in whole dollars (${cash(n.cents[1])}): ${cash(f.found)} in all.`;
}
// What the study's section 18 took out of section 17's table (tools/wide.py checks each list against the table).
function givTakenSay(){
  const x=giving.taken,s=x.shares;
  // each late line with its own date and committee as filed, then the notice line of the campaign it repeats (a row of these records)
  const notices=x.notices.map(n=>`${esc(n.name)}, ${cash(n.lateUsd)} on ${givDate(n.lateDate)} to the ${esc(fmtReported(n.jointName))}, repeating the notice line of ${givDate(n.date)} at ${esc(fmtReported(n.committee))} (${legislatorLink(n.b)})`).join('; ');
  return `<b>Corrected on ${givDate(givQ.ruled)}.</b> The study took ${cash(x.less)} out of its table of the same day, which stated ${cash(x.before)}. `+
    `${capital(numberWord(s.lines))} lines it held from 48-hour notices of a campaign were the campaign’s share of a gift to its joint fundraising committee, which the table also held at the joint committee (${cash(s.usd)}): `+
    `${numberWord(s.notices)} late lines that repeat such a notice are not added (${cash(s.noticesUsd)}), and for the other gifts the share is taken out (${cash(s.kept)}). `+
    `${capital(numberWord(x.levin.lines))} late lines on a state party’s Levin account (${cash(x.levin.usd)}) are out: that money is raised under state law and is not a federal contribution. `+
    `${capital(numberWord(x.copies.lines))} lines a conduit filed beside the committee’s own line of the same gift are out in the part the committee’s line holds (${cash(x.copies.usd)}). `+
    `The late lines not added, each beside the notice line these records already hold: ${notices}.`;
}
// What section 19 changed in section 18's table.
function givNineteenSay(){
  const n=giving.taken.nineteen;
  return `<b>Corrected again on ${givDate(givQ.ruled)}.</b> Matched line by line against a count of the same day made by one method, the table, which had stated ${cash(n.before)}, gains ${cash(n.more)}: `+
    `${count(n.added[0])} lines naming Anthropic it lacked (${cash(n.added[1])}), less ${wordCount(n.addedRefunds[0],'refund')} of those gifts (${cash(-n.addedRefunds[1])}); one refund now netted on its line (${cash(-n.netted)} out); one refund it had taken against a gift the committee still holds (${cash(n.notTaken)} back); one line of a report its amendment replaced (${cash(-n.superseded)} out); and the filed cents on ${count(n.cents[0])} lines held in whole dollars (${cash(n.cents[1])}). `+
    `${capital(numberWord(n.sameOut[0]))} lines of the same people naming no employer or another (${cash(n.sameOut[1])}) and ${numberWord(n.leadsOut[0])} leads (${cash(n.leadsOut[1])}) leave the lists apart, because the same gifts now count at the conduit’s line that names Anthropic.`;
}
// What section 20 changed: a committee is placed by what it was on the date of the gift (tools/wide.py proves each figure line by line and donor by donor).
function givTwentySay(){
  const n=giving.taken.twenty,from=givRow(n.from),to=givRow(n.to);
  return `<b>Placed by what the committee was on the date of the gift.</b> On ${givDate(n.ruled)} the study ruled that a gift counts under what the committee was on the day it was given; a later change of the committee’s kind under the same FEC number does not move it. `+
    `${capital(numberWord(n.committees))} committees were the campaign committees of candidates not in Congress when the gifts were made and became hybrid PACs later. ${capital(numberWord(n.lines))} lines (${cash(n.usd)}) therefore move from the row ${esc(from.name)} to the row ${esc(to.name)}: ${numberWord(n.record[0])} of the record’s donors’ lines (${cash(n.record[1])}) and ${numberWord(n.found[0])} lines found by the reconciliation (${cash(n.found[1])}). `+
    `${esc(from.name)}: ${cash(n.rows[n.from].before)} before, now ${cash(from.both)}. ${esc(to.name)}: ${cash(n.rows[n.to].before)} before, now ${cash(to.both)}. The total does not change. One lead of ${cash(n.leads[1])} moves too and stays out of every total.`;
}
// At the top of the records: where the by-category table is (its own view, ledger?section=giving).
const givingPointer=()=>note(`The records here cover members’ committees. Across all federal categories, the study counts ${cash(giving.total.both)} in personal gifts linked to Anthropic through reported work. ${givDates()} `+link('ledger','See them by category','textlink',{section:'giving'})+'.');
// The view ledger?section=giving: the section alone, and a link back to the records.
function givingView(){
  setTitle('Federal giving by category');
  return container(headline('Money  /  119th Congress','Federal giving by category','See how much went to candidates, parties and other federal committees.',[shared()])+
    givingSection()+note(link('ledger','Back to the contribution records','textlink')+'.'));
}

// The front page's screen.
function givingScreen(){
  const t=giving.total,sp=givRow('super_hybrid'),m=givRow('members'),seven=givSeven().slice().sort((a,b)=>b.both-a.both);
  return {id:'giving',label:'Giving, by category',open:'ledger?section=giving',
    numbers:[['giving-all',compact(t.both),`in federal gifts from ${givAbout} the study links to Anthropic through their reported work`],['giving-super',compact(sp.both),`of it to super PACs and hybrid PACs, ${givLimit}`]],
    say:`Of the federal gifts dated ${givDate(givQ.from)} or later, ${givReceived}, ${compact(m.both)} went to committees of members of Congress and ${compact(sp.both)} to super PACs and hybrid PACs; the figure shows the ${numberWord(seven.length)} categories, and its caption names the ${numberWord(givThin.length)} small rows of conduit lines not drawn.`,
    figure:frontFigure('Where it went',rankRows(seven.map(r=>({name:r.name,sub:r.k==='super_hybrid'?givLimit:'',n:r.both,text:compact(r.both)}))),
      esc(`Each gift is counted once. These are people’s own gifts. ${federal.refundShort} The nominee category does not show a current balance. Not drawn: ${givThin.map(k=>givRow(k)).map(r=>r.name[0].toLowerCase()+r.name.slice(1)+', '+cash(r.both)).join('; ')}.${GIVING_HOLD?' Not final: the study that made the table will issue it again, and these figures will change.':''}`))};
}

// One donor, the whole person, by the bases the study's per-donor table gives, each apart: the study’s “Names Anthropic on the line” column, refunds,
// the same person's lines that name no employer or another, and refunded money on them; leads, never added. Nothing is said of a line's
// employer beyond that basis. Gifts first filed in the late reports stand in their own rows. A site donor whose key the study counts under
// another key (giving.alias) shows that key's rows.
const givBases=[['on','Names Anthropic on the line'],['back','Refunded money, taken out'],['share','A campaign’s share of a gift to its joint committee, held on a second line, taken out'],['cents','Cents of the filed amount, where the study held whole dollars'],['off','Same person, line names no employer or another'],['offback','Refunded money on such a line, taken out']];
const givDonorNames={members_other_lines:'Members’ committees, lines the study’s count does not hold',other:'Other or not stated'};
// For the study’s counted entries the row "other" holds only gifts to ActBlue itself (tools/wide.py checks it), so it takes the table's name there.
const givDonorName=(k,on)=>k==='other'&&on?givRow(k).name:givDonorNames[k]||givRow(k).name;
const givDonorKey=d=>Object.hasOwn(giving.alias,d.group)?giving.alias[d.group]:d.group;
const givDonorRows=d=>d.channel==='employee'&&Object.hasOwn(giving.donors,givDonorKey(d))?giving.donors[givDonorKey(d)]:null;
// the record keys whose gifts this page holds under the key the study counts them under (person_alias.tsv; tools/build.py merges them)
const givMerged=d=>unique(d.items.map(r=>r.recordKey).filter(Boolean));
const givSamePerson=d=>[d,...donors.filter(x=>x!==d&&x.id!==d.id&&x.channel==='employee'&&givDonorKey(x)===givDonorKey(d))];
const givPeriods=['now','late','found','before'], givPeriodWords={now:'',late:', first filed Nov. 29 to Dec. 9, 2026',found:', '+givFound,before:', dated before 2025'};
function givDonorTable(list){
  const order=giving.rows.map(r=>r.k),by=groupBy(list.filter(r=>r.b!=='lead'),r=>r.p+' '+r.k);
  return [...by].map(([key,rs])=>({p:rs[0].p,k:rs[0].k,name:(rs[0].k==='members_other_lines'?'Conduit entries outside the Members row':givDonorName(rs[0].k,rs.every(r=>givCounted.includes(r.b))))+givPeriodWords[rs[0].p],
    ...Object.fromEntries(givBases.map(([b])=>[b,sum(rs.filter(r=>r.b===b),r=>r.usd)]))}))
    .sort((x,y)=>givPeriods.indexOf(x.p)-givPeriods.indexOf(y.p)||order.indexOf(x.k)-order.indexOf(y.k));
}
function givingDonor(d){
  const list=givDonorRows(d);if(!list)return '';
  const rows=givDonorTable(list),leads=list.filter(r=>r.b==='lead'),bases=givBases.filter(([b])=>rows.some(r=>r[b]));
  const members=sum(list.filter(r=>r.k==='members'&&r.p!=='found'&&givCounted.includes(r.b)),r=>r.usd),pages=givSamePerson(d),late=rows.some(r=>r.p==='late'),found=rows.some(r=>r.p==='found');
  // gifts the study holds in its other columns and this site’s records hold too since Dec. 27, 2026
  const here=sum(pages.flatMap(x=>x.items).filter(r=>r.found&&r.allocation!=='share'));
  if(members+here!==sum(pages,x=>x.amount)||here>sum(list.filter(r=>r.k==='members'&&r.p==='found'),r=>r.usd))throw new Error('A donor’s gifts to members do not reconcile: '+d.id);
  const cells=r=>bases.map(([b,label])=>`<td data-label="${label}" class="moneycol">${moneyCell(r[b])}</td>`).join('');
  const total=Object.fromEntries(bases.map(([b])=>[b,sum(rows,r=>r[b])]));
  return `<section class="giving-donor">${band('All federal giving on file, by category')}
    ${federal.donorCategoryNote(givDonorKey(d))}
    ${note('The study’s table per donor, for the whole person: each column is one of its bases, kept apart and not added together. It covers the 2025–26 files, '+givReceived+', and the gifts dated before 2025 this study already counted; other gifts dated before 2025 are not in it. The other figures on this page count gifts to members’ committees only.')}
    ${note(givDonorBasisNote)}
    ${givMerged(d).length?note('The filings give this name two ways, and the study counts both as one person: '+[d.group,...givMerged(d)].map(k=>esc(k)).join(' and ')+'. This page holds the gifts filed under both; the address of the other page leads here.'):''}
    ${pages.length>1?note('The filings give this name two ways, and the study counts both as one person. The figures here are for both pages together: '+pages.map(x=>link('donor/'+x.id,x.name,'textlink')+' ('+esc(x.group)+')').join(' and ')+'.'):''}
    ${late?note(`The rows marked “first filed” are gifts first filed in ${givLate}.${rows.some(r=>r.p==='late'&&r.k==='members')?` For gifts to members’ committees, the contribution list on this page draws on ${correctedSay()}.`:''}`):''}
    ${found?note(`The rows marked “found by the reconciliation” are what the study found on ${givDate(givQ.ruled)} when it matched its table line by line against a count made by one method: lines naming Anthropic its tables lacked, refunds of those gifts, and the filed cents where its tables held whole dollars. ${here?`Of them, ${cash(here)} to members’ committees is in this page’s contribution records since ${givDate(giving.foundHere.day)}; the rest is not.`:'They are not in this page’s contribution records.'}`):''}
    ${table(th('Category','namecol')+bases.map(([,label])=>th(label,'moneycol')).join(''),
      rows.map(r=>`<tr data-giving="${r.p==='now'?'':r.p+'-'}${r.k}"><th scope="row"><span class="table-name"><strong>${esc(r.name)}</strong>${r.k==='super_hybrid'?`<small>${givLimit}</small>`:''}</span></th>${cells(r)}</tr>`).join('')+
      `<tr data-giving="all" class="giving-total"><th scope="row"><span class="table-name"><strong>All federal, each column</strong></span></th>${cells(total)}</tr>`,'directory giving-grid')}
    ${note('For the Members of Congress row'+(late&&rows.some(r=>r.p==='late'&&r.k==='members')?', with the rows marked “first filed”':'')+(rows.some(r=>r.p==='found'&&r.k==='members')?', without the row marked “found by the reconciliation”':'')+', the amounts in the study’s “Names Anthropic on the line” column'+(list.some(r=>r.k==='members'&&r.p!=='found'&&r.b==='back')?' less the refunded money':'')+(here?' plus the '+cash(here)+' from the reconciliation':'')+' equal '+(pages.length>1?'the net amounts to members’ committees on the two pages, '+pages.map(x=>cash(x.amount)).join(' and ')+'.':'this page’s net amount to members’ committees.'))}
    ${list.some(r=>r.b==='share')?note('<b>A campaign’s share of a gift to its joint committee, held on a second line, taken out.</b> The study found the campaign’s share of this person’s gift to a joint fundraising committee also on a 48-hour notice line of the campaign, so the money stood twice; the gift stays whole at the joint committee and the share comes out in its own column ('+cash(sum(list.filter(r=>r.b==='share'),r=>r.usd))+'), as the study ruled on '+givDate(givQ.ruled)+'.'+(pages.some(x=>x.items.some(r=>r.found&&r.allocation==='share'))?' On '+givDate(giving.foundHere.day)+' this site did the same with '+cash(giving.foundHere.moved)+' of it, a share that a member’s leadership PAC reports.':'')):''}
    ${leads.length?note(`<b>Apart, never added.</b> ${cash(sum(leads,r=>r.usd))} in leads: ${wordCount(sum(leads,r=>r.lines),'line')} that may or may not be this person’s.`):''}</section>`;
}
// the bases the table sums: the study’s “on” entries, refunded money taken out, (section 18) a campaign's share held on a second line, taken out,
// and (section 19) the cents of the filed amount where the tables held whole dollars
const givCounted=['on','back','share','cents'];
const givBasisWords={cents:'cents of the filed amount, where the tables held whole dollars',share:'a campaign’s share of a gift to its joint committee, held on a second line, taken out',on:'names Anthropic on the line',back:'refunded money the tables still held, taken out',off:'same person, line names no employer or another',offback:'refunded money on a line naming no employer or another, taken out',lead:'lead only (never added)'};
const givDonorCsvRows=()=>Object.entries(giving.donors).flatMap(([key,list])=>list.map(r=>({person_key:key,part:giving.parts[r.p==='late'?'late':r.p==='found'?'found':'record'],period:r.p==='before'?'before 2025':'2025 on',category_key:r.k,category:givDonorName(r.k,givCounted.includes(r.b)),
  basis:givBasisWords[r.b],lines:r.lines,amount_usd:(r.usd/100).toFixed(2)})));
const givingSheets=sheet=>sheet('Giving by category',givWorkNote+' '+givDates()+' Each gift counts once with the study’s recorded adjustments. '+federal.refundShort,'giving-by-category',giving.rows,givCsv)+
  sheet('Giving by donor and category','The record’s donors by part, period, category and basis, as the study gives them. '+givDonorBasisNote+' Do not add it to the table above, and do not add the bases together. Leads are marked.','giving-by-donor',givDonorCsvRows())+
  sheet('Refunded money taken out','Each case taken out of the giving tables, with the filing lines that show it.','giving-refunds',giving.refunds,givRefundCsv);
