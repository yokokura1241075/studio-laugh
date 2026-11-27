var LINE_URL="https://lin.ee/TjAC8Zj";
document.querySelectorAll("[data-line]").forEach(function(a){a.href=LINE_URL;a.target="_blank";a.rel="noopener"});
var b=document.getElementById("mb"),d=document.getElementById("dr");
if(b&&d){b.onclick=function(){var o=d.classList.toggle("open");b.setAttribute("aria-expanded",o)};d.onclick=function(e){if(e.target.tagName==="A")d.classList.remove("open")}}
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
var hs=document.querySelectorAll(".as"),hi=0;
if(hs.length>1&&!rm){setInterval(function(){hs[hi].classList.remove("on");hi=(hi+1)%hs.length;hs[hi].classList.add("on")},4500)}
var tr=document.getElementById("gt"),hold=false;
if(tr&&!rm){tr.addEventListener("touchstart",function(){hold=true});tr.addEventListener("touchend",function(){setTimeout(function(){hold=false},4000)});tr.addEventListener("mouseenter",function(){hold=true});tr.addEventListener("mouseleave",function(){hold=false});
setInterval(function(){if(hold)return;var w=tr.firstElementChild.offsetWidth+12;if(tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4)tr.scrollTo({left:0,behavior:"smooth"});else tr.scrollBy({left:w,behavior:"smooth"})},3500)}
