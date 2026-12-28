/* ====== TREŚĆ: tu edytuje się projekty i ofertę ====== */
const PROJECTS = [
 {f:"fontanny",cat:"Fontanna multimedialna",t:"Piękna i Bestia, Wrocław",i:"Pergola przy Hali Stulecia · 2009",img:"media/piekna-i-bestia.jpg",art:"fountain",h:265},
 {f:"opera",cat:"Opera",t:"Salome",i:"Opera Bałtycka · Bałtycki Festiwal Operowy 2025",img:"media/salome.jpg",art:"opera",h:352},
 {f:"plener",cat:"Widowisko plenerowe",t:"Turandot",i:"Opera Wrocławska, Stadion Olimpijski · reż. Michał Znaniecki · 2010",img:"media/turandot.jpg",art:"beam",h:35},
 {f:"fontanny",cat:"Fontanna multimedialna",t:"Mikro i Makro Kosmos",i:"Wrocław · 2010",img:"media/mikro-makro.jpg",art:"screen",h:195},
 {f:"opera",cat:"Opera",t:"Carmen",i:"Opera Wrocławska · reż. Maria Sartova · 2025",img:"media/carmen.jpg",art:"opera",h:12},
 {f:"plener",cat:"Widowisko plenerowe",t:"Napój miłosny",i:"Opera Wrocławska · reż. Michał Znaniecki · 2007",img:"media/napoj-milosny.jpg",art:"beam",h:130},
 {f:"fontanny",cat:"Fontanna multimedialna",t:"Cosmopolis, Toruń",i:"Muzyka: Krzesimir Dębski · 2008",img:"media/torun.jpg",art:"fountain",h:205},
 {f:"opera",cat:"Opera",t:"Latający Holender",i:"Opera Bałtycka · 2023",img:"media/holender.jpg",art:"screen",h:220},
 {f:"plener",cat:"Widowisko",t:"Pierścień Nibelunga",i:"Opera Wrocławska, Hala Stulecia",img:"media/pierscien.jpg",art:"beam",h:285}
];
const OFFER = [
 ["Reżyseria światła","Analiza scenariusza, plan rozmieszczenia urządzeń, zapis efektów i realizacja premiery.","media/oferta-rezyseria.jpg","beam",38],
 ["Pokazy multimedialne","Scenariusz, muzyka i efekty połączone w jedną opowieść ze światła, wody i obrazu.","media/oferta-pokazy.jpg","fountain",225],
 ["Projekty oświetlenia","Efektowne oświetlenie zewnętrzne i wewnętrzne, konsultacje techniki scenicznej i systemów multimedialnych.","media/oferta-projekty.jpg","screen",30],
 ["Obsługa i szkolenia","Programowanie świateł, obsługa przedstawień, szkolenia ze sterowników i wynajem sprzętu.","media/oferta-obsluga.jpg","opera",260]
];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* placeholder ze światłem; znika, gdy w media/ pojawi się prawdziwe zdjęcie */
function art(kind,h){
  const c=document.createElement("canvas");c.width=900;c.height=700;c.className="art";
  const g=c.getContext("2d");let s=h*7+kind.length;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const col=(a,l=60,d=0)=>`hsla(${h+d},85%,${l}%,${a})`;
  const bg=g.createLinearGradient(0,0,0,700);bg.addColorStop(0,"#06070b");bg.addColorStop(1,col(1,11));g.fillStyle=bg;g.fillRect(0,0,900,700);
  g.globalCompositeOperation="lighter";
  if(kind==="beam"||kind==="opera")for(let i=0;i<7;i++){const x=80+i*123,end=kind==="opera"?450+(x-450)*.3:x+(r()-.5)*600;
    const l=g.createLinearGradient(x,0,end,620);l.addColorStop(0,col(.7,75,i%2*35));l.addColorStop(1,col(0));g.fillStyle=l;
    g.beginPath();g.moveTo(x-4,0);g.lineTo(x+4,0);g.lineTo(end+75,620);g.lineTo(end-75,620);g.fill();}
  if(kind==="fountain")for(let i=0;i<2600;i++){const j=i%11,x0=90+j*72,top=130+Math.abs(j-5)*55,t=r();
    g.fillStyle=col(.55*(1-t*.6),72,j*9);g.fillRect(x0+(r()-.5)*(8+t*t*110),600-(600-top)*Math.sin(t*2.2),2,3+r()*5);}
  if(kind==="screen")for(let i=0;i<60;i++){const x=450+(r()-.5)*700,y=320+(r()-.5)*380,R=6+r()*r()*130;
    const q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,col(.45,70,r()*60));q.addColorStop(1,col(0));g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R);}
  const fl=g.createRadialGradient(450,620,0,450,620,430);fl.addColorStop(0,col(.35));fl.addColorStop(1,col(0));g.fillStyle=fl;g.fillRect(0,300,900,400);
  return c;
}
function media(el,src,kind,h,label){
  const c=art(kind,h);el.append(c);
  if(label){const t=document.createElement("span");t.className="ph";t.textContent="miejsce na zdjęcie: "+src;el.append(t);}
  const im=new Image();im.className="art";im.alt="";im.onload=()=>{c.replaceWith(im);el.querySelector(".ph")?.remove()};im.src=src;
}
$$(".tiles figure").forEach((f,i)=>media(f,f.dataset.img,f.dataset.art,[350,215,40,280][i]));

