/* I&N demo — customer app */
const cartCount=()=>S.cart.reduce((s,i)=>s+(i.k==='menu'?i.q:1),0);
function tabs(a){const t=[['home','الرئيسية','home'],['menu','المطعم','menu'],['butcher','الملحمة','knife'],['orders','طلباتي','list'],['profile','حسابي','user']];
 return `<nav class="tabbar">${t.map(x=>`<button data-act="tab" data-v="${x[0]}" class="${a===x[0]?'on':''}">${ic(x[2])}<span>${x[1]}</span></button>`).join('')}</nav>
 ${S.cart.length&&a!=='cart'?`<button class="fab-cart" id="cartFab" data-act="go" data-v="cart">${ic('bag')}<b>${cartCount()}</b><span>${omr(S.cart.reduce((s,i)=>s+lineTotal(i),0))}</span></button>`:''}`}
function topbar(title,opt={}){return `<header class="top ${opt.cls||''}"><button class="ib" data-act="back">${ic('back')}</button><h2>${title}</h2>${opt.right||'<span class="ib ghost"></span>'}</header>`}
const ph=(n,c='')=>n?`<div class="ph ${c}" style="background-image:url(${IMG(n)})"></div>`:'';

/* ---------- splash / onboarding / login ---------- */
V.splash=()=>`<div class="splash"><div class="kb" style="background-image:url(${IMG('fire')})"></div><div class="sp-shade"></div><canvas class="embers"></canvas>
 <div class="sp-c"><img class="sp-logo" src="img/logo.png" alt=""><div class="sp-sub shimmer">مطعم وملحمة</div><div class="sp-city">${esc(S.settings.city)} · سلطنة عُمان</div><div class="sp-bar"><i></i></div></div></div>`;
V.splash_after=()=>{FX.embers($('.embers'));setTimeout(()=>{if(cur()&&cur().v==='splash'&&M.mode==='c')go(S.user.phone?'home':'onboard',{},{root:true})},2600)};
const OB=[{img:'kabsa',t:'مطعمك المفضل في جيبك',s:'مندي ومشاوي وأطباق عمانية، اطلب توصيل أو استلام أو احجز طاولتك.'},{img:'butcher',t:'ملحمة طازجة يومياً',s:'اختار الوزن والتقطيع والتغليف، ونجهز طلبك قدامك بالضبط زي ما تحب.'},{img:'chop_grilled',t:'اشتري اللحم ونطبخه لك',s:'خلي لحمتك من الملحمة تتشوى أو تتطبخ مندي في مطبخنا وتوصلك جاهزة.'}];
V.onboard=p=>{const i=p.i||0,o=OB[i];return `<div class="onb"><div class="onb-img kb" style="background-image:url(${IMG(o.img)})"></div><div class="onb-shade"></div>
 <button class="skip" data-act="obSkip">تخطي</button>
 <div class="onb-c"><div class="dots">${OB.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div><h1>${o.t}</h1><p>${o.s}</p>
 <button class="btn gold big" data-act="obNext">${i<OB.length-1?'التالي':'ابدأ الآن'}</button></div></div>`};
ACT.obNext=()=>{const i=(cur().p.i||0);if(i<OB.length-1)go('onboard',{i:i+1},{replace:true});else go('login',{},{root:true})};
ACT.obSkip=()=>go('login',{},{root:true});
V.login=()=>`<div class="login"><div class="lg-top"><div class="ph" style="background-image:url(${IMG('feast')})"></div><div class="lg-shade"></div><img src="img/logo.png" class="lg-logo" alt=""></div>
 <div class="lg-card"><h2>أهلاً وسهلاً 👋</h2><p class="muted">سجّل برقم جوالك عشان تتابع طلباتك ونقاطك</p>
 <label class="fld"><span>الاسم</span><input id="lgName" placeholder="اسمك" value="سالم"></label>
 <label class="fld"><span>رقم الجوال</span><div class="phone-in"><b>+968</b><input id="lgPhone" inputmode="tel" placeholder="9X XXX XXX" value="9123 4567"></div></label>
 <button class="btn red big" data-act="sendOtp">إرسال رمز التحقق</button><button class="link" data-act="guest">الدخول كزائر</button></div></div>`;
ACT.sendOtp=()=>{const n=$('#lgName').value.trim(),p=$('#lgPhone').value.trim();if(!p){toast('اكتب رقم الجوال','err');return}
 S.user.name=n||'ضيفنا';S.user.tmp=p;
 sheet(`<h3>رمز التحقق</h3><p class="muted">أرسلنا رمز من 4 أرقام إلى <bdi dir="ltr">+968 ${esc(p)}</bdi></p><div class="otp">${[0,1,2,3].map(i=>`<i id="o${i}"></i>`).join('')}</div><p class="muted c small">نسخة تجريبية: الرمز بيتكتب تلقائياً</p>`);
 '4821'.split('').forEach((d,i)=>setTimeout(()=>{const e=$('#o'+i);if(e){e.textContent=d;e.classList.add('on')}},450+i*260));
 setTimeout(()=>{if(!$('#o3'))return;S.user.phone='+968 '+S.user.tmp;save();closeSheet();go('home',{},{root:true});toast('تم تسجيل الدخول ✓','ok')},1900)};
ACT.guest=()=>{S.user.name='ضيفنا';S.user.phone='+968 9000 0001';save();go('home',{},{root:true})};

