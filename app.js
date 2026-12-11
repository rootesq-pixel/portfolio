(function(){
  var burger=document.getElementById('burger'),links=document.getElementById('links');
  function setOpen(o){links.classList.toggle('open',o);burger.setAttribute('aria-expanded',o?'true':'false');burger.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');}
  burger.addEventListener('click',function(){setOpen(!links.classList.contains('open'));});
  links.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
  document.addEventListener('click',function(e){if(links.classList.contains('open')&&!e.target.closest('.nav'))setOpen(false);});

  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items=document.querySelectorAll('.reveal');
  if(reduce||!('IntersectionObserver' in window)){items.forEach(function(el){el.classList.add('in');});}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.08,rootMargin:'0px 0px -30px 0px'});
    items.forEach(function(el){io.observe(el);});
  }

  var secs=[].slice.call(document.querySelectorAll('main section[id]'));
  var navLinks=[].slice.call(links.querySelectorAll('a[href^="#"]'));
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){navLinks.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id);});}});},{rootMargin:'-40% 0px -55% 0px'});
    secs.forEach(function(s){so.observe(s);});
  }
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