/* projekty */
const rail=$("#rail");let cards=[],cur=0;

const tapeDeck=$("#tapeDeck"),tapeNum=$("#tapeNum"),tapeTotal=$("#tapeTotal"),
      tapeCat=$("#tapeCat"),tapeName=$("#tapeName");
let tapeInit=false;
function updateTape(p,index,total){
  tapeNum.textContent=String(index+1).padStart(2,"0");
  tapeTotal.textContent=String(total).padStart(2,"0");
  tapeCat.textContent=p.cat;
  tapeName.textContent=p.t;
  if(tapeInit){
    tapeDeck.classList.remove("changing");
    void tapeDeck.offsetWidth;
    tapeDeck.classList.add("changing");
  }
  tapeInit=true;
}

function show(i){
  if(!cards.length)return;
  cur=Math.max(0,Math.min(cards.length-1,i));
  cards.forEach((c,n)=>c.classList.toggle("on",n===cur));
  const p=cards[cur].p;
  $("#cat").textContent=p.cat;
  $("#title").textContent=p.t;
  $("#info").textContent=p.i;
  updateTape(p,cur,cards.length);
}

function go(i){
  if(!cards.length)return;
  cur=Math.max(0,Math.min(cards.length-1,i));
  show(cur);
  const c=cards[cur];
  if(c) c.scrollIntoView({behavior:calm?"auto":"smooth",inline:"start",block:"nearest"});
}

function build(f){
  rail.innerHTML="";
  cards=PROJECTS.filter(p=>f==="all"||p.f===f).map((p,n)=>{
    const d=document.createElement("article");
    d.className="card";d.p=p;
    media(d,p.img,p.art,p.h,true);
    const num=document.createElement("span");
    num.className="card-num";
    num.textContent=String(n+1).padStart(2,"0");
    d.append(num);
    d.onclick=()=>{if(!dragMoved)go(n)};
    rail.append(d);
    return d;
  });
  rail.scrollLeft=0;
  show(0);
}

/* drag myszką (desktop) – blokuje klik po przeciągnięciu */
let drag=null,dragMoved=false;
rail.addEventListener("pointerdown",e=>{
  if(e.pointerType!=="mouse"||e.button!==0)return;
  drag={x:e.clientX,sl:rail.scrollLeft};dragMoved=false;
  rail.style.cursor="grabbing";
  rail.style.scrollSnapType="none";
  rail.setPointerCapture(e.pointerId);
});
rail.addEventListener("pointermove",e=>{
  if(!drag)return;
  const dx=e.clientX-drag.x;
  if(Math.abs(dx)>4)dragMoved=true;
  rail.scrollLeft=drag.sl-dx;
});
function endDrag(e){
  if(!drag)return;
  drag=null;
  rail.style.cursor="grab";
  rail.style.scrollSnapType="x mandatory";
  try{rail.releasePointerCapture(e.pointerId)}catch(_){}
}
rail.addEventListener("pointerup",endDrag);
rail.addEventListener("pointercancel",endDrag);

/* sync aktywnej karty przy ręcznym scrollu */
let scrollTimer;
rail.addEventListener("scroll",()=>{
  clearTimeout(scrollTimer);
  scrollTimer=setTimeout(()=>{
    if(!cards.length||drag)return;
    const rr=rail.getBoundingClientRect();
    const pad=parseFloat(getComputedStyle(rail).scrollPaddingLeft)||0;
    const snapLeft=rr.left+pad;
    let closest=cur,minDist=Infinity;
    cards.forEach((c,i)=>{
      const cr=c.getBoundingClientRect();
      const d=Math.abs(cr.left-snapLeft);
      if(d<minDist){minDist=d;closest=i}
    });
    if(closest!==cur)show(closest);
  },120);
},{passive:true});

build("all");
$$(".filters button").forEach(b=>b.onclick=()=>{
  $$(".filters button").forEach(x=>x.classList.toggle("on",x===b));
  build(b.dataset.f);
});
$$("[data-step]").forEach(b=>b.onclick=()=>go(cur+ +b.dataset.step));
rail.onkeydown=e=>{if(e.key==="ArrowRight")go(cur+1);if(e.key==="ArrowLeft")go(cur-1)};

