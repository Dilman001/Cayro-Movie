const $=(s,r=document)=>r.querySelector(s);const fr=r=>Number(r).toFixed(1);
const L=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}},S=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
var page0;let lang=L('lang','en'),theme=L('theme',matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'),season=L('season','auto'),snowOn=L('snow',true),wx=L('wx',snowOn&&(innerWidth>=700||((navigator.hardwareConcurrency||4)>=4&&!(navigator.connection&&navigator.connection.saveData)))?'auto':'off'),wl=L('wl',[]);
const page=document.body.dataset.page,t=k=>(I18N[lang]||{})[k]||I18N.en[k]||k;
const plS=n=>n==1&&lang=='en'?'season':t('seasons'),plE=n=>n==1&&lang=='en'?'episode':t('eps');
const winter=()=>season==='wint'||(season==='auto'&&[11,0].includes(new Date().getMonth()));
const grad=m=>`linear-gradient(155deg,${m.k[0]},${m.k[1]})`;
const toast=m=>{document.querySelectorAll('.toast').forEach(x=>x.remove());const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=m;document.body.append(e);setTimeout(()=>e.remove(),2200)};
let myr=L('myr',{});
const escH=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const syncWl=()=>{document.querySelectorAll('[data-wl]').forEach(b=>{const h=wl.includes(+b.dataset.wl);if(b.classList.contains('save')){b.classList.toggle('in',h);b.textContent=h?'✓':'+';{const n=b.closest('.card')?.querySelector('.cl')?.textContent;b.setAttribute('aria-label',t(h?'remove':'add')+(n?': '+n:''))}}else b.textContent=(b.closest('dialog')?'':h?'✓ ':'+ ')+t(h?'remove':'add')});const wc=document.querySelector('#hd .wc');if(wc){wc.textContent=wl.length;wc.hidden=!wl.length}};
const toggleWl=id=>{const h=wl.includes(id);wl=h?wl.filter(x=>x!==id):[...wl,id];S('wl',wl);toast(t(h?'removed':'added'));(page=='watchlist'||(page=='movies'&&window.F&&window.F.wl))?render():syncWl()};
const xm=()=>{const n=new Date(),r=new Date(n.getFullYear(),11,25)-n;return r>0&&r<=45*864e5?r:0};
const GE={action:'💥',animation:'✨',comedy:'😄',drama:'🎭',romance:'💕',scifi:'🚀',thriller:'🕵️',war:'🪖',anime:'🌸',crime:'🚔',fantasy:'🐉',horror:'👻',cartoon:'🎨',adventure:'🧭',mystery:'🔍',family:'👨‍👩‍👧',documentary:'🎥'};
const hasV=x=>!!(x&&x.v&&x.v.length);
const PLAY='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
const card=m=>`<div class="card"><div class="poster" data-im="m:${m.id}" style="background:${grad(m)}"><button class="save${wl.includes(m.id)?' in':''}" data-wl="${m.id}" aria-label="${t(wl.includes(m.id)?'remove':'add')}: ${m.t}">${wl.includes(m.id)?'✓':'+'}</button><i class="rate">★ ${fr(m.r)}</i>${myr[m.id]?`<i class="mine" title="${t('your_r')}">★ ${myr[m.id]}</i>`:''}<a class="cl" href="movie-details.html?id=${m.id}"><span>${m.t}</span></a><a class="pl" href="watch.html?t=m&id=${m.id}" aria-label="${t('ux_play')}: ${escH(m.t)}">${PLAY}</a></div><b class="ct">${m.t}</b><small><i class="gd" aria-hidden="true"></i>${m.y} · ${t(m.g)}</small></div>`;
const srow=(id,title,list)=>`<section id="${id}"><div class="wrap"><h2>${title}</h2><div class="row">${list.map(scard).join('')}</div></div></section>`;
const row=(id,title,list)=>`<section id="${id}"><div class="wrap"><h2>${title}</h2><div class="row">${list.map(card).join('')}</div></div></section>`;
function chrome(){
 const on=h=>location.pathname.endsWith(h)?'on':'',LGO='<option value="ku">کوردی</option><option value="en">English</option><option value="ar">العربية</option>',thI=theme=='dark'?'☀':'☾',wxI={snow:'❄',rain:'🌧',off:'☁'}[wxMode()]||'❄',wxT=wx=='auto'?t('auto'):wx=='snow'?t('snow'):wx=='rain'?t('ux_rain'):t('ux_off');
 $('#hd').innerHTML=`<a class="skip" href="#app">${t('ux_skip')}</a><div class="wrap"><a class="brand" href="index.html" aria-label="CYARO MOVIE"><svg class="bm" viewBox="0 0 32 32" width="36" height="36" aria-hidden="true"><defs><linearGradient id="bgd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--ac)"/><stop offset="1" style="stop-color:var(--ac2)"/></linearGradient></defs><rect width="32" height="32" rx="10" fill="url(#bgd)"/><path d="M12.5 9.5v13l10.5-6.5z" fill="#fff"/></svg><span><b>CYARO</b><small>MOVIE</small></span></a><nav aria-label="Main"><a class="${page=='home'?'on':''}" href="index.html">${t('home')}</a><a class="${page=='movies'&&!/(^|[?&])g=anime/.test(location.search)?'on':''}" href="movies.html">${t('movies')}</a><a class="${page=='series'?'on':''}" href="series.html">${t('series')}</a><a class="${page=='movies'&&/g=anime/.test(location.search)?'on':''}" href="movies.html?g=anime">${t('anime')}</a><div class="nd"><button type="button" class="ndb" aria-haspopup="true">${t('gen_m')} <i>▾</i></button><div class="ndm">${GENRES.map(g=>`<a href="movies.html?g=${g}">${t(g)}</a>`).join('')}</div></div><a class="${on('actors.html')}" href="actors.html">${t('actors')}</a><a class="${on('directors.html')}" href="directors.html">${t('directors')}</a></nav><div class="ctl"><button type="button" class="ib" id="qb" aria-label="${t('search')}" title="${t('search')} ( / )"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button><a class="ib" href="watchlist.html" aria-label="${t('watchlist')}" title="${t('watchlist')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg><i class="wc" ${wl.length?'':'hidden'}>${wl.length}</i></a><a class="ib" href="profile.html" aria-label="${t('prof')}" title="${t('prof')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg></a><span class="dv" aria-hidden="true"></span><div class="lgx" id="lg" role="group" aria-label="${t('lang_l')}">${[['en','EN'],['ar','عربي'],['ku','کوردی']].map(([k,l])=>`<button type="button" class="lgb${lang==k?' on':''}" data-l="${k}" lang="${k=='ku'?'ckb':k}" aria-pressed="${lang==k}">${l}</button>`).join('')}</div><button type="button" class="ib thb" id="th" aria-label="${t('theme_l')}">${thI}</button><button type="button" class="ib" id="mb" aria-expanded="${$('#hd').classList.contains('open')}" aria-haspopup="true" aria-label="${t('set_m')}" title="${t('set_m')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg></button><div class="ctl2" id="c2" role="group" aria-label="${t('set_m')}"><label class="sr2 sm"><span>${t('lang_l')}</span><select class="sel lgs" aria-label="${t('lang_l')}">${LGO}</select></label><div class="sr2 sm"><span>${t('theme_l')}</span><button type="button" class="btn thb" aria-label="${t('theme_l')}">${thI}</button></div><label class="sr2"><span>${t('season')}</span><select class="sel" id="ss"><option value="auto">${t('auto')}</option><option value="normal">${t('normal')}</option><option value="wint">${t('wint')}</option></select></label><div class="sr2 wxr"><span id="wxl">${t('ux_wx')}</span><div class="seg" role="group" aria-labelledby="wxl">${[['auto','✦',t('auto')],['snow','❄',t('snow')],['rain','🌧',t('ux_rain')],['off','✕',t('ux_off')]].map(([k,i,l])=>`<button type="button" class="sg${wx==k?' on':''}" data-w="${k}" aria-pressed="${wx==k}"><span aria-hidden="true">${i}</span>${l}</button>`).join('')}</div></div><div class="sr2"><span>${t('accent')}</span><button type="button" class="btn" id="ac" aria-label="${t('accent')}"><i class="sw1"></i></button></div></div></div></div>`;
 $('#qb').onclick=openQ;$('#mb').onclick=e=>{const o=$('#hd').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};if(!window.__mc){window.__mc=1;document.addEventListener('keydown',e=>{if(e.key=='Escape'){const h=$('#hd');if(h&&h.classList.contains('open')){h.classList.remove('open');const m=$('#mb');if(m){m.setAttribute('aria-expanded','false');m.focus()}}}});document.addEventListener('click',e=>{const h=$('#hd');if(h&&h.classList.contains('open')&&!e.target.closest('#hd')){h.classList.remove('open');const m=$('#mb');m&&m.setAttribute('aria-expanded','false')}})}$('#ss').value=season;
 document.querySelectorAll('.lgb').forEach(b=>b.onclick=()=>{lang=b.dataset.l;S('lang',lang);render()});
 document.querySelectorAll('.lgs').forEach(e=>{e.value=lang;e.onchange=ev=>{lang=ev.target.value;S('lang',lang);render()}});
 $('#ss').onchange=e=>{season=e.target.value;S('season',season);render()};
 document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{wx=b.dataset.w;S('wx',wx);document.querySelectorAll('[data-w]').forEach(x=>{const o=x===b;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o)});snow()});
 $('#ac').onclick=()=>openAccent();document.querySelectorAll('.thb').forEach(b=>b.onclick=()=>{theme=theme=='dark'?'light':'dark';S('theme',theme);render()});
 $('#bn').innerHTML=[['index.html',page=='home','home','<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/>'],['movies.html',page=='movies'&&!/(^|[?&])g=anime/.test(location.search),'movies','<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>'],['series.html',page=='series','series','<rect x="3" y="7" width="18" height="13" rx="2"/><path d="m8 3 4 4 4-4"/>'],['movies.html?g=anime',page=='movies'&&/g=anime/.test(location.search),'anime','<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>'],['#more',['actors','directors','watchlist','favorites','profile','calendar','info','person'].includes(page),'ux_more','<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>']].map(([h,a,k,p])=>`<a class="${a?'on':''}" href="${h}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg><span>${t(k)}</span></a>`).join('');
 {const mo=$('#bn a[href="#more"]');if(mo)mo.onclick=e=>{e.preventDefault();openMore()}}
 $('#ft').innerHTML=`<div class="wrap"><b class="logo">CYARO MOVIE</b><span style="display:flex;gap:16px"><a href="actors.html">${t('actors')}</a><a href="directors.html">${t('directors')}</a></span><span style="display:flex;gap:16px;flex-wrap:wrap"><a href="calendar.html">${t('cal')}</a><a href="favorites.html">${t('fv')}</a><a href="about.html">${t('ab')}</a><a href="contact.html">${t('ct')}</a><a href="privacy.html">${t('pv')}</a><a href="terms.html">${t('tm')}</a></span><span>${t('demo')}</span><small style="width:100%;color:var(--mt)">${t('imgc')}${localStorage.getItem('tmdb')?' This product uses the TMDB API but is not endorsed or certified by TMDB.':''}</small></div>`;
}
function openMore(){const d=$('#dlg'),L1=[['actors.html','actors'],['directors.html','directors'],['watchlist.html','watchlist'],['favorites.html','fv'],['calendar.html','cal'],['profile.html','prof']],L2=[['about.html','ab'],['contact.html','ct'],['privacy.html','pv'],['terms.html','tm']];
 d.innerHTML=`<div class="in more"><div><h2>${t('ux_more')}</h2><div class="mg">${L1.map(([h,k])=>`<a class="mi" href="${h}">${t(k)}</a>`).join('')}</div><h3 class="mh">${t('genres')}</h3><div class="chips">${GENRES.map(g=>`<a class="chip" href="movies.html?g=${g}">${t(g)}</a>`).join('')}</div><p class="ml">${L2.map(([h,k])=>`<a href="${h}">${t(k)}</a>`).join('')}</p><button class="btn" id="xc">${t('close')}</button></div></div>`;
 d.showModal();$('#xc').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}}
