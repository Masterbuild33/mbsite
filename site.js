'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const menu=$('.menu'), moreMenu=$('.nav-more');
function toggle(open){
 if(!open && moreMenu)moreMenu.open=false;
 menu.setAttribute('aria-expanded',String(open));
 $('#nav').classList.toggle('open',open);
 menu.textContent=open?'×':'☰';
}
menu.onclick=()=>toggle(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(moreMenu?.open){moreMenu.open=false;moreMenu.querySelector('summary').focus()}
 else if(menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}
});
function closeOutsideNav(e){
 if(moreMenu?.open&&!moreMenu.contains(e.target))moreMenu.open=false;
 if(!e.target.closest('header')&&menu.getAttribute('aria-expanded')==='true')toggle(false);
}
document.addEventListener('click',closeOutsideNav);
document.addEventListener('focusin',closeOutsideNav);
matchMedia('(max-width:1080px)').addEventListener?.('change',()=>toggle(false));
function carousel(box,n,render){
 let index=0, start;
 const move=step=>{index=(index+step+n)%n;render(index,step)};
 box.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>move(i?1:-1));
 box.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
 box.ontouchstart=e=>start=e.touches[0].clientX;
 box.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)move(dx<0?1:-1)};
 move(0);return move;
}
const thumbnails=new Set(["fundatie-ansamblu.webp","etapa-44.webp","etapa-4.webp","etapa-444.webp","etapa-4444.webp","etapa-44444.webp","etapa-444444.webp","etapa-4444444.webp","etapa-44444444.webp","etapa-444444444.webp","etapa-4444444444.webp","etapa-1111111.webp","etapa-1.webp","etapa-11.webp","etapa-111.webp","etapa-1111.webp","etapa-11111.webp","etapa-111111.webp","etapa-22.webp","etapa-2.webp","etapa-222.webp","etapa-2222.webp","etapa-22222.webp","str14.webp","etapa-3.webp","etapa-33.webp"]);
const photoAlt={
  "etapa-1111111.webp": "Fundația casei și barele de oțel pentru stâlpi",
  "etapa-1.webp": "Măsurarea adâncimii săpăturii pentru fundație",
  "etapa-11.webp": "Ruletă pentru măsurarea șanțului de fundație",
  "etapa-111.webp": "Șanțuri săpate pe conturul fundației",
  "fundatie-ansamblu.webp": "Vedere de ansamblu a fundației în timpul lucrărilor",
  "etapa-1111.webp": "Bare verticale de oțel la baza unui stâlp",
  "etapa-11111.webp": "Detaliu al barelor de oțel din fundație",
  "etapa-111111.webp": "Montarea plăcilor de termoizolație la fundație",
  "etapa-22.webp": "Zidăria parterului și cofrajul de lemn al planșeului",
  "etapa-2.webp": "Vedere laterală a parterului în construcție",
  "etapa-222.webp": "Barele de oțel din interiorul unui stâlp",
  "etapa-2222.webp": "Plasă de oțel între pereții din cărămidă Macoterm",
  "etapa-22222.webp": "Pregătirea plăcii de beton dintre etaje",
  "str14.webp": "Treptele din beton și fereastra casei scării",
  "etapa-3.webp": "Straturile de izolație de sub acoperiș",
  "etapa-33.webp": "Îmbinarea izolației pe panta acoperișului",
  "etapa-44.webp": "Vedere dinspre stradă a vilelor Latin Concept",
  "etapa-4.webp": "Fațada vilei și ferestrele de la etaj",
  "etapa-444.webp": "Fațada principală și spațiul din fața intrării",
  "etapa-4444.webp": "Intrarea în vila din zona Cartier Latin, Bragadiru",
  "etapa-44444.webp": "Terasa acoperită și ferestrele dinspre curte",
  "etapa-444444.webp": "Circuitele încălzirii în pardoseală lângă scară",
  "etapa-4444444.webp": "Țevile de încălzire în pardoseală înainte de turnarea șapei",
  "etapa-44444444.webp": "Fereastră în panta acoperișului la mansardă",
  "etapa-444444444.webp": "Ferestrele de la mansardă și plafonul înclinat",
  "etapa-4444444444.webp": "Vedere de ansamblu a spațiului deschis din mansardă",
  "slideshow2.webp": "Randare a fațadei unei vile individuale din zona Cartier Latin, Bragadiru",
  "slideshow1.webp": "Randare a intrării și a fațadei laterale",
  "slideshow3.webp": "Randare a vilei dinspre grădină",
  "slideshow4.webp": "Randare a terasei și a balconului de la etaj"
};
const hero=$('.hero');
const connection=navigator.connection||{};
const limited=connection.saveData||/2g/.test(connection.effectiveType);
let coverReady=!hero;
const pending=new Map(),assets=new Map();
let busy=0;
function requestImage(url,priority=0){
 if(!assets.has(url)){
  let resolve;
  const promise=new Promise(done=>{resolve=done});
  const task={url,priority,promise,resolve};
  assets.set(url,task);pending.set(url,task);
 }
 const job=assets.get(url);
 job.priority=Math.max(priority,job.priority);
 pump();
 return job.promise;
}
function pump(){
 if(document.hidden)return;
 const jobs=[...pending.values()].sort((a,b)=>b.priority-a.priority);
 for(const job of jobs){
  if(job.priority<10&&(!coverReady||busy>=(limited?1:3)))return;
  pending.delete(job.url);
  busy++;
  const img=new Image();
  img.fetchPriority=job.priority>=10?'high':'low';
  img.decoding='async';
  img.onload=async()=>{
   if(img.decode)try{await img.decode()}catch{}
   busy--;job.resolve(img);pump();
  };
  img.onerror=()=>{busy--;assets.delete(job.url);job.resolve(null);pump()};
  img.src=job.url;
 }
}
document.addEventListener('visibilitychange',pump);
const slideURL=file=>'img/lite/'+file;
const idle=fn=>window.requestIdleCallback?requestIdleCallback(fn,{timeout:1500}):setTimeout(fn,300);
function warmPages(){
 if(limited||!hero||document.hidden)return;
 // Only lightweight previews. Originals are requested on demand.
 for(const file of imagini.schite.filter(Boolean))requestImage('img/'+file,1);
 requestImage('img/lite/etapa-4444.webp',0);
 const groups=['finisaje','fundatie','structura','acoperis'].map(k=>imagini[k].filter(f=>thumbnails.has(f)));
 for(const group of groups)if(group.length)requestImage(slideURL(group[0]),6);

}
if(hero){
 // Reserve the measured text and navigation height above the browser toolbar.
 const mobileHero=matchMedia('(max-width:760px) and (orientation:portrait)');
 const blocks=[$('header'),$('.hero .copy'),$('.home>.stats')];
 function fitPhoto(){
  if(!mobileHero.matches)return;
  const outside=blocks[0].getBoundingClientRect().height+blocks[2].getBoundingClientRect().height;
  hero.style.setProperty('--reserved',(outside+blocks[1].getBoundingClientRect().height)+'px');
  hero.style.setProperty('--outside',outside+'px');
 }
 if('ResizeObserver' in window){
  const observer=new ResizeObserver(fitPhoto);
  blocks.forEach(el=>observer.observe(el,{box:'border-box'}));
 }else window.addEventListener('resize',fitPhoto);
 fitPhoto();
 const pics=imagini.exterior.filter(Boolean);
 const num=n=>String(n).padStart(2,'0');
 $('#total').textContent=num(pics.length);

 const frames=[];
 let started=false;
 function frame(i){
  if(frames[i])return frames[i];
  const file=pics[i];
  const img=i===0?$('.heroPic'):new Image();
  img.className='heroPic';img.width=800;img.height=450;
  img.alt=photoAlt[file]||'Exteriorul vilei';
  if(i){
   img.fetchPriority='low';
   img.sizes='(max-width:980px) 100vw, 66vw';
   if(/^slideshow[1-4]\.webp$/.test(file)){
    img.srcset='img/lite/'+file+' 800w, img/lite/wide-'+file+' 1600w';
    img.src='img/lite/'+file;
   }else img.src='img/'+file;
  }
  const ready=new Promise(resolve=>{
   if(img.complete)resolve();
   else {img.onload=resolve;img.onerror=resolve}
  }).then(async()=>{if(img.decode)try{await img.decode()}catch{}});
  return frames[i]={img,ready};
 }
 $('#counter').textContent='01';
 frame(0).ready.then(async()=>{
  started=true;schedule();
  // Prioritize the next slide without competing with the first paint.
  for(let i=1;i<pics.length;i++)await frame(i).ready;
  coverReady=true;pump();
  idle(warmPages);
 });
 let requested=0;
 const advance=carousel(hero,pics.length,i=>{
  requested=i;
  const {img,ready}=frame(i);
  ready.then(()=>{
   if(requested!==i||!img.naturalWidth)return;
   const previous=$('.heroPic');
   if(previous!==img){
    previous.replaceWith(img);
    if(img.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.84},{opacity:1}],180);
   }
   $('#counter').textContent=num(i+1);
   $('.track').style.setProperty('--pos',(i+1)*100/pics.length+'%');
  });
 });
 const pause=document.createElement('button');
 pause.className='hero-pause';
 $('.hero .controls').append(pause);
 const phone=matchMedia('(max-width:760px)');
 let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
 let visible=true;
 function schedule(){
  clearInterval(timer);
  pause.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(playing?'M9 5v14M15 5v14':'M7 4v16l12-8z')+'"/></svg>';
  pause.setAttribute('aria-label',playing?'Oprește derularea':'Pornește derularea');
  if(visible&&(phone.matches||playing)&&!document.hidden&&started)timer=setInterval(()=>{if(frame((requested+1)%pics.length).img.naturalWidth)advance(1)},3000);
 }
 if(phone.addEventListener)phone.addEventListener('change',schedule);else phone.addListener(schedule);
 pause.onclick=()=>{playing=!playing;schedule()};
 for(const event of ['click','touchend','keydown'])hero.addEventListener(event,schedule);
 document.addEventListener('visibilitychange',schedule);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(hero);
 schedule();
}

