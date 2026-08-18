// ============================================================
// DATA — GANTI FOTO / PESAN / LINK DI SINI
// ============================================================
const DATA = {
  startDate: "2025-08-01T00:00:00",
  spotify: "SPOTIFY_COLLAB_LINK",
  members: [
    {name:"Member One", nick:"M1", role:"Staff Sosmas", quote:"“Gas dulu, mikir belakangan.”"},
    {name:"Member Two", nick:"M2", role:"Staff Sosmas", quote:"“Yang penting hadir.”"},
    {name:"Member Three", nick:"M3", role:"Staff Sosmas", quote:"“Rapat lagi?”"},
    {name:"Member Four", nick:"M4", role:"Staff Sosmas", quote:"“Bisa kok. InsyaAllah.”"},
    {name:"Member Five", nick:"M5", role:"Staff Sosmas", quote:"“Ini terakhir, kan?”"},
    {name:"Member Six", nick:"M6", role:"Staff Sosmas", quote:"“Foto dulu sebelum pulang.”"}
  ],
  prokers: [
    {title:"PROKER PERTAMA", date:"2025", text:"Tambahkan cerita, foto, quote, statistik, dan anggota proker di sini.", quote:"“Belum tahu kalau ini baru permulaan.”"},
    {title:"PROKER KEDUA", date:"2025", text:"Ganti dengan perjalanan proker yang sebenarnya.", quote:"“Capek, tapi besok bikin lagi.”"},
    {title:"PROKER TERAKHIR", date:"2026", text:"Ganti dengan cerita penutup periode.", quote:"“Ternyata selesai juga.”"}
  ],
  coreMemories: [
    {title:"Rapat pertama.", text:"belum tahu kalau setelah ini bakal ada 700 revisi.", image:"assets/photos/core-memory/memory-01.jpg"},
    {title:"Proker selesai.", text:"semua bilang capek. besoknya bikin proker lagi.", image:"assets/photos/core-memory/memory-02.jpg"},
    {title:"Foto random.", text:"yang awalnya cuma dokumentasi, sekarang jadi kenangan.", image:"assets/photos/core-memory/memory-03.jpg"},
    {title:"Pulang paling akhir.", text:"entah kenapa selalu ada satu orang yang belum pulang.", image:"assets/photos/core-memory/memory-04.jpg"}
  ],
  quizQuestions: [
    {q:"Siapa yang paling bikin ngakak?", choices:["Member One","Member Two","Member Three"], correct:0, nickname:"Si Paling Ngakak"},
    {q:"Siapa yang paling bikin suasana rame?", choices:["Member Two","Member Four","Member Five"], correct:1, nickname:"Si Paling Bikin Rame"},
    {q:"Siapa yang paling famous?", choices:["Member Three","Member One","Member Six"], correct:2, nickname:"Si Paling Famous"},
    {q:"Siapa yang paling kalcer?", choices:["Member Four","Member Five","Member Two"], correct:0, nickname:"Si Paling Kalcer"},
    {q:"Siapa yang paling buaya 🐊?", choices:["Member Five","Member Six","Member One"], correct:1, nickname:"Si Paling Buaya 🐊"},
    {q:"Siapa yang paling ngaret kalo ngumpul 👿?", choices:["Member Six","Member One","Member Three"], correct:1, nickname:"Si Paling Ngaret 👿"},
    {q:"Siapa yang paling greenflag di Sosmas 😎?", choices:["Member Three","Member Four","Member Six"], correct:2, nickname:"Si Paling Greenflag 😎"},
    {q:"Siapa yang kalo ngomong perlu tukang “NYAPU” 😂?", choices:["Member Two","Member Five","Member One"], correct:0, nickname:"Si Paling Butuh Tukang NYAPU 😂"}
  ],
  randomMemories:["“NYAPU!”","“Ini meeting atau healing?”","“Siapa yang belum makan?”","“Bentar, fotoin dulu.”","“Fix ini terakhir.”","“Besok lanjut ya.”"]
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const sleep = ms => new Promise(r=>setTimeout(r,ms));
let sceneIndex=0, energy=0, balloonsPopped=0, quizIndex=0, quizScore=0;
const scenes=["scene-gift","scene-theme","scene-recharge","scene-balloons","scene-quiz","scene-quiz-results","scene-transition","scene-final-charge"];

const bg=$("#bgAudio"), sfx=$("#sfx");
function sound(src, vol=1){ if(!src) return; sfx.src=src; sfx.volume=vol; sfx.currentTime=0; sfx.play().catch(()=>{}); }
function showScene(id){
  scenes.forEach(x=>$("#"+x)?.classList.remove("active"));
  const target=$("#"+id);
  target?.classList.add("active");
  if(id==="scene-balloons"){
    requestAnimationFrame(()=>requestAnimationFrame(spawnBalloons));
  }
}
function toast(text){const t=$("#toast");t.textContent=text;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1700)}

