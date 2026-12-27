'use strict';
// Public identifiers are the join keys. Names, spelling variants and older rolls stay separate.
const atlas=data.atlas;
// the plain pages of companies and groups (tools/org_pages.py prints this line, tools/test_org_pages.py holds it to the tables). The one-file copy of the site does not hold them.
const orgPlainPages={"profiles":{"accenture":"companies/accenture","amazon":"companies/amazon","anthropic":"companies/anthropic","apollo":"groups/apollo-research","arc":"groups/alignment-research-center","ari":"groups/americans-for-responsible-innovation","ari_cri":"groups/center-for-responsible-innovation","averi":"groups/averi","caip":"groups/center-for-ai-policy","cais":"groups/cais","caisaf":"groups/cais-action-fund","carnegie":"groups/carnegie-endowment","cfr":"groups/council-on-foreign-relations","cip":"groups/collective-intelligence-project","client-110754":"groups/bsa","client-146969":"groups/us-chamber-of-commerce","client-156026":"groups/siia","client-66471":"groups/ai-policy-network","client-67891":"groups/control-ai","cnas":"groups/cnas","coefficient":"groups/coefficient-giving","constellation":"groups/constellation","cset":"groups/cset","dp":"groups/demand-progress","encode":"groups/encode","epoch":"groups/epoch-ai","fai":"groups/foundation-for-american-innovation","farai":"groups/far-ai","fdd":"groups/foundation-for-defense-of-democracies","fli":"groups/future-of-life-institute","fmf_aisf":"groups/frontier-model-forum","founders-pledge":"groups/founders-pledge","ftx":"groups/ftx-future-fund","goodventures":"groups/good-ventures","google":"companies/google","govai":"groups/govai","halcyon":"groups/halcyon-futures","horizon":"groups/horizon-institute","hudson":"groups/hudson-institute","iaps":"groups/iaps","ifp":"groups/institute-for-progress","k80":"groups/80000-hours","lawai":"groups/institute-for-law-and-ai","longview":"groups/longview-philanthropy","manifund":"groups/manifund","meta":"companies/meta","metr":"groups/metr","microsoft":"companies/microsoft","mlcommons":"groups/mlcommons","nvidia":"companies/nvidia","opaf":"groups/open-philanthropy-action-fund","openai":"companies/openai","openmined":"groups/openmined","palisade":"groups/palisade-research","public-first":"groups/public-first","public-first-action":"groups/public-first-action","rand":"groups/rand","redwood":"groups/redwood-research","rethink":"groups/rethink-priorities","saferai":"groups/saferai","schmidt_fund":"groups/schmidt-fund","securebio":"groups/securebio","sff":"groups/jaan-tallinn-and-sff","tallinn":"groups/jaan-tallinn-and-sff","tallinn_sff":"groups/jaan-tallinn-and-sff","tarbell":"groups/tarbell","tip":"groups/tech-integrity-project","transluce":"groups/transluce","xai":"companies/xai"},"other":{"companies/adobe":"Adobe","companies/alibaba":"Alibaba","companies/applied-materials":"Applied Materials","companies/arista":"Arista","companies/arm":"Arm","companies/asml":"ASML","companies/black-forest-labs":"Black Forest Labs","companies/broadcom":"Broadcom","companies/chai":"Chai AI","companies/character-ai":"Character.AI","companies/cisco":"Cisco","companies/clearview-ai":"Clearview AI","companies/commonwealth-fusion-systems":"Commonwealth Fusion Systems","companies/crusoe":"Crusoe","companies/deepseek":"DeepSeek","companies/dell":"Dell","companies/digital-realty":"Digital Realty","companies/discord":"Discord","companies/equinix":"Equinix","companies/globalfoundries":"GlobalFoundries","companies/hp":"HP","companies/inflection-ai":"Inflection AI","companies/kla":"KLA","companies/lam-research":"Lam Research","companies/lenovo":"Lenovo","companies/luka":"Luka (Replika)","companies/mcafee":"McAfee","companies/midjourney":"Midjourney","companies/mistral-ai":"Mistral AI","companies/moonshot-ai":"Moonshot AI","companies/netapp":"NetApp","companies/palo-alto-networks":"Palo Alto Networks","companies/perplexity":"Perplexity","companies/qts":"QTS","companies/qualcomm":"Qualcomm","companies/quantum-xchange":"Quantum Xchange","companies/reddit":"Reddit","companies/salesforce":"Salesforce","companies/samsung":"Samsung","companies/shield-ai":"Shield AI","companies/sk-hynix":"SK hynix","companies/skydio":"Skydio","companies/snap":"Snap","companies/snowflake":"Snowflake","companies/spacex":"SpaceX","companies/stability-ai":"Stability AI","companies/super-micro":"Super Micro","companies/synopsys":"Synopsys","companies/tesla":"Tesla","companies/texas-instruments":"Texas Instruments","companies/tiktok":"TikTok","companies/tokyo-electron":"Tokyo Electron","companies/truepic":"Truepic","companies/tsmc":"TSMC","companies/usa-rare-earth":"USA Rare Earth","companies/verizon":"Verizon","companies/vertiv":"Vertiv","companies/waymo":"Waymo","companies/wolfspeed":"Wolfspeed","companies/zoox":"Zoox","groups/abundant-future":"Abundant Future","groups/ai-futures-project":"AI Futures Project","groups/ai-now-institute":"AI Now Institute","groups/ai-objectives-institute":"AI Objectives Institute","groups/ai-safety-support":"AI Safety Support","groups/alliance-for-secure-ai":"Alliance for Secure AI Action","groups/american-mission":"American Mission","groups/association-of-national-advertisers":"Association of National Advertisers","groups/berkeley-existential-risk-initiative":"Berkeley Existential Risk Initiative","groups/bluedot-impact":"BlueDot Impact","groups/blueprint-biosecurity":"Blueprint Biosecurity","groups/building-the-future":"Building the Future","groups/cambridge-boston-alignment-initiative":"Cambridge Boston Alignment Initiative","groups/catalyze-impact":"Catalyze Impact","groups/center-for-applied-rationality":"Center for Applied Rationality","groups/center-for-human-compatible-ai":"Center for Human-Compatible AI","groups/centre-for-effective-altruism":"Centre for Effective Altruism","groups/centre-for-the-study-of-existential-risk":"Centre for the Study of Existential Risk","groups/chamber-of-progress":"Chamber of Progress","groups/civai":"CivAI","groups/ccia":"Computer & Communications Industry Association","groups/consumer-technology-association":"Consumer Technology Association","groups/convergent-research":"Convergent Research","groups/data-center-coalition":"Data Center Coalition","groups/defending-our-values-pac":"Defending Our Values PAC","groups/ea-funds":"EA Funds","groups/effective-institutions-project":"Effective Institutions Project","groups/effective-ventures-usa":"Effective Ventures Foundation USA","groups/existential-risk-observatory":"Existential Risk Observatory","groups/fathom":"Fathom","groups/forecasting-research-institute":"Forecasting Research Institute","groups/foresight-institute":"Foresight Institute","groups/forethought":"Forethought","groups/future-of-humanity-institute":"Future of Humanity Institute","groups/giving-what-we-can":"Giving What We Can","groups/global-priorities-institute":"Global Priorities Institute","groups/global-shield":"Global Shield","groups/guardrails-alliance":"Guardrails Alliance","groups/humanity-above-ai-pac":"Humanity Above AI PAC","groups/iliad":"Iliad","groups/iti":"Information Technology Industry Council","groups/institute-for-security-and-technology":"Institute for Security and Technology","groups/jobs-and-democracy-pac":"Jobs and Democracy PAC","groups/latino-victory-fund":"Latino Victory Fund","groups/leading-the-future":"Leading the Future","groups/lightcone-infrastructure":"Lightcone Infrastructure","groups/miri":"Machine Intelligence Research Institute","groups/mats":"MATS","groups/metaculus":"Metaculus","groups/national-association-of-broadcasters":"National Association of Broadcasters","groups/national-association-of-mutual-insurance-companies":"National Association of Mutual Insurance Companies","groups/netchoice":"NetChoice","groups/nonlinear":"Nonlinear","groups/nuclear-threat-initiative":"Nuclear Threat Initiative","groups/open-philanthropy-advisors":"Open Philanthropy Advisors","groups/ought":"Ought","groups/pauseai-us":"PauseAI US","groups/quantified-uncertainty-research-institute":"Quantified Uncertainty Research Institute","groups/recording-industry-association-of-america":"Recording Industry Association of America","groups/rethink-charity":"Rethink Charity","groups/safe-ai-forum":"Safe AI Forum","groups/sage-future":"Sage Future (AI Village)","groups/secure-ai-project":"Secure AI Project","groups/seedai":"SeedAI","groups/semiconductor-industry-association":"Semiconductor Industry Association","groups/sentinel-bio":"Sentinel Bio","groups/technet":"TechNet","groups/the-midas-project":"The Midas Project","groups/think-big":"Think Big","groups/timaeus":"Timaeus"}};
const orgPlainPage=(path,name)=>window.ledgerDirectory?'':`<a class="textlink" href="./${path}.html">${esc(name)} on one plain page</a>`;
const orgMap=indexBy(atlas.orgs);
const orgName=o=>o.name===o.name.toUpperCase() && o.name.length>10?
  titleName(o.name).replace(/\bFedex\b/g,'FedEx').replace(/\bJpmorgan\b/g,'JPMorgan').replace(/\bAfl-Cio\b/g,'AFL-CIO').replace(/'S\b/g,"'s"):o.name;
const orgLink=(id,label)=>link('organization/'+id,label||orgName(orgMap.get(id)),'textlink');
const repoPath=(key,file='',tree=false)=>'https://github.com/kevinnbass/'+key+'/'+(tree||!file?'tree':'blob')+'/'+atlas.references.commits[key]+(file?'/'+file:'');
const ref=(key,title,file='',tree=false)=>external(repoPath(key,file,tree),title);
const figPath=(key,file='')=>'figures/'+atlas.references.figures[key]+'/'+file;
const figRef=(key,title,file='')=>external(file?studyFile(figPath(key,file)):studyRoot+'/tree/'+sources.study+'/'+figPath(key),title);
const assoc='anthropic-political-money-and-network',letterRepo='nvidia-doj-letter-network',evalRepo='ai-evaluator-ties';
const energyRepo='energy-and-commerce-ai-bills',chairsRepo='huang-three-chairmen-ties',chipRepo='chip-rules-record';
const letterFolder='record/wide-map-v2/';
const bioRoll='https://github.com/unitedstates/congress-legislators/tree/c02ec2a4974f7c965b4cd2e3142fe384b000648f';
const councilPage='https://www.anthropic.com/news/introducing-the-anthropic-national-security-and-public-sector-advisory-council';
const ldar=id=>ldaForm(id);
const fecTypeUrl='https://www.fec.gov/campaign-finance-data/committee-type-code-descriptions/';
const fecMaster='https://www.fec.gov/campaign-finance-data/committee-master-file-description/';
const fullNames={...stateNames,AS:'American Samoa',GU:'Guam',VI:'U.S. Virgin Islands',PR:'Puerto Rico',MP:'Northern Mariana Islands'};
const regTypes={H:'House',S:'Senate',Q:'Qualified PAC',N:'Nonqualified PAC',O:'Super PAC',V:'Hybrid PAC · nonqualified',W:'Hybrid PAC · qualified',Y:'Qualified party committee',E:'Electioneering communication'};
const regPurpose={D:'Leadership PAC',J:'Joint fundraiser',P:'Principal campaign committee',A:'Authorized committee',B:'Lobbyist or registrant PAC',U:'No candidate authorization'};
const chambersByDate='Seat history follows the Congressional term files through Dec 16, 2026. Adjacent terms for the same seat appear together. District boundaries can change over time.';
const roleLink=(path,title,subtitle,tag='',options={})=>anchor(href(path,options),`<span><strong>${esc(title)}</strong><small>${esc(subtitle)}</small></span>${tag?`<b>${esc(tag)}</b>`:icon('next',17)}`,'role-link');
const box=(title,body,aside='',cls='')=>`<section class="context-block ${cls}"><div><h2>${esc(title)}</h2>${body}</div>${aside?`<div class="context-side">${aside}</div>`:''}</section>`;
const chairProfiles={M001199:'FA00',M001194:'ZS00',C001087:'IG00'};
const memberById=b=>members.get(b)||historical.find(r=>r.id===b);
const legislatorLink=b=>members.has(b)?memberText(members.get(b)):link('network/'+b,memberById(b).name,'textlink');
const linkedRoles={B000575:['advisers','National security advisory council','Anthropic named Roy Blunt to its advisory council in 2025.'],
  T000464:['advisers','National security advisory council','Anthropic named Jon Tester to its advisory council in 2025.'],
  C001044:['letter','The Nvidia letter','Brad Carson signed as president of Americans for Responsible Innovation. He and Chris Stewart also co-founded Public First Action.'],
  S001192:['letter','The letter to the Justice Department','Chris Stewart signed as a former member of Congress. His role with Public First Action is a separate connection.']};
function profileRoles(m){
  const b=m.id, list=[];
  const item=(path,head,body)=>list.push(roleLink(path,head,body));
  const go=(key,head,body)=>item('analysis/'+key,head,body);
  if(linkedRoles[b])go(...linkedRoles[b]);
  const campaign=Object.keys(namedCampaigns).find(k=>namedCampaigns[k]===b);
  if(campaign)list.push(roleLink('analysis/states',b==='CAND:H8CA11116'?'State Senate campaign':'Governor campaign','See the reported gifts to '+({B001267:'Bennet for Governor',B001243:'Marsha Blackburn’s campaign in Tennessee'}[b]||campaign)+'.','',{payer:'people',q:campaign,section:'entries'}));
  const senator=atlas.hearing.roster.find(r=>r.b===b);
  if(senator)go('hearing','Senate Banking · Dec 3',senator.cue?'Webcast captions first label this senator at '+senator.cue.split('.')[0]+'. Compare all 24 committee members.':'No speaker label matched in the captions. The committee roster includes this senator.');
  if(chairProfiles[b]||b==='K000389')go('chairs','House inquiry into Nvidia',chairProfiles[b]?'Chair of '+committees.get(chairProfiles[b]).label+'. See the committee record and the interviews of December 2026.':'Ranking member of the House Select Committee on China. See the interview announcement.');
  const bill=atlas.chip.flatMap(a=>a.versions).filter(v=>v.sponsor===b);
  if(bill.length)go('chips','Chip export legislation','Sponsored '+bill.map(v=>legislation.get(v.id).bill).join(' and ')+'. Follow the text into the December defense proposal.');
  const twin=atlas.overlap.find(r=>r.b===b);
  if(twin)go('pauses','Chip controls and data centers','Appears in both of the study’s policy groups. See what qualified on each side.');
  if(!twin&&atlas.chipGroup.includes(b))go('pauses','Chip export controls','One of the 124 members in the study of chip bills and public statements, by the records of mid-November 2026.');
  if(!twin&&atlas.pauseGroup.includes(b))go('pauses','Data center policy','See the separate study of pause proposals and statements about limiting data centers.');
  if(atlas.energyMembers.find(r=>r.b===b&&r.seat))go('commerce','Energy and Commerce','One of 54 seats in the November comparison of House referrals and employee contributions.');
  if(m.key){
    const lead=m.panels.filter(r=>r.panel.date===committeeDate&&!r.seat.flag&&r.seat.title&&/(chair|ranking)/i.test(r.seat.title));
    for(const {panel:p,seat:s}of lead.slice(0,3))item('committee/'+p.id,p.label,s.title+' · Dec 7 roster');
    const sponsors=m.bills.filter(x=>x.role==='sponsor'&&!bill.some(v=>v.id===x.bill.id));
    for(const x of sponsors.slice(0,2))item('bill/'+x.bill.id,x.bill.bill+' · Sponsor',x.bill.title);
  }
  if(m.key)list.push(...publicRoles(m));
  return list.length?`<div class="related-work">${stamp('In the record')}${list.join('')}</div>`:'';
}
function seatName(t){
  const [code,d]=t.seat.split('-'), state=fullNames[code]||code;
  if(t.chamber==='Senate')return state+' · Senate';
  if(['AS','DC','GU','VI','MP'].includes(code))return state+' · House delegate';
  if(code==='PR')return 'Puerto Rico · Resident commissioner';
  return state+' · House '+(d==='00'?'at large':'District '+Number(d));
}
const termHow={appointment:'Appointed','special-election':'Special election'};
function career(x,network=false){
  const b=x.id, bio=atlas.bios[b], m=members.get(b)||x;
  if(!bio)return '';
  const choice=bio.campaign;
  const sources=[external(bio.url,bio.source)];
  let aside='',add='';
  if(choice){
    const key=b.slice(5);
    aside=stamp('Federal candidacy')+`<p class="seat-key">${esc(fullNames[choice.state])} · House District ${Number(choice.district)}</p>`+
      caption(choice.year+' cycle · '+esc(choice.party)+' · '+esc(key))+links([external('https://www.fec.gov/data/candidate/'+key+'/','Candidate record'),external(fecCommittee(choice.principal),'Campaign committee')]);
    add=note('This entry follows an FEC candidate record. The November congressional roster has its own eligibility rules.');
  }else{
    const terms=bio.service, latest=terms.at(-1), oldest=terms[0];
    sources.push(external(bioRoll,'Service dates'));
    if(bio.vacancy)sources.push(external(studyFile('data/committees/MA1-all-committees/chamber_changes.tsv'),'House resignation record'));
    const spans=terms.slice().reverse().map(t=>`<li><strong>${esc(seatName(t))}</strong><span>${date(t.start)} – ${t.end?date(t.end):'in term on Dec 16, 2026'}${t.how?' · '+termHow[t.how]:''}</span></li>`).join('');
    const history=`<ol class="service-list">${spans}</ol>`+caption(chambersByDate);
    const first=oldest===latest?'':'First listed in the '+oldest.chamber+' in '+oldest.start.slice(0,4)+'. ';
    const last=latest.end?'Term ended '+date(latest.end)+'.':'Listed on Dec 16, 2026.';
    aside=stamp(terms.length===1?'Congressional service':'Most recent seat')+`<p class="seat-key">${esc(seatName(latest))}</p>`+
      caption((terms.length===1?'Began '+date(latest.start)+'. ':first)+last+(latest.how?' '+termHow[latest.how]+'.':''))+
      (terms.length===1?'':details('See service dates',history));
    if(network&&!x.items.length)add=note('This name is in the study index. The wider network study assigned no payment to this ID. A matching name alone cannot identify a recipient.');
    else if(oldest.start>'2026-11-26'||latest.start>'2026-11-26'||latest.end>'2026-11-26')add=note('The seat history extends beyond the November 26 roster. Comparisons keep the membership used in each study.');
  }
  return box('Background',`<p class="profile-copy">${esc(bio.text)}</p>`+add+links(sources),aside,'career')+profileRoles(m);
}

const viewWords={D:'A leadership PAC operates separately from a member’s principal campaign fund. Its spending can benefit other candidates.',J:'A joint fundraiser collects for several participants. A payment to the joint committee may be divided among them.',P:'A principal committee manages receipts and spending for a candidate’s federal campaign.',A:'The candidate has authorized this committee to handle campaign receipts or spending.',B:'The FEC identifies this as a lobbyist or registrant PAC. Its reports are distinct from a lobbyist’s personal donations.'};
function registration(id,items=[],outside=false){
  const r=atlas.fec[id];
  if(!r){
    if(!id.startsWith('ld-'))return '';
    const sponsors=unique(items.map(x=>x.firm).filter(Boolean));
    return box('How this payee appears',`<p class="profile-copy">${esc(items[0].recipient)}</p>`+note('Lobbyists reported this spelling on LD-203 forms. The names below come from each reported gift or honoree. The payee alone cannot establish a federal committee number.')+
      links([storyLink('identities','Matching payees to members'),storyLink('advisers','Who filed for Anthropic')]),
      stamp('Filing history')+`<p class="seat-key">${esc(narrowRange(items))}</p>`+caption(wordCount(items.length,'entry','entries')+' · '+wordCount(sponsors.length,'firm')+' · '+wordCount(unique(items.map(x=>x.donor)).length,'lobbyist')));
  }
  const grouping=r.type==='O'?'A super PAC reports independent expenditures separately from its receipts. A receipt here cannot identify the source of funding for a particular ad.':
    ['V','W'].includes(r.type)?'A hybrid PAC can accept contributions for independent spending in a separate account. The designation alone does not tell you how it used a particular gift.':
    viewWords[r.designation]||(r.type==='E'?'The FEC lists this group as a filer of electioneering communications.':'This registration identifies the filer. Specific transactions carry their own dates, amounts and purposes.');
  const loc=[r.city?titleName(r.city):'',fullNames[r.state]||r.state].filter(Boolean).join(', ');
  const special=id==='C00930503'?orgLink('public-first'):id==='C30003586'?orgLink('public-first-action'):id==='C00946111'?orgLink('anthropac'):'';
  return box(regPurpose[r.designation]||'Committee registration',
    `<p class="profile-copy">${esc(grouping)}</p>`+caption(esc(r.name)+(loc?' · '+esc(loc):''))+
    links([external(fecCommittee(id),'FEC record'),external(fecTypeUrl,'Committee types'),external(fecMaster,'Designations'),special, outside?storyLink('public-first','Following receipts'):'']),
    stamp('FEC · '+r.cycle+' cycle')+`<p class="seat-key">${esc(regTypes[r.type]||r.type)} · ${esc(id)}</p>`+
    caption([r.candidate?'Candidate '+esc(r.candidate):'',r.affiliation&&r.affiliation!=='UNK'?'Party code '+esc(r.affiliation):'',r.connected&&!/^(NONE|N\/A|NA)$/i.test(r.connected)?'Connected organization · '+esc(r.connected):''].filter(Boolean).join('<br>')||'The registration applies to the listed cycle.'));
}
function donorContext(d){
  if(d.channel==='pac')return registration('C00946111',d.items);
  const sortedRows=sorted(d.items,r=>r.date);
  if(d.channel==='lobbyist'){
    const filed=atlas.lobbyists.find(r=>'l-'+r.id===d.id);
    if(!filed)return '';
    return box('Lobbying background',`<p class="profile-copy">${esc(filed.sharedText?'Two lobbyist IDs in one filing have identical wording about prior jobs. The source does not resolve the duplication. See the filed text.':filed.job||'The reports in this series do not list a covered government position for this lobbyist. A blank field cannot establish the person’s employment history.')}</p>`+
      caption(filed.sharedText?'Two IDs · one disclosure':filed.job?'Most recent nonempty covered-position entry · '+date(filed.date)+' · Text as filed':'Federal lobbying reports for Anthropic')+
      links([orgLink(filed.org),filed.filing?external(ldar(filed.filing),'Disclosure'):figRef('AR2','Roster record','record/rows.tsv'),storyLink('advisers','All lobbyists and advisers')]),
      stamp(filed.inside?'In-house':'Outside firm')+`<p class="seat-key">${wordCount(filed.n,'filing')}</p>`+caption(esc(filed.quarters)));
  }
  const jobs=unique(sortedRows.map(r=>atlas.jobs[r.id]).filter(Boolean));
  const pctLabel=d.amount>0?pct(d.amount,totalsAll.employee,2)+' of net employee giving in the congressional ledger.':'The reported contributions and adjustments net to zero.';
  const linkables=unique(d.items.map(r=>r.employer).filter(Boolean));
  return box('In the filings',`<p class="profile-copy">${esc(jobs.length?'Reported occupation'+(jobs.length>1?'s':'')+' · '+jobs.join(' / '):'No occupation is listed in the employee rows for this name.')}</p>`+
    caption('Reported employer'+(linkables.length>1?'s':'')+' · '+esc(linkables.join(' / ')))+
    links([orgLink('anthropic'),storyLink('concentration','Donor concentration'),storyLink('joint','Joint fundraising')]),
    stamp('Dates in this ledger')+`<p class="seat-key">${esc(narrowRange(sortedRows))}</p>`+caption(pctLabel+' Grouped names can cover more than one person.'));
}
const panelStories={SSBK:['hearing','chips'],ZS00:['chairs','chips'],IG00:['chairs'],FA00:['chairs','chips'],IF00:['commerce','frontier']};
const houseRules='https://rules.house.gov/sites/evo-subsites/rules.house.gov/files/documents/c-rules-119th_xml_0.pdf';
const senateRules='https://www.senate.gov/about/origins-foundations/committee-system/committee-rules.htm';
function panelContext(p){
  const parent=committees.get(p.parent)||p;
  const k=parent.official||parent.id;
  const narrow=!!p.parent;
  const acts=atlas.referrals.filter(r=>r.panel===(narrow?p.id:k));
  const counts=atlas.byCommittee.find(r=>r.panel===k);
  const secondary=narrow?'These subjects describe the full committee. The April subcommittee roster below has its own scope.':'';
  const sub=acts.length?details('Bills and committee activity',committeeActions(acts,true)+caption('The study follows 34 bills from the 119th Congress named in Anthropic lobbying reports. The action label distinguishes referrals from correspondence and other business.')+links([figRef('MB6','Actions table','record/referrals.tsv')])):'';
  return box(narrow?'Parent committee’s work':'What the committee covers',`<p class="profile-copy">${esc(atlas.jurisdiction[k])}</p>`+
    (secondary?caption(secondary):'')+links([p.chamber==='House'?external(houseRules,'House rules'):p.chamber==='Senate'?external(senateRules,'Senate rules'):'',
      ...(panelStories[k]||[]).slice(0,narrow?1:2).map(s=>storyLink(s))])+sub,
    (!narrow&&counts)?stamp('Separate November study')+`<p class="seat-key">${wordCount(counts.n,'AI bill')} referred</p>`+caption('Titles in the November 23 comparison. A bill can go to more than one committee.')+storyLink('commerce','See all panels'):'');
}
function committeeActions(acts,toBill=false){
  return `<div class="fact-list">${acts.map(a=>{
    const b=legislation.get(a.bill),p=committees.get(a.panel);
    return `<div>${toBill?link('bill/'+b.id,b.bill,'textlink'):link('committee/'+p.id,p.label,'textlink')}<strong>${esc(a.kind)}</strong>${caption(esc(a.text))}</div>`;
  }).join('')}</div>`;
}
function billContext(b){
  const actions=atlas.referrals.filter(r=>r.bill===b.id);
  const act=atlas.chip.find(a=>a.versions.some(r=>r.id===b.id));
  const concept=act?box('In the December 8 defense text',`<p class="profile-copy">${esc((act.included?act.match+' · ':'The act’s name is absent. Two provisions appear in ')+act.where)}</p>`+links([storyLink('chips','Compare all nine bills'),figRef('MB7','Text comparison','record/acts.tsv')])):b.id==='119-hr9925'?box('Who mentioned this bill?',`<p class="profile-copy">Federal filings from the third quarter of 2026 show which lobbying clients named the FRONTIER Act and which reports stated a position.</p>`+storyLink('frontier')):'';
  return concept+(actions.length?band('Committee record')+committeeActions(actions)+links([figRef('MB6','Actions and referrals','record/referrals.tsv')]):'');
}

const orgAreas=sorted(unique(atlas.orgs.map(o=>o.area)));
const caseOrgs={anthropic:'Claude PBC AnthroPAC',coefficient:'Open Philanthropy Open Phil',govai:'Centre Governance',fmf_aisf:'Frontier Model Forum',caisi:'NIST US AI Safety Institute CAISSI Center for Advancing Innovation and Standards for Super Intelligence',metr:'Model Evaluation Threat Research ARC Evals',tarbell:'Journalism fellows',ari:'ARI',caisaf:'CAIS Action Fund',fdd:'FDD',cfr:'CFR',ifp:'IFP',cais:'CAIS',nvidia:'Jensen Huang',gdm:'Alphabet',google:'DeepMind',ukaisi:'UK AI Safety Institute'};
const orgRows=sorted(atlas.orgs.map(o=>{
  const roles=[...atlas.signers.filter(s=>s.org===o.id).map(s=>s.name),...atlas.lobbyists.filter(r=>r.org===o.id).map(r=>r.name)];
  return {...o,search:norm([o.id,o.name,o.area,caseOrgs[o.id],...roles].join(' ')),roles};
}),orgName);
const recordTypes={lab:'Lab work',government:'Government',funding:'Funding'};
const signatories={anthropic:'Anthropic',google:'Google',openai:'OpenAI',meta:'Meta',nvidia:'Nvidia',xai:'xAI'};
const resultTypes={'negative':'No match in searched records','n/a':'Not applicable','documented':'Documented','searched, not public':'Records unavailable to public','route failure':'Source not reached'};
const broaderRoutes={Money:'Linked funding source',Investor:'Shared investor',Engaged:'Direct work',Person:'Shared personnel'};
const tiesByKind={money:'Money or in-kind support',people:'People',engagement:'Engagement',investment:'Investment'};
const directLabel=n=>Number.isInteger(n)?n?wordCount(n,'supporting row'):'No match':n==='not public'?'Records not public':'Source not reached';
const documented=n=>Number.isInteger(n)&&n>0;
const orgRecords=o=>atlas.evalEdges.filter(r=>r.start===o.id||r.end===o.id);
const orgCard=o=>anchor(href('organization/'+o.id),`<div>${stamp(o.area)}<h3>${esc(orgName(o))}</h3></div>${icon('next',19)}`,'org-card');
function orgStrip(keys){
  return `<div class="org-grid">${keys.map(k=>orgCard(orgMap.get(k))).join('')}</div>`;
}
function orgDirectory(){
  setTitle('Organizations');
  const list=orgRows.filter(o=>(!query.area||o.area===query.area)&&matches(o.search,query.q));
  const pg=pagination(list.length,30);
  const filters=filterbar([filter('Name, role or organization'),select('area','Area of work',{'':'All areas',...Object.fromEntries(orgAreas.map(l=>[l,l]))})]);
  return container(headline('Research directory','Organizations',
    'Look up the organizations behind the lobbying filings, campaign reports, policy letters and AI evaluations. Each profile links to the records that put it here.',[shared()])+
    links([link('funds','Outside committees','textlink'),link('recipients','Campaign recipients','textlink'),link('committees','Congressional panels','textlink'),link('safety','AI safety funding','textlink'),...(window.ledgerDirectory?[]:['<a class="textlink" href="./groups/index.html">Groups on plain pages</a>'])])+
    (!hasFilters(['q','area'])?band('Start here')+orgStrip(['anthropic','nvidia','public-first-action','tarbell','coefficient','metr']):'')+
    band('All organizations')+filters+resultbar(list.length,'of '+orgRows.length+' organizations',
       (hasFilters(['q','area'])?resetLink():'')+exportButton('organizations',list,orgCsv))+
    (list.length?orgStrip(pg.take(list).map(o=>o.id))+pg.html:noResults()));
}
const fundingLimit='Awards, payments and recommendations can refer to the same grant. Each line keeps the source’s verb, dates and named payees. The sums cover all purposes in that source, including work unrelated to chip policy.';
const directLimit='A connection can mean work, money, a common staff member or investment. A search without a match covers only the sources checked. These results cannot establish independence, selection as an auditor or influence on a test.';
const lineNote={
  'line.gv.tarbell':'Mixed purpose. The payee was Players Philanthropy Fund. Some entries also name Training for Good.',
  'line.sff.tarbell':'Includes a conditional matching recommendation of $200,000.',
  'line.gv.hudson':'Restricted to the Bipartisan Commission on Biodefense, which Hudson sponsored.',
  'line.gv.iaps':'The return names Rethink Priorities. The displayed amount excludes money outside the study’s allocation.',
  'line.cg.ifp':'These awards are in Coefficient Giving’s Abundance & Growth program.'
};
function grantRecords(items){
  return `<div class="record-cards">${items.map(r=>{
    const via=unique(r.via).filter(x=>x&&!r.payees.includes(x));
    const desc=fieldList([['Payees in the source',unique(r.payees).join(' · ')],['Intermediaries',via.join(' · ')],['Purposes',unique(r.purpose).join(' · ')],['Restricted portion',r.restricted?cash(r.restricted):'']]);
    const period=r.start===r.end?date(r.start):date(r.start)+' – '+date(r.end);
    return `<section><div class="pair-title"><h3>${orgLink(r.payer)} <span>${esc(r.verb)}</span> ${orgLink(r.org)}</h3><strong>${cash(r.amount)}</strong></div>
      ${caption(period+' · '+wordCount(r.n,'source entry','source entries')+(r.outside?' · Outside the letter study’s funding group':''))}
      ${lineNote[r.code]?note(lineNote[r.code]):''}${details('Payees and purposes',desc)}</section>`;
  }).join('')}</div>`;
}
function orgEvidence(o){
  const name=o.id, filters=atlas.accord[name], sources=[];
  let content='';
  if(filters){
    const n=Object.values(filters).filter(documented).length;
    content+=band('The six signatories',storyLink('evaluators','Compare the full roster'))+caption('Direct connections documented by Oct 9, 2026 · '+n+' of 6 companies')+
      `<div class="audit-grid">${Object.entries(filters).map(([lab,num])=>`<div class="${documented(num)?'observed':''}">${orgLink(lab,signatories[lab])}<small>${directLabel(num)}</small></div>`).join('')}</div>`+
      details('What the five other company searches found',caption('The published table breaks down these five companies by category. The Anthropic figures use a separate record.')+
        `<div class="fact-list">${Object.keys(filters).filter(k=>k!=='anthropic').map(k=>`<div><strong>${esc(signatories[k])}</strong>${fieldList(Object.entries(atlas.matrix[name+'/'+k]).map(([c,v])=>[tiesByKind[c],resultTypes[v]]))}</div>`).join('')}</div>`)+
      note(directLimit);
    const wideKeys=atlas.routes[name];
    content+=box('A broader look at Anthropic',`<p class="profile-copy">${esc(wideKeys.length?wideKeys.map(k=>broaderRoutes[k]).join(' · '):'None of the four routes documented.')}</p>`+
      caption('This second definition also counts connections through particular funders, investors and people at Coefficient Giving.')+storyLink('routes','Explore the four definitions'));
    sources.push(ref(evalRepo,'Six-company comparison','ev9-who-could-audit.html'),ref(evalRepo,'Four routes','ev8-tiers.html'));
  }
  const ed=orgRecords(o);
  if(ed.length){
    const types=unique(ed.map(r=>r.kind));
    const mode=types.includes(query.kind)?query.kind:'';
    const find=ed.filter(r=>(!mode||r.kind===mode)&&matches(norm([orgMap.get(r.start).name,orgMap.get(r.end).name,r.description].join(' ')),query.q));
    const pg=pagination(find.length,10);
    const body=pg.take(find).map(r=>{
      const right=r.start===name;
      const other=right?r.end:r.start;
      const label=r.kind==='funding'?(right?'Funding source':'Funding record') :recordTypes[r.kind];
      return `<div><div class="pair-title"><h3>${orgLink(other)}</h3>${stamp(label)}</div>
        ${caption(esc(orgMap.get(r.start).name)+' → '+esc(orgMap.get(r.end).name))}
        <p>${esc(r.description)}</p>${r.link?external(r.link,'Source document'):''}</div>`;
    }).join('');
    content+=band('Records from the evaluation study',storyLink('evaluators','Study guide'))+
      note('The map groups some records together. Each source link opens a supporting document. A line can include multiple rows, and money can pass through several groups.')+
      (ed.length>5||query.q||mode?filterbar([filter('Find a relationship'),select('kind','Type of record',{'':'All records',...Object.fromEntries(types.map(k=>[k,recordTypes[k]]))},mode)]):'')+
      resultbar(find.length,'of '+ed.length+' records',(mode||query.q?resetLink('organization/'+name):'')+exportButton('relationships-'+name,find,edgeCsv))+
      (find.length?`<div class="record-cards">${body}</div>`+pg.html:noResults('organization/'+name));
    sources.push(ref(evalRepo,'Map and source tables'));
  }
  return [content,sources];
}

const letterCredit='The public letter lists affiliations to identify the signers. A grant to an employer does not show that money went to the signer or paid for the letter.';
const printJob=r=>r.sharedText?'The disclosure repeats the same position for two different lobbyist IDs. See the report for the filed wording.':r.job||'No covered position entered on these filings.';
const asFiledFirm=r=>r.inside?'In-house at Anthropic':orgName(orgMap.get(r.org));
function lobbyCards(rows,showFirm=true){
  return `<div class="record-cards">${rows.map(r=>{
    const donor=donorMap.get('l-'+r.id);
    return `<div><div class="pair-title"><h3>${personLink('lobbyists',r.id,titleName(r.name),'textlink')}</h3>${stamp(wordCount(r.n,'filing'))}</div>
      ${showFirm?orgLink(r.org,asFiledFirm(r)):''}<p>${esc(printJob(r))}</p>
      ${caption('Listed in '+esc(r.quarters)+(r.date?' · Position wording filed '+date(r.date):''))}
      ${links([r.filing?external(ldar(r.filing),'Disclosure'):figRef('AR2','Roster source','record/rows.tsv'),donor?link('donor/'+donor.id,'Personal contributions','textlink'):''])}</div>`;
  }).join('')}</div>`;
}
function frontierCards(rows,showFirm=true){
  return `<div class="record-cards">${rows.map(r=>`<div><div class="pair-title"><h3>${showFirm?orgLink(r.org):esc(r.firm)}</h3>${stamp(date(r.date))}</div>${caption((showFirm?esc(r.firm)+' · ':'')+esc(r.where))}<p>${esc(r.words)}</p>${r.position?note('Explicit position · '+esc(r.position)):''}${external(ldar(r.filing),'Filed report')}</div>`).join('')}</div>`;
}
const orgStudies={anthropic:['timing','chips','advisers','frontier','states','evaluators','routes'],anthropac:['overlap','refunds'],
  'public-first':['public-first'],'public-first-action':['public-first','letter'],tarbell:['journalism','letter'],metr:['metr','routes','evaluators'],
  nvidia:['hearing','chairs','chips','letter','evaluators'],coefficient:['journalism','letter','routes'],ari:['letter'],npr:['journalism'],'machine-gods':['journalism']};
function orgPage(o){
  if(!o)return missing('organization','organizations');
  const id=o.id;
  setTitle(orgName(o));
  const [detail,src]=orgEvidence(o);
  const connected=unique([...(o.related||[]),...atlas.orgs.filter(x=>x.related?.includes(id)).map(x=>x.id)]);
  const signed=atlas.signers.filter(s=>s.org===id);
  const money=atlas.funding.filter(r=>r.org===id||r.payer===id);
  const named=atlas.frontier.filter(r=>r.org===id);
  const filed=atlas.lobbyists.filter(r=>r.org===id);
  const orgPaths={testing:'evaluators',letter:'letter',filers:'advisers',frontier:'frontier',state:'states'};
  const studies=unique([...(orgStudies[id]||[]),orgPaths[o.source],money.length?'letter':'',named.length?'frontier':'',o.area==='Journalism'?'journalism':''].filter(Boolean));
  let body='';
  const docs=[];
  if(id==='anthropic'){
    body+=band('Three lines in Congress')+channelTally(gifts,{to:k=>href('ledger',{by:k})})+note('Personal gifts, PAC disbursements and lobbyist contributions have different sources. Employee and lobbyist giving cannot be treated as corporate spending.')+
      links([link('donors','Explore the donors','textlink'),link('outside','Beyond Congress','textlink')]);
    docs.push(external(studyRoot+'/tree/'+sources.study,'Contribution study'));
  }
  body+=publicOrg(id)+safeOrg(id);
  const reportingId={anthropac:'C00946111','public-first':'C00930503','public-first-action':'C30003586'}[id];
  if(reportingId)body+=periodDirectory.entryPoint(reportingId);
  if(publicDocs[id])docs.push(...publicDocs[id]());
  if(id==='anthropac')body+=registration('C00946111')+links([link('donor/anthropac','All congressional disbursements','textlink')]);
  if(id==='public-first')body+=registration('C00930503')+links([link('fund/C00930503','Receipts in the study','textlink')]);
  if(id==='public-first-action'||id==='ari'){
    body+=box('Two signers of the Nvidia letter',prose(legislatorLink('C001044')+' and '+legislatorLink('S001192')+' co-founded Public First Action. Carson signed the November 18 letter as president of Americans for Responsible Innovation. Stewart used his former congressional title.')+
      links([storyLink('letter','How the 15 signatures were counted'),ref(letterRepo,'Founding roles',letterFolder+'record.tsv')]));
  }
  if(id==='public-first-action'){
    const ps=outsideRows('pledge'),tx=outsideRows('nonprofit');
    body+=stats([entry('Company announcements',cash(sum(ps)),wordCount(ps.length,'commitment')),entry('Receipts reported by committees',cash(sum(tx)),wordCount(unique(tx.map(r=>r.cid)).length,'recipient'))])+
      note('The announcements and the receipts cover different records. Neither establishes which funds paid for a campaign ad.')+
      links([link('outside','Company announcements','textlink',{by:'pledge'}),link('outside','FEC receipts','textlink',{by:'nonprofit'}),external(fecCommittee('C30003586'),'FEC filer')]);
    docs.push(external(studyFile(sourcePaths.nonprofit),'FEC receipt rows'),external(studyFile(sourcePaths.pledge),'Company statements'));
  }
  if(o.source==='state'){
    const x=atlas.associations.find(a=>a.org===id);
    const trs=atlas.stateLines.filter(r=>r.org===id);
    body+=box('Contributions from Anthropic',fieldList(trs.map(r=>[date(r.date),cash(r.amount)])),stamp('Section 527 · EIN '+x.ein)+`<p class="seat-key">${cash(x.amount)}</p>`+caption(wordCount(trs.length,'entry','entries')));
    docs.push(ref(assoc,'Company contributions','tables/company_527.tsv'),ref(assoc,'State ledger','tables/state_lines.tsv'));
  }
  const publications=atlas.advocacy.filter(r=>r.org===id);
  if(publications.length){
    body+=band('Arguments about chip controls',storyLink('advocacy','Compare eight organizations'))+note(policySearchLimit)+
      details('See '+wordCount(publications.length,'publication or signature','publications and signatures'),actionList(publications,false));
    docs.push(ref(letterRepo,'Publication records',letterFolder+'inputs/acts_census.tsv'),ref(letterRepo,'Other views',letterFolder+'inputs/acts_other_side.tsv'));
  }
  if(signed.length)body+=band('On the November 18 letter')+fieldList(signed.map(x=>[x.name,x.title+' · '+x.group]))+note(letterCredit)+links([external(atlas.letterUrl,'Read the signed letter')]);
  if(money.length)body+=band('Records in the policy funding study',exportButton('policy-funding-'+id,money,grantCsv))+note(fundingLimit)+grantRecords(money);
  if(o.source==='letter'||money.length||signed.length)docs.push(ref(letterRepo,'Funding records',letterFolder+'record.tsv'),ref(letterRepo,'Scope and definitions','audit/wide-map-v2/LIMITS.md'));
  if(named.length){
    body+=band('FRONTIER Act disclosures')+frontierCards(named,false)+note('Naming a bill alone does not establish support or opposition.');
    docs.push(figRef('ME3','Clients and filings','record/clients_naming.tsv'));
  }
  if(filed.length){
    body+=band('Listed for Anthropic',storyLink('advisers','Compare firms'))+lobbyCards(filed,false);
    docs.push(figRef('AR2','Lobbyist roster','record/rows.tsv'));
  }
  body+=detail;
  const related=studies.length?`<div class="org-read">${stamp('Related analysis')}${links(studies.map(k=>storyLink(k)))}</div>`:'';
  return container(bread([['organizations','Organizations'],[null,orgName(o)]])+
    headline(o.area,orgName(o),esc(o.text),[shared()])+(orgPlainPages.profiles[id]?links([orgPlainPage(orgPlainPages.profiles[id],orgName(o))]):'')+related+body+
    (connected.length?band('Related profiles')+orgStrip(connected):'')+
    sourceLinks(unique([...docs,...src,link('organizations','Organization directory','textlink')])), 'org-page');
}
