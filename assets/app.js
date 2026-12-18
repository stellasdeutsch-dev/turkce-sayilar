(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var G=window.gsap&&window.ScrollTrigger&&!calm?window.gsap:null;
if(G){G.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true})}
var t0=Date.now();
var U=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'];
var T=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan'];
var RU=['','один','два','три','четыре','пять','шесть','семь','восемь','девять','десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать'];
var RT=['','десять','двадцать','тридцать','сорок','пятьдесят','шестьдесят','семьдесят','восемьдесят','девяносто'];
function parts(n){var a=[],h=Math.floor(n/100)%10,k=Math.floor(n/1000);
  if(k){if(k>1)a=a.concat(parts(k));a.push('bin')}
  if(h){if(h>1)a.push(U[h]);a.push('yüz')}
  var d=Math.floor(n/10)%10,u=n%10;if(d)a.push(T[d]);if(u)a.push(U[u]);return a}
function tr(n){return parts(n).join(' ')}
function ru(n){if(n===100)return 'сто';if(n<20)return RU[n];return RT[Math.floor(n/10)]+(n%10?' '+RU[n%10]:'')}
function ic(i){return '<svg aria-hidden="true"><use href="#'+i+'"/></svg>'}
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(0,i),x=a[i];a[i]=a[j];a[j]=x}return a}
function plural(n,a,b,c){var m=n%100,k=n%10;return m>10&&m<15?c:k===1?a:k>1&&k<5?b:c}

/* озвучка */
var voice=null,told=false,toastT;
function pick(){try{voice=speechSynthesis.getVoices().filter(function(v){return /^tr/i.test(v.lang)})[0]||null}catch(e){}}
pick();if(window.speechSynthesis&&speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',pick);
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on')},2800)}
function say(w){
  var none=!window.speechSynthesis||!window.SpeechSynthesisUtterance;
  if(!none){pick();none=!voice&&speechSynthesis.getVoices().length>0}
  if(none){if(!told){told=true;toast('На этом устройстве нет турецкого голоса. Читай по подсказкам')}return}
  try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(w);u.lang='tr-TR';u.rate=.86;if(voice)u.voice=voice;speechSynthesis.speak(u)}catch(e){}
}

/* меню */
var menu=$('#menu'),mb=$('#menuBtn');
function setMenu(o){menu.classList.toggle('on',o);menu.inert=!o;menu.setAttribute('aria-hidden',String(!o));mb.setAttribute('aria-expanded',String(o));document.documentElement.style.overflow=o?'hidden':'';(o?$('#menuX'):mb).focus({preventScroll:true})}
mb.onclick=function(){setMenu(true)};$('#menuX').onclick=function(){setMenu(false)};
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('on'))setMenu(false)});

/* буквы SAYI превращаются в цифры */
if(!calm){var mi=0,mk=$$('.mark-in b');setInterval(function(){if(document.hidden||scrollY>innerHeight)return;var b=mk[mi++%4];b.classList.add('f');setTimeout(function(){b.classList.remove('f')},1500)},2300)}

/* крутящаяся цена */
(function(){var w=$('#askW'),n=$('#askN'),cur=125,list=[125,40,90,17,66,100,38,75],i=0;
  function step(){if(document.hidden||scrollY>innerHeight*2.4)return;var v=list[++i%list.length],o=$('span',w);
    if(!G){o.textContent=tr(v);n.textContent=v;cur=v;return}
    G.to(o,{yPercent:-120,duration:.45,ease:'power2.in',onComplete:function(){o.textContent=tr(v);G.fromTo(o,{yPercent:120},{yPercent:0,duration:.6,ease:'power3.out'})}});
    var c={v:cur};G.to(c,{v:v,duration:1,ease:'power2.inOut',onUpdate:function(){n.textContent=Math.round(c.v)}});cur=v}
  setInterval(step,2600)})();

