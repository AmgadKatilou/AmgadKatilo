/* Cinematic portfolio behavior: visitor-local clock, approximate IP city, scroll progress and reveals. */
(function(){
 const doc=document,root=doc.documentElement;

 const heroEditorial=doc.createElement("style");
 heroEditorial.id="hero-editorial-espresso";
 heroEditorial.textContent=`
  /* Hero-only visual refresh. All selectors are scoped to the existing hero. */
  .hero{
   isolation:isolate;overflow:hidden;
   background:
    radial-gradient(ellipse at 78% 42%,rgba(171,119,61,.19),transparent 36%),
    radial-gradient(ellipse at 8% 12%,rgba(104,65,43,.25),transparent 42%),
    linear-gradient(118deg,#100c0a 0%,#21150f 54%,#120e0b 100%);
   border:1px solid rgba(210,174,119,.12);
   border-radius:3px;
   padding-left:clamp(24px,4vw,54px);
   padding-right:clamp(24px,4vw,54px);
   margin-top:22px;
   box-shadow:0 28px 80px rgba(0,0,0,.24),inset 0 1px rgba(255,255,255,.035);
  }
  .hero:before{
   content:"";position:absolute;inset:0;z-index:0;pointer-events:none;
   background:linear-gradient(105deg,rgba(10,8,7,.1) 0%,rgba(10,8,7,.02) 48%,rgba(210,166,104,.08) 100%);
  }
  .hero:after{
   left:clamp(24px,4vw,54px);right:clamp(24px,4vw,54px);
   background:linear-gradient(90deg,#b88b56,rgba(255,255,255,.13) 66%,transparent);
  }
  .hero>div:first-child{z-index:2;max-width:690px}
  .hero .eyebrow{color:#c9a574;letter-spacing:.24em}
  .hero .eyebrow:before{background:#c9a574}
  .hero h1{
   color:#f4eee5;font-family:Georgia,"Times New Roman",serif;
   font-size:clamp(50px,6.4vw,76px);font-weight:500;
   letter-spacing:-.045em;line-height:1.02;margin:22px 0 20px;
   text-wrap:balance;
  }
  .hero h1 span{color:#d3ad7b;font-weight:500}
  .hero .lead:first-of-type{color:#d8c4a9;letter-spacing:.13em;font-size:10px}
  .hero .lead{color:#c7bdb1;max-width:590px}
  .hero .hero-tagline{color:#f0e8dc;font-size:clamp(16px,1.6vw,19px);line-height:1.65;max-width:590px}
  .hero .btn{
   min-height:46px;padding:11px 20px;border-radius:2px;
   border-color:rgba(210,174,119,.48);color:#ead9c0;
   background:rgba(255,255,255,.025);letter-spacing:.045em;
  }
  .hero .btn:hover{border-color:#e1bd8c;background:rgba(211,173,123,.1);transform:translateY(-3px)}
  .hero .btn.primary{
   background:linear-gradient(135deg,#d8b783,#b88a55);
   border-color:#d8b783;color:#21160e;
   box-shadow:0 8px 24px rgba(184,138,85,.16);
  }
  .hero .btn.primary:hover{background:linear-gradient(135deg,#e6c99c,#c69a65)}
  .hero .portrait-frame{max-width:290px}
  .hero .portrait-frame:before{
   border-color:rgba(211,173,123,.62);inset:-15px 15px 15px -15px;
   box-shadow:12px 12px 0 rgba(184,138,85,.055);
  }
  .hero .portrait-frame:after{color:#c5a77d;letter-spacing:.18em}
  .hero .portrait{
   border-color:rgba(232,210,180,.3);
   filter:saturate(.88) contrast(1.06);
   box-shadow:0 22px 55px rgba(0,0,0,.38);
  }
  html[dir=rtl] .hero{background:
   radial-gradient(ellipse at 22% 42%,rgba(171,119,61,.19),transparent 36%),
   radial-gradient(ellipse at 92% 12%,rgba(104,65,43,.25),transparent 42%),
   linear-gradient(242deg,#100c0a 0%,#21150f 54%,#120e0b 100%)}
  html[dir=rtl] .hero:after{background:linear-gradient(270deg,#b88b56,rgba(255,255,255,.13) 66%,transparent)}
  html[dir=rtl] .hero .portrait-frame:before{inset:-15px -15px 15px 15px}
  @media(max-width:760px){
   .hero{margin-top:12px;padding:54px 23px 62px;gap:43px;border-radius:2px}
   .hero:after{left:23px;right:23px}
   .hero>div:first-child{max-width:none}
   .hero h1{font-size:clamp(43px,11vw,59px);margin:17px 0}
   .hero .hero-tagline{font-size:15px}
   .hero .portrait-frame{max-width:230px}
   .hero .portrait-frame:after{font-size:8px}
  }
  @media(max-width:380px){
   .hero{padding-left:18px;padding-right:18px}
   .hero .btn{padding:10px 13px}
  }
  @media(prefers-reduced-motion:reduce){.hero .btn{transition:none}}
 `;
 doc.head.appendChild(heroEditorial);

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
 /* IP-derived city/country only; no GPS permission or precise coordinates are requested.
    Try two independent providers so one blocked or unavailable endpoint does not break the location label. */
 async function lookupApproximateLocation(){
  const providers=[
   async()=>{const r=await fetch("https://ipwho.is/",{headers:{Accept:"application/json"},cache:"no-store",credentials:"omit"});if(!r.ok)throw new Error("ipwho unavailable");const d=await r.json();if(d.success===false)throw new Error("ipwho lookup failed");return {city:d.city,country:d.country,timezone:d.timezone&&d.timezone.id}},
   async()=>{const r=await fetch("https://ipapi.co/json/",{headers:{Accept:"application/json"},cache:"no-store",credentials:"omit"});if(!r.ok)throw new Error("ipapi unavailable");const d=await r.json();if(d.error)throw new Error("ipapi lookup failed");return {city:d.city,country:d.country_name,timezone:d.timezone}}
  ];
  for(const provider of providers){
   try{
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),6500);
    try{
     const data=await Promise.race([provider(),new Promise((_,reject)=>controller.signal.addEventListener("abort",()=>reject(new Error("Location request timed out")),{once:true}))]);
     clearTimeout(timer);
     const city=typeof data.city==="string"?data.city.trim():"";
     const country=typeof data.country==="string"?data.country.trim():"";
     if(!city&&!country)throw new Error("No approximate place returned");
     if(data.timezone&&typeof data.timezone==="string")visitorTimeZone=data.timezone;
     if(place){place.dataset.city=city;place.dataset.country=country}
     if(status)status.hidden=true;
     const name=[city,country].filter(Boolean).join(", ");
     if(place)place.textContent=ar()?"أنت تزورنا من "+name:"You are visiting us from "+name;
     updateClock();
     return;
    }catch(error){clearTimeout(timer);throw error}
   }catch(error){/* Try the next provider. */}
  }
  if(status)status.textContent=ar()?"الموقع غير متاح حاليًا":"Location unavailable right now";
  if(place)place.textContent=ar()?"تعذر تحديد المدينة التقريبية":"Could not determine approximate city";
 }
 lookupApproximateLocation();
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
