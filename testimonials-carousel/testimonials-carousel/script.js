const STORIES = [
  {n:"Priya Lakshmi",r:"Now a front-end developer at a Chennai startup",res:"Job offer in 14 weeks",q:"I had tried three online courses and quit them all. Here someone reviewed my code every single week, and that changed everything.",c:"#FF8A65"},
  {n:"Arjun Pillai",r:"Final-year student, Madurai",res:"Built 6 real projects",q:"The mentors never gave me the answer. They asked better questions until I found it myself. That is how I finally understood APIs.",c:"#7BD3A8"},
  {n:"Fatima Sheikh",r:"Career switcher from accounting",res:"Doubled interview calls",q:"I was scared I was too old to start over. My cohort had people from five different careers, and nobody made me feel behind.",c:"#8EB8FF"},
  {n:"Vikram Rao",r:"Freelance web developer",res:"First client in week 9",q:"The final project was a real site for a real shop. When the owner paid me, I knew this was no longer just practice.",c:"#E5A5FF"}
];
const DURATION = 6000;
let idx = 0, playing = true, timer = null, startT = 0, raf = null;

const rail = document.getElementById("rail");
const slide = document.querySelector(".slide");
const $ = id => document.getElementById(id);

rail.innerHTML = STORIES.map((s,i)=>`
  <button class="tab" role="tab" data-i="${i}">
    <span class="dot" style="background:${s.c}">${s.n[0]}</span>
    <span class="t">${s.n.split(" ")[0]}</span><i class="bar"></i>
  </button>`).join("");

function show(i){
  idx = (i + STORIES.length) % STORIES.length;
  const s = STORIES[idx];
  $("quote").textContent = "\u201C" + s.q + "\u201D";
  $("name").textContent = s.n;
  $("role").textContent = s.r;
  $("result").textContent = s.res;
  rail.querySelectorAll(".tab").forEach((t,k)=>t.setAttribute("aria-selected", k===idx));
  slide.classList.remove("swap"); void slide.offsetWidth; slide.classList.add("swap");
  restart();
}

function restart(){
  cancelAnimationFrame(raf);
  rail.querySelectorAll(".bar").forEach(b=>b.style.width="0");
  startT = performance.now();
  if(playing) raf = requestAnimationFrame(tick);
}
function tick(now){
  const p = Math.min((now-startT)/DURATION,1);
  rail.querySelectorAll(".tab")[idx].querySelector(".bar").style.width = p*100+"%";
  if(p>=1) return show(idx+1);
  raf = requestAnimationFrame(tick);
}

rail.addEventListener("click",e=>{const t=e.target.closest(".tab"); if(t) show(+t.dataset.i);});
$("next").onclick = ()=>show(idx+1);
$("prev").onclick = ()=>show(idx-1);
$("play").onclick = e=>{
  playing = !playing;
  e.target.textContent = playing ? "Pause" : "Play";
  e.target.setAttribute("aria-label", playing ? "Pause autoplay" : "Start autoplay");
  restart();
};
addEventListener("keydown",e=>{
  if(e.key==="ArrowRight") show(idx+1);
  if(e.key==="ArrowLeft") show(idx-1);
});
// swipe
let x0=null;
const stage = $("stage");
stage.addEventListener("touchstart",e=>x0=e.touches[0].clientX,{passive:true});
stage.addEventListener("touchend",e=>{
  if(x0===null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if(Math.abs(dx)>50) show(idx + (dx<0?1:-1));
  x0=null;
});
// pause while hovering the slide
slide.addEventListener("mouseenter",()=>{cancelAnimationFrame(raf)});
slide.addEventListener("mouseleave",()=>{ if(playing){startT=performance.now(); raf=requestAnimationFrame(tick);} });
show(0);