/* чай */
(function(){
  var s=$('#teaS'),NS='http://www.w3.org/2000/svg',n=1,
  pos=[[238,262,1.25],[120,292,1.2],[362,296,1.2],[180,206,.98],[300,204,.98],[66,222,.96],[418,222,.96],[240,158,.8],[128,160,.8],[354,160,.8]],
  col=['#a63a1d','#b5471f','#a63a1d','#6f8f3a','#b5471f','#a63a1d','#c98a2b','#a63a1d','#b5471f','#6f8f3a'];
  function glass(i){var p=pos[i],g=document.createElementNS(NS,'g');g.setAttribute('transform','translate('+p[0]+' '+p[1]+') scale('+p[2]+')');
    g.innerHTML='<path d="M8 88 L96 34 Q112 26 108 40 L40 96Z" fill="#b59f86" opacity=".55"/><ellipse cx="0" cy="92" rx="46" ry="12" fill="#fff"/><ellipse cx="0" cy="90" rx="30" ry="7" fill="#e9dfd3"/>'+
    '<g class="gl"><path d="M-25 0C-25 24-15 30-15 44C-15 62-26 66-22 80Q-20 89 0 89Q20 89 22 80C26 66 15 62 15 44C15 30 25 24 25 0Z" fill="#fff" opacity=".6"/>'+
    '<clipPath id="tc'+i+'"><rect class="lv" x="-30" y="12" width="60" height="80"/></clipPath><path clip-path="url(#tc'+i+')" d="M-22.500 2C-22 23-12.500 30-12.500 44C-12.500 62-23 66-19.500 78Q-17 85 0 85Q17 85 19.500 78C23 66 12.500 62 12.500 44C12.500 30 22 23 22.500 2Z" fill="'+col[i]+'"/>'+
    '<ellipse cx="0" cy="13" rx="21" ry="4.500" fill="#fff" opacity=".35"/><ellipse cx="0" cy="0" rx="25" ry="6" fill="none" stroke="#b8923f" stroke-width="2"/><path d="M-17 20C-15 30-9 34-9 44" stroke="#fff" stroke-width="3" opacity=".7" fill="none"/></g>';
    return g}
  function draw(){s.innerHTML='';var order=[];for(var i=0;i<n;i++)order.push(i);order.sort(function(a,b){return pos[a][1]-pos[b][1]}).forEach(function(i){var g=glass(i);s.appendChild(g);if(i===n-1&&G){G.from($('.gl',g),{y:-70,duration:.7,ease:'bounce.out'});G.from($('.lv',g),{attr:{y:92},duration:.9,delay:.35,ease:'power2.out'})}})}
  draw();
  $('#tea').onclick=function(){n=n%10+1;draw();$('#teaW').textContent=tr(n)+' çay';$('#teaPill').textContent=n===10?'Хватит, уже десять':n===1?'Налей чай':'Ещё один';say(tr(n)+' çay')}
})();

/* дуэль с продавцом */
var first=null;
function watch(el,cb){if(!('IntersectionObserver' in window)){cb();return}var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();cb()}},{threshold:.35});o.observe(el)}
function sec(v){return (Math.round(v*10)/10).toFixed(1).replace('.',',')}
function round(box,n,opts,done){
  var tm=$('.timer',box),o=$('.opts',box),st=null,over=false,iv;
  o.innerHTML='';opts.forEach(function(v){var b=document.createElement('button');b.type='button';b.className='opt';b.textContent=v;b.onclick=function(){
    if(over)return;over=true;clearInterval(iv);var s=st?(performance.now()-st)/1000:0;tm.textContent=sec(s)+' с';
    $$('.opt',o).forEach(function(x){x.disabled=true;if(+x.textContent===n)x.classList.add('ok')});if(v!==n)b.classList.add('no');
    if(G)G.fromTo($('.ok',o),{scale:.86},{scale:1,duration:.7,ease:'elastic.out(1,.5)'});done(v===n,s)};o.appendChild(b)});
  if(G)G.from(o.children,{y:26,duration:.5,stagger:.06,ease:'power3.out'});
  return function(){st=performance.now();iv=setInterval(function(){var s=(performance.now()-st)/1000;if(s>99){clearInterval(iv);return}tm.textContent=sec(s)+' с'},100)}
}
$('.said',$('#duel1')).onclick=function(){say(this.dataset.say)};
var go1=round($('#duel1'),125,[152,125,215,120],function(ok,s){first={ok:ok,s:s};
  $('.note',$('#duel1')).textContent=ok?'Верно, 125. Запомни время: '+sec(s)+' с. В конце страницы продавец вернётся, и мы сравним.':'Нет, он сказал 125. Бывает. Время '+sec(s)+' с я записал. В конце страницы продавец вернётся, и мы сравним.'});
watch($('#duel1'),go1);

