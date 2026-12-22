/* I&N demo — seed data (أسعار وبيانات تجريبية) */
const IMG=n=>'img/ph/'+n+'.jpg';
const CATS=[{id:'grill',n:'المشاوي',e:'🔥'},{id:'rice',n:'المندي والأرز',e:'🍚'},{id:'omani',n:'أطباق عمانية',e:'🇴🇲'},{id:'family',n:'وجبات العائلة',e:'👨‍👩‍👧'},{id:'sides',n:'المقبلات',e:'🥗'},{id:'drinks',n:'المشروبات',e:'🥤'}];
const CUTS=['قطع كبيرة','مكعبات للمرق','مفروم','شرائح','ستيك','كامل بدون تقطيع'];
const COOK=[{id:'none',n:'بدون طبخ',fee:0},{id:'grill',n:'مشوي على الفحم',fee:1.000},{id:'mandi',n:'مندي بالأرز',fee:1.500},{id:'madhbi',n:'مضبي على الحجر',fee:1.200}];
const AREAS=['الخوض','العذيبة','بوشر','السيب','القرم','الموالح','الغبرة','مطرح'];
function seed(){
 const now=Date.now(),H=3600e3;
 S={
  v:1,
  settings:{name:'I&N',sub:'مطعم وملحمة',city:'مسقط',branch:'فرع الخوض',phone:'+968 9000 0000',delivery:0.800,freeOver:15,vat:5,open:'12:00 م',close:'1:00 ص',busy:false,cookToday:true},
  user:{name:'',phone:'',points:240,addr:{area:'الخوض',street:'شارع السلطان قابوس، بناية 14',note:'بجانب المسجد'}},
  menu:[
   {id:'m1',cat:'grill',name:'مشاوي مشكلة',desc:'كباب لحم، شيش طاووق، أوصال غنم، مع الخبز والسلطة',price:3.900,img:'mixed_grill',pop:1,avail:true,sold:142},
   {id:'m2',cat:'grill',name:'ريش غنم مشوية',desc:'ريش غنم عماني متبلة ومشوية على الفحم، 6 قطع',price:4.800,img:'chop_grilled',pop:1,avail:true,sold:98},
   {id:'m3',cat:'grill',name:'كباب لحم ودجاج',desc:'أسياخ كباب غنم ودجاج مشوية على الفحم',price:2.800,img:'skewers',avail:true,sold:120},
   {id:'m4',cat:'grill',name:'كباب كوبيدة وطاووق',desc:'كوبيدة لحم وشيش طاووق مع الزعفران والمخلل',price:3.200,img:'kebab_plate',avail:true,sold:76},
   {id:'m5',cat:'omani',name:'مشكاك عماني',desc:'أسياخ لحم متبلة على الطريقة العمانية مع صوص التمر الهندي',price:2.200,img:'fire',pop:1,avail:true,sold:131},
   {id:'m6',cat:'omani',name:'شوا عماني',desc:'لحم غنم متبل بالبهارات العمانية ومطبوخ في التنور ساعات طويلة',price:5.200,img:'grill_fire',avail:true,sold:64},
   {id:'m7',cat:'rice',name:'مندي لحم غنم',desc:'موزة غنم طرية فوق أرز المندي المدخن بالبهارات',price:4.500,img:'kabsa',pop:1,avail:true,sold:155},
   {id:'m8',cat:'rice',name:'صينية مندي مشكل',desc:'لحم غنم ودجاج مع أرز بالزعفران والمكسرات، تكفي 4',price:11.500,img:'mandi',avail:true,sold:41},
   {id:'m9',cat:'family',name:'سفرة العائلة',desc:'مشاوي مشكلة مع مقبلات وحمص ومتبل وخبز، تكفي 4 إلى 5',price:12.900,img:'feast',pop:1,avail:true,sold:37},
   {id:'m10',cat:'sides',name:'حمص بالطحينة',desc:'حمص ناعم بزيت الزيتون',price:0.800,img:'',e:'🥣',avail:true,sold:88},
   {id:'m11',cat:'sides',name:'سلطة عربية',desc:'خيار وطماطم وبقدونس وليمون',price:0.700,img:'',e:'🥗',avail:true,sold:70},
   {id:'m12',cat:'sides',name:'بطاطس مقلية',desc:'مقرمشة مع الصوص',price:0.600,img:'',e:'🍟',avail:true,sold:93},
   {id:'m13',cat:'drinks',name:'لبن عيران',desc:'بارد',price:0.400,img:'',e:'🥛',avail:true,sold:60},
   {id:'m14',cat:'drinks',name:'عصير ليمون بالنعناع',desc:'طازج',price:0.900,img:'',e:'🍋',avail:true,sold:66},
   {id:'m15',cat:'drinks',name:'كرك',desc:'شاي بالحليب والهيل',price:0.300,img:'',e:'☕',avail:true,sold:110}
  ],
  meat:[
   {id:'b1',name:'لحم غنم عماني',desc:'ذبح يومي من مزارع محلية، طازج غير مجمد',ppk:5.800,img:'cuts',stock:38,min:10,avail:true,tag:'ذبح اليوم',cuts:[0,1,2,3],cook:true,sold:212},
   {id:'b2',name:'ريش غنم',desc:'ريش طرية مناسبة للشوي',ppk:6.900,img:'chops_raw',stock:12.5,min:6,avail:true,tag:'الأكثر طلباً',cuts:[3,5],cook:true,sold:118},
   {id:'b3',name:'لحم عجل',desc:'لحم عجل طازج قليل الدهن',ppk:4.200,img:'display',stock:44,min:12,avail:true,cuts:[0,1,2,3,4],cook:true,sold:160},
   {id:'b4',name:'ريب آي عجل',desc:'ستيك ريب آي معتّق بعناية',ppk:9.500,img:'ribeye',stock:7,min:5,avail:true,tag:'فاخر',cuts:[4,5],cook:true,sold:44},
   {id:'b5',name:'لحم مفروم طازج',desc:'يُفرم أمامك حسب نسبة الدهن التي تختارها',ppk:3.600,img:'minced',stock:21,min:8,avail:true,cuts:[2],cook:false,sold:190},
   {id:'b6',name:'دجاج طازج كامل',desc:'دجاج محلي طازج، نظيف وجاهز',ppk:2.100,img:'chicken',stock:5.5,min:8,avail:true,cuts:[0,5],cook:true,sold:132}
  ],
  sacr:[{id:'s1',name:'ذبيحة غنم عماني',sizes:[{n:'صغيرة',w:'10–12 كجم',p:68},{n:'وسط',w:'13–15 كجم',p:82},{n:'كبيرة',w:'16–19 كجم',p:98}]},
        {id:'s2',name:'نصف ذبيحة',sizes:[{n:'نصف وسط',w:'6–7 كجم',p:43},{n:'نصف كبيرة',w:'8–9 كجم',p:51}]}],
  orders:[],bookings:[],notifs:[],cart:[],stockLog:[],
  offers:[{id:'o1',t:'عرض الويكند',s:'سفرة العائلة + 4 مشروبات',p:'11.900',img:'feast'},{id:'o2',t:'من الملحمة لسفرتك',s:'اشترِ اللحم ونشويه لك في المطعم',p:'من 1.000',img:'butcher'},{id:'o3',t:'ذبائح الولائم',s:'تقطيع وتغليف مجاني مع التوصيل',p:'من 43.000',img:'ribeye'}],
  drivers:['سالم البلوشي','خالد الحارثي','يوسف المعمري'],
  staff:[{n:'أحمد',r:'مدير الفرع'},{n:'راشد',r:'مسؤول الملحمة'},{n:'محمد',r:'الكاشير'}]
 };
 // demo history
 const mk=(no,min,type,status,items,name,area,pay)=>{const o={id:uid(),no,at:now-min*60e3,type,status,items,name,phone:'+968 9'+(1000000+no*7919%8999999),area,pay,notes:'',driver:status==='way'||status==='done'?S.drivers[no%3]:'',hist:[{s:'new',at:now-min*60e3}]};calc(o);S.orders.push(o)};
 mk(1041,7,'delivery','new',[{k:'menu',id:'m7',q:2},{k:'menu',id:'m12',q:1}],'سعيد الهنائي','العذيبة','cash');
 mk(1040,18,'pickup','prep',[{k:'meat',id:'b1',w:2,cut:1,cook:'none',pack:'vac',q:1},{k:'meat',id:'b5',w:1,cut:2,cook:'none',pack:'reg',q:1}],'مريم الرواحي','الخوض','card');
 mk(1039,35,'delivery','way',[{k:'menu',id:'m9',q:1},{k:'menu',id:'m14',q:4}],'عبدالله الكندي','بوشر','card');
 mk(1038,52,'dine','ready',[{k:'meat',id:'b2',w:1.5,cut:3,cook:'grill',pack:'reg',q:1},{k:'menu',id:'m11',q:2}],'طاولة 6','—','cash');
 for(let i=0;i<9;i++)mk(1029+i,90+i*95,['delivery','pickup','dine'][i%3],'done',[{k:'menu',id:['m1','m5','m7','m2','m4'][i%5],q:1+i%3},{k:'meat',id:['b1','b3','b6'][i%3],w:1+i%2,cut:0,cook:'none',pack:'reg',q:1}],['ناصر','فاطمة','هلال','شيخة','بدر','منى','حمد','عائشة','زايد'][i]+' '+['السيابي','البوسعيدي','الشكيلي','الحبسي'][i%4],AREAS[i%8],i%2?'card':'cash');
 S.bookings=[{id:uid(),name:'هلال الشكيلي',phone:'+968 9123 4567',date:now+20*H,time:'8:30 م',ppl:6,area:'جلسة عائلية',status:'new'},{id:uid(),name:'منى الحبسي',phone:'+968 9876 1234',date:now+44*H,time:'9:00 م',ppl:4,area:'جلسة عربية VIP',status:'ok'}];
 S.notifs=[{id:uid(),t:'أهلاً بك في I&N 👋',b:'استخدم كود INN10 وخذ خصم 10% على أول طلب',at:now-3*H,read:false},{id:uid(),t:'ذبح اليوم وصل',b:'لحم غنم عماني طازج متوفر الآن في الملحمة',at:now-6*H,read:false}];
 S.stockLog=[{at:now-5*H,t:'in',n:'استلام 3 ذبائح غنم عماني',w:42},{at:now-5*H,t:'in',n:'استلام لحم عجل',w:50},{at:now-2*H,t:'out',n:'هالك تقطيع وعظم',w:3.5}];
}
function item(it){return it.k==='menu'?S.menu.find(m=>m.id===it.id):it.k==='meat'?S.meat.find(m=>m.id===it.id):null}
function lineTotal(it){
 if(it.k==='menu'){const m=item(it);return (m?m.price:0)*it.q}
 if(it.k==='meat'){const m=item(it);const c=COOK.find(x=>x.id===it.cook)||COOK[0];return ((m?m.ppk:0)*it.w+c.fee*it.w+(it.pack==='vac'?0.300:0))*it.q}
 if(it.k==='sacr'){return it.p*it.q+(it.cook&&it.cook!=='none'?12:0)}
 return 0}
