const b=document.querySelector('.menu'),n=document.querySelector('nav');
b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>{if(el.classList.contains('card')){const i=[...el.parentNode.children].indexOf(el);el.style.transitionDelay=(i%4)*80+'ms'}io.observe(el)});
