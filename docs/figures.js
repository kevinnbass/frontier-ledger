'use strict';
// Figures (tools/figures.py draws them): hover, touch and keyboard only. Each mark without a printed value carries it as text (.sr); it is read out in the line under the figure.
window.ledgerFigures=true; // here (rows.js, ADDED)
(()=>{
  if(typeof document.addEventListener!=='function')return; // not run in the node checks
  const plotOf=t=>t.closest?.('.fg [data-read]'),marks=p=>[...p.querySelectorAll('.sr')].map(s=>s.parentElement);
  const read=(p,i)=>{const all=marks(p),f=p.closest('.fg'),out=f.querySelectorAll('.fg-read')[[...f.querySelectorAll('[data-read]')].indexOf(p)];
    i=Math.max(0,Math.min(all.length-1,i));all.forEach((m,j)=>m.toggleAttribute('data-on',j===i));p.dataset.at=i;if(out)out.textContent=all[i].querySelector('.sr').textContent;};
  // the nearest mark across, so that no one has to hit a thin column
  const near=(p,x,y)=>{let best=0,d=1e9;marks(p).forEach((m,i)=>{const r=m.getBoundingClientRect(),dx=Math.abs(r.left+r.width/2-x),dy=p.classList.contains('fg-drops')?Math.abs(r.top+r.height/2-y):0;if(dx+dy<d){d=dx+dy;best=i;}});return best;};
  for(const type of ['pointermove','pointerdown'])document.addEventListener(type,e=>{const p=plotOf(e.target);if(p){const i=near(p,e.clientX,e.clientY);if(p.dataset.at!==String(i)||type==='pointerdown')read(p,i);}},{passive:true});
  document.addEventListener('keydown',e=>{const p=plotOf(e.target);if(!p)return;const n=marks(p).length,at=p.dataset.at===undefined?-1:+p.dataset.at;
    const to={ArrowRight:at+1,ArrowLeft:at-1,Home:0,End:n-1}[e.key];if(to===undefined)return;e.preventDefault();read(p,to);});
})();