/* ---------- home ---------- */
V.home=()=>{const h=new Date().getHours();const greet=h<12?'صباح الخير':h<17?'نهارك سعيد':'مساء الخير';const unread=S.notifs.filter(n=>!n.read).length;
 const pops=S.menu.filter(m=>m.pop&&m.avail);const active=S.orders.find(o=>o.mine&&!['done','cancel'].includes(o.status));
 return `<div class="scroll has-tabs">
 <section class="hero"><div class="ph" data-px=".35" style="background-image:url(${IMG('grill_fire')})"></div><div class="hero-shade"></div>
  <div class="hero-top"><div class="loc" data-act="addrSheet">${ic('pin')}<div><small>التوصيل إلى</small><b>${esc(S.user.addr.area)}، ${esc(S.settings.city)} ▾</b></div></div><button class="ib glass" data-act="go" data-v="notifs">${ic('bell')}${unread?`<i class="badge">${unread}</i>`:''}</button></div>
  <div class="hero-c"><img src="img/logo.png" class="hero-logo" alt=""><h1>${greet}، ${esc(S.user.name||'ضيفنا')}</h1><p>وش نجهز لك اليوم؟</p></div></section>
 <div class="pad up">
  ${active?`<div class="live rv" data-act="go" data-v="track" data-id="${active.id}"><span class="pulse"></span><div><b>طلبك رقم ${active.no}: ${ST[active.status].n}</b><small>اضغط لمتابعة الطلب</small></div>${ic('chev')}</div>`:''}
  <div class="split rv">
   <button class="sp-card" data-act="tab" data-v="menu">${ph('kabsa')}<div class="sp-sh"></div><div class="sp-t">${ic('menu')}<b>المطعم</b><small>مشاوي · مندي · شوا</small></div></button>
   <button class="sp-card" data-act="tab" data-v="butcher">${ph('cuts')}<div class="sp-sh"></div><div class="sp-t">${ic('knife')}<b>الملحمة</b><small>لحوم طازجة بالكيلو</small></div></button>
  </div>
  <div class="otype rv">${Object.entries(TYPE).map(([k,t])=>`<button class="${(S.otype||'delivery')===k?'on':''}" data-act="otype" data-t="${k}">${ic(t.i)}<span>${t.n}</span></button>`).join('')}</div>
 </div>
 <div class="sec-h rv"><h3>العروض</h3></div>
 <div class="hscroll offers">${S.offers.map(o=>`<div class="offer rv" data-act="offer" data-id="${o.id}">${ph(o.img)}<div class="of-sh"></div><div class="of-c"><span class="chip gold">${esc(o.t)}</span><b>${esc(o.s)}</b><em>${esc(o.p)} ر.ع</em></div></div>`).join('')}</div>
 <div class="pad">
  <div class="cookban rv" data-act="tab" data-v="butcher"><div class="ph" style="background-image:url(${IMG('chop_grilled')})"></div><div class="cb-c"><span class="chip">${ic('fire')} خدمة حصرية</span><h3>من الملحمة لسفرتك</h3><p>اختار لحمتك بالكيلو، وإحنا نشويها أو نطبخها مندي ونوصلها جاهزة.</p><span class="btn small gold">جرّب الآن</span></div></div>
 </div>
 <div class="sec-h rv"><h3>الأكثر طلباً</h3><button class="link" data-act="tab" data-v="menu">عرض الكل</button></div>
 <div class="hscroll">${pops.map(m=>dishCard(m)).join('')}</div>
 <div class="pad">
  <div class="booking rv" data-act="go" data-v="book"><div class="ph" style="background-image:url(${IMG('table')})"></div><div class="bk-sh"></div><div class="bk-c">${ic('chair')}<div><b>احجز طاولتك</b><small>جلسات عائلية وجلسة عربية VIP</small></div></div></div>
  <div class="sacr-ban rv" data-act="go" data-v="sacr" data-id="s1"><div><span class="chip gold">ولائم ومناسبات</span><b>ذبائح كاملة ونص ذبيحة</b><small>تقطيع وتغليف مجاني · نحدد يوم الاستلام</small></div><span class="arrow">${ic('chev')}</span></div>
  <div class="foot-note">${esc(S.settings.branch)} · من ${S.settings.open} إلى ${S.settings.close}</div>
 </div></div>${tabs('home')}`};
function dishCard(m){return `<div class="dish rv ${m.avail?'':'off'}" data-act="dish" data-id="${m.id}">${m.img?ph(m.img,'d-img'):`<div class="ph d-img emo">${m.e||'🍽'}</div>`}<div class="d-b"><b>${esc(m.name)}</b><small>${esc(m.desc)}</small><div class="d-f"><em>${omr(m.price)}</em><span class="add">${ic('plus')}</span></div></div>${m.avail?'':'<span class="soldout">غير متوفر الآن</span>'}</div>`}
ACT.otype=d=>{S.otype=d.t;save();rerender();if(d.t==='dine')toast('اطلب من طاولتك، وبنجهزلك الطلب على طول')};
ACT.offer=d=>{if(d.id==='o1'){const m=S.menu.find(x=>x.id==='m9');openDish(m)}else if(d.id==='o2')go('meat',{id:'b2'});else go('sacr',{id:'s1'})};
ACT.addrSheet=()=>sheet(`<h3>عنوان التوصيل</h3><div class="chips">${AREAS.map(a=>`<button class="ch ${S.user.addr.area===a?'on':''}" data-act="setArea" data-a="${a}">${a}</button>`).join('')}</div>
 <label class="fld"><span>الشارع والبناية</span><input id="adSt" value="${esc(S.user.addr.street)}"></label><button class="btn red big" data-act="saveAddr">حفظ العنوان</button>`);
ACT.setArea=(d,el)=>{S.user.addr.area=d.a;$$('.chips .ch').forEach(c=>c.classList.toggle('on',c===el))};
ACT.saveAddr=()=>{S.user.addr.street=$('#adSt').value;save();closeSheet();rerender();toast('تم حفظ العنوان','ok')};

