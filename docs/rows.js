'use strict';
// What a page loads first, and what it loads when it is asked for. data/first/*.js hold the site's data without the rows of its large tables; data/rows/*.js
// hold those rows, one file a table, a page of a short analysis or a funding list. Both are written by tools/pieces.cjs from data/*.js.
// Until its rows are here a table is a stand-in: it knows its length and its columns. Whoever asks it for more stops with Waiting, and later() or render()
// says so on the page, loads the file and draws again. So no page can show a sum over rows that are not here. In the one-file edition and in the
// tests every table is whole, and nothing waits.
// An index.html that a browser kept from before (the host lets it keep a file for minutes) names every data file whole, and neither this file nor a script that
// is newer than it. Each script that asks for something of this file fetches it first where it is missing (its first lines); app.js, the last one, brings the rest.
const ADDED=[['statebills.js',()=>typeof stateBills!=='undefined'],['frontpicks.js',()=>typeof frontPicks!=='undefined'],['subjects.js',()=>typeof menu!=='undefined'],['figures.js',()=>window.ledgerFigures]];
// functions that moved into an older file with this edition: where the browser kept the older copy, they are taken from the new one, run apart
const GAINED=[['core.js',()=>typeof finds!=='undefined'&&typeof firstSentence!=='undefined'&&typeof barMark!=='undefined',['finds','firstSentence','barMark','barRoom']],['briefs.js',()=>typeof briefsNewest!=='undefined',['briefsNewest']]];
// a script that needs barMark asks for it in its first lines: bringGained('core.js')
function bringGained(only=''){
  for(const [file,here,names] of GAINED)if((!only||only===file)&&!here()){
    const ask=new XMLHttpRequest();ask.open('GET','./'+file+'?again='+Date.now().toString(36),false);ask.send();
    try{Object.assign(window,new Function(ask.responseText+'\n;return {'+names+'};')());}catch(e){console.error(e);}
  }
}
function bringAdded(){
  bringGained();
  if(!document.querySelector('link[href^="./subjects.css"]')){const look=document.createElement('link');look.rel='stylesheet';look.href='./subjects.css';document.head.append(look);}
  for(const [file,here] of ADDED)if(!here()){
    const ask=new XMLHttpRequest(),script=document.createElement('script');ask.open('GET','./'+file,false);ask.send();
    if(ask.status===200){script.textContent=ask.responseText;document.head.append(script);}
  }
}
class Waiting extends Error{constructor(names){super('Rows not here yet: '+names.join(', '));this.names=names;}}
// The packed form: a list of like objects as columns, a list of like lists as columns, a list of repeated values as each value once with positions
// [file, place in the file, length, columns of the first row, of the last row]: rows that stand in a file of their own
function setRows(o,k,v){if(v&&typeof v==='object'&&'~rows' in v)Object.defineProperty(o,k,{enumerable:true,configurable:true,get:()=>rowsAt(...v['~rows'])});else o[k]=v;}
function unpackRows(x){
  if(Array.isArray(x)){for(let i=0;i<x.length;i++)if(x[i]&&typeof x[i]==='object')x[i]=unpackRows(x[i]);return x;}
  if(!x||typeof x!=='object'||'~rows' in x)return x;
  if('~v' in x){const v=x['~v'];return x.at.map(i=>v[i]);}
  if('~o' in x){const cols=x.c.map(unpackRows),keys=x['~o'],out=new Array(x.n);for(let i=0;i<x.n;i++){const r={};for(let k=0;k<keys.length;k++)setRows(r,keys[k],cols[k][i]);out[i]=r;}return out;}
  if('~a' in x){const cols=x.c.map(unpackRows),out=new Array(x['~a']);for(let i=0;i<out.length;i++)out[i]=cols.map(c=>c[i]);return out;}
  if('~g' in x){const parts=x['~g'].map(unpackRows),next=parts.map(()=>0);return x.at.map(g=>parts[g][next[g]++]);}
  for(const k of Object.keys(x))if(x[k]&&typeof x[k]==='object')setRows(x,k,unpackRows(x[k]));
  return x;
}
const rowsHere=new Map(),rowsComing=new Map(),standIns=new Map();
window.ledgerFirst=(name,packed)=>{(window.LEDGER=window.LEDGER||{})[name]=unpackRows(packed);};
window.ledgerPut=(name,packed)=>{rowsHere.set(name,unpackRows(packed));};
function standIn(names,length,first,last,now){
  const about={names,now},columns=[...new Set([...first,...last])],stop=()=>{throw new Waiting(names.filter(n=>!rowsHere.has(n)));};
  return new Proxy([],{get:(t,k)=>k==='length'?length:k==='columns'?columns:k==='held'?about:stop(),has:stop,ownKeys:stop,getOwnPropertyDescriptor:stop});
}
function rowsAt(name,at,length,first=[],last=[]){
  const now=()=>at===null?rowsHere.get(name):rowsHere.get(name)[at];
  if(rowsHere.has(name))return now();
  const key=name+' '+at;
  if(!standIns.has(key))standIns.set(key,standIn([name],length,first,last,now));
  return standIns.get(key);
}
// Several lists as one
function rowsJoined(lists){
  const away=lists.filter(x=>x.held);
  if(!away.length)return lists.flat();
  const ends=x=>x.held?x.columns:Object.keys(x[0]||{});
  return standIn(away.flatMap(x=>x.held.names),lists.reduce((n,x)=>n+x.length,0),ends(lists[0]),ends(lists.at(-1)),()=>rowsJoined(lists.map(rowsNow)));
}
const rowsNow=rows=>rows.held?rows.held.now():rows;
// Everything a drawing needs at once, so that its files come side by side
function rowsNeeded(lists){const names=lists.flatMap(x=>x.held?x.held.names:[]).filter(n=>!rowsHere.has(n));if(names.length)throw new Waiting(names);}
const heldFacts=()=>(window.LEDGER||{}).held;
function rowsPiece(name){if(!rowsHere.has(name))throw new Waiting([name]);return rowsHere.get(name);}
// A second request for a file has an address of its own, so that a wrong answer kept by the browser is not read again. A file asked for more than
// ROWS_SLOW ago without an answer is asked for once more; whichever comes first is taken.
const ROWS_SLOW=20000,rowsAsked=new Set();
function askRows(name,job){
  const script=document.createElement('script'),done=()=>{
    job.open--;
    if(rowsHere.has(name)){rowsComing.delete(name);job.res();return;}
    script.remove();if(!job.open){rowsComing.delete(name);job.rej(new Error('Could not load '+name));}
  };
  job.open++;job.at=Date.now();
  script.src='./data/rows/'+heldFacts().files[name]+(rowsAsked.has(name)?'&again='+Date.now().toString(36):'');rowsAsked.add(name);
  script.onload=done;script.onerror=done;document.head.append(script);
}
function loadRows(names){
  return Promise.all([...new Set(names)].filter(n=>!rowsHere.has(n)).map(name=>{
    let job=rowsComing.get(name);
    if(!job){job={open:0};job.end=new Promise((res,rej)=>{job.res=res;job.rej=rej;});rowsComing.set(name,job);}
    if(!job.open||Date.now()-job.at>=ROWS_SLOW)askRows(name,job);
    return job.end;
  }));
}
// says something when an answer takes long
function whenSlow(coming,say){const t=setTimeout(say,ROWS_SLOW),end=()=>clearTimeout(t);coming.then(end,end);return coming;}
const slowWords='This takes longer than usual.';
// one line for a screen reader; it stands empty before it speaks
function sayRows(text){
  let el=document.getElementById('rows-said');
  if(!el){el=document.createElement('div');el.id='rows-said';el.className='sr-only';el.setAttribute('role','status');document.body.append(el);}
  if(el.textContent!==text)el.textContent=text;
}
// A part of a page that needs rows. say: what is coming, in plain words; fail: what did not come. tall: the height it will about have. with: tables to load beside the first one.
let laterLast=0,placeKept=null;
const laterParts=new Map();
const laterWait=(id,say,tall)=>`<div class="rows-wait" id="${id}" role="status"${tall?` style="min-height:${Math.round(tall)}px"`:''}><p>${say}</p></div>`;
function later(draw,{say='Opening the table…',tall=0,with:beside=[],fail='These rows could not be loaded.'}={}){
  const buttons=exportData.length;
  try{return draw();}
  catch(e){
    if(!(e instanceof Waiting))throw e;
    exportData.length=buttons;
    const id='rows-wait-'+(++laterLast);
    laterParts.set(id,{draw,say,fail,names:[...e.names,...beside]});laterLoad(id);
    return laterWait(id,say,tall);
  }
}
function laterLoad(id){const part=laterParts.get(id);sayRows('');part.coming=whenSlow(loadRows(part.names),()=>laterSlow(id)).then(()=>laterDraw(id),()=>{part.coming=null;laterFailed(id);});}
// done when no part of the page is waiting: render() ends with it, so whoever awaits a drawing gets the whole page
async function laterSettled(){for(let on;(on=[...laterParts.values()].map(p=>p.coming).filter(Boolean)).length;)await Promise.all(on);}
function laterDraw(id){
  const part=laterParts.get(id),el=document.getElementById(id);
  if(!part)return;
  if(!el){laterParts.delete(id);return;}
  const buttons=exportData.length,had=el.contains(document.activeElement);let html;
  try{html=part.draw();}
  catch(e){
    exportData.length=buttons;
    if(e instanceof Waiting){part.names=e.names;laterLoad(id);return;}
    console.error(e);html=`<p class="note">This part of the page could not be shown.</p>`;
  }
  // asked before the part is filled in: the browser itself moves the page when something above the reader grows
  const stay=placeKept&&Math.abs(scrollY-placeKept.at)<2;
  laterParts.delete(id);el.outerHTML=html;
  if(had)$('#main').focus({preventScroll:true});
  // Back: the place on the page is found again once the parts above it have their height, unless the reader has moved
  if(placeKept){if(stay){scrollTo(0,placeKept.y);placeKept.at=scrollY;}else placeKept=null;}
  if(!laterParts.size){placeKept=null;sayRows('The table is here.');}
}
function laterFailed(id){
  const el=document.getElementById(id);
  if(!laterParts.has(id)||!el)return;
  el.innerHTML=`<p>${laterParts.get(id).fail} The rest of the page is complete. Check your connection and try again.</p><button class="btn subtle small" data-action="rows" data-key="${id}">Try again</button>`;
}
function laterSlow(id){
  const el=document.getElementById(id),part=laterParts.get(id);
  if(part?.coming&&el)el.innerHTML=`<p>${part.say} ${slowWords}</p><button class="btn subtle small" data-action="rows" data-key="${id}">Try again</button>`;
}
function laterAgain(id){
  const el=document.getElementById(id),part=laterParts.get(id);if(!el||!part)return;
  el.innerHTML=`<p>${part.say}</p>`;el.setAttribute('tabindex','-1');el.focus({preventScroll:true});laterLoad(id);
}
