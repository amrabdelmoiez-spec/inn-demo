/* I&N demo — core */
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const M=window.M={mode:'c',nav:{c:[],a:[]}};
const KEY='inn_demo_v1';
let S=null;
const ACT={};

/* ---------- icons ---------- */
const P={
back:'<path d="M9 5l7 7-7 7"/>',chev:'<path d="M15 5l-7 7 7 7"/>',
home:'<path d="M3.5 10.5L12 3.5l8.5 7V20a1 1 0 01-1 1h-5v-6h-5v6h-5a1 1 0 01-1-1z"/>',
menu:'<path d="M7 3v8a2 2 0 002 2h0a2 2 0 002-2V3M9 13v8"/><path d="M17 3c-2 1.5-3 4-3 7v3h3v8"/>',
knife:'<path d="M14 3l7 7-9.5 9.5a2.1 2.1 0 01-3 0L4 15z"/><path d="M4 15l-1.5 6 6-1.5"/><circle cx="15.5" cy="8.5" r="1.1"/>',
bag:'<path d="M5 8h14l-1 12.5a1 1 0 01-1 .9H7a1 1 0 01-1-.9z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/>',
bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
fire:'<path d="M12 21c-4 0-7-2.8-7-6.8 0-3.4 2.4-5.6 4-7.7.4 2 1.4 3.2 2.6 3.8C11.3 6.8 13 4.2 15.6 3c-.6 3 .6 5 2 6.8 1 1.3 1.4 2.8 1.4 4.4C19 18.2 16 21 12 21z"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
scale:'<path d="M5 9h14l-1.5 11h-11z"/><path d="M12 9V5M8 5h8"/><circle cx="12" cy="14.5" r="2.5"/>',
truck:'<path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
store:'<path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3"/>',
chair:'<path d="M7 3h10v8H7zM6 11h12v3H6zM8 14v7M16 14v7"/>',
cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
star:'<path d="M12 3.5l2.6 5.5 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z"/>',
gift:'<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8c-1.5-3-5-4-5.5-1.8S9.5 8 12 8zm0 0c1.5-3 5-4 5.5-1.8S14.5 8 12 8z"/>',
card:'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
cash:'<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.8"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
box:'<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.2 6l2.6 1.5M17.2 16.5l2.6 1.5M4.2 18l2.6-1.5M17.2 7.5L19.8 6M2.5 12h3M18.5 12h3"/>',
grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
print:'<path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/>',
phone:'<path d="M5 3.5h3.5l2 5-2.5 1.5a12 12 0 005.5 5.5l1.5-2.5 5 2V18.5A2.5 2.5 0 0117.5 21 15.5 15.5 0 013 6.5 2.5 2.5 0 015 3.5z"/>',
tag:'<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5z"/><circle cx="8" cy="8.5" r="1.5"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7a4.3 4.3 0 017.5 3c0 5.4-7.5 10-7.5 10z"/>',
logout:'<path d="M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4M10 8l-4 4 4 4M6 12h10"/>',
leaf:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>',
snow:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>',
whats:'<path d="M4 20l1.2-3.8A8.3 8.3 0 1112 20.3a8.4 8.4 0 01-4-1z"/><path d="M9 8.5c.2 3 3.5 6.3 6.5 6.5l.9-1.6-2-1-1 .8a5 5 0 01-2.6-2.6l.8-1-1-2z"/>'
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`;

/* ---------- format ---------- */
const AR='٠١٢٣٤٥٦٧٨٩';
const omr=v=>(Math.round((+v||0)*1000)/1000).toFixed(3)+' ر.ع';
const kg=v=>{v=+v||0;return (v%1===0?v.toFixed(0):v.toFixed(v*4%1===0?2:1).replace(/0$/,''))+' كجم'};
const pad=n=>String(n).padStart(2,'0');
const DAYS=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function tm(t){const d=new Date(t);let h=d.getHours(),m=d.getMinutes();const ap=h<12?'ص':'م';h=h%12||12;return h+':'+pad(m)+' '+ap}
function dt(t){const d=new Date(t);return d.getDate()+' '+MON[d.getMonth()]}
function ago(t){const s=(Date.now()-t)/1000;if(s<60)return 'الآن';if(s<3600)return 'منذ '+Math.floor(s/60)+' د';if(s<86400)return 'منذ '+Math.floor(s/3600)+' س';return dt(t)}
const uid=()=>Math.random().toString(36).slice(2,9);

/* ---------- state ---------- */
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

/* ---------- navigation ---------- */
const V={};           // views
function cur(){const n=M.nav[M.mode];return n[n.length-1]}
function go(v,p={},opt={}){const n=M.nav[M.mode];if(opt.replace)n.pop();if(opt.root)n.length=0;n.push({v,p});render('f')}
function back(){const n=M.nav[M.mode];if(n.length>1){n.pop();render('b');return true}return false}
window.__appBack=()=>{if($('#sheet-root').innerHTML){closeSheet();return true}return back()};
let lastScroll={};
function render(dir){
 const c=cur();const app=$('#app');if(!c)return;
 const fn=V[c.v];if(!fn){console.error('no view',c.v);return}
 let html='';try{html=fn(c.p||{})}catch(e){console.error(e);html='<div class="pad">خطأ في العرض</div>'}
 app.className='m-'+M.mode+' v-'+c.v;
 app.innerHTML=`<div class="screen ${dir==='b'?'in-b':dir==='f'?'in-f':''}">${html}</div>`;
 after();
}
function rerender(){const sc=$('.scroll',$('#app'));const y=sc?sc.scrollTop:0;render('');const s2=$('.scroll',$('#app'));if(s2)s2.scrollTop=y}
function after(){
 // reveal on scroll
 const els=$$('.rv',$('#app'));
 if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{root:$('.scroll',$('#app')),threshold:.08});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add('on'));
 // parallax
 const sc=$('.scroll',$('#app'));const px=$$('[data-px]',$('#app'));
 if(sc&&px.length)sc.addEventListener('scroll',()=>{const y=sc.scrollTop;px.forEach(el=>{el.style.transform=`translate3d(0,${y*(+el.dataset.px)}px,0) scale(${1+y/2400})`})},{passive:true});
 // count up
 $$('[data-count]',$('#app')).forEach(el=>{const to=+el.dataset.count,dec=+(el.dataset.dec||0),suf=el.dataset.suf||'';let t0=null;
   const step=ts=>{if(!t0)t0=ts;const k=Math.min(1,(ts-t0)/900);const v=to*(1-Math.pow(1-k,3));el.textContent=v.toFixed(dec)+suf;if(k<1)requestAnimationFrame(step)};
   if(window.requestAnimationFrame)requestAnimationFrame(step);else el.textContent=to.toFixed(dec)+suf});
 // tilt
 $$('[data-tilt]',$('#app')).forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*12}deg)`;el.style.setProperty('--gx',(x+.5)*100+'%')});el.addEventListener('pointerleave',()=>{el.style.transform=''})});
 const h=cur()&&V[cur().v+'_after'];if(h)try{h(cur().p||{})}catch(e){console.error(e)}
 updSwitch();
}

