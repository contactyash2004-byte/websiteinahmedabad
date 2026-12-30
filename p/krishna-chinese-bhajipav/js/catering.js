(function(){
'use strict';
var C=window.CONFIG,M=window.CATER,T=window.I18N,LG={gu:0,hi:1,en:2},lang='gu',SHOW=10;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
try{var ln=(location.search.match(/[?&]lang=(gu|hi|en)/)||[])[1]||localStorage.getItem('krishna-lang');if(ln in LG)lang=ln}catch(e){}
var ALL={},total=0;M.forEach(function(c){c.items.forEach(function(x){ALL[c.id+'|'+x[2]]={c:c,x:x};total++})});
function t(k,v){return T[k][LG[lang]].replace(/\{(\w+)\}/g,function(m,n){return v&&n in v?v[n]:n==='cn'?C.cateringCount:n==='cc'?M.length:n==='phone'?C.phoneText:m})}
/* picked dishes: key = section|English name, so a language change keeps them */
var P={};try{(JSON.parse(localStorage.getItem('krishna-cater')||'[]')).forEach(function(k){if(ALL[k])P[k]=1})}catch(e){}
var opened={};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function render(){
  var L=LG[lang];
  $('#cats').innerHTML=M.map(function(c){return '<section class="cc'+(opened[c.id]?' all':'')+'" id="c-'+c.id+'"><div class="cch"><img src="img/cater/'+c.id+'.webp" alt="" width="640" height="640" loading="lazy"><h3>'+c.n[L]+'<small>'+t('found',{n:c.items.length})+'</small></h3></div><div class="cis">'+c.items.map(function(x,i){var k=c.id+'|'+x[2];return '<button type="button" class="ci'+(i>=SHOW?' x':'')+'" data-k="'+esc(k)+'" aria-pressed="'+!!P[k]+'"><b>'+x[L]+'</b>'+(L===2?'':'<small>'+x[2]+'</small>')+'</button>'}).join('')+'</div>'+(c.items.length>SHOW?'<button type="button" class="mr" data-m="'+c.id+'">'+t(opened[c.id]?'c_less':'c_all',{n:c.items.length})+'</button>':'')+'</section>'}).join('');
  $('#chips').innerHTML=M.map(function(c){return '<a href="#c-'+c.id+'" data-c="'+c.id+'"><b>'+c.n[L]+'</b></a>'}).join('');
  spy.disconnect();$$('.cc').forEach(function(s){spy.observe(s)});
}
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var id=e.target.id.slice(2);$$('#chips a').forEach(function(a){var on=a.dataset.c===id;a.classList.toggle('on',on);if(on){var b=$('#chips');b.scrollTo({left:a.offsetLeft-b.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}})})},{rootMargin:'-28% 0px -68% 0px'});
function picks(){
  var ks=Object.keys(ALL).filter(function(k){return P[k]}),L=LG[lang];try{localStorage.setItem('krishna-cater',JSON.stringify(ks))}catch(e){}
  $$('.ci').forEach(function(b){b.setAttribute('aria-pressed',!!P[b.dataset.k])});
  $('#picks').innerHTML=M.map(function(c){var a=ks.filter(function(k){return ALL[k].c===c});return a.length?'<div class="pg"><b>'+c.n[L]+'</b>'+a.map(function(k){return '<button type="button" data-rm="'+esc(k)+'" aria-label="'+t('c_clear')+': '+esc(ALL[k].x[L])+'">'+ALL[k].x[L]+' <i>×</i></button>'}).join('')+'</div>':''}).join('');
  $('#pnone').hidden=$('#wipe').hidden=false;$('#pnone').hidden=!!ks.length;$('#wipe').hidden=!ks.length;
  $('#pn').textContent=ks.length||'';$('#pn').hidden=!ks.length;
  $('#cbar').hidden=!ks.length;$('#cbn').textContent=t('c_bar',{n:ks.length});document.body.classList.toggle('haspick',!!ks.length);
  return ks;
}
document.addEventListener('click',function(e){
  var b=e.target.closest('.ci');if(b){var k=b.dataset.k;if(P[k])delete P[k];else P[k]=1;picks();return}
  b=e.target.closest('[data-rm]');if(b){delete P[b.dataset.rm];picks();return}
  b=e.target.closest('[data-m]');if(b){var id=b.dataset.m,s=$('#c-'+id);opened[id]=!opened[id];s.classList.toggle('all',opened[id]);b.textContent=t(opened[id]?'c_less':'c_all',{n:$$('.ci',s).length});if(!opened[id])s.scrollIntoView({block:'start'});return}
  b=e.target.closest('#chips a');if(b)clear();
});
$('#wipe').onclick=function(){P={};picks()};
/* search in all three languages */
function norm(s){return s.toLowerCase().replace(/[़ंँંઁ]/g,'').replace(/[ीી]/g,function(c){return c==='ी'?'ि':'િ'}).replace(/[ूૂ]/g,function(c){return c==='ू'?'ु':'ુ'}).replace(/ઊ/g,'ઉ').replace(/chh/g,'ch').replace(/aa/g,'a').replace(/ee/g,'i').replace(/oo/g,'u').replace(/w/g,'v').replace(/\s+/g,' ').trim()}
Object.keys(ALL).forEach(function(k){var a=ALL[k];a.i=norm(a.x.join(' ')+' '+a.c.n.join(' '))});
var q=$('#q'),hits=0;window.FOUND=function(){return hits};
function search(){
  var w=norm(q.value).split(' ').filter(Boolean),n=0;document.body.classList.toggle('searching',!!w.length);
  [0,1].forEach(function(by){if(n||by&&!w.length)return;$$('.ci').forEach(function(b){var a=ALL[b.dataset.k],ok=w.every(function(y){return by?SOUND(y,a.s||(a.s=a.i.split(' ').map(PH))):a.i.indexOf(y)>=0});b.hidden=!ok;if(ok)n++})});hits=n;
  $$('.cc').forEach(function(s){s.hidden=!$('.ci:not([hidden])',s)});
  $('#none').hidden=n>0;$('#clear').hidden=!q.value;$('#count').textContent=w.length?t('found',{n:n}):'';
}
function clear(){if(q.value){q.value='';search()}}
q.oninput=function(){search();var y=$('#cmenu').getBoundingClientRect().top;if(q.value&&(y>140||y<-200))$('#cmenu').scrollIntoView({behavior:'instant'})};
$('#clear').onclick=function(){clear();q.focus()};$('#searchform').onsubmit=function(e){e.preventDefault();q.blur()};

