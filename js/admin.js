/* I&N demo — management app */
function anav(a){const t=[['aDash','الرئيسية','grid'],['aOrders','الطلبات','list'],['aStock','الملحمة','knife'],['aMenu','المنيو','menu'],['aMore','المزيد','gear']];
 const n=S.orders.filter(o=>o.status==='new').length;
 return `<nav class="tabbar dark">${t.map(x=>`<button data-act="tab" data-v="${x[0]}" class="${a===x[0]?'on':''}">${ic(x[2])}<span>${x[1]}</span>${x[0]==='aOrders'&&n?`<i class="badge">${n}</i>`:''}</button>`).join('')}</nav>`}
function ahead(t,sub,right=''){return `<header class="ahead"><div><small>${sub||esc(S.settings.branch)}</small><h1>${t}</h1></div>${right}</header>`}
function atop(t,right=''){return `<header class="top dark"><button class="ib" data-act="back">${ic('back')}</button><h2>${t}</h2>${right||'<span class="ib ghost"></span>'}</header>`}

V.aLogin=()=>`<div class="alogin"><div class="ph kb" style="background-image:url(${IMG('butcher')})"></div><div class="al-sh"></div><div class="al-c"><img src="img/logo.png" alt=""><h2>لوحة إدارة المطعم والملحمة</h2><p>للمدير والكاشير ومسؤول الملحمة</p>
 <label class="fld dk"><span>اسم المستخدم</span><input value="manager@inn.om"></label><label class="fld dk"><span>كلمة المرور</span><input type="password" value="demo1234"></label>
 <div class="roles">${S.staff.map((s,i)=>`<button class="${(M.role||0)===i?'on':''}" data-act="role" data-i="${i}"><b>${s.n}</b><small>${s.r}</small></button>`).join('')}</div>
 <button class="btn gold big" data-act="aIn">دخول</button></div></div>`;
ACT.role=d=>{M.role=+d.i;rerender()};
ACT.aIn=()=>{go('aDash',{},{root:true});toast('أهلاً '+S.staff[M.role||0].n,'ok')};

/* ---------- dashboard ---------- */
function dayStats(){const t0=new Date();t0.setHours(0,0,0,0);const td=S.orders.filter(o=>o.at>=+t0-86400e3*0&&o.status!=='cancel');
 let rest=0,meat=0;S.orders.filter(o=>o.status!=='cancel').forEach(o=>o.items.forEach(i=>{const v=lineTotal(i);if(i.k==='menu')rest+=v;else meat+=v}));
 return {n:S.orders.length,sales:S.orders.filter(o=>o.status!=='cancel').reduce((s,o)=>s+o.total,0),rest,meat,live:S.orders.filter(o=>!['done','cancel'].includes(o.status)).length,today:td.length}}
