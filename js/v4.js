/* v4 (loaded after app.js):
   1) series watchlist, favourites and your own rating
   2) ads: top strip, between rows, details box, skippable video pre-roll, rotation, views/clicks
   3) scroll reveal
   Uses globals from app.js (t, lang, page, L, S, toast, render, scard, SERIES, MOVIES, winter). */
(()=>{
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const q1=(s,r=document)=>r.querySelector(s);
const un=s=>String(s??'').replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g,m=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"}[m]));

/* ---------- 1) series: watchlist, favourites, rating ---------- */
let swl=L('swl',[]),sfav=L('sfav',[]),smyr=L('smyr',{});
const sid=()=>+new URLSearchParams(location.search).get('id');
const label=h=>t(h?'remove':'add');

function syncS(){
 $$('[data-swl]').forEach(b=>{const h=swl.includes(+b.dataset.swl);
  if(b.classList.contains('save')){b.classList.toggle('in',h);b.textContent=h?'✓':'+'}
  else b.textContent=(h?'✓ ':'+ ')+label(h);
  b.setAttribute('aria-label',label(h)+(b.classList.contains('save')?': '+(b.closest('.card')?.querySelector('.cl')?.textContent||''):''))});
 const f=q1('#sfv');if(f){const h=sfav.includes(sid()),k=t(h?'unfav':'fav'),v=h?'♥':'♡';if(f.textContent!==v)f.textContent=v;f.setAttribute('aria-pressed',h);f.setAttribute('aria-label',k);f.title=k}
 const wc=q1('#hd .wc');if(wc){const n=String(wl.length+swl.length);if(wc.textContent!==n)wc.textContent=n;wc.hidden=!(wl.length+swl.length)}
}
function toggleS(id){
 const h=swl.includes(id);swl=h?swl.filter(x=>x!==id):[...swl,id];S('swl',swl);toast(t(h?'removed':'added'));
 page=='watchlist'?render():syncS()}
function seriesCards(){
 $$('.card .poster').forEach(p=>{
  const a=p.querySelector('a.cl[href*="series-details"]');if(!a||p.dataset.v4)return;p.dataset.v4=1;
  const id=+new URL(a.href,location.href).searchParams.get('id'),h=swl.includes(id);
  const b=document.createElement('button');b.className='save'+(h?' in':'');b.dataset.swl=id;b.type='button';b.textContent=h?'✓':'+';
  b.setAttribute('aria-label',label(h)+': '+a.textContent);p.prepend(b);
  if(smyr[id]){const i=document.createElement('i');i.className='mine';i.title=t('your_r');i.textContent='★ '+smyr[id];p.append(i)}})}
function seriesDetails(){
 const pt=q1('#pt');if(!pt||page!='sdetails'||pt.parentNode.dataset.v4)return;
 const box=pt.parentNode;box.dataset.v4=1;const id=sid();
 box.style.cssText='display:flex;gap:10px;flex-wrap:wrap;margin-top:20px';
 const h=swl.includes(id),f=sfav.includes(id);
 box.insertAdjacentHTML('beforeend',`<button class="btn" data-swl="${id}">${h?'✓ ':'+ '}${label(h)}</button><button class="btn ic" id="sfv" aria-pressed="${f}" aria-label="${t(f?'unfav':'fav')}" title="${t(f?'unfav':'fav')}">${f?'♥':'♡'}</button>`);
 const v=smyr[id]||0;
 box.insertAdjacentHTML('beforebegin',`<div class="rm" data-s="1" role="group" aria-label="${t('v4_rates')}"><span class="rml">${t('v4_rates')}</span><span class="rs">${[1,2,3,4,5].map(n=>`<button type="button" data-srate="${n}" aria-label="${n}/5" class="${n<=v?'on':''}" aria-pressed="${n<=v}">★</button>`).join('')}</span><span class="rv2" aria-live="polite">${v?`${t('your_r')}: ${v}/5`:''}</span><button type="button" class="rx" id="srclr"${v?'':' hidden'}>${t('clear_r')}</button></div>`);
 const paint=()=>{const v=smyr[id]||0;$$('[data-srate]').forEach(b=>{const on=+b.dataset.srate<=v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});q1('.rm[data-s] .rv2').textContent=v?`${t('your_r')}: ${v}/5`:'';q1('#srclr').hidden=!v};
 $$('[data-srate]').forEach(b=>b.onclick=()=>{smyr[id]=+b.dataset.srate;S('smyr',smyr);paint();toast(t('rated'))});
 q1('#srclr').onclick=()=>{delete smyr[id];S('smyr',smyr);paint();toast(t('r_cleared'))};
 q1('#sfv').onclick=()=>{sfav=sfav.includes(id)?sfav.filter(x=>x!==id):[...sfav,id];S('sfav',sfav);toast(t(sfav.includes(id)?'fav':'unfav'));syncS()}}
function seriesLists(){
 if(page!='watchlist'&&page!='favorites')return;
 const app=q1('#app');if(!app||q1('[data-v4s]',app))return;
 const ids=page=='watchlist'?swl:sfav,ss=SERIES.filter(s=>ids.includes(s.id));if(!ss.length)return;
 const em=q1('.empty',app);if(em&&(page=='watchlist'?!wl.length:!MOVIES.some(m=>L('fav',[]).includes(m.id))))em.remove();
 const sec=document.createElement('section');sec.dataset.v4s=1;
 sec.innerHTML=`<div class="wrap"><h2>${t('series')}</h2><p class="count">${ss.length} ${t('found')}</p><div class="grid">${ss.map(scard).join('')}</div></div>`;
 app.append(sec)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-swl]');if(!b)return;e.preventDefault();e.stopPropagation();toggleS(+b.dataset.swl)});

/* ---------- 2) ads ---------- */
const today=()=>new Date().toISOString().slice(0,10);
const act=p=>(window.ADS||[]).filter(a=>a.on&&a.place==p&&(!a.start||a.start<=today())&&(!a.end||a.end>=today()));
const imgU=a=>{const u=un(a.img||'').trim();return/^https?:\/\/[^"'()\s\\]+$/i.test(u)?u:''};
const txt=a=>a.tk?[t(a.tk[0]),t(a.tk[1]),t(a.tk[2])]:[a.title,a.text,a.cta];
const lnk=a=>{const l=a.link||'#',x=/^https?:/i.test(un(l));return`href="${l}"${x?' target="_blank" rel="noopener sponsored"':''}`};
const stat=(id,k)=>{const m=L('adstat',{});(m[id]=m[id]||{i:0,c:0})[k]++;S('adstat',m)};
const once=(el,id)=>{if(!el._v)return;el._c=el._c||{};if(el._c[id])return;el._c[id]=1;stat(id,'i')};
const vio='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{e.target._v=e.isIntersecting;if(e.isIntersecting)once(e.target,e.target.dataset.adId)}),{threshold:.5}):null;
const watchVis=el=>{if(vio)vio.observe(el);else{el._v=true;once(el,el.dataset.adId)}};
document.addEventListener('click',e=>{const a=e.target.closest('[data-ad-id] a[href]');if(a)stat(a.closest('[data-ad-id]').dataset.adId,'c')},true);

function inner(a,kind){
 const[ti,tx,cta]=txt(a),L1=lnk(a),bd=`<span class="badge">${t('sponsored')}</span>`;
 return kind=='strip'?`${bd}<b>${ti}</b><span class="adx">${tx}</span><a class="cta" ${L1}>${cta}</a><button class="x" type="button" aria-label="${t('v4_cls')}">✕</button>`
  :`<div>${bd}<h3>${ti}</h3><p>${tx}</p></div><a class="btn p" ${L1}>${cta}</a>`}
function slot(host,place,kind){
 const ads=act(place);if(!ads.length)return;
 let i=Math.floor(Math.random()*ads.length);
 const show=()=>{const a=ads[i%ads.length],u=imgU(a);host.dataset.adId=a.id;host.dataset.l=lang;host.classList.toggle('has-img',!!u);
  u?host.style.setProperty('--adimg',`url("${u}")`):host.style.removeProperty('--adimg');host.innerHTML=inner(a,kind);once(host,a.id)};
 host._show=show;show();watchVis(host);
 if(ads.length>1&&!RM){const tm=setInterval(()=>{if(!host.isConnected){clearInterval(tm);return}if(host.matches(':hover,:focus-within'))return;i++;show()},8000)}}
function topStrip(){
 let gone=0;try{gone=sessionStorage.getItem('adx')}catch{}
 let d=q1('#adtop');
 if(!['home','movies','series'].includes(page)||gone){if(d)d.remove();return}
 if(!d){if(!act('top').length)return;d=document.createElement('aside');d.id='adtop';d.className='adstrip';d.setAttribute('aria-label',t('sponsored'));q1('#hd').after(d);slot(d,'top','strip')}
 else if(d.dataset.l!==lang&&d._show)d._show()}
document.addEventListener('click',e=>{if(e.target.closest('#adtop .x')){try{sessionStorage.setItem('adx','1')}catch{}const d=q1('#adtop');if(d)d.remove()}});
function inlineAd(name,anchor,place){
 if(!anchor||q1(`[data-adx="${name}"]`)||!act(place).length)return;
 const s=document.createElement('section');s.className='adsec';s.dataset.adx=name;s.innerHTML='<div class="wrap"><div class="adcard"></div></div>';
 (name=='details'?anchor.after(s):anchor.before(s));slot(q1('.adcard',s),place,'card')}
function promo(){
 $$('.promo[data-ad-id]:not([data-v4])').forEach(el=>{el.dataset.v4=1;
  const place=winter()?'winter':'home',list=act(place),cur=list.find(a=>a.id==el.dataset.adId);
  const paint=a=>{const u=imgU(a);el.classList.toggle('has-img',!!u);u?el.style.setProperty('--adimg',`url("${u}")`):el.style.removeProperty('--adimg')};
  if(cur)paint(cur);watchVis(el);
  if(list.length>1&&!RM&&!q1('.cd',el)){let i=Math.max(0,list.indexOf(cur));
   const tm=setInterval(()=>{if(!el.isConnected){clearInterval(tm);return}if(el.matches(':hover,:focus-within'))return;
    i=(i+1)%list.length;const a=list[i],[ti,tx,cta]=txt(a),b=q1('a.btn',el);
    el.dataset.adId=a.id;q1('h3',el).innerHTML=ti;q1('p',el).innerHTML=tx;b.innerHTML=cta;b.setAttribute('href',un(a.link||'#'));paint(a);once(el,a.id)},9000)}})}

/* skippable pre-roll before the video starts (watch page) */
function preroll(){
 const vp=q1('#vp');if(!vp||vp.dataset.pre)return;vp.dataset.pre=1;
 const ads=act('watch'),key='pre:'+location.search;if(!ads.length)return;
 try{if(sessionStorage.getItem(key))return}catch{}
 let done=false;
 const run=cb=>{
  const a=ads[Math.floor(Math.random()*ads.length)],[ti,tx,cta]=txt(a),u=imgU(a),o=document.createElement('div');
  o.className='preroll'+(u?' has-img':'');o.dataset.adId=a.id;if(u)o.style.setProperty('--adimg',`url("${u}")`);
  o.innerHTML=`<span class="plb">${t('v4_adlbl')} · ${t('sponsored')}</span><div class="pli"><h3>${ti}</h3><p>${tx}</p><a class="btn p" ${lnk(a)}>${cta}</a></div><button class="pskip" type="button" disabled>${t('v4_wait').replace('{n}',5)}</button>`;
  vp.append(o);o._v=true;once(o,a.id);
  const sk=q1('.pskip',o);let n=0,tm;
  const fin=()=>{clearInterval(tm);o.remove();done=true;try{sessionStorage.setItem(key,'1')}catch{}cb()};
  tm=setInterval(()=>{n++;if(n>=10)return fin();if(n<5)sk.textContent=t('v4_wait').replace('{n}',5-n);else{sk.disabled=false;sk.textContent=t('v4_skip')}},1000);
  sk.onclick=()=>{if(!sk.disabled)fin()};sk.focus({preventScroll:true})};
 vp.addEventListener('click',e=>{
  if(done||e.target.closest('.preroll'))return;
  const b=e.target.closest('#dm,#bg,#pp,video');if(!b)return;
  e.preventDefault();e.stopImmediatePropagation();run(()=>{b.click()})},true);
 vp.addEventListener('keydown',e=>{
  if(done||e.target.closest('.preroll'))return;
  if((e.key==' '||e.key=='k'||e.key=='K')&&(e.target===vp||e.target.tagName=='VIDEO')&&q1('#v')){
   e.preventDefault();e.stopImmediatePropagation();run(()=>{const v=q1('#v');if(v)v.play().catch(()=>{})})}},true)}

/* ---------- 3) scroll reveal ---------- */
const rio='IntersectionObserver' in window&&!RM?new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;rio.unobserve(e.target);const el=e.target;el.classList.add('in');setTimeout(()=>el.classList.remove('rvx','in'),1500)}),{rootMargin:'0px 0px -6% 0px',threshold:.05}):null;
function reveal(){
 if(!rio)return;
 $$('#app section:not([data-rv])').forEach(sec=>{sec.dataset.rv=1;
  if(sec.getBoundingClientRect().top<innerHeight*.92)return;
  sec.classList.add('rvx');
  $$('.row>.card,.grid>.card,.genres>.g',sec).slice(0,12).forEach((c,i)=>c.style.setProperty('--i',i));
  rio.observe(sec)})}

/* ---------- run after every render ---------- */
function enh(){
 seriesCards();seriesDetails();seriesLists();syncS();
 topStrip();
 if(page=='home')inlineAd('between',q1('#cartoons')||q1('#anime'),'between');
 if(page=='details'||page=='sdetails')inlineAd('details',q1('#sim')||q1('#app .infoS')||q1('#app .bd'),'details');
 promo();
 if(page=='watch')preroll();
 reveal()}
let qd=0;const sch=()=>{if(qd)return;qd=requestAnimationFrame(()=>{qd=0;try{enh()}catch(e){console.error('v4',e)}})};
new MutationObserver(sch).observe(document.body,{childList:true,subtree:true});
sch();
})();
