'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const menu=$('.menu');
function toggle(open){
 menu.setAttribute('aria-expanded',String(open));
 $('#nav').classList.toggle('open',open);
 menu.textContent=open?'×':'☰';
}
menu.onclick=()=>toggle(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function carousel(box,n,render){
 let index=0, start;
 const move=step=>{index=(index+step+n)%n;render(index,step)};
 box.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>move(i?1:-1));
 box.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
 box.ontouchstart=e=>start=e.touches[0].clientX;
 box.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)move(dx<0?1:-1)};
 move(0);return move;
}
const thumbnails=new Set(["etapa-44.webp","etapa-4.webp","etapa-444.webp","etapa-4444.webp","etapa-44444.webp","etapa-444444.webp","etapa-4444444.webp","etapa-44444444.webp","etapa-444444444.webp","etapa-4444444444.webp","etapa-1111111.webp","etapa-1.webp","etapa-11.webp","etapa-111.webp","etapa-1111.webp","etapa-11111.webp","etapa-111111.webp","etapa-22.webp","etapa-2.webp","etapa-222.webp","etapa-2222.webp","etapa-22222.webp","str14.webp","str17.webp","etapa-3.webp","etapa-33.webp"]);
function previewImage(img,file){
 img.decoding='async';img.dataset.full='img/'+file;
 if(thumbnails.has(file))img.src='img/lite/'+file;
 else img.src=img.dataset.full;
}
const hero=$('.hero');
if(hero){
 const pics=imagini.exterior.filter(Boolean);
 const num=n=>String(n).padStart(2,'0');
 $('#total').textContent=num(pics.length);

 const frames=pics.map((file,i)=>{
  const img=i===0?$('.heroPic'):new Image();
  img.className='heroPic';
  img.alt=['Vedere dinspre stradă','Fațada laterală','Vila văzută din curte','Fațada cu balcon'][i]||'Exteriorul vilei';
  if(i){
   img.fetchPriority='low';
   img.sizes='(max-width:760px) 50vw, (max-width:980px) 100vw, 66vw';
   if(/^slideshow[1-4]\.webp$/.test(file)){
    img.srcset='img/lite/'+file+' 800w, img/lite/wide-'+file+' 1600w';
    img.src='img/lite/'+file;
   }else img.src='img/'+file;
  }
  return {img,ready:img.decode?img.decode().catch(()=>{}):Promise.resolve()};
 });
 let requested=0;
 const advance=carousel(hero,pics.length,i=>{
  requested=i;
  const {img,ready}=frames[i];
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
 $('.hero .controls').append(pause);
 let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
 let visible=true;
 function schedule(){
  clearInterval(timer);
  pause.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(playing?'M9 5v14M15 5v14':'M7 4v16l12-8z')+'"/></svg>';
  pause.setAttribute('aria-label',playing?'Oprește derularea':'Pornește derularea');
  if(visible&&playing&&!document.hidden)timer=setInterval(()=>advance(1),3000);
 }
 pause.onclick=()=>{playing=!playing;schedule()};
 for(const event of ['click','touchend','keydown'])hero.addEventListener(event,schedule);
 document.addEventListener('visibilitychange',schedule);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(hero);
 schedule();
}

 // Retain only the current frame and its neighbours, including decoded pixels.
function bufferedSlides(host,count,source,describe,selected,full=false){
 const cache=new Map();
 let active=0,live=true,near=full||!('IntersectionObserver' in window);
 const wrap=i=>(i+count)%count;
 function load(i,priority){
  if(cache.has(i))return cache.get(i);
  const img=new Image();
  img.fetchPriority=priority;
  img.decoding='async';
  img.alt=describe(i);
  const ready=new Promise(resolve=>{
   img.onerror=()=>{cache.delete(i);resolve(null)};
   img.onload=async()=>{
    if(img.decode)try{await img.decode()}catch{}
    resolve(img);
   };
  });
  cache.set(i,ready);
  img.src=source(i);
  return ready;
 }
 function prepare(direction){
  const keep=[active,wrap(active+direction)];
  if(!full)keep.push(wrap(active-direction));
  for(const key of cache.keys())if(!keep.includes(key))cache.delete(key);
  for(const i of keep.slice(1))load(i,'low');
 }
 function show(i,step=1){
  active=i;
  if(!near||!live)return;
  load(i,'high').then(img=>{
   if(!live||active!==i||!img)return;
   host.querySelector('img').replaceWith(img);
   selected(i);
   prepare(step<0?-1:1);
  });
 }
 if(!near){
  const observer=new IntersectionObserver(([entry])=>{
   near=entry.isIntersecting;
   if(near)show(active);
   else cache.clear();
  },{rootMargin:'220px'});
  observer.observe(host);
 }
 show.stop=()=>{live=false;cache.clear()};
 return show;
}
const modal=$('dialog');
let viewer;
modal.addEventListener('close',()=>{if(viewer)viewer.stop()});
function zoom(button,files,title,index){
 const pics=Array.from(button.closest('.photos').querySelectorAll('button img'));
 const offset=files?index:pics.indexOf(button.firstElementChild);
 if(offset<0)return;
 const count=files?files.length:pics.length;

 if(viewer)viewer.stop();
 const at=i=>(offset+i)%count;
 const url=i=>files?'img/'+files[at(i)]:(pics[at(i)].dataset.full||pics[at(i)].src);
 const label=i=>files?title+' — '+(at(i)+1):pics[at(i)].alt;
 const initial=$('dialog img');
 initial.src=files?button.querySelector('img').src:pics[offset].src;
 initial.alt=label(0);
 viewer=bufferedSlides(modal,count,url,label,()=>{},true);
 carousel(modal,count,viewer);
 $('dialog .controls').hidden=count<2;
 if(modal.showModal)modal.showModal();else modal.setAttribute('open','');
}
$('.close').onclick=()=>modal.close?modal.close():modal.removeAttribute('open');
modal.onclick=e=>{if(e.target===modal)$('.close').click()};
const galleryLoader='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue;
  const img=entry.target;
  galleryLoader.unobserve(img);
  const file=img.dataset.file;
  if(thumbnails.has(file)){
   img.sizes='(max-width:760px) 44vw, 380px';
   img.srcset='img/lite/small-'+file+' 360w, img/lite/'+file+' 600w';
  }
  previewImage(img,file);
 }
},{rootMargin:'280px'}):null;
function slot(parent,file,label,alt){
 const empty=document.createElement('div');
 empty.className='empty';empty.textContent=label;
 if(!file){parent.append(empty);return}
 const btn=document.createElement('button'),img=new Image();
 img.loading='lazy';img.alt=alt;
 img.onerror=()=>btn.replaceWith(empty);
 btn.append(img);btn.onclick=()=>zoom(btn);parent.append(btn);
 if(galleryLoader&&parent.classList.contains('grid')){
  img.dataset.full='img/'+file;img.dataset.file=file;
  galleryLoader.observe(img);
 }else previewImage(img,file);
}
const panels=all('.panel'), tabs=all('.switch button');
panels.forEach((p,i)=>{
 const box=p.querySelector('.photos'),name=tabs[i].textContent;
 slot(box,imagini.schite[i],'Aici vine schița '+(i+1),'Schiță '+name);
 if(i>0&&imagini.interior[i-1])slot(box,imagini.interior[i-1],'Aici vine fotografia pentru '+name,'Interior '+name);
});

