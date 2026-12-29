"use strict";
let lang=localStorage.getItem("leather-bd-lang")||"en";
const T={
en:{sub:"Leather in Bangladesh — Hazaribagh to Savar, grades, planner, care",
 tabs:{guide:"Guide",grades:"Grades",plan:"Planner",care:"Care",log:"Log",quiz:"Quiz"},
 areaT:"Leather area needed",pieces:"Pieces",lengthCm:"Piece length (cm)",widthCm:"Piece width (cm)",
 waste:"Cutting waste (%)",hideSqft:"Usable area per hide (sq ft, your figure)",calc:"Calculate",
 thickT:"Thickness: oz ↔ mm",thickVal:"Thickness",unit:"Unit",
 costT:"Material cost (your price)",sqft:"Leather (sq ft)",price:"Price per sq ft (Tk, your figure)",
 logT:"Leather log",date:"Date",kind:"Kind",note:"Note",add:"Add entry",
 export:"Export JSON",import:"Import JSON",erase:"Erase all (type DELETE first)",
 check:"Check answers",search:"Search grades…",empty:"No grades match.",
 noLog:"No entries yet.",best:"Best",foot:"Offline guide. Facts source-labelled and dated; planner outputs are estimates from your inputs — no live prices.",
 fav:"Save",saved:"Saved",done:"Done",mark:"Mark done"},
bn:{sub:"বাংলাদেশে চামড়া — হাজারীবাগ থেকে সাভার, গ্রেড, পরিকল্পনা, যত্ন",
 tabs:{guide:"গাইড",grades:"গ্রেড",plan:"পরিকল্পনা",care:"যত্ন",log:"লগ",quiz:"কুইজ"},
 areaT:"প্রয়োজনীয় চামড়ার ক্ষেত্রফল",pieces:"টুকরো সংখ্যা",lengthCm:"টুকরোর দৈর্ঘ্য (সেমি)",widthCm:"টুকরোর প্রস্থ (সেমি)",
 waste:"কাটার অপচয় (%)",hideSqft:"প্রতি চামড়ায় ব্যবহারযোগ্য ক্ষেত্রফল (বর্গফুট, আপনার সংখ্যা)",calc:"হিসাব করুন",
 thickT:"পুরুত্ব: আউন্স ↔ মিমি",thickVal:"পুরুত্ব",unit:"একক",
 costT:"উপকরণের খরচ (আপনার দাম)",sqft:"চামড়া (বর্গফুট)",price:"প্রতি বর্গফুটের দাম (টাকা, আপনার সংখ্যা)",
 logT:"চামড়ার লগ",date:"তারিখ",kind:"ধরন",note:"নোট",add:"যোগ করুন",
 export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন (আগে DELETE লিখুন)",
 check:"উত্তর যাচাই",search:"গ্রেড খুঁজুন…",empty:"কোনো গ্রেড মেলেনি।",
 noLog:"এখনো কোনো এন্ট্রি নেই।",best:"সেরা",foot:"অফলাইন গাইড। তথ্য উৎসসহ ও তারিখসহ; পরিকল্পনার ফল আপনার ইনপুট থেকে অনুমান — লাইভ দাম নেই।",
 fav:"সংরক্ষণ",saved:"সংরক্ষিত",done:"সম্পন্ন",mark:"সম্পন্ন করুন"}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function load(k,d){try{return JSON.parse(localStorage.getItem(k))??d;}catch{return d;}}
function save(k,v){localStorage.setItem(k,JSON.stringify(v));}
let favs=load("leather-bd-favs",[]),careDone=load("leather-bd-care",[]),log=load("leather-bd-log",[]);
function renderTabs(){
 $("tabs").innerHTML=Object.keys(T[lang].tabs).map(k=>
  `<button type="button" role="tab" data-tab="${k}" aria-selected="${k==="guide"}">${T[lang].tabs[k]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected",x===b?"true":"false"));
  document.querySelectorAll(".tab").forEach(s=>s.hidden=s.id!=="tab-"+b.dataset.tab);});
}
function renderFacts(){
 $("facts").innerHTML=FACTS.map(f=>`<article class="card"><h3>${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f.src)}</p></article>`).join("");
}
function renderGrades(){
 const q=$("gradeSearch").value.trim().toLowerCase(),cat=$("gradeCat").value;
 const list=GRADES.filter(g=>(cat==="all"||g.cat===cat)&&
  (!q||(g.en.t+" "+g.en.b+" "+g.bn.t+" "+g.bn.b).toLowerCase().includes(q)));
 $("gradeEmpty").hidden=list.length>0;$("gradeEmpty").textContent=T[lang].empty;
 $("grades").innerHTML=list.map(g=>`<article class="card"><p class="cat">${g.cat}</p><h3>${esc(g[lang].t)}</h3><p>${esc(g[lang].b)}</p>
  <button type="button" class="fav ${favs.includes(g.id)?"on":""}" data-fav="${g.id}">${favs.includes(g.id)?T[lang].saved:T[lang].fav}</button></article>`).join("");
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
  favs=favs.includes(b.dataset.fav)?favs.filter(x=>x!==b.dataset.fav):[...favs,b.dataset.fav];
  save("leather-bd-favs",favs);renderGrades();});
}
function renderCare(){
 $("care").innerHTML=CARE.map(c=>`<article class="card"><h3>${esc(c[lang].t)}</h3><p>${esc(c[lang].b)}</p>
  <button type="button" class="fav ${careDone.includes(c.id)?"on":""}" data-care="${c.id}">${careDone.includes(c.id)?T[lang].done:T[lang].mark}</button></article>`).join("");
 document.querySelectorAll("[data-care]").forEach(b=>b.onclick=()=>{
  careDone=careDone.includes(b.dataset.care)?careDone.filter(x=>x!==b.dataset.care):[...careDone,b.dataset.care];
  save("leather-bd-care",careDone);renderCare();});
}
function renderLog(){
 const totals={};log.forEach(e=>totals[e.kind]=(totals[e.kind]||0)+e.sqft);
 $("logList").innerHTML=log.length?`<div class="card"><table>${log.map((e,i)=>
  `<tr><td>${esc(e.date)}</td><td>${esc(e.kind)}</td><td>${fmt(e.sqft,lang)} sq ft</td><td>${esc(e.note)}</td>
   <td><button type="button" data-del="${i}">×</button></td></tr>`).join("")}</table>
  <p>${Object.entries(totals).map(([k,v])=>`${k}: ${fmt(v,lang)} sq ft`).join(" · ")}</p></div>`
  :`<p>${T[lang].noLog}</p>`;
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{
  log.splice(Number(b.dataset.del),1);save("leather-bd-log",log);renderLog();});
}
function renderQuiz(){
 $("quiz").innerHTML=QUIZ.map((q,i)=>`<div class="quiz-q"><p><strong>${fmt(i+1,lang,0)}.</strong> ${esc(q.q[lang])}</p>${
  q.o.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}">${esc(o[lang])}</label>`).join("")}
  <p class="src" id="qx${i}"></p></div>`).join("");
 const best=load("leather-bd-best",null);
 $("quizOut").textContent=best===null?"":`${T[lang].best}: ${fmt(best,lang,0)} / ${fmt(QUIZ.length,lang,0)}`;
}
function renderAll(){
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("appSub").textContent=T[lang].sub;$("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("foot").textContent=T[lang].foot;
 document.querySelectorAll("[data-i]").forEach(el=>el.textContent=T[lang][el.dataset.i]||el.dataset.i);
 $("gradeSearch").placeholder=T[lang].search;
 renderTabs();renderFacts();renderGrades();renderCare();renderLog();renderQuiz();
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("leather-bd-lang",lang);renderAll();};
$("gradeSearch").oninput=renderGrades;$("gradeCat").onchange=renderGrades;
$("areaForm").onsubmit=e=>{e.preventDefault();$("areaErr").textContent="";
 try{const r=areaPlan($("pieces").value,$("lengthCm").value,$("widthCm").value,$("waste").value,$("hideSqft").value);
  $("areaOut").innerHTML=`<table>
   <tr><td>Net</td><td>${fmt(r.netSqft,lang)} sq ft (${fmt(r.netSqm,lang)} m²)</td></tr>
   <tr><td>With waste</td><td>${fmt(r.grossSqft,lang)} sq ft (${fmt(r.grossSqm,lang)} m²)</td></tr>
   <tr><td>Hides needed</td><td>${fmt(r.hides,lang,0)}</td></tr></table>`;
 }catch(err){$("areaErr").textContent=err.message;$("areaOut").innerHTML="";}};
$("thickForm").onsubmit=e=>{e.preventDefault();$("thickErr").textContent="";
 try{const r=thickness($("thickVal").value,$("thickUnit").value);
  $("thickOut").innerHTML=`<p>${fmt(r.oz,lang,1)} oz = ${fmt(r.mm,lang)} mm — ${esc(r.use)} (typical)</p>`;
 }catch(err){$("thickErr").textContent=err.message;$("thickOut").innerHTML="";}};
$("costForm").onsubmit=e=>{e.preventDefault();$("costErr").textContent="";
 try{const r=costPlan($("costSqft").value,$("price").value,$("costPieces").value);
  $("costOut").innerHTML=`<p>Total Tk ${fmt(r.total,lang,0)} · per piece Tk ${fmt(r.perPiece,lang)}</p>`;
 }catch(err){$("costErr").textContent=err.message;$("costOut").innerHTML="";}};
$("logForm").onsubmit=e=>{e.preventDefault();$("logErr").textContent="";
 try{const entry=validateLog({date:$("logDate").value,kind:$("logKind").value,
   sqft:$("logSqft").value,note:$("logNote").value},new Date().toISOString().slice(0,10));
  log.push(entry);save("leather-bd-log",log);renderLog();
 }catch(err){$("logErr").textContent=err.message;}};
$("exportBtn").onclick=()=>{$("importText").value=JSON.stringify({app:"leather-bd",version:1,entries:log},null,2);};
$("importBtn").onclick=()=>{$("ioErr").textContent="";
 try{log=parseImport($("importText").value,new Date().toISOString().slice(0,10));
  save("leather-bd-log",log);renderLog();
 }catch(err){$("ioErr").textContent=err.message;}};
$("eraseBtn").onclick=()=>{$("ioErr").textContent="";
 if($("importText").value.trim()!=="DELETE"){$("ioErr").textContent="Type DELETE to erase.";return;}
 log=[];save("leather-bd-log",log);renderLog();};
$("quizBtn").onclick=()=>{
 const answers=QUIZ.map((q,i)=>{const s=document.querySelector(`input[name="q${i}"]:checked`);
  return s?Number(s.value):-1;});
 const score=quizScore(answers);
 QUIZ.forEach((q,i)=>$("qx"+i).textContent=q.x[lang]);
 const best=Math.max(score,load("leather-bd-best",0));save("leather-bd-best",best);
 $("quizOut").textContent=`${fmt(score,lang,0)} / ${fmt(QUIZ.length,lang,0)} · ${T[lang].best}: ${fmt(best,lang,0)} / ${fmt(QUIZ.length,lang,0)}`;};
renderAll();
