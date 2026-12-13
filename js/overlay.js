/* Applies admin-made changes (localStorage key "adm") on top of the sample data. Frontend demo only. */
(()=>{
let O;try{O=JSON.parse(localStorage.getItem('adm'))}catch{}O=O&&typeof O=='object'?O:{};
window.ADMIN=O;
const adm=!!window.ADMIN_PAGE,E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cl=o=>{if(adm)return o;const r={};for(const k in o){const v=o[k];r[k]=typeof v=='string'?E(v):Array.isArray(v)?v.map(x=>typeof x=='string'?E(x):x):v}return r};
const ap=(arr,e)=>{const o=O[e];if(!o)return;for(let i=arr.length-1;i>=0;i--){const k=arr[i].id;if((o.del||[]).includes(k))arr.splice(i,1);else if(o.ed&&o.ed[k])Object.assign(arr[i],cl(o.ed[k]))}(o.add||[]).forEach(x=>arr.push(cl(x)))};
ap(MOVIES,'movies');ap(SERIES,'series');
const po=O.people;
if(po){(po.del||[]).forEach(n=>delete PEOPLE[n]);Object.entries(po.ed||{}).forEach(([n,p])=>{if(PEOPLE[n])PEOPLE[n]=[p.nat,p.born||null,p.kind]});(po.add||[]).forEach(p=>{PEOPLE[adm?p.name:E(p.name)]=[adm?p.nat:E(p.nat),p.born||null,p.kind]})}
const need=(n,k,c)=>{if(n&&!PEOPLE[n])PEOPLE[n]=[I18N.en['n_'+c]?c:'US',null,k]};
MOVIES.forEach(m=>{const d=DETAILS[m.id]||(DETAILS[m.id]={dir:'—',cast:[]});if(m.dir)d.dir=m.dir;if(m.cast)d.cast=m.cast;if(d.dir!='—')need(d.dir,'d',m.c);d.cast.forEach(n=>need(n,'a',m.c))});
SERIES.forEach(s=>s.cast.forEach(n=>need(n,'a',s.c)));
window.ADS_BASE=[{id:1,title:'Your next favourite premiere',text:"Early access to this season's biggest releases.",cta:'Explore the lineup',link:'movies.html',start:'',end:'',on:1,place:'home',tk:['adT','adD','adB']},{id:2,title:'Winter nights, golden lights',text:'Our Christmas and winter collection is open.',cta:'Explore collection',link:'#winter',start:'',end:'',on:1,place:'winter',tk:['xT','xD','xB']},{id:3,title:'Your brand here',text:'Reach movie fans in English, Arabic and Kurdish.',cta:'Advertise',link:'contact.html',start:'',end:'',on:1,place:'top',tk:['tpT','tpD','tpB']},{id:4,title:'Partner spot',text:'A banner between content rows, ideal for cinemas, snacks and local brands.',cta:'Book this spot',link:'contact.html',start:'',end:'',on:1,place:'between',tk:['btT','btD','btB']},{id:5,title:'Cinema partner',text:'Tickets and offers next to the titles people are reading about.',cta:'Contact us',link:'contact.html',start:'',end:'',on:1,place:'details',tk:['dtT','dtD','dtB']},{id:6,title:'Support CYARO MOVIE',text:'This short sponsor message keeps the site free.',cta:'Learn more',link:'contact.html',start:'',end:'',on:1,place:'watch',tk:['wtT','wtD','wtB']}];
window.ADS=(O.ads||window.ADS_BASE).map(a=>{a=cl({...a});if(/^\s*(javascript|data|vbscript):/i.test(a.link||''))a.link='#';return a});
})();
/* Accent colour themes (all pages) */
window.ACC=[['auto','#8b5cf6','#3b82f6'],['violet','#8b5cf6','#3b82f6'],['blue','#2563eb','#06b6d4'],['emerald','#059669','#0ea5e9'],['rose','#e11d48','#a855f7'],['amber','#d97706','#b91c1c'],['crimson','#dc2626','#ea580c'],['teal','#0d9488','#6366f1']];
window.applyAccent=()=>{let a;try{a=JSON.parse(localStorage.getItem('accent'))}catch{}a=a||'auto';const h=document.documentElement,c=/^#[0-9a-f]{6}$/i.test(a);h.dataset.accent=c?'custom':a;if(c){h.style.setProperty('--ac',a);h.style.setProperty('--ac2','color-mix(in srgb,'+a+' 55%,#0ea5e9)')}else{h.style.removeProperty('--ac');h.style.removeProperty('--ac2')}};
applyAccent();
