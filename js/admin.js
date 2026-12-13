/* Frontend-only admin demo. All changes live in this browser's localStorage and are applied by js/overlay.js. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),L=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const adS=id=>{try{return(JSON.parse(localStorage.getItem('adstat'))||{})[id]||{}}catch{return{}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const O=window.ADMIN,sv=()=>S('adm',O),cap=s=>s[0].toUpperCase()+s.slice(1),page=document.body.dataset.adm;
document.documentElement.dataset.theme=L('theme',matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');
const log=a=>S('adm_log',[{a,at:Date.now()},...L('adm_log',[])].slice(0,15));
const flash=m=>{sessionStorage.setItem('fl',m);location.reload()};
const toast=m=>{const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=m;document.body.append(e);setTimeout(()=>e.remove(),2400)};
const ask=(msg,ok)=>{const d=$('#fd');d.innerHTML=`<div class="fm"><p>${esc(msg)}</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn p" id="ok">Confirm</button><button class="btn" id="no">Cancel</button></div></div>`;d.showModal();$('#no').onclick=()=>d.close();$('#ok').onclick=()=>{d.close();ok()}};
const list=s=>String(s||'').split(',').map(x=>x.trim()).filter(Boolean);
const nextId=a=>Math.max(0,...a.map(x=>x.id))+1;
const natCodes=()=>[...new Set(Object.values(PEOPLE).map(p=>p[0]))];
const store=n=>O[n]||(O[n]={add:[],ed:{},del:[]});
const patch=(n,k,o)=>{const s=store(n),i=s.add.findIndex(x=>(x.id??x.name)==k);if(i>=0)Object.assign(s.add[i],o);else s.ed[k]=Object.assign(s.ed[k]||{},o)};
const colors=[['k1','Poster colour A','color'],['k2','Poster colour B','color']];
const ENT={
 movies:{label:'movie',st:'movies',key:'id',list:()=>MOVIES,cols:[['Title',x=>x.t],['Year',x=>x.y],['Rating',x=>x.r],['Genre',x=>cap(x.g)],['Winter',x=>x.w?'Yes':'']],
  fields:[['t','Title','text','required maxlength=80'],['y','Release year','number','required min=1888 max=2100'],['r','Rating (0–10)','number','required min=0 max=10 step=0.1'],['g','Genre','select',GENRES],['c','Country code (e.g. US)','text','required maxlength=3'],['d','Duration (minutes)','number','required min=1 max=600'],['dir','Director','text','maxlength=60'],['cast','Cast (comma separated)','text'],['s','Synopsis','area'],['v','Video sources (licensed or your own): one per line, either a URL or 720p|URL','area'],['sub','Subtitles: one per line, English|URL to a .vtt file','area'],...colors,['w','Winter collection','check'],['_p','Poster image (preview only, not saved)','file'],['_b','Backdrop image (preview only, not saved)','file']],
  get:m=>({...m,k1:m.k[0],k2:m.k[1],dir:m.dir||DETAILS[m.id]?.dir||'',cast:(m.cast||DETAILS[m.id]?.cast||[]).join(', ')}),
  build:(v,o)=>({id:o?.id,t:v.t.trim(),y:+v.y,r:+v.r,g:v.g,c:v.c.toUpperCase(),d:+v.d,w:v.w?1:0,k:[v.k1,v.k2],s:v.s.trim(),v:v.v.trim(),sub:v.sub.trim(),dir:v.dir.trim(),cast:list(v.cast)}),blank:{g:'drama',y:new Date().getFullYear(),r:7,d:110,k1:'#4c1d95',k2:'#0ea5e9'}},
 series:{label:'series',st:'series',key:'id',list:()=>SERIES,cols:[['Title',x=>x.t],['Year',x=>x.y],['Rating',x=>x.r],['Seasons',x=>x.n.length],['Episodes',x=>x.n.reduce((a,b)=>a+b,0)]],
  fields:[['t','Title','text','required maxlength=80'],['y','First aired (year)','number','required min=1900 max=2100'],['r','Rating (0–10)','number','required min=0 max=10 step=0.1'],['g','Genre','select',GENRES],['c','Country code','text','required maxlength=3'],['d','Episode length (min)','number','required min=1 max=300'],['n','Episodes per season (e.g. 10,8,8)','text','required pattern="[0-9, ]+"'],['cr','Created by','text'],['cast','Cast (comma separated)','text'],['s','Synopsis','area'],...colors],
  get:x=>({...x,k1:x.k[0],k2:x.k[1],n:x.n.join(', '),cast:x.cast.join(', ')}),
  build:(v,o)=>({id:o?.id,t:v.t.trim(),y:+v.y,r:+v.r,g:v.g,c:v.c.toUpperCase(),d:+v.d,n:list(v.n).map(Number).filter(n=>n>0),cr:v.cr.trim(),cast:list(v.cast),k:[v.k1,v.k2],s:v.s.trim()}),blank:{g:'drama',y:new Date().getFullYear(),r:7,d:45,k1:'#0f172a',k2:'#64748b',n:'8'}},
 ads:{label:'advertisement',arr:1,key:'id',list:()=>O.ads||ADS_BASE.map(a=>({...a})),cols:[['Campaign',x=>x.title],['Placement',x=>({top:'Top strip',home:'Homepage banner',winter:'Winter banner',between:'Between rows',details:'Details page box',watch:'Video pre-roll'}[x.place]||x.place)],['Views',x=>adS(x.id).i||0],['Clicks',x=>adS(x.id).c||0],['CTR',x=>{const t=adS(x.id);return t.i?(t.c/t.i*100).toFixed(1)+'%':'—'}],['Dates',x=>(x.start||'…')+' → '+(x.end||'…')],['Status',x=>x.on?'Live':'Off']],
  fields:[['title','Campaign title','text','required maxlength=70'],['text','Description','area'],['cta','Button label','text','required maxlength=30'],['link','Button link (page or https URL)','text','required'],['place','Placement','select',[['top','Top strip (home, movies, series)'],['home','Homepage banner'],['winter','Winter homepage banner (winter mode only)'],['between','Between rows (homepage)'],['details','Details page box'],['watch','Video pre-roll (skippable)']]],['start','Start date','date'],['end','End date','date'],['on','Campaign enabled','check'],['img','Banner image URL (https://…, optional)','text'],['_i','Banner image upload (preview only, not saved)','file']],
  get:x=>x,build:(v,o)=>({id:o?.id,title:v.title.trim(),text:v.text.trim(),cta:v.cta.trim(),link:v.link.trim(),place:v.place,img:(v.img||'').trim(),start:v.start,end:v.end,on:v.on?1:0}),blank:{place:'home',on:1,link:'movies.html'}},
};
for(const [k,kind,lab] of [['actors','a','actor'],['directors','d','director']])ENT[k]={label:lab,st:'people',key:'name',list:()=>Object.entries(PEOPLE).filter(([,v])=>v[2]==kind).map(([name,v])=>({name,nat:v[0],born:v[1]||''})),cols:[['Name',x=>x.name],['Nationality',x=>x.nat],['Born',x=>x.born||'—']],
 fields:[['name','Full name','text','required maxlength=60'],['nat','Nationality','select',natCodes()],['born','Birth year','number','min=1850 max=2100'],['_p','Portrait (preview only, not saved)','file']],get:x=>x,build:(v)=>({name:v.name.trim(),nat:v.nat,born:v.born?+v.born:null,kind}),blank:{nat:'US'}};
const fld=(f,v)=>{const[n,l,ty,o]=f;
 if(ty=='area')return`<label class="fld">${l}<textarea name="${n}" rows="3" maxlength="1000">${esc(v)}</textarea></label>`;
 if(ty=='check')return`<label class="fld row"><input type="checkbox" name="${n}"${v?' checked':''}> ${l}</label>`;
 if(ty=='select')return`<label class="fld">${l}<select class="sel" name="${n}" style="height:42px">${o.map(x=>{const[a,b]=Array.isArray(x)?x:[x,cap(x)];return`<option value="${esc(a)}"${a==v?' selected':''}>${esc(b)}</option>`}).join('')}</select></label>`;
 if(ty=='file')return`<label class="fld">${l}<input type="file" accept="image/*" data-pv="${n}"><img class="prev" id="pv_${n}" alt="" hidden></label>`;
 return`<label class="fld">${l}<input name="${n}" type="${ty}" value="${esc(v)}" ${o||''}></label>`};
function save(n,e,item,old){
 if(e.arr){O.ads=O.ads||ADS_BASE.map(a=>({...a}));if(old)O.ads=O.ads.map(a=>a.id==old.id?item:a);else O.ads.push(item);return}
 const s=store(e.st),k=item[e.key];
 if(!old)s.add.push(item);else{const i=s.add.findIndex(x=>x[e.key]==k);if(i>=0)s.add[i]=item;else s.ed[k]=item}}
function remove(e,k){
 if(e.arr){O.ads=(O.ads||ADS_BASE).filter(a=>a.id!=k);return}
 const s=store(e.st),i=s.add.findIndex(x=>x[e.key]==k);if(i>=0)s.add.splice(i,1);else{s.del.push(isNaN(k)||e.key=='name'?k:+k);delete s.ed[k]}}
function form(n,old){
 const e=ENT[n],v=old?e.get(old):{...e.blank},d=$('#fd');
 d.innerHTML=`<form class="fm" id="ff"><h2>${old?'Edit':'Add'} ${e.label}</h2>${e.fields.map(f=>fld(f,v[f[0]]??'')).join('')}<div style="display:flex;gap:10px;margin-top:12px"><button class="btn p" type="submit">Save ${e.label}</button><button class="btn" type="button" id="no">Cancel</button></div></form>`;
 d.showModal();$('#no').onclick=()=>d.close();
 if(old&&e.key=='name'){const i=$('[name=name]');i.readOnly=true}
 d.querySelectorAll('[data-pv]').forEach(i=>i.onchange=()=>{const f=i.files[0],p=$('#pv_'+i.dataset.pv);if(!f)return;const r=new FileReader();r.onload=()=>{p.src=r.result;p.hidden=false};r.readAsDataURL(f)});
 $('#ff').onsubmit=ev=>{ev.preventDefault();const fd=new FormData(ev.target),val={};e.fields.forEach(f=>{if(f[2]!='file')val[f[0]]=f[2]=='check'?fd.get(f[0])=='on':fd.get(f[0])??''});
  const item=e.build(val,old);
  if(e.key=='id'&&!old)item.id=nextId(e.list());
  if(e.key=='name'&&!old&&e.list().some(x=>x.name.toLowerCase()==item.name.toLowerCase())||(e.key=='name'&&!old&&PEOPLE[item.name])){toast('That name already exists.');return}
  if(n=='ads'){if(/^\s*(javascript|data|vbscript):/i.test(item.link)){toast('That link type is not allowed.');return}if(item.start&&item.end&&item.end<item.start){toast('End date must be after the start date.');return}}
  save(n,e,item,old);sv();log(`${old?'Edited':'Added'} ${e.label}: ${item.t||item.title||item.name}`);flash(`${cap(e.label)} saved`)}}
function crud(n){
 const e=ENT[n];let q='';
 $('#ct').innerHTML=`<h1>${cap(n=='ads'?'advertisements':n)}</h1><p class="sub">Changes are saved in this browser and appear on the public site immediately.</p><div class="tool"><input type="search" id="q" placeholder="Filter" aria-label="Filter"><button class="btn p" id="add">Add ${e.label}</button></div><div class="wx"><table class="tb"><thead><tr>${e.cols.map(c=>`<th>${c[0]}</th>`).join('')}<th></th></tr></thead><tbody id="tb"></tbody></table></div><p class="empty" id="em" hidden>Nothing here yet. Add the first ${e.label}.</p>`;
 const draw=()=>{const rows=e.list().filter(x=>JSON.stringify(Object.values(x)).toLowerCase().includes(q));$('#em').hidden=rows.length>0;
  $('#tb').innerHTML=rows.map(x=>`<tr>${e.cols.map(c=>`<td>${esc(c[1](x))}</td>`).join('')}<td style="white-space:nowrap;text-align:end"><button class="btn s" data-e="${esc(x[e.key])}">Edit</button> <button class="btn s d" data-x="${esc(x[e.key])}">Delete</button></td></tr>`).join('');
  document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>form(n,e.list().find(x=>String(x[e.key])==b.dataset.e)));
  document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>ask(`Delete this ${e.label}?${e.key=='name'?' If they are still credited on a title, a basic listing stays.':''}`,()=>{remove(e,b.dataset.x);sv();log(`Deleted ${e.label} ${b.dataset.x}`);flash(`${cap(e.label)} deleted`)}))};
 $('#q').oninput=ev=>{q=ev.target.value.toLowerCase();draw()};$('#add').onclick=()=>form(n);draw()}
function dash(){
 const wl=L('wl',[]),fav=L('fav',[]),by={};[...MOVIES,...SERIES].forEach(x=>by[x.g]=(by[x.g]||0)+1);
 const gs=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,8),mx=gs[0]?.[1]||1,bk=[['Under 6',0,6],['6–7',6,7],['7–8',7,8],['8–9',8,9],['9+',9,11]].map(([l,a,b])=>[l,MOVIES.filter(m=>m.r>=a&&m.r<b).length]),bm=Math.max(1,...bk.map(x=>x[1]));
 const st=[['Movies',MOVIES.length],['Series',SERIES.length],['Actors',Object.values(PEOPLE).filter(p=>p[2]=='a').length],['Directors',Object.values(PEOPLE).filter(p=>p[2]=='d').length],['Demo profiles (this browser)',L('prof',null)?1:0],['Watchlist items',wl.length],['Favorites',fav.length],['Live campaigns',ADS.filter(a=>a.on).length]];
 const bars=a=>a.map(([l,c])=>`<div class="bar"><span>${esc(cap(l))}</span><i style="width:${Math.max(4,c/(a===gs?mx:bm)*100)}%"></i><b>${c}</b></div>`).join('');
 const top=[...MOVIES].sort((a,b)=>b.r-a.r).slice(0,5),lg=L('adm_log',[]);
 $('#ct').innerHTML=`<h1>Overview</h1><p class="sub">Figures come from the sample data plus your changes in this browser. There are no real users or servers.</p><div class="stats">${st.map(([l,v])=>`<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('')}</div><div class="two" style="margin-top:20px"><div class="box"><h2 style="margin-top:0">Titles by genre</h2>${bars(gs)}</div><div class="box"><h2 style="margin-top:0">Movie ratings</h2>${bars(bk)}</div></div><div class="two"><div class="box"><h2 style="margin-top:0">Highest rated</h2>${top.map(m=>`<p>★ ${m.r} &nbsp;${esc(m.t)}</p>`).join('')}</div><div class="box"><h2 style="margin-top:0">Recent activity</h2>${lg.length?lg.map(x=>`<p>${esc(x.a)}<br><small style="color:var(--mt)">${new Date(x.at).toLocaleString()}</small></p>`).join(''):'<p style="color:var(--mt)">No admin activity yet.</p>'}</div></div>`}
function seasonal(){
 const mode=L('season','auto');
 $('#ct').innerHTML=`<h1>Seasonal settings</h1><p class="sub">Control the Christmas and winter experience on the public site.</p><label class="fld">Appearance mode<select class="sel" id="sm" style="height:42px">${[['auto','Automatic (winter in Dec–Jan)'],['normal','Normal appearance'],['wint','Winter / Christmas appearance']].map(([a,b])=>`<option value="${a}"${a==mode?' selected':''}>${b}</option>`).join('')}</select></label><label class="fld row"><input type="checkbox" id="sn"${L('snow',true)?' checked':''}> Snow animation</label><h2>Winter collection</h2><p class="sub">Highlighted titles appear in the Winter Collection row and the winter hero.</p><div class="chips">${MOVIES.map(m=>`<button class="chip${m.w?' on':''}" data-w="${m.id}" aria-pressed="${!!m.w}">${esc(m.t)}</button>`).join('')}</div><h2>Winter banner</h2><p class="sub">Edit the banner in <a href="advertisements.html" style="text-decoration:underline">Advertisements</a> using the placement “Winter homepage banner”.</p>`;
 $('#sm').onchange=e=>{S('season',e.target.value);log('Seasonal mode: '+e.target.value);toast('Saved')};$('#sn').onchange=e=>{S('snow',e.target.checked);toast('Saved')};
 document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);patch('movies',+b.dataset.w,{w:on?1:0});sv();log(`Winter collection: ${b.textContent} ${on?'added':'removed'}`);toast('Saved')})}
function settings(){
 $('#ct').innerHTML=`<h1>Settings</h1><p class="sub">Everything is stored in this browser only.</p><div class="tool"><button class="btn" id="ex">Export my data (JSON)</button><button class="btn d" id="rs">Reset admin changes</button></div><h2>Real images</h2><p class="prose" style="margin-bottom:12px">Posters and portraits load from Wikipedia by default. For higher-quality posters and wide backdrops, add a free TMDB API key (v3).</p><label class="fld">TMDB API key (optional)<input id="tk" value="${esc(L('tmdb',''))}" autocomplete="off" maxlength="32"></label><button class="btn" id="tks">Save key</button><h2>Reset</h2><p class="prose">Reset removes titles, people and campaigns you added or edited here. Watchlist, favorites and profile are kept; clear those from the public Profile page.</p>`;
 $('#tks').onclick=()=>{const v=$('#tk').value.trim();if(v&&!/^[a-f0-9]{32}$/i.test(v)){toast('A TMDB v3 key has 32 letters and numbers.');return}S('tmdb',v);localStorage.removeItem('img2');toast(v?'Key saved. Images refresh on next load.':'Key removed.')};
 $('#ex').onclick=()=>{const o={};['adm','adm_log','wl','fav','prof','prog','msgs','rmd','lang','theme','season','snow'].forEach(k=>{const v=L(k,undefined);if(v!==undefined)o[k]=v});const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:'application/json'}));a.download='cyaro-demo-data.json';a.click()};
 $('#rs').onclick=()=>ask('Discard all admin changes and return to the sample data?',()=>{localStorage.removeItem('adm');localStorage.removeItem('adm_log');flash('Admin changes reset')})}
const NAV=[['index','Overview'],['movies','Movies'],['series','Series'],['actors','Actors'],['directors','Directors'],['advertisements','Advertisements'],['seasonal-settings','Seasonal'],['settings','Settings']];
$('#sh').innerHTML=`<aside class="side"><a class="logo" href="../index.html" style="margin-bottom:2px">CYARO MOVIE</a><small>Admin demo · frontend only</small>${NAV.map(([h,l])=>`<a class="n${h==page?' on':''}" href="${h}.html">${l}</a>`).join('')}<a class="n" href="../index.html">← Back to site</a></aside><main class="adm" id="ct"></main>`;
({index:dash,movies:()=>crud('movies'),series:()=>crud('series'),actors:()=>crud('actors'),directors:()=>crud('directors'),advertisements:()=>crud('ads'),'seasonal-settings':seasonal,settings})[page]();
const fl=sessionStorage.getItem('fl');if(fl){sessionStorage.removeItem('fl');toast(fl)}
})();