V.aDash=()=>{const st=dayStats();const low=S.meat.filter(m=>m.stock<m.min);const newO=S.orders.filter(o=>o.status==='new');
 const week=[118,142,131,156,149,171,Math.round(st.sales)];const mx=Math.max(...week);const dn=[...Array(7)].map((_,i)=>DAYS[new Date(Date.now()-(6-i)*86400e3).getDay()].replace('ال',''));
 const top=[...S.menu].sort((a,b)=>b.sold-a.sold).slice(0,4);const pr=st.rest/(st.rest+st.meat||1)*100;
 return `<div class="scroll adm has-tabs">${ahead('لوحة التحكم',(new Date().getHours()<12?'صباح الخير، ':'مساء الخير، ')+S.staff[M.role||0].n,`<button class="ib dk" data-act="tab" data-v="aOrders">${ic('bell')}${newO.length?`<i class="badge">${newO.length}</i>`:''}</button>`)}
 <div class="pad">
  ${newO.length?`<div class="alert-new rv" data-act="tab" data-v="aOrders"><span class="pulse"></span><b>${newO.length} طلب جديد بانتظار القبول</b>${ic('chev')}</div>`:''}
  <div class="kpis">
   <div class="kpi big rv"><small>مبيعات اليوم</small><b><span data-count="${st.sales.toFixed(3)}" data-dec="3">0</span> <i>ر.ع</i></b><span class="up">▲ 12% عن أمس</span><svg class="spark" viewBox="0 0 100 30"><polyline fill="none" stroke="#e9c97a" stroke-width="2" points="${week.map((v,i)=>i*16.6+','+(28-v/mx*24)).join(' ')}"/></svg></div>
   <div class="kpi rv"><small>الطلبات</small><b data-count="${st.n}">0</b></div><div class="kpi rv"><small>قيد التنفيذ</small><b data-count="${st.live}">0</b></div>
   <div class="kpi rv"><small>متوسط الطلب</small><b>${(st.sales/(st.n||1)).toFixed(3)}</b></div><div class="kpi rv"><small>حجوزات</small><b>${S.bookings.filter(b=>b.status!=='cancel').length}</b></div>
  </div>
  <div class="card rv"><div class="card-h"><b>المطعم مقابل الملحمة</b></div><div class="donut-row"><svg viewBox="0 0 42 42" class="donut"><circle cx="21" cy="21" r="15.9" fill="none" stroke="#c99a3e" stroke-width="6"/><circle cx="21" cy="21" r="15.9" fill="none" stroke="#8c1d2c" stroke-width="6" stroke-dasharray="${pr} ${100-pr}" stroke-dashoffset="25"/></svg>
   <div class="lgd"><div><i class="r"></i>المطعم<b>${omr(st.rest)}</b></div><div><i class="g"></i>الملحمة<b>${omr(st.meat)}</b></div></div></div></div>
  <div class="card rv"><div class="card-h"><b>مبيعات آخر 7 أيام</b><small>ر.ع</small></div><div class="bars">${week.map((v,i)=>`<div><span style="--h:${v/mx*100}%"><em>${v}</em></span><small>${dn[i]}</small></div>`).join('')}</div></div>
  ${low.length?`<div class="card warn rv" data-act="tab" data-v="aStock"><div class="card-h"><b>⚠️ مخزون الملحمة قرب يخلص</b></div>${low.map(m=>`<div class="li"><span>${esc(m.name)}</span><b>${kg(m.stock)}</b></div>`).join('')}</div>`:''}
  <div class="card rv"><div class="card-h"><b>الأكثر مبيعاً</b></div>${top.map((m,i)=>`<div class="topi"><span class="rk">${i+1}</span>${ph(m.img,'ti-img')}<div><b>${esc(m.name)}</b><small>${m.sold} طلب</small></div><em>${omr(m.price)}</em></div>`).join('')}</div>
 </div></div>${anav('aDash')}`};

/* ---------- orders ---------- */
V.aOrders=p=>{const f=p.f||'live';const L={live:'الحالية',new:'جديد',prep:'تحضير',ready:'جاهز',way:'في الطريق',done:'مكتملة'};
 const list=S.orders.filter(o=>f==='live'?!['done','cancel'].includes(o.status):o.status===f);
 return `<div class="scroll adm has-tabs">${ahead('الطلبات',S.orders.length+' طلب')}
 <div class="cats dk sticky">${Object.entries(L).map(([k,n])=>`<button class="${f===k?'on':''}" data-act="af" data-f="${k}">${n}${k!=='live'&&k!=='done'?` <i>${S.orders.filter(o=>o.status===k).length}</i>`:''}</button>`).join('')}</div>
 <div class="pad">${list.length?list.map(o=>aOrderCard(o)).join(''):`<div class="empty sm dk"><h3>لا توجد طلبات هنا</h3><p class="muted">ابعت طلب من «تطبيق العميل» وهيظهر هنا فوراً</p></div>`}</div></div>${anav('aOrders')}`};
function aOrderCard(o){const nx=nextStatus(o);return `<div class="aoc rv ${o.status==='new'?'fresh':''}"><div class="aoc-h" data-act="go" data-v="aOrder" data-id="${o.id}"><div><b>#${o.no}</b> <span class="st ${ST[o.status].c}">${ST[o.status].n}</span></div><small>${ago(o.at)}</small></div>
 <div class="aoc-m" data-act="go" data-v="aOrder" data-id="${o.id}"><span class="tp">${ic(TYPE[o.type].i)} ${TYPE[o.type].n}</span>${hasMeat(o)?`<span class="tp m">${ic('knife')} ملحمة</span>`:''}${o.items.some(i=>i.cook&&i.cook!=='none')?`<span class="tp f">${ic('fire')} طبخ</span>`:''}<p>${esc(o.name)} · ${esc(o.area)}</p><small>${o.items.map(i=>esc(lineName(i))+(i.k==='meat'?' ('+kg(i.w)+')':i.k==='menu'?' ×'+i.q:'')).join('، ')}</small></div>
 <div class="aoc-f"><em>${omr(o.total)}</em>${o.status==='new'?`<button class="btn small line dk" data-act="aRej" data-id="${o.id}">رفض</button>`:''}${nx?`<button class="btn small gold" data-act="aNext" data-id="${o.id}">${o.status==='new'?'قبول الطلب':'← '+ST[nx].n}</button>`:''}</div></div>`}
