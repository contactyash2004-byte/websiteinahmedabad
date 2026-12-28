(function(){
'use strict';
var C=window.CONFIG,M=window.MENU,D=C.delivery;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var CT=window.CATER,F=C.free,T=window.I18N,LG={gu:0,hi:1,en:2},lang='gu';
try{var ln=(location.search.match(/[?&]lang=(gu|hi|en)/)||[])[1]||localStorage.getItem('krishna-lang');if(ln in LG)lang=ln}catch(e){}
/* text in the chosen language; {name} parts are filled from v or config */
function t(k,v){var x=T[k][LG[lang]];return x.replace(/\{(\w+)\}/g,function(m,n){return v&&n in v?v[n]:n==='free'?D.freeKm:n==='extra'?rs(D.perExtraKm):n==='max'?D.maxKm:n==='phone'?C.phoneText:n==='tel'?'tel:'+C.phone:n==='items'?Object.keys(ITEMS).length:n==='cc'?CT.length:n==='cn'?CT.reduce(function(a,c){return a+c.items.length},0):m})}
function nm(it){return lang==='hi'?HI[it.id]:lang==='en'?it.en:it.gu}
function sub(it){return lang==='en'?'':it.en}
var rs=function(n){return '₹'+n};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

/* ---------- state ---------- */
var ITEMS={};M.forEach(function(c){c.items.forEach(function(i){ITEMS[i[0]]={id:i[0],gu:i[1],en:i[2],p:i[3],f:i[4]||'',cat:c}})});
var S={cart:{},mode:'',km:null};
try{var old=JSON.parse(localStorage.getItem('krishna-cart')||'null');if(old&&old.cart){Object.keys(old.cart).forEach(function(k){var a=k.split('|'),it=ITEMS[a[0]];if(it&&it.p[a[1]]!=null&&old.cart[k]>0)S.cart[k]=old.cart[k]});S.mode=old.mode||'';S.km=typeof old.km==='number'?old.km:null}}catch(e){}
function save(){try{localStorage.setItem('krishna-cart',JSON.stringify(S))}catch(e){}}

/* ---------- price maths ---------- */
function deliveryFee(km){           // null = distance not chosen, -1 = too far, call us
  if(km==null)return null;
  if(km>D.maxKm)return -1;
  if(km<=D.freeKm)return 0;
  return Math.ceil(+(km-D.freeKm).toFixed(2))*D.perExtraKm;
}
function totals(){
  var sub=0,n=0;Object.keys(S.cart).forEach(function(k){var a=k.split('|');sub+=ITEMS[a[0]].p[a[1]]*S.cart[k];n+=S.cart[k]});
  var fee=S.mode==='delivery'?deliveryFee(S.km):0;
  return {n:n,sub:sub,fee:fee,total:sub+(fee>0?fee:0)};
}
/* ---------- free with the order ---------- */
function chaasOk(it,v){return F.chaasOn.indexOf(it.cat.v[v])>=0}
function gifts(){
  var t=totals(),c=0;Object.keys(S.cart).forEach(function(k){var a=k.split('|');if(chaasOk(ITEMS[a[0]],a[1]))c+=S.cart[k]});
  return {soup:t.n&&t.sub>=F.minOrder?F.soupPerOrder:0,chaas:c};
}
window.KRISHNA={fee:deliveryFee,totals:totals,gifts:gifts,state:S};

/* ---------- menu ---------- */
function vlabel(it,v){var l=it.cat.v[v];return l?t(l):''}
function ctrl(it,v){
  var k=it.id+'|'+v,q=S.cart[k]||0,name=nm(it)+(it.cat.v[v]?' '+t(it.cat.v[v]):'');
  return q?'<span class="step"><button data-dec="'+k+'" aria-label="'+t('rem')+': '+esc(name)+'">−</button><b aria-live="polite">'+q+'</b><button data-inc="'+k+'" aria-label="'+t('add')+': '+esc(name)+'">+</button></span>'
          :'<button class="add" data-inc="'+k+'" aria-label="'+t('add')+': '+esc(name)+'">+</button>';
}
function card(it){
  var tag=it.f==='s'?'<span class="tag">'+t('special')+'</span>':'';
  var note=it.f==='j'?t('n_j'):it.f==='d'?t('n_d'):it.id==='sp-manchow'?t('n_f'):'';if(note)note='<p class="note">'+note+'</p>';
  return '<article class="card" data-id="'+it.id+'"><div class="ph"><img src="img/menu/'+it.id+'.webp" alt="'+esc(nm(it))+'" width="560" height="560" loading="lazy" decoding="async">'+tag+'</div><div class="bd"><h4>'+nm(it)+'</h4>'+(sub(it)?'<p class="en">'+esc(sub(it))+'</p>':'')+note+'<div class="vs">'+
    it.p.map(function(p,v){return p==null?'':'<div class="v"><span class="pr">'+(vlabel(it,v)?'<small>'+vlabel(it,v)+'</small>':'')+'<b>'+rs(p)+'</b>'+(chaasOk(it,v)?'<em>'+t('chaastag')+'</em>':'')+'</span><span class="ct" data-k="'+it.id+'|'+v+'">'+ctrl(it,v)+'</span></div>'}).join('')+'</div></div></article>';
}
function renderMenu(){
  var cn=function(c){return lang==='hi'?HI[c.id]:lang==='en'?c.en:c.gu};
  var BAN='<div class="wok"><video src="video/wok.mp4" poster="video/wok.jpg" muted loop playsinline preload="none"></video><div><b>'+t('wok1')+'</b><span>'+t('wok2')+'</span></div></div>';
  $('#list').innerHTML=M.map(function(c){return (c.id==='noodles'?BAN:'')+'<section class="cat" id="c-'+c.id+'"><h3>'+cn(c)+'</h3><div class="grid">'+c.items.map(function(i){return card(ITEMS[i[0]])}).join('')+'</div></section>'}).join('');
  $('#chips').innerHTML=M.map(function(c){return '<a href="#c-'+c.id+'" data-c="'+c.id+'"><b>'+cn(c)+'</b></a>'}).join('');
  $('#circles').innerHTML=M.map(function(c){return '<a href="#c-'+c.id+'" draggable="false"><img src="img/menu/'+c.pic+'.webp" alt="" width="560" height="560" loading="lazy" draggable="false"><b>'+cn(c)+'</b></a>'}).join('');
  $('#specials').innerHTML=['bp-special','mn-special','nd-special','pl-special','by-special','mp-special','bh-special','rc-special','sd-chinese'].map(function(id){return card(ITEMS[id])}).join('');
  spy.disconnect();$$('.cat').forEach(function(s){spy.observe(s)});
  if(vidIO)vidIO.disconnect();
  var vid=$('.wok video');
  if(!still){vidIO=new IntersectionObserver(function(e){if(e[0].isIntersecting){var p=vid.play();if(p)p.catch(function(){})}else vid.pause()});vidIO.observe(vid)}
}
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,vidIO;

/* three quick picks in the empty cart; catering highlights */
function renderExtra(){
  $('#quick').innerHTML=['bp-special|1','nd-hakka|1','mn-dry|1'].map(function(k){var a=k.split('|'),it=ITEMS[a[0]];return '<li><img src="img/menu/'+it.id+'.webp" alt="" width="52" height="52" loading="lazy"><div><b>'+nm(it)+'</b><span>'+t(it.cat.v[a[1]])+(chaasOk(it,a[1])?' <em>'+t('chaastag')+'</em>':'')+'</span></div><strong>'+rs(it.p[a[1]])+'</strong><span class="ct" data-k="'+k+'">'+ctrl(it,+a[1])+'</span></li>'}).join('');
  var L=LG[lang];
  $('#ctiles').innerHTML=CT.map(function(c){return '<a href="catering.html#c-'+c.id+'"><img src="img/cater/'+c.id+'.webp" alt="" width="640" height="640" loading="lazy"><b>'+c.n[L]+'</b><span>'+t('found',{n:c.items.length})+'</span></a>'}).join('');
  $$('[data-cats]').forEach(function(x){var n=+x.dataset.cats;x.innerHTML=CT.filter(function(c){return ['farsan','sabzi','chaat','chinese','bengali','halwa'].indexOf(c.id)>=0}).slice(0,n).map(function(c){return '<a href="catering.html#c-'+c.id+'">'+c.n[L]+'</a>'}).join('')+'<a href="catering.html">'+t('more_c',{n:CT.length-n})+'</a>'});
}
/* jump to a category even while a search is on */
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#c-"]');if(!a)return;e.preventDefault();clearSearch();var t=$(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});

/* scroll spy */
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var id=e.target.id.slice(2);$$('#chips a').forEach(function(a){var on=a.dataset.c===id;a.classList.toggle('on',on);if(on){var b=$('#chips');if(b.scrollWidth>b.clientWidth)b.scrollTo({left:a.offsetLeft-b.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}})}})},{rootMargin:'-25% 0px -70% 0px'});

