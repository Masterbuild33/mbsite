const punctVila = [44.401291, 25.988141];
const fundal = {url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',credit:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'};
const locations = {
  bus: [
    {"text":"Stația Ghidigeni nr. 59","address":"Strada Ghidigeni","coords":[44.401246,26.002627]},
    {"text":"Stația Mărgelelor nr. 5","address":"Strada Mărgelelor","coords":[44.398862,26.003083]},
    {"text":"Cartierul Latin · 4448","address":"Prelungirea Ghencea","coords":[44.4077936,25.9902808],"source":"https://www.stb.ro/statii?ST=Cartierul+Latin"},
    {"text":"Cartierul Latin · 4086","address":"Prelungirea Ghencea","coords":[44.4084891,25.992786],"source":"https://www.stb.ro/statii?ST=Cartierul+Latin"}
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
    {"text":"Mr Red Mexicanos","address":"Cartierul Latin, Prelungirea Ghencea","coords":[44.407274,25.988947],"source":"https://www.restaurants10.com/RO/Bragadiru/242768679817291/Mr-Red-Mexicanos"},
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
    {"text":"5 to go Cartierul Latin","address":"Prelungirea Ghencea 45B","coords":[44.405558,25.990519],"source":"https://www.restaurants10.com/RO/Bragadiru/118850261207018/5-to-go-Cartierul-Latin"},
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