ACT.af=d=>go('aOrders',{f:d.f},{replace:true});
function setStatus(o,s){o.status=s;o.hist.push({s,at:Date.now()});if(s==='way'&&!o.driver)o.driver=S.drivers[o.no%3];
 if(o.mine){const msg={prep:'المطبخ بدأ يجهز طلبك',ready:o.type==='pickup'?'طلبك جاهز للاستلام من الفرع':'طلبك جاهز',way:'طلبك في الطريق مع '+o.driver,done:'تم تسليم طلبك، بالهنا والعافية',cancel:'نعتذر، تم إلغاء الطلب'}[s];if(msg)notify('طلب #'+o.no,msg)}save()}
ACT.aNext=d=>{const o=S.orders.find(x=>x.id===d.id);const nx=nextStatus(o);if(!nx)return;if(nx==='way'&&!o.driver){driverSheet(o);return}setStatus(o,nx);rerender();toast('طلب '+o.no+': '+ST[nx].n,'ok')};
ACT.aRej=d=>{const o=S.orders.find(x=>x.id===d.id);setStatus(o,'cancel');rerender();toast('تم رفض الطلب')};
function driverSheet(o){sheet(`<h3>اختار السائق للطلب #${o.no}</h3>${S.drivers.map(n=>`<button class="drv" data-act="aDrv" data-id="${o.id}" data-n="${n}">${ic('truck')}<span>${n}</span><small>متاح</small></button>`).join('')}`,'dk')}
ACT.aDrv=d=>{const o=S.orders.find(x=>x.id===d.id);if(!o||o.status!=='ready')return;o.driver=d.n;setStatus(o,'way');closeSheet();rerender();toast('الطلب مع '+d.n,'ok')};
V.aOrder=p=>{const o=S.orders.find(x=>x.id===p.id);if(!o)return atop('الطلب');const f=flow(o),idx=f.indexOf(o.status),nx=nextStatus(o);
 const meatItems=o.items.filter(i=>i.k!=='menu'),menuItems=o.items.filter(i=>i.k==='menu');
 return `${atop('طلب #'+o.no,`<button class="ib" data-act="aPrint" data-id="${o.id}">${ic('print')}</button>`)}<div class="scroll adm pad has-bar">
 <div class="card"><div class="card-h"><span class="st ${ST[o.status].c}">${ST[o.status].n}</span><small>${dt(o.at)} · ${tm(o.at)}</small></div>
  <div class="aflow">${f.map((s,i)=>`<div class="${i<=idx?'on':''}"><i></i><small>${ST[s].n}</small></div>`).join('')}</div>
  <div class="li"><span>${ic('user')} ${esc(o.name)}</span><b dir="ltr">${esc(o.phone)}</b></div><div class="li"><span>${ic(TYPE[o.type].i)} ${TYPE[o.type].n}</span><b>${esc(o.area)}</b></div><div class="li"><span>${ic('cash')} الدفع</span><b>${o.pay==='cash'?'كاش':o.pay==='card'?'بطاقة':'إلكتروني'}</b></div>${o.driver?`<div class="li"><span>${ic('truck')} السائق</span><b>${esc(o.driver)}</b></div>`:''}</div>
 ${meatItems.length?`<div class="card ticket t-meat"><div class="card-h"><b>${ic('knife')} تذكرة الملحمة</b></div>${meatItems.map(i=>`<div class="tk"><b>${esc(lineName(i))}</b><span>${esc(lineDesc(i))}</span>${i.note?`<small>📝 ${esc(i.note)}</small>`:''}</div>`).join('')}</div>`:''}
 ${menuItems.length||o.items.some(i=>i.cook&&i.cook!=='none')?`<div class="card ticket t-kitchen"><div class="card-h"><b>${ic('fire')} تذكرة المطبخ</b></div>${menuItems.map(i=>`<div class="tk"><b>${esc(lineName(i))}</b><span>×${i.q}</span></div>`).join('')}${o.items.filter(i=>i.k!=='menu'&&i.cook&&i.cook!=='none').map(i=>`<div class="tk"><b>طبخ: ${esc(lineName(i))}</b><span>${i.k==='meat'?kg(i.w)+' · '+(COOK.find(c=>c.id===i.cook)||{}).n:'مندي للوليمة'}</span></div>`).join('')}</div>`:''}
 <div class="card"><div class="li"><span>المجموع</span><b>${omr(o.sub)}</b></div>${o.disc?`<div class="li"><span>خصم</span><b>- ${omr(o.disc)}</b></div>`:''}<div class="li"><span>التوصيل</span><b>${omr(o.fee)}</b></div><div class="li"><span>الضريبة ${S.settings.vat}%</span><b>${omr(o.vat)}</b></div><div class="li tot"><span>الإجمالي</span><b>${omr(o.total)}</b></div></div>
 </div>${nx||o.status==='new'?`<div class="buybar dk">${o.status==='new'?`<button class="btn line dk" data-act="aRej" data-id="${o.id}">رفض</button>`:''}${nx?`<button class="btn gold grow" data-act="aNext" data-id="${o.id}">${o.status==='new'?'قبول وبدء التحضير':'تحويل إلى: '+ST[nx].n}</button>`:''}</div>`:''}`};