/* сто */
(function(){
  var h=$('#hund'),res=$('#resN'),cur=0,used=false,html='';
  for(var i=1;i<=100;i++)html+='<button type="button" data-n="'+i+'" aria-label="'+i+', '+tr(i)+'"'+(i===47?'':' tabindex="-1"')+'>'+i+'</button>';
  h.innerHTML=html;var b=$$('button',h);
  function set(n,loud){if(n===cur){if(loud)say(tr(n));return}cur=n;
    b.forEach(function(x,k){var v=k+1;x.classList.toggle('on',v===n);x.classList.toggle('ax',v!==n&&n<100&&(v===n%10||(n>10&&v===n-n%10)));x.tabIndex=v===n?0:-1});
    res.textContent=n;var p=parts(n);$('#resB').innerHTML=p.map(function(w,i){return '<span'+(n===100?' class="one"':'')+'>'+w+'</span>'}).join('');
    $('#resR').textContent=p.length>1?(n-n%10)+' + '+n%10+'. '+ru(n).charAt(0).toUpperCase()+ru(n).slice(1):'Одно слово, учится целиком. По-русски '+ru(n);
    if(G){G.fromTo($$('#resB span'),{x:function(i){return i?60:-60},rotation:function(i){return i?6:-6}},{x:0,rotation:0,duration:.55,ease:'back.out(1.8)',overwrite:true});G.fromTo(res,{yPercent:12},{yPercent:0,duration:.4,ease:'power3.out',overwrite:true})}
    if(loud)say(tr(n))}
  var down=false;
  h.addEventListener('pointerdown',function(){down=true});addEventListener('pointerup',function(){down=false});addEventListener('pointercancel',function(){down=false});
  h.addEventListener('pointermove',function(e){if(e.pointerType==='touch'&&!down)return;var el=document.elementFromPoint(e.clientX,e.clientY);if(el&&el.dataset&&el.dataset.n&&h.contains(el)){unkey();set(+el.dataset.n)}});
  h.addEventListener('click',function(e){var x=e.target.closest('button');if(x){unkey();set(+x.dataset.n,true)}});
  h.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1,ArrowDown:10,ArrowUp:-10}[e.key];if(!d)return;e.preventDefault();var n=Math.min(100,Math.max(1,cur+d));set(n);b[n-1].focus()});
  function unkey(){used=true;h.classList.remove('k19');b.forEach(function(x){x.classList.remove('key')})}
  function key(){h.classList.add('k19');var i=0;b.forEach(function(x,k){var v=k+1;if(v<=10||v%10===0){x.classList.remove('on','ax');setTimeout(function(){if(h.classList.contains('k19'))x.classList.add('key')},calm?0:60*i++)}})}
  $('#show19').onclick=function(){unkey();key();if(innerWidth<1000)h.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})};
  $('#resS').onclick=function(){say(tr(cur))};
  set(47);watch(h,function(){if(!used)key()});
})();

/* единицы */
(function(){
  var d=[['бир','Бирка. На вещи она одна.','red'],['и<b>ки</b>','Икнул два раза: и-ки.','light'],['уч, губы трубочкой','Учи, учи, учи. Три раза повторили.','pink'],['дёрт','Чёрт, только на букву д. И на четырёх лапах.','green'],['беш','Бешбармак. Беш это пять, бармак палец. Едят пятернёй.','sand'],
  ['ал<b>ты</b>','Алтын без последней буквы. Шесть монет.','green'],['е<b>ди</b>','Еди, пока горячее. Семеро одного не ждут.','sky'],['се<b>киз</b>','Секи: восьмёрка. Упадёт, будет бесконечность.','sand'],['до<b>куз</b>','Документы на ВНЖ. Их докуз, и одного не хватает.','red'],['он','Он один, а стоит десяти.','light']];
  var w=$('#units');
  d.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.className='t u '+x[2];b.setAttribute('aria-expanded','false');
    b.innerHTML='<span class="n">'+(i+1)+'</span><span class="round">'+ic('plus')+'</span><span class="in"><strong>'+tr(i+1)+'</strong><em>'+x[0]+'</em><small>'+x[1]+'</small></span>';
    b.onclick=function(){var o=b.classList.toggle('on');b.setAttribute('aria-expanded',String(o));if(o)say(tr(i+1))};w.appendChild(b)});
  watch(w,function(){setTimeout(function(){if(!$('.u.on',w))w.children[4].classList.add('on'),w.children[4].setAttribute('aria-expanded','true')},900)});
})();