$("#gift").onclick=async()=>{sound("assets/audio/click.mp3");$("#gift").style.animation="none"; await sleep(450);showScene("scene-theme")};

$$(".theme-choice").forEach(btn=>btn.onclick=()=>{
  const theme=btn.dataset.themeChoice; document.body.dataset.theme=theme;
  $$(".theme-choice").forEach(x=>x.classList.remove("selected"));btn.classList.add("selected");
  bg.src=`assets/audio/${theme}.mp3`; bg.volume=+$("#volume").value; bg.play().catch(()=>{});
  toast(`${theme.toUpperCase()} mode selected`);
  setTimeout(()=>showScene("scene-recharge"),700);
});

const energyLines=["masih kuat?","cuma segitu aja?","udah cape?","ayo dikit lagi.","Sosmas kok menyerah.","dikit lagi, bos.","jangan menyerah.","masih hidup kan?"];
$("#chargeBtn").onclick=()=>{
  if(energy>=10)return;
  energy++; $("#batteryFill").style.width=(energy*10)+"%";$("#energyPercent").textContent=(energy*10)+"%";
  $("#energyText").textContent=energy===10?"ENERGY FULL.":energyLines[(energy-1)%energyLines.length];
  sound("assets/audio/recharge.mp3",.55);
  if(energy===10)setTimeout(()=>showScene("scene-balloons"),900);
};

function spawnBalloons(){
  const field=$("#balloonPlayfield"); field.innerHTML=""; balloonsPopped=0;$("#balloonProgress").textContent="0 / 15";$("#balloonStatus").textContent="Pop all the drama.";
  const rect=field.getBoundingClientRect(), w=window.innerWidth<600?60:70, h=window.innerWidth<600?72:84;
  const occupied=[];
  for(let i=0;i<15;i++){
    let x,y,ok=false,tries=0;
    while(!ok && tries++<150){
      x=10+Math.random()*Math.max(1,rect.width-w-20); y=10+Math.random()*Math.max(1,rect.height-h-20);
      ok=occupied.every(p=>Math.hypot(p.x-x,p.y-y)>Math.max(w,h)*.72);
    }
    occupied.push({x,y});
    const b=document.createElement("button");b.className="balloon";b.style.left=x+"px";b.style.top=y+"px";
    b.style.background=`linear-gradient(145deg,hsl(${Math.random()*50+10} 60% 82%),hsl(${Math.random()*50+10} 55% 62%))`;
    b.setAttribute("aria-label","Pop balloon");
    let dx=(Math.random()>.5?1:-1)*(0.12+Math.random()*.2),dy=(Math.random()>.5?1:-1)*(0.08+Math.random()*.15),rot=(Math.random()-.5)*.03;
    let px=x,py=y,t=0;
    const move=()=>{if(!b.isConnected)return;px+=dx;py+=dy;t+=.02;if(px<=5||px>=rect.width-w-5)dx*=-1;if(py<=5||py>=rect.height-h-5)dy*=-1;b.style.transform=`translate(${px-x}px,${py-y}px) rotate(${Math.sin(t)*4}deg)`;requestAnimationFrame(move)};requestAnimationFrame(move);
    b.onclick=()=>{if(!b.isConnected)return;b.style.transform+=" scale(1.7)";sound("assets/audio/pop.mp3",.65);setTimeout(()=>b.remove(),130);balloonsPopped++;$("#balloonProgress").textContent=`${balloonsPopped} / 15`;if(balloonsPopped===15){$("#balloonStatus").textContent="Drama cleared. Memory unlocked.";sound("assets/audio/success.mp3");setTimeout(()=>{showScene("scene-quiz");renderQuiz()},900)}};
    field.appendChild(b);
  }
}