ACT.aPrint=d=>{const o=S.orders.find(x=>x.id===d.id);$('#print').innerHTML=`<div class="pt"><img src="img/logo.png"><h2>${esc(S.settings.name)} · ${esc(S.settings.sub)}</h2><p>${esc(S.settings.branch)} · ${esc(S.settings.phone)}</p><hr><h3>طلب #${o.no} · ${TYPE[o.type].n}</h3><p>${dt(o.at)} ${tm(o.at)} · ${esc(o.name)}</p><table>${o.items.map(i=>`<tr><td>${esc(lineName(i))}<br><small>${esc(lineDesc(i))}</small></td><td>${omr(lineTotal(i))}</td></tr>`).join('')}</table><hr><p>الضريبة: ${omr(o.vat)}</p><h3>الإجمالي: ${omr(o.total)}</h3><p>شكراً لزيارتكم</p></div>`;
 try{if(window.AndroidBridge&&AndroidBridge.print)AndroidBridge.print();else window.print()}catch(e){toast('الطباعة متاحة من المتصفح أو الطابعة المتصلة')}};

/* ---------- butcher stock ---------- */
V.aStock=()=>{const tot=S.meat.reduce((s,m)=>s+m.stock,0);const val=S.meat.reduce((s,m)=>s+m.stock*m.ppk,0);
 return `<div class="scroll adm has-tabs">${ahead('مخزون الملحمة','بالكيلو، ويتخصم تلقائياً مع كل طلب',`<button class="ib dk" data-act="stockIn">${ic('plus')}</button>`)}
 <div class="pad"><div class="kpis two"><div class="kpi rv"><small>إجمالي المخزون</small><b>${tot.toFixed(1)} <i>كجم</i></b></div><div class="kpi rv"><small>قيمة المخزون</small><b>${val.toFixed(0)} <i>ر.ع</i></b></div></div>
 ${S.meat.map(m=>{const pc=Math.min(100,m.stock/(m.min*4)*100);return `<div class="stk rv ${m.stock<m.min?'low':''}">${ph(m.img,'sk-img')}<div class="sk-b"><div class="sk-t"><b>${esc(m.name)}</b><span>${omr(m.ppk)}/كجم</span></div><div class="bar"><i style="width:${pc}%"></i></div><div class="sk-t"><small>${kg(m.stock)} متوفر${m.stock<m.min?' · أقل من الحد ('+m.min+')':''}</small><label class="sw"><input type="checkbox" ${m.avail?'checked':''} data-chg="mAvail" data-id="${m.id}"><i></i></label></div>
  <div class="sk-a"><button data-act="adj" data-id="${m.id}" data-n="-1">− 1 كجم</button><button data-act="adj" data-id="${m.id}" data-n="5">+ 5 كجم</button><button data-act="price" data-id="${m.id}" data-k="meat">${ic('edit')} السعر</button></div></div></div>`}).join('')}
 <div class="card rv"><div class="card-h"><b>حركة المخزون اليوم</b></div>${S.stockLog.slice(0,8).map(l=>`<div class="li"><span>${l.t==='in'?'🟢':'🔴'} ${esc(l.n)}<small>${tm(l.at)}</small></span><b>${l.t==='in'?'+':'−'}${kg(l.w)}</b></div>`).join('')}</div></div></div>${anav('aStock')}`};