/* десятки */
(function(){
  var info={10:['on','Просто запомнить','Он уже стоит впереди всех: on bir, on iki, on üç. Отдельных слов для одиннадцати и двенадцати нет.'],
  20:['yirmi','Просто запомнить','На iki не похоже. Зато слышишь его чаще остальных: yirmi лир, yirmi минут, yirmi процентов.'],
  30:['otuz','Просто запомнить','Отуз. Хвост у него как у dokuz, не перепутай: девять и тридцать продавец не путает никогда.'],
  40:['kırk','Запомнить по ногам','Kırkayak, турецкая сороконожка. У неё тоже сорок ног. Ноги по-турецки никто не пересчитывал.'],
  50:['elli','Просто запомнить','Две l. Тяни обе, будто сомневаешься в цене.'],
  60:['altı+mış','Близнецы','Берёшь altı, шесть. Последняя ı выпадает, приходит mış. Altmış.'],
  70:['yedi+miş','Близнецы','Берёшь yedi, семь. Хвост di превращается в t, приходит miş. Yetmiş. Брат шестидесяти.'],
  80:['sekiz+on','Склейка','Восемь и десять: sekiz on. Говорили быстро и много веков. Получилось seksen.'],
  90:['dokuz+on','Склейка','Девять и десять: dokuz on. Та же история. Получилось doksan.']};
  var c=$('#tensC'),f=$('#fuse');
  function set(n,loud){$$('.chip',c).forEach(function(x){x.setAttribute('aria-pressed',String(+x.dataset.n===n))});
    $('#tensN').textContent=n;$('#tensW').textContent=tr(n);var i=info[n],p=i[0].split('+');
    $('#tensT').innerHTML='<h3>'+i[1]+'</h3><p class="lead">'+i[2]+'</p>';
    f.innerHTML=p.length>1?'<span class="b1">'+p[0]+'</span><span class="b2">'+p[1]+'</span><span class="out">'+tr(n)+'</span>':'<span class="out">'+p[0]+'</span>';
    if(G){G.fromTo('#tensN',{yPercent:16},{yPercent:0,duration:.5,ease:'power3.out',overwrite:true});G.fromTo('#tensW',{x:-34},{x:0,duration:.5,ease:'power3.out',overwrite:true});
      if(p.length>1){var t=G.timeline();t.from('.fuse .b1',{x:-70,rotation:-8,duration:.5,ease:'back.out(2)'}).from('.fuse .b2',{x:90,rotation:8,duration:.5,ease:'back.out(2)'},'<').from('.fuse .out',{scale:.3,rotation:-6,transformOrigin:'0 50%',duration:.8,ease:'elastic.out(1,.5)'},'-=.05')}
      else G.from('.fuse .out',{scale:.4,transformOrigin:'0 50%',duration:.7,ease:'elastic.out(1,.6)'})}
    if(loud)say(tr(n))}
  for(var n=10;n<100;n+=10){var b=document.createElement('button');b.type='button';b.className='chip';b.dataset.n=n;b.textContent=n;b.onclick=function(){set(+this.dataset.n,true)};c.appendChild(b)}
  $('#tensSay').onclick=function(){say($('#tensW').textContent)};set(80);
})();

/* рты */
(function(){
  /* внешние губы rx,ry; рот rx,ry; язык y */
  var m={'ü':{a:[92,40,70,15],b:[44,44,17,15],t:'Скажи “и”. Язык не двигай, а губы сложи трубочкой. Это ü.',s:['и','ü']},
    'ö':{a:[84,52,62,30],b:[54,56,28,28],t:'Скажи “э”. Язык на месте, губы трубочкой. Это ö.',s:['э','ö']},
    'ı':{a:[46,42,18,14],b:[88,38,66,13],t:'Скажи “ы”, только короче и ленивее. Губы не участвуют. Это ı.',s:['у','ı']}};
  $$('.mouth').forEach(function(b){var k=b.dataset.m,d=m[k],ex=b.dataset.say;
    b.innerHTML='<span class="row"><span class="ltr">'+k+'</span><span class="ex">'+ex+'<span class="round">'+ic('snd')+'</span></span></span><svg viewBox="0 0 240 166" aria-hidden="true"><ellipse class="lo" cx="120" cy="75" fill="#c4473f"/><ellipse class="li" cx="120" cy="75" fill="#2a0f12"/><g class="tn"><clipPath id="mc'+k.charCodeAt(0)+'"><ellipse class="lc" cx="120" cy="75"/></clipPath><g clip-path="url(#mc'+k.charCodeAt(0)+')"><rect class="te" x="40" y="44" width="160" height="22" fill="#fff"/><ellipse cx="120" cy="104" rx="52" ry="20" fill="#e58a84"/></g></g><text class="lt" x="120" y="160" text-anchor="middle" font-size="22" fill="currentColor">'+d.s[1]+'</text></svg><p>'+d.t+'</p>';
    var v={x:d.b[0],y:d.b[1],p:d.b[2],q:d.b[3]};
    function r(){[['.lo',v.x,v.y],['.li',v.p,v.q],['.lc',v.p,v.q]].forEach(function(z){var e=$(z[0],b);e.setAttribute('rx',z[1]);e.setAttribute('ry',z[2])});$('.te',b).setAttribute('y',75-v.q-14)}
    r();function play(){if(!G)return;G.killTweensOf(v);var l=$('.lt',b);l.textContent=d.s[0];v.x=d.a[0];v.y=d.a[1];v.p=d.a[2];v.q=d.a[3];r();
      G.to(v,{x:d.b[0],y:d.b[1],p:d.b[2],q:d.b[3],duration:1.1,delay:.7,ease:'back.inOut(1.6)',onUpdate:r,onStart:function(){l.textContent=d.s[1]}})}
    b.onclick=function(){play();say(ex.replace(',',' '))};watch(b,play)});
  var L=[['3','üç','уч, как в “учёба”','уч, губы в трубку'],['4','dört','дорт','дёрт'],['6','altı','алти','алты'],['40','kırk','кирк','кырк']],w=$('#tourL'),s=$('#tourS');
  w.innerHTML=L.map(function(x){return '<div><small>'+x[0]+' · '+x[1]+'</small><strong>'+x[2]+'</strong></div>'}).join('');
  s.onclick=function(){var o=s.getAttribute('aria-checked')!=='true';s.setAttribute('aria-checked',String(o));$('#tourH').textContent=o?'Так говорит турок':'Так говорит турист';$('span',s).textContent=o?'Вернуть туриста':'Сделать как надо';
    $$('strong',w).forEach(function(e,i){var t=function(){e.textContent=L[i][o?3:2]};if(!G){t();return}G.to(e,{yPercent:-130,duration:.25,delay:i*.06,ease:'power2.in',onComplete:function(){t();G.fromTo(e,{yPercent:130},{yPercent:0,duration:.45,ease:'back.out(1.6)'})}})})};
})();

