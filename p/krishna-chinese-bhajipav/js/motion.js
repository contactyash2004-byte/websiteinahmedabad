/* Movement layer: see css/motion.css. The site works the same without this file. */
(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* pause whatever is off screen */
var zz=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('zz',!e.isIntersecting)})},{rootMargin:'80px'});

/* running strip, filled with the dishes shown under Krishna Special */
var sp=$('#specials'),hero=$('.hero'),tick;
if(sp&&hero){tick=document.createElement('div');tick.className='tick';tick.setAttribute('aria-hidden','true');tick.innerHTML='<div><p></p></div>';($('.kpt')||hero).after(tick);zz.observe(tick)}
function strip(){
  var h=$$('#specials .card').map(function(c){return '<span><img src="'+c.querySelector('img').getAttribute('src')+'" alt="" width="42" height="42">'+c.querySelector('h4').innerHTML+'</span>'}).join('');
  tick.querySelector('p').innerHTML=h+h;
}
if(still){if(tick)strip();return}

/* light round the border */
function ring(x){if(x.querySelector(':scope>.ring'))return;var i=document.createElement('i');i.className='ring';i.setAttribute('aria-hidden','true');x.appendChild(i);zz.observe(i)}
$$('.hero,.of,.wy,.undh,.chero').forEach(ring);

/* cards come in one after another */
var pop=new IntersectionObserver(function(es){var n=0;es.forEach(function(e){if(!e.isIntersecting)return;var x=e.target;pop.unobserve(x);x.style.setProperty('--dl',Math.min(n++,6)*.07+'s');x.classList.add('go');setTimeout(function(){x.classList.remove('pp','go');x.style.removeProperty('--dl')},1300)})},{rootMargin:'0px 0px -6% 0px'});
function arm(s){$$(s).forEach(function(x){if(x.getBoundingClientRect().top>innerHeight){x.classList.add('pp');pop.observe(x)}})}
arm('.wrap>h2,.hrow h2,#list .cat>h3,.circles a,#specials .card,#list .cat:nth-child(-n+2) .card,.cstep li');

/* a language change draws the cards again */
if(sp){strip();$$('#specials .card').forEach(ring);
  new MutationObserver(function(m){if(m.some(function(r){return r.target===sp})){strip();$$('#specials .card').forEach(ring)}}).observe(sp,{childList:true})}

/* sparks from the wok */
if(hero){var s=document.createElement('div');s.className='sparks';s.setAttribute('aria-hidden','true');
  for(var i=0,h='';i<16;i++)h+='<b style="--x:'+(6+(i*37)%90)+'%;--s:'+(4+i%4*2)+'px;--t:'+(6+i%5*1.3)+'s;--w:-'+(i*1.7).toFixed(1)+'s;--m:'+((i%2?1:-1)*(14+i%6*9))+'px"></b>';
  s.innerHTML=h;hero.appendChild(s);
  $$('.hero,.undh,.offers,.circles,.about,.ways').forEach(function(x){zz.observe(x)});
  /* the food follows the mouse a little */
  if(matchMedia('(hover:hover) and (min-width:900px)').matches){var f=$('.food');
    hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();f.style.setProperty('--px',((e.clientX-r.left)/r.width-.5)*-26+'px');f.style.setProperty('--py',((e.clientY-r.top)/r.height-.5)*-18+'px')});
    hero.addEventListener('pointerleave',function(){f.style.setProperty('--px','0px');f.style.setProperty('--py','0px')})}}

/* numbers count up once */
var cnt=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cnt.unobserve(e.target);var b=e.target,end=b.textContent,n=+end,t0=performance.now();
  (function step(t){var k=Math.min(1,Math.max(0,(t-t0)/1100)),v=Math.round(n*(1-Math.pow(1-k,3)));if(!b.isConnected)return;b.textContent=k<1?v:end;if(k<1)requestAnimationFrame(step)})(t0)})},{threshold:.6});
$$('.atxt li b,.avis>b,.cst b').forEach(function(b){if(/^\d+$/.test(b.textContent))cnt.observe(b)});

/* the dish flies into the cart */
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-inc]');if(!b)return;
  var c=b.closest('.card,#quick li'),im=c&&c.querySelector('img');if(!im||!im.animate)return;
  var bar=$('#bar'),to=bar&&!bar.hidden&&bar.getBoundingClientRect().width?bar:$('header [data-cart]');if(!to)return;
  var a=im.getBoundingClientRect(),z=to.getBoundingClientRect(),d=Math.min(a.width,a.height,110),g=new Image();
  g.src=im.currentSrc||im.src;g.alt='';g.className='fly';g.style.cssText='left:'+(a.left+a.width/2-d/2)+'px;top:'+(a.top+a.height/2-d/2)+'px;width:'+d+'px;height:'+d+'px';document.body.appendChild(g);
  var x=z.left+z.width/2-(a.left+a.width/2),y=z.top+z.height/2-(a.top+a.height/2);
  g.animate([{transform:'none',opacity:1},{transform:'translate('+x*.4+'px,'+(y*.4-90)+'px) scale(.8) rotate(120deg)',opacity:1,offset:.45},{transform:'translate('+x+'px,'+y+'px) scale(.2) rotate(320deg)',opacity:.5}],{duration:750,easing:'cubic-bezier(.4,.1,.5,1)'}).onfinish=function(){g.remove();to.classList.remove('bump');void to.offsetWidth;to.classList.add('bump')};
},true);
})();
/* the endless decorations wait until the page has loaded, so text and photos come first on slow phones */
(function(){
  if(!document.getAnimations||document.readyState==='complete')return;
  var A=document.getAnimations().filter(function(a){return a.effect&&a.effect.getTiming().iterations===Infinity});
  A.forEach(function(a){a.pause()});
  addEventListener('load',function(){setTimeout(function(){A.forEach(function(a){try{if(a.playState==='paused'&&a.effect.target&&getComputedStyle(a.effect.target,a.effect.pseudoElement||null).animationPlayState!=='paused')a.play()}catch(e){}})},1800)});
})();
