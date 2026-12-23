const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(toggle&&nav){
 toggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.textContent=open?'×':'☰';
 });
 nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';
 }));
}
const current=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a[href]').forEach(link=>{
 const target=link.getAttribute('href').split('#')[0];
 if(target===current && !link.classList.contains('btn')){
  link.classList.add('active');link.setAttribute('aria-current','page');
 }
});
const revealItems=[...document.querySelectorAll('.reveal')];
revealItems.forEach((el,i)=>{el.style.transitionDelay=`${Math.min(i%4,3)*90}ms`;});
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  });
 },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealItems.forEach(el=>observer.observe(el));
}else{revealItems.forEach(el=>el.classList.add('visible'));}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
