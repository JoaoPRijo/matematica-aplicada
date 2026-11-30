/* Motor dos slides (o mesmo dos slides de Álgebra Linear e Aplicações): passos, índice, modo estudo,
 * ecrã inteiro, ecrã preto (B), apontadores (PageDown/PageUp, setas), gestos e endereço por slide. */
(function(){
'use strict';
/* ---------- utilitários ---------- */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const NS='http://www.w3.org/2000/svg';
function S(tag,at,par){const e=document.createElementNS(NS,tag);if(at)for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function T(par,x,y,txt,cls,extra){const t=S('text',Object.assign({x:x,y:y},cls?{class:cls}:{},extra||{}),par);t.textContent=txt;return t}
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
const AH='M0 0 L-11 -6 L-11 6Z';
function arrowAt(el,x,y,deg){el.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+deg.toFixed(1)+')')}
/* seta tangente a uma circunferência (coordenadas de ecrã), sentido positivo se dir>0 */
function tanDeg(th,dir){return Math.atan2(-Math.cos(th),-Math.sin(th))*180/Math.PI+(dir>0?0:180)}

/* ---------- MathJax ---------- */
let mjQ=Promise.resolve();
function mjReady(){return new Promise(res=>{let n=0;(function poll(){const M=window.MathJax;if(M&&M.startup&&M.startup.promise&&M.typesetPromise){M.startup.promise.then(res,res)}else if(n++<500)setTimeout(poll,50);else res()})()})}
function fixWide(root){$$('mjx-container:not([display="true"])',root).forEach(m=>{const sv=m.firstElementChild,p=m.parentElement;if(!sv||!p)return;const w=sv.getBoundingClientRect().width,pw=p.clientWidth;if(pw>0)m.classList.toggle('wide',w>pw+1)})}
function typeset(els){mjQ=mjQ.then(mjReady).then(()=>{if(window.MathJax&&MathJax.typesetPromise)return MathJax.typesetPromise(els)}).then(()=>{(els||[document]).forEach(e=>fixWide(e))}).catch(e=>console.warn('MathJax',e));return mjQ}
function setTeX(el,html){try{if(window.MathJax&&MathJax.typesetClear)MathJax.typesetClear([el])}catch(e){}el.innerHTML=html;return typeset([el])}

/* ---------- motor dos diapositivos ---------- */
const slides=$$('.slide'), W={};
const stage=$('#stage'), secLbl=$('#secLbl'), ttlLbl=$('#ttlLbl'), counter=$('#counter'), progBar=$('#progBar');
let cur=-1, study=false;
{const v=store('slides-study');study=v===null?window.innerWidth<760:v==='1'}
function setStudy(v){study=v;document.body.classList.toggle('study',v);$('#bStudy').setAttribute('aria-pressed',String(v));store('slides-study',v?'1':'0')}
const steps=s=>$$('.step',s);
function restartDraw(s){$$('.draw',s).forEach(p=>{p.classList.remove('run');void p.getBoundingClientRect();p.classList.add('run')})}
function go(n,mode){n=clamp(n,0,slides.length-1);if(n===cur)return;
  const old=slides[cur];if(old){old.classList.remove('active');if(old._leave)old._leave()}
  slides.forEach((s,i)=>s.classList.toggle('past',i<n));
  const s=slides[n];cur=n;steps(s).forEach(e=>e.classList.toggle('on',mode==='end'));
  s.classList.add('active');s.scrollTop=0;restartDraw(s);
  secLbl.textContent=s.dataset.sec||'';ttlLbl.textContent=s.dataset.title||'';
  counter.textContent=(n+1)+' / '+slides.length;progBar.style.width=(100*(n+1)/slides.length)+'%';
  const id=s.dataset.id;if(location.hash.slice(1)!==id){try{history.replaceState(null,'','#'+id)}catch(e){try{location.hash=id}catch(_){}}}
  if(s._enter)s._enter();
  $$('#idxList li').forEach(li=>li.classList.toggle('cur',+li.dataset.i===n));
}
function next(){const s=slides[cur];if(!study){const h=steps(s).find(e=>!e.classList.contains('on'));if(h){h.classList.add('on');try{h.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}catch(e){}return}}go(cur+1,'start')}
function prev(){const s=slides[cur];if(!study){const on=steps(s).filter(e=>e.classList.contains('on'));if(on.length){on[on.length-1].classList.remove('on');return}}go(cur-1,'end')}
const idxOf=id=>slides.findIndex(s=>s.dataset.id===id);

/* índice */
const idx=$('#idx');
function buildIdx(){let h='',sec=null;slides.forEach((s,i)=>{const sc=s.dataset.sec||'Início';if(sc!==sec){if(sec!==null)h+='</ol>';h+='<h4>'+sc+'</h4><ol>';sec=sc}h+='<li data-i="'+i+'"><button data-i="'+i+'"><span>'+(i+1)+'</span>'+s.dataset.title+'</button></li>'});$('#idxList').innerHTML=h+'</ol>'}
function openIdx(){idx.hidden=false;const c=$('#idxList li.cur button');if(c)c.focus()}
function closeIdx(){idx.hidden=true}
$('#idxList').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b){go(+b.dataset.i,'start');closeIdx()}});
idx.addEventListener('click',e=>{if(e.target===idx)closeIdx()});
$('#idxClose').addEventListener('click',closeIdx);

