(function(){
var root=document.documentElement;
document.getElementById('theme').addEventListener('click',function(){
  var n=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=n;
  try{localStorage.setItem('theme',n)}catch(e){}
});
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
  document.querySelectorAll('main section:not(.hero)').forEach(function(el){el.classList.add('reveal');io.observe(el)});
}
})();