/* подвохи */
(function(){
  var ap='<svg viewBox="0 0 44 48"><path d="M22 14C14 7 3 11 3 24c0 12 8 21 13 21 3 0 4-1.500 6-1.500S25 45 28 45c5 0 13-9 13-21C41 11 30 7 22 14Z" fill="#f2f2f2"/><path d="M22 14C22 8 25 4 30 2" stroke="#000" stroke-width="2.500" fill="none"/></svg>';
  $('.apples').innerHTML=ap+ap+ap+ap+ap;
  function apples(){var f=$('.fall');if(!G){f.style.display='none';return}G.killTweensOf([f].concat($$('.apples svg')));G.set(f,{x:0,y:0,rotation:0,opacity:1});G.from('.apples svg',{y:-60,rotation:-20,stagger:.08,duration:.6,ease:'bounce.out'});G.to(f,{y:190,rotation:70,x:26,duration:.9,delay:1,ease:'power2.in'});G.set(f,{opacity:0,delay:1.9})}
  $('#trApple').onclick=function(){apples();say('beş elma')};watch($('#trApple'),apples);
  var y=[['yüz','сто','<text x="60" y="84" text-anchor="middle" font-family="Forum" font-size="76" fill="currentColor" stroke="none">100</text>'],['yüz','лицо','<circle cx="60" cy="60" r="46"/><path d="M42 50v5M78 50v5M60 56v12M42 78q18 14 36 0"/>'],['yüz!','плыви!','<circle cx="84" cy="42" r="12"/><path d="M20 70l34-24 22 22M10 88q12-12 25 0t25 0 25 0 25 0M10 104q12-12 25 0t25 0 25 0 25 0"/>']],yi=0;
  function yz(){$('.yz').innerHTML=y[yi][2];$('#yzW').textContent=y[yi][0];$('#yzT').textContent=y[yi][1]}yz();
  $('#trYuz').onclick=function(){yi=(yi+1)%3;yz();say('yüz');if(G){G.fromTo('.yz',{rotation:-14,scale:.7},{rotation:0,scale:1,duration:.7,ease:'elastic.out(1,.5)',overwrite:true});G.fromTo('#yzT',{x:-20},{x:0,duration:.4})}};
  var hf=0;function half(){$('#hfW').textContent=hf?'bir buçuk':'yarım';$('#hfT').textContent=hf?'полтора':'половина';if(G)G.to('.pie-a',{scale:hf?1:0,duration:.7,ease:'back.out(1.7)',overwrite:true});else $('.pie-a').style.display=hf?'':'none';if(G)G.to('.pie-b',{x:hf?-30:-110,duration:.6,ease:'power3.out',overwrite:true})}
  half();$('#trHalf').onclick=function(){hf=1-hf;half();say($('#hfW').textContent)};
  $('#trGap').onclick=function(){var o=this.classList.toggle('on');$('#gpT').textContent=o?'в чеке на двадцать пять лир':'в сообщении другу';say('yirmi beş')};
})();