/* ---------- restaurant menu ---------- */
V.menu=p=>{const cat=p.cat||'all';const list=S.menu.filter(m=>cat==='all'||m.cat===cat);
 return `<div class="scroll has-tabs"><div class="mhead"><div class="ph" data-px=".3" style="background-image:url(${IMG('feast')})"></div><div class="mh-sh"></div><div class="mh-c"><h1>منيو المطعم</h1><p>طازج من الفحم إلى سفرتك</p></div></div>
 <div class="cats sticky">${[{id:'all',n:'الكل',e:'✨'},...CATS].map(c=>`<button class="${cat===c.id?'on':''}" data-act="cat" data-c="${c.id}"><i>${c.e}</i>${c.n}</button>`).join('')}</div>
 <div class="pad grid2">${list.map(m=>dishCard(m)).join('')}</div></div>${tabs('menu')}`};
ACT.cat=d=>{go('menu',{cat:d.c},{replace:true})};
ACT.dish=(d,el)=>{const m=S.menu.find(x=>x.id===d.id);if(!m)return;if(!m.avail){toast('الصنف غير متوفر حالياً','err');return}openDish(m,el)};
function openDish(m,el){M.dq=1;M.dEl=el;
 sheet(`${m.img?`<div class="sh-img" style="background-image:url(${IMG(m.img)})"></div>`:`<div class="sh-img emo">${m.e}</div>`}<h3>${esc(m.name)}</h3><p class="muted">${esc(m.desc)}</p>
 <div class="opt-h">أضف معاها</div><div class="chips">${['خبز إضافي','صوص ثوم','دقوس حار','مخلل'].map(x=>`<button class="ch" data-act="tgl">${x}</button>`).join('')}</div>
 <div class="sh-f"><div class="qty"><button data-act="dq" data-n="1">${ic('plus')}</button><b id="dq">1</b><button data-act="dq" data-n="-1">${ic('minus')}</button></div><button class="btn red grow" data-act="addDish" data-id="${m.id}">أضف للسلة · <span id="dqp">${omr(m.price)}</span></button></div>`,'dish-sh')}
ACT.tgl=(d,el)=>el.classList.toggle('on');
ACT.dq=d=>{M.dq=Math.max(1,M.dq+(+d.n));$('#dq').textContent=M.dq;const m=S.menu.find(x=>x.id===$('[data-act=addDish]').dataset.id);$('#dqp').textContent=omr(m.price*M.dq)};
ACT.addDish=d=>{const ex=S.cart.find(i=>i.k==='menu'&&i.id===d.id);if(ex)ex.q+=M.dq;else S.cart.push({k:'menu',id:d.id,q:M.dq});save();closeSheet();
 const el=M.dEl;setTimeout(()=>{rerender();const img=el&&$('.d-img',$(`[data-id="${d.id}"]`,$('#app')));if(img&&$('#cartFab'))FX.fly(img,'#cartFab')},200);toast('أُضيف للسلة ✓','ok')};

/* ---------- butcher ---------- */
V.butcher=()=>`<div class="scroll has-tabs"><div class="mhead dark"><div class="ph" data-px=".3" style="background-image:url(${IMG('ribeye')})"></div><div class="mh-sh"></div><div class="mh-c"><span class="chip gold">${ic('leaf')} ذبح يومي حلال</span><h1>الملحمة</h1><p>اختار الوزن والتقطيع، ونجهزها لك بالضبط</p></div></div>
 <div class="pad">
  <div class="feat3 rv"><div>${ic('scale')}<b>بالوزن الدقيق</b></div><div>${ic('knife')}<b>تقطيع حسب طلبك</b></div><div>${ic('snow')}<b>تغليف فاكيوم</b></div></div>
  <div class="meats">${S.meat.map(m=>`<div class="meat rv ${m.avail&&m.stock>0?'':'off'}" data-act="go" data-v="meat" data-id="${m.id}">${ph(m.img,'mt-img')}<div class="mt-b">${m.tag?`<span class="chip red">${m.tag}</span>`:''}<b>${esc(m.name)}</b><small>${esc(m.desc)}</small><div class="mt-f"><em>${omr(m.ppk)}<i>/ كجم</i></em>${m.cook?`<span class="cookable">${ic('fire')} نطبخه لك</span>`:''}</div></div>${m.avail&&m.stock>0?'':'<span class="soldout">نفدت الكمية</span>'}</div>`).join('')}</div>
  <div class="sec-h"><h3>الذبائح والولائم</h3></div>
  ${S.sacr.map(s=>`<div class="sacr-row rv" data-act="go" data-v="sacr" data-id="${s.id}"><div class="sr-ic">🐑</div><div><b>${esc(s.name)}</b><small>من ${omr(Math.min(...s.sizes.map(z=>z.p)))} · تقطيع وتغليف مجاني</small></div>${ic('chev')}</div>`).join('')}
 </div></div>${tabs('butcher')}`;