/* tape deck: pokaż gdy sekcja projektów w widoku */
if(tapeDeck){
  new IntersectionObserver(es=>es.forEach(e=>tapeDeck.classList.toggle("on",e.isIntersecting)),{threshold:.12}).observe($(".projects"));
  $("#tapePrev").onclick=()=>go(cur-1);
  $("#tapeNext").onclick=()=>go(cur+1);
}

/* oferta */
const slides=OFFER.map(o=>{const d=document.createElement("div");media(d,o[2],o[3],o[4]);$("#slides").append(d);return d});let oi=0;
function offer(i){oi=(i+OFFER.length)%OFFER.length;slides.forEach((s,n)=>s.classList.toggle("on",n===oi));
  $("#oTitle").textContent=OFFER[oi][0];$("#oText").textContent=OFFER[oi][1];$("#oNum").textContent=`${oi+1} / ${OFFER.length}`;}
offer(0);$(".prev").onclick=()=>offer(oi-1);$(".next").onclick=()=>offer(oi+1);

/* światło: mniejszy reflektor + 3 ślady, parallax kafli */
const spots=$$(".spot, .spot-trail");
let spotsActive=false;
addEventListener("pointermove",e=>{
  if(e.pointerType!=="mouse"||calm)return;
  if(!spotsActive){spots.forEach(s=>s.classList.add("on"));spotsActive=true}
  spots.forEach(s=>{s.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
  $$(".tiles figure").forEach(f=>{
    f.style.setProperty("--x",(e.clientX/innerWidth-.5)*-f.dataset.depth+"px");
    f.style.setProperty("--y",(e.clientY/innerHeight-.5)*-f.dataset.depth+"px");
  });
});

/* tekst statement: słowa zapalają się w scrollu */
const st=$("[data-light]");
st.innerHTML=st.textContent.split(" ").map(w=>`<span>${w}</span>`).join(" ");
const words=[...st.children];
function scroll(){
  const p=scrollY/(document.documentElement.scrollHeight-innerHeight||1);
  $(".fader i").style.transform=`scaleY(${p})`;
  $(".fader span").textContent=String(Math.round(p*100)).padStart(2,"0");
  const q=(innerHeight*.85-st.getBoundingClientRect().top)/(innerHeight*.55);
  words.forEach((w,i)=>{
    const on=i<q*words.length;
    w.classList.toggle("lit",on);
    w.classList.toggle("glow",on&&i>q*words.length-3);
  });
}
addEventListener("scroll",scroll,{passive:true});scroll();

/* droga – lista zapala się po wejściu w widok */
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("lit")),{threshold:.7});
$$(".path li").forEach(l=>io.observe(l));

/* sekcje: płynne wejście (hero zawsze widoczne) */
const sectionIO=new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")});
},{threshold:.08});
$$("section:not(.hero)").forEach(s=>sectionIO.observe(s));

/* tło: film, jeśli jest media/hero.mp4, inaczej animowana fontanna */
const film=$("#film");film.addEventListener("canplay",()=>{if(!calm){film.play();film.classList.add("ready")}});
const cv=$("#water"),g=cv.getContext("2d");let W,H,drops=[],seen=true;
const size=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};size();addEventListener("resize",size);
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(cv);
function frame(ms){
  if(seen&&!film.classList.contains("ready")){
    const T=ms/1000;
    g.globalCompositeOperation="source-over";g.fillStyle="rgba(5,6,10,.2)";g.fillRect(0,0,W,H);g.globalCompositeOperation="lighter";
    const n=W<700?9:17;
    for(let j=0;j<n;j++){
      const k=j/(n-1),power=.45+.4*Math.abs(Math.sin(T*.7+Math.abs(k-.5)*6));
      for(let m=0;m<3;m++)drops.push({x:W*(.04+.92*k),y:H*.9,vx:(Math.random()-.5)*.9+Math.sin(T*.5)*(k-.5)*3,vy:-Math.sqrt(2*.16*H*.75*power)*(.92+Math.random()*.1),h:(200+110*Math.sin(T*.25+k*2.5))|0});
    }
    drops=drops.filter(d=>{d.x+=d.vx;d.y+=d.vy;d.vy+=.16;g.fillStyle=`hsla(${d.h},90%,68%,.34)`;g.fillRect(d.x,d.y,1.6,4);return d.y<H*.9});
  }
  if(!calm)requestAnimationFrame(frame);
}
if(calm){for(let i=0;i<120;i++)frame(i*16)}else requestAnimationFrame(frame);