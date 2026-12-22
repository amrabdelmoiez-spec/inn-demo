/* I&N demo — boot */
(function(){
 S=load();if(!S||S.v!==1){seed();save()}
 const ph=$('#phone');
 ph.insertAdjacentHTML('beforeend',`<div id="switch"><span class="pill"></span><button data-m="c" class="on">📱 تطبيق العميل</button><button data-m="a">🖥 لوحة الإدارة</button><span class="dot"></span></div><canvas id="fx"></canvas>`);
 $$('#switch button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
 M.nav.c=[{v:'splash',p:{}}];M.nav.a=[{v:'aLogin',p:{}}];
 const q=new URLSearchParams(location.search);if(q.get('app')==='admin')M.mode='a';
 render('f');setTimeout(updSwitch,80);window.addEventListener('resize',updSwitch);
 window.addEventListener('storage',e=>{if(e.key===KEY){S=load()||S;rerender()}});
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