/* toast e ecrã inteiro */
let toastT=0;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}
function fullscreen(){const d=document,el=d.documentElement;try{if(d.fullscreenElement){d.exitFullscreen().catch(()=>{})}else if(el.requestFullscreen){el.requestFullscreen().catch(()=>toast('O ecrã inteiro não está disponível aqui.'))}else toast('O ecrã inteiro não está disponível aqui.')}catch(e){toast('O ecrã inteiro não está disponível aqui.')}}

/* botões e teclado */
$('#bPrev').addEventListener('click',prev);$('#bNext').addEventListener('click',next);
$('#bIdx').addEventListener('click',()=>idx.hidden?openIdx():closeIdx());
$('#bStudy').addEventListener('click',()=>{setStudy(!study);toast(study?'Modo estudo: todos os passos visíveis.':'Modo aula: os passos aparecem um a um.')});
$('#bFs').addEventListener('click',fullscreen);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.detail>0)b.blur();const g=e.target.closest('[data-go]');if(g){const i=idxOf(g.dataset.go);if(i>=0)go(i,'start')}});
/* teclado e apontadores de apresentação (que costumam enviar PageDown/PageUp ou ↓/↑, por vezes F5/Esc e B/.) */
const blank=$('#blank');const setBlank=v=>{if(blank)blank.hidden=!v};if(blank)blank.addEventListener('click',()=>setBlank(false));
const NEXTK=['ArrowRight','ArrowDown','PageDown'],PREVK=['ArrowLeft','ArrowUp','PageUp'];
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.key,tg=e.target;
  if(blank&&!blank.hidden){if(k==='b'||k==='B'||k==='.'||k==='Escape'||NEXTK.includes(k)||PREVK.includes(k)){e.preventDefault();setBlank(false)}return}
  if(tg.closest&&tg.closest('input,textarea,select')){if(k==='Escape'){tg.blur();return}
    if(k==='PageDown'||k==='PageUp'||k==='ArrowDown'||k==='ArrowUp'){tg.blur()}else return}
  if(!idx.hidden){if(k==='Escape'||k==='i'||k==='I'){closeIdx();e.preventDefault()}return}
  const onBtn=tg.closest&&tg.closest('button');
  if(NEXTK.includes(k)||(k===' '&&!e.shiftKey&&!onBtn)){e.preventDefault();next()}
  else if(PREVK.includes(k)||(k===' '&&e.shiftKey&&!onBtn)){e.preventDefault();prev()}
  else if(k==='Home'){e.preventDefault();go(0,'start')}else if(k==='End'){e.preventDefault();go(slides.length-1,'start')}
  else if(k==='F5'){e.preventDefault();if(!document.fullscreenElement)fullscreen()}
  else if(k==='b'||k==='B'||k==='.'){e.preventDefault();setBlank(true)}
  else if(k==='f'||k==='F'){fullscreen()}else if(k==='e'||k==='E'){$('#bStudy').click()}else if(k==='i'||k==='I'){openIdx()}
});
/* gestos */
let tx=null,ty=null;
stage.addEventListener('touchstart',e=>{const t=e.target;if(e.touches.length!==1||t.closest('input,button,canvas,.nosw,.seg,.opts')){tx=null;return}const mj=t.closest('mjx-container');if(mj&&mj.scrollWidth>mj.clientWidth+2){tx=null;return}tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;tx=null;if(Math.abs(dx)>60&&Math.abs(dx)>1.6*Math.abs(dy)){dx<0?next():prev()}},{passive:true});
window.addEventListener('hashchange',()=>{const i=idxOf(location.hash.slice(1));if(i>=0)go(i,'start')});