/* ---------- sheet / toast ---------- */
let sheetT=null;
function sheet(html,cls=''){clearTimeout(sheetT);const r=$('#sheet-root');r.innerHTML=`<div class="sh-bg" data-act="closeSheet"></div><div class="sheet ${cls}"><div class="grab"></div>${html}</div>`;requestAnimationFrame?requestAnimationFrame(()=>r.classList.add('open')):r.classList.add('open')}
function closeSheet(){const r=$('#sheet-root');r.classList.remove('open');clearTimeout(sheetT);sheetT=setTimeout(()=>{if(!r.classList.contains('open'))r.innerHTML=''},300)}
ACT.closeSheet=closeSheet;
let toastT=null;
function toast(msg,kind=''){const t=$('#toast');t.className='show '+kind;t.innerHTML=msg;clearTimeout(toastT);toastT=setTimeout(()=>t.className='',2300)}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el)return;
 const a=el.dataset.act;if(!ACT[a]){console.warn('no act',a);return}
 e.preventDefault();try{ACT[a](el.dataset,el,e)}catch(err){console.error(err)}
});
document.addEventListener('input',e=>{const el=e.target.closest('[data-inp]');if(el&&ACT[el.dataset.inp])ACT[el.dataset.inp](el.dataset,el,e)});
document.addEventListener('change',e=>{const el=e.target.closest('[data-chg]');if(el&&ACT[el.dataset.chg])ACT[el.dataset.chg](el.dataset,el,e)});
ACT.back=()=>back();
ACT.go=d=>go(d.v,d.id?{id:d.id}:{});
ACT.tab=d=>go(d.v,{},{root:true});

