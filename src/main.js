import P from './data.js';

const $=id=>document.getElementById(id);
const grid=$("grid"),dlg=$("dlg"),vy=$("vy"),vn=$("vn"),vd=$("vd"),vm=$("vm"),pv=$("pv"),nx=$("nx"),cl=$("cl");
let shown=[],cur=0;
const grp=y=>y<1960?"a":y<2000?"b":"c";
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-");
function photo(el,url){const i=new Image();i.onload=()=>{el.style.backgroundImage=`url(${url})`;el.style.backgroundSize="cover";el.style.backgroundPosition="center";el.classList.add("photo")};i.src=url}
function paint(el,p){el.classList.remove("photo");el.style.backgroundImage="";photo(el,`/images/${slug(p.n)}.jpg`);el.style.setProperty("--p",p.p);el.style.setProperty("--a",p.a);el.style.setProperty("--f",p.f)}
P.forEach((p,i)=>{
  const b=document.createElement("button");b.className="card";b.dataset.g=grp(p.y);b.dataset.i=i;
  b.innerHTML=`<div class="plate"><div class="a"></div><div class="f"></div></div><div class="meta"><span>${p.n}</span><span>${p.y}</span></div>`;
  paint(b.querySelector(".plate"),p);grid.appendChild(b);
  b.addEventListener("click",()=>{shown=[...grid.children].filter(c=>!c.classList.contains("hide")).map(c=>+c.dataset.i);cur=shown.indexOf(i);open()});
});
function open(){
  const p=P[shown[cur]];paint(document.getElementById("vp"),p);
  vy.textContent="( "+p.y+" )";vn.textContent=p.n;vd.textContent=p.d;
  vm.innerHTML=`<dt>Type</dt><dd>${p.c}</dd><dt>Place</dt><dd>${p.l}</dd><dt>Materials</dt><dd>${p.m}</dd>`;
  if(!dlg.open)dlg.showModal();
}
pv.onclick=()=>{cur=(cur-1+shown.length)%shown.length;open()};
nx.onclick=()=>{cur=(cur+1)%shown.length;open()};
cl.onclick=()=>dlg.close();
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
document.querySelectorAll(".filters button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  [...grid.children].forEach(c=>c.classList.toggle("hide",b.dataset.f!=="all"&&c.dataset.g!==b.dataset.f));
});

// Optional hero photo: /images/hero.jpg
const hero=document.querySelector(".hero"),hi=new Image();
hi.onload=()=>{hero.style.background=`#262725 url(/images/hero.jpg) center/cover`;hero.classList.add("photo")};hi.src="/images/hero.jpg";
