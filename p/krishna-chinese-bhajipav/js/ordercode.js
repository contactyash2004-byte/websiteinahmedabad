/* A short code for an order, used in the "order page" link of the WhatsApp message (order.html#...).
   It holds only the dishes, the way of pickup, the time and the total. Name, phone, address and note stay in the message itself.
   The second part ends in h (Hindi) or e (English) when the customer ordered in that language; Gujarati adds nothing. */
(function(){
var all=[].concat.apply([],window.MENU.concat(window.ADDON).map(function(c){return c.items.map(function(i){return {i:i,c:c}})})),EX=window.EXTRA.items;
function code(id){var h=7;for(var i=0;i<id.length;i++)h=(h*131+id.charCodeAt(i))%2176782336;return ('0000'+h.toString(36)).slice(-4)}
var by={};all.forEach(function(x){by[code(x.i[0])]=x});
window.ORDERCODE={
  clash:all.length-Object.keys(by).length,
  clock:function(t){var m=/^(\d\d):(\d\d)$/.exec(t||'');return m?(m[1]%12||12)+':'+m[2]+(m[1]<12?' AM':' PM'):''},
  /* rows: [{id,v,q,ex:[[extraId,q]]}] */
  make:function(o){return [o.id,(o.parcel?'p':'t')+(o.note?'n':'')+(o.soup||0)+'c'+(o.chaas||0)+({hi:'h',en:'e'}[o.lang]||''),o.total,o.time?o.time.replace(':','_'):'0'].concat(o.rows.map(function(r){return code(r.id)+r.v+r.q.toString(36)+(r.ex||[]).map(function(e){return '_'+e[0].replace('ad-','')+e[1]}).join('')})).join('.')},
  read:function(s){
    var a=s.replace(/^#/,'').split('.');if(!/^K\d{4}-[A-Z0-9]{2,6}$/.test(a[0])||a.length<5)return null;
    var bad=0,rows=a.slice(4).map(function(r){var p=r.split('_'),x=by[p[0].slice(0,4)],v=+p[0][4],q=parseInt(p[0].slice(5),36);if(!x||x.i[3][v]==null||!(q>0)){bad++;return null}
      return {id:x.i[0],en:x.i[2],gu:x.i[1],size:x.c.v[v],q:q,price:x.i[3][v]*q,ex:p.slice(1).map(function(e){var m=e.match(/^([a-z]+)(\d+)$/),y=m&&EX.filter(function(z){return z[0]==='ad-'+m[1]})[0];if(!y){bad++;return null}return {id:y[0],en:y[2],gu:y[1],q:+m[2],price:y[3][0]*m[2]}}).filter(Boolean),add:x.c===window.ADDON,x:x}}).filter(Boolean);
    return {id:a[0],parcel:a[1][0]==='p',note:a[1].indexOf('n')>0,lang:/h$/.test(a[1])?'hi':/e$/.test(a[1])?'en':'gu',total:+a[2],soup:+(a[1].match(/(\d+)c/)||[])[1]||0,chaas:+(a[1].match(/c(\d+)/)||[])[1]||0,time:ORDERCODE.clock(a[3].replace('_',':')),rows:rows,bad:bad}}
};
})();