$('#catform').addEventListener('submit',function(e){
  e.preventDefault();var f=this,er=$('#err'),ks=picks();er.textContent='';
  if(!(+f.guests.value>0)){er.textContent=t('er_guests');f.guests.focus();return}
  if(!f.cname.value.trim()){er.textContent=t('er_name');f.cname.focus();return}
  var bad=function(k,el){er.textContent=t(k);el.focus()},md=TRACK.mobile(f.mobile.value);
  if(!md)return bad('er_mob',f.mobile);if(f.addr.value.trim().length<5)return bad('er_addr',f.addr);if(f.mail.value.trim()&&!f.mail.checkValidity())return bad('er_mail',f.mail);
  var id=TRACK.id('B');
  var L=['*Best Food Services*','કેટરિંગ પૂછપરછ / Catering enquiry #'+id,'','નામ / Name: '+f.cname.value.trim(),'મોબાઈલ / Mobile: '+md,'પ્રસંગનું સરનામું / Event address: '+TRACK.line(f.addr.value)];
  if(f.mail.value.trim())L.push('Email: '+f.mail.value.trim());
  if(f.occ.value)L.push('પ્રસંગ / Occasion: '+f.occ.value);
  if(f.date.value)L.push('તારીખ / Date: '+f.date.value.split('-').reverse().join('-'));
  L.push('મહેમાન / Guests: '+f.guests.value);
  if(ks.length){L.push('','*પસંદ કરેલી વાનગી / Dishes: '+ks.length+'*');M.forEach(function(c){var a=ks.filter(function(k){return ALL[k].c===c});if(a.length)L.push('*'+c.n[2]+':* '+a.map(function(k){return ALL[k].x[2]}).join(', '))})}
  if(f.cnote.value.trim())L.push('','વિગત / Details: '+f.cnote.value.trim());
  L.push('','ભાવ જણાવશો? / Please share the price.');
  TRACK.send({type:'Catering enquiry',id:id,name:f.cname.value,mobile:md,address:f.addr.value,email:f.mail.value,how:(f.occ.value.split(' / ')[1]||'')+(f.occ.value?', ':'')+f.guests.value+' guests',when:f.date.value.split('-').reverse().join('-'),
    items:ks.map(function(k){return ALL[k].x[2]}).join(', '),note:f.cnote.value,source:f.src.value});
  var m=L.join('\n');window.KCATER.lastWa=m;window.open('https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(m),'_blank','noopener');
});
window.KCATER={picks:function(){return Object.keys(P)},total:total};
$('#catform').date.min=new Date().toISOString().slice(0,10);
$$('[data-tel]').forEach(function(a){a.href='tel:'+C.phone});$$('[data-ph]').forEach(function(a){a.textContent=C.phoneText});$$('[data-map]').forEach(function(a){a.href=C.mapUrl});$$('[data-ig]').forEach(function(a){a.href=C.instagram});

function setLang(l){
  lang=l;try{localStorage.setItem('krishna-lang',l)}catch(e){}
  document.documentElement.lang=l;document.title=t('c_title');
  $$('[data-t]').forEach(function(e){var v=t(e.dataset.t);if(e.innerHTML!==v)e.innerHTML=v});$$('[data-tp]').forEach(function(e){e.placeholder=t(e.dataset.tp)});$$('[data-ta]').forEach(function(e){e.setAttribute('aria-label',t(e.dataset.ta))});
  $$('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});$('#err').textContent='';
  render();picks();search();
}
$$('[data-lang]').forEach(function(b){b.onclick=function(){setLang(b.dataset.lang)}});
/* opened from a tile on the home page: show that whole section */
var h=location.hash.slice(3);if(/^#c-/.test(location.hash)&&M.some(function(c){return c.id===h}))opened[h]=true;
setLang(lang);
if(opened[h])setTimeout(function(){$('#c-'+h).scrollIntoView({behavior:'instant'})},60);
/* hide the bottom bar while the form itself is on screen */
new IntersectionObserver(function(e){document.body.classList.toggle('atform',e[0].isIntersecting)},{rootMargin:'0px 0px -20% 0px'}).observe($('#ask'));
})();