if(tabs.length){
 const sections=tabs.map((b,i)=>{
  if(panels.length)return panels[i];
  const key=["finisaje","fundatie","structura","acoperis"][i];
  const section=document.createElement('section');
  section.className='stage';
  const heading=document.createElement('h2');
  heading.textContent=b.textContent;
  const grid=document.createElement('div');
  grid.className='grid photos';
  section.append(heading,grid);
  $('main').append(section);
  let next=0;
  imagini[key].forEach((f,j)=>slot(grid,f,b.textContent+' '+(f?j+1:++next),b.textContent+' — imaginea '+(j+1)));
  return section;
 });
 const bar=$('.switch');
 let last=-2;
 function sync(){
  const top=bar.offsetHeight+35;
  let active=sections.filter(s=>s.getBoundingClientRect().top<=top).length-1;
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
function initMap(){
 if(!window.L||typeof fundal==='undefined')return;
 const touch=matchMedia('(pointer:coarse)').matches;
 const map=L.map('map',{scrollWheelZoom:false,fadeAnimation:!touch,markerZoomAnimation:!touch,inertiaMaxSpeed:touch?900:Infinity}).setView(punctVila,16);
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
 const layer=L.tileLayer(fundal.url,{attribution:fundal.credit,maxZoom:19,updateWhenIdle:touch,keepBuffer:touch?1:2}).addTo(map);
 layer.on('tileerror',()=>$('#status').textContent='Harta nu s-a încărcat complet.');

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
  flower:'M12 5C8-2 2 6 7 9c-7 3 1 10 5 4 4 6 12-1 5-4 5-3-1-11-5-4ZM12 13v9m0-2 6-3M12 9h.1'
 };
 const symbol=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[k]+'"/></svg>';
 function marker(point,text,key){
  const size=key?22:34;
  const icon=L.divIcon({className:'place '+(key||'property'),html:'<span>'+(key?symbol(key):homeIcon)+'</span>',iconSize:[size,size],iconAnchor:key?[size/2,size/2]:[size/2,size],popupAnchor:[0,key?-12:-size]});
  const pin=L.marker(point,{title:text,icon,zIndexOffset:key?0:1000});
  return pin.bindPopup(text);
 }
 const house=marker(punctVila,address).addTo(map);
 house.bindTooltip('Latin Concept',{permanent:true,direction:'bottom',offset:[0,4],className:'houseLabel'});
 const group=L.layerGroup().addTo(map);
 const filters=$('#filters');
 if(filters){
  const labels={all:'Toate',casa:'Vilă',bus:'Autobuz',bench:'Parc',shop:'Shopping',cart:'Supermarket',gym:'Fitness',food:'Restaurant',cupcake:'Patiserie',cafea:'Cafenea',flower:'Florărie'};
  const list=document.createElement('details');
  list.className='places';
  $('#map').after(list);
  // Scale only the pictogram. Leaflet retains the original LatLng at every zoom.
  function sizeSymbols(){
   const zoom=map.getZoom();
   map.getContainer().style.setProperty('--poi-scale',zoom<14?'.55':zoom===14?'.68':zoom===15?'.82':'1');
  }
  map.on('zoomend',sizeSymbols);
  sizeSymbols();
  function show(id){
   all('#filters button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.key===id)));
   map.closePopup();group.clearLayers();list.textContent='';list.open=false;
   list.hidden=id==='casa';
   if(list.hidden){map.setView(punctVila,16,{animate:false});return}
   const points=id==='all'?[].concat(...Object.keys(labels).slice(2).map(k=>locations[k])):locations[id];
   const summary=document.createElement('summary');
   summary.textContent='Locuri pe hartă ('+points.length+')';
   list.append(summary);
   const rows=document.createElement('div');list.append(rows);
   points.forEach((p,i)=>{
    const key=Object.keys(shapes).find(k=>locations[k].includes(p));
    const place=marker(p.coords,labels[key]+' — '+p.text,key).addTo(group);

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
  for(const [id,label] of Object.entries(labels)){
   const b=document.createElement('button');if(shapes[id])b.innerHTML=symbol(id);b.append(label);b.dataset.key=id;
   b.onclick=()=>show(id);filters.append(b);
  }
  show('all');
 }
}
if($('#map')){
 if(hero&&'IntersectionObserver' in window){
  const lazyMap=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){lazyMap.disconnect();initMap()}},{rootMargin:'700px'});
  lazyMap.observe($('#map'));
 }else initMap();
}
if('IntersectionObserver' in window&&Element.prototype.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.animate([{transform:'translateY(18px)',opacity:.3},{transform:'none',opacity:1}],500);observer.unobserve(e.target)}
 }));
 all('.reveal .previewHeading, .reveal figcaption').forEach(el=>observer.observe(el));
}

