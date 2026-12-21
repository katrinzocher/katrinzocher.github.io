const $ = s=>document.querySelector(s);
const escapeText = (s="")=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const link = (url,text)=>/^https:\/\//.test(url)?`<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(text)}</a>`:"";
const isPublication=section=>section==="papers" || section==="chapters";
const items=initial;
let page;
const pages={home:"Home",research:"Research",publications:"Publications",personal:"Personal"};
function inner(p,t=pages[p]){return `<a href="#${p}" ${p===page?'aria-current="page"':''}>${t}</a>`}
function hero(){
 return `<div class="mast wrap">
 <h1 aria-label="Katrin Zocher"><svg viewBox="0 0 1200 167" aria-hidden="true"><text x="-11" y="152" textLength="1216" lengthAdjust="spacingAndGlyphs" fill="currentColor">KATRIN ZOCHER</text></svg></h1>
 <div class="profile">
 <div>Health Economics<br>Health Services Research</div>
 <div>Johannes Kepler University<br>Linz, Austria</div>
 <p>${escapeText(biography)}</p>
 </div>
 <div class="equation"><div class="notation">Care = <i>f</i>(patients, providers, payers; policy)</div></div></div>`;
}
function chart(type){
 const screening=type==="screen";
 const rows=screening?[["Visit in year one",46],["Annual visits for three years",16.7]]:[["Revenue",15],["Patient count",7]];
 return `<strong>${screening?"Eye care after diagnosis":"Difference per practice"}</strong>${rows.map(([t,v])=>`<div class="bar"><span>${t}</span><b>${screening?"":"−"}${v}%</b></div><div class="track"><div style="width:${v*(screening?1:5)}%"></div></div>`).join("")}`;
}
function visual(it){
 return `<figure>${it.image?`<img src="${it.image}" alt="${escapeText(it.caption||it.title)}">`:chart(it.visual)}<figcaption>${escapeText(it.caption)}</figcaption></figure>`
}
function entry(it){
 const graphic=it.image||it.visual;
 const label={papers:"Article",chapters:"Chapter",work:"Project",reports:"Report"}[it.section];
 const pdf=isPublication(it.section)?"":link(it.pdf,it.section==="reports"?"Report (PDF)":"Paper (PDF)");
 const heading=`${it.meta?`<div class="meta">${escapeText(it.meta)}</div>`:""}<h3>${escapeText(it.title)}</h3>
 ${it.authors?`<p class="authors">${escapeText(it.authors)}</p>`:""}`;
 const body=`${it.description?`<p>${escapeText(it.description)}</p>`:""}
 ${it.url||pdf?`<div class="links">${link(it.url,label)}${pdf}</div>`:""}`;
 const media=graphic?`<div class="visual">${visual(it)}<button data-zoom="${items.indexOf(it)}" aria-label="Enlarge visual for ${escapeText(it.title)}">Enlarge figure</button></div>`:"";
 if(it.section==="work" && (body.trim()||media)){
  return `<article class="study"><details><summary>${heading}</summary>${body}${media}</details></article>`;
 }
 return `<article><div>${heading}${body}</div>${media}</article>`;
}
function workList(){
 const work=items.filter(it=>it.section==="work");
 const funded=work.filter(it=>it.grant==="hospitals");
 const others=work.filter(it=>it.grant!=="hospitals");
 return `<div class="work-actions"><button type="button" id="toggle-studies">Expand all summaries</button></div>
 ${funded.length?`<div class="funded">
 <div class="grant"><strong>Hospital Productivity, Structural Reforms, and Innovation</strong>
 <p>I am the <b>principal investigator (PI)</b> for this project. The OeNB Jubiläumsfonds awarded €297,340 to fund all three hospital studies.</p></div>
 ${funded.map(entry).join("")}</div>`:""}
 ${others.map(entry).join("")}`;
}
const list=(section,n)=>items.filter(i=>i.section===section).slice(0,n).map(entry).join("");
function content(){
 if(page==="home")return ` <div class="line"><h2>Latest publication</h2>${inner("publications","All publications")}</div>${list("papers",1)}`;
 if(page==="research")return `<div class="research-grid">
 <section aria-labelledby="progress"><h2 id="progress">Work in progress</h2>${workList()}</section>
 <section aria-labelledby="partners"><h2 id="partners">Research with health care and other partners</h2>
 <p>${escapeText(partnerText)}</p>
 <details><summary>Health service research advisory board partners</summary><ul lang="de">${["Österreichische Gesundheitskasse (ÖGK)","Ärztekammer für Oberösterreich (ÄKOÖ)","Kepler Universitätsklinikum (KUK)","Oö. Ordensspitäler Koordinations GmbH","Oberösterreichische Gesundheitsholding (OÖG)","Land Oberösterreich, Abteilung Gesundheit"].map(t=>"<li>"+t+"</li>").join("")}</ul>${link(project,"Health Services Research at JKU")}</details>
 ${list("reports")}</section></div>`;
 if(page==="personal")return `<section class="personal-story" aria-labelledby="readings">
 <div><h2 id="readings">Hosting and moderating events</h2>
 <p>${escapeText(personal.intro)}</p><p>${escapeText(personal.event)}</p>
 ${link(personal.video,"Watch the recording on DORF TV ↗")}</div>
 <img src="${escapeText(personal.photo)}" width="943" height="1036" alt="${escapeText(personal.alt)}"></section>`;
 const chapters=list("chapters");
 return list("papers")+(chapters?`<section class="chapters" aria-labelledby="book-chapters"><h2 id="book-chapters">Book chapters</h2>${chapters}</section>`:"");
}
function render(){
 const p=location.hash.slice(1).split("/").pop();
 page=Object.hasOwn(pages,p)?p:"home";
 document.body.className="b "+page;
 document.title="Katrin Zocher · "+pages[page];
 $("#site").innerHTML=`<header><div class="wrap top"><a class="brand" href="#home" aria-label="Katrin Zocher home"><svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 0V32M0 16H32" fill="none" stroke="var(--accent, #85ced1)" stroke-width="5"/></svg>ZK</a>
 <nav>${Object.keys(pages).map(k=>inner(k)).join("")}${link(contact,"Contact")}</nav></div>
 ${page==="home"?hero():`<div class="wrap"><h1>${pages[page]}</h1></div>`}</header>
 <main class="wrap">${content()}</main>
 <footer class="wrap"><span>Katrin Zocher · JKU Linz</span>${link(contact,"Contact at JKU")}</footer>`;
 window.scrollTo(0,0);
 const toggle=$("#toggle-studies");
 if(toggle){
  const studies=[...document.querySelectorAll(".study details")];
  const allOpen=()=>studies.every(s=>s.open);
  const sync=()=>toggle.textContent=allOpen()?"Collapse all summaries":"Expand all summaries";
  toggle.hidden=!studies.length;
  toggle.onclick=()=>{const open=!allOpen();studies.forEach(s=>s.open=open);sync()};
  studies.forEach(s=>s.addEventListener("toggle",sync));
  sync();
 }
}
// getDay() starts with Sunday and uses the visitor's local date.
const weekdayThemes=["grey","persimmon","lilac","raspberry","aqua","neon","grey"];
function applyDay(day=new Date().getDay()){
 document.body.dataset.theme=weekdayThemes[day];
}
window.addEventListener("hashchange",render);
// Refresh the accent at local midnight and after a suspended tab wakes.
let dayTimer;
function refreshDay(){
 clearTimeout(dayTimer);
 const now=new Date();
 applyDay(now.getDay());
 const next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
 dayTimer=setTimeout(refreshDay,next-now+100);
}
window.addEventListener("pageshow",refreshDay);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshDay()});
refreshDay();
document.addEventListener("click",e=>{
 if(page==="research" && e.target.closest('nav a[aria-current]') && !e.ctrlKey && !e.metaKey && !e.shiftKey){
  document.querySelectorAll(".study details").forEach(s=>s.open=false);
  window.scrollTo(0,0);
 }
 const b=e.target.closest("button"); if(!b)return;
 if(b.dataset.zoom){$("#zoom div").innerHTML=visual(items[b.dataset.zoom]);$("#zoom").showModal()}
});
render();
// GoatCounter
if (location.hostname === "katrinzocher.github.io") {
  window.goatcounter = { no_onload: true };
  const script = document.createElement("script");
  script.src = "https://gc.zgo.at/count.js";
  script.dataset.goatcounter = "https://katrinzocher.goatcounter.com/count";

  const pending = [];
  let previous;
  function countPage() {
    if (page === previous) return;
    previous = page;
    const view = { path: page === "home" ? "/" : "/#" + page, title: document.title };
    if (window.goatcounter.count) window.goatcounter.count(view);
    else pending.push(view);
  }

  script.onload = () => {
    for (const view of pending) window.goatcounter.count(view);
    pending.length = 0;
  };
  countPage();
  window.addEventListener("hashchange", countPage);
  document.head.appendChild(script);
}
