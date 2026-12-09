/* Step 2: interactive career explorer, live chart from the existing synthetic playground rows, and case-study navigation. */
(function(){
 const root=document.documentElement,ar=()=>root.lang==="ar";
 const career=document.querySelector("#career .timeline");
 if(career){
  const items=[...career.querySelectorAll(".timeline-item")];
  const bar=document.createElement("div");bar.className="career-explorer";bar.setAttribute("role","group");bar.setAttribute("aria-label","Filter career timeline");
  const filters=[
   {id:"all",en:"All experience",ar:"كل الخبرات",test:()=>true},
   {id:"current",en:"Current roles",ar:"الوظائف الحالية",test:x=>/PRESENT/i.test(x.querySelector(".timeline-date")?.textContent||"")},
   {id:"past",en:"Earlier roles",ar:"الخبرات السابقة",test:x=>!/PRESENT/i.test(x.querySelector(".timeline-date")?.textContent||"")}
  ];
  const count=document.createElement("div");count.className="career-selection";count.setAttribute("aria-live","polite");
  career.parentElement.insertBefore(bar,career);career.parentElement.insertBefore(count,career);
  function renderCareer(){
   const active=bar.querySelector('[aria-pressed="true"]')?.dataset.filter||"all";
   const f=filters.find(x=>x.id===active)||filters[0];let visible=0;
   items.forEach(item=>{const show=f.test(item);item.hidden=!show;if(show)visible++});
   bar.innerHTML=filters.map(x=>'<button type="button" class="career-filter" data-filter="'+x.id+'" aria-pressed="'+(x.id===active)+'">'+(ar()?x.ar:x.en)+' <span class="career-filter-count">'+items.filter(x.test).length+'</span></button>').join("");
   bar.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{bar.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));renderCareer()}));
   count.innerHTML=ar()?"<strong>"+visible+"</strong> محطة مهنية معروضة من "+items.length+". اختر تصنيفًا لاستكشاف مسارك المهني.":"<strong>"+visible+"</strong> of "+items.length+" published career milestones shown. Choose a filter to explore the timeline.";
  }
  renderCareer();
  new MutationObserver(renderCareer).observe(root,{attributes:true,attributeFilter:["lang"]});
 }
 const lab=document.querySelector("#data-playground");
 if(lab){
  const table=lab.querySelector("#xpRowsBody");
  const panel=document.createElement("div");panel.className="data-viz-panel";
  panel.innerHTML='<div class="data-viz-card"><h3 class="data-viz-title" data-en="Visible sample by status" data-ar="توزيع العينة الظاهرة حسب الحالة">Visible sample by status</h3><div class="data-viz-bars" id="dataVizBars"></div></div><div class="data-viz-card data-viz-insight"><h3 class="data-viz-title" data-en="Live snapshot" data-ar="ملخص مباشر">Live snapshot</h3><strong id="dataVizShare">—</strong><span id="dataVizNote">Based only on the visible illustrative sample.</span></div>';
  lab.appendChild(panel);
  function drawViz(){
   if(!table)return;
   const rows=[...table.querySelectorAll("tr")].filter(r=>r.cells.length>1);
   const labels=ar()?["مفتوح","قيد التنفيذ","مكتمل"]:["Open","In progress","Completed"];
   const keys=ar()?["مفتوح","قيد التنفيذ","مكتمل"]:["Open","In progress","Completed"];
   const counts=keys.map(k=>rows.filter(r=>r.cells[2]?.textContent.trim()===k).length);
   const max=Math.max(1,...counts);
   panel.querySelector("#dataVizBars").innerHTML=labels.map((label,i)=>'<div class="data-viz-row"><span>'+label+'</span><div class="data-viz-track"><div class="data-viz-fill" style="width:'+(counts[i]/max*100)+'%"></div></div><output>'+counts[i]+'</output></div>').join("");
   const done=counts[2]||0,total=counts.reduce((a,b)=>a+b,0);
   panel.querySelector("#dataVizShare").textContent=total?Math.round(done/total*100)+"%":"—";
   panel.querySelector("#dataVizNote").textContent=ar()?"نسبة المكتمل ضمن السجلات التجريبية الظاهرة فقط.":"Completed share within the visible synthetic sample only.";
   panel.querySelectorAll("[data-en]").forEach(el=>el.textContent=ar()?el.dataset.ar:el.dataset.en);
  }
  if(table){new MutationObserver(drawViz).observe(table,{childList:true,subtree:true,characterData:true});drawViz()}
  new MutationObserver(drawViz).observe(root,{attributes:true,attributeFilter:["lang"]});
 }
 document.querySelectorAll("#portfolio .case-study").forEach((details,i)=>{
  details.addEventListener("toggle",()=>{
   if(details.open){
    document.querySelectorAll("#portfolio .case-study").forEach(other=>{if(other!==details)other.open=false});
   }
  });
 });
})();