ACT.mAvail=(d,el)=>{const m=S.meat.find(x=>x.id===d.id);m.avail=el.checked;save();toast(m.name+(m.avail?' متاح للعملاء':' مخفي من التطبيق'))};
ACT.adj=d=>{const m=S.meat.find(x=>x.id===d.id);m.stock=Math.max(0,+(m.stock+(+d.n)).toFixed(2));S.stockLog.unshift({at:Date.now(),t:+d.n>0?'in':'out',n:(+d.n>0?'إضافة ':'خصم ')+m.name,w:Math.abs(+d.n)});save();rerender()};
ACT.stockIn=()=>sheet(`<h3>استلام ذبائح / لحوم</h3><label class="fld dk"><span>الصنف</span><select id="siM">${S.meat.map(m=>`<option value="${m.id}">${m.name}</option>`).join('')}</select></label><label class="fld dk"><span>الوزن (كجم)</span><input id="siW" type="number" value="25" inputmode="decimal"></label><label class="fld dk"><span>المورد</span><input id="siS" value="مزرعة الباطنة"></label><button class="btn gold big" data-act="stockSave">تسجيل الاستلام</button>`,'dk');
ACT.stockSave=()=>{const m=S.meat.find(x=>x.id===$('#siM').value);const w=+$('#siW').value||0;m.stock=+(m.stock+w).toFixed(2);S.stockLog.unshift({at:Date.now(),t:'in',n:'استلام '+m.name+' من '+$('#siS').value,w});save();closeSheet();rerender();toast('تمت إضافة '+kg(w),'ok')};
ACT.price=d=>{const m=(d.k==='meat'?S.meat:S.menu).find(x=>x.id===d.id);const v=d.k==='meat'?m.ppk:m.price;
 sheet(`<h3>تعديل سعر ${esc(m.name)}</h3><label class="fld dk"><span>السعر بالريال العماني${d.k==='meat'?' للكيلو':''}</span><input id="pv" type="number" step="0.050" value="${v.toFixed(3)}" inputmode="decimal"></label><button class="btn gold big" data-act="priceSave" data-id="${m.id}" data-k="${d.k}">حفظ</button><p class="muted small c">السعر الجديد بيظهر في تطبيق العميل على طول</p>`,'dk')};
ACT.priceSave=d=>{const m=(d.k==='meat'?S.meat:S.menu).find(x=>x.id===d.id);const v=+$('#pv').value;if(v>0){if(d.k==='meat')m.ppk=v;else m.price=v}save();closeSheet();rerender();toast('تم تحديث السعر','ok')};

/* ---------- menu management ---------- */
V.aMenu=()=>`<div class="scroll adm has-tabs">${ahead('المنيو',S.menu.length+' صنف',`<button class="ib dk" data-act="newDish">${ic('plus')}</button>`)}<div class="pad">
 ${CATS.map(c=>{const l=S.menu.filter(m=>m.cat===c.id);return l.length?`<div class="mcat rv"><h4>${c.e} ${c.n}</h4>${l.map(m=>`<div class="mrow ${m.avail?'':'off'}">${m.img?ph(m.img,'mr-img'):`<div class="ph mr-img emo">${m.e}</div>`}<div><b>${esc(m.name)}</b><small>${omr(m.price)} · ${m.sold} مبيعات</small></div><button class="ib sm" data-act="price" data-id="${m.id}" data-k="menu">${ic('edit')}</button><label class="sw"><input type="checkbox" ${m.avail?'checked':''} data-chg="dAvail" data-id="${m.id}"><i></i></label></div>`).join('')}</div>`:''}).join('')}</div></div>${anav('aMenu')}`;
