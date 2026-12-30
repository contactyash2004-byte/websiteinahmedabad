/* Free voice search: uses the speech recognition built into the visitor's own browser (Chrome, Edge, Safari). No key, no account, no cost.
   PH() turns Gujarati, Hindi and English words into the same consonant sound, so "છોલે ચણા", "छोले चना" and "chole chana" all find one dish. */
(function(){
var K='kkggnccjjnttddnttddnnppbbm';
window.PH=function(s){
  var o='';s=s.toLowerCase().replace(/sche?z/g,'sj').replace(/ch+/g,'c').replace(/[sgkbdtjp]h/g,function(m){return m[0]}).replace(/ck/g,'k').replace(/c(?=[aou])/g,'c').replace(/x/g,'ks').replace(/q/g,'k').replace(/z/g,'j').replace(/w/g,'v').replace(/f/g,'p');
  for(var i=0;i<s.length;i++){var c=s.charCodeAt(i),d=c>=0xA80&&c<0xB00?c-0xA80:c>=0x900&&c<0x980?c-0x900:-1,x='';
    if(d<0)x=/[bcdgjklmnprstv]/.test(s[i])?s[i]:'';
    else if(d===2)x=i+1<s.length?'n':'';
    else if(d>=0x15&&d<=0x2E)x=K[d-0x15];
    else x={48:'r',49:'r',50:'l',51:'l',52:'l',53:'v',54:'s',55:'s',56:'s'}[d]||'';
    if(x&&x!==o.slice(-1))o+=x}
  return o};
/* does the spoken or typed word sound like one of the dish's words? */
window.SOUND=function(w,list){var a=window.PH(w);return a.length>1&&list.some(function(x){return x===a||a.length>2&&x.indexOf(a)===0})};

var R=window.SpeechRecognition||window.webkitSpeechRecognition,f=document.getElementById('searchform'),q=document.getElementById('q');
if(!R||!f||!q||!window.isSecureContext)return;
var T=window.I18N,L={gu:0,hi:1,en:2},C={gu:'gu-IN',hi:'hi-IN',en:'en-IN'},lg=function(){var l=document.documentElement.lang;return l in L?l:'gu'},t=function(k){return T[k][L[lg()]]};
var b=document.createElement('button');b.type='button';b.id='mic';b.setAttribute('data-ta','mic');b.setAttribute('aria-label',t('mic'));b.setAttribute('aria-pressed','false');
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg>';
f.appendChild(b);
var say=document.createElement('p');say.id='say';say.setAttribute('role','status');say.hidden=true;f.appendChild(say);
var r=null,tm;
function note(m,keep){clearTimeout(tm);say.textContent=m;say.hidden=!m;if(m&&!keep)tm=setTimeout(function(){say.hidden=true},5000)}
function put(s){q.value=s;q.dispatchEvent(new Event('input',{bubbles:true}));return window.FOUND()}
var skip=/^(મને|અમને|જોઈએ|જોઇએ|છે|આપો|બતાવો|શોધો|એક|मुझे|हमें|चाहिए|है|दो|दीजिए|दिखाओ|दिखाइए|खोजो|एक|i|want|show|me|find|search|please|a|the|one|give|mujhe|chahiye|mane|joie|joiye|che|aapo)$/i;
/* try every way the browser heard it; if nothing matches, keep only the words that do */
window.VOICE=function(heard){
  heard=heard.map(function(s){var w=s.replace(/[.,!?।]/g,' ').split(/\s+/).filter(Boolean),k=w.filter(function(x){return !skip.test(x)});return (k.length?k:w).join(' ')}).filter(Boolean);
  if(!heard.length)return 0;var i,n;
  for(i=0;i<heard.length;i++)if((n=put(heard[i])))return n;
  for(i=0;i<heard.length;i++){var w=heard[i].split(' ').filter(function(x){return x.length>2&&put(x)});if(w.length&&(n=put(w.join(' '))))return n;if(w.length)return put(w.sort(function(a,c){return c.length-a.length})[0])}
  return put(heard[0]);
};
function off(){b.classList.remove('on');b.setAttribute('aria-pressed','false');r=null}
b.onclick=function(){
  if(r){r.stop();return}
  var got=false,bad=false;r=new R();r.lang=C[lg()];r.interimResults=false;r.maxAlternatives=5;
  r.onresult=function(e){got=true;var a=[].slice.call(e.results[0]).map(function(x){return x.transcript.trim()});window.VOICE(a);note('')};
  r.onerror=function(e){bad=true;note(t(e.error==='not-allowed'||e.error==='service-not-allowed'?'mic_no':e.error==='no-speech'||e.error==='aborted'?'mic_re':'mic_bad'))};
  r.onend=function(){off();if(!got&&!bad)note(t('mic_re'))};
  try{r.start();b.classList.add('on');b.setAttribute('aria-pressed','true');q.blur();note(t('mic_on'),true)}catch(x){off();note(t('mic_bad'))}
};
})();