/* ---------- mode switch ---------- */
function setMode(m){if(M.mode===m)return;M.mode=m;closeSheet();render('');}
function updSwitch(){const s=$('#switch');if(!s)return;$$('#switch button').forEach(b=>b.classList.toggle('on',b.dataset.m===M.mode));
 const on=$('#switch button.on'),pill=$('#switch .pill');if(on&&pill){pill.style.width=on.offsetWidth+'px';pill.style.transform=`translateX(${on.offsetLeft-4}px)`}
 const dot=$('#switch .dot');if(dot){const n=S?S.orders.filter(o=>o.status==='new').length:0;dot.textContent=n;dot.style.display=n&&M.mode==='c'?'grid':'none'}}

/* ---------- fx: embers & burst ---------- */
const FX={embers(canvas){let ctx;try{ctx=canvas.getContext('2d')}catch(e){return}if(!ctx)return;
  const dpr=Math.min(2,window.devicePixelRatio||1);const W=canvas.width=canvas.offsetWidth*dpr,H=canvas.height=canvas.offsetHeight*dpr;
  const ps=[...Array(46)].map(()=>({x:Math.random()*W,y:H+Math.random()*H,r:(Math.random()*2.2+.6)*dpr,v:(Math.random()*.9+.4)*dpr,w:Math.random()*6.28,a:Math.random()*.6+.4}));
  const loop=()=>{if(!canvas.isConnected)return;ctx.clearRect(0,0,W,H);ps.forEach(p=>{p.y-=p.v;p.w+=.03;p.x+=Math.sin(p.w)*.6*dpr;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}
   const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);g.addColorStop(0,`rgba(255,200,110,${p.a})`);g.addColorStop(.4,`rgba(255,110,40,${p.a*.5})`);g.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r*4,0,6.3);ctx.fill()});requestAnimationFrame(loop)};loop()},
 burst(x,y){const c=$('#fx');let ctx;try{ctx=c.getContext('2d')}catch(e){return}if(!ctx)return;const ph=$('#phone').getBoundingClientRect();
  const dpr=Math.min(2,window.devicePixelRatio||1);c.width=ph.width*dpr;c.height=ph.height*dpr;x=(x==null?ph.width/2:x)*dpr;y=(y==null?ph.height/2.4:y)*dpr;
  const cols=['#e9c97a','#c99a3e','#fff1c9','#8c1d2c','#d9b25c'];const ps=[...Array(90)].map(()=>{const a=Math.random()*6.28,s=(Math.random()*7+2)*dpr;return{x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-3*dpr,r:(Math.random()*3+2)*dpr,c:cols[Math.random()*5|0],l:1,rot:Math.random()*6}});
  const loop=()=>{ctx.clearRect(0,0,c.width,c.height);let alive=0;ps.forEach(p=>{if(p.l<=0)return;alive++;p.x+=p.vx;p.y+=p.vy;p.vy+=.25*dpr;p.vx*=.98;p.l-=.012;p.rot+=.2;ctx.save();ctx.globalAlpha=Math.max(0,p.l);ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.c;ctx.fillRect(-p.r,-p.r/2,p.r*2,p.r);ctx.restore()});if(alive)requestAnimationFrame(loop);else ctx.clearRect(0,0,c.width,c.height)};loop()},
 fly(fromEl,toSel){const to=$(toSel);if(!fromEl||!to)return;const ph=$('#phone').getBoundingClientRect(),a=fromEl.getBoundingClientRect(),b=to.getBoundingClientRect();
  const d=document.createElement('div');d.className='flyer';d.style.backgroundImage=getComputedStyle(fromEl).backgroundImage||'';
  d.style.left=(a.left-ph.left+a.width/2-26)+'px';d.style.top=(a.top-ph.top+a.height/2-26)+'px';$('#phone').appendChild(d);
  requestAnimationFrame(()=>{d.style.transform=`translate(${b.left-a.left+b.width/2-a.width/2}px,${b.top-a.top+b.height/2-a.height/2}px) scale(.25)`;d.style.opacity='.2'});
  setTimeout(()=>{d.remove();to.classList.add('bump');setTimeout(()=>to.classList.remove('bump'),400)},650)}
};
