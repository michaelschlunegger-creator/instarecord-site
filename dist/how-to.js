"use strict";
const input = document.getElementById("guide-search");
const chapters = document.getElementById("chapters");
const reset = document.getElementById("reset");
const title = document.getElementById("matches");
const viewer = document.getElementById("viewer");
const picture = viewer.querySelector("img");
const zoom = document.getElementById("zoom");
const original = Array.from(chapters.children);
const topics = original.filter(node => node.matches("details"));
const skip = new Set("a an and are at be can do does for from get how i in is it my of on or the this to use want what where with you".split(" "));
function words(str) {
  return str.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").split(/[^\p{L}\p{N}]+/u).filter(x => x && !skip.has(x));
}
function near(a,b) {
  if (Math.abs(a.length-b.length)>1) return false;
  if (a.length>b.length) return near(b,a);
  let i=0;
  while(i<a.length && a[i]===b[i]) i++;
  if (a.length<b.length) return a.slice(i)===b.slice(i+1);
  return a.slice(i+1)===b.slice(i+1) || (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2));
}
const index = topics.map(node => {
  const primary = words(node.querySelector("summary span").textContent);
  const hints = words(node.dataset.hints);
  const body = new Set(words(node.querySelector(".lesson").innerText || node.querySelector(".lesson").textContent));
  return { node, score(term) {
    if (primary.includes(term)) return 15;
    if (hints.includes(term)) return 11;
    if (term.length>2 && primary.some(x=>x.startsWith(term))) return 9;
    if (term.length>2 && hints.some(x=>x.startsWith(term))) return 7;
    if (term.length>=4 && term.length<=32 && [...primary,...hints].some(x=>near(term,x))) return 5;
    return body.has(term) ? 2 : 0;
  }};
});
function search() {
  const terms = [...new Set(words(input.value).slice(0,16))];
  const scored = index.map(entry=>{
    const total = terms.reduce((n,x)=>{const s=entry.score(x);return s?n+4+s:n;},0);
    return {node:entry.node,total};
  }).filter(x=>x.total).sort((a,b)=>b.total-a.total);
  topics.forEach(t=>t.open=false);
  chapters.replaceChildren(...(terms.length ? scored.map(x=>x.node) : original));
  reset.hidden = !input.value;
  title.textContent = terms.length ? scored.length+" matching "+(scored.length===1?"topic":"topics") : "Browse the guide";
  document.getElementById("empty").hidden = !terms.length || scored.length>0;
}
input.parentElement.hidden=false;
input.addEventListener("input",()=>{
  if(location.hash) history.replaceState(null,"",location.pathname);
  search();
});
input.addEventListener("keydown",event=>{
  if(event.key==="Enter"){
    const first = chapters.querySelector("details");
    if(first){history.replaceState(null,"",location.pathname+"#"+first.id);openTopic(first);}
  }
});
reset.onclick=()=>{input.value="";search();input.focus();};
function openTopic(topic) {
  if(!topic.isConnected){input.value="";search();}
  topics.forEach(t=>t.open=t===topic);
  topic.querySelector("summary").focus({preventScroll:true});
  topic.scrollIntoView({block:"start"});
}
function navigate() {
  if(location.hash==="#guide-search"){reset.click();return;}
  const match = topics.find(t=>"#"+t.id===location.hash);
  if(match) openTopic(match);
  else if(!location.hash) topics.forEach(t=>t.open=false);
}
window.addEventListener("hashchange",navigate);
document.querySelectorAll('.routes a').forEach(link=>link.addEventListener("click",()=>{
  if(link.hash===location.hash) navigate();
}));
topics.forEach(topic=>topic.querySelector("summary").addEventListener("click",event=>{
  event.preventDefault();
  const opening = !topic.open;
  history.replaceState(null,"",location.pathname+(opening?"#"+topic.id:""));
  if(opening) openTopic(topic); else topic.open=false;
}));
navigate();
function setZoom(on){
  picture.parentElement.classList.toggle("zoomed",on);
  zoom.textContent=on?"Fit screen":"Zoom in";
  picture.parentElement.scrollTo(0,0);
}
chapters.addEventListener("click",event=>{
  const link=event.target.closest("figure a");
  if(!link || !viewer.showModal || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  picture.src=link.href;
  picture.alt=link.querySelector("img").alt;
  setZoom(false);
  viewer.showModal();
});
zoom.onclick=()=>setZoom(!picture.parentElement.classList.contains("zoomed"));
picture.onclick=zoom.onclick;
document.getElementById("close").onclick=()=>viewer.close();
viewer.addEventListener("close",()=>picture.removeAttribute("src"));
