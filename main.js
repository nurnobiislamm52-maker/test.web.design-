"use strict";
(function(){
var WA="8801707108000",BASE="Jural Acuity",DEMO=true,lang="bn";
try{var sv=localStorage.getItem("lang2");if(sv==="en"||sv==="bn")lang=sv}catch(e){}
var G=[{en:"Corporate and investment",bn:"কর্পোরেট ও বিনিয়োগ"},{en:"Dispute resolution",bn:"বিরোধ নিষ্পত্তি"},{en:"Regulatory and sector work",bn:"রেগুলেটরি ও সেক্টরভিত্তিক কাজ"},{en:"Property and family",bn:"সম্পত্তি ও পরিবার"}];
var A=[
{g:0,u:"corporate-and-foreign-direct-investments",en:"Corporate and Foreign Direct Investment",bn:"কর্পোরেট ও বিদেশি প্রত্যক্ষ বিনিয়োগ",d:{en:"Legal and tax structuring, company and branch office registration, joint ventures, due diligence, FDI reporting, profit repatriation and winding up.",bn:"আইনি ও কর কাঠামো, কোম্পানি ও শাখা অফিস নিবন্ধন, যৌথ উদ্যোগ, ডিউ ডিলিজেন্স, এফডিআই রিপোর্টিং, মুনাফা প্রত্যাবাসন ও অবসায়ন।"}},
{g:0,u:"business-setup",en:"Business Setup",bn:"ব্যবসা স্থাপন",d:{en:"Company registration, trade licence, VAT and BIDA registration, work permits and other business licences.",bn:"কোম্পানি নিবন্ধন, ট্রেড লাইসেন্স, ভ্যাট ও বিডা নিবন্ধন, ওয়ার্ক পারমিটসহ বিভিন্ন ব্যবসায়িক লাইসেন্স।"}},
{g:0,u:"trade-and-commerce",en:"Trade and Commerce",bn:"বাণিজ্য ও ব্যবসা",d:{en:"Contract drafting and negotiation, tender vetting, trade advisory, finance and banking documentation, loan restructuring, mergers.",bn:"চুক্তি খসড়া ও দরকষাকষি, দরপত্র যাচাই, বাণিজ্য পরামর্শ, অর্থ ও ব্যাংকিং দলিল, ঋণ পুনর্গঠন, একীভূতকরণ।"}},
{g:1,u:"litigation",en:"Litigation",bn:"মামলা-মোকদ্দমা",d:{en:"NI Act, property, family, contractual, licensing, tax and VAT disputes, criminal defence, company matters, appeals and revisions.",bn:"এনআই অ্যাক্ট, সম্পত্তি, পারিবারিক, চুক্তি, লাইসেন্স, কর ও ভ্যাট-সংক্রান্ত বিরোধ, ফৌজদারি প্রতিরক্ষা, কোম্পানি বিষয়, আপিল ও রিভিশন।"}},
{g:1,u:"alternative-dispute-resolutions-amicable-settlements",en:"Alternative Dispute Resolution",bn:"বিকল্প বিরোধ নিষ্পত্তি",d:{en:"Family mediation, tax ADR, construction and commercial arbitration.",bn:"পারিবারিক মধ্যস্থতা, কর এডিআর, নির্মাণ ও বাণিজ্যিক সালিশ।"}},
{g:2,u:"banking",en:"Banking and Financial Matters",bn:"ব্যাংকিং ও আর্থিক বিষয়"},
{g:2,u:"telecommunications-broadcasting",en:"Telecommunications and Broadcasting",bn:"টেলিযোগাযোগ ও সম্প্রচার"},
{g:2,u:"intellectual-property",en:"Intellectual Property",bn:"বুদ্ধিবৃত্তিক সম্পত্তি"},
{g:2,u:"labour-and-employment",en:"Labour and Employment",bn:"শ্রম ও কর্মসংস্থান"},
{g:2,u:"taxation",en:"Taxation",bn:"কর"},
{g:3,u:"property-vetting",en:"Property Vetting",bn:"সম্পত্তি যাচাই"},
{g:3,u:"family-law",en:"Family Law",bn:"পারিবারিক আইন"}];
var OTHER={en:"Other",bn:"অন্যান্য"},T={need:{en:"Please describe your matter briefly.",bn:"অনুগ্রহ করে সংক্ষেপে বিষয়টি লিখুন।"}},VIEWS={about:1,practice:1,team:1,insights:1,faq:1,contact:1};
function $(i){return document.getElementById(i)}
function L(o){return o[lang]}
function wa(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent((DEMO?"[Redesign demo] ":"")+t)}
function types(){return A.concat([OTHER])}
function clear(n){while(n.firstChild)n.removeChild(n.firstChild)}
function el(t,a,k){var e=document.createElement(t);if(a)for(var n in a){if(n==="text")e.textContent=a[n];else e.setAttribute(n,a[n])}if(k)k.forEach(function(c){e.appendChild(c)});return e}
function renderAreas(){var c=$("groups");clear(c);G.forEach(function(g,i){var u=el("ul",{"class":"areas"});A.filter(function(a){return a.g===i}).forEach(function(a){var k=[el("strong",{text:a[lang]})];if(a.d)k.push(el("span",{text:L(a.d)}));u.appendChild(el("li",null,[el("a",{href:"https://juralacuity.com/portfolio-item/"+a.u+"/",target:"_blank",rel:"noopener"},k)]))});c.appendChild(el("div",{"class":"grp"},[el("h2",{"class":"t2",text:g[lang]}),u]))})}
function renderSelect(){var s=$("fType"),v=s.value;clear(s);types().forEach(function(m,i){s.appendChild(el("option",{value:String(i),text:m[lang]}))});if(v)s.value=v}
function applyStatic(){document.documentElement.lang=lang;
document.querySelectorAll("[data-bn]").forEach(function(e){if(!e.hasAttribute("data-en"))e.setAttribute("data-en",e.textContent);e.textContent=e.getAttribute(lang==="bn"?"data-bn":"data-en")});
var b=$("langBtn");b.textContent=lang==="bn"?"EN":"বাংলা";b.setAttribute("aria-label",lang==="bn"?"Switch to English":"বাংলায় দেখুন")}
function updateSend(){if($("fMsg").value.trim())$("fStatus").textContent="";var n=$("fName").value.trim(),m=$("fMsg").value.trim(),t=types()[+$("fType").value]||OTHER;
$("send").setAttribute("href",wa((lang==="bn"?"আমি এই বিষয়ে পরামর্শ চাই: ":"I would like to discuss: ")+t[lang]+(m?"\n"+m:"")+(n?"\n— "+n:"")))}
function contactLinks(){var t=wa(lang==="bn"?"আমি আপনাদের সাথে যোগাযোগ করতে চাই":"I would like to get in touch");["heroWa","mbWa"].forEach(function(i){var e=$(i);if(e)e.setAttribute("href",t)})}
function renderAll(){applyStatic();renderAreas();renderSelect();updateSend();contactLinks()}
function route(keep){var h=(location.hash||"#home").slice(1),m=$("main"),id="v-home";
document.querySelectorAll(".view").forEach(function(v){v.classList.remove("on")});
if(VIEWS[h])id="v-"+h;else if(h!=="home"){h="home";history.replaceState(null,"","#home")}
$(id).classList.add("on");
document.querySelectorAll("nav a[href^='#']").forEach(function(a){if(a.getAttribute("href")==="#"+h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
var a=h!=="home"&&document.querySelector("header nav a[href='#"+h+"']");
document.title=(a?a.textContent+" | ":"")+(lang==="bn"?"প্রাইভেট রিডিজাইন কনসেপ্ট":"Private Redesign Concept")+" | "+BASE;
if(keep!==true){window.scrollTo(0,0);m.focus({preventScroll:true})}}
$("langBtn").addEventListener("click",function(){lang=lang==="bn"?"en":"bn";try{localStorage.setItem("lang2",lang)}catch(e){}renderAll();route(true)});
["fName","fType","fMsg"].forEach(function(i){$(i).addEventListener("input",updateSend)});
$("send").addEventListener("click",function(e){if(!$("fMsg").value.trim()){e.preventDefault();$("fStatus").textContent=L(T.need);$("fMsg").focus()}else $("fStatus").textContent=""});
document.querySelector(".skip").addEventListener("click",function(e){e.preventDefault();$("main").focus()});
window.addEventListener("hashchange",function(){route()});
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});document.querySelectorAll("main section,.card,.tm").forEach(function(n){n.classList.add("rv");io.observe(n)});setTimeout(function(){document.querySelectorAll(".rv:not(.in)").forEach(function(n){n.classList.add("in")})},3000)}
renderAll();route(true);document.documentElement.classList.add("ready");
})();
