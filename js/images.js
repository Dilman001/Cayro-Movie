/* Real images: TMDB (if an API key is saved in Admin > Settings) else Wikipedia/Wikimedia. Lazy, cached, with gradient fallback. */
(()=>{
const KEY='img2',DAY=864e5,mem=new Set();let ST={};try{ST=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch{}},tmdb=()=>{try{return JSON.parse(localStorage.getItem('tmdb'))||''}catch{return''}};
const un=s=>String(s).replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g,m=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"}[m]));
const fj=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.json()};
const ok=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(1);i.onerror=()=>r(0);i.src=u});
const big=(u,w)=>u.replace(/\/(\d+)px-/,`/${w}px-`);
async function wiki(ts,re){for(const t of ts){try{const d=await fj('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(t.replace(/ /g,'_')));if(d.type!='standard'||!d.thumbnail)continue;if(re&&!re.test((d.description||'')+' '+(d.extract||'').slice(0,240)))continue;return d.thumbnail.source}catch{}}return''}
async function tm(k,it,key){const ty=k=='m'?'movie':k=='s'?'tv':'person',y=k=='m'?'&year='+it.y:k=='s'?'&first_air_date_year='+it.y:'';
 const d=await fj(`https://api.themoviedb.org/3/search/${ty}?api_key=${encodeURIComponent(key)}&query=${encodeURIComponent(un(it.t||it.n||''))}${y}`),r=d.results&&d.results[0],I='https://image.tmdb.org/t/p/';
 if(!r)return{};return k=='p'?{p:r.profile_path&&I+'w342'+r.profile_path}:{p:r.poster_path&&I+'w342'+r.poster_path,b:r.backdrop_path&&I+'w1280'+r.backdrop_path}}
const lim=(()=>{let n=0;const q=[];const next=()=>{while(n<4&&q.length){n++;const[f,res,rej]=q.shift();f().then(res,rej).finally(()=>{n--;next()})}};return f=>new Promise((res,rej)=>{q.push([f,res,rej]);next()})})();
const okU=u=>typeof u=='string'&&/^(https?:\/\/|[\w][\w.\/%-]*$)/i.test(u)&&!/["'()\s\\]/.test(u);
const own=(k,id,ck)=>{const mp=(window.IMGMAP||{})[ck];let it=null;if(!mp)it=k=='m'?MOVIES.find(x=>x.id==id):k=='s'?SERIES.find(x=>x.id==id):null;const p=mp?mp.p:it&&it.poster,b=mp?mp.b:it&&it.backdrop;return okU(p)||okU(b)?{p:okU(p)?p:'',b:okU(b)?b:'',t:Date.now()}:null};
const run=new Map();
function find(k,id){const ck=k+':'+id,c=ST[ck],ow=own(k,id,ck);if(ow)return Promise.resolve(ow);if(c&&(c.p||c.b||Date.now()-c.t<DAY/24))return Promise.resolve(c);if(run.has(ck))return run.get(ck);
 const pr=lim(async()=>{let r={},key=tmdb(),n;
  if(k=='p')n=un(decodeURIComponent(id));
  const it=k=='m'?MOVIES.find(x=>x.id==id):k=='s'?SERIES.find(x=>x.id==id):{n};
  if(!it)return{t:Date.now()};
  if(key)try{r=await tm(k,it,key)}catch{}
  if(!r.p){const t=un(it.t||n),p=k=='p'?(typeof PEOPLE!='undefined'&&PEOPLE[n]&&PEOPLE[n][2]=='d'?'director':'actor'):'';
   r.p=await wiki(k=='m'?[`${t} (${it.y} film)`,`${t} (film)`,t]:k=='s'?[`${t} (TV series)`,`${t} (${it.y} TV series)`,t]:[n,`${n} (${p})`],k=='m'?/film/i:k=='s'?/series|television/i:null)}
  r.t=Date.now();ST[ck]=r;save();return r}).finally(()=>run.delete(ck));run.set(ck,pr);return pr}
function parse(el){const a=el.dataset.im.split(':'),b=a[0]=='b';return{b,k:b?a[1]:a[0],id:a.slice(b?2:1).join(':')}}
const cands=(r,b)=>(b?[r.b,r.p&&big(r.p,960),r.p]:[r.p&&big(r.p,500),r.p]).filter(Boolean);
function put(el,u,b){el.style.backgroundImage=`url("${u}")`;el.style.backgroundSize='cover';el.style.backgroundPosition=b?'center 25%':'center top';el.dataset.src=/\/w1280\//.test(u)?'bd':'po';el.classList.add('im');el.dataset.done=1}
function sync(el){const{b,k,id}=parse(el),r=ST[k+':'+id];if(!r)return 0;const u=cands(r,b).find(x=>mem.has(x));if(u){put(el,u,b);return 1}return 0}
async function show(el){const{b,k,id}=parse(el);let r;try{r=await find(k,id)}catch{return}
 for(const u of cands(r,b)){if(mem.has(u)||await ok(u)){mem.add(u);if(el.isConnected)put(el,u,b);return}}}
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);show(e.target)}}),{rootMargin:'300px'}):null;
const hydrate=()=>document.querySelectorAll('[data-im]:not([data-done])').forEach(el=>{if(!sync(el))io?io.observe(el):show(el)});
window.hydrateImages=hydrate;
const start=()=>{hydrate();new MutationObserver(hydrate).observe(document.body,{childList:true,subtree:true})};
document.readyState=='loading'?document.addEventListener('DOMContentLoaded',start):start();
})();
