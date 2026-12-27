'use strict';
// People: one page for each person the Government, AI safety, lobbying, staff and letter tables name, and a directory.
// data.persons holds only ids, names and keys. Every role shown here is read from the row another section already shows.
const prs=data.persons.people, prsMap=indexBy(prs);
const prsOwner=new Map();
for(const p of prs)for(const [t,keys] of Object.entries(p.keys))for(const k of keys)prsOwner.set(t+'\t'+k,p);
const personFor=(table,key)=>prsOwner.get(table+'\t'+key);
// A name in another section's table opens the person's page. A name without a person stays plain.
const personLink=(table,key,label,cls='table-link')=>{const p=personFor(table,key);return p?link('person/'+p.id,label,cls):`<strong>${esc(label)}</strong>`;};
const prsParts={anthropic:'Anthropic',government:'Government',coefficient:'Coefficient Giving',testers:'Testing groups',funded:'Groups linked to grant awards',lobbying:'Lobbying',staff:'Congress staff',gifts:'Campaign gifts',letters:'Letters'};
const prsOrgId=new Map();
for(const o of atlas.orgs)for(const n of [o.name,orgName(o)])if(!prsOrgId.has(norm(n)))prsOrgId.set(norm(n),o.id);
// The site's organization caisi is the Center for AI Standards and Innovation under its full name.
if(orgMap.has('caisi'))prsOrgId.set(norm('Center for AI Standards and Innovation'),'caisi');
// A source of the ties table belongs to the Anthropic side, the funder's side, or both (a person's own site).
function prsTieSide(u){
  const inner=u.match(/^https?:\/\/web\.archive\.org\/web\/[^/]+\/(https?:\/\/.*)$/), h=new URL(inner?inner[1]:u).hostname.replace(/^www\./,'');
  if(['coefficientgiving.org','openphilanthropy.org','centreforeffectivealtruism.org'].includes(h))return 'coefficient';
  if(['anthropic.com','stratechery.com','bsky.app','fortune.com','transformer-circuits.pub'].includes(h)||/^https:\/\/x\.com\/albrgr\//.test(u))return 'anthropic';
  return 'both';
}
const prsTieSources=(r,side)=>r.sources.filter(s=>prsTieSide(s[1])!==(side==='anthropic'?'coefficient':'anthropic'));
// Words that do not tell two roles at the AI Safety Institute apart.
const prsCommon=new Set(['there','when','that','with','from','safety','institute','government','governments','standards','innovation','center','commerce','department','departments']);
const prsWords=s=>norm(s).split(' ').filter(w=>w.length>3&&!prsCommon.has(w));
// The line under the name: where, then the role. The first word goes to lower case only when the rest of its first phrase has no capital except a month, so a title such as "Chief of Staff" stays as printed.
const prsMonths=/^(January|February|March|April|May|June|July|August|September|October|November|December)$/;
const prsLower=s=>{const w=s.split(/[,.;]/)[0].split(/\s+/);return /^[A-Z][a-z]+(-[a-z]+)*$/.test(w[0])&&w.slice(1).every(x=>!/^[A-Z“"]/.test(x)||prsMonths.test(x))?s[0].toLowerCase()+s.slice(1):s;};
// The funder's tables also give the page of a group under its full name ("Alignment Research Center" is the page arc).
for(const r of [...safe.grants,...safe.trustees,...safe.bridge])if(r.page&&!prsOrgId.has(norm(r.org)))prsOrgId.set(norm(r.org),r.page);
const prsTesting=new Set(Object.keys(atlas.routes));
const prsRows=(list,key,name)=>list.filter(r=>r[key]===name);
const prsLetter='2026-11-18';
// Rule A: which row a link documents. Exceptions read in the saved pages are in sides.tsv (make_persons.py). Else a link of a `both` line on the
// Anthropic or funder site documents that side only, and a link elsewhere (the group's own page, a tax return) stays on both rows.
const prsSides=new Map((data.persons.sides||[]).map(([p,t,u,s,place])=>[[p,t,u,place].join('\t'),s]));
const prsHost=u=>{const inner=u.match(/^https?:\/\/web\.archive\.org\/web\/[^/]+\/(https?:\/\/.*)$/);return new URL(inner?inner[1]:u).hostname.replace(/^www\./,'');};
const prsHostSide=u=>{const h=prsHost(u);return /(^|\.)anthropic\.com$/.test(h)?'anthropic':['coefficientgiving.org','openphilanthropy.org'].includes(h)?'coefficient':'other';};
// side: 'mine' = the Anthropic or funder row, 'other' = the group's or the government row.
function prsLinkGoes(p,table,u,where,dflt,place=''){
  const s=prsSides.get([p.id,table,u,place].join('\t'));
  if(s)return s==='both'||(s==='anthropic')===(where==='mine');
  return dflt(u)===where||dflt(u)==='both';
}
// Rule D and G: a page's date names the page's publisher, from its link.
const prsPublishers={'bidenwhitehouse.archives.gov':'White House','nist.gov':'NIST','foreign.senate.gov':'Senate Foreign Relations Committee','concordia.net':'Concordia',
  'community.triblive.com':'TribLive','foreignaffairs.com':'Foreign Affairs','finpolicy.georgetown.edu':'Georgetown University','hks.harvard.edu':'Harvard Kennedy School',
  'climate.uchicago.edu':'University of Chicago','kleinmanenergy.upenn.edu':'University of Pennsylvania','brookings.edu':'Brookings','politicalscience.stanford.edu':'Stanford University',
  'isi.edu':'USC Information Sciences Institute','commonsensemedia.org':'Common Sense Media','rockefellerfoundation.org':'Rockefeller Foundation','paulfchristiano.com':'Own site',
  'energypolicy.columbia.edu':'Columbia University','a16z.com':'Andreessen Horowitz','lda.gov':'Lobbying disclosure','eenews.net':'E&E News','dgagroup.com':'DGA Group'};
const prsPublisher=u=>{const h=prsHost(u), name=prsPublishers[h];if(!name)throw new Error('no publisher for '+h);return name;};
// "Sept. 12, 2024 (page date)" with a White House link prints "White House page of Sept. 12, 2024": no brackets inside brackets.
const prsWhen=(when,u)=>{const m=when.match(/^(.*) \((page|list) date\)$/);return m?prsPublisher(u)+' '+m[2]+' of '+m[1]:when;};
const prsLabel=(u,d)=>prsPublisher(u)+(d?', '+date(d):'');
// Rule 4 (findings 8, 9): a lobbyist named only on a registration is said to be so; the link is labelled with its kind and date.
const prsFilingLabel=l=>l.registered?'Registration, '+date(l.registered):'Disclosure';
const prsQuarters=l=>l.registered?'Named on the firm’s registration for this client, and on no quarterly report as someone who lobbied':l.quarters;
// Rule F and E: every role line starts with a capital; a leading "a" goes; "advisor" that a source prints in lower case is spelled "adviser".
const prsRole=s=>{s=s.replace(/^(a|an) (?=[a-z])/,'').replace(/\badvisor\b/g,'adviser');return s&&s[0].toUpperCase()+s.slice(1);};
// Rule B: a line whose words and numbers another line of the same row holds is dropped; the pairs that no rule joins are merged by merges.tsv.
const prsMerges=new Map();for(const [p,a,b,shown] of data.persons.merges||[]){if(!prsMerges.has(p))prsMerges.set(p,[]);prsMerges.get(p).push([a,b,shown]);}
const prsFill=new Set('the and for of at in to its on by as from with a an former formerly earlier named before that then later government governments'.split(' '));
const prsFacts=s=>new Set(norm(s.replace(/’s\b/g,'')).split(' ').filter(w=>w&&!prsFill.has(w)).map(w=>/^(january|february|march|april|june|july|august|september|october|november|december|sept)$/.test(w)?w.slice(0,3):w));
// Rule 3 (confirm14b findings 6, 7): a word that says a post is over (former, until, earlier, an end date) is never lost when a line is dropped.
const prsOver=s=>{const t=s.toLowerCase(),o=new Set();if(/\bformer(ly)?\b/.test(t))o.add('former');if(/\buntil\b(?! (?:[a-z]{3,9}\.? )?\d{4})/.test(t))o.add('until');if(/\bearlier\b/.test(t))o.add('earlier');
  for(const m of t.matchAll(/\b(?:to|until|ended|left in) ((?:[a-z]{3,9}\.? )?\d{4})\b|\b\d{4} ?[-–] ?(\d{4})\b/g))o.add('end '+(m[1]||m[2]));return o;};
const prsLost=(x,y)=>[...prsOver(x)].filter(w=>!prsOver(y).has(w));
function prsOneFact(id,roles){
  let out=roles.slice();
  for(const [a,b,shown] of prsMerges.get(id)||[])if(out.includes(a)&&out.includes(b))out=out.flatMap(x=>x===a?[shown]:x===b?[]:[x]);
  const f=out.map(prsFacts), drop=new Set();
  out.forEach((x,i)=>{const j=out.findIndex((y,j)=>j!==i&&!drop.has(j)&&[...f[i]].every(w=>f[j].has(w))&&(f[j].size>f[i].size||j<i));if(j<0)return;
    const lost=prsLost(x,out[j]), m=x.match(/^former (.+)$/i), at=m?out[j].toLowerCase().indexOf(m[1].toLowerCase()):-1;
    if(!lost.length)drop.add(i);
    else if(lost.join()==='former'&&at>=0){out[j]=out[j].slice(0,at)+(at?'former ':'Former ')+out[j].slice(at);f[j]=prsFacts(out[j]);drop.add(i);}
  });
  return out.filter((x,i)=>!drop.has(i));
}
// Merge roles: drop a repeat and a role whose words another role contains.
function prsDistinct(roles){
  const out=[];
  for(const r of roles){const n=norm(r);if(!n||out.some(x=>norm(x)===n))continue;out.push(r);}
  return out.filter(r=>!out.some(x=>x!==r&&norm(x).includes(norm(r))));
}
function prsSources(list){
  const seen=new Set();
  return list.filter(([l,u])=>u&&!seen.has(u)&&seen.add(u));
}
// Grants from the funder to a group: for a trustee's group every grant on any subject, else the AI grants.
// Rule H: where the site has both figures for a group (all grants from the index in trustees.tsv, grants for AI work in grants.tsv), both show.
function prsGrantsOf(id,trustee){
  const ai=id&&safeByPage.get(id), all=trustee||(id&&safe.trustees.find(t=>t.page===id&&t.n));
  if(all&&all.n)return {n:all.n,usd:all.usd,any:true,page:ai?id:null,ai:ai&&id!=='coefficient'?{n:ai.n,usd:ai.usd}:null};
  if(ai&&id!=='coefficient')return {n:ai.n,usd:ai.usd,page:id};
}
// One row for each organization or government office, built from the rows of every table that holds the person.
// Words or a year that place a post in time.
// A person whose row holds an advisory seat that no source read shows as ended (confirm14d: Cuéllar, a State Department advisory board) does not get "Posts held earlier".
const prsSeatOpen=new Set(['tino-cuellar']);
// Rule J (confirm14d task 2): a line from the table of officials says under which administration the person was named, and does not say the post has ended:
// "<post>, <office>, named <date> under the Biden administration", or for a post read on an archived White House page, "<post>, under the Biden administration (White House page of <date>)".
// The administration comes from the archive the page sits in or from the date the person was named; a date outside a known term stops the page.
const prsTerms=[['Biden','2021-01-20','2025-01-20']];
const prsMon3='jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
const prsAdmin=r=>{
  if(prsHost(r.post_url)==='bidenwhitehouse.archives.gov')return 'Biden';
  const m=(r.when||'').match(/^named ([A-Z][a-z]{2,4})\.? (\d{1,2}), (\d{4})$/), mo=m&&prsMon3.indexOf(m[1].slice(0,3).toLowerCase());
  if(!m||mo<0)throw new Error('officials line with no date that places it: '+r.name);
  const d=m[3]+'-'+String(mo+1).padStart(2,'0')+'-'+m[2].padStart(2,'0'), t=prsTerms.find(([,a,b])=>d>=a&&d<b);
  if(!t)throw new Error('officials line outside a known term: '+r.name+' '+d);return t[0];};
const prsOfficial=r=>{const a='under the '+prsAdmin(r)+' administration';
  return prsHost(r.post_url)==='bidenwhitehouse.archives.gov'?capital(r.post)+', '+a+(r.when?' ('+prsWhen(r.when,r.post_url)+')':''):capital(r.post)+', '+r.office+(r.when?', '+r.when:'')+' '+a;};
const prsPlaced=/\b(former|formerly|earlier|until|administration)\b|\b(19|20)\d\d\b/i;
function prsBuild(p){
  const k=t=>p.keys[t]||[];
  const circle=k('circle').map(n=>gov.circle.find(r=>r.name===n)), officials=k('officials').map(n=>gov.officials.find(r=>r.name===n));
  const council=k('council').map(n=>atlas.council.find(r=>r.name===n)), lobby=k('lobbyists').map(id=>govLobbyist.get(id));
  const ties=k('ties').flatMap(n=>prsRows(safe.ties,'name',n)), trustees=k('trustees').flatMap(n=>prsRows(safe.trustees,'name',n));
  const both=k('both').flatMap(n=>prsRows(safe.both,'name',n)), bridge=k('bridge').flatMap(n=>prsRows(safe.bridge,'name',n));
  // For people listed at multiple groups, use the dated biography for the shared role.
  // Keep the original group order and every source of the individual group roles.
  const bios=both.filter(r=>r.biography);
  const signers=k('signers').map(n=>atlas.signers.find(r=>r.name===n));
  const staffRows=staff.filter(r=>k('staff').includes(r.lobbyist||r.person)), donorRows=k('donors').map(id=>donorMap.get(id));
  const rows=new Map(), hidden=[];
  const row=(key,label,rank)=>{if(!rows.has(key))rows.set(key,{key,label,rank,roles:[],sources:[],per:[],order:rows.size});return rows.get(key);};
  // One role and its own sources; filed marks a post copied from a lobbying filing.
  const put=(x,role,src,filed=false)=>{src=src.filter(Boolean);role=prsRole(role);x.roles.push(role);x.sources.push(...src);x.per.push([role,src,filed]);};
  // Public agencies other than the U.S. government's own posts come first among the others.
  const orgRow=(id,name)=>{const o=id&&orgMap.get(id), pub=o&&o.area==='Public agencies';return row(id||'name:'+norm(name),o?orgName(o):name,pub?2.5:3);};
  const idOf=name=>prsOrgId.get(norm(name));
  // Use the joint record first, then dated biographies, then the other tables.
  const firstOf=list=>list.find(x=>x&&x[0]);
  const bothUrls=(r,where)=>r.urls.filter(u=>prsLinkGoes(p,'both',u,where,v=>{const h=prsHostSide(v);return h===r.side?'mine':h==='other'?'both':'other';},r.org)).map(u=>[safeSource(u),u]);
  const moreGoes=(x,where)=>prsLinkGoes(p,'circle',x[1],where,()=>'other');
  const anth=firstOf([...ties.map(r=>[r.anthropic,prsTieSources(r,'anthropic'),'ties']),...bios.filter(r=>r.side==='anthropic').map(r=>[r.other,bothUrls(r,'mine'),'both']),...circle.filter(r=>r.group!=='lobbyist').map(r=>[r.role,[r.role_at],'circle']),
    ...trustees.map(r=>['Trustee, '+r.when,r.sources.filter(x=>prsLinkGoes(p,'trustees',x[1],'mine',()=>'both',r.org)),'trustees']),...both.filter(r=>r.side==='anthropic').map(r=>[r.other,bothUrls(r,'mine'),'both']),
    ...officials.filter(r=>r.kind==='anthropic').map(r=>[capital(r.role),[[prsLabel(r.url,r.date),r.url]],'officials'])]);
  if(anth){const a=row('anthropic','Anthropic',0);put(a,anth[0],[...anth[1],...circle.flatMap(r=>(r.more||[]).filter(x=>moreGoes(x,'mine')))]);a.from=anth[2];}
  if(council.length){const a=row('anthropic','Anthropic',0),left=gov.council.some(r=>r.name===council[0].name&&r.first&&!r.now);
    // the council's page of December 2026 no longer lists everyone the August 2025 announcement named
    put(a,left?'Named to its national security and public sector advisory council in August 2025. Not on the council’s page in December 2026':'Member of its national security and public sector advisory council',[['Announcement',councilPage],...(left?[['Council page','https://www.anthropic.com/national-security-and-public-sector-advisory-council']]:[])]);}
  const fund=firstOf([...ties.map(r=>[r.funder,prsTieSources(r,'coefficient'),'ties']),...[...bios,...both].filter(r=>r.side==='coefficient').map(r=>[r.other,bothUrls(r,'mine'),'both'])]);
  if(fund){const c=row('coefficient','Coefficient Giving',2);put(c,fund[0],fund[1]);c.from=fund[2];}
  // The government: posts as each table prints them. A lobbyist's posts that the filing already prints, as the Lobbying block shows it, are left out here.
  const g=()=>row('government','U.S. government',1);
  let inGov=false;
  const filing=lobby.filter(l=>l.filing).map(l=>[prsFilingLabel(l),ldaForm(l.filing)]);
  for(const r of circle)if(r.posts){
    inGov=true;
    const filed=r.group==='lobbyist', shown=filed&&lobby.some(l=>{const t=norm(printJob(l));return r.posts.split(' | ').every(x=>t.includes(norm(x)));});
    const src=[r.post_at||r.role_at,...(r.more||[]).filter(x=>!anth||moreGoes(x,'other'))].filter(Boolean);
    if(shown){hidden.push({label:'U.S. government',id:'',roles:[r.posts],sources:src.length?src:filing});continue;}
    put(g(),r.posts,src.length||!filed?src:filing,filed);if(r.group!=='away'&&!prsSeatOpen.has(p.id))(g().heldRoles=g().heldRoles||new Set()).add(prsRole(r.posts)); // 'away': a seat held beside the job, which may be a present one
  }
  // Rule 9 (finding 14): a post from the Biden White House's archived pages says so. Rule 8 (finding 13): the label names the page's publisher.
  for(const r of officials)put(g(),prsOfficial(r),[[prsPublishers[prsHost(r.post_url)]||r.office,r.post_url]]);
  // The source of a bridge row is for the role at the group, in that group's row.
  for(const r of bridge)put(g(),r.office,[]);
  for(const r of council)put(g(),r.work,[['Announcement',councilPage]]);
  // Other organizations.
  for(const r of trustees){const x=orgRow(r.page||idOf(r.org),r.org);put(x,r.post,r.sources.filter(s=>prsLinkGoes(p,'trustees',s[1],'other',()=>'both',r.org)));x.trustee=r;}
  for(const r of both)put(orgRow(r.org),r.role,bothUrls(r,'other'));
  for(const r of bridge)put(orgRow(r.page||idOf(r.org),r.org),r.role+(r.when?', '+r.when:''),[[r.source,r.url]]);
  for(const r of officials){
    if(r.org&&r.kind!=='anthropic'){const x=orgRow(idOf(r.org),r.org);put(x,capital(r.role),[[prsLabel(r.url,r.date),r.url]]);if(r.date&&!(x.dated>r.date))x.dated=r.date;}
    for(const [o,role,u] of r.also||[]){const id=idOf(o);if(id==='anthropic')continue;put(orgRow(id,o),capital(role),[[safeSource(u),u]]);}
  }
  // Rule C: the Letters block says "Signed the letter ... as <title>, <group>"; the same title is not given again as a role.
  for(const r of signers)hidden.push({label:r.group,id:r.org||idOf(r.group)||'',roles:[r.title],sources:[['The letter',atlas.letterUrl]],letter:true});
  // Rule 1 (confirm14b finding 1): a link that sides.tsv sends to the Anthropic or funder side stands on that side's row, whichever table gave the row's wording.
  if(bios.length&&anth?.[2]==='both')for(const r of circle)if(r.role_at)rows.get('anthropic').sources.push(r.role_at);
  for(const [pid,table,u,s,place] of data.persons.sides||[])if(pid===p.id&&s!=='other'){
    const bio=table==='both'&&bios.find(r=>r.org===place);
    const x=rows.get(bio?bio.side:prsHostSide(u)==='coefficient'?'coefficient':'anthropic');
    const label=(trustees.flatMap(r=>r.sources).find(y=>y[1]===u)||[safeSource(u)])[0];
    if(x&&!x.sources.some(y=>y[1]===u))x.sources.push([label,u]);
  }
  // CAISI was the AI Safety Institute. A CAISI role that says what a government post at the institute already says joins the government row with its sources.
  const gv=rows.get('government'), ca=rows.get('caisi');
  // Rule E (confirm14 finding 3): a post at a named office of the U.S. government does not get a second row. Every CAISI line goes to the government row:
  // a line that says what the government row says is kept only in the roles table; any other line is printed there.
  if(gv&&ca){
    const said=new Set(gv.roles.flatMap(prsWords)), same=ca.per.filter(([role])=>prsWords(role).some(w=>said.has(w))), rest=ca.per.filter(x=>!same.includes(x));
    if(same.length)hidden.push({label:ca.label,id:'caisi',roles:same.map(x=>x[0]),sources:same.flatMap(x=>x[1])});
    gv.per.push(...rest);gv.roles.push(...rest.map(x=>x[0]));gv.sources.push(...ca.sources);gv.also='caisi';
    rows.delete('caisi');
  }
  const list=[...rows.values()].sort((a,b)=>a.rank-b.rank||a.order-b.order);
  for(const r of list){
    r.filedOnly=r.per.length>0&&r.per.every(x=>x[2]);
    const told=prsDistinct(r.roles);r.roles=prsOneFact(p.id,told);r.sources=prsSources(r.sources);
    // The table of former officials holds posts a person held before. A government row says so when each line it shows is one of those or places itself in time.
    r.earlier=!!r.heldRoles&&r.roles.every(x=>r.heldRoles.has(x)||prsPlaced.test(x));
    // Rule B: a line joined into another stays in the roles table (CSV) with the table's own wording; the page shows one line.
    const joined=told.filter(x=>!r.roles.includes(x));
    const page=r.key===r.label||r.key.startsWith('name:')?null:r.key;
    r.id=['anthropic','coefficient'].includes(r.key)?r.key:r.key==='government'?null:page;
    if(joined.length)hidden.push({label:r.label,id:r.id||'',roles:joined,sources:r.sources});
    // Grants from the funder: for a trustee's group every grant on any subject, else the AI grants.
    r.grants=prsGrantsOf(r.id,r.trustee);
  }
  const parts=new Set();
  if(rows.has('anthropic'))parts.add('anthropic');
  if(inGov||rows.has('government'))parts.add('government');
  if(rows.has('coefficient'))parts.add('coefficient');
  if(list.some(r=>(r.id&&prsTesting.has(r.id))||(r.also&&prsTesting.has(r.also))))parts.add('testers');
  if(list.some(r=>r.grants&&r.id!=='anthropic')||hidden.some(h=>h.letter&&h.id&&safeByPage.has(h.id)))parts.add('funded');
  if(lobby.length)parts.add('lobbying');
  if(staffRows.length)parts.add('staff');
  if(donorRows.length)parts.add('gifts');
  if(signers.length)parts.add('letters');
  const where=list.flatMap(r=>r.also&&orgMap.has(r.also)?[r.label,orgName(orgMap.get(r.also))]:[r.label]);
  for(const h of hidden)if(h.letter&&!where.includes(h.label))where.push(h.label);
  for(const l of lobby)if(!where.includes(asFiledFirm(l)))where.push(asFiledFirm(l));
  // A registered lobbyist whose only other lines come from the filing is named by the lobbying.
  // Rule 6 (finding 11): the lead prints the role line as the row prints it. Rule 9: a post from the archived Biden White House pages gives way to a later dated line.
  let own=list.find(r=>!r.filedOnly);
  if(own&&/Biden administration \(White House page of /.test(own.roles[0])){const later=list.find(r=>!r.filedOnly&&r.dated&&r.dated>'2024-09-12');if(later)own=later;}
  const lead=own?own.label+': '+own.roles[0]:lobby[0]?'Lobbied for Anthropic '+(lobby[0].inside?'in-house':'at '+asFiledFirm(lobby[0])):staffRows[0]?'Congress staff: '+staffRows[0].words:signers[0]?signers[0].group+': '+signers[0].title:'';
  for(const h of hidden){h.sources=prsSources(h.sources);}
  return {...p,rows:list,hidden,lobby,staffRows,donorRows,signers,parts:Object.keys(prsParts).filter(x=>parts.has(x)),where,lead,
    last:p.name.replace(/,? (Jr\.|Sr\.|II|III|IV|jr)$/i,'').split(' ').at(-1),
    search:norm([p.name,...where,...list.flatMap(r=>r.roles),...hidden.flatMap(r=>r.roles)].join(' '))};
}
const prsAll=prs.map(prsBuild);
const prsInfo=indexBy(prsAll);
const prsOrdered=prsAll.slice().sort((a,b)=>b.parts.length-a.parts.length||sortText(a.last,b.last)||sortText(a.name,b.name));
const prsWhereText=(p,max=5)=>p.where.length>max+1?p.where.slice(0,max).join(', ')+' and '+(p.where.length-max)+' more':p.where.join(', ');
const prsCsv=p=>({person_id:p.id,person:p.name,parts:p.parts.map(k=>prsParts[k]).join('; '),number_of_parts:p.parts.length,where:p.where.join('; '),
  tables:Object.keys(p.keys).join('; '),lobbyist_ids:(p.keys.lobbyists||[]).join('; '),donor_keys:(p.keys.donors||[]).join('; '),page:'#/person/'+p.id});
const prsRoleRows=()=>prsAll.flatMap(p=>[
  ...[...p.rows,...p.hidden].flatMap(r=>r.roles.map(role=>({p,where:r.label,org:r.id||'',kind:'role',role,sources:r.sources.map(s=>s[1])}))),
  ...p.lobby.map(l=>({p,where:asFiledFirm(l),org:l.org||'',kind:'lobbyist',role:l.registered?'Lobbyist for Anthropic, named on the registration of '+date(l.registered)+' only':'Lobbyist for Anthropic, '+l.quarters,sources:l.filing?[ldaForm(l.filing)]:[]})),
  ...p.staffRows.map(s=>({p,where:members.get(s.b).name,org:s.org,kind:'congress staff',role:s.words,sources:[staffSource(s)]}))]);
const prsRoleCsv=r=>({person_id:r.p.id,person:r.p.name,where:r.where,organization_id:r.org,kind:r.kind,role_as_printed:r.role,sources:r.sources.join('; ')});

// Rule 5 (finding 10): two equal figures are said once.
const prsGrantText=g=>g.ai&&g.ai.n===g.n&&g.ai.usd===g.usd?wordCount(g.n,'grant')+' from Coefficient Giving, '+usd(g.usd)+(g.n===1?', for AI work':g.n===2?', both for AI work':', all '+g.n+' for AI work'):
  wordCount(g.n,'grant')+(g.any?'':' for AI work')+' from Coefficient Giving, '+usd(g.usd)+(g.ai?'; '+g.ai.n+' of them for AI work, '+usd(g.ai.usd):'');
function prsRolesBlock(p){
  if(!p.rows.length)return '';
  const where=r=>r.key==='government'?link('government/people',r.label,'textlink')+(r.earlier?'<small>Posts held earlier</small>':'')+(r.also?`<small>${orgLink(r.also)}</small>`:''):r.id&&orgMap.has(r.id)?orgLink(r.id):`<span class="plain">${esc(r.label)}</span>`;
  const grants=r=>r.grants?`<small>${esc(prsGrantText(r.grants))}${r.grants.page?' '+link('safety/grants','See the grants','textlink',{org:r.grants.page}):''}</small>`:'';
  return `<section class="staff-group">${band('Roles',exportButton('people-roles',prsRoleRows().filter(x=>x.p.id===p.id),prsRoleCsv))}`+
    table(th('Where','namecol')+th('Role')+th('Sources'),p.rows.map(r=>`<tr><th scope="row">${where(r)}${grants(r)}</th><td data-label="Role" class="stated">${r.roles.map(x=>`<p>${esc(x)}</p>`).join('')}</td><td data-label="Sources" class="gov-links">${r.sources.length?safeSources(r.sources):'<span class="quiet">No link</span>'}</td></tr>`).join(''),'directory staff-grid gov-people person-roles')+'</section>';
}
function prsLobbyBlock(p){
  if(!p.lobby.length)return '';
  return `<section class="staff-group">${band('Lobbying for Anthropic',storyLink('advisers','All lobbyists'))}`+
    table(th('Firm','namecol')+th(p.lobby.every(l=>l.registered)?'Filings':'Quarters on the reports')+th('Past posts as filed')+th('Filing'),p.lobby.map(l=>`<tr><th scope="row">${l.inside?'<span class="plain">In-house at Anthropic</span>':orgLink(l.org,asFiledFirm(l))}</th><td data-label="${l.registered?'Filings':'Quarters'}">${esc(prsQuarters(l))}</td><td data-label="Past posts" class="stated">${esc(printJob(l))}</td><td data-label="Filing" class="gov-links">${l.filing?external(ldaForm(l.filing),prsFilingLabel(l)):'<span class="quiet">No filing link</span>'}</td></tr>`).join(''),'directory staff-grid gov-people')+'</section>';
}
function prsStaffBlock(p){
  if(!p.staffRows.length)return '';
  return `<section class="staff-group">${band('Worked for members of Congress',link('staff','All staff moves','textlink'))}`+
    table(th('Member','namecol')+th('As the source words it')+th('Source'),p.staffRows.map(r=>{const m=members.get(r.b);return `<tr><th scope="row">${anchor(mlink(m),esc(m.name),'table-link')}<small>${esc(partySeat(m))}</small></th><td data-label="As stated" class="stated">${esc(r.words)}</td><td data-label="Source">${external(staffSource(r),r.filing?'Disclosure':'Page')}</td></tr>`;}).join(''),'directory staff-grid single')+'</section>';
}
function prsGiftBlock(p){
  if(!p.donorRows.length)return '';
  return `<section class="staff-group">${band('Campaign gifts')}`+
    p.donorRows.map(d=>prose(`${cash(d.amount)} in ${wordCount(d.items.length,'record')}, to ${wordCount(d.recipients,'member')} of Congress. These are the gifts to current members in this site’s records. ${link('donor/'+d.id,'See the gifts','textlink')}`)).join('')+'</section>';
}
// Rule 2 (findings 2 to 5): the group's grant line stands under the group in the Letters block, once: not where the Roles table already gives it.
const prsLetterGrant=(p,r)=>{const g=r.org&&prsGrantsOf(r.org);return g&&!p.rows.some(x=>x.id===r.org&&x.grants)?g:null;};
const prsLetterGrants=(p,r)=>{const g=prsLetterGrant(p,r);return g?prose(esc(r.group)+': '+esc(prsGrantText(g))+'. '+(g.page?link('safety/grants','See the grants','textlink',{org:g.page}):'')):'';};
function prsLetterBlock(p){
  if(!p.signers.length)return '';
  return `<section class="staff-group">${band('Letters')}`+
    p.signers.map(r=>prose(`Signed the letter of ${longDate(prsLetter)} to the Justice Department as ${esc(r.title)}, ${r.org?orgLink(r.org,r.group):esc(r.group)}. ${external(atlas.letterUrl,'The letter')} ${storyLink('letter','The 15 signatures')}`)+prsLetterGrants(p,r)).join('')+'</section>';
}
function personPage(p){
  if(!p)return missing('person','people');
  setTitle(p.name);
  return container(bread([['people','People'],[null,p.name]])+headline('People',p.name,esc(p.lead),[shared()])+
    prsRolesBlock(p)+prsLobbyBlock(p)+prsStaffBlock(p)+prsGiftBlock(p)+prsLetterBlock(p)+
    (p.rows.length?note('Roles stand side by side as the documents give them. That does not show that one led to another.'):''));
}
function peoplePage(){
  setTitle('People');
  const part=pick(prsParts,query.part,'');
  const rows=prsOrdered.filter(p=>(!part||p.parts.includes(part))&&matches(p.search,query.q)), pg=pagination(rows.length,25);
  const head=headline('Directory','People','Look up roles in government, AI research and testing, grantmaking and lobbying. Each profile brings together the records linked to one person.',[shared()]);
  return container(head+
    filterbar([filter('Find a person or an organization'),select('part','Section of the site',{'':'All sections',...prsParts},part)])+
    resultbar(rows.length,'of '+wordCount(prsAll.length,'person','people'),(hasFilters(['q','part'])?resetLink('people'):'')+exportButton('people',rows,prsCsv)+exportButton('people-roles',prsRoleRows().filter(r=>rows.includes(r.p)),prsRoleCsv,'Roles CSV'))+
    (rows.length?table(th('Person','namecol')+th('Where')+th('Sections','amount'),pg.take(rows).map(p=>`<tr><th scope="row">${link('person/'+p.id,p.name,'table-link')}</th><td data-label="Where">${esc(prsWhereText(p))}</td><td data-label="Sections" class="amount">${p.parts.length}</td></tr>`).join(''),'directory staff-grid people-list')+pg.html:noResults('people'))+
    note('People in the most sections come first, then by last name. Two people with one name are kept apart unless a document shows they are the same person. Roles stand side by side as the documents give them. That does not show that one led to another.'));
}
const prsSheets=sheet=>band('People')+
  sheet('People','One row per person named in the tables on Anthropic, the government, the funder, the testing groups, lobbying, staff and the letter.','people',prsOrdered,prsCsv)+
  sheet('Roles of people','One row per role, office, lobbying entry or staff post, as the tables print it.','people-roles',prsRoleRows(),prsRoleCsv);
const prsGuide=()=>['People','• people-roles joins people on person_id. Roles are copied from the other tables. Do not count them as separate facts.',''];
