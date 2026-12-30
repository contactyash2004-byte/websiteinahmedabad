/* Every order and enquiry is also written to the shop's own Google Sheet, through a Google Form.
   The form address and its field numbers are in js/config.js (sheet). Empty address = nothing is sent. */
(function(){
var C=window.CONFIG.sheet||{},Q='krishna-unsent';
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname))C={};   // trying the site on this computer is not recorded
function clip(s,n){s=String(s==null?'':s).replace(/\r/g,'').trim();return s.length>n?s.slice(0,n)+'…':s}
function read(){try{return JSON.parse(localStorage.getItem(Q))||[]}catch(e){return []}}
function keep(a){try{a.length?localStorage.setItem(Q,JSON.stringify(a.slice(-10))):localStorage.removeItem(Q)}catch(e){}}
function post(d){return fetch(C.url,{method:'POST',mode:'no-cors',keepalive:true,body:new URLSearchParams(d)})}
/* no signal: keep it on the phone and try again on the next visit */
function go(d){return post(d).catch(function(){var a=read();a.push(d);keep(a)})}
window.TRACK={
  id:function(p){var d=new Date(),z=function(n){return ('0'+n).slice(-2)};return p+z(d.getDate())+z(d.getMonth()+1)+'-'+Math.random().toString(36).slice(2,6).toUpperCase()},
  mobile:function(v){v=v.replace(/[૦-૯]/g,function(c){return c.charCodeAt(0)-0xAE6}).replace(/[०-९]/g,function(c){return c.charCodeAt(0)-0x966}).replace(/\D/g,'').replace(/^(0091|91|0)(?=\d{10}$)/,'');return /^[6-9]\d{9}$/.test(v)?v:''},
  line:function(s){return s.trim().replace(/\s*\n\s*/g,', ')},
  send:function(o){
    if(!C.url)return;o.page=location.host+location.pathname;o.lang={gu:'Gujarati',hi:'Hindi',en:'English'}[document.documentElement.lang]||'';
    var d={};Object.keys(C.f).forEach(function(k){d['entry.'+C.f[k]]=clip(o[k],k==='items'?4000:600)});go(d)}
};
if(C.url){var a=read();if(a.length){keep([]);a.forEach(go)}}
document.addEventListener('click',function(e){var x=e.target.closest('a[href^="tel:"],a[href*="wa.me/"]');if(!x)return;
  TRACK.send(/^tel:/.test(x.getAttribute('href'))?{type:'Call button'}:{type:'WhatsApp button',items:x.hasAttribute('data-wacat')?'Best Food Services (catering)':''})});
})();
