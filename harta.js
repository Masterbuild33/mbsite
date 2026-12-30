const punctVila = [44.401291, 25.988141];
const fundal = {url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',credit:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'};
const locations = {
  bus: [
    {"text":"Stația Ghidigeni nr. 59","address":"Strada Ghidigeni","coords":[44.401246,26.002627]},
    {"text":"Stația Mărgelelor nr. 5","address":"Strada Mărgelelor","coords":[44.398862,26.003083]},
    {"text":"Cartier Latin · 4448","address":"Prelungirea Ghencea","coords":[44.4077936,25.9902808],"source":"https://www.stb.ro/statii?ST=Cartierul+Latin"},
    {"text":"Cartier Latin · 4086","address":"Prelungirea Ghencea","coords":[44.4084891,25.992786],"source":"https://www.stb.ro/statii?ST=Cartierul+Latin"}
  ],
  bench: [
    {"text":"Zonă verde","address":"Zona Mărăcineni – Ghidigeni","coords":[44.396313,25.993127]},
    {"coords":[44.40533915251394,25.990457384168383],"text":"Loc de joacă 1"},
    {"coords":[44.40537474410236,25.993192460389754],"text":"Loc de joacă 2"},
    {"coords":[44.40372791819595,25.992828506715973],"text":"Loc de joacă 3"},
    {"text":"Parcul cu Tei","address":"Prelungirea Ghencea 45–53 bis","coords":[44.40597,25.99024],"source":"https://www.bilete.online/atractie/parcul-cu-tei-bragadiru"}
  ],
  shop: [
    {"coords":[44.40790376953433,25.983074762944803],"text":"Sinsay"},
    {"text":"Pepco","address":"Prelungirea Ghencea 350–356","coords":[44.408,25.98251],"source":"https://pepco.ro/shop/pepco-bucuresti-ghencea-prelungire-350-356?id=41b86457-0fb4-4f23-82aa-ad6d359283b1"},
    {"text":"dm","address":"Prelungirea Ghencea 47–49","coords":[44.407,25.9901],"source":"https://www.dm.ro/store/r0a1/bragadiru/strada-prelungirea-ghencea-47-49"}
  ],
  cart: [
    {"text":"Lidl Mărțișor","address":"Strada Mărțișor 8–12","coords":[44.401319,26.000873]},
    {"text":"Profi Mărgelelor","address":"Strada Mărgelelor","coords":[44.398264,26.003196]},
    {"coords":[44.40700262688716,25.987824543423176],"text":"Carrefour Express"},
    {"text":"Profi","address":"Prelungirea Ghencea 47–49","coords":[44.407115,25.989894],"source":"https://am-gasit.ro/profi-prelungirea-ghencea-47-49-bragadiru-061701/"},
    {"text":"Mega Image Cartier Latin","address":"Prelungirea Ghencea 53 bis","coords":[44.40722,25.9895],"source":"https://www.mega-image.ro/storedetails/mega-image-cartier-latin"},
    {"text":"Shop&Go","address":"Prelungirea Ghencea 45, bl. F1","coords":[44.405,25.98996],"source":"https://www.mega-image.ro/storedetails/shop-and-go-prelungirea-ghencea-45"},
    {"text":"PENNY","address":"Prelungirea Ghencea 39–41","coords":[44.40703,25.99106],"source":"https://www.waze.com/ro/live-map/directions/penny-prelungirea-ghencea-39-41-bragadiru?to=place.w.17039804.170332505.18333784"},
    {"text":"Mega Image Ghencea 350","address":"Prelungirea Ghencea 350","coords":[44.40809,25.9828],"source":"https://ecoatlas.ro/harta/bucuresti/sector-6/mega-image-osm-w1182298176"}
  ],
  gym: [
    {"text":"Nr1 Fitness Ghencea","address":"Prelungirea Ghencea 350–356","coords":[44.408009,25.983153],"source":"https://bucuresti.cylex.ro/firma/nr1%2Bfitness%2Bghencea%2B24%2F7-1388376.html"},
    {"text":"Alpha Gym Club","address":"Prelungirea Ghencea 47","coords":[44.406544,25.990219],"source":"https://wellhub.com/ro-ro/search/partners/alpha-gym-club/"},
    {"text":"Kempo Factory","address":"Prelungirea Ghencea bl. F4","coords":[44.405503,25.990164],"source":"https://studiomaps.app/studio/kempo-factory-by-mihai-radu"}
  ],
  food: [
    {"coords":[44.407374327352436,25.99004304113524],"text":"Trattoria al Forno"},
    {"coords":[44.411155469184564,26.01239578281126],"text":"Reve Mariage"},
    {"text":"Mr Red Mexicanos","address":"Cartier Latin, Prelungirea Ghencea","coords":[44.407274,25.988947],"source":"https://www.restaurants10.com/RO/Bragadiru/242768679817291/Mr-Red-Mexicanos"},
    {"text":"Red Wok","address":"Prelungirea Ghencea 45, bl. F1","coords":[44.405381,25.989756],"source":"https://www.redwok.ro/online-ordering"},
    {"text":"La Reina Pizza","address":"Strada Verii 15","coords":[44.400289,25.991554],"source":"https://www.lareinapizza.ro/contact"}
  ],
  cupcake: [
    {"text":"Simigeria LUCA","address":"Prelungirea Ghencea 47–49","coords":[44.40738,25.99001]},
    {"coords":[44.409323459982,25.998425645972397],"text":"EM sweets"},
    {"text":"Cofetăria Aroma","address":"Prelungirea Ghencea 61","coords":[44.407293,25.987341],"source":"https://cofetariaaroma.ro/"},
    {"text":"Bob și Soare","address":"Prelungirea Ghencea 47–49, bl. F5","coords":[44.406643,25.990005],"source":"https://www.findglocal.com/RO/Bucharest/461255684287893/Bob-si-Soare---Brutarie-cu-Mestesug"}
  ],
  cafea: [
    {"text":"5 to go Cartier Latin","address":"Prelungirea Ghencea 45B","coords":[44.405558,25.990519],"source":"https://www.restaurants10.com/RO/Bragadiru/118850261207018/5-to-go-Cartierul-Latin"},
    {"text":"5 to go Ghencea 350B","address":"Prelungirea Ghencea 350B","coords":[44.408066,25.982895],"source":"https://easyreserv.io/ro/cafenea/5-to-go-prelungirea-ghencea-bucuresti-a994b1c1-f5df-4a80-9d6d-1d9ae7c4a389"}
  ],
  flower: [
    {"text":"Florăria Latina","address":"Prelungirea Ghencea 47–51","coords":[44.407301,25.989747],"source":"https://kompas.ro/afaceri/bragadiru/florarii/floraria-latina"}
  ],
  pharmacy: [
    {"text":"Farmacia Salud","address":"Prelungirea Ghencea 45–53","coords":[44.40719,25.98929],"source":"https://deschis.ro/bucuresti/farmacia-salud-220026"}
  ],
  pet: [
    {"text":"DayVet · clinică veterinară","address":"Prelungirea Ghencea 35D","coords":[44.40806,25.99186],"source":"https://dayvet.ro/contact/"},
    {"text":"Zen Pet Club · hotel pentru animale","address":"Strada Toamnei 18","coords":[44.39997,25.98917],"source":"https://zenpetclub.ro/"}
  ],
  casa: punctVila
};

// Loaded only when the map approaches the viewport.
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
  vector=L.maplibreGL({style,pixelRatio:Math.min(devicePixelRatio,matchMedia('(pointer:coarse)').matches?2:2.5),padding:.12});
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