$("#skipBalloons").onclick=async()=>{
  sound("assets/audio/click.mp3",.55);
  balloonsPopped=15;
  $("#balloonProgress").textContent="15 / 15";
  $("#balloonStatus").textContent="Drama skipped. Memory unlocked.";
  $("#balloonPlayfield").innerHTML="";
  await sleep(350);
  showScene("scene-quiz");
  renderQuiz();
};

function fakeImg(label, seed=""){
  const colors=["#d9b79a","#c8d4d0","#e6cfae","#b9c5d2","#d8c3b2"];
  const c=colors[Math.abs([...label].reduce((a,x)=>a+x.charCodeAt(0),0))%colors.length];
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750"><rect width="600" height="750" fill="${c}"/><circle cx="300" cy="270" r="100" fill="rgba(255,255,255,.35)"/><path d="M120 680 Q300 430 480 680" fill="rgba(70,50,35,.25)"/><text x="300" y="90" text-anchor="middle" font-family="Arial" font-size="30" fill="rgba(50,40,30,.6)">${label}</text></svg>`)}`;
}
function renderQuiz(){
  const q=DATA.quizQuestions[quizIndex];
  $("#quizQuestion").textContent=q.q;
  $("#quizProgress").textContent=`${quizIndex+1} / ${DATA.quizQuestions.length}`;
  const box=$("#quizChoices"); box.innerHTML="";
  q.choices.forEach((name,i)=>{
    const b=document.createElement("button");
    b.className="quiz-choice";
    b.innerHTML=`<img src="${fakeImg(name)}" alt="${name}"><span>${name}</span>`;
    b.onclick=()=>answerQuiz(i,b);
    box.appendChild(b);
  });
}
async function answerQuiz(i,b){
  const q=DATA.quizQuestions[quizIndex], correct=i===q.correct;
  if(correct){
    quizScore++;
    b.style.outline="4px solid #78a77a";
    toast("GREENFLAG ✦ benar!");
    sound("assets/audio/success.mp3");
  } else {
    b.animate([{transform:"translateX(-7px)"},{transform:"translateX(7px)"},{transform:"translateX(0)"}],300);
    toast("Salah 😭");
    sound("assets/audio/wrong.mp3");
  }
  $$(".quiz-choice").forEach(x=>x.disabled=true);
  await sleep(900);
  quizIndex++;
  if(quizIndex<DATA.quizQuestions.length){
    renderQuiz();
  } else {
    renderQuizResults();
    showScene("scene-quiz-results");
  }
}
function renderQuizResults(){
  const gallery=$("#quizResultsGallery");
  gallery.innerHTML=DATA.quizQuestions.map((q)=>{
    const winner=q.choices[q.correct];
    return `<article class="quiz-result-card">
      <div class="quiz-result-photo"><img src="${fakeImg(winner)}" alt="${winner}"></div>
      <div class="quiz-result-copy">
        <span class="result-question">${q.q}</span>
        <h3>${q.nickname}</h3>
        <b>${winner}</b>
      </div>
    </article>`;
  }).join("");
}
$("#resultsContinue").onclick=()=>{showScene("scene-final-charge"); (async()=>{for(let n=0;n<=100;n+=4){$("#memoryFill").style.width=n+"%";$("#memoryPercent").textContent=n+"%";await sleep(35)}await sleep(500);startPhase2()})()};
$("#memoryBtn").onclick=async()=>{showScene("scene-final-charge");for(let n=0;n<=100;n+=4){$("#memoryFill").style.width=n+"%";$("#memoryPercent").textContent=n+"%";await sleep(35)}await sleep(500);startPhase2()};