V.meat=p=>{const m=S.meat.find(x=>x.id===p.id);if(!m)return '';M.mw=M.mw&&M.mwId===m.id?M.mw:1;M.mwId=m.id;M.mc=M.mc!=null&&M.mcId===m.id?M.mc:m.cuts[0];M.mcId=m.id;M.mk=M.mk||'none';M.mp=M.mp||'reg';if(!m.cook)M.mk='none';
 return `<div class="scroll"><div class="pd-hero"><div class="ph" data-px=".4" style="background-image:url(${IMG(m.img)})"></div><div class="pd-sh"></div>${topbar('',{cls:'float'})}
  <div class="pd-t"><span class="chip gold">${m.tag||'طازج'}</span><h1>${esc(m.name)}</h1><p>${esc(m.desc)}</p><div class="ppk">${omr(m.ppk)} <small>للكيلو</small></div></div></div>
 <div class="pad pd-body">
  <div class="blk rv"><div class="blk-h">${ic('scale')}<b>الوزن</b><span class="stock ${m.stock<m.min?'low':''}">متوفر ${kg(m.stock)}</span></div>
   <div class="wbox"><svg class="gauge" viewBox="0 0 200 116"><defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#c99a3e"/><stop offset="1" stop-color="#8c1d2c"/></linearGradient></defs><path d="M20 104a80 80 0 01160 0" fill="none" stroke="#eadfcb" stroke-width="12" stroke-linecap="round"/><path id="garc" d="M20 104a80 80 0 01160 0" fill="none" stroke="url(#gg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="252" stroke-dashoffset="252"/>${[...Array(11)].map((_,i)=>{const a=Math.PI*(1-i/10);return `<line x1="${100+66*Math.cos(a)}" y1="${104-66*Math.sin(a)}" x2="${100+58*Math.cos(a)}" y2="${104-58*Math.sin(a)}" stroke="#b9a582" stroke-width="2"/>`}).join('')}<g id="gneedle" style="transform-origin:100px 104px"><path d="M100 104L97 106 100 40 103 106z" fill="#3a0a12"/><circle cx="100" cy="104" r="7" fill="#3a0a12"/><circle cx="100" cy="104" r="3" fill="#c99a3e"/></g></svg>
    <div class="wval"><b id="wv">${kg(M.mw)}</b><small id="wp">${omr(m.ppk*M.mw)}</small></div></div>
   <input type="range" dir="ltr" class="wr" id="wr" min="0.5" max="${Math.min(10,Math.max(1,Math.floor(m.stock*2)/2))}" step="0.5" value="${M.mw}" data-inp="mw">
   <div class="chips c">${[0.5,1,2,3,5].map(w=>`<button class="ch ${M.mw===w?'on':''}" data-act="mwq" data-w="${w}">${kg(w)}</button>`).join('')}</div></div>
  <div class="blk rv"><div class="blk-h">${ic('knife')}<b>طريقة التقطيع</b></div><div class="chips">${m.cuts.map(c=>`<button class="ch ${M.mc===c?'on':''}" data-act="mcut" data-c="${c}">${CUTS[c]}</button>`).join('')}</div></div>
  <div class="blk rv"><div class="blk-h">${ic('box')}<b>التغليف</b></div><div class="seg2"><button class="${M.mp==='reg'?'on':''}" data-act="mpack" data-p="reg"><b>عادي</b><small>مجاناً</small></button><button class="${M.mp==='vac'?'on':''}" data-act="mpack" data-p="vac"><b>فاكيوم مبرد</b><small>+ 0.300 ر.ع</small></button></div></div>
  ${m.cook?`<div class="blk cookblk rv ${M.mk!=='none'?'on':''}"><div class="blk-h">${ic('fire')}<b>اطبخه لي في المطعم</b><span class="chip red small">جديد</span></div><p class="muted small">نجهز اللحمة اللي اخترتها في مطبخنا وتوصلك جاهزة للأكل</p>
   <div class="cooks">${COOK.map(c=>`<button class="${M.mk===c.id?'on':''}" data-act="mcook" data-k="${c.id}"><b>${c.n}</b><small>${c.fee?'+ '+c.fee.toFixed(3)+' / كجم':'لحم نيء'}</small></button>`).join('')}</div></div>`:''}
  <label class="fld rv"><span>ملاحظات للجزار</span><input id="mnote" placeholder="مثلاً: بدون دهن، تقطيع صغير للمرق..."></label>
 </div></div>
 <div class="buybar"><div><small>الإجمالي</small><b id="mtot">${omr(lineTotal({k:'meat',id:m.id,w:M.mw,cook:M.mk,pack:M.mp,q:1}))}</b></div><button class="btn red grow" data-act="addMeat" data-id="${m.id}">${ic('bag')} أضف للسلة</button></div>`};
V.meat_after=p=>updGauge(p.id);
function updGauge(id){const m=S.meat.find(x=>x.id===id);if(!m||!$('#gneedle'))return;const max=+$('#wr').max;const k=Math.min(1,M.mw/max);
 $('#gneedle').style.transform=`rotate(${-90+180*k}deg)`;$('#garc').style.strokeDashoffset=252*(1-k);$('#wv').textContent=kg(M.mw);$('#wp').textContent=omr(m.ppk*M.mw);
 $('#mtot').textContent=omr(lineTotal({k:'meat',id:m.id,w:M.mw,cook:M.mk,pack:M.mp,q:1}));$$('[data-act=mwq]').forEach(b=>b.classList.toggle('on',+b.dataset.w===M.mw))}
ACT.mw=(d,el)=>{M.mw=+el.value;updGauge(cur().p.id)};
ACT.mwq=d=>{const max=+$('#wr').max;M.mw=Math.min(max,+d.w);$('#wr').value=M.mw;updGauge(cur().p.id)};
ACT.mcut=(d,el)=>{M.mc=+d.c;$$('[data-act=mcut]').forEach(b=>b.classList.toggle('on',b===el))};
ACT.mpack=(d,el)=>{M.mp=d.p;$$('[data-act=mpack]').forEach(b=>b.classList.toggle('on',b===el));updGauge(cur().p.id)};
ACT.mcook=(d,el)=>{M.mk=d.k;$$('[data-act=mcook]').forEach(b=>b.classList.toggle('on',b===el));$('.cookblk').classList.toggle('on',d.k!=='none');updGauge(cur().p.id)};
ACT.addMeat=d=>{const m=S.meat.find(x=>x.id===d.id);S.cart.push({k:'meat',id:d.id,w:M.mw,cut:M.mc,cook:M.mk,pack:M.mp,note:($('#mnote')||{}).value||'',q:1});save();
 toast(`${kg(M.mw)} ${m.name} في السلة ✓`,'ok');M.mw=1;M.mk='none';M.mp='reg';back()};