let hi=0,timer,hpz=false;
const heroHTML=()=>{const rtl=lang!='en';
 let feat=MOVIES.filter(m=>winter()?m.w:[1,13,4,3].includes(m.id)).slice(0,4);if(!feat.length)feat=MOVIES.slice(0,4);if(!feat.length)return'';
 const m=feat[hi%feat.length];
 return `<div class="bg" data-im="b:m:${m.id}" style="background:${grad(m)}"></div><div class="wrap"><div class="meta"><span class="tag">${t(m.g)}</span><span>★ ${fr(m.r)}</span><span>${m.y}</span><span>${m.d} ${t('min2')}</span></div><h1>${m.t}</h1><p>${m.s}</p><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px"><a class="btn p" href="watch.html?t=m&id=${m.id}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>${t(hasV(m)?'ux_play':'pvw')}</a><a class="btn" href="movie-details.html?id=${m.id}">${t('details')}</a><button class="btn" data-wl="${m.id}">${wl.includes(m.id)?'✓ ':'+ '}${t(wl.includes(m.id)?'remove':'add')}</button></div><div class="hctl"><button type="button" class="hb" data-hd="-1" aria-label="${t('prev')}">${rtl?'›':'‹'}</button><div class="dots">${feat.map((_,i)=>`<button class="${i==hi%feat.length?'on':''}" data-dot="${i}" aria-label="${i+1}"></button>`).join('')}</div><button type="button" class="hb" data-hd="1" aria-label="${t('next')}">${rtl?'‹':'›'}</button><button type="button" class="hb" id="hp" aria-pressed="${hpz}" aria-label="${t(hpz?'ux_resume':'ux_pause')}">${hpz?'▶':'❚❚'}</button></div><a class="hp" href="movie-details.html?id=${m.id}" tabindex="-1" aria-hidden="true"><div class="poster" data-im="m:${m.id}" style="background:${grad(m)}"><span>${m.t}</span></div></a></div>`};
const heroGo=n=>{hi=n;const h=$('#hero');if(h){h.innerHTML=heroHTML();bind()}};
let cdT;
const infoP=(x,k)=>{const list=k=='m'?MOVIES:SERIES,same=list.filter(y=>y.g==x.g).sort((a,b)=>b.r-a.r),rk=same.findIndex(y=>y.id==x.id)+1,aw=(((window.AWARDS||{})[k])||{})[x.id]||[],ct=t('c_'+x.c),tot=k=='s'?x.n.reduce((a,b)=>a+b,0):0,md=[];
 if(['cartoon','family'].includes(x.g)||x.w)md.push('m_fam');if(x.w)md.push('m_cozy');if(['scifi','mystery','thriller'].includes(x.g))md.push('m_mind');if(['drama','war','romance'].includes(x.g)&&k=='m')md.push('m_cry');if(['action','adventure'].includes(x.g))md.push('m_act');if(x.g=='comedy')md.push('m_laugh');if(x.g=='documentary')md.push('m_true');if(k=='s'&&(x.n.length>=3||tot>=24))md.push('m_bing');if(x.r>=8.5)md.push('m_clas');
 const rows=[[k=='m'?t('runtime'):t('tot_eps'),k=='m'?t('hm').replace('{h}',Math.floor(x.d/60)).replace('{m}',x.d%60):tot],[t('origin'),ct==='c_'+x.c?x.c:ct],[t('decade'),Math.floor(x.y/10)*10+'s'],[t('rankg'),t('rk').replace('{n}',rk).replace('{m}',same.length).replace('{g}',t(x.g))]];
 return `<section class="infoS"><div class="wrap"><h2>${t('info')}</h2><dl class="info">${rows.map(([a,b])=>`<div><dt>${a}</dt><dd><bdi>${b}</bdi></dd></div>`).join('')}</dl>${aw.length?`<h3 class="mh">${t('awards')}</h3><ul class="aw">${aw.map(a=>`<li>${a}</li>`).join('')}</ul>`:''}${md.length?`<h3 class="mh">${t('mood')}</h3><div class="chips">${md.slice(0,4).map(q=>`<span class="chip">${t(q)}</span>`).join('')}</div>`:''}</div></section>`};