/* segmentos que alternam pilhas (genérico) */
function bindSegs(){$$('.seg[data-stack]').forEach(seg=>{const name=seg.dataset.stack,slide=seg.closest('.slide'),bs=$$('button',seg);
  const set=i=>{bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$$('[data-stackof="'+name+'"]',slide).forEach(st=>Array.from(st.children).forEach((c,j)=>c.classList.toggle('on',i===j)));seg.dispatchEvent(new CustomEvent('segchange',{detail:i}))};
  bs.forEach((b,i)=>b.addEventListener('click',()=>set(i)));set(0)})}

/* passos dos exercícios aleatórios */
function stepper(box,bN,bA){let k=0;
  function upd(scroll){const xs=$$('.xstep',box);xs.forEach((x,i)=>{x.classList.toggle('on',i<k);x.classList.toggle('last',i===k-1&&!x.classList.contains('fin'))});const done=k>=xs.length;bN.disabled=done;bA.disabled=done;
    if(scroll&&k>0){const l=xs[Math.min(k,xs.length)-1];try{l.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}catch(e){}}}
  bN.addEventListener('click',()=>{k++;upd(true)});bA.addEventListener('click',()=>{k=999;upd(true)});
  return{set(html){k=0;const p=setTeX(box,html);upd(false);return p.then(()=>upd(false))}}}
const XS=(k,body,fin)=>'<div class="xstep'+(fin?' fin':'')+'"><span class="xs-k">'+k+'</span>'+body+'</div>';



/* ---------- componentes ---------- */
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
/* flashcards (cartões que viram) */
W.flash={init(s){$$('[data-out=cards]',s).forEach(box=>{const cards=()=>$$('.flash',box),grp=box.closest('.fc-grp')||s;
  box.addEventListener('click',e=>{const f=e.target.closest('.flash');if(f)f.classList.toggle('virado')});
  box.addEventListener('keydown',e=>{const f=e.target.closest('.flash');if(f&&e.key==='Enter'){f.classList.toggle('virado');e.preventDefault()}});
  const fa=$('[data-act=flipall]',grp),sh=$('[data-act=shuffle]',grp);
  if(fa)fa.addEventListener('click',()=>{const cs=cards(),any=cs.some(c=>!c.classList.contains('virado'));cs.forEach(c=>c.classList.toggle('virado',any))});
  if(sh)sh.addEventListener('click',()=>{const cs=shuf(cards());cs.forEach(c=>{c.classList.remove('virado');box.appendChild(c)})})})}};
/* perguntas rápidas */
$$('.quiz[data-certo]').forEach(q=>{const certo=parseInt(q.dataset.certo,10),opts=$$('.opt',q),fb=$('.fb',q);
  opts.forEach((o,i)=>o.addEventListener('click',()=>{if(q.classList.contains('feito'))return;
    if(i===certo){o.classList.add('certo');q.classList.add('feito');if(fb)setTeX(fb,'<b class="green">Certo!</b> '+(q.dataset.explica||''))}
    else{o.classList.add('errado');if(fb)setTeX(fb,'<b class="red">Não.</b> Tenta outra vez.')}}))});
/* revelar ao clicar */
$$('.revelar').forEach(r=>{r.setAttribute('tabindex','0');r.setAttribute('role','button');r.title='Clique para mostrar';
  const t=()=>r.classList.toggle('visto');r.addEventListener('click',t);r.addEventListener('keydown',e=>{if(e.key==='Enter'){t();e.preventDefault()}})});
/* os scripts dos gráficos chamam renderMathInElement (como no KaTeX): aqui passa a ser o MathJax */
window.renderMathInElement=function(el){return typeset([el])};
window.SLIDES={typeset:typeset,setTeX:setTeX,W:W,go:go,S:S,T:T,RM:RM};

/* widgets próprios de cada conjunto de slides (definidos antes deste ficheiro em window.SLIDE_WIDGETS) */
Object.assign(W,window.SLIDE_WIDGETS||{});

/* ---------- arranque ---------- */
buildIdx();bindSegs();
slides.forEach(s=>{const k=s.dataset.w;if(k&&W[k]){try{W[k].init(s)}catch(e){console.error('widget '+k,e)}}});
setStudy(study);
const i0=idxOf(location.hash.slice(1));go(i0>=0?i0:0,'start');
setTimeout(()=>{const l=$('#loading');if(l)l.classList.add('off')},9000);
mjReady().then(()=>fixWide(document));
let rzT=0;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>fixWide(document),200)});
})();
