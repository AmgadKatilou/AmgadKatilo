/* Coffee Moments: a single friendly greeting chosen by the visitor's own local clock. */
(()=> {
 const boot=()=>{
  if(document.getElementById("coffee-moments"))return;
  const root=document.documentElement;
  const messages={
   en:{
    breakfast:["It's time for breakfast! 🥐","A fresh morning deserves a fresh start.","Enjoy your visit →","☀️"],
    coffee:["It's coffee o’clock! ☕","Take a little break and enjoy your coffee.","Enjoy your visit →","☕"],
    lunch:["It's time for lunch! 🍽️","Good food, better ideas. Take a proper break.","Enjoy your visit →","🍽️"],
    refresh:["Need a little refresh? 🌿","Stretch, breathe, and come back with fresh ideas.","Enjoy your visit →","🌿"],
    relax:["Time to relax. 🌙","You've done enough for now. Give yourself a peaceful moment.","Enjoy your visit →","📖"],
    late:["Still awake? 🌙","It's getting late. Maybe it's time to get some rest.","Enjoy your visit →","🌙"]
   },
   ar:{
    breakfast:["يلا وقت الفطار! 🥐","صباح جديد وبداية تستاهل حاجة حلوة.","استمتع بزيارتك ←","☀️"],
    coffee:["القهوة بتنادي عليك! ☕","خد استراحة صغيرة واستمتع بفنجان قهوة.","استمتع بزيارتك ←","☕"],
    lunch:["حان وقت الغداء! 🍽️","الأكل الحلو بيفتح النفس والأفكار كمان.","استمتع بزيارتك ←","🍽️"],
    refresh:["محتاج تفصل شوية؟ 🌿","اتمدد وخد نفس وارجع بأفكار جديدة.","استمتع بزيارتك ←","🌿"],
    relax:["وقت الراحة. 🌙","أنت تستاهل لحظة هدوء لنفسك.","استمتع بزيارتك ←","📖"],
    late:["لسه صاحي؟ 🌙","الوقت اتأخر... يمكن جه وقت الراحة.","استمتع بزيارتك ←","🌙"]
   }
  };
  const period=()=>{
   const h=new Date().getHours();
   if(h>=6&&h<10)return "breakfast";
   if(h>=10&&h<12)return "coffee";
   if(h>=12&&h<15)return "lunch";
   if(h>=15&&h<18)return "refresh";
   if(h>=18&&h<22)return "relax";
   return "late";
  };
  const lang=()=>/^ar/i.test(root.lang||"")||root.dir==="rtl"?"ar":"en";
  const zone=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"local time"}catch(e){return "local time"}};
  const key="coffeeMoments:"+new Date().toLocaleDateString("en-CA")+":"+period();
  try{if(localStorage.getItem(key)==="seen")return}catch(e){}
  const chosen=period(),strings=messages[lang()][chosen];
  const card=document.createElement("aside");card.id="coffee-moments";card.setAttribute("role","dialog");card.setAttribute("aria-live","polite");card.setAttribute("aria-label","Coffee Moments");card.dir=lang()==="ar"?"rtl":"ltr";
  card.innerHTML='<div class="cm-inner"><div class="cm-top"><span class="cm-mark">☕</span><span>Coffee Moments</span><button class="cm-close" type="button" aria-label="Close">×</button></div><div class="cm-art" aria-hidden="true">'+strings[3]+'</div><h2 class="cm-title"></h2><p class="cm-copy"></p><div class="cm-bottom"><button class="cm-cta" type="button"></button><span class="cm-time"></span></div></div>';
  card.querySelector(".cm-title").textContent=strings[0];card.querySelector(".cm-copy").textContent=strings[1];card.querySelector(".cm-cta").textContent=strings[2];
  const updateTime=()=>{try{card.querySelector(".cm-time").textContent=new Intl.DateTimeFormat(lang()==="ar"?"ar-EG":"en-US",{hour:"numeric",minute:"2-digit"}).format(new Date())+" · "+zone()}catch(e){}};
  updateTime();document.body.appendChild(card);
  let hideTimer;
  const close=()=>{card.classList.remove("is-visible");clearTimeout(hideTimer);try{localStorage.setItem(key,"seen")}catch(e){};setTimeout(()=>card.remove(),500)};
  card.querySelector(".cm-close").addEventListener("click",close);
  card.querySelector(".cm-cta").addEventListener("click",close);
  const observer=new MutationObserver(()=>{const current=messages[lang()][chosen];card.dir=lang()==="ar"?"rtl":"ltr";card.querySelector(".cm-title").textContent=current[0];card.querySelector(".cm-copy").textContent=current[1];card.querySelector(".cm-cta").textContent=current[2];updateTime()});
  observer.observe(root,{attributes:true,attributeFilter:["lang","dir"]});
  let tries=0;
  const reveal=()=>{
   if(!document.body.contains(card))return;
   const busy=document.visibilityState!=="visible"||document.querySelector(":focus")||document.documentElement.classList.contains("menu-open");
   if(busy&&tries++<12){setTimeout(reveal,2500);return}
   requestAnimationFrame(()=>card.classList.add("is-visible"));
   hideTimer=setTimeout(close,11500);
  };
  setTimeout(reveal,8500);
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
