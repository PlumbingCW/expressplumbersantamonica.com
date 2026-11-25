(function(){
document.documentElement.classList.remove('no-js');
var drawer=document.getElementById('mob-drawer'),overlay=document.getElementById('mob-overlay'),tog=document.getElementById('nav-toggle'),closeBtn=document.getElementById('mob-close');
function openMenu(){drawer.classList.add('on');overlay.classList.add('on');tog.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';closeBtn.focus();}
function closeMenu(){drawer.classList.remove('on');overlay.classList.remove('on');tog.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';tog.focus();}
if(tog){tog.addEventListener('click',openMenu);closeBtn.addEventListener('click',closeMenu);overlay.addEventListener('click',closeMenu);
drawer.addEventListener('click',function(e){if(e.target.closest('a')){drawer.classList.remove('on');overlay.classList.remove('on');tog.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer.classList.contains('on'))closeMenu();});
window.addEventListener('resize',function(){if(window.innerWidth>900&&drawer.classList.contains('on')){drawer.classList.remove('on');overlay.classList.remove('on');document.documentElement.style.overflow='';}});}
var dd=document.querySelectorAll('.nav-links>li.has-drop>button');
dd.forEach(function(b){b.addEventListener('click',function(e){var li=b.parentNode;var was=li.classList.contains('open');dd.forEach(function(x){x.parentNode.classList.remove('open');x.setAttribute('aria-expanded','false');});if(!was){li.classList.add('open');b.setAttribute('aria-expanded','true');}e.stopPropagation();});});
document.addEventListener('click',function(){dd.forEach(function(x){x.parentNode.classList.remove('open');x.setAttribute('aria-expanded','false');});});
document.querySelectorAll('.faq-q').forEach(function(q){q.addEventListener('click',function(){var a=q.nextElementSibling;var open=q.getAttribute('aria-expanded')==='true';q.setAttribute('aria-expanded',open?'false':'true');a.style.maxHeight=open?'0px':a.scrollHeight+'px';});});
})();