ACT.dAvail=(d,el)=>{const m=S.menu.find(x=>x.id===d.id);m.avail=el.checked;save();el.closest('.mrow').classList.toggle('off',!m.avail);toast(m.name+(m.avail?' متاح':' غير متوفر الآن'))};
ACT.newDish=()=>sheet(`<h3>إضافة صنف جديد</h3><label class="fld dk"><span>اسم الصنف</span><input id="ndN" value="مضبي دجاج"></label><label class="fld dk"><span>القسم</span><select id="ndC">${CATS.map(c=>`<option value="${c.id}">${c.n}</option>`).join('')}</select></label><label class="fld dk"><span>السعر (ر.ع)</span><input id="ndP" type="number" value="2.900"></label><div class="upl">${ic('plus')} إضافة صورة الصنف</div><button class="btn gold big" data-act="ndSave">حفظ وإظهار للعملاء</button>`,'dk');
ACT.ndSave=()=>{S.menu.push({id:'m'+uid(),cat:$('#ndC').value,name:$('#ndN').value||'صنف جديد',desc:'صنف جديد من مطبخ I&N',price:+$('#ndP').value||1,img:'',e:'🍽',avail:true,sold:0});save();closeSheet();rerender();toast('الصنف ظهر في تطبيق العميل ✓','ok')};

/* ---------- more ---------- */
V.aMore=()=>`<div class="scroll adm has-tabs">${ahead('المزيد')}<div class="pad"><div class="tiles">
 ${[['aBook','الحجوزات','chair',S.bookings.filter(b=>b.status==='new').length],['aPush','العروض والإشعارات','bell',0],['aReports','التقارير','chart',0],['aSettings','الإعدادات','gear',0],['aStaff','الموظفين والسائقين','user',0],['aLogin','تسجيل الخروج','logout',0]].map(t=>`<button class="tile rv" data-act="${t[0]==='aLogin'?'tab':'go'}" data-v="${t[0]}">${ic(t[2])}<b>${t[1]}</b>${t[3]?`<i class="badge">${t[3]}</i>`:''}</button>`).join('')}
 </div></div></div>${anav('aMore')}`;
V.aBook=()=>`${atop('الحجوزات')}<div class="scroll adm pad">${S.bookings.map(b=>`<div class="aoc rv ${b.status==='new'?'fresh':''}"><div class="aoc-h"><b>${esc(b.name)}</b><span class="st ${b.status==='ok'?'s-ready':b.status==='cancel'?'s-cancel':'s-new'}">${b.status==='ok'?'مؤكد':b.status==='cancel'?'ملغي':'بانتظار التأكيد'}</span></div><div class="aoc-m"><p>${dt(b.date)} · ${b.time} · ${b.ppl} أشخاص</p><small>${esc(b.area)} · <span dir="ltr">${esc(b.phone)}</span></small></div>${b.status==='new'?`<div class="aoc-f"><button class="btn small line dk" data-act="bkS" data-id="${b.id}" data-s="cancel">اعتذار</button><button class="btn small gold" data-act="bkS" data-id="${b.id}" data-s="ok">تأكيد الحجز</button></div>`:''}</div>`).join('')}</div>`;
ACT.bkS=d=>{const b=S.bookings.find(x=>x.id===d.id);b.status=d.s;if(b.mine)notify('حجز الطاولة',d.s==='ok'?'تم تأكيد حجزك '+b.time+'، بانتظارك':'نعتذر، الوقت المطلوب غير متاح');save();rerender();toast(d.s==='ok'?'تم تأكيد الحجز وإشعار العميل':'تم إرسال الاعتذار')};
V.aPush=()=>`${atop('العروض والإشعارات')}<div class="scroll adm pad"><div class="card"><div class="card-h"><b>إرسال إشعار لكل العملاء</b></div><label class="fld dk"><span>العنوان</span><input id="puT" value="عرض الخميس 🔥"></label><label class="fld dk"><span>النص</span><input id="puB" value="خصم 20% على المشاوي المشكلة الليلة"></label><button class="btn gold big" data-act="push">إرسال الإشعار</button></div>
 <div class="card"><div class="card-h"><b>العروض الظاهرة في الرئيسية</b></div>${S.offers.map(o=>`<div class="mrow">${ph(o.img,'mr-img')}<div><b>${esc(o.t)}</b><small>${esc(o.s)}</small></div></div>`).join('')}</div></div>`;