function home(){
 const today=new Date().toISOString().slice(0,10),ca=(window.ADS||[]).find(a=>a.on&&a.place==(winter()?'winter':'home')&&(!a.start||a.start<=today)&&(!a.end||a.end>=today)),ad=ca?(ca.tk?[t(ca.tk[0]),t(ca.tk[1]),t(ca.tk[2]),ca.link]:[ca.title,ca.text,ca.cta,ca.link]):null;
 const prog=L('prog',{}),cwl=MOVIES.filter(x=>prog[x.id]);
 $('#app').innerHTML=`<div class="hero" id="hero">${heroHTML()}</div>
 ${cwl.length?`<section id="cw"><div class="wrap"><h2>${t('cont')}</h2><div class="row">${cwl.map(x=>card(x).replace(/<small>.*?<\/small>/,`<div class="pbar"><i style="width:${Math.round(prog[x.id]*100)}%"></i></div>`)).join('')}</div></div></section>`:''}
 ${wl.length?row('mylist',t('watchlist'),MOVIES.filter(x=>wl.includes(x.id))):''}
 ${row('latest',t('latest'),[...MOVIES].sort((a,b)=>b.y-a.y||b.r-a.r).slice(0,10))}
 ${row('top',t('top'),[...MOVIES].sort((a,b)=>b.r-a.r).slice(0,8))}
 <section id="genres"><div class="wrap"><h2>${t('genres')}</h2><div class="genres">${GENRES.filter(g=>MOVIES.filter(x=>x.g==g).length>1).map(g=>{const ms=MOVIES.filter(x=>x.g==g).sort((a,b)=>b.r-a.r);return`<a class="g" data-g="${g}" href="movies.html?g=${g}"><i class="gp" data-im="m:${(ms[0]||MOVIES[0]).id}" aria-hidden="true"></i><i class="ge" aria-hidden="true">${GE[g]||'🎬'}</i><span class="gn">${t(g)}</span><small>${ms.length} ${ms.length==1&&lang=='en'?'film':t('tt')}</small></a>`}).join('')}</div></div></section>
 ${ad?`<section><div class="wrap"><div class="promo" data-ad-id="${ca.id}"><span class="badge">${t('sponsored')}</span><h3>${ad[0]}</h3><p>${ad[1]}</p>${winter()&&xm()?`<div class="cd" id="cd" role="timer"></div>`:''}<a class="btn p" style="width:fit-content" href="${ad[3]}">${ad[2]}</a></div></div></section>`:''}
 ${row('anime',t('anime_r'),MOVIES.filter(x=>x.g=='anime').sort((a,b)=>b.r-a.r))}
 ${srow('anime-s',t('anime_s'),SERIES.filter(x=>x.g=='anime').sort((a,b)=>b.r-a.r))}
 ${row('cartoons',t('cartoon_r'),MOVIES.filter(x=>['cartoon','family'].includes(x.g)).sort((a,b)=>b.r-a.r))}
 ${srow('series-top',t('pops'),[...SERIES].sort((a,b)=>b.r-a.r).slice(0,10))}
 ${row('winter',t('winter'),MOVIES.filter(x=>x.w))}`;
 clearInterval(timer);clearInterval(cdT);
 const hr=$('#hero');if(hr&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const held=()=>hr.matches(':hover')||hr.contains(document.activeElement);timer=setInterval(()=>{if(page=='home'&&!hpz&&!held()&&!document.hidden&&!$('dialog[open]'))heroGo(hi+1)},6500)}
 if(hr&&!hr.dataset.sw){hr.dataset.sw=1;let x0=null,y0=0;hr.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});hr.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.4)return;const n=document.querySelectorAll('[data-dot]').length,d=(dx<0)!==(lang!='en')?1:-1;heroGo((hi%n+d+n)%n)},{passive:true})}
 const tick=()=>{const c=$('#cd'),u=xm();if(!c||page!='home'||!u){if(c)c.remove();clearInterval(cdT);return}const f=n=>String(n).padStart(2,'0');c.innerHTML=`<b>${f(Math.floor(u/864e5))} ${t('days')}</b><b>${f(Math.floor(u/36e5)%24)} ${t('hrs')}</b><b>${f(Math.floor(u/6e4)%60)} ${t('min2')}</b><b>${f(Math.floor(u/1e3)%60)} ${t('secs')}</b>`};
 if($('#cd')){tick();cdT=setInterval(tick,1000)}
}
function movies(){
 document.body.classList.remove('fo');
 const q=new URLSearchParams(location.search),F=window.F||(window.F={g:q.get('g')||'',c:q.get('c')||'',r:+q.get('r')||0,d:q.get('d')||'',y:q.get('y')||'',s:q.get('s')||'r',q:q.get('q')||'',wl:q.get('wl')=='1'});
 const countries=[...new Set(MOVIES.map(m=>m.c))];
 if(window.mL!==lang||!$('#res')){window.mL=lang;$('#app').innerHTML=`<div class="wrap layout"><aside class="filters" id="fp" aria-label="${t('ux_filt')}"><label>${t('country')}<select class="sel" id="fc"><option value="">${t('any')}</option>${countries.map(c=>`<option>${c}</option>`).join('')}</select></label><label><span class="lr">${t('min_')} <b id="rv">${t('any')}</b></span><input id="fr" type="range" min="0" max="9" step=".5" value="0"></label><label>${t('length')}<select class="sel" id="fd"><option value="">${t('any')}</option><option value="s">${t('short')}</option><option value="m">${t('mid')}</option><option value="l">${t('long')}</option></select></label><label>${t('ux_decade')}<select class="sel" id="fy"><option value="">${t('any')}</option>${[2020,2010,2000,1990].map(y=>`<option value="${y}">${y}s</option>`).join('')}<option value="o">${t('ux_older')}</option></select></label><label>${t('sort')}<select class="sel" id="fs"><option value="r">${t('pop')}</option><option value="y">${t('newest')}</option><option value="a">${t('az')}</option></select></label><button class="btn" id="fx">${t('clear')}</button><button type="button" class="btn p" id="fdone">${t('ux_show')}</button></aside><div><h2>${F.wl?t('watchlist'):t('movies')}</h2><div class="bar2 mtop"><input class="sel" id="fq" type="search" placeholder="${escH(t('search'))}" aria-label="${t('search')}"><button type="button" class="btn fbtn" id="ft2" aria-expanded="false" aria-controls="fp">${t('ux_filt')}<b id="fn"></b></button></div><div class="chips gch" id="gc" role="group" aria-label="${t('genres')}"><button type="button" class="chip" data-g="">${t('ux_all')}</button>${GENRES.map(g=>`<button type="button" class="chip" data-g="${g}">${t(g)}</button>`).join('')}</div><p class="count" id="cn" aria-live="polite"></p><div class="grid" id="res"></div></div></div>`;
  const map={fq:'q',fc:'c',fr:'r',fd:'d',fy:'y',fs:'s'};
  Object.entries(map).forEach(([i,k])=>{const e=$('#'+i);e.value=F[k];e.oninput=()=>{F[k]=i=='fr'?+e.value:e.value;if(i=='fr')$('#rv').textContent=+e.value||t('any');list()}});
  $('#rv').textContent=F.r||t('any');
  $('#gc').onclick=e=>{const b=e.target.closest('[data-g]');if(b){F.g=b.dataset.g;list()}};
  $('#fx').onclick=()=>{Object.assign(F,{g:'',c:'',r:0,d:'',y:'',q:'',s:'r'});Object.entries(map).forEach(([i,k])=>$('#'+i).value=F[k]);$('#rv').textContent=0;list()};
  const sh=o=>{$('#fp').classList.toggle('open',o);document.body.classList.toggle('fo',o);$('#ft2').setAttribute('aria-expanded',o)};
  $('#ft2').onclick=()=>sh(!$('#fp').classList.contains('open'));$('#fdone').onclick=()=>sh(false);
  if(!window.__fo){window.__fo=1;document.body.addEventListener('click',e=>{if(e.target===document.body&&document.body.classList.contains('fo')){document.body.classList.remove('fo');const p=$('#fp');if(p)p.classList.remove('open')}})}
 }
 list();
 function list(){
  let r=MOVIES.filter(m=>(!F.wl||wl.includes(m.id))&&(!F.g||m.g==F.g)&&(!F.c||m.c==F.c)&&m.r>=F.r&&(!F.y||(F.y=='o'?m.y<1990:m.y>=+F.y&&m.y<+F.y+10))&&(!F.q||m.t.toLowerCase().includes(F.q.toLowerCase()))&&(!F.d||(F.d=='s'?m.d<100:F.d=='m'?m.d<=130&&m.d>=100:m.d>130)));
  r.sort((a,b)=>F.s=='y'?b.y-a.y:F.s=='a'?a.t.localeCompare(b.t):b.r-a.r);
  $('#cn').textContent=`${r.length} ${t('found')}`;
  $('#res').innerHTML=r.length?r.map(card).join(''):`<p class="empty" style="grid-column:1/-1">${t('none')}</p>`;
  document.querySelectorAll('#gc [data-g]').forEach(b=>{const on=b.dataset.g==F.g;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(on&&b.scrollIntoView)b.scrollIntoView({block:'nearest',inline:'center'})});
  const n=(F.c?1:0)+(F.r?1:0)+(F.d?1:0)+(F.y?1:0)+(F.s!='r'?1:0);$('#fn').textContent=n?' · '+n:'';
  const P=new URLSearchParams();if(F.g)P.set('g',F.g);if(F.c)P.set('c',F.c);if(F.r)P.set('r',F.r);if(F.d)P.set('d',F.d);if(F.y)P.set('y',F.y);if(F.s!='r')P.set('s',F.s);if(F.q)P.set('q',F.q);if(F.wl)P.set('wl','1');
  try{history.replaceState(null,'',location.pathname+(P.toString()?'?'+P:''))}catch{}
 }
}
function modal(id){
 const m=MOVIES.find(x=>x.id==id),d=$('#dlg');
 d.innerHTML=`<div class="in"><div class="poster" data-im="m:${m.id}" style="background:${grad(m)}"><span>${m.t}</span></div><div><h2>${m.t}</h2><div class="meta"><span class="tag">${t(m.g)}</span><span>★ ${fr(m.r)}</span><span>${m.y}</span><span>${m.c}</span><span>${m.d} ${t('min2')}</span></div><p style="margin:14px 0;color:var(--mt)">${m.s}</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn p" data-wl="${m.id}">${t(wl.includes(m.id)?'remove':'add')}</button><button class="btn" id="xc">${t('close')}</button></div></div></div>`;
 if(!d.open)d.showModal();$('#xc').onclick=()=>d.close();
}