function lineName(it){if(it.k==='sacr')return it.name+' ('+it.size+')';const m=item(it);return m?m.name:'—'}
function lineDesc(it){
 if(it.k==='menu')return '×'+it.q;
 if(it.k==='meat'){const c=COOK.find(x=>x.id===it.cook);return kg(it.w)+' · '+CUTS[it.cut]+(it.pack==='vac'?' · فاكيوم':'')+(c&&c.id!=='none'?' · 🔥 '+c.n:'')+(it.q>1?' · ×'+it.q:'')}
 if(it.k==='sacr')return it.cut+' · '+it.day+(it.cook&&it.cook!=='none'?' · طبخ في المطعم':'');return ''}
function calc(o){o.sub=o.items.reduce((s,i)=>s+lineTotal(i),0);o.disc=o.code==='INN10'?o.sub*.1:0;o.fee=o.type==='delivery'&&o.sub<S.settings.freeOver?S.settings.delivery:0;o.vat=(o.sub-o.disc)*S.settings.vat/100;o.total=o.sub-o.disc+o.fee+o.vat;return o}
const ST={new:{n:'طلب جديد',c:'s-new'},prep:{n:'قيد التحضير',c:'s-prep'},ready:{n:'جاهز',c:'s-ready'},way:{n:'في الطريق',c:'s-way'},done:{n:'تم التسليم',c:'s-done'},cancel:{n:'ملغي',c:'s-cancel'}};
const TYPE={delivery:{n:'توصيل',i:'truck'},pickup:{n:'استلام من الفرع',i:'store'},dine:{n:'في المطعم',i:'chair'}};
const hasMeat=o=>o.items.some(i=>i.k!=='menu');
function nextStatus(o){const f=o.type==='delivery'?['new','prep','ready','way','done']:['new','prep','ready','done'];const i=f.indexOf(o.status);return i>=0&&i<f.length-1?f[i+1]:null}
function flow(o){return o.type==='delivery'?['new','prep','ready','way','done']:['new','prep','ready','done']}
function notify(t,b){S.notifs.unshift({id:uid(),t,b,at:Date.now(),read:false})}
