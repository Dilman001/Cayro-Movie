/* Arabic-Indic digits for ratings, years and counts in Arabic and Kurdish pages (titles are left alone) */
(()=>{const D='٠١٢٣٤٥٦٧٨٩',Q='.rate,.mine,.meta span,.card small,.info dd,.count,.qr small,.srow small,.ucard small',R=/[0-9]/;let busy=0;
const fix=()=>{if(busy)return;const app=document.getElementById('app');if(!app||document.documentElement.dir!=='rtl')return;busy=1;
 app.querySelectorAll(Q).forEach(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();){const v=n.nodeValue;if(!R.test(v))continue;n.nodeValue=v.replace(/(\d)\.(\d)/g,'$1٫$2').replace(/\d/g,c=>D[c])}});busy=0};
new MutationObserver(()=>requestAnimationFrame(fix)).observe(document.body,{childList:true,subtree:true,characterData:true});fix()})();
