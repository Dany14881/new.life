const KEYS=["sleep","energy","mood","focus","productivity","goals","health","social"];
const LABELS={sleep:"Sleep",energy:"Energy",mood:"Mood",focus:"Focus",productivity:"Productivity",goals:"Goals",health:"Health",social:"Social"};
const today=new Date(2026,7,18);
let current=new Date(today);
const initial={sleep:0,energy:0,mood:0,focus:4,productivity:0,goals:0,health:0,social:0};
const data=JSON.parse(localStorage.getItem("lifeScoreData")||"{}");

function keyFor(d){return d.toISOString().slice(0,10)}
function getDay(d){
  const k=keyFor(d);
  if(!data[k]) data[k]={...initial};
  return data[k];
}
function save(){localStorage.setItem("lifeScoreData",JSON.stringify(data))}
function score(vals){
  const avg=KEYS.reduce((s,k)=>s+Number(vals[k]||0),0)/KEYS.length;
  return Math.round(avg*10);
}
function fmtDate(d){return d.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}
function render(){
  const vals=getDay(current);
  document.getElementById("weekday").textContent=current.toLocaleDateString("en-US",{weekday:"long"});
  document.getElementById("date").textContent=fmtDate(current);
  document.getElementById("lifeScore").textContent=score(vals)+"%";
  const sc=score(vals);
  document.getElementById("status").textContent=sc>=80?"Great day":sc>=60?"Good day":sc>=40?"Rough day":"Hard day";

  document.querySelectorAll(".metric").forEach(el=>{
    const k=el.dataset.key;
    el.querySelector("b").textContent=vals[k];
  });
  drawShape(vals);
  renderRecent();
  save();
}
function drawShape(vals){
  const shape=document.getElementById("shape");
  const pts=KEYS.map((k,i)=>{
    const a=(-90+i*45)*Math.PI/180;
    const r=130*(Number(vals[k]||0)/10);
    const x=130+Math.cos(a)*r, y=130+Math.sin(a)*r;
    return `${(x/260)*100}% ${(y/260)*100}%`;
  }).join(",");
  shape.style.clipPath=`polygon(${pts})`;
}
function renderRecent(){
  const wrap=document.getElementById("recentDays"); wrap.innerHTML="";
  for(let i=-1;i<=4;i++){
    const d=new Date(current); d.setDate(d.getDate()+i);
    const vals=getDay(d), sc=score(vals);
    const el=document.createElement("div"); el.className="day"+(i===0?" selected":"");
    el.innerHTML=`<div class="d">${d.toLocaleDateString("en-US",{weekday:"short"})} ${d.getDate()}</div><div class="p">${sc?sc+"%":"—"}</div>`;
    el.onclick=()=>{current=new Date(d);render()};
    wrap.appendChild(el);
  }
}
const pickerBackdrop=document.getElementById("pickerBackdrop");
const numberGrid=document.getElementById("numberGrid");
let activeMetric=null;

for(let n=1;n<=10;n++){
  const b=document.createElement("button");
  b.type="button";
  b.textContent=n;
  b.addEventListener("click",()=>{
    if(!activeMetric)return;
    getDay(current)[activeMetric]=n;
    pickerBackdrop.hidden=true;
    activeMetric=null;
    render();
  });
  numberGrid.appendChild(b);
}

document.querySelectorAll(".metric").forEach(el=>{
  el.addEventListener("click",e=>{
    if(!e.target.closest(".score-button")) return;
    activeMetric=el.dataset.key;
    pickerBackdrop.hidden=false;
  });
});

document.getElementById("pickerCancel").onclick=()=>{
  pickerBackdrop.hidden=true;
  activeMetric=null;
};
pickerBackdrop.addEventListener("click",e=>{
  if(e.target===pickerBackdrop){
    pickerBackdrop.hidden=true;
    activeMetric=null;
  }
});
document.getElementById("prevDay").onclick=()=>{current.setDate(current.getDate()-1);render()};
document.getElementById("nextDay").onclick=()=>{current.setDate(current.getDate()+1);render()};
document.getElementById("addDay").onclick=()=>{current=new Date();render()};
render();