/* фразы */
(function(){
  var P=[['bag','Рынок',[['Bu ne kadar?','Сколько это стоит?'],['Doksan lira olur mu?','За девяносто лир отдашь?'],['İki kilo elma, lütfen.','Два кило яблок, пожалуйста.'],['Yüzde yirmi indirim var.','Есть скидка двадцать процентов.']]],
  ['key','Отель',[['Oda numaranız iki yüz on beş.','Номер вашей комнаты 215.'],['Dört gece kalıyoruz.','Мы на четыре ночи.'],['Üçüncü kat.','Третий этаж.'],['Kahvaltı saat yedi buçukta.','Завтрак в половине восьмого.']]],
  ['cup','Кафе',[['Üç çay, iki kahve, lütfen.','Три чая, два кофе, пожалуйста.'],['Altı kişi için masa ayırtmak istiyorum.','Хочу забронировать стол на шестерых.'],['Hesabı ikiye bölebilir miyiz?','Можно разделить счёт на двоих?'],['Üstü kalsın.','Сдачи не надо. Говорить с видом богатого человека.']]],
  ['clock','Время',[['Saat kaç?','Который час?'],['Saat beş buçuk.','Половина шестого.'],['Otobüs saat on ikide kalkıyor.','Автобус уходит в двенадцать. Без тебя тоже.'],['Otuz iki yaşındayım.','Мне тридцать два. Тоже про время, если подумать.']]]];
  var c=$('#phrC'),l=$('#phrL');
  function set(i){$$('.chip',c).forEach(function(x,k){x.setAttribute('aria-pressed',String(k===i))});l.innerHTML='';P[i][2].forEach(function(p){var b=document.createElement('button');b.type='button';b.className='ph';b.innerHTML='<span lang="tr">'+p[0]+'</span><small>'+p[1]+'</small><span class="round">'+ic('snd')+'</span>';b.onclick=function(){say(p[0])};l.appendChild(b)});if(G)G.from(l.children,{x:50,duration:.5,stagger:.06,ease:'power3.out'})}
  P.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.className='chip';b.innerHTML=ic(p[0])+p[1];b.onclick=function(){set(i)};c.appendChild(b)});set(0);
  var ph=$('#phone'),N=[['0555','sıfır beş yüz elli beş'],['123','yüz yirmi üç'],['45','kırk beş'],['67','altmış yedi']],tm=[];
  ph.innerHTML=N.map(function(x){return '<span><b>'+x[0]+'</b><small lang="tr">'+x[1]+'</small></span>'}).join('');
  function run(){tm.forEach(clearTimeout);tm=[];var s=$$('span',ph);s.forEach(function(x,i){x.classList.remove('on');tm.push(setTimeout(function(){s.forEach(function(q){q.classList.remove('on')});x.classList.add('on')},i*900));});tm.push(setTimeout(function(){s[3].classList.remove('on')},3800))}
  ph.onclick=function(){run();say(N.map(function(x){return x[1]}).join(', '))};watch(ph,run);
})();

/* казахский */
(function(){
  var K={1:'бір',2:'екі',3:'үш',4:'төрт',5:'бес',6:'алты',7:'жеті',8:'сегіз',9:'тоғыз',10:'он',20:'жиырма',30:'отыз',40:'қырық',50:'елу',60:'алпыс',70:'жетпіс',80:'сексен',90:'тоқсан'},w=$('#qz');
  Object.keys(K).forEach(function(n){var b=document.createElement('button');b.type='button';b.innerHTML='<b>'+n+'</b><span lang="kk">'+K[n]+'</span>';b.onclick=function(){var o=b.classList.toggle('on'),s=$('span',b);s.lang=o?'tr':'kk';s.textContent=o?tr(+n):K[n];if(G)G.fromTo(s,{yPercent:90},{yPercent:0,duration:.45,ease:'back.out(2)'});if(o)say(tr(+n))};w.appendChild(b)});
})();