/* ---------- search (English, Gujarati, common spellings) ---------- */
function norm(s){return s.toLowerCase().replace(/़/g,'').replace(/[ंँ]/g,'').replace(/ी/g,'ि').replace(/ू/g,'ु').replace(/भाजि *पाव/g,'भाजिपाव').replace(/[ંઁ.()&/-]/g,' ').replace(/ઊ/g,'ઉ').replace(/ી/g,'િ').replace(/ૂ/g,'ુ').replace(/દાલ/g,'દાળ').replace(/ભેલ/g,'ભેળ')
  .replace(/sche?z?wa?n|szechuan|sezwan|shezwan/g,'schezwan').replace(/grevy/g,'gravy').replace(/pulao|pulaw/g,'pulav').replace(/chill?[iy]+/g,'chilli').replace(/chutney/g,'chatni').replace(/m[au]nch[ou]rian/g,'manchurian').replace(/tawa/g,'tava').replace(/\bnan\b/g,'naan').replace(/ભાજિ *પાઉ|ભાજિ *પાવ/g,'ભાજિપાઉ').replace(/\s+/g,' ').trim()}
function near(a,b){if(b.indexOf(a)>=0)return true;if(a.length<4||Math.abs(a.length-b.length)>1)return false;var i=0,j=0,d=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++}else if(a[i]===b[j+1]&&a[i+1]===b[j]){d++;i+=2;j+=2}else{if(++d>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++}}}return d+(a.length-i)+(b.length-j)<=1}
Object.keys(ITEMS).forEach(function(k){var i=ITEMS[k];i.idx=norm([i.en,i.gu,HI[i.id],i.cat.en,i.cat.gu,HI[i.cat.id],i.cat.k].join(' ')).split(' ')});
var q=$('#q');
var fl='';
var FL={s:function(i){return i.f==='s'},c:function(i){return i.p.some(function(p,v){return p!=null&&chaasOk(i,v)})},u:function(i){return i.p.some(function(p){return p!=null&&p<=100})},p:function(i){return /paneer/i.test(i.en)},z:function(i){return /cheese/i.test(i.en)}};
function search(){
  var w=norm(q.value).split(' ').filter(Boolean),n=0,on=!!(w.length||fl);document.body.classList.toggle('searching',on);
  $$('#list .card').forEach(function(c){var it=ITEMS[c.dataset.id],ok=(!fl||FL[fl](it))&&w.every(function(y){return it.idx.some(function(x){return near(y,x)})});c.hidden=!ok;if(ok)n++});
  $$('#list .cat').forEach(function(s){s.hidden=!$$('.card',s).some(function(c){return !c.hidden})});
  $$('#flt button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===fl)});
  $('#none').hidden=n>0;$('#clear').hidden=!q.value;$('#count').textContent=on?t('found',{n:n}):'';
}
$('#flt').onclick=function(e){var b=e.target.closest('[data-f]');if(b){fl=fl===b.dataset.f?'':b.dataset.f;search()}};
$('#seefull').onclick=function(){q.value='';fl='c';search();$('#menu').scrollIntoView({behavior:'smooth'})};
function clearSearch(){if(q.value||fl){q.value='';fl='';search()}}
q.addEventListener('input',function(){search();var m=$('#menu').getBoundingClientRect().top;if(q.value&&(m>120||m<-200))$('#menu').scrollIntoView()});
$('#clear').onclick=function(){clearSearch();q.focus()};
$('#searchform').addEventListener('submit',function(e){e.preventDefault();q.blur()});

/* ---------- cart ---------- */
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-inc],[data-dec]');if(!b)return;
  var k=b.dataset.inc||b.dataset.dec,inc=!!b.dataset.inc,host=b.closest('.ct');
  var g0=gifts();S.cart[k]=(S.cart[k]||0)+(inc?1:-1);if(S.cart[k]<=0)delete S.cart[k];
  update();var g1=gifts();if(g1.chaas>g0.chaas)toast(t('toast_chaas'),'chaas');else if(g1.soup>g0.soup)toast(t('toast_soup'),'soup');
  // keep keyboard focus on the control that was just re-drawn
  if(host){var n=$('[data-k="'+k+'"] '+(inc?'[data-inc]':'[data-dec],[data-inc]'),host.closest('.cartbox')?$('#lines'):host.closest('section'));if(n)n.focus({preventScroll:true})}
});
var GI={soup:'img/menu/sp-manchow.webp',chaas:'img/ui/chaas-sm.webp'},tt;
function toast(m,k){var x=$('#toast');x.innerHTML='<img src="'+GI[k]+'" alt="" width="44" height="44">'+m;x.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){x.classList.remove('on')},2600)}
function setMode(m){S.mode=m;update()}
document.addEventListener('click',function(e){var b=e.target.closest('[data-mode]');if(b){setMode(b.dataset.mode);if(b.dataset.go)$('#menu').scrollIntoView({behavior:'smooth'})}});

