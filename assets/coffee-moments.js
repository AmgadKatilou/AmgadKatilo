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

/* Vinyl Saxophone Player — isolated enhancement; no existing page content or theme changes. */
(()=> {
 const init=()=>{
  if(document.getElementById("vinyl-sax-player"))return;
  const style=document.createElement("style");
  style.textContent=`
   #vinyl-sax-player{position:fixed;right:18px;bottom:18px;z-index:9999;width:54px;height:54px;padding:0;border:1px solid rgba(205,174,119,.48);border-radius:50%;background:linear-gradient(145deg,#1b2028,#090c12);box-shadow:0 5px 20px rgba(0,0,0,.38),inset 0 1px 2px rgba(255,255,255,.13);display:grid;place-items:center;cursor:pointer;isolation:isolate;transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease;-webkit-tap-highlight-color:transparent}
   #vinyl-sax-player:hover{transform:translateY(-2px) scale(1.04);border-color:#c8a878;box-shadow:0 7px 24px rgba(0,0,0,.48),0 0 14px rgba(200,168,120,.13)}
   #vinyl-sax-player:focus-visible{outline:2px solid var(--accent,#39c5d9);outline-offset:4px}
   #vinyl-sax-player .vinyl-disc{width:40px;height:40px;border-radius:50%;position:relative;background:repeating-radial-gradient(circle at center,#20242a 0 1px,#0b0e13 1.5px 2.5px,#292d33 3px 3.5px);border:1px solid #505058;box-shadow:inset 0 0 0 2px #090b0f,inset 0 0 0 4px #292d32}
   #vinyl-sax-player .vinyl-label{position:absolute;left:50%;top:50%;width:13px;height:13px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#e0c99d 0 1.5px,#a77b48 2px 5px,#4a3425 5.5px 6.5px);border:1px solid #d5b987}
   #vinyl-sax-player .vinyl-arm{position:absolute;right:3px;top:5px;width:12px;height:2px;border-radius:2px;background:#d7c5a6;transform:rotate(48deg);transform-origin:right center;opacity:.9}
   #vinyl-sax-player .vinyl-state{position:absolute;right:-1px;bottom:-1px;width:17px;height:17px;border-radius:50%;background:#172331;border:1px solid #b99a6c;color:#f0dfbf;display:grid;place-items:center;font:10px/1 Arial,sans-serif;box-shadow:0 1px 5px #0008}
   #vinyl-sax-player.is-playing .vinyl-disc{animation:vinylSpin 3.2s linear infinite}
   #vinyl-sax-player.is-playing .vinyl-arm{transform:rotate(34deg)}
   @keyframes vinylSpin{to{transform:rotate(360deg)}}
   #vinyl-sax-player .vinyl-tooltip{position:absolute;right:62px;bottom:50%;transform:translateY(50%);white-space:nowrap;padding:5px 9px;border:1px solid #ffffff20;border-radius:4px;background:#101a29;color:#f4f7fb;font:10px/1.5 Manrope,Arial,sans-serif;opacity:0;pointer-events:none;transition:opacity .2s}
   #vinyl-sax-player:hover .vinyl-tooltip,#vinyl-sax-player:focus-visible .vinyl-tooltip{opacity:1}
   html[dir=rtl] #vinyl-sax-player{right:auto;left:18px}
   html[dir=rtl] #vinyl-sax-player .vinyl-tooltip{right:auto;left:62px}
   @media(max-width:600px){#vinyl-sax-player{width:49px;height:49px;right:13px;bottom:13px}#vinyl-sax-player .vinyl-disc{width:36px;height:36px}html[dir=rtl] #vinyl-sax-player{left:13px}}
   @media(prefers-reduced-motion:reduce){#vinyl-sax-player.is-playing .vinyl-disc{animation:none}}
  `;
  document.head.appendChild(style);
  const button=document.createElement("button");
  button.id="vinyl-sax-player";button.type="button";button.setAttribute("aria-pressed","false");
  button.setAttribute("aria-label","Play soft saxophone jazz");
  button.title="Play soft saxophone jazz";
  button.innerHTML='<span class="vinyl-disc" aria-hidden="true"><span class="vinyl-label"></span><span class="vinyl-arm"></span></span><span class="vinyl-state" aria-hidden="true">▶</span><span class="vinyl-tooltip" aria-hidden="true">Soft Sax Jazz</span>';
  document.body.appendChild(button);

  let ctx=null,playing=false,timer=null,nextTime=0,step=0,voices=[];
  const bpm=76,beat=60/bpm;
  const melody=[62,65,69,72,69,65,67,69,72,74,72,69,65,67,69,65,62,65,69,74,72,69,67,65,60,64,67,72,69,67,64,60];
  const chordRoots=[50,55,48,53];
  const chordTones=[[0,3,7,10],[0,3,7,10],[0,4,7,10],[0,4,7,11]];
  const mtof=n=>440*Math.pow(2,(n-69)/12);
  function makeSaxWave(){
   const real=new Float32Array(12),imag=new Float32Array(12);
   const amps=[0,1,.52,.31,.20,.13,.085,.055,.035,.022,.014,.009];
   for(let i=1;i<amps.length;i++)imag[i]=amps[i];
   return ctx.createPeriodicWave(real,imag,{disableNormalization:false});
  }
  let saxWave;
  function saxNote(note,start,duration){
   const osc=ctx.createOscillator(),vib=ctx.createOscillator(),vibGain=ctx.createGain();
   const filter=ctx.createBiquadFilter(),gain=ctx.createGain();
   osc.setPeriodicWave(saxWave);osc.frequency.setValueAtTime(mtof(note),start);
   vib.frequency.value=5.1;vibGain.gain.value= mtof(note)*.006;
   vib.connect(vibGain);vibGain.connect(osc.detune);
   filter.type="lowpass";filter.frequency.setValueAtTime(2100,start);filter.Q.value=.7;
   gain.gain.setValueAtTime(.0001,start);
   gain.gain.exponentialRampToValueAtTime(.047,start+.055);
   gain.gain.setTargetAtTime(.028,start+.11,.12);
   gain.gain.setTargetAtTime(.0001,start+duration-.08,.12);
   osc.connect(filter);filter.connect(gain);gain.connect(ctx.destination);
   osc.start(start);vib.start(start);osc.stop(start+duration+.08);vib.stop(start+duration+.08);
   voices.push(osc,vib);
  }
  function padChord(index,start){
   const root=chordRoots[index%4],tones=chordTones[index%4];
   tones.forEach((offset,i)=>{
    const osc=ctx.createOscillator(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
    osc.type=i===0?"triangle":"sine";osc.frequency.value=mtof(root+offset);
    filter.type="lowpass";filter.frequency.value=850;
    gain.gain.setValueAtTime(.0001,start);gain.gain.linearRampToValueAtTime(i===0?.010:.006,start+.8);
    gain.gain.setTargetAtTime(.0001,start+beat*4-.25,.35);
    osc.connect(filter);filter.connect(gain);gain.connect(ctx.destination);
    osc.start(start);osc.stop(start+beat*4+.1);voices.push(osc);
   });
  }
  function schedule(){
   if(!playing||!ctx)return;
   while(nextTime<ctx.currentTime+.18){
    if(step%8===0)padChord(Math.floor(step/8)%4,nextTime);
    const n=melody[step%melody.length];
    const dur=(step%4===3?1.45:0.82)*beat;
    saxNote(n,nextTime,dur);
    nextTime+=beat;step++;
   }
  }
  function start(){
   const Ctx=window.AudioContext||window.webkitAudioContext;
   if(!Ctx)return;
   ctx=ctx||new Ctx();
   if(ctx.state==="suspended")ctx.resume();
   saxWave=saxWave||makeSaxWave();
   playing=true;step=0;nextTime=ctx.currentTime+.12;
   schedule();timer=window.setInterval(schedule,90);
   button.classList.add("is-playing");button.setAttribute("aria-pressed","true");
   button.setAttribute("aria-label","Pause soft saxophone jazz");button.querySelector(".vinyl-state").textContent="Ⅱ";
   button.querySelector(".vinyl-tooltip").textContent="Pause Jazz";
  }
  function stop(){
   playing=false;if(timer){clearInterval(timer);timer=null}
   voices.forEach(v=>{try{v.stop()}catch(e){}});voices=[];
   button.classList.remove("is-playing");button.setAttribute("aria-pressed","false");
   button.setAttribute("aria-label","Play soft saxophone jazz");button.querySelector(".vinyl-state").textContent="▶";
   button.querySelector(".vinyl-tooltip").textContent="Play Sax Jazz";
  }
  button.addEventListener("click",()=>{if(playing)stop();else start()});
  const observer=new MutationObserver(()=>{
   const ar=document.documentElement.dir==="rtl";
   button.setAttribute("aria-label",playing?(ar?"إيقاف موسيقى الساكسفون":"Pause soft saxophone jazz"):(ar?"تشغيل موسيقى الساكسفون":"Play soft saxophone jazz"));
   button.querySelector(".vinyl-tooltip").textContent=playing?(ar?"إيقاف الموسيقى":"Pause Jazz"):(ar?"تشغيل الساكسفون":"Play Sax Jazz");
  });
  observer.observe(document.documentElement,{attributes:true,attributeFilter:["dir","lang"]});
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&playing)stop()});
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
