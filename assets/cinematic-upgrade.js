/* Cinematic portfolio behavior: visitor-local clock, approximate IP city, scroll progress and reveals. */
(function(){
 const doc=document,root=doc.documentElement;

 const aboutEditorial=doc.createElement("style");
 aboutEditorial.id="about-editorial-refresh";
 aboutEditorial.textContent=`
  /* Education editorial refresh. Scoped only to #education. */
  #education.education-editorial{position:relative;isolation:isolate;overflow:hidden;padding:clamp(62px,7vw,88px) clamp(22px,4vw,54px);margin-top:22px;background:radial-gradient(ellipse at 88% 5%,rgba(176,126,69,.12),transparent 38%),linear-gradient(125deg,#17100c 0%,#21150f 54%,#120d0a 100%);border:1px solid rgba(205,166,112,.13);border-radius:3px;box-shadow:0 24px 70px rgba(0,0,0,.16)}
  #education.education-editorial>.eyebrow{color:#c9a574;margin-bottom:18px}
  #education .education-heading{max-width:850px}
  #education .education-heading h2{font-family:Georgia,"Times New Roman",serif;font-size:clamp(36px,4.8vw,58px);line-height:1.12;letter-spacing:-.035em;color:#f4eadb;margin:0 0 14px}
  #education .education-lead{max-width:720px;color:#c8b9a8;font-size:15px;line-height:1.9;margin:0}
  #education .education-degree{margin-top:34px;padding:25px 28px;border:0;border-radius:22px;background:linear-gradient(115deg,rgba(75,49,32,.48),rgba(25,17,12,.82));box-shadow:inset 0 1px rgba(255,255,255,.035)}
  #education .education-kicker{display:block;color:#c9a574;font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}
  #education .education-degree-main{display:flex;align-items:center;gap:20px;margin-top:18px}
  #education .education-mark{flex:0 0 48px;width:48px;height:48px;display:grid;place-items:center;border-radius:50%;background:rgba(201,165,116,.12);color:#d9b47e;font:600 15px Georgia,serif}
  #education .education-degree h3{font-family:Georgia,"Times New Roman",serif;color:#f0dfc7;font-size:clamp(20px,2.4vw,27px);line-height:1.35;margin:0 0 8px}
  #education .education-degree p{color:#c8b9a8;font-size:13px;line-height:1.8;margin:0}
  #education .education-certificates{margin-top:34px}
  #education .education-cert-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:16px}
  #education .education-count{color:#d9b47e;font:500 19px Georgia,serif}
  #education .education-cert-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
  #education .education-cert{min-height:58px;display:flex;align-items:center;padding:14px 17px;border-radius:15px;background:rgba(255,255,255,.035);color:#d8c9b7;font-size:12px;line-height:1.7;box-shadow:inset 0 1px rgba(255,255,255,.025);transition:background .2s,transform .2s}
  #education .education-cert:hover{background:rgba(201,165,116,.09);transform:translateY(-2px)}
  html[dir=rtl] #education.education-editorial{background:radial-gradient(ellipse at 12% 5%,rgba(176,126,69,.12),transparent 38%),linear-gradient(235deg,#17100c 0%,#21150f 54%,#120d0a 100%)}
  html[dir=rtl] #education .education-heading h2,html[dir=rtl] #education .education-degree h3{font-family:Cairo,Arial,sans-serif;letter-spacing:0;line-height:1.45}
  html[dir=rtl] #education .education-kicker{letter-spacing:0}
  @media(max-width:760px){#education.education-editorial{padding:54px 21px 60px;margin-top:12px}#education .education-heading h2{font-size:clamp(32px,8.5vw,44px);line-height:1.3}#education .education-lead{font-size:13px}#education .education-degree{padding:22px 20px;margin-top:26px}#education .education-degree-main{gap:14px}#education .education-mark{flex-basis:40px;width:40px;height:40px}#education .education-cert-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#education .education-cert{min-height:54px;padding:12px;font-size:11px}}
  @media(max-width:390px){#education .education-cert-grid{grid-template-columns:1fr}}
  @media(prefers-reduced-motion:reduce){#education .education-cert{transition:none}}
  /* Text-first About refresh. Scoped to #about; other sections remain untouched. */
  #about.about-editorial{position:relative;isolation:isolate;overflow:hidden;padding:clamp(66px,8vw,100px) clamp(22px,4vw,54px);margin-top:22px;background:radial-gradient(ellipse at 92% 8%,rgba(176,126,69,.13),transparent 38%),linear-gradient(125deg,#17100c 0%,#21150f 52%,#120d0a 100%);border:1px solid rgba(205,166,112,.16);border-radius:3px;box-shadow:0 24px 70px rgba(0,0,0,.18)}
  #about.about-editorial:after{content:"";position:absolute;left:clamp(22px,4vw,54px);right:clamp(22px,4vw,54px);bottom:0;height:1px;background:linear-gradient(90deg,#b88b56,rgba(255,255,255,.12),transparent);pointer-events:none}
  #about.about-editorial>.eyebrow{color:#c9a574;margin-bottom:24px}
  #about .about-intro{max-width:920px;position:relative;z-index:1}
  #about .about-intro h2{max-width:850px;font-family:Georgia,"Times New Roman",serif;font-size:clamp(36px,5.1vw,62px);line-height:1.13;letter-spacing:-.035em;color:#f4eadb;margin:0 0 24px}
  #about .about-lead{max-width:830px;color:#e7d3b7;font-size:clamp(17px,2vw,21px);line-height:1.85;font-weight:600;margin:0 0 12px}
  #about .about-copy{max-width:790px;color:#c8b9a8;font-size:15px;line-height:2;margin:0}
  #about .about-panels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:38px}
  #about .about-panel{position:relative;min-height:150px;padding:25px 27px 26px;border:0;border-radius:22px;background:linear-gradient(135deg,rgba(65,43,29,.42),rgba(19,14,11,.78));transition:transform .25s,background .25s;box-shadow:inset 0 1px rgba(255,255,255,.035)}
  #about .about-panel:hover{transform:translateY(-3px);background:linear-gradient(135deg,rgba(82,54,34,.5),rgba(22,15,11,.86))}
  #about .about-index{display:block;color:#b88b56;font:700 10px Manrope,sans-serif;letter-spacing:.2em;margin-bottom:12px}
  #about .about-panel h3{font-size:18px;color:#f0dfc7;margin:0 0 8px;font-weight:700}
  #about .about-panel p{font-size:13px;line-height:1.9;color:#c8b9a8;margin:0}
  #about .about-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:760px;margin-top:22px}
  #about .about-stat{padding:14px 16px;border:0;border-radius:18px;background:rgba(255,255,255,.035);box-shadow:inset 0 1px rgba(255,255,255,.025)}
  #about .about-stat strong{display:block;color:#d9b47e;font:600 24px Georgia,"Times New Roman",serif;margin-bottom:3px}
  #about .about-stat span{display:block;color:#bfb09f;font-size:11px;line-height:1.6}
  #about .about-signoff{display:inline-block;margin:28px 0 0;padding:0 0 8px;border-bottom:1px solid #b88b56;color:#d9b47e;font-size:14px;font-weight:600;letter-spacing:.01em}
  html[dir=rtl] #about.about-editorial{background:radial-gradient(ellipse at 8% 8%,rgba(176,126,69,.13),transparent 38%),linear-gradient(235deg,#17100c 0%,#21150f 52%,#120d0a 100%)}
  html[dir=rtl] #about .about-intro h2{font-family:Cairo,Arial,sans-serif;letter-spacing:0;line-height:1.45}
  html[dir=rtl] #about .about-panel h3{font-family:Cairo,Arial,sans-serif}
  html[dir=rtl] #about .about-signoff{letter-spacing:0}
  @media(max-width:760px){
   #about.about-editorial{padding:58px 21px 64px;margin-top:12px}
   #about .about-intro h2{font-size:clamp(33px,9vw,46px);line-height:1.35;margin-bottom:18px}
   #about .about-lead{font-size:16px;line-height:1.9}
   #about .about-copy{font-size:13px;line-height:2}
   #about .about-panels{grid-template-columns:1fr;margin-top:28px;gap:11px}
   #about .about-panel{min-height:unset;padding:21px}
   #about .about-stats{gap:8px}
   #about .about-stat{padding:12px 10px}
   #about .about-stat strong{font-size:21px}
   #about .about-stat span{font-size:10px}
   #about .about-signoff{font-size:12px;line-height:1.9}
  }
  @media(max-width:390px){#about .about-stats{grid-template-columns:1fr}#about .about-stat{display:flex;align-items:center;gap:12px}#about .about-stat strong{min-width:62px;margin:0}}
  @media(prefers-reduced-motion:reduce){#about .about-panel{transition:none}}
 `;
 doc.head.appendChild(aboutEditorial);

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
  .hero .visual{max-width:290px}
  .hero .visual:before{
   border-color:rgba(211,173,123,.62);inset:-15px 15px 15px -15px;
   box-shadow:12px 12px 0 rgba(184,138,85,.055);
  }
  .hero .visual:after{color:#c5a77d;letter-spacing:.18em}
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
  html[dir=rtl] .hero .visual:before{inset:-15px -15px 15px 15px}
  @media(max-width:760px){
   .hero{margin-top:12px;padding:54px 23px 62px;gap:43px;border-radius:2px}
   .hero:after{left:23px;right:23px}
   .hero>div:first-child{max-width:none}
   .hero h1{font-size:clamp(43px,11vw,59px);margin:17px 0}
   .hero .hero-tagline{font-size:15px}
   .hero .visual{max-width:230px}
   .hero .visual:after{font-size:8px}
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

 const skillsEditorial=doc.createElement("style");
 skillsEditorial.id="skills-editorial-refresh";
 skillsEditorial.textContent=`
  /* Skills editorial refresh — visual-only; preserve labels, levels and click insights. */
  #skills.skills-editorial{
    position:relative;isolation:isolate;overflow:hidden;
    padding:clamp(58px,7vw,86px) clamp(22px,4vw,54px);
    margin-top:22px;
    background:
      radial-gradient(ellipse at 88% 4%,rgba(176,126,69,.14),transparent 38%),
      linear-gradient(125deg,#17100c 0%,#21150f 54%,#120d0a 100%);
    border:1px solid rgba(205,166,112,.14);border-radius:3px;
    box-shadow:0 24px 70px rgba(0,0,0,.16);
  }
  #skills.skills-editorial>.eyebrow{color:#c9a574;margin-bottom:18px}
  #skills.skills-editorial>h2{
    max-width:850px;margin:0 0 32px;color:#f4eadb;
    font:500 clamp(36px,4.8vw,58px)/1.12 Georgia,"Times New Roman",serif;
    letter-spacing:-.035em;
  }
  #skills.skills-editorial .chips{
    display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
    gap:12px;max-width:100%;
  }
  #skills.skills-editorial .chip{
    position:relative;display:flex;align-items:center;min-height:66px;
    padding:15px 18px;border:1px solid rgba(201,165,116,.16);
    border-radius:16px;background:linear-gradient(115deg,rgba(75,49,32,.36),rgba(25,17,12,.38));
    color:#e9dccb;font-size:12px;line-height:1.65;font-weight:700;
    box-shadow:inset 0 1px rgba(255,255,255,.035);
    cursor:pointer;transition:background .25s ease,border-color .25s ease,box-shadow .25s ease,translate .25s ease;
  }
  #skills.skills-editorial .chip:nth-child(-n+3){
    border-color:rgba(201,165,116,.34);color:#e8c99e;
    background:linear-gradient(115deg,rgba(105,72,43,.43),rgba(34,23,16,.5));
  }
  #skills.skills-editorial .chip:hover,
  #skills.skills-editorial .chip:focus-visible,
  #skills.skills-editorial .chip[aria-pressed="true"]{
    translate:0 -3px;border-color:rgba(226,185,135,.72);
    background:linear-gradient(115deg,rgba(111,76,47,.5),rgba(37,25,17,.62));
    box-shadow:inset 0 1px rgba(255,255,255,.06),0 12px 28px rgba(0,0,0,.18);
    outline:none;
  }
  #skills.skills-editorial .skill-insight{
    margin-top:18px;padding:18px 20px;border:1px solid rgba(201,165,116,.28);
    border-radius:16px;background:linear-gradient(120deg,rgba(75,49,32,.48),rgba(25,17,12,.58));
    color:#d9c9b7;font-size:12px;line-height:1.9;
  }
  #skills.skills-editorial .skill-insight strong{color:#e2b987;font-size:13px}
  html[dir=rtl] #skills.skills-editorial{
    background:
      radial-gradient(ellipse at 12% 4%,rgba(176,126,69,.14),transparent 38%),
      linear-gradient(235deg,#17100c 0%,#21150f 54%,#120d0a 100%);
  }
  html[dir=rtl] #skills.skills-editorial>h2{font-family:Cairo,Arial,sans-serif;letter-spacing:0;line-height:1.4}
  html[dir=rtl] #skills.skills-editorial .chip,
  html[dir=rtl] #skills.skills-editorial .skill-insight{font-family:Cairo,Arial,sans-serif}
  @media(max-width:760px){
    #skills.skills-editorial{padding:52px 21px 58px;margin-top:12px}
    #skills.skills-editorial>h2{font-size:clamp(32px,8.5vw,44px);line-height:1.3;margin-bottom:25px}
    #skills.skills-editorial .chips{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
    #skills.skills-editorial .chip{min-height:62px;padding:13px 14px;font-size:11px}
  }
  @media(max-width:420px){#skills.skills-editorial .chips{grid-template-columns:1fr}}
  @media(prefers-reduced-motion:reduce){#skills.skills-editorial .chip{transition:none}}
 `;
 doc.head.appendChild(skillsEditorial);
 const skillsSection=doc.getElementById("skills");
 if(skillsSection)skillsSection.classList.add("skills-editorial");

 const careerEditorial=doc.createElement("style");
 careerEditorial.id="career-editorial-refresh";
 careerEditorial.textContent=`
  /* Career editorial refresh — presentation only; preserve every existing career detail. */
  #career.career-editorial{
    position:relative;isolation:isolate;overflow:hidden;
    padding:clamp(62px,7vw,88px) clamp(22px,4vw,54px);
    margin-top:22px;
    background:
      radial-gradient(ellipse at 88% 5%,rgba(176,126,69,.13),transparent 38%),
      linear-gradient(125deg,#17100c 0%,#21150f 54%,#120d0a 100%);
    border:1px solid rgba(205,166,112,.14);border-radius:3px;
    box-shadow:0 24px 70px rgba(0,0,0,.16);
  }
  #career.career-editorial>.eyebrow{color:#c9a574;margin-bottom:18px}
  #career.career-editorial>h2{
    max-width:850px;margin:0 0 38px;color:#f4eadb;
    font:500 clamp(36px,4.8vw,58px)/1.12 Georgia,"Times New Roman",serif;
    letter-spacing:-.035em;
  }
  #career.career-editorial .timeline{
    max-width:900px;margin:0;padding:4px 0 4px 38px;
    border-left:1px solid rgba(201,165,116,.42);
  }
  #career.career-editorial .timeline-item{
    position:relative;margin:0 0 12px;padding:18px 22px 19px;
    border:0;border-radius:17px;
    background:linear-gradient(110deg,rgba(75,49,32,.36),rgba(25,17,12,.38));
    box-shadow:inset 0 1px rgba(255,255,255,.035);
    transform:none!important;filter:none!important;opacity:1!important;
    transition:background .25s ease,box-shadow .25s ease,translate .25s ease;
  }
  #career.career-editorial .timeline-item:last-child{margin-bottom:0}
  #career.career-editorial .timeline-item:hover,
  #career.career-editorial .timeline-item.is-active{
    padding:18px 22px 19px;
    background:linear-gradient(110deg,rgba(111,76,47,.42),rgba(37,25,17,.58));
    box-shadow:inset 0 1px rgba(255,255,255,.06),0 12px 28px rgba(0,0,0,.14);
    translate:3px 0;
  }
  #career.career-editorial .timeline-dot{
    left:-45px;top:25px;width:13px;height:13px;
    border:2px solid #c9a574;background:#21150f;
    box-shadow:0 0 0 5px rgba(201,165,116,.10);
  }
  #career.career-editorial .timeline-item:hover .timeline-dot,
  #career.career-editorial .timeline-item.is-active .timeline-dot{
    border-color:#e5c18f;background:#e5c18f;
    box-shadow:0 0 0 6px rgba(201,165,116,.15),0 0 14px rgba(201,165,116,.38);
  }
  #career.career-editorial .timeline-date{
    display:inline-flex;align-items:center;margin:0 0 9px;padding:5px 10px;
    border-radius:30px;background:rgba(201,165,116,.10);
    color:#d9b47e;font:700 9px/1.5 Manrope,sans-serif;
    letter-spacing:.14em;text-shadow:none!important;
  }
  #career.career-editorial .timeline-item h3{
    margin:0 0 4px;color:#f0dfc7;font-size:17px;line-height:1.5;
    font-weight:700;letter-spacing:0;
  }
  #career.career-editorial .timeline-item p{
    color:#c8b9a8;font-size:13px;line-height:1.85;margin:0;
  }
  #career.career-editorial .timeline-item:hover h3,
  #career.career-editorial .timeline-item.is-active h3{color:#fff2df}
  #career.career-editorial .timeline-item:hover p,
  #career.career-editorial .timeline-item.is-active p{color:#e0cfbb}
  html[dir=rtl] #career.career-editorial{
    background:
      radial-gradient(ellipse at 12% 5%,rgba(176,126,69,.13),transparent 38%),
      linear-gradient(235deg,#17100c 0%,#21150f 54%,#120d0a 100%);
  }
  html[dir=rtl] #career.career-editorial>h2{
    font-family:Cairo,Arial,sans-serif;letter-spacing:0;line-height:1.45;
  }
  html[dir=rtl] #career.career-editorial .timeline{
    margin:0;padding:4px 38px 4px 0;border-left:0;
    border-right:1px solid rgba(201,165,116,.42);
  }
  html[dir=rtl] #career.career-editorial .timeline-item:hover,
  html[dir=rtl] #career.career-editorial .timeline-item.is-active{translate:-3px 0}
  html[dir=rtl] #career.career-editorial .timeline-dot{left:auto;right:-45px}
  html[dir=rtl] #career.career-editorial .timeline-date{letter-spacing:0}
  html[dir=rtl] #career.career-editorial .timeline-item h3,
  html[dir=rtl] #career.career-editorial .timeline-item p{font-family:Cairo,Arial,sans-serif}
  @media(max-width:760px){
    #career.career-editorial{padding:54px 21px 60px;margin-top:12px}
    #career.career-editorial>h2{font-size:clamp(32px,8.5vw,44px);line-height:1.3;margin-bottom:27px}
    #career.career-editorial .timeline{padding-left:27px}
    #career.career-editorial .timeline-item{padding:16px 16px 17px;margin-bottom:10px}
    #career.career-editorial .timeline-item:hover,
    #career.career-editorial .timeline-item.is-active{padding:16px 16px 17px;translate:0 0}
    #career.career-editorial .timeline-dot{left:-34px;top:22px;width:12px;height:12px}
    #career.career-editorial .timeline-item h3{font-size:15px}
    #career.career-editorial .timeline-item p{font-size:12px}
    html[dir=rtl] #career.career-editorial .timeline{padding:4px 27px 4px 0}
    html[dir=rtl] #career.career-editorial .timeline-dot{left:auto;right:-34px}
  }
  @media(prefers-reduced-motion:reduce){
    #career.career-editorial .timeline-item{transition:none}
  }
`;
 doc.head.appendChild(careerEditorial);
})();