/* ---------- sacrifice ---------- */
V.sacr=p=>{const s=S.sacr.find(x=>x.id===p.id)||S.sacr[0];M.ss=M.ss!=null&&M.ssId===s.id?M.ss:1;if(M.ss>=s.sizes.length)M.ss=0;M.ssId=s.id;M.scut=M.scut||'تقطيع مندي';M.sday=M.sday||0;M.scook=M.scook||'none';
 const days=[0,1,2,3,4].map(i=>{const d=new Date(Date.now()+(i+1)*86400e3);return {i,n:i===0?'بكرة':DAYS[d.getDay()],d:d.getDate()+' '+MON[d.getMonth()]}});
 return `<div class="scroll"><div class="pd-hero short"><div class="ph" style="background-image:url(${IMG('butcher')})"></div><div class="pd-sh"></div>${topbar('',{cls:'float'})}<div class="pd-t"><span class="chip gold">ولائم · عقيقة · مناسبات</span><h1>${esc(s.name)}</h1><p>غنم عماني، ذبح على الطريقة الإسلامية، نقطّعها ونغلفها مجاناً</p></div></div>
 <div class="pad pd-body">
  <div class="seg2 rv">${S.sacr.map(x=>`<button class="${x.id===s.id?'on':''}" data-act="sacrT" data-id="${x.id}"><b>${x.name}</b></button>`).join('')}</div>
  <div class="blk rv"><div class="blk-h">🐑<b>الحجم</b></div><div class="sizes">${s.sizes.map((z,i)=>`<button class="${M.ss===i?'on':''}" data-act="ssz" data-i="${i}"><b>${z.n}</b><small>${z.w}</small><em>${omr(z.p)}</em></button>`).join('')}</div></div>
  <div class="blk rv"><div class="blk-h">${ic('knife')}<b>التقطيع</b></div><div class="chips">${['تقطيع مندي','تقطيع مرق','أرباع','شوي ومشكاك','بدون تقطيع'].map(c=>`<button class="ch ${M.scut===c?'on':''}" data-act="scut" data-c="${c}">${c}</button>`).join('')}</div></div>
  <div class="blk rv"><div class="blk-h">${ic('cal')}<b>يوم الاستلام</b></div><div class="days">${days.map(x=>`<button class="${M.sday===x.i?'on':''}" data-act="sday" data-i="${x.i}"><small>${x.n}</small><b>${x.d}</b></button>`).join('')}</div></div>
  <div class="blk cookblk rv ${M.scook!=='none'?'on':''}"><div class="blk-h">${ic('fire')}<b>نطبخها لك للوليمة؟</b></div><div class="seg2"><button class="${M.scook==='none'?'on':''}" data-act="scook" data-k="none"><b>لحم فقط</b><small>جاهز للطبخ</small></button><button class="${M.scook==='mandi'?'on':''}" data-act="scook" data-k="mandi"><b>مندي مع الأرز</b><small>+ 12.000 ر.ع</small></button></div></div>
 </div></div>
 <div class="buybar"><div><small>الإجمالي</small><b>${omr(s.sizes[M.ss].p+(M.scook!=='none'?12:0))}</b></div><button class="btn red grow" data-act="addSacr" data-id="${s.id}">${ic('bag')} احجز الذبيحة</button></div>`};
ACT.sacrT=d=>{M.ss=0;go('sacr',{id:d.id},{replace:true})};
ACT.ssz=d=>{M.ss=+d.i;rerender()};ACT.scut=d=>{M.scut=d.c;rerender()};ACT.sday=d=>{M.sday=+d.i;rerender()};ACT.scook=d=>{M.scook=d.k;rerender()};
ACT.addSacr=d=>{const s=S.sacr.find(x=>x.id===d.id);const z=s.sizes[M.ss];const day=new Date(Date.now()+(M.sday+1)*86400e3);
 S.cart.push({k:'sacr',id:s.id,name:s.name,size:z.n,p:z.p,cut:M.scut,day:DAYS[day.getDay()]+' '+day.getDate()+' '+MON[day.getMonth()],cook:M.scook,q:1});save();toast('الذبيحة في السلة ✓','ok');go('cart')};