/* тренажёр */
(function(){
  var box=$('#duel2'),D=$('#dots'),i,res,list;
  function near(n){var a=[n],g=[n+1,n-1,n+10,n-10,n+2,n-20,n+20,(n%10)*10+Math.floor(n/10)%10];g=mix(g).filter(function(v){return v>0&&v<200&&v!==n});while(a.length<4){var v=g.pop();if(a.indexOf(v)<0)a.push(v)}return mix(a)}
  function dots(){D.innerHTML=list.map(function(_,k){return '<i class="'+(k<res.length?(res[k].ok?'ok':'no'):k===i?'cur':'')+'"></i>'}).join('')}
  function start(){i=0;res=[];list=[rnd(1,9),rnd(2,9)*10,rnd(11,19),rnd(21,49),rnd(51,79),rnd(81,99),rnd(101,119),125];intro()}
  function intro(){dots();box.innerHTML='<h3>Продавец назовёт цену. Нажми на неё, пока он не достал калькулятор</h3><p class="lead">Звук можно включить кнопкой рядом со словом.</p><button class="btn" type="button" style="align-self:flex-start"><span>Начать</span>'+ic('arr')+'</button>';$('.btn',box).onclick=q}
  function q(){dots();var n=list[i],last=i===7;
    box.innerHTML='<div class="row"><h3>'+(last?'Тот же продавец. Тот же шарф':'Цена '+(i+1)+' из 8')+'</h3><span class="timer" aria-hidden="true">0,0 с</span></div><button class="said" type="button"><span>'+tr(n)+'</span><span class="round">'+ic('snd')+'</span></button><div class="opts"></div><p class="note" aria-live="polite">&nbsp;</p>';
    $('.said',box).onclick=function(){say(tr(n)+' lira')};if(G)G.from($('.said span',box),{x:-40,duration:.4,ease:'power3.out'});
    var opts=last?[215,120,125,152]:near(n);
    round(box,n,opts,function(ok,s){res.push({ok:ok,s:s});dots();$('.note',box).textContent=ok?'Верно. '+n+' это '+tr(n)+'.':'Здесь было '+n+'. Сначала слушай десяток, он идёт первым.';i++;setTimeout(i<8?q:end,ok?1000:2100)})()}
  function end(){var good=res.filter(function(r){return r.ok}).length,l=res[7],m;
    if(first&&first.ok&&l.ok&&l.s<first.s)m='Шарф тот же, цена та же. Изменился ты.';
    else if(l.ok&&(!first||!first.ok))m='На входе ты этого числа не узнал. Теперь узнаёшь.';
    else if(l.ok)m='Число ты узнаёшь. Скорость приходит на третий круг.';
    else m='Продавец пока впереди. Пройди ещё раз, он никуда не торопится.';
    if(!first&&l.ok)m='Цену ты понял сам, калькулятор не понадобился.';
    box.innerHTML='<div class="fin"><h3>'+good+' из 8. '+m+'</h3><div class="cmp"><div>В начале страницы<b>'+(first?sec(first.s):'?')+'</b>'+(first?(first.ok?'секунд, верно':'секунд, мимо'):'ты прошёл мимо')+'</div><div>Сейчас<b>'+sec(l.s)+'</b>'+(l.ok?'секунд, верно':'секунд, мимо')+'</div></div><div class="btns"><a class="btn" href="#alterna"><span>Проверить на рекламе</span>'+ic('down')+'</a><button class="btn btn-l" type="button"><span>Ещё круг</span></button></div></div>';
    $('button.btn',box).onclick=function(){start();q()};if(G)G.from($$('.cmp div',box),{y:60,duration:.7,stagger:.14,ease:'back.out(1.6)'});ScrollTriggerRefresh()}
  start();
})();
function ScrollTriggerRefresh(){if(G)ScrollTrigger.refresh()}

/* шпаргалка */
(function(){var a=[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100],w=$('#sheet');
  a.forEach(function(n){var b=document.createElement('button');b.type='button';b.innerHTML='<b>'+n+'</b><span lang="tr">'+tr(n)+'</span>';b.onclick=function(){say(tr(n))};w.appendChild(b)});
  $('#copy').onclick=function(){var t=a.map(function(n){return n+' '+tr(n)}).join('\n'),ok=function(){toast('Скопировано. Осталось открыть в нужный момент')},bad=function(){toast('Браузер не дал скопировать. Сделай скриншот')};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,bad);else bad()};
})();

/* реклама по-турецки */
(function(){
  var A=[[128,'гайдов по грамматике. Разбираю как здесь. Без “откройте страницу 42”.','red'],[131,'блок лексики по темам. То, что реально говорят.','light'],[109,'интерактивных ресурсов: слова, тексты, диалоги, аудирование, игры на запоминание.','green'],
  [32,'блока по экзаменам. A1, A2, B1, B2, C1, по каждому отдельно.','sky'],[36,'гайдов по работе. Для тех, кто ищет или уже пашет.','sand'],[1716,'материалов по уровням: фильмы, книги, мультики, подкасты, приложения, ютуб.','red']],w=$('#six'),c=0;
  A.forEach(function(x){var b=document.createElement('button');b.type='button';b.className='t s6 '+x[2];b.innerHTML='<span class="flip"><span lang="tr">'+tr(x[0])+'</span></span><span class="round">'+ic('plus')+'</span><p>'+x[1]+'</p>';var seen=false,o=false;
    b.onclick=function(){o=!o;var f=$('.flip',b);f.innerHTML=o?'<span class="d">'+x[0]+'</span>':'<span lang="tr">'+tr(x[0])+'</span>';$('.round svg',b).style.rotate=o?'45deg':'';
      if(G)G.fromTo(f.firstChild,{yPercent:40,display:'inline-block'},{yPercent:0,duration:.5,ease:'back.out(1.8)'});
      if(!seen){seen=true;$('#adS').textContent=++c;if(c===6){$('#adDone p').textContent='Шесть из шести. Ты только что прочитал рекламу на турецком, и прочитал до конца.';if(G)G.from('#adDone p',{x:-50,duration:.7,ease:'power3.out'})}}say(tr(x[0]))};w.appendChild(b)});
  function mins(){var m=Math.max(1,Math.round((Date.now()-t0)/60000));$('#mins').textContent=m+' '+plural(m,'минуту','минуты','минут')}
  watch($('.adhead'),mins);
  var r=$('#rng');function calc(){var m=+r.value,h=Math.round(m*365/60);$('#calM').textContent=m+' минут';$('#calH').textContent=h;$('#calW').textContent=tr(h)}r.oninput=calc;calc();
  var p=0;$('#price').onclick=function(){p=1-p;$('#priceW').textContent=p?'$30':'otuz dolar';$('#priceT').textContent=p?'Тридцать долларов, один раз':'Нажми, если сдаёшься';if(G)G.fromTo('#priceW',{yPercent:26},{yPercent:0,duration:.6,ease:'back.out(1.8)'});say('otuz dolar')};
})();