var chipsKm=[D.freeKm,D.freeKm+1,D.freeKm+2,D.freeKm+3];
function renderKm(){$('#kms').innerHTML=chipsKm.map(function(k,i){return '<button type="button" data-km="'+k+'"><b>'+(i?k+' km':t('upto',{n:k}))+'</b><span>'+(i?'+'+rs(deliveryFee(k)):t('s_free'))+'</span></button>'}).join('')}
$('#kms').onclick=function(e){var b=e.target.closest('[data-km]');if(b){S.km=+b.dataset.km;$('#km').value=S.km;$('#geo').textContent='';update()}};
$('#km').oninput=function(){var v=parseFloat(this.value);S.km=v>0?v:null;$('#geo').textContent='';update()};
$('#loc').onclick=function(){
  var g=$('#geo');if(!navigator.geolocation){g.textContent=t('geo3');return}
  g.textContent=t('geo1');
  navigator.geolocation.getCurrentPosition(function(p){
    var r=Math.PI/180,a=Math.pow(Math.sin((p.coords.latitude-C.shopLat)*r/2),2)+Math.cos(C.shopLat*r)*Math.cos(p.coords.latitude*r)*Math.pow(Math.sin((p.coords.longitude-C.shopLng)*r/2),2);
    S.km=Math.max(.5,Math.round(12742*Math.asin(Math.sqrt(a))*D.roadFactor*2)/2);$('#km').value=S.km;g.textContent=t('geo2',{n:S.km});update();
  },function(){g.textContent=t('geo3')},{timeout:9000});
};