/* ---------- cart & checkout ---------- */
V.cart=()=>{const t=S.otype||'delivery';const o=calc({items:S.cart,type:t,code:M.code});
 if(!S.cart.length)return `${topbar('السلة')}<div class="empty"><div class="em-ic">${ic('bag')}</div><h3>السلة فاضية</h3><p class="muted">ابدأ من المطعم أو الملحمة</p><div class="row2"><button class="btn red" data-act="tab" data-v="menu">المطعم</button><button class="btn line" data-act="tab" data-v="butcher">الملحمة</button></div></div>`;
 const pay=M.pay||'cash';
 return `${topbar('السلة')}<div class="scroll pad has-bar">
  ${S.cart.map((i,k)=>{const m=i.k==='sacr'?{img:'butcher'}:item(i);return `<div class="cline rv">${m&&m.img?ph(m.img,'cl-img'):`<div class="ph cl-img emo">${m?m.e:''}</div>`}<div class="cl-b"><span class="kind k-${i.k}">${i.k==='menu'?'المطعم':i.k==='meat'?'الملحمة':'ذبيحة'}</span><b>${esc(lineName(i))}</b><small>${esc(lineDesc(i))}</small><em>${omr(lineTotal(i))}</em></div>
   <div class="cl-q">${i.k==='menu'?`<button data-act="cq" data-k="${k}" data-n="1">${ic('plus')}</button><b>${i.q}</b><button data-act="cq" data-k="${k}" data-n="-1">${ic('minus')}</button>`:`<button class="del" data-act="cdel" data-k="${k}">${ic('x')}</button>`}</div></div>`}).join('')}
  <div class="blk"><div class="blk-h"><b>طريقة الاستلام</b></div><div class="otype in">${Object.entries(TYPE).map(([k,x])=>`<button class="${t===k?'on':''}" data-act="cotype" data-t="${k}">${ic(x.i)}<span>${x.n}</span></button>`).join('')}</div>
   ${t==='delivery'?`<div class="addr" data-act="addrSheet">${ic('pin')}<div><b>${esc(S.user.addr.area)}، ${esc(S.settings.city)}</b><small>${esc(S.user.addr.street)}</small></div><span class="link">تغيير</span></div>`:t==='dine'?`<label class="fld"><span>رقم الطاولة</span><input id="tblNo" value="6" inputmode="numeric"></label>`:`<div class="addr">${ic('store')}<div><b>${esc(S.settings.branch)}</b><small>جاهز خلال 25–35 دقيقة</small></div></div>`}
   ${hasMeat({items:S.cart})?`<div class="note-meat">${ic('knife')} الملحمة بتجهز طلبك بالوزن والتقطيع اللي اخترته، والفرق في الوزن (إن وُجد) بيتعدل في الفاتورة.</div>`:''}</div>
  <div class="blk"><div class="blk-h"><b>طريقة الدفع</b></div><div class="pays">${[['cash','كاش عند الاستلام','cash'],['card','بطاقة بنكية','card'],['online','دفع إلكتروني','card']].map(x=>`<button class="${pay===x[0]?'on':''}" data-act="pay" data-p="${x[0]}">${ic(x[2])}<span>${x[1]}</span></button>`).join('')}</div></div>
  <div class="coupon"><input id="code" placeholder="كود الخصم (جرّب INN10)" value="${esc(M.code||'')}"><button class="btn small line" data-act="code">تطبيق</button></div>
  <div class="sum"><div><span>المجموع</span><b>${omr(o.sub)}</b></div>${o.disc?`<div class="g"><span>خصم INN10</span><b>- ${omr(o.disc)}</b></div>`:''}<div><span>التوصيل</span><b>${t!=='delivery'?'—':o.fee?omr(o.fee):'مجاني'}</b></div><div><span>ضريبة القيمة المضافة ${S.settings.vat}%</span><b>${omr(o.vat)}</b></div><div class="tot"><span>الإجمالي</span><b>${omr(o.total)}</b></div></div>
  ${t==='delivery'&&o.sub<S.settings.freeOver?`<p class="muted small c">باقي ${omr(S.settings.freeOver-o.sub)} على التوصيل المجاني</p>`:''}
 </div><div class="buybar"><div><small>${S.cart.length===1?'صنف واحد':S.cart.length+' أصناف'}</small><b>${omr(o.total)}</b></div><button class="btn red grow" data-act="place">تأكيد الطلب</button></div>`};
ACT.cq=d=>{const i=S.cart[+d.k];i.q+=+d.n;if(i.q<1)S.cart.splice(+d.k,1);save();rerender()};
ACT.cdel=d=>{S.cart.splice(+d.k,1);save();rerender()};
ACT.cotype=d=>{S.otype=d.t;save();rerender()};
ACT.pay=d=>{M.pay=d.p;rerender()};
ACT.code=()=>{const c=$('#code').value.trim().toUpperCase();if(c==='INN10'){M.code=c;toast('تم تطبيق خصم 10% ✓','ok')}else{M.code='';toast('الكود غير صحيح','err')}rerender()};
ACT.place=(d,el)=>{const t=S.otype||'delivery';if(M.pay==='online'){sheet(`<h3>الدفع الإلكتروني</h3><p class="muted">في التطبيق الحقيقي هنا بتفتح بوابة الدفع (زي ثواني أو بطاقات البنوك العمانية).</p><div class="paydemo">${ic('card')}<b>نسخة تجريبية</b><small>هنكمل الطلب كأن الدفع تم</small></div><button class="btn red big" data-act="placeGo">إتمام الدفع</button>`);return}ACT.placeGo()};
ACT.placeGo=()=>{closeSheet();const t=S.otype||'delivery';const no=Math.max(1041,...S.orders.map(o=>o.no))+1;
 const o={id:uid(),no,at:Date.now(),type:t,status:'new',items:JSON.parse(JSON.stringify(S.cart)),name:t==='dine'?'طاولة '+(($('#tblNo')||{}).value||'6'):S.user.name,phone:S.user.phone,area:t==='delivery'?S.user.addr.area:'—',pay:M.pay||'cash',code:M.code,notes:'',driver:'',mine:true,hist:[{s:'new',at:Date.now()}]};
 calc(o);S.orders.unshift(o);S.cart=[];S.user.points+=Math.round(o.total*10);M.code='';save();go('success',{id:o.id},{root:true})};