if(hero){
 function preview(selector,file,title,note,i){
  const figure=document.createElement('figure');
  
  const link=document.createElement('a');
  link.href='caracteristici.html#'+['curte','parter','etaj','mansarda'][i];
  const plan=new Image();
  plan.loading='lazy';plan.alt='Vezi planul pentru '+title;
  plan.onerror=()=>{link.textContent='Vezi planul pentru '+title};
  if(file){plan.src='img/'+file;link.append(plan)}else link.textContent=title;
  figure.append(link);
  const caption=document.createElement('figcaption');
  caption.textContent=title;
  figure.append(caption);
  if(note){
   const description=document.createElement('p');
   description.textContent=note;
   figure.append(description);
  }
  $(selector).append(figure);
 }
 for(const [key,name] of [
  ['finisaje','Finisaje'],['fundatie','Fundație'],
  ['structura','Structură'],['acoperis','Acoperiș']
 ]){
  const files=imagini[key].filter(Boolean);
  const figure=document.createElement('figure');
  figure.innerHTML='<button class="photo"></button><figcaption><span></span><div class="controls"><button aria-label="Imaginea anterioară"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><button aria-label="Imaginea următoare"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></figcaption>';
  $('.stages').append(figure);
  figure.querySelector('span').textContent=name;
  const btn=figure.querySelector('.photo');
  if(!files.length){figure.textContent=name;continue}


  const img=new Image();img.alt=name;btn.append(img);
  const label=i=>name+' — fotografia '+(i+1)+' din '+files.length;
  const show=bufferedSlides(btn,files.length,
   i=>(thumbnails.has(files[i])?'img/lite/':'img/')+files[i],label,
   j=>{btn.onclick=()=>zoom(btn,files,name,j)});
  carousel(figure,files.length,show);
 }
 ['Curte','Parter','Etaj 1','Mansardă'].forEach((name,i)=>preview('.drawings',imagini.schite[i],name,[
  'Teren de 310 m² și terasă de 16 m².',
  'Living și loc de luat masa de 28,6 m², cu acces la terasă.',
  'Trei dormitoare, două băi, dressing și balcon de 6,6 m².',
  'Spațiu deschis de 61,6 m², cu baie separată.'
 ][i],i));
}

if(panels.length){
 const jump=()=>{const p=panels.find(x=>'#'+x.id===location.hash);if(p)tabs[panels.indexOf(p)].click()};
 window.addEventListener('load',jump);window.addEventListener('hashchange',jump);
}