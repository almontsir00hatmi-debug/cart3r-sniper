const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const KEY = "cart3r_sniper_watchlist_v1";
let saved = loadSaved();
let generated = [];
function loadSaved(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return []}}
function persist(){localStorage.setItem(KEY,JSON.stringify(saved));updateCounts()}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),1900)}
function updateCounts(){$("#watch-count").textContent=saved.length;$("#saved-chip").textContent=`${saved.length} SAVED`}
function switchTab(name){$$(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));$$(".view").forEach(v=>v.classList.toggle("active",v.id===name));if(name==="watchlist")renderSaved()}
$$(".tab").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
const pools={
 dark:["vex","nyx","void","veil","noir","dusk","wraith","ashen","rune","kuro","omen","haze","vanta","nox","crypt"],
 minimal:["aero","nori","luma","elio","sora","milo","kairo","niva","zuno","rivo","aura","viro"],
 japanese:["yoru","kage","sora","kuro","ren","aki","yuki","nami","tsuki","haru","rei","shin"],
 random:["vex","luma","nox","riven","zyro","kairo","nyx","vanta","sora","rune","zuno","haze"]
};
const chars="abcdefghijklmnopqrstuvwxyz";
function makeName(style,len){
 const pool=pools[style]||pools.random;
 let candidate=pool[Math.floor(Math.random()*pool.length)].toLowerCase();
 if(candidate.length>len) candidate=candidate.slice(0,len);
 while(candidate.length<len){candidate+=chars[Math.floor(Math.random()*chars.length)]}
 return candidate;
}
function generate(){
 const style=$("#style").value,len=Number($("#length").value),amount=Number($("#amount").value),set=new Set();
 let attempts=0;while(set.size<amount&&attempts<amount*30){set.add(makeName(style,len));attempts++}
 generated=[...set];renderGenerated();$("#result-count").textContent=`${generated.length} RESULTS`;
}
function isSaved(name){return saved.some(x=>x.name===name)}
function card(name,watch=false){
 const wrap=document.createElement("div");wrap.className="name-card";
 const n=document.createElement("span");n.className="username";n.textContent=name;wrap.append(n);
 if(watch){
  const sel=document.createElement("select");sel.className="status-select";sel.setAttribute("aria-label",`Status for ${name}`);
  ["Unverified","Available (manual)","Taken (manual)"].forEach((v)=>{const o=document.createElement("option");o.value=v;o.textContent=v;if((saved.find(x=>x.name===name)?.status||"Unverified")===v)o.selected=true;sel.append(o)});
  sel.addEventListener("change",()=>{const item=saved.find(x=>x.name===name);if(item){item.status=sel.value;persist();toast("Status updated")}});wrap.append(sel);
 }else{
  const actions=document.createElement("div");actions.className="name-actions";
  const copy=document.createElement("button");copy.className="icon-btn";copy.title="Copy username";copy.textContent="⧉";copy.addEventListener("click",()=>copyName(name));
  const save=document.createElement("button");save.className="icon-btn"+(isSaved(name)?" saved":"");save.title=isSaved(name)?"Remove from watchlist":"Save to watchlist";save.textContent=isSaved(name)?"★":"☆";save.addEventListener("click",()=>toggleSave(name));
  actions.append(copy,save);wrap.append(actions);
 }
 return wrap;
}
function renderGenerated(){const box=$("#results");box.className="results";box.replaceChildren();generated.forEach(n=>box.append(card(n)));if(!generated.length)box.className="results empty"}
function renderSaved(){const box=$("#saved-list");box.replaceChildren();box.className=saved.length?"results":"results empty";if(!saved.length){const icon=document.createElement("div");icon.className="empty-icon";icon.textContent="⌁";const p=document.createElement("p");p.textContent="No saved usernames yet.";box.append(icon,p);return}saved.forEach(x=>{const row=card(x.name,true);const remove=document.createElement("button");remove.className="icon-btn";remove.title="Remove";remove.textContent="×";remove.addEventListener("click",()=>toggleSave(x.name));row.append(remove);box.append(row)})}
function toggleSave(name){if(isSaved(name)){saved=saved.filter(x=>x.name!==name);toast("Removed from watchlist")}else{saved.push({name,status:"Unverified",addedAt:Date.now()});toast("Saved to watchlist")}persist();renderGenerated();renderSaved()}
async function copyName(name){try{await navigator.clipboard.writeText(name);toast("Copied: "+name)}catch{toast("Clipboard unavailable in this browser")}}
$("#generate").addEventListener("click",generate);
updateCounts();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