function startPhase2(){
  $("#phase1").hidden=true;$("#phase2").hidden=false;window.scrollTo(0,0);renderPhase2();startCounter();revealOnScroll();
}
function renderPhase2(){
  const hero=$("#heroPhotos"), end=$("#endingPhotos"); hero.innerHTML="";end.innerHTML="";
  DATA.members.slice(0,3).forEach((m,i)=>{const img=document.createElement("img");img.className="stack-photo";img.src=fakeImg(m.name);img.alt=m.name;hero.appendChild(img)});
  DATA.members.slice(0,5).forEach((m,i)=>{const img=document.createElement("img");img.className="ending-photo";img.src=fakeImg(m.name);img.style.left=(i*17+3)+"%";img.style.top=(i%2*30+5)+"%";img.style.animationDelay=(i*.18)+"s";end.appendChild(img)});
  $("#prokerList").innerHTML=DATA.prokers.map((p,i)=>`<article class="timeline-item"><div class="timeline-no">0${i+1}</div><div><div class="eyebrow">${p.date}</div><h3>${p.title}</h3><p>${p.text}</p><img src="${fakeImg(p.title)}" alt="${p.title}"><p class="hand">${p.quote}</p></div></article>`).join("");
  $("#memoryGrid").innerHTML=DATA.coreMemories.map((m,i)=>`<article class="memory-item"><img src="${fakeImg(m.title)}" data-caption="${m.text}" alt="${m.title}"><h3>${m.title}</h3><p>${m.text}</p></article>`).join("");
  $("#peopleGrid").innerHTML=DATA.members.map((m,i)=>`<article class="person"><img src="${fakeImg(m.name)}" alt="${m.name}"><div class="person-info"><b>${m.name}</b><small>${m.nick} · ${m.role}</small><p>${m.quote}</p></div></article>`).join("");
  $("#randomMemories").innerHTML=DATA.randomMemories.map((x,i)=>`<div class="random-card" style="--r:${(i%2?-1:1)*(1+i%4)}deg">${x}</div>`).join("");
  $$("#memoryGrid img").forEach(img=>img.onclick=()=>openLightbox(img.src,img.dataset.caption));
  $$("#peopleGrid .person").forEach(p=>p.onclick=()=>toast(p.querySelector("b").textContent+" ✦"));
  $$("#heroPhotos img").forEach(img=>img.onclick=()=>openLightbox(img.src,img.alt));
  $$(".voice-btn").forEach(btn=>btn.onclick=()=>playVoice(btn.dataset.audio));
}
function playVoice(src){
  const a=new Audio(src), old=bg.volume; bg.volume=old*.18;a.volume=1;a.play().catch(()=>toast("Tambahkan file audio untuk voice note ini."));a.onended=()=>{let t=0;const fade=setInterval(()=>{t+=.05;bg.volume=old*Math.min(1,t);if(t>=1)clearInterval(fade)},100)}
}
function startCounter(){
  const start=new Date(DATA.startDate);
  setInterval(()=>{let d=Math.max(0,Date.now()-start);let s=Math.floor(d/1000),sec=s%60,min=Math.floor(s/60)%60,hr=Math.floor(s/3600)%24,days=Math.floor(s/86400);$("#timeCounter").textContent=`${String(days).padStart(2,"0")} : ${String(hr).padStart(2,"0")} : ${String(min).padStart(2,"0")} : ${String(sec).padStart(2,"0")}`;$("#days").textContent=String(days).padStart(3,"0");$("#hours").textContent=String(hr).padStart(2,"0");$("#mins").textContent=String(min).padStart(2,"0");$("#secs").textContent=String(sec).padStart(2,"0")},1000)
}
function revealOnScroll(){const els=document.querySelectorAll(".chapter");const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.animate([{opacity:.55,transform:"translateY(25px)"},{opacity:1,transform:"none"}],{duration:800,fill:"forwards",easing:"cubic-bezier(.2,.7,.2,1)"})}),{threshold:.12});els.forEach(e=>io.observe(e))}
function openLightbox(src,cap){$("#lightboxImg").src=src;$("#lightboxCaption").textContent=cap||"";$("#lightbox").hidden=false;$("#lightbox").setAttribute("aria-hidden","false")}
$("#closeLightbox").onclick=()=>{$("#lightbox").hidden=true;$("#lightbox").setAttribute("aria-hidden","true")};
$("#volume").oninput=e=>{bg.volume=+e.target.value};
$("#muteBtn").onclick=()=>{bg.muted=!bg.muted;$("#muteBtn").textContent=bg.muted?"🔇":"♫"};
$("#playAgain").onclick=()=>location.reload();
let resizeTimer;
window.addEventListener("resize",()=>{
  if(!$("#scene-balloons").classList.contains("active")) return;
  clearTimeout(resizeTimer);
  resizeTimer=setTimeout(()=>spawnBalloons(),180);
});