// Decode before swapping slides. The lightbox requests the original immediately.
function bufferedSlides(host,count,source,describe,selected,full=false){
 let active=0,live=true,near=full||!('IntersectionObserver' in window),sequence=0;
 const wrap=i=>(i+count)%count;
 const fileAt=i=>source(i).split('/').pop();
 function prepare(i,step){
  if(limited)return;
  const dir=step<0?-1:1;
  for(const [rank,offset] of [1,-1,2].entries()){
   const file=fileAt(wrap(i+dir*offset));
   if(thumbnails.has(file))requestImage(slideURL(file),9-rank);
  }
 }
 function show(i,step=1){
  active=i;
  
  if(!near||!live)return;
  const token=++sequence;
  const current=()=>live&&near&&sequence===token;
  const file=fileAt(i),preview=thumbnails.has(file);
  const display=img=>{
   if(!current()||!img)return;
   img.alt=describe(i);
   host.querySelector('img').replaceWith(img);
   selected(i);
  };
  let finished=false;
  if(preview){
   const ready=requestImage(slideURL(file),step?12:10);
   prepare(i,step);
   if(!full){
    ready.then(img=>{
     if(!current())return;
     if(img)display(img);
     else loadOriginal();
    });
    return;
   }
   if(step)ready.then(img=>{
    if(img&&!finished)display(img.cloneNode());
   });
  }
  function loadOriginal(){
   const img=new Image();
   img.decoding='async';
   img.fetchPriority='high';
   img.onload=async()=>{
    if(img.decode)try{await img.decode()}catch{}
    finished=true;
    display(img);
   };
   img.src=source(i);
  }
  loadOriginal();
 }
 if(!near){
  const observer=new IntersectionObserver(([entry])=>{
   near=entry.isIntersecting;
   if(near)show(active,0);
   else sequence++;
  },{rootMargin:limited?'80px':'420px'});
  observer.observe(host);
 }
 show.stop=()=>{live=false};
 return show;
}
const modal=$('dialog');
let viewer;
modal.addEventListener('close',()=>{if(viewer)viewer.stop()});
function zoom(button,files,title,index){
 const pics=Array.from(button.closest('.photos').querySelectorAll('button:not(.room-view) img'));
 const offset=files?index:pics.indexOf(button.firstElementChild);
 if(offset<0)return;
 const count=files?files.length:pics.length;

 if(viewer)viewer.stop();
 const at=i=>(offset+i)%count;
 const url=i=>files?'img/'+files[at(i)]:(pics[at(i)].dataset.full||pics[at(i)].src);
 const label=i=>files?(photoAlt[files[at(i)]]||title):pics[at(i)].alt;
 const initial=$('dialog img');
 const thumb=files?button.querySelector('.room-pair:not([hidden]).furnished .room-reveal img,.room-pair:not([hidden]):not(.furnished)>img')||button.querySelector('img'):pics[offset];
 initial.src=thumb.currentSrc||thumb.src||url(0);
 initial.alt=label(0);
 viewer=bufferedSlides(modal,count,url,label,()=>{},true);
 carousel(modal,count,viewer);
 $('dialog .controls').hidden=count<2;
 if(modal.showModal)modal.showModal();else modal.setAttribute('open','');
}
$('.close').onclick=()=>modal.close?modal.close():modal.removeAttribute('open');
modal.onclick=e=>{if(e.target===modal)$('.close').click()};
// One cycle for all five project cards, including the before/after reveal.
const stageHold=600, stageReveal=1800, stageRest=3700;
const stagePlayers=[];
function syncStages(host){
 let visible=false,timer,cycle=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function restart(){
  clearTimeout(timer);
  const token=++cycle;
  if(!visible||document.hidden||modal.open)return;
  async function run(first){
   const actions=await Promise.all(stagePlayers.map(player=>player(first)));
   if(token!==cycle)return;
   actions.forEach(action=>action());
   timer=setTimeout(()=>run(false),stageHold+stageRest+(reduced.matches?0:stageReveal));
  }
  run(true);
 }
 document.addEventListener('visibilitychange',restart);
 modal.addEventListener('close',restart);
 for(const type of ['click','keydown','touchend'])host.addEventListener(type,restart);
 if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;
   restart();
  }).observe(host);
 }else{visible=true;restart()}
}
function bedroom(parent, exterior=false){
 const home=parent.classList.contains('stages');
 const rooms=exterior?[['intrare','Intrarea în vilă'],['terasa','Terasa dinspre grădină']]:[['living','28,6'],['16','16,5'],['15','15,9'],['13','13,5']];
 const host=home?parent:parent.querySelector(exterior?'.photos':'.interiors');
 const extra=home&&exterior?imagini.finisaje:[];
 const steps=rooms.length*2+extra.length;
 const pairIndex=i=>i<rooms.length*2?Math.floor(i/2):i-rooms.length;
 const single=i=>i>=rooms.length*2;
 const cards=[], pairs=[];
 let current=0,visible=false,ready=false,played=false,timer;
 const emptyMs=stageHold, revealMs=stageReveal;
 host.style.setProperty("--room-duration",revealMs+"ms");
 function select(index){
  current=(index+steps)%steps;
  const room=pairIndex(current);
  pairs.forEach((pair,i)=>{
   pair.hidden=i!==room;
   pair.classList.toggle('furnished',i===room&&!single(current)&&current%2===1);
  });
  if(exterior){
   const label=single(current)?photoAlt[extra[room-rooms.length]]:rooms[room][1]+(current%2?' – randare':' – fotografie');
   cards[0].view.setAttribute('aria-label',label+'. Deschide imaginea');
   return;
  }
  cards[0].view.setAttribute('aria-label',(rooms[room][0]==='living'?'Living ':'Dormitor ')+rooms[room][1]+' m², '+(current%2?'amenajat':'gol')+'. Imaginea următoare');
 }
 let requested=0;
 async function move(step){
  requested=(requested+step+steps)%steps;
  const target=requested;
  clearTimeout(timer);
  await loadPair(pairIndex(target));
  if(target!==requested)return;
  select(target);schedule();
 }

 function schedule(){
  clearTimeout(timer);
  if(!ready||!visible||document.hidden||played)return;
  if(home){
   if(!single(current)&&current%2===0)timer=setTimeout(()=>move(1),emptyMs);
  }else{
   timer=setTimeout(()=>{
    played=true;
    pairs.forEach((pair,i)=>showRoom(pair,i,true));
   },emptyMs);
  }
 }
 function showRoom(pair,i,furnished){
  pair.classList.toggle('furnished',furnished);
  cards[i].view.setAttribute('aria-pressed',String(furnished));
 }
 function manual(i,step){
  if(home){move(step);return}
  if(!played){
   clearTimeout(timer);
   played=true;
   pairs.forEach((pair,i)=>showRoom(pair,i,true));
  }else showRoom(pairs[i],i,!pairs[i].classList.contains('furnished'));
 }
 rooms.forEach(([id,area],i)=>{
  if(!home){
   const figure=host.children[i],view=figure.querySelector('.room-view');
   pairs.push(view.querySelector('.room-pair'));
   cards.push({figure,view});
   view.onclick=()=>manual(i,1);
   return;
  }
  if(i===0){
   const figure=document.createElement('figure');
   figure.className='bedroom';
   const label=exterior?'Finisaje':'Interior';
   figure.innerHTML=`<button type="button" class="room-view" aria-label="Compară înainte și după, ${label}"></button>`;
   figure.insertAdjacentHTML('beforeend',`<figcaption><span>${label}</span><span class="controls">
    <button type="button" aria-label="Imaginea anterioară, ${label}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
    <button type="button" aria-label="Imaginea următoare, ${label}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
    </span></figcaption>`);
   host.append(figure);
   const view=figure.querySelector('.room-view');
   cards.push({figure,view});
   figure.querySelectorAll('button').forEach((btn,k)=>{
    btn.disabled=true;
    btn.onclick=()=>manual(i,k===1?-1:1);
   });
  }
  const pair=document.createElement('span');
  pair.className='room-pair';
  pair.hidden=i>0;
  const before=exterior?area+' înainte de amenajare':id==='living'?'Living și loc de luat masa înainte de amenajare':`Dormitor ${area} m² înainte de amenajare`;
  const after=exterior?'Randare – '+area:id==='living'?'Randare a livingului cu canapea, masă lângă fereastră și scară din lemn':`Randare de amenajare a dormitorului ${id==='15'?'matrimonial cu dressing și baie proprie':'cu balcon'} de ${area} m²`;
  pair.innerHTML=`<img data-src="img/interior-${id}-gol.webp" alt="${before}"><span class="room-reveal"><img data-src="img/interior-${id}-amenajat.webp" alt="${after}"></span>`;
  cards[0].view.append(pair);
  pairs.push(pair);
 });
 if(home){
  if(exterior){
   const {view,figure}=cards[0];
   const files=rooms.flatMap(([id,area])=>['gol','amenajat'].map(state=>{
    const f='interior-'+id+'-'+state+'.webp';
    photoAlt[f]=(state==='gol'?'Fotografie – ':'Randare – ')+area;
    return f;
   })).concat(extra);
   extra.forEach(f=>{
    const pair=document.createElement('span');
    pair.className='room-pair';
    pair.innerHTML='<img loading="lazy" src="img/lite/'+f+'" alt="'+photoAlt[f]+'">';
    view.append(pair);
    pairs.push(pair);
   });
   view.onclick=()=>zoom(view,files,'Finisaje',current);
   figure.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
   let start;
   figure.ontouchstart=e=>start=e.touches[0].clientX;
   figure.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)move(dx<0?1:-1)};
  }
  select(0);
  stagePlayers.push(async first=>{
   clearTimeout(timer);
   const next=first?requested:(single(current)||current%2?current+1:current+2)%steps;
   await loadPair(pairIndex(next));
   return ()=>{
    visible=ready=true;
    requested=next;
    select(next);
    schedule();
   };
  });
 }
 const loads=[];
 function loadPair(i){
  if(loads[i])return loads[i];
  const images=Array.from(pairs[i].querySelectorAll('img'));
  loads[i]=Promise.all(images.map(async img=>{
   img.loading='eager';
   if(img.dataset.src){
    const small=img.dataset.src.replace('img/interior-', 'img/lite/camera-');
    img.width=960;img.height=exterior?1200:img.dataset.src.endsWith('living-amenajat.webp')?1231:1280;
    img.sizes='(max-width:760px) 88vw, (max-width:980px) 44vw, 18vw';
    img.srcset=small+' 540w, '+img.dataset.src+' 960w';
    img.src=img.dataset.src;
   }
   if(!img.complete)await new Promise(done=>{img.onload=img.onerror=done});
   if(img.decode)await img.decode().catch(()=>{});
  })).then(()=>{
   if(images.length<2)return;
   const [before,after]=images;
   for(const [a,b] of [[before,after],[after,before]]){
    if(!a.naturalWidth&&b.naturalWidth){a.removeAttribute('srcset');a.src=b.currentSrc}
   }
  });
  return loads[i];
 }
 async function prepare(){
  if(home)await loadPair(0);
  else await Promise.all(pairs.map((_,i)=>loadPair(i)));
  cards.forEach(({figure})=>figure.querySelectorAll('button').forEach(b=>b.disabled=false));
  if(!home){ready=true;schedule()}
  // On the homepage start the reveal without waiting for the other rooms.
  if(home)for(let i=1;i<rooms.length;i++)await loadPair(i);
 }
 const target=home||exterior?cards[0].view:host;
 if(!home)document.addEventListener('visibilitychange',schedule);
 if('IntersectionObserver' in window){
  const preload=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){preload.disconnect();prepare()}
  },{rootMargin:'850px 0px'});
  preload.observe(target);
  if(home)return;
  const observer=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting&&entry.intersectionRatio>=.35;
   schedule();
   if(played)observer.disconnect();
  },{threshold:.35});
  observer.observe(target);
 }else{visible=true;prepare()}
}
const panels=all('.panel'), tabs=all('.switch button');
all('.photos:not(.stages) button').forEach(btn=>{btn.onclick=()=>zoom(btn)});
if($('.stage#finisaje'))bedroom($('.stage#finisaje'),true);
if($('.stage#interior'))bedroom($('.stage#interior'));
if(tabs.length){
 const sections=panels.length?panels:all('.stage');
 const bar=$('.switch');
 let last=-2;
 function sync(){
  const top=bar.offsetHeight+35;
  let active=sections.filter(s=>s.getBoundingClientRect().top<=top).length-1;
  // The final section may be too short to reach the sticky navigation.
  if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-2)active=sections.length-1;
  if(last===active)return;
  last=active;
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Math.max(0,active))));
 }
 tabs.forEach((b,i)=>b.onclick=()=>{
  const section=sections[i];
  section.tabIndex=-1;
  section.focus({preventScroll:true});
  window.scrollTo({top:window.scrollY+section.getBoundingClientRect().top-bar.offsetHeight-10,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 });
 let pending=false;
 window.addEventListener('scroll',()=>{
  if(pending)return;
  pending=true;requestAnimationFrame(()=>{pending=false;sync()});
 },{passive:true});sync();
}
async function loadMap(){
 const container=$('#map');
 container.setAttribute('aria-busy','true');
 const css=document.createElement('link');
 css.rel='stylesheet';css.href='vendor/leaflet.css';
 const styled=new Promise((ok,fail)=>{css.onload=ok;css.onerror=fail});
 document.head.prepend(css);
 function script(src){
  return new Promise((ok,fail)=>{
   const el=document.createElement('script');
   el.onload=ok;el.onerror=fail;el.src=src;document.head.append(el);
  });
 }
 try{
  const renderer=window.WebGL2RenderingContext
   ?script('vendor/maplibre-gl.js').then(()=>true,()=>false)
   :Promise.resolve(false);
  await Promise.all([styled,script('vendor/leaflet.js'),script('harta.js?v=83')]);
  initMap(renderer,script);
 }catch{
  container.removeAttribute('aria-busy');
  $('#status').textContent='Harta nu s-a încărcat. Reîncarcă pagina pentru a încerca din nou.';
 }
}
async function showMapLayer(map,raster,renderer,script){
 const base=(id,type,layer,paint,extra={})=>({id,type,source:'osm','source-layer':layer,paint,...extra});
 const fill=(id,color,extra)=>base(id,'fill',id,{'fill-color':color},extra);
 const major=['match',['get','class'],['motorway','primary','trunk','secondary'],true,false];
 const line=(id,color,width)=>base(id,'line','transportation',{'line-color':color,
  'line-width':['interpolate',['linear'],['zoom'],10,0.6,13,['case',major,width+4,width+1],16,['case',major,width+13,width+6],19,width+32]},
  {filter:['!in','class','rail','transit','ferry','path','track'],layout:{'line-join':'round','line-cap':'round'}});
 const text=(id,layer,layout,extra)=>base(id,'symbol',layer,{'text-color':'#263f36','text-halo-color':'#fffaf0','text-halo-width':1.6},
  {layout:{'text-field':['get','name'],'text-font':['Noto Sans Regular'],...layout},...extra});
 const style={version:8,glyphs:'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',sources:{osm:{type:'vector',url:'https://tiles.openfreemap.org/planet'}},layers:[
  {id:'paper',type:'background',paint:{'background-color':'#f3ede1'}},
  fill('landuse','#eae2d4'),fill('landcover','#bad0b8'),fill('park','#9cbea2'),fill('water','#9fc6c3'),
  fill('building','#d6c3a9',{minzoom:13,paint:{'fill-color':'#d6c3a9','fill-outline-color':'#c3ab8d'}}),
  line('edges','#d7c8ac',2),line('roads',['case',major,'#ecc582','#fffdf7'],0),
  text('districts','place',{'text-size':15,'text-font':['Noto Sans Bold']},{filter:['in','class','town','suburb','neighbourhood','quarter','village'],maxzoom:16}),
  text('street','transportation_name',{'symbol-placement':'line','symbol-spacing':320,'text-size':['interpolate',['linear'],['zoom'],11,12,16,15]},{minzoom:10})
 ]};
 const ready=()=>map.getContainer().removeAttribute('aria-busy');
 let vector,usingBackup=false;
 const timeout=setTimeout(fallback,12000);
 function fallback(){
  if(usingBackup)return;
  usingBackup=true;
  clearTimeout(timeout);
  if(vector&&map.hasLayer(vector))map.removeLayer(vector);
  raster.addTo(map);
  ready();
 }
 try{
  if(!await renderer)return fallback();
  await script('vendor/leaflet-maplibre-gl.js');
  if(usingBackup)return;
  vector=L.maplibreGL({style,pixelRatio:Math.min(devicePixelRatio,2.5),padding:.12});
  vector.addTo(map);
  const gl=vector.getMaplibreMap();
  // Reveal the first rendered streets without waiting for all the text labels.
  function firstStreets(){
   if(!gl.getSource('osm')||!gl.queryRenderedFeatures({layers:['roads','building']}).length)return;
   gl.off('render',firstStreets);
   clearTimeout(timeout);
   ready();
  }
  gl.on('render',firstStreets);
  gl.once('load',()=>{
   gl.off('render',firstStreets);
   clearTimeout(timeout);
   if(!gl.queryRenderedFeatures({layers:['roads','building','landuse','water','park']}).length)return fallback();
   ready();
  });
  gl.on('webglcontextlost',fallback);
  gl.on('error',e=>{if(e.sourceId==='osm'&&!e.tile)fallback()});
 }catch{fallback()}
}
function initMap(renderer,script){
 if(!window.L||typeof fundal==='undefined')throw new Error('Map dependencies unavailable');
 const touch=matchMedia('(pointer:coarse)').matches;
 const map=L.map('map',{scrollWheelZoom:false,fadeAnimation:!touch,markerZoomAnimation:true,zoomSnap:touch?0:1,bounceAtZoomLimits:!touch,inertiaMaxSpeed:touch?900:Infinity}).setView(punctVila,16);
 // Let a continuous wheel gesture cross the map without taking over page scroll.
 
 let resumeZoom;
 function scrolling(){
  map.scrollWheelZoom.disable();
  clearTimeout(resumeZoom);
  resumeZoom=setTimeout(()=>map.scrollWheelZoom.enable(),250);
 }
 if(!touch)window.addEventListener('scroll',scrolling,{passive:true});
 map.scrollWheelZoom.enable();
 map.attributionControl.setPrefix(false);
 // Recolor each downloaded tile once, outside the pan and zoom handlers.
 // Preserve antialiasing: interpolate the tint instead of classifying edge pixels.
 const colors=new Map();
 const ramp=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a)));
 function tone(r,g,b){
  const key=(r<<16)|(g<<8)|b;
  if(colors.has(key))return colors.get(key);
  const y=(r*3+g*6+b)/10;
  const light=ramp(y,0,245),paper=ramp(y,215,255);
  const park=ramp(g-Math.max(r,b),2,35);
  const water=ramp(b-r,5,45)*ramp(b-g,0,13);
  const road=ramp(r-b,32,118)*ramp(r-g,2,30);
  const stone=ramp(r-g,1,16)*(1-road);
  const rgb=[
   y+light*(5-park*73-water*64+stone*5+road*14),
   y+light*(1-park*31-water*19-stone*10-road*22),
   y+light*(-10+paper*9-park*54-water*6-stone*24-road*93)
  ];
  if(colors.size<4096)colors.set(key,rgb);
  return rgb;
 }
 const LatinTiles=L.GridLayer.extend({
  createTile(coords,done){
   const tile=document.createElement('canvas');
   tile.width=tile.height=256;
   const ctx=tile.getContext('2d',{willReadFrequently:true});
   const image=new Image();
   image.crossOrigin='anonymous';
   image.onload=()=>{
    ctx.drawImage(image,0,0);
    try{
     const pixels=ctx.getImageData(0,0,256,256),d=pixels.data;
     for(let i=0;i<d.length;i+=4){
      const c=tone(d[i],d[i+1],d[i+2]);
      d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];
     }
     ctx.putImageData(pixels,0,0);
    }catch{ /* The original map stays visible if pixel access is restricted. */ }
    done(null,tile);
   };
   image.onerror=e=>done(e,tile);
   image.src=L.Util.template(fundal.url,coords);
   return tile;
  }
 });
 const layer=new LatinTiles({attribution:fundal.credit,maxZoom:19,updateWhenIdle:touch,keepBuffer:touch?1:2});
 layer.on('tileerror',()=>$('#status').textContent='Harta nu s-a încărcat complet.');

 map.setMinZoom(2);map.setMaxZoom(19);
 const address='Strada Toamnei nr. 27A, Bragadiru';
 const homeIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 11 12 3l10 8M5 10v11h14V10M10 21v-7h4v7"/></svg>';

 const shapes={
  bus:'M5 18V6Q5 3 12 3T19 6V18ZM5 13H19M5 7H19M7 18V21M17 18V21M8 15.5h1m6 0h1',
  bench:'M12 2 5 11h3l-5 6h18l-5-6h3zM12 17v5',
  shop:'M4 8h16l1 13H3zM8 11V6a4 4 0 0 1 8 0v5',
  cart:'M2 4h3l3 12h11l3-9H6M10 20h.5m7 0h.5',
  gym:'M2 10v4m3-8v12m3-10v8m0-4h8m0-4v8m3-10v12m3-8v4',
  food:'M4 3v6q0 4 6 1V3M7 3v18M19 21V3Q14 5 14 13h5',
  cupcake:'M6 13h12l-2 8H8zM6 13C1 11 4 6 8 7Q8 3 12 2q-1 4 4 5c4-1 7 4 2 6',
  cafea:'M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 10h2a3 3 0 0 1-2 6M7 3v3m5-3v3',
  pharmacy:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
  pet:'M6 17c0-3 4-7 6-7s6 4 6 7c0 5-4 2-6 2s-6 3-6-2ZM4 9a1.5 2 0 1 0 .1 0M9 3a1.5 2 0 1 0 .1 0M15 3a1.5 2 0 1 0 .1 0M20 9a1.5 2 0 1 0 .1 0',
  flower:'M12 5C8-2 2 6 7 9c-7 3 1 10 5 4 4 6 12-1 5-4 5-3-1-11-5-4ZM12 13v9m0-2 6-3M12 9h.1'
 };
 const symbol=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[k]+'"/></svg>';
 // Keep fractional screen coordinates through a pinch, including the final frame.
 const Pin=touch?L.Marker.extend({
  update(){
   if(this._icon&&this._map){
    const m=this._map;
    const pos=m.project(this.getLatLng()).subtract(m.project(m.getCenter()))
     .add(m.getSize().divideBy(2)).add(m.containerPointToLayerPoint([0,0]));
    this._setPos(pos);
   }
   return this;
  },
  _updateZIndex(offset){if(this._icon)this._icon.style.zIndex=Math.round(this._zIndex+offset)},
  _animateZoom(e){this._setPos(this._map._latLngToNewLayerPoint(this.getLatLng(),e.zoom,e.center))}
 }):L.Marker;
 function marker(point,text,key){
  const size=key?26:34;
  const icon=L.divIcon({className:'place '+(key||'property'),html:'<span>'+(key?symbol(key):homeIcon)+'</span>',iconSize:[size,size],iconAnchor:key?[size/2,size/2]:[size/2,size],popupAnchor:[0,key?-12:-size]});
  const pin=new Pin(point,{title:text,icon,zIndexOffset:key?0:1000});
  return pin.bindPopup(text,{className:'place-card',minWidth:50,maxWidth:210});
 }
 const house=marker(punctVila,address).addTo(map);
 house.bindTooltip('Acasă',{permanent:true,direction:'bottom',offset:[0,4],className:'houseLabel'});
 const group=L.layerGroup().addTo(map);
 // Extend the hit area into empty map space without stacking oversized icons.
 map.on('click',e=>{
  let closest=null;
  let radius=touch||e.originalEvent?.pointerType==='touch'?24:18;
  function consider(pin){
   const center=map.latLngToContainerPoint(pin.getLatLng());
   if(pin===house)center.y-=17;
   const distance=center.distanceTo(e.containerPoint);
   if(distance<=radius){closest=pin;radius=distance}
  }
  consider(house);
  group.eachLayer(consider);
  if(closest)closest.openPopup();
 });
 const filters=$('#filters');
 if(filters){
  const buttons=all('#filters button');
  const labels=Object.fromEntries(buttons.map(b=>[b.dataset.key,b.textContent]));
  const list=document.createElement('details');
  list.className='places';
  const credits=document.createElement('div');
  credits.className='map-credits';
  const notice=map.attributionControl.getContainer();
  notice.id='map-sources';
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.setAttribute('aria-label','Sursele hărții');
  toggle.setAttribute('aria-controls',notice.id);
  toggle.textContent='i';
  credits.append(notice,toggle);
  $('.map-extras').append(credits,list);
  function expand(open){
   notice.hidden=!open;
   toggle.setAttribute('aria-expanded',String(open));
  }
  expand(true);
  let timer;
  function autoClose(){
   clearTimeout(timer);
   map.off('dragstart zoomstart',autoClose);
   if(!credits.contains(document.activeElement))expand(false);
  }
  toggle.onclick=()=>{
   clearTimeout(timer);
   map.off('dragstart zoomstart',autoClose);
   expand(notice.hidden);
  };
  function startCredits(){
   timer=setTimeout(autoClose,5000);
   map.on('dragstart zoomstart',autoClose);
  }
  // Scale only the pictogram. Leaflet retains the original LatLng at every zoom.
  function sizeSymbols(){
   const zoom=map.getZoom();
   if(touch){
    map.getContainer().style.setProperty('--poi-scale',Math.min(1,Math.max(.55,.55+(zoom-13)*.15)));
    return;
   }
   map.getContainer().style.setProperty('--poi-scale',zoom<14?'.55':zoom===14?'.68':zoom===15?'.82':'1');
  }
  map.on(touch?'zoom':'zoomend',sizeSymbols);
  sizeSymbols();
  function show(id){
   all('#filters button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.key===id)));
   map.closePopup();group.clearLayers();list.textContent='';list.open=false;
   list.hidden=id==='casa';
   if(list.hidden){map.setView(punctVila,16,{animate:false});return}
   const points=id==='all'?[].concat(...buttons.slice(2).map(b=>locations[b.dataset.key])):locations[id];
   const summary=document.createElement('summary');
   summary.textContent='Locuri pe hartă ('+points.length+')';
   list.append(summary);
   const rows=document.createElement('div');list.append(rows);
   function describe(p){
    const info=document.createElement('div');
    const title=document.createElement('strong');
    title.textContent=p.text;
    info.append(title);
    if(p.address)info.append(document.createElement('br'),p.address);
    return info;
   }
   points.forEach(p=>{
    const key=Object.keys(shapes).find(k=>locations[k].includes(p));
    const place=marker(p.coords,labels[key]+' — '+p.text,key).setPopupContent(()=>{
     const info=describe(p);
     if(id==='all'){
      const center=map.latLngToContainerPoint(p.coords);
      const near=points.find(q=>q!==p && map.distance(q.coords,p.coords)<5 &&
       center.distanceTo(map.latLngToContainerPoint(q.coords))<20);
      if(near){
       const extra=describe(near);
       extra.style.marginTop='6px';
       info.append(extra);
      }
     }
     return info;
    }).addTo(group);

    const row=document.createElement('button');
    row.innerHTML=symbol(key);row.append(p.text);
    row.onclick=()=>{
     map.setView(p.coords,18,{animate:false});place.openPopup();
     $('#map').scrollIntoView({block:'center'});
    };
    rows.append(row);
   });
   map.fitBounds([punctVila,...points.map(p=>p.coords)],{padding:[40,55],maxZoom:16,animate:false});
  }
  buttons.forEach(b=>{b.onclick=()=>show(b.dataset.key)});
  show(filters.dataset.pending||'all');
  showMapLayer(map,layer,renderer,script);
  if('IntersectionObserver' in window){
   const seen=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){seen.disconnect();startCredits()}
   });
   seen.observe(credits);
  }else startCredits();
 }
}
if($('#map')){
 let started=false;
 const start=()=>{if(!started){started=true;loadMap()}};
 // Keep the first choice even if the visitor taps before Leaflet is ready.
 $('#filters').addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(button){$('#filters').dataset.pending=button.dataset.key;start()}
 });
 if(hero&&'IntersectionObserver' in window){
  const lazyMap=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){lazyMap.disconnect();start()}
  },{rootMargin:'950px 0px'});
  lazyMap.observe($('#filters'));
 }else start();
}
if('IntersectionObserver' in window&&Element.prototype.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.animate([{transform:'translateY(18px)',opacity:.3},{transform:'none',opacity:1}],500);observer.unobserve(e.target)}
 }));
 all('.reveal .previewHeading, .reveal figcaption').forEach(el=>observer.observe(el));
}