function update(){
  save();var o=totals(),del=S.mode==='delivery';
  $$('.ct').forEach(function(h){var a=h.dataset.k.split('|');var q=S.cart[h.dataset.k]||0;if(h.dataset.q!==String(q)){h.innerHTML=ctrl(ITEMS[a[0]],+a[1]);h.dataset.q=q}});
  $$('#list .card,#specials .card').forEach(function(c){c.classList.toggle('has',ITEMS[c.dataset.id].p.some(function(p,v){return S.cart[c.dataset.id+'|'+v]}))});
  $('#lines').innerHTML=Object.keys(S.cart).map(function(k){var a=k.split('|'),it=ITEMS[a[0]];return '<li><img src="img/menu/'+it.id+'.webp" alt="" width="52" height="52"><div><b>'+nm(it)+'</b><span>'+(it.cat.v[a[1]]?t(it.cat.v[a[1]]):'')+'</span><em>'+rs(it.p[a[1]]*S.cart[k])+'</em></div><span class="ct" data-k="'+k+'" data-q="'+S.cart[k]+'">'+ctrl(it,+a[1])+'</span></li>'}).join('');
  var g=gifts(),gl=function(k,n,was){return n?'<li><img src="'+GI[k]+'" alt="" width="52" height="52"><div><b>'+n+' × '+t('g_'+k)+'</b><span>'+t('g_from')+'</span></div><em>'+(was?'<s>'+rs(was)+'</s> ':'')+t('s_free')+'</em></li>':''};
  $('#gifts').innerHTML=gl('soup',g.soup,ITEMS['sp-manchow'].p[0]*g.soup)+gl('chaas',g.chaas,0);$('#hint').hidden=!(o.n&&!g.chaas);
  document.body.classList.toggle('empty',!o.n);
  $$('[data-mode]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.mode===S.mode)});
  $$('.only-delivery').forEach(function(x){x.hidden=!del});$$('.only-takeaway').forEach(function(x){x.hidden=S.mode!=='takeaway'});
  $$('#kms button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.km===S.km)});
  $('#sSub').textContent=rs(o.sub);
  var f=$('#sFee'),l=$('#sFeeL');
  if(S.mode==='takeaway'){l.textContent=t('takeaway');f.textContent=t('nochg')}
  else if(!del){l.textContent=t('which');f.textContent=t('pick')}
  else{l.textContent=t('del')+(S.km?' ('+S.km+' km)':'');f.textContent=o.fee===null?t('pickkm'):o.fee===-1?t('callus'):o.fee===0?t('s_free'):rs(o.fee)}
  $('#far').hidden=!(del&&o.fee===-1);
  $('#sTot').textContent=rs(o.total);
  $('#bar').hidden=!o.n;$('#barN').textContent=t('found',{n:o.n});$('#barT').textContent=rs(o.total);
  $$('.badge').forEach(function(b){b.textContent=o.n;b.hidden=!o.n});
}
function err(m,el){$('#err').textContent=m;if(el)el.focus()}
$('#order').addEventListener('submit',function(e){
  e.preventDefault();err('');var o=totals(),g=gifts(),f=this,del=S.mode==='delivery';
  if(!o.n)return err(t('er_empty'));
  if(!S.mode)return err(t('er_mode'),$('#cart [data-mode]'));
  if(del&&o.fee===null)return err(t('er_km'),$('#km'));
  if(del&&o.fee===-1)return err(t('er_far'));
  if(!f.name.value.trim())return err(t('er_name'),f.name);
  if(del&&!f.addr.value.trim())return err(t('er_addr'),f.addr);
  var L=['*નવો ઓર્ડર / New order*',del?'*હોમ ડિલિવરી / Home delivery*':'*ટેકઅવે / Takeaway*',''];
  Object.keys(S.cart).forEach(function(k,i){var a=k.split('|'),it=ITEMS[a[0]];L.push((i+1)+'. '+it.en+(it.cat.v[a[1]]?' ('+it.cat.v[a[1]]+')':'')+' x '+S.cart[k]+' = '+rs(it.p[a[1]]*S.cart[k]))});
  if(g.soup||g.chaas)L.push('');if(g.soup)L.push('ફ્રી / FREE: '+g.soup+' x Manchow Soup');if(g.chaas)L.push('ફ્રી / FREE: '+g.chaas+' x છાશ / Chaas glass');
  L.push('','Items: '+rs(o.sub));if(del)L.push('Delivery ('+S.km+' km): '+(o.fee?rs(o.fee):'Free'));L.push('*Total: '+rs(o.total)+'*','','નામ / Name: '+f.name.value.trim());
  if(del)L.push('સરનામું / Address: '+f.addr.value.trim());else if(f.time.value)L.push('Pickup time: '+f.time.value);
  if(f.note.value.trim())L.push('સૂચના / Note: '+f.note.value.trim());
  wa(L.join('\n'));
});
function wa(m){var u='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(m);window.KRISHNA.lastWa=m;window.open(u,'_blank','noopener')}
$$('[data-undh]').forEach(function(b){b.onclick=function(){wa('*ઊંધિયું / Undhiyu: '+b.dataset.undh+'*\n+ જલેબી ફ્રી / FREE Jalebi: '+(b.dataset.undh==='1 kg'?2:1)+' packet\n\nભાવ જણાવશો? / Please share the price.')}});

/* ---------- cart sheet (phone / tablet) ---------- */
var cart=$('#cart'),wide=matchMedia('(min-width:1140px)'),last;
function open(){if(wide.matches){cart.scrollIntoView({block:'nearest'});return}last=document.activeElement;document.body.classList.add('sheet');cart.setAttribute('role','dialog');cart.setAttribute('aria-modal','true');$('#close').focus()}
function close(){if(!document.body.classList.contains('sheet'))return;document.body.classList.remove('sheet');cart.removeAttribute('role');cart.removeAttribute('aria-modal');if(last)last.focus({preventScroll:true})}
$$('[data-cart]').forEach(function(b){b.onclick=open});$('#close').onclick=close;$('#shade').onclick=close;$('#emenu').onclick=close;$('#more').onclick=close;
document.addEventListener('keydown',function(e){
  if(!document.body.classList.contains('sheet'))return;if(e.key==='Escape')return close();
  if(e.key==='Tab'){var f=$$('button,input,textarea,a[href]',cart).filter(function(x){return x.offsetParent});if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}
});
wide.addEventListener('change',close);

/* ---------- sideways rows: arrows, mouse drag ---------- */
var arrows=$$('.arr').map(function(h){
  var r=$('#'+h.dataset.for);
  h.innerHTML='<button data-d="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button data-d="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';
  var b=$$('button',h),bar=r.id==='specials'&&$('#swipe b'),sync=function(){var m=r.scrollWidth-r.clientWidth;if(bar){var w=r.clientWidth/r.scrollWidth*100;bar.style.width=w+'%';bar.style.left=(m>0?r.scrollLeft/m:0)*(100-w)+'%';if(r.scrollLeft>30)r.classList.remove('nudge')}h.hidden=m<4;b[0].disabled=r.scrollLeft<4;b[1].disabled=r.scrollLeft>m-4};
  h.onclick=function(e){var x=e.target.closest('button');if(x)r.scrollBy({left:x.dataset.d*r.clientWidth*.8,behavior:still?'auto':'smooth'})};
  r.addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);
  var from=null,left=0,moved=false;
  r.addEventListener('dragstart',function(e){e.preventDefault()});
  r.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button===0){from=e.clientX;left=r.scrollLeft;moved=false}});
  addEventListener('pointermove',function(e){if(from===null)return;var d=e.clientX-from;if(!moved&&Math.abs(d)>6){moved=true;r.classList.add('drag')}if(moved)r.scrollLeft=left-d});
  addEventListener('pointerup',function(){if(from===null)return;from=null;r.classList.remove('drag');setTimeout(function(){moved=false},0)});
  r.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation()}},true);
  return function(){b[0].setAttribute('aria-label',t('prev'));b[1].setAttribute('aria-label',t('next'));sync()};
});