function openQ(){
 const old=$('#qs');if(old)old.remove();
 const o=document.createElement('div');o.id='qs';o.className='qs';
 o.innerHTML=`<div class="qb" role="dialog" aria-modal="true" aria-label="${t('search')}"><div class="qi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="qq" type="search" autocomplete="off" placeholder="${escH(t('ph'))}" aria-label="${t('search')}"><kbd>Esc</kbd></div><div class="qrs" id="qrs"></div></div>`;
 document.body.append(o);document.body.style.overflow='hidden';
 const q=$('#qq'),R=$('#qrs');
 const close=()=>{o.remove();document.body.style.overflow='';document.removeEventListener('keydown',kd,true)};
 const kd=e=>{
  if(e.key=='Escape'){e.preventDefault();close();return}
  const it=[...o.querySelectorAll('#qq,.qr')],i=it.indexOf(document.activeElement);
  if(e.key=='ArrowDown'){e.preventDefault();it[Math.min(i+1,it.length-1)].focus()}
  if(e.key=='ArrowUp'){e.preventDefault();it[Math.max(i-1,0)].focus()}
  if(e.key=='Enter'&&document.activeElement===q&&q.value.trim()){e.preventDefault();location.href='search.html?q='+encodeURIComponent(q.value.trim())}};
 document.addEventListener('keydown',kd,true);
 o.onclick=e=>{if(e.target===o)close()};
 const draw=()=>{
  const raw=q.value.trim(),v=raw.toLowerCase();
  if(!v){R.innerHTML=`<p class="qh">${t('genres')}</p><div class="qg">${GENRES.map(g=>`<a class="tag" href="movies.html?g=${g}">${t(g)}</a>`).join('')}</div>`;return}
  const st=x=>x.t.toLowerCase().startsWith(v)?1:0;
  const mv=MOVIES.filter(m=>[m.t,DETAILS[m.id].dir,t(m.g),...DETAILS[m.id].cast].some(x=>String(x).toLowerCase().includes(v))).sort((a,b)=>st(b)-st(a)||b.r-a.r).slice(0,6);
  const sv=SERIES.filter(x=>[x.t,x.cr,t(x.g),...x.cast].some(y=>String(y||'').toLowerCase().includes(v))).sort((a,b)=>st(b)-st(a)||b.r-a.r).slice(0,4);
  const pp=Object.keys(PEOPLE).filter(n=>n.toLowerCase().includes(v)).slice(0,3);
  if(!mv.length&&!sv.length&&!pp.length){R.innerHTML=`<p class="qh">${t('nores')} “${escH(raw)}”</p>`;return}
  const row=(h,k,id,x,sub)=>`<a class="qr" href="${h}"><div class="poster" data-im="${k}:${id}" style="background:${grad(x)}"></div><div><b>${x.t}</b><small>${sub}</small></div></a>`;
  R.innerHTML=(mv.length?`<p class="qh">${t('res')}</p>`+mv.map(m=>row('movie-details.html?id='+m.id,'m',m.id,m,`${m.y} · ${t(m.g)} · ${DETAILS[m.id].dir}`)).join(''):'')
   +(sv.length?`<p class="qh">${t('series')}</p>`+sv.map(x=>row('series-details.html?id='+x.id,'s',x.id,x,`${x.y} · ${t(x.g)}`)).join(''):'')
   +(pp.length?`<p class="qh">${t('ppl')}</p>`+pp.map(n=>`<a class="qr" href="${PEOPLE[n][2]=='a'?'actor':'director'}-details.html?n=${encodeURIComponent(n)}">${av(n)}<div><b>${n}</b><small>${t(PEOPLE[n][2]=='a'?'ract':'rdir')}</small></div></a>`).join(''):'')
   +`<a class="qr qa" href="search.html?q=${encodeURIComponent(raw)}">${t('allres')} →</a>`};
 q.oninput=draw;draw();q.focus();
}
if(!window.__qk){window.__qk=1;addEventListener('keydown',e=>{const tg=(document.activeElement||{}).tagName||'';if(!$('#qs')&&((e.key=='/'&&!/INPUT|TEXTAREA|SELECT/.test(tg))||(e.key=='k'&&(e.ctrlKey||e.metaKey)))){e.preventDefault();openQ()}})}
function rows(){document.querySelectorAll('.row:not([data-rb])').forEach(r=>{r.dataset.rb=1;const w=document.createElement('div');w.className='rw';r.parentNode.insertBefore(w,r);w.append(r);const rtl=document.documentElement.dir=='rtl',mk=(c,x,l)=>{const b=document.createElement('button');b.type='button';b.className='rb '+c;b.textContent=x;b.setAttribute('aria-label',t(l));w.append(b);return b},p=mk('pv',rtl?'›':'‹','prev'),n=mk('nx',rtl?'‹':'›','next'),go=d=>r.scrollBy({left:d*r.clientWidth*.85*(rtl?-1:1),behavior:'smooth'}),up=()=>{const m=r.scrollWidth-r.clientWidth-2,x=Math.abs(r.scrollLeft);p.hidden=x<=2;n.hidden=m<=0||x>=m};p.onclick=()=>go(-1);n.onclick=()=>go(1);r.addEventListener('scroll',up,{passive:true});up()})}
function bind(){
 rows();
 document.querySelectorAll('[data-hd]').forEach(b=>b.onclick=()=>{const n=document.querySelectorAll('[data-dot]').length,d=+b.dataset.hd;heroGo((hi%n+d+n)%n);const x=$('[data-hd="'+d+'"]');if(x)x.focus()});
 const hp=$('#hp');if(hp)hp.onclick=()=>{hpz=!hpz;hp.setAttribute('aria-pressed',hpz);hp.textContent=hpz?'▶':'❚❚';hp.setAttribute('aria-label',t(hpz?'ux_resume':'ux_pause'))};
 document.querySelectorAll('[data-wl]').forEach(b=>b.onclick=e=>{e.stopPropagation();const open=$('dialog[open]');toggleWl(+b.dataset.wl);if(open)modal(+b.dataset.wl)});
 document.querySelectorAll('[data-dot]').forEach(b=>b.onclick=()=>{heroGo(+b.dataset.dot);const d=$('.dots button.on');if(d)d.focus()});
}
let raf,wxOff=[];
const wxMode=()=>wx==='auto'?(winter()?'snow':'off'):wx;
/* Weather uses two canvases: #snow is behind the page (far layer), #snow2 is above the content but below the header and the bottom bar (near layer), so flakes and drops show over the hero and posters. */
function snow(){
 cancelAnimationFrame(raf);wxOff.forEach(f=>f());wxOff=[];
 const back=$('#snow');if(!back)return;
 let front=$('#snow2');if(!front){front=document.createElement('canvas');front.id='snow2';front.setAttribute('aria-hidden','true');back.after(front)}
 const bx=back.getContext('2d'),fx=front.getContext('2d'),mode=wxMode();
 for(const[c,g]of[[back,bx],[front,fx]]){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height)}
 delete document.body.dataset.fx;
 if(mode==='off'||page==='watch'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 document.body.dataset.fx=mode;
 const small=innerWidth<700,dpr=Math.min(devicePixelRatio||1,1.5),light=theme==='light',R=Math.random,TAU=Math.PI*2;
 let W,H,gy,mx=-999,my=-999,sy=scrollY;
 const size=()=>{W=innerWidth;H=innerHeight;for(const c of[back,front]){c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px'}bx.setTransform(dpr,0,0,dpr,0,0);fx.setTransform(dpr,0,0,dpr,0,0);const b=$('#bn');gy=H-(b&&getComputedStyle(b).display!=='none'?b.offsetHeight:0)};
 size();
 const on=(e,f,o)=>{addEventListener(e,f,o);wxOff.push(()=>removeEventListener(e,f,o))};
 on('resize',size);on('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});on('pointerleave',()=>{mx=my=-999});
 const spr=(n,fn)=>{const k=document.createElement('canvas');k.width=k.height=n;fn(k.getContext('2d'),n);return k};
 const col=light?'120,150,200':'255,255,255',rc=light?'90,125,185':'185,205,240';
 const dot=spr(64,(g,n)=>{const r=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);r.addColorStop(0,`rgba(${col},1)`);r.addColorStop(.35,`rgba(${col},.55)`);r.addColorStop(1,`rgba(${col},0)`);g.fillStyle=r;g.fillRect(0,0,n,n)});
 const bokeh=spr(64,(g,n)=>{const r=g.createRadialGradient(n/2,n/2,n*.2,n/2,n/2,n/2);r.addColorStop(0,`rgba(${col},.55)`);r.addColorStop(.8,`rgba(${col},.75)`);r.addColorStop(1,`rgba(${col},0)`);g.fillStyle=r;g.fillRect(0,0,n,n)});
 const crystal=spr(64,(g,n)=>{g.translate(n/2,n/2);g.strokeStyle=`rgba(${col},.95)`;g.lineCap='round';g.shadowColor=`rgba(${col},.9)`;g.shadowBlur=4;
  for(let i=0;i<6;i++){g.save();g.rotate(i*TAU/6);g.lineWidth=2.2;g.beginPath();g.moveTo(0,0);g.lineTo(0,-24);g.stroke();g.lineWidth=1.6;
   for(const[d,l]of[[9,8],[16,6]]){g.beginPath();g.moveTo(0,-d);g.lineTo(-l*.8,-d-l*.7);g.moveTo(0,-d);g.lineTo(l*.8,-d-l*.7);g.stroke()}g.restore()}});
 const star=spr(64,(g,n)=>{g.translate(n/2,n/2);g.strokeStyle=`rgba(${col},.95)`;g.lineCap='round';g.lineWidth=1.9;g.shadowColor=`rgba(${col},.9)`;g.shadowBlur=4;for(let i=0;i<6;i++){g.save();g.rotate(i*TAU/6);g.beginPath();g.moveTo(0,0);g.lineTo(0,-22);g.moveTo(0,-13);g.lineTo(-5,-19);g.moveTo(0,-13);g.lineTo(5,-19);g.stroke();g.restore()}g.fillStyle=`rgba(${col},.95)`;g.beginPath();g.arc(0,0,2.6,0,TAU);g.fill()});
 /* shared frame step: time, scroll delta, and a quality guard that thins particles on slow devices */
 const t0=performance.now();let zn=[];const zq=()=>{const o=[];document.querySelectorAll('#app :is(h1,h2,h3,p,.btn,.pchip,.meta,.tag,.dots,.promo a,.rm)').forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<H&&r.width>0&&o.length<90)o.push([r.left-10,r.top-10,r.right+10,r.bottom+10])});zn=o};zq();const zi=setInterval(zq,280);wxOff.push(()=>clearInterval(zi));const inZ=(x,y)=>{for(const r of zn)if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3])return 1;return 0};let last=t0,ema=1,nf=0,cut=0;
 const step=(now,parts)=>{const dt=Math.min((now-last)/16.67,3)||1;last=now;ema=ema*.95+dt*.05;
  if(!cut&&++nf>90&&ema>1.8){cut=1;parts.forEach(a=>a.length=Math.ceil(a.length*.6))}
  const cy=scrollY,ds=Math.max(-150,Math.min(150,cy-sy));sy=cy;bx.clearRect(0,0,W,H);fx.clearRect(0,0,W,H);return{dt,t:(now-t0)/1000,ds}};
 if(mode==='snow'){
  const N=small?50:130;
  const fl=Array.from({length:N},()=>{const z=R();let k='d';if(z>.94)k='b';else if(z>.74&&R()<.5)k=R()<.55?'c':'s';
   return{x:R()*W,y:R()*H,z,k,r:k==='b'?8+R()*9:k==='d'?.9+z*2.6:4+z*4,v:.35+z*1.1,a:k==='b'?.12:.3+z*.55,ph:R()*TAU,f:.5+R()*1.2,sw:.25+R()*.7,rot:R()*TAU,rv:(R()-.5)*.03,tw:R()<.3?1+R()*2:0}});
  fl.sort((a,b)=>a.z-b.z);
  const loop=now=>{
   const{dt,t,ds}=step(now,[fl]);
   const wind=Math.sin(t/4.2)*.3+Math.sin(t/11)*.35+.1;
   for(const s of fl){
    const tur=Math.sin(t*s.f+s.ph)+Math.sin(t*s.f*2.3+s.ph*1.7)*.4;
    s.y+=s.v*dt*(1+Math.sin(t*.7+s.ph)*.08)-ds*(.2+.55*s.z);s.x+=(wind*(.35+s.z*1.1)+tur*s.sw*.5)*dt;
    const dx=s.x-mx,dy=s.y-my,d2=dx*dx+dy*dy;
    if(d2<18000&&s.k!=='b'){const d=Math.sqrt(d2)||1,f2=(1-d/134)*3.2;s.x+=dx/d*f2*dt;s.y+=dy/d*f2*dt*.6}
    if(s.y>H+30){s.y=-30;s.x=R()*W}else if(s.y<-30){s.y=H+30;s.x=R()*W}
    if(s.x>W+30)s.x=-30;else if(s.x<-30)s.x=W+30;
    let a=s.a;if(s.tw)a*=.65+.35*Math.sin(t*s.tw*3+s.ph);
    const g=s.z>.6?fx:bx;if(g===fx){if(inZ(s.x,s.y)){s.fa=Math.max(.1,(s.fa??1)-.12*dt)}else if((s.fa??1)<1)s.fa=Math.min(1,s.fa+.06*dt)}g.globalAlpha=a*(s.fa??1);
    if(s.k==='c'||s.k==='s'){s.rot+=s.rv*dt;g.save();g.translate(s.x,s.y);g.rotate(s.rot);g.scale(.55+.45*Math.abs(Math.cos(t*s.f*.9+s.ph)),1);g.drawImage(s.k==='c'?crystal:star,-s.r*2,-s.r*2,s.r*4,s.r*4);g.restore()}
    else if(s.k==='b')g.drawImage(bokeh,s.x-s.r,s.y-s.r,s.r*2,s.r*2);
    else g.drawImage(dot,s.x-s.r*2,s.y-s.r*2,s.r*4,s.r*4)}
   bx.globalAlpha=fx.globalAlpha=1;raf=requestAnimationFrame(loop)};
  raf=requestAnimationFrame(loop);
 }else{
  const N=small?110:300,L=[[.16,.7],[.28,1],[.5,1.3]],al=light?1.15:1;
  const dr=Array.from({length:N},()=>{const q=R(),l=q<.4?0:q<.7?1:2;return{x:R()*(W+200)-100,y:R()*H,l,len:(8+l*7)*(.7+R()*.6),v:(10+l*6)*(.85+R()*.3)}});
  const sp=[],ps=[];
  const glass=Array.from({length:small?4:8},()=>({x:R()*W,y:R()*H*.9,r:2+R()*3,y0:0,vy:0,wait:R()*400,mv:0}));glass.forEach(g=>g.y0=g.y);
  let flashes=[],next=t0+9000+R()*15000,lx=W*.5;
  const loop=now=>{
   const{dt,t}=step(now,[dr]);
   const gust=Math.sin(t/2.8)*.07+Math.max(0,Math.sin(t/8))**3*.25+.2+(mx>0?(mx/W-.5)*.08:0);
   bx.lineCap=fx.lineCap='round';
   /* drops: far and middle layers behind the page, near layer in front; one batched path per layer */
   for(let l=0;l<3;l++){const g=l<2?bx:fx;g.strokeStyle=`rgba(${rc},${L[l][0]*al})`;g.lineWidth=L[l][1];g.beginPath();
    for(const d of dr){if(d.l!==l)continue;
     d.x+=d.v*gust*dt;d.y+=d.v*dt;
     if(d.y>gy-l*5){if(l>0&&R()<.5){if(sp.length<46)sp.push({x:d.x,y:gy-1-R()*6*l,r:1,m:5+l*5,a:gy<H?.4:.16});
       if(l===2&&ps.length<90)for(let k=0;k<(gy<H?3:1);k++)ps.push({x:d.x,y:gy-2,vx:(R()-.5)*2.4,vy:-(1.5+R()*2.5),life:1})}
      d.y=-d.len;d.x=R()*(W+200)-100}
     if(d.x>W+60)d.x-=W+120;
     g.moveTo(d.x,d.y);g.lineTo(d.x-d.len*gust,d.y-d.len)}
    g.stroke()}
   /* ripples and splash droplets where drops land */
   for(let i=sp.length-1;i>=0;i--){const p=sp[i];p.r+=.5*dt;p.a-=.014*dt;if(p.a<=0||p.r>p.m){sp.splice(i,1);continue}
    fx.strokeStyle=`rgba(${rc},${p.a})`;fx.lineWidth=1;fx.beginPath();fx.ellipse(p.x,p.y,p.r,p.r*.3,0,0,TAU);fx.stroke()}
   fx.fillStyle=`rgba(${rc},.6)`;
   for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.vy+=.28*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=.035*dt;
    if(p.life<=0){ps.splice(i,1);continue}fx.globalAlpha=p.life*.8;fx.fillRect(p.x,p.y,1.6,1.6)}
   fx.globalAlpha=1;
   /* droplets running down the glass */
   for(const g of glass){
    if(g.wait>0){g.wait-=dt;if(g.wait<=0){g.mv=60+R()*160;g.vy=.3}}
    else if(g.mv>0){g.vy=Math.min(g.vy+.03*dt,2.2)*(R()<.04?.3:1);const m=g.vy*dt;g.y+=m;g.mv-=m;g.x+=(R()-.5)*.25;if(g.mv<=0){g.wait=200+R()*500;g.vy=0}}
    if(g.y>H+10){g.y=g.y0=-10;g.x=R()*W;g.wait=R()*300;g.mv=0}
    if(g.y-g.y0>1){const tg=fx.createLinearGradient(0,g.y0,0,g.y);tg.addColorStop(0,`rgba(${rc},0)`);tg.addColorStop(1,`rgba(${rc},.16)`);fx.strokeStyle=tg;fx.lineWidth=g.r*.6;fx.beginPath();fx.moveTo(g.x,g.y0);fx.lineTo(g.x,g.y);fx.stroke()}
    if(g.wait>0&&g.y-g.y0>1&&g.mv<=0){g.y0+=(g.y-g.y0)*.02*dt}
    fx.fillStyle=`rgba(${rc},.1)`;fx.beginPath();fx.ellipse(g.x,g.y,g.r,g.r*1.25,0,0,TAU);fx.fill();
    fx.strokeStyle=`rgba(${rc},.38)`;fx.lineWidth=1;fx.stroke();
    fx.fillStyle=light?'rgba(255,255,255,.8)':'rgba(255,255,255,.5)';fx.beginPath();fx.arc(g.x-g.r*.3,g.y-g.r*.4,g.r*.28,0,TAU);fx.fill()}
   /* distant sheet lightning (dark theme): soft glow from the top, two gentle pulses, rare. Kept dim and slow so it stays well under the 3-flashes-per-second limit. */
   if(!light&&!flashes.length&&now>next){lx=W*(.2+R()*.6);flashes=[{t:now,p:small?.1:.15,d:320},{t:now+260+R()*140,p:small?.06:.09,d:260}];next=now+16000+R()*26000}
   if(flashes.length){let a=0;for(const f of flashes){const u=(now-f.t)/f.d;if(u>=0&&u<1)a+=f.p*(1-u)*(1-u)}
    if(now>flashes[flashes.length-1].t+flashes[flashes.length-1].d)flashes=[];
    if(a>.004){const g=fx.createRadialGradient(lx,-H*.1,0,lx,-H*.1,H*1.2);g.addColorStop(0,`rgba(205,220,255,${a})`);g.addColorStop(1,'rgba(205,220,255,0)');fx.fillStyle=g;fx.fillRect(0,0,W,H)}}
   raf=requestAnimationFrame(loop)};
  raf=requestAnimationFrame(loop);
 }
}

