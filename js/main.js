
(function(){
 document.documentElement.classList.add('js');
 var WA='https://wa.me/5516997118888?text='+encodeURIComponent('Olá! Gostaria de conhecer a SimoniFitness e saber mais sobre os planos.');
 document.querySelectorAll('.wa').forEach(function(a){a.href=WA});
 document.getElementById('yr').textContent=new Date().getFullYear();

 // header + menu
 var hd=document.querySelector('header'),bg=document.querySelector('.burger'),mn=document.getElementById('menu');
 function onS(){hd.classList.toggle('solid',scrollY>40)}
 onS();addEventListener('scroll',onS,{passive:true});
 function tog(o){bg.setAttribute('aria-expanded',o);mn.classList.toggle('open',o)}
 bg.addEventListener('click',function(){tog(bg.getAttribute('aria-expanded')!=='true')});
 mn.addEventListener('click',function(e){if(e.target.closest('a'))tog(false)});
 addEventListener('keydown',function(e){if(e.key==='Escape'){tog(false)}});

 // animações de entrada (repetem ao subir/descer)
 var els=document.querySelectorAll('[data-a]');
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('in',e.isIntersecting)})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(el){io.observe(el)});
  setTimeout(function(){els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add('in')})},50);
 }else{els.forEach(function(el){el.classList.add('in')})}

 // link ativo no menu
 var links=document.querySelectorAll('.menu a[href^="#"]:not(.btn)');
 if('IntersectionObserver' in window){
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('main section[id]').forEach(function(s){so.observe(s)});
 }

 // parallax sutil (1 listener, rAF)
 var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 var pars=[].slice.call(document.querySelectorAll('[data-par]')),tk=false;
 function par(){tk=false;pars.forEach(function(im){var r=im.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var d=(r.top+r.height/2-innerHeight/2)*parseFloat(im.dataset.par);im.style.translate='0 '+d.toFixed(1)+'px'})}
 if(!rm){addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(par)}},{passive:true});par()}

 // progresso + spotlight
 var pg=document.querySelector('.prog');
 function prog(){var h=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?scrollY/h:0)+')'}
 prog();addEventListener('scroll',prog,{passive:true});
 document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')})});
 // galeria: ver todas
 var gal=document.getElementById('gal'),more=document.getElementById('more'),total=gal.querySelectorAll('.it').length;
 more.addEventListener('click',function(){var a=gal.classList.toggle('all');more.setAttribute('aria-expanded',a);more.textContent=a?'Mostrar menos':'Ver todas as fotos ('+total+')';if(!a)document.getElementById('galeria').scrollIntoView({behavior:'smooth'})});

 // lightbox
 var lb=document.getElementById('lb'),li=lb.querySelector('img'),cap=lb.querySelector('figcaption'),cnt=lb.querySelector('.lb-c'),
  bs=[].slice.call(gal.querySelectorAll('.it button')),cur=0,opener=null,isOpen=false;
 function pre(i){var b=bs[(i+bs.length)%bs.length];(new Image()).src=b.dataset.full}
 function show(i){cur=(i+bs.length)%bs.length;var b=bs[cur];li.classList.remove('ok');li.onload=function(){li.classList.add('ok')};li.src=b.dataset.full;li.alt=b.dataset.alt;cap.textContent=b.dataset.alt;cnt.textContent=(cur+1)+' / '+bs.length;pre(cur+1);pre(cur-1)}
 function openLb(i,b){opener=b;isOpen=true;lb.classList.add('open');document.body.style.overflow='hidden';show(i);lb.querySelector('.lb-x').focus()}
 function closeLb(){isOpen=false;lb.classList.remove('open');document.body.style.overflow='';if(opener)opener.focus()}
 bs.forEach(function(b,i){b.addEventListener('click',function(){openLb(i,b)})});
 lb.querySelector('.lb-x').addEventListener('click',closeLb);
 lb.querySelector('.lb-prev').addEventListener('click',function(){show(cur-1)});
 lb.querySelector('.lb-next').addEventListener('click',function(){show(cur+1)});
 lb.addEventListener('click',function(e){if(e.target===lb||e.target.tagName==='FIGURE')closeLb()});
 addEventListener('keydown',function(e){if(!isOpen)return;if(e.key==='Escape')closeLb();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='Tab'){var f=[].slice.call(lb.querySelectorAll('button')),k=f.indexOf(document.activeElement);e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 var sx=0,sy=0;
 lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)show(cur+(dx<0?1:-1))},{passive:true});
})();
