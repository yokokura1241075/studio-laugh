var LINE_URL="https://lin.ee/TjAC8Zj";
document.querySelectorAll("[data-line]").forEach(function(a){a.href=LINE_URL;a.target="_blank";a.rel="noopener"});
var b=document.getElementById("mb"),d=document.getElementById("dr");
if(b&&d){b.onclick=function(){var o=d.classList.toggle("open");b.setAttribute("aria-expanded",o)};d.onclick=function(e){if(e.target.tagName==="A")d.classList.remove("open")}}
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function cyc(c,t){var el=document.querySelectorAll(c+" "+t),i=0;if(el.length>1&&!rm){setInterval(function(){el[i].classList.remove("on");i=(i+1)%el.length;el[i].classList.add("on")},t===".hs"?5000:4500)}}
cyc(".hero2",".hs");cyc(".arch",".as");
document.querySelectorAll("a.lb").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();var o=document.createElement("div");o.className="lbo";o.innerHTML='<img src="'+a.getAttribute("href")+'" alt="">';o.onclick=function(){o.remove()};document.body.appendChild(o)})});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){var o=document.querySelector(".lbo");if(o)o.remove()}});
var tr=document.getElementById("gt"),hold=false;
if(tr&&!rm){tr.addEventListener("touchstart",function(){hold=true});tr.addEventListener("touchend",function(){setTimeout(function(){hold=false},4000)});tr.addEventListener("mouseenter",function(){hold=true});tr.addEventListener("mouseleave",function(){hold=false});
setInterval(function(){if(hold)return;var w=tr.firstElementChild.offsetWidth+12;if(tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4)tr.scrollTo({left:0,behavior:"smooth"});else tr.scrollBy({left:w,behavior:"smooth"})},3500)}

var GA_ID="G-F9NRPN022Z";
if(GA_ID){var g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id="+GA_ID;document.head.appendChild(g);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",GA_ID);document.querySelectorAll("[data-line]").forEach(function(a){a.addEventListener("click",function(){gtag("event","line_click",{link_text:(a.textContent||"").trim()})})})}