function render(){
 const y=window.scrollY,first=!window.__rd;window.__rd=1;
 const h=document.documentElement;h.lang=lang=='ku'?'ckb':lang;h.dir=lang=='en'?'ltr':'rtl';h.dataset.theme=theme;applyAccent();h.dataset.season=winter()?'winter':'';
 chrome();$('#app').tabIndex=-1;({home,movies,details,search,series,sdetails,actors:()=>people('a'),directors:()=>people('d'),person,...window.EXTRA})[page]();bind();snow();if(!first)scrollTo({top:y,behavior:'instant'});
}
function player(m){const d=$('#dlg');d.innerHTML=`<div class="in" style="grid-template-columns:1fr"><div class="poster" data-im="b:m:${m.id}" style="aspect-ratio:16/9;background:${grad(m)};font-size:1.5rem"><span>${m.t}</span></div><p style="color:var(--mt)">${t('pl')}</p><button class="btn" id="xc">${t('close')}</button></div>`;d.showModal();$('#xc').onclick=()=>d.close()}
const pch=n=>{const p=PEOPLE[n];return p?`<a class="pchip" href="${p[2]=='d'?'director':'actor'}-details.html?n=${encodeURIComponent(n)}">${av(n)}<span>${escH(n)}</span></a>`:`<span class="pchip"><span>${escH(n)}</span></span>`};
function details(){
 const id=+new URLSearchParams(location.search).get('id'),m=MOVIES.find(x=>x.id==id),A=$('#app');
 if(!m){A.innerHTML=`<div class="wrap empty"><h2>${t('nf')}</h2><a class="btn p" href="movies.html">${t('movies')}</a><a class="btn" href="search.html">${t('search')}</a></div>`;return}
 const SEED=[{n:"Sara",s:5,x:"Beautifully made, with real emotional weight.",l:12,sm:1},{n:"Karwan",s:4,x:"Strong performances and a story that stays with you.",l:7,sm:1},{n:"Layla",s:4,x:"Rewatchable. The direction is confident throughout.",l:3,sm:1},{n:"Omar",s:3,x:"Good, though the pacing dips in the middle.",l:1,sm:1}];
 const D=DETAILS[id],fav=L('fav',[]),mine=L('rv_'+id,[]),lk=L('lk',{}),all=[...mine,...SEED.map((r,i)=>({...r,id:'s'+id+i}))];
 const avg=(all.reduce((a,r)=>a+r.s,0)/all.length).toFixed(1),star=n=>'★'.repeat(n)+'☆'.repeat(5-n);
 const sc=x=>{const X=DETAILS[x.id];return(x.g==m.g?4:0)+(X.dir==D.dir?3:0)+X.cast.filter(c=>D.cast.includes(c)).length*2+(Math.abs(x.y-m.y)<=8?1:0)-Math.abs(x.r-m.r)*.3},sim=MOVIES.filter(x=>x.id!=id).sort((a,b)=>sc(b)-sc(a)).slice(0,8);
 document.title=m.t+' — CYARO MOVIE';
 A.innerHTML=`<div class="bd" style="background:${grad(m)}"><div class="bdb" data-im="b:m:${m.id}" style="background:${grad(m)}"></div><div class="wrap dgrid"><div class="poster" data-im="m:${m.id}"><span>${m.t}</span></div><div><div class="meta"><span class="tag">${t(m.g)}</span><span>★ ${fr(m.r)}</span><span>${m.y}</span><span>${m.c}</span><span>${m.d} ${t('min2')}</span></div><h1 style="font-size:clamp(2rem,5vw,3.4rem);line-height:1.1;margin:10px 0">${m.t}</h1><p style="max-width:620px">${m.s}</p><div class="crew"><span class="cl2">${t('dir')}</span>${pch(D.dir)}</div><div class="crew"><span class="cl2">${t('cast')}</span>${D.cast.slice(0,6).map(pch).join('')}</div><div class="rm" role="group" aria-label="${t('rate_this')}"><span class="rml">${t('rate_this')}</span><span class="rs">${[1,2,3,4,5].map(n=>`<button type="button" data-rate="${n}" aria-label="${n}/5" class="${n<=(myr[id]||0)?'on':''}" aria-pressed="${n<=(myr[id]||0)}">★</button>`).join('')}</span><span class="rv2" aria-live="polite">${myr[id]?`${t('your_r')}: ${myr[id]}/5`:''}</span><button type="button" class="rx" id="rclr"${myr[id]?'':' hidden'}>${t('clear_r')}</button></div>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><button class="btn p" id="pw">${t(hasV(m)?'watch':'pvw')}</button>${hasV(m)?`<button class="btn" id="pt">${t('trailer')}</button>`:''}<button class="btn" data-wl="${id}">${wl.includes(id)?'✓ ':'+ '}${t(wl.includes(id)?'remove':'add')}</button><button class="btn ic" id="fv" aria-pressed="${fav.includes(id)}" aria-label="${t(fav.includes(id)?'unfav':'fav')}" title="${t(fav.includes(id)?'unfav':'fav')}">${fav.includes(id)?'♥':'♡'}</button><button class="btn ic" id="sh" aria-label="${t('share')}" title="${t('share')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg></button></div></div></div></div>
 ${infoP(m,'m')}${row('sim',t('sim'),sim)}<section><div class="wrap"><h2>${t('rev')} · ★ ${avg} <bdi>(${all.length} ${t('ofr')})</bdi></h2><div class="rvgrid"><div style="display:grid;gap:8px;align-content:start">${[5,4,3,2,1].map(n=>{const c=all.filter(r=>r.s==n).length;return`<div style="display:grid;grid-template-columns:24px 1fr 24px;gap:8px;align-items:center"><span>${n}★</span><div class="bar"><i style="width:${c/all.length*100}%"></i></div><span>${c}</span></div>`}).join('')}
 <form id="rf" style="display:grid;gap:8px;margin-top:16px"><b>${t('wr')}</b><input class="sel" id="rn" required maxlength="30" placeholder="${t('nm')}"><div class="rm" style="margin:0"><span class="rml">${t('rt')}</span><span class="rs" role="group" aria-label="${t('rt')}">${[1,2,3,4,5].map(n=>`<button type="button" data-pick="${n}" class="${n<=(myr[id]||0)?'on':''}" aria-pressed="${n<=(myr[id]||0)}" aria-label="${n}/5">★</button>`).join('')}</span></div><input type="hidden" id="rs" value="${myr[id]||0}"><textarea class="sel" id="rx" required maxlength="400" rows="3" style="height:auto;padding:10px" placeholder="${t('txt')}"></textarea><button class="btn p" type="submit">${t('post')}</button></form></div>
 <div style="display:grid;gap:12px">${all.map(r=>`<article class="rv"><b>${escH(r.n)}${r.sm?`<small class="smp">${t('ux_sample')}</small>`:''} <span style="color:var(--ac)">${star(r.s)}</span></b><p>${escH(r.x)}</p><button class="tag" data-lk="${r.id}" style="cursor:pointer;width:fit-content" aria-pressed="${!!lk[r.id]}">👍 ${t('help')} ${r.l+(lk[r.id]?1:0)}</button></article>`).join('')}</div></div></div></section>`;
 const paint=()=>{const v=myr[id]||0;document.querySelectorAll('[data-rate]').forEach(b=>{const on=+b.dataset.rate<=v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$('.rv2').textContent=v?`${t('your_r')}: ${v}/5`:'';$('#rclr').hidden=!v};
 document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{myr[id]=+b.dataset.rate;S('myr',myr);paint();toast(t('rated'))});
 $('#rclr').onclick=()=>{delete myr[id];S('myr',myr);paint();toast(t('r_cleared'))};
 $('#pw').onclick=()=>location.href='watch.html?t=m&id='+id;if($('#pt'))$('#pt').onclick=()=>location.href='watch.html?t=m&id='+id+'&tr=1';
 $('#fv').onclick=()=>{const n=fav.includes(id)?fav.filter(x=>x!=id):[...fav,id],h=n.includes(id);fav.length=0;fav.push(...n);S('fav',n);{const f=$('#fv'),k=t(h?'unfav':'fav');f.textContent=h?'♥':'♡';f.setAttribute('aria-pressed',h);f.setAttribute('aria-label',k);f.title=k};toast(t(h?'fav':'unfav'))};
 $('#sh').onclick=async()=>{try{navigator.share?await navigator.share({title:m.t,url:location.href}):(await navigator.clipboard.writeText(location.href),toast(t('copied')))}catch{}};
 document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{const v=+b.dataset.pick;$('#rs').value=v;document.querySelectorAll('[data-pick]').forEach(x=>{const on=+x.dataset.pick<=v;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})});
 $('#rf').onsubmit=e=>{e.preventDefault();if(!+$('#rs').value){toast(t('ux_pickrate'));return}S('rv_'+id,[{n:$('#rn').value.trim(),s:+$('#rs').value,x:$('#rx').value.trim(),l:0,id:'u'+Date.now()},...mine]);toast(t('rvd'));render()};
 document.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{const r=all.find(x=>String(x.id)==b.dataset.lk);lk[b.dataset.lk]=!lk[b.dataset.lk];S('lk',lk);b.textContent=`👍 ${t('help')} ${(r?r.l:0)+(lk[b.dataset.lk]?1:0)}`;b.setAttribute('aria-pressed',!!lk[b.dataset.lk])});
}
function search(){
 if(!$('#sq')){
  $('#app').innerHTML=`<div class="wrap" style="max-width:820px;margin-top:28px"><input class="sel" id="sq" type="search" autocomplete="off" style="width:100%;height:54px;font-size:1.1rem;padding:0 18px;border-radius:14px"><div id="sr" style="margin-top:20px"></div></div>`;
  $('#sq').value=new URLSearchParams(location.search).get('q')||'';
  $('#sq').oninput=search;$('#sq').focus();
  $('#app').onkeydown=e=>{const it=[...document.querySelectorAll('#sq,#sr a,#sr button.it')],i=it.indexOf(document.activeElement);
   if(e.key=='ArrowDown'){e.preventDefault();it[Math.min(i+1,it.length-1)].focus()}
   if(e.key=='ArrowUp'){e.preventDefault();it[Math.max(i-1,0)].focus()}
   if(e.key=='Enter'&&e.target.id=='sq'&&e.target.value.trim()){const h=[e.target.value.trim(),...L('hist',[]).filter(x=>x!=e.target.value.trim())].slice(0,8);S('hist',h);search()}};
 }
 const sq=$('#sq'),q=sq.value.trim().toLowerCase(),R=$('#sr');sq.placeholder=t('ph');
 const chip=(x)=>`<button class="tag it" data-q="${escH(x)}" style="cursor:pointer;margin:0 0 8px;margin-inline-end:6px">${escH(x)}</button>`;
 const hist=L('hist',[]);
 if(!q){R.innerHTML=`${hist.length?`<h2>${t('recent')} <button class="tag" id="ch" style="cursor:pointer">${t('clh')}</button></h2><div>${hist.map(chip).join('')}</div>`:''}<h2 style="margin-top:20px">${t('popq')}</h2><div>${['Inception','Anime','Parasite','Hayao Miyazaki','Christopher Nolan','Romance'].map(chip).join('')}</div>`;
  const c=$('#ch');if(c)c.onclick=()=>{S('hist',[]);search()}}
 else{
  const mv=MOVIES.filter(m=>[m.t,DETAILS[m.id].dir,t(m.g),...DETAILS[m.id].cast].some(x=>x.toLowerCase().includes(q)));
  const ppl=Object.keys(PEOPLE).filter(n=>n.toLowerCase().includes(q)).slice(0,6);
  const sv=SERIES.filter(s=>[s.t,s.cr,t(s.g),...s.cast].some(x=>String(x||'').toLowerCase().includes(q))),gn=GENRES.filter(g=>t(g).toLowerCase().includes(q));
  R.innerHTML=!mv.length&&!ppl.length&&!sv.length?`<div class="empty"><h2>${t('nores')} “${escH(sq.value.trim())}”</h2><p>${t('tryq')}</p><div class="qg" style="justify-content:center;margin-top:12px">${GENRES.map(g=>`<a class="tag" href="movies.html?g=${g}">${t(g)}</a>`).join('')}</div></div>`:
  `${mv.length?`<h2>${t('res')} (${mv.length})</h2>${mv.map(m=>`<a class="srow" href="movie-details.html?id=${m.id}"><div class="poster" data-im="m:${m.id}" style="background:${grad(m)}"></div><div><b>${m.t}</b><br><small style="color:var(--mt)">${m.y} · ${t(m.g)} · ${DETAILS[m.id].dir}</small></div></a>`).join('')}`:''}${sv.length?`<h2 style="margin-top:20px">${t('series')}</h2>${sv.map(s=>`<a class="srow" href="series-details.html?id=${s.id}"><div class="poster" data-im="s:${s.id}" style="background:${grad(s)}"></div><div><b>${s.t}</b><br><small style="color:var(--mt)">${s.y} · ${t(s.g)}</small></div></a>`).join('')}`:''}${ppl.length?`<h2 style="margin-top:20px">${t('ppl')}</h2>${ppl.map(n=>`<a class="tag" href="${PEOPLE[n][2]=='a'?'actor':'director'}-details.html?n=${encodeURIComponent(n)}" style="margin:0 0 8px;margin-inline-end:6px;display:inline-block">${n}</a>`).join('')}`:''}${gn.length?`<h2 style="margin-top:20px">${t('genres')}</h2>${gn.map(g=>`<a class="tag" href="movies.html?g=${g}" style="margin-inline-end:6px">${t(g)}</a>`).join('')}`:''}`;
 }
 R.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{sq.value=b.dataset.q;S('hist',[b.dataset.q,...hist.filter(x=>x!=b.dataset.q)].slice(0,8));search();sq.focus()});
}
const scard=s=>`<div class="card"><div class="poster" data-im="s:${s.id}" style="background:${grad(s)}"><i class="rate">★ ${fr(s.r)}</i><a class="cl" href="series-details.html?id=${s.id}"><span>${s.t}</span></a><a class="pl" href="watch.html?t=s&id=${s.id}&sn=0&ep=0" aria-label="${t('ux_play')}: ${escH(s.t)}">${PLAY}</a></div><b class="ct">${s.t}</b><small><i class="gd" aria-hidden="true"></i>${s.y} · ${s.n.length} ${plS(s.n.length)}</small></div>`;
const av=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return`<div class="av" data-im="p:${encodeURIComponent(n)}" style="background:linear-gradient(155deg,hsl(${h} 50% 38%),hsl(${(h+50)%360} 55% 20%))">${n.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>`};
const pcard=n=>`<a class="pc" href="${PEOPLE[n][2]=='a'?'actor':'director'}-details.html?n=${encodeURIComponent(n)}">${av(n)}<b>${n}</b><small>${t('n_'+PEOPLE[n][0])}</small></a>`;
const count=n=>MOVIES.filter(m=>DETAILS[m.id].dir==n||DETAILS[m.id].cast.includes(n)).length+SERIES.filter(s=>s.cast.includes(n)).length;
function series(){
 const F=window.SF||(window.SF={q:'',g:new URLSearchParams(location.search).get('g')||'',s:'r'});
 if(window.sL!==lang||!$('#sres')){window.sL=lang;
  $('#app').innerHTML=`<div class="wrap" style="margin-top:28px"><h2>${t('series')}</h2><div class="bar2 mtop"><input class="sel" id="a1" type="search" placeholder="${escH(t('search'))}" aria-label="${t('search')}"><select class="sel" id="a3" aria-label="${t('sort')}"><option value="r">${t('pop')}</option><option value="y">${t('newest')}</option><option value="a">${t('az')}</option></select></div><div class="chips gch" id="sgc" role="group" aria-label="${t('genres')}"><button type="button" class="chip" data-g="">${t('ux_all')}</button>${[...new Set(SERIES.map(s=>s.g))].map(g=>`<button type="button" class="chip" data-g="${g}">${t(g)}</button>`).join('')}</div><p class="count" id="sc" aria-live="polite"></p><div class="grid" id="sres"></div></div>`;
  [['a1','q'],['a3','s']].forEach(([i,k])=>{const e=$('#'+i);e.value=F[k];e.oninput=()=>{F[k]=e.value;list()}});
  $('#sgc').onclick=e=>{const b=e.target.closest('[data-g]');if(b){F.g=b.dataset.g;list()}};
 }
 list();
 function list(){const r=SERIES.filter(s=>(!F.g||s.g==F.g)&&s.t.toLowerCase().includes(F.q.toLowerCase())).sort((a,b)=>F.s=='y'?b.y-a.y:F.s=='a'?a.t.localeCompare(b.t):b.r-a.r);$('#sc').textContent=`${r.length} ${t('found')}`;document.querySelectorAll('#sgc [data-g]').forEach(b=>{const on=b.dataset.g==F.g;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$('#sres').innerHTML=r.length?r.map(scard).join(''):`<p class="empty" style="grid-column:1/-1">${t('none')}</p>`;bind()}
}
function sdetails(){
 const id=+new URLSearchParams(location.search).get('id'),s=SERIES.find(x=>x.id==id),A=$('#app');
 if(!s){A.innerHTML=`<div class="wrap empty"><h2>${t('nf')}</h2><a class="btn p" href="series.html">${t('series')}</a><a class="btn" href="search.html">${t('search')}</a></div>`;return}
 if(window.SSid!=id){window.SSid=id;window.SS=0}
 const eps=s.n[window.SS];document.title=s.t+' — CYARO MOVIE';
 A.innerHTML=`<div class="bd" style="background:${grad(s)}"><div class="bdb" data-im="b:s:${s.id}" style="background:${grad(s)}"></div><div class="wrap dgrid"><div class="poster" data-im="s:${s.id}"><span>${s.t}</span></div><div><div class="meta"><span class="tag">${t(s.g)}</span><span>★ ${fr(s.r)}</span><span>${s.y}</span><span>${s.c}</span><span>${s.n.length} ${plS(s.n.length)}</span><span>${s.n.reduce((a,b)=>a+b)} ${plE(s.n.reduce((a,b)=>a+b))}</span></div><h1 style="font-size:clamp(2rem,5vw,3.4rem);line-height:1.1;margin:10px 0">${s.t}</h1><p style="max-width:620px">${s.s}</p><p style="margin-top:10px"><b>${t('creator')}:</b> ${s.cr}</p><p><b>${t('cast')}:</b> ${s.cast.map(n=>`<a href="actor-details.html?n=${encodeURIComponent(n)}" style="text-decoration:underline">${n}</a>`).join(', ')}</p><div style="margin-top:20px"><button class="btn p" id="pt">${t('watch_ep1')}</button></div></div></div></div>
 ${infoP(s,'s')}<section><div class="wrap"><div class="bar2" role="tablist">${s.n.map((_,i)=>`<button class="btn ${i==window.SS?'p':''}" role="tab" aria-selected="${i==window.SS}" data-ss="${i}">${t('season')} ${i+1}</button>`).join('')}</div><h2 style="margin-top:20px">${t('season')} ${window.SS+1} · ${eps} ${plE(eps)}</h2><div style="display:grid;gap:10px">${Array.from({length:eps},(_,i)=>`<button class="ep" data-ep="${i}"><div class="poster" style="background:${grad(s)};filter:hue-rotate(${(i+window.SS*40)*17}deg)"><span>▶</span></div><div style="text-align:start"><b>${t('ep')} ${i+1}</b><br><small style="color:var(--mt)">~${s.d} ${t('min2')}</small></div></button>`).join('')}</div></div></section>`;
 $('#pt').onclick=()=>location.href=`watch.html?t=s&id=${s.id}&sn=${window.SS||0}&ep=0`;
 document.querySelectorAll('[data-ep]').forEach(b=>b.onclick=()=>location.href=`watch.html?t=s&id=${s.id}&sn=${window.SS||0}&ep=${b.dataset.ep}`);
 document.querySelectorAll('[data-ss]').forEach(b=>b.onclick=()=>{window.SS=+b.dataset.ss;render()});
}
function people(k){
 const key='PF'+k,F=window[key]||(window[key]={q:'',n:'',s:'a'}),all=Object.keys(PEOPLE).filter(n=>PEOPLE[n][2]==k);
 if(window['L'+key]!==lang||!$('#pres')){window['L'+key]=lang;
  $('#app').innerHTML=`<div class="wrap" style="margin-top:28px"><h2>${t(k=='a'?'actors':'directors')}</h2><div class="bar2"><input class="sel" id="b1" type="search" placeholder="${t('search')}"><select class="sel" id="b2" aria-label="${t('nat')}"><option value="">${t('any')}</option>${[...new Set(all.map(n=>PEOPLE[n][0]))].map(c=>`<option value="${c}">${t('n_'+c)}</option>`).join('')}</select><select class="sel" id="b3"><option value="a">${t('sname')}</option><option value="c">${t('nfilms')}</option></select></div><p class="count" id="pc"></p><div class="pgrid" id="pres"></div></div>`;
  [['b1','q'],['b2','n'],['b3','s']].forEach(([i,f])=>{const e=$('#'+i);e.value=F[f];e.oninput=()=>{F[f]=e.value;list()}});
 }
 list();
 function list(){const r=all.filter(n=>(!F.n||PEOPLE[n][0]==F.n)&&n.toLowerCase().includes(F.q.toLowerCase())).sort((a,b)=>F.s=='c'?count(b)-count(a):a.localeCompare(b));$('#pc').textContent=`${r.length} ${t('found')}`;$('#pres').innerHTML=r.length?r.map(pcard).join(''):`<p class="empty" style="grid-column:1/-1">${t('none')}</p>`}
}
function person(){
 const k=document.body.dataset.kind,n=new URLSearchParams(location.search).get('n'),p=PEOPLE[n],A=$('#app');
 if(!p||p[2]!=k){A.innerHTML=`<div class="wrap empty"><h2>${t('nf')}</h2><a class="btn p" href="${k=='a'?'actors':'directors'}.html">${t(k=='a'?'actors':'directors')}</a></div>`;return}
 const ms=MOVIES.filter(m=>DETAILS[m.id].dir==n||DETAILS[m.id].cast.includes(n)),ss=SERIES.filter(x=>x.cast.includes(n));document.title=n+' — CYARO MOVIE';
 A.innerHTML=`<div class="wrap" style="display:flex;gap:28px;align-items:center;margin-top:40px;flex-wrap:wrap"><div style="width:160px">${av(n)}</div><div><h1 style="font-size:clamp(2rem,5vw,3rem);line-height:1.1">${n}</h1><div class="meta" style="margin-top:12px"><span class="tag">${t(k=='a'?'ract':'rdir')}</span><span class="tag">${t('n_'+p[0])}</span><span class="tag">${t('born')}: ${p[1]||'—'}</span><span class="tag">${ms.length+ss.length} ${t('fil')}</span></div></div></div>
 ${ms.length?`<section><div class="wrap"><h2>${t('movies')}</h2><div class="grid">${ms.map(card).join('')}</div></div></section>`:''}${ss.length?`<section><div class="wrap"><h2>${t('series')}</h2><div class="grid">${ss.map(scard).join('')}</div></div></section>`:''}`;
}
render();