/* зачем тебе */
(function(){
  var W=[['Живу в Турции','Начни с врача и аптеки','В лексике есть запись к врачу, аптека, вызов скорой, покупки. Сначала то, что понадобится на этой неделе. Красивые слова подождут.','n-food'],
  ['Смотрю сериалы','Начни со своего уровня','1716 материалов разложены от A1 до C1: фильмы, мультики, подкасты. Открываешь свой уровень, и актёры говорят с той скоростью, которую ты тянешь.','n-resources'],
  ['Партнёр или семья','Начни с разговора за столом','Темы про знакомство, семью и лёгкую беседу. Чтобы на ужине у его мамы ты понимал, над чем все смеются. Даже если над тобой.','n-themes'],
  ['Работа','Начни с 36 гайдов по работе','Для тех, кто ищет, и для тех, кто уже пашет. Отдельный раздел, листать остальное не нужно.','v-guide'],
  ['Экзамен','Начни с блока своего уровня','32 блока, A1, A2, B1, B2 и C1 по отдельности. Видно, что именно спросят, и где у тебя дырка.','v-cartoons']],w=$('#why'),r=$('#whyR');
  function set(i,u){$$('button',w).forEach(function(b,k){b.setAttribute('aria-pressed',String(k===i))});var x=W[i],ext=x[3].slice(0,2)==='v-'?'.jpg':'.webp';
    r.innerHTML='<img src="media/'+x[3]+ext+'" alt="Экран платформы Alterna" loading="lazy"><div><h3>'+x[1]+'</h3><p class="lead">'+x[2]+'</p><a class="btn" data-buy href="https://app.lava.top/products/2cdbb9f8-e65b-443e-8d2c-4fea4c121e41" target="_blank" rel="noopener"><span>Открыть за $30</span>'+ic('arr')+'</a></div>';
    if(G&&u)G.from(r.children,{x:70,duration:.6,stagger:.08,ease:'power3.out'});if(u&&innerWidth<1000)r.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})}
  W.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.innerHTML='<span>'+x[0]+'</span><span class="round">'+ic('arr')+'</span>';b.onclick=function(){set(i,true)};w.appendChild(b)});set(0);
})();

/* видео: грузим и крутим только на экране, без звука */
$$('video[data-src]').forEach(function(v){v.muted=true;if(!('IntersectionObserver' in window))return;new IntersectionObserver(function(e){if(e[0].isIntersecting){if(!v.src)v.src=v.dataset.src;if(!calm){var p=v.play();if(p&&p.catch)p.catch(function(){})}}else if(v.src)v.pause()},{rootMargin:'200px 0px'}).observe(v)});

/* появление плиток: шторка, как в мозаике */
if(G){
  var tiles=$$('.g .t'),dir=['inset(100% 0% 0% 0%)','inset(0% 100% 0% 0%)','inset(0% 0% 100% 0%)'];
  tiles.forEach(function(t,i){
    if(t.getBoundingClientRect().top<innerHeight*.9)return;
    var white=t.classList.contains('white'),k=[].slice.call(t.children).filter(function(c){return !/VIDEO|CLIPPATH/i.test(c.tagName)&&!c.classList.contains('pill')&&!t.classList.contains('u')&&!t.classList.contains('mouth')});
    var tl=G.timeline({scrollTrigger:{trigger:t,start:'top 92%',once:true}});
    if(!white)tl.fromTo(t,{clipPath:dir[i%3]},{clipPath:'inset(0% 0% 0% 0%)',duration:.85,ease:'power3.inOut',clearProps:'clipPath'},0);
    if(k.length)tl.from(k,{y:46,duration:.8,stagger:.08,ease:'power3.out',clearProps:'transform'},white?0:.25)});
  G.utils.toArray('.vid video').forEach(function(v){G.fromTo(v,{scale:1.14},{scale:1,ease:'none',scrollTrigger:{trigger:v.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});
  addEventListener('load',ScrollTriggerRefresh);if(document.fonts)document.fonts.ready.then(ScrollTriggerRefresh);
}
})();