if(hero){
 for(const [key,name] of [
  ['finisaje','Finisaje'],['dormitor','Interior'],['fundatie','Fundație'],
  ['structura','Structură'],['acoperis','Acoperiș']
 ]){
  if(key==='dormitor'||key==='finisaje'){bedroom($('.stages'),key==='finisaje');continue}
  const files=imagini[key].filter(Boolean);
  const figure=document.createElement('figure');
  figure.innerHTML='<button class="photo"></button><figcaption><span></span><div class="controls"><button aria-label="Imaginea anterioară"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><button aria-label="Imaginea următoare"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></figcaption>';
  $('.stages').append(figure);
  figure.querySelector('span').textContent=name;
  const btn=figure.querySelector('.photo');
  if(!files.length){figure.textContent=name;continue}


  const img=new Image();img.alt=photoAlt[files[0]]||name;btn.append(img);
  const label=i=>photoAlt[files[i]]||name;
  const show=bufferedSlides(btn,files.length,
   i=>'img/'+files[i],label,
   j=>{btn.onclick=()=>zoom(btn,files,name,j)});
  let index=0;
  const advance=carousel(figure,files.length,(i,step)=>{index=i;show(i,step)});
  stagePlayers.push(async first=>{
   const file=files[(index+1)%files.length];
   if(!first)await requestImage(slideURL(file),12);
   return ()=>{if(!first)advance(1)};
  });
 }

}

if(hero)syncStages(document.querySelector('.stages'));
if(panels.length){
 const jump=()=>{const p=panels.find(x=>'#'+x.id===location.hash);if(p)tabs[panels.indexOf(p)].click()};
 window.addEventListener('load',jump);window.addEventListener('hashchange',jump);
}
// Cloudflare serves clean URLs. Preserve the static backup and offline previews.
if(!['latinconcept.ro','www.latinconcept.ro'].includes(location.hostname)&&!location.hostname.endsWith('.pages.dev')){
 for(const a of document.links){
  const href=a.getAttribute('href');
  if(href==='./')a.setAttribute('href','index.html');
  else if(/^(galerie|caracteristici|localizare|informatii-tehnice|achizitie|contact)(#|$)/.test(href)){
   a.setAttribute('href',href.replace(/^[^#]+/,'$&.html'));
  }
 }
}