V.success=p=>{const o=S.orders.find(x=>x.id===p.id);return `<div class="success"><div class="ok-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="#c99a3e" stroke-width="6" stroke-dasharray="330" stroke-dashoffset="330"/><path d="M38 62l15 15 30-32" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="80" stroke-dashoffset="80"/></svg></div>
 <h1>تم استلام طلبك!</h1><p>رقم الطلب <b>#${o.no}</b></p><p class="muted">${o.type==='delivery'?'التوصيل المتوقع خلال 40–50 دقيقة':o.type==='pickup'?'طلبك بيكون جاهز للاستلام خلال 30 دقيقة':'بنجهز طلبك ونقدمه على طاولتك'}</p>
 <div class="pts">${ic('star')} كسبت ${Math.round(o.total*10)} نقطة</div>
 <button class="btn gold big" data-act="go" data-v="track" data-id="${o.id}">تتبع الطلب</button><button class="link light" data-act="tab" data-v="home">الرجوع للرئيسية</button>
 <p class="hint">💡 افتح «لوحة الإدارة» من فوق، هتلاقي الطلب وصل للمطعم</p></div>`};
V.success_after=()=>setTimeout(()=>FX.burst(),350);

/* ---------- orders & tracking ---------- */
V.orders=()=>{const mine=S.orders.filter(o=>o.mine);return `<div class="scroll has-tabs"><header class="ptitle"><h1>طلباتي</h1></header><div class="pad">
 ${mine.length?mine.map(o=>`<div class="ocard rv" data-act="go" data-v="track" data-id="${o.id}"><div class="oc-h"><b>#${o.no}</b><span class="st ${ST[o.status].c}">${ST[o.status].n}</span></div><small>${ic(TYPE[o.type].i)} ${TYPE[o.type].n} · ${dt(o.at)} ${tm(o.at)}</small><p>${o.items.map(i=>esc(lineName(i))).join('، ')}</p><div class="oc-f"><em>${omr(o.total)}</em><span class="link">التفاصيل ←</span></div></div>`).join(''):`<div class="empty sm"><div class="em-ic">${ic('list')}</div><h3>لسه ما طلبت</h3><p class="muted">طلباتك بتظهر هنا مع حالتها لحظة بلحظة</p><button class="btn red" data-act="tab" data-v="menu">اطلب الآن</button></div>`}
 </div></div>${tabs('orders')}`};
V.track=p=>{const o=S.orders.find(x=>x.id===p.id);if(!o)return topbar('الطلب');const f=flow(o);const idx=f.indexOf(o.status);
 const lab={new:'استلمنا طلبك',prep:hasMeat(o)?'الملحمة والمطبخ يجهزون طلبك':'المطبخ يجهز طلبك',ready:o.type==='pickup'?'جاهز للاستلام':o.type==='dine'?'جاهز وفي الطريق لطاولتك':'جاهز ومستني السائق',way:'السائق في الطريق إليك',done:o.type==='delivery'?'تم التوصيل، بالهنا والعافية':'تم التسليم، بالهنا والعافية'};
 return `${topbar('طلب #'+o.no)}<div class="scroll has-bar0"><div class="trk-hero ${o.status}"><div class="ph" style="background-image:url(${IMG(o.status==='prep'?(hasMeat(o)?'butcher':'grill_fire'):o.status==='way'?'mandi':o.status==='done'?'feast':'fire')})"></div><div class="th-sh"></div><div class="th-c"><span class="st ${ST[o.status].c}">${ST[o.status].n}</span><h2>${lab[o.status]||''}</h2>${o.status==='way'?`<p>${ic('truck')} ${esc(o.driver)} · الوصول خلال 15 دقيقة</p>`:''}</div>
  ${o.status==='way'?`<div class="road"><span class="car">🛵</span></div>`:''}</div>
 <div class="pad"><div class="steps">${f.map((s,i)=>`<div class="stp ${i<idx?'done':i===idx?'now':''}"><i>${i<idx?ic('check'):''}</i><div><b>${lab[s]}</b><small>${(o.hist.find(h=>h.s===s)||{}).at?tm(o.hist.find(h=>h.s===s).at):''}</small></div></div>`).join('')}</div>
 <div class="blk"><div class="blk-h"><b>تفاصيل الطلب</b><small class="muted">${TYPE[o.type].n}</small></div>${o.items.map(i=>`<div class="li"><span>${esc(lineName(i))}<small>${esc(lineDesc(i))}</small></span><b>${omr(lineTotal(i))}</b></div>`).join('')}<div class="li tot"><span>الإجمالي</span><b>${omr(o.total)}</b></div></div>
 <div class="row2"><a class="btn line" data-act="wa">${ic('whats')} تواصل معنا</a>${o.status==='done'?`<button class="btn red" data-act="reorder" data-id="${o.id}">اطلب نفس الطلب</button>`:`<button class="btn line" data-act="tab" data-v="home">الرئيسية</button>`}</div>
 ${o.status!=='done'?'<p class="hint dark">💡 غيّر حالة الطلب من «لوحة الإدارة» وارجع هنا، هتلاقيها اتحدثت</p>':''}</div></div>`};
ACT.wa=()=>toast('في التطبيق الحقيقي بيفتح واتساب المطعم مباشرة');
ACT.reorder=d=>{const o=S.orders.find(x=>x.id===d.id);S.cart=JSON.parse(JSON.stringify(o.items));save();go('cart')};

/* ---------- booking ---------- */
V.book=()=>{M.bp=M.bp||4;M.ba=M.ba||'جلسة عائلية';M.bt=M.bt||'8:30 م';M.bd=M.bd||0;
 const days=[0,1,2,3,4,5].map(i=>{const d=new Date(Date.now()+i*86400e3);return {i,n:i===0?'اليوم':i===1?'بكرة':DAYS[d.getDay()],d:d.getDate()}});
 return `<div class="scroll has-bar"><div class="pd-hero short"><div class="ph" style="background-image:url(${IMG('table')})"></div><div class="pd-sh"></div>${topbar('',{cls:'float'})}<div class="pd-t"><h1>احجز طاولتك</h1><p>${esc(S.settings.branch)} · من ${S.settings.open} إلى ${S.settings.close}</p></div></div>
 <div class="pad pd-body">
  <div class="blk rv"><div class="blk-h">${ic('cal')}<b>اليوم</b></div><div class="days">${days.map(x=>`<button class="${M.bd===x.i?'on':''}" data-act="bd" data-i="${x.i}"><small>${x.n}</small><b>${x.d}</b></button>`).join('')}</div></div>
  <div class="blk rv"><div class="blk-h">${ic('clock')}<b>الوقت</b></div><div class="chips">${['1:00 م','2:30 م','7:00 م','8:30 م','9:30 م','10:30 م'].map(x=>`<button class="ch ${M.bt===x?'on':''}" data-act="bt" data-t="${x}">${x}</button>`).join('')}</div></div>
  <div class="blk rv"><div class="blk-h">${ic('user')}<b>عدد الأشخاص</b></div><div class="qty big"><button data-act="bp" data-n="1">${ic('plus')}</button><b>${M.bp}</b><button data-act="bp" data-n="-1">${ic('minus')}</button></div></div>
  <div class="blk rv"><div class="blk-h">${ic('chair')}<b>نوع الجلسة</b></div><div class="seg3">${['جلسة عائلية','قسم الأفراد','جلسة عربية VIP'].map(x=>`<button class="${M.ba===x?'on':''}" data-act="ba" data-a="${x}">${x}</button>`).join('')}</div></div>
 </div></div><div class="buybar"><div><small>${M.bp} أشخاص · ${M.bt}</small><b>${esc(M.ba)}</b></div><button class="btn red grow" data-act="bookGo">تأكيد الحجز</button></div>`};
ACT.bd=d=>{M.bd=+d.i;rerender()};ACT.bt=d=>{M.bt=d.t;rerender()};ACT.ba=d=>{M.ba=d.a;rerender()};ACT.bp=d=>{M.bp=Math.max(1,Math.min(30,M.bp+(+d.n)));rerender()};
ACT.bookGo=()=>{const b={id:uid(),name:S.user.name,phone:S.user.phone,date:Date.now()+M.bd*86400e3,time:M.bt,ppl:M.bp,area:M.ba,status:'new',mine:true};S.bookings.unshift(b);save();
 sheet(`<div class="c"><div class="bk-ok">${ic('check')}</div><h3>تم إرسال طلب الحجز</h3><p class="muted">${dt(b.date)} · ${b.time} · ${b.ppl} أشخاص · ${esc(b.area)}</p><div class="qr">${[...Array(49)].map((_,i)=>`<i class="${(i*7+i%5+(i>>2))%3?'':'b'}"></i>`).join('')}</div><p class="muted small">اعرض الكود عند وصولك. بيوصلك إشعار أول ما المطعم يأكد الحجز.</p><button class="btn red big" data-act="bookDone">تمام</button></div>`);setTimeout(()=>FX.burst(),200)};
ACT.bookDone=()=>{closeSheet();go('home',{},{root:true})};

/* ---------- profile & notifications ---------- */
V.profile=()=>{const mine=S.orders.filter(o=>o.mine);return `<div class="scroll has-tabs"><header class="ptitle"><h1>حسابي</h1></header><div class="pad">
 <div class="loyal rv" data-tilt><div class="ly-sh"></div><img src="img/logo.png" alt=""><div class="ly-b"><small>بطاقة الولاء الذهبية</small><b>${esc(S.user.name||'ضيفنا')}</b><span><bdi dir="ltr">${esc(S.user.phone)}</bdi></span></div><div class="ly-p"><b data-count="${S.user.points}">${S.user.points}</b><small>نقطة</small></div></div>
 <p class="muted small c">كل 1 ر.ع = 10 نقاط · كل 500 نقطة = وجبة مشاوي مجاناً</p>
 <div class="menu-list">
  <button data-act="tab" data-v="orders">${ic('list')}<span>طلباتي</span><small>${mine.length}</small></button>
  <button data-act="go" data-v="book">${ic('chair')}<span>حجوزاتي</span><small>${S.bookings.filter(b=>b.mine).length}</small></button>
  <button data-act="addrSheet">${ic('pin')}<span>عناويني</span><small>${esc(S.user.addr.area)}</small></button>
  <button data-act="go" data-v="notifs">${ic('bell')}<span>الإشعارات</span><small>${S.notifs.filter(n=>!n.read).length||''}</small></button>
  <button data-act="wa">${ic('whats')}<span>تواصل مع المطعم</span></button>
  <button data-act="lang">${ic('gear')}<span>اللغة</span><small>العربية</small></button>
  <button data-act="logout" class="red">${ic('logout')}<span>تسجيل الخروج</span></button>
 </div></div></div>${tabs('profile')}`};
ACT.lang=()=>toast('التطبيق يدعم العربي والإنجليزي');
ACT.logout=()=>{S.user.phone='';save();go('login',{},{root:true})};
V.notifs=()=>{const h=`${topbar('الإشعارات')}<div class="scroll pad">${S.notifs.map(n=>`<div class="ntf rv ${n.read?'':'unread'}"><i>${ic('bell')}</i><div><b>${esc(n.t)}</b><p>${esc(n.b)}</p><small>${ago(n.at)}</small></div></div>`).join('')||'<div class="empty sm"><h3>لا توجد إشعارات</h3></div>'}</div>`;S.notifs.forEach(n=>n.read=true);save();return h};