ACT.push=()=>{notify($('#puT').value,$('#puB').value);save();toast('وصل الإشعار لتطبيق العميل ✓','ok')};
V.aReports=()=>{const st=dayStats();const byType=Object.keys(TYPE).map(k=>({k,n:S.orders.filter(o=>o.type===k).length}));const mt=[...S.meat].sort((a,b)=>b.sold-a.sold);
 return `${atop('التقارير')}<div class="scroll adm pad"><div class="seg3 dk">${['اليوم','الأسبوع','الشهر'].map((x,i)=>`<button class="${(M.rp||0)===i?'on':''}" data-act="rp" data-i="${i}">${x}</button>`).join('')}</div>
 <div class="kpis two"><div class="kpi"><small>صافي المبيعات</small><b>${(st.sales*[1,6.2,27][M.rp||0]).toFixed(3)}</b></div><div class="kpi"><small>الضريبة المحصلة</small><b>${(S.orders.reduce((s,o)=>s+o.vat,0)*[1,6.2,27][M.rp||0]).toFixed(3)}</b></div></div>
 <div class="card"><div class="card-h"><b>حسب طريقة الطلب</b></div>${byType.map(x=>`<div class="hb"><span>${TYPE[x.k].n}</span><i style="width:${x.n/S.orders.length*100}%"></i><b>${x.n}</b></div>`).join('')}</div>
 <div class="card"><div class="card-h"><b>مبيعات الملحمة بالكيلو</b></div>${mt.map(m=>`<div class="hb"><span>${esc(m.name)}</span><i class="g" style="width:${m.sold/mt[0].sold*100}%"></i><b>${m.sold}</b></div>`).join('')}</div>
 <button class="btn line dk big" data-act="exp">${ic('print')} تصدير PDF / Excel</button></div>`};
ACT.rp=d=>{M.rp=+d.i;rerender()};ACT.exp=()=>toast('في النسخة الكاملة بيتصدر التقرير PDF و Excel');
V.aSettings=()=>`${atop('الإعدادات')}<div class="scroll adm pad"><div class="card">
 <label class="fld dk"><span>رسوم التوصيل (ر.ع)</span><input id="stD" type="number" value="${S.settings.delivery.toFixed(3)}"></label>
 <label class="fld dk"><span>توصيل مجاني للطلبات فوق (ر.ع)</span><input id="stF" type="number" value="${S.settings.freeOver}"></label>
 <label class="fld dk"><span>ساعات العمل</span><input id="stH" value="${S.settings.open} – ${S.settings.close}"></label>
 <div class="li"><span>خدمة «اطبخه لي» مفعّلة</span><label class="sw"><input type="checkbox" ${S.settings.cookToday?'checked':''} id="stC"><i></i></label></div>
 <div class="li"><span>إيقاف استقبال الطلبات مؤقتاً (زحمة)</span><label class="sw"><input type="checkbox" ${S.settings.busy?'checked':''} id="stB"><i></i></label></div>
 <button class="btn gold big" data-act="stSave">حفظ</button></div>
 <button class="btn line dk big" data-act="reset">إعادة الديمو للبداية</button></div>`;
ACT.stSave=()=>{S.settings.delivery=+$('#stD').value||0;S.settings.freeOver=+$('#stF').value||0;S.settings.cookToday=$('#stC').checked;S.settings.busy=$('#stB').checked;save();toast('تم الحفظ','ok')};
ACT.reset=()=>{seed();save();M.nav.c=[{v:'splash',p:{}}];M.nav.a=[{v:'aDash',p:{}}];render('');toast('رجع الديمو للبداية')};
V.aStaff=()=>`${atop('الموظفين والسائقين')}<div class="scroll adm pad"><div class="card"><div class="card-h"><b>الموظفين والصلاحيات</b></div>${S.staff.map(s=>`<div class="li"><span>${ic('user')} ${s.n}</span><b>${s.r}</b></div>`).join('')}</div><div class="card"><div class="card-h"><b>السائقين</b></div>${S.drivers.map(n=>`<div class="li"><span>${ic('truck')} ${n}</span><b class="g">متاح</b></div>`).join('')}</div></div>`;