/* phones: when the specials come into view, slide them a little so people see that the row moves */
if(!still&&matchMedia('(max-width:899px)').matches){var nio=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;nio.disconnect();var r=$('#specials');if(r.scrollLeft<4){r.classList.add('nudge');setTimeout(function(){r.classList.remove('nudge')},3600)}},{threshold:.55});nio.observe($('#specials'))}

/* ---------- details from config ---------- */
$$('[data-tel]').forEach(function(a){a.href='tel:'+C.phone});$$('[data-ph]').forEach(function(a){a.textContent=C.phoneText});
$$('[data-map]').forEach(function(a){a.href=C.mapUrl});$$('[data-ig]').forEach(function(a){a.href=C.instagram});$$('[data-zomato]').forEach(function(a){a.href=C.zomatoUrl});
var h12=function(h){return (h%12||12)+' '+(h<12?'AM':'PM')};
$$('[data-hours]').forEach(function(a){a.textContent=h12(C.openHour)+' – '+h12(C.closeHour)});
var hr=+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hour12:false,timeZone:'Asia/Kolkata'}).format(new Date())%24,isOpen=hr>=C.openHour&&hr<C.closeHour;
$('#status').classList.toggle('shut',!isOpen);
$('#credits').innerHTML=(window.CREDITS||[]).map(function(c){return '<li><a href="'+esc(c[3])+'" target="_blank" rel="noopener">'+esc(c[0])+'</a>, '+esc(c[1])+', '+esc(c[2])+'</li>'}).join('');
if(S.km)$('#km').value=S.km;

/* ---------- language ---------- */
function setLang(l){
  lang=l;try{localStorage.setItem('krishna-lang',l)}catch(e){}
  document.documentElement.lang=l;document.title=t('title');
  $$('[data-t]').forEach(function(e){e.innerHTML=t(e.dataset.t)});
  $$('[data-tp]').forEach(function(e){e.placeholder=t(e.dataset.tp)});
  $$('[data-ta]').forEach(function(e){e.setAttribute('aria-label',t(e.dataset.ta))});
  $$('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});
  $('#status').innerHTML=t(isOpen?'open':'shut',{h:h12(isOpen?C.closeHour:C.openHour)});
  $('#geo').textContent='';$('#err').textContent='';
  renderMenu();renderExtra();renderKm();update();search();arrows.forEach(function(f){f()});
}
$$('[data-lang]').forEach(function(b){b.onclick=function(){setLang(b.dataset.lang)}});
setLang(lang);

/* ---------- soft entrance while scrolling ---------- */
if(!still){
  var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  $$('.of,.undh,.steps li,.wy,.ctiles a,.avis,.atxt,.faq details').forEach(function(x){if(x.getBoundingClientRect().top>innerHeight){x.classList.add('rv');rv.observe(x)}});
}
})();
