/* Cinematic portfolio behavior: visitor-local clock, approximate IP city, scroll progress and reveals. */
(function(){
 const doc=document,root=doc.documentElement;
 const progress=doc.getElementById("cinematic-progress");
 const fill=progress&&progress.querySelector("span");
 const clock=doc.getElementById("visitorLocalTime");
 const place=doc.getElementById("visitorApproxLocation");
 const status=doc.getElementById("visitorMetaStatus");
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const ar=()=>root.lang==="ar";
 const words={
  en:{clock:"It's",morning:"in the morning now",afternoon:"in the afternoon now",evening:"in the evening now",night:"at night now",from:"You are visiting us from",loading:"Finding your approximate location…",unavailable:"Location unavailable",local:"Local time"},
  ar:{clock:"الساعة الآن",morning:"صباحًا",afternoon:"ظهرًا",evening:"مساءً",night:"ليلًا",from:"أنت تزورنا من",loading:"جارٍ تحديد موقعك التقريبي…",unavailable:"الموقع غير متاح",local:"التوقيت المحلي"}
 };
 let visitorTimeZone=Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";
 let period="";
 function getPeriod(hour){return hour<12?"morning":hour<17?"afternoon":hour<20?"evening":"night"}
 function updateClock(){
  if(!clock)return;
  try{
   const now=new Date();
   const time=new Intl.DateTimeFormat(ar()?"ar-EG":"en-US",{hour:"2-digit",minute:"2-digit",hour12:true,timeZone:visitorTimeZone}).format(now);
   const hour=Number(new Intl.DateTimeFormat("en-US",{hour:"2-digit",hourCycle:"h23",timeZone:visitorTimeZone}).format(now));
   const p=getPeriod(hour),w=ar()?words.ar:words.en;
   clock.textContent=ar()?w.clock+" "+time+" "+w[p]:w.clock+" "+time+" "+w[p];
   clock.setAttribute("datetime",now.toISOString());
  }catch(e){clock.textContent=new Intl.DateTimeFormat(undefined,{hour:"2-digit",minute:"2-digit"}).format(new Date())}
 }
 function localize(){
  const w=ar()?words.ar:words.en;
  if(status)status.textContent=w.loading;
  if(!place)return;
  const city=place.dataset.city,country=place.dataset.country;
  if(city||country){place.textContent=(ar()?"أنت تزورنا من ":"You are visiting us from ")+[city,country].filter(Boolean).join(", ")}
 }
 function applyLanguage(){
  updateClock();
  if(place&&place.dataset.city){
   const name=[place.dataset.city,place.dataset.country].filter(Boolean).join(", ");
   place.textContent=ar()?"أنت تزورنا من "+name:"You are visiting us from "+name;
  }else if(status){status.textContent=ar()?words.ar.unavailable:words.en.unavailable}
 }
 updateClock();setInterval(updateClock,15000);
 if(status)status.textContent=ar()?words.ar.loading:words.en.loading;
 /* IP-derived city/country only; no GPS permission or precise coordinates are requested. */
 fetch("https://ipapi.co/json/",{headers:{Accept:"application/json"},cache:"no-store"})
  .then(r=>{if(!r.ok)throw new Error("Location lookup unavailable");return r.json()})
  .then(data=>{
   const city=typeof data.city==="string"?data.city.trim():"";
   const country=typeof data.country_name==="string"?data.country_name.trim():"";
   if(data.timezone&&typeof data.timezone==="string")visitorTimeZone=data.timezone;
   if(place){place.dataset.city=city;place.dataset.country=country}
   if(status)status.hidden=true;
   if(place){const name=[city,country].filter(Boolean).join(", ");place.textContent=name?(ar()?"أنت تزورنا من "+name:"You are visiting us from "+name):(ar()?words.ar.unavailable:words.en.unavailable)}
   updateClock();
  }).catch(()=>{if(status){status.textContent=ar()?words.ar.unavailable:words.en.unavailable}if(place)place.textContent=ar()?"الموقع التقريبي غير متاح":"Approximate location unavailable"});
 const toggle=doc.getElementById("toggle");
 if(toggle)new MutationObserver(applyLanguage).observe(root,{attributes:true,attributeFilter:["lang"]});
 function onScroll(){
  const max=doc.documentElement.scrollHeight-window.innerHeight;
  const value=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
  if(fill)fill.style.width=(value*100).toFixed(2)+"%";
  doc.body.classList.toggle("cinematic-scrolling",window.scrollY>20);
 }
 window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onScroll);onScroll();
 if(!reduced&&"IntersectionObserver"in window){
  const targets=[...doc.querySelectorAll("main>section, .hero, #data-playground")];
  targets.forEach((el,i)=>{el.classList.add("cinematic-reveal");el.style.setProperty("--reveal-delay",(i%3)*70+"ms")});
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}
  }),{threshold:.08,rootMargin:"0px 0px -5% 0px"});
  targets.forEach(el=>observer.observe(el));
 }else doc.querySelectorAll("main>section,.hero,#data-playground").forEach(el=>el.classList.add("is-visible"));
 const sections=[...doc.querySelectorAll("main>section[id]")];
 sections.forEach((section,i)=>{
  const kicker=section.querySelector(".eyebrow");
  if(kicker&&!kicker.querySelector(".cinematic-section-marker"))kicker.classList.add("cinematic-section-marker");
 });
})();
