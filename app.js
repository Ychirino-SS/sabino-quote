const IMG=window.SS_IMG;
let renderAdmin=()=>{};
const cuse=n=>new Promise(res=>{let k=0;const go=()=>{const c=window.claude;if(c&&c.use)return c.use(n).then(res,()=>res(null));if(++k>30)return res(null);setTimeout(go,100)};go()});
const RETURNING=['b847279913239db69dd443e6ca82a7bf7b33e6011612389951fad767a623746b'];
const DEFRT={rates:{onboarding:35,development:55,vitality:45,alignment:65,offboarding:35,governance:65},bundle:{1:0,2:3,3:5,4:7,5:8,6:10},hours:{20:0,32:5,80:12},term:{'0-6':0,'7-12':5,'13-24':10,'25+':15},adv:80,tax:6};
const DEFSM={base:{20:1500,32:2000,80:4000},bands:[{max:10,rate:100},{max:20,rate:75},{max:50,rate:50}],w:{governance:25,alignment:20,development:17,vitality:13,onboarding:12.5,offboarding:12.5},mult:{20:0.75,32:1,80:1.5},rev:6};
const DEFCO={consultant:'Yavis Chirino',kvk:'15996',email:'ychirino@sabinosolutions.info',bank:'Account holder: Jayda Ventures B.V. | Bank: RBC Royal Bank N.V., Kaya Korona 15, Kralendijk, Bonaire | Account number: 8400000900072597 | SWIFT/BIC: RBTTBQBN',notice:14,payDay:20,advDays:10};
const DEFCFG={co:DEFCO,basic:30,standard:75,pro:150,extra:20,diag:25,disc:33.333,wa:'5997964654',valid:14,qdMin:3,qdPct:0,rt:DEFRT,sm:DEFSM};let CFG={...DEFCFG};
const mergeCfg=d=>{const r=d.rt||{};const m=d.sm||{};const mb=typeof m.base==='number'?{20:m.base,32:m.base,80:m.base}:(m.base||{});return{...DEFCFG,...d,co:{...DEFCO,...(d.co||{})},sm:{...DEFSM,...m,base:{...DEFSM.base,...mb},bands:Array.isArray(m.bands)&&m.bands.length?m.bands:DEFSM.bands,w:{...DEFSM.w,...(m.w||{})},mult:{...DEFSM.mult,...(m.mult||{})}},rt:{...DEFRT,...r,rates:{...DEFRT.rates,...(r.rates||{})},bundle:{...DEFRT.bundle,...(r.bundle||{})},hours:{...DEFRT.hours,...(r.hours||{})},term:{...DEFRT.term,...(r.term||{})}}}};
const AREAS=[['onboarding','O','#1D5B8C',{en:'Getting new hires oriented, equipped and productive from day one.',nl:'Nieuwe medewerkers vanaf dag één goed op weg helpen.',pap:'Yuda trahadónan nobo kuminsá bon for di promé dia.'}],['development','D','#5B4B9E',{en:'Building skills and career paths.',nl:'Vaardigheden en loopbaanpaden ontwikkelen.',pap:'Desaroyá abilidat i karera.'}],['vitality','V','#C4432B',{en:'Keeping people engaged, well and less likely to leave.',nl:'Medewerkers betrokken, gezond en aan boord houden.',pap:'Tene hende komprometé, salú i keda.'}],['alignment','A','#2FA8A0',{en:'Making structure, roles, goals and pay fit together.',nl:'Structuur, rollen, doelen en beloning op één lijn.',pap:'Struktura, ròl, meta i pago ta kuadra huntu.'}],['offboarding','(O)','#5C6B7A',{en:'Handling exits cleanly and respectfully.',nl:'Vertrek zorgvuldig en respectvol afhandelen.',pap:'Maneha salida ku kuido i respet.'}],['governance','','#8A5A2B',{en:'Compliance, policy and employee relations underneath it all.',nl:'Compliance, beleid en arbeidsverhoudingen als basis.',pap:'Kumplimentu, maneho i relashon laboral komo fundeshi.'}]];
const ANAME={onboarding:'Onboarding',development:'Development',vitality:'Vitality',alignment:'Alignment',offboarding:'Offboarding',governance:'Governance'};
const TERMS=['0-6','7-12','13-24','25+'];const HRS=[20,32,80];
const round5=n=>Math.round(n/5)*5;
const termOf=m=>m<=6?'0-6':m<=12?'7-12':m<=24?'13-24':'25+';
const smTop=()=>{const b=CFG.sm.bands;return b[b.length-1].max};
const smBand=emp=>CFG.sm.bands.find(b=>emp<=b.max);
function smPrice(hours,term,emp,C){C=C||CFG;const M=C.sm;const band=M.bands.find(b=>emp<=b.max);if(!band)return null;return round5(((+M.base[hours]||0)+band.max*band.rate)*(1-(+C.rt.term[term]||0)/100))}
const ALLA=()=>AREAS.map(a=>a[0]);
function retPrice(areas,hours,term,emp,mode){if(!(emp>0))return null;if(mode==='full'){const b=smBand(emp);return b?{price:smPrice(hours,term,emp),model:'band',band:b}:{price:rtPrice(ALLA(),hours,term),model:'hourly'}}if(!areas.length)return null;return{price:rtPrice(areas,hours,term),model:'hourly'}}
function rtPrice(areas,hours,term){const R=CFG.rt;const sum=areas.reduce((a,id)=>a+(+R.rates[id]||0),0);const rate=sum*(1-(+R.bundle[areas.length]||0)/100);return round5(rate*hours*(1-(+R.hours[hours]||0)/100)*(1-(+R.term[term]||0)/100))}
const DEFCATS=[{id:'hr',main:'services',inst:false,n:{en:'HR services',nl:'HR-diensten',pap:'Servisio di HR'}},{id:'tech',main:'services',inst:false,n:{en:'Install & repair',nl:'Installatie & reparatie',pap:'Instalashon i drecha'}},{id:'cam',main:'products',inst:true,n:{en:'Security cameras',nl:'Beveiligingscamera’s',pap:'Kamera di seguridat'}},{id:'home',main:'products',inst:true,n:{en:'Smart home',nl:'Smart home',pap:'Smart home'}},{id:'prod',main:'products',inst:false,n:{en:'Productivity',nl:'Productiviteit',pap:'Produktividat'}}];
let CATS=DEFCATS.map(c=>({...c}));
const MAINS={services:{en:'Services',nl:'Diensten',pap:'Servisio'},products:{en:'Products',nl:'Producten',pap:'Produkto'}};
const catOf=id=>CATS.find(c=>c.id===id);
const cn=(c,l)=>c?(c.n[l||'en']||c.n.en||c.id):'';
const DEFP=[
{id:'wyzeog',c:'cam',img:'cam0',n:'Wyze OG Camera',p:65,o:80,d:{en:'Wi-Fi camera with spotlight and local recording',nl:'Wifi-camera met spotlight en lokale opslag',pap:'Kamera wifi ku lus i grabashon lokal'}},
{id:'ring',c:'cam',img:'cam1',n:'Ring Doorbell 2024',p:150,o:175,d:{en:'Battery video doorbell, head-to-toe view',nl:'Videodeurbel op batterij, beeld van top tot teen',pap:'Bèl di porta ku video, ta bai riba bateria'}},
{id:'anran',c:'cam',img:'cam2',n:'Anran Solar Security Camera',p:140,so:1,d:{en:'Outdoor camera with solar charging',nl:'Buitencamera met zonnepaneel',pap:'Kamera pafó ku panel solar'}},
{id:'wyzev3',c:'cam',img:'cam3',n:'Wyze V3 Camera',p:65,o:80,d:{en:'Wi-Fi camera with local storage',nl:'Wifi-camera met lokale opslag',pap:'Kamera wifi ku warda lokal'}},
{id:'sd',c:'cam',img:'cam4',n:'SanDisk 128GB microSD',p:30,so:1,d:{en:'Storage card for camera recordings',nl:'Geheugenkaart voor camera-opnames',pap:'Karchi di memoria pa grabashon'}},
{id:'bulb',c:'home',img:'home0',n:'Amazon Basics A19 smart light',p:40,so:1,d:{en:'Multicolour smart LED bulb',nl:'Slimme LED-lamp in vele kleuren',pap:'Bombiya LED inteligente ku hopi koló'}},
{id:'pop',c:'home',img:'home1',n:'Echo Pop',p:65,o:85,d:{en:'Compact smart speaker with Alexa',nl:'Compacte slimme speaker met Alexa',pap:'Speaker chikí inteligente ku Alexa'}},
{id:'dot',c:'home',img:'home2',n:'Echo Dot',p:80,o:100,d:{en:'Smart speaker with Alexa, bigger sound',nl:'Slimme speaker met Alexa, voller geluid',pap:'Speaker inteligente ku Alexa, zonido mas grandi'}},
{id:'river3',c:'prod',img:'prod0',n:'EcoFlow River 3',p:500,so:1,d:{en:'245 W portable power station',nl:'Draagbare powerstation, 245 W',pap:'Bateria portabel di 245 W'}},
{id:'mon156',c:'prod',img:'prod1',n:'Ingnok 15.6" Portable Monitor',p:120,o:150,d:{en:'Full HD portable monitor, HDMI/USB-C',nl:'Draagbare Full HD-monitor, HDMI/USB-C',pap:'Monitor portabel Full HD, HDMI/USB-C'}},
{id:'mon185',c:'prod',img:'prod2',n:'Ingnok 18.5" Portable Monitor',p:250,o:300,d:{en:'Larger portable screen for more workspace',nl:'Groter draagbaar scherm, meer werkruimte',pap:'Pantaya portabel mas grandi'}},
{id:'cvco',c:'hr',img:'hr0',n:{en:'Co-create your CV',nl:'Samen je cv maken',pap:'Traha bo CV huntu'},p:50,d:{en:'We build your CV with you, start to finish',nl:'We maken je cv samen, van begin tot eind',pap:'Nos ta traha bo CV huntu ku bo'}},
{id:'cvrev',c:'hr',img:'hr1',n:{en:'CV review',nl:'Cv-check',pap:'Revishon di CV'},p:20,d:{en:'Expert feedback before you apply',nl:'Deskundige feedback voor je solliciteert',pap:'Feedback di eksperto promé ku bo aplika'}},
{id:'hrc',c:'hr',img:'hr2',n:{en:'HR consultancy',nl:'HR-advies',pap:'Konsultoria di HR'},p:75,d:{en:'Help with an HR challenge in your organisation',nl:'Hulp bij een HR-vraagstuk in je organisatie',pap:'Yudansa ku un reto di HR den bo organisashon'}}];
const T={
en:{rtMonths:'Contract length (months)',monthsW:'months',rtTermBand:'{d}% contract discount (band {b} months)',pos:'Your position (for the agreement)',org:'Organisation name (for the agreement)',agrTitle:'Additional terms',rtSmallNote:'For organisations up to {n} employees we offer the full stack. Need just one or a few areas? Book them by the hour instead.',rtGoHrc:'Book HR consultancy by the hour',rtFull:'Full stack package',rtFullD:'All six RODVA(O) areas, priced on your company size.',rtPick:'Individual areas',rtPickD:'Only the areas you choose, priced on hours per area.',rtIncl:'Included:',rtFullLine:'Full stack (all RODVA(O) areas)',rtEmp:'How many employees do you have?',rtEmpNote:'Count everyone on the payroll, part-timers included, on-call staff excluded.',rtBandL:'Billed as up to {n} employees',rtHourlyL:'More than {n} employees: priced on hours per area',rtEmpNeed:'Enter your number of employees to see the price.',emps:'employees',rtRev:'The fee is based on your number of employees at signing and is reviewed every {rev} months.',hrcSum:'See the RODVA(O) services',perHour:'per hour',hrs:'h',hrcRt:'Need ongoing support instead? Build a monthly retainer',hrcNote:'Choose the services and the hours you need.',rtCard:'HR retainer (RODVA(O))',rtCardD:'Ongoing HR support per month — pick the areas you need.',rtOpen:'Build your retainer',rtH:'Build your HR retainer',rtAreas:'Which areas do you need?',rtInt:'How intensive?',rtIntO:['Low — about 1 half-day a week (16–20 h/month)','Normal — about 2 half-days a week (24–32 h/month)','Intense — 3+ half-days a week (up to 80 h/month)'],rtTerm:'Contract length',rtTermO:['0–6 months','7–12 months','13–24 months','25+ months'],rtMonth:'per month',rtAdd:'Add to quote',rtUpd:'Update quote',rtRem:'Remove retainer',rtLine:'HR retainer',rtTerms:['Retainer fee per month, excl. {tax}% ABB. Intensity is a planning estimate, not a fixed hour count.','Advisory work (strategy, restructuring, CLA) is billed separately at {adv}/hour. Recruitment is priced per search.'],monthly:'Monthly',rtMin:'Pick at least one area.',h1:'What can we do for you?',lead:'Find the right service: HR support, or installation and repair. Add products if you need them. You get a quote right away and continue with us on WhatsApp.',tabP:'Describe your problem',tabPs:'We suggest the right service',tabB:'Browse the catalogue',tabBs:'Services, plus products as add-ons',probH:'What’s going on?',probPh:'For example: we have 15 employees and need help with contracts and HR policies',analyze:'Find the right service',thinking:'Reading your problem…',aiNote:'Suggested for you:',techH:'Two quick questions',q1:'Where is the work?',q2:'How big is the job?',q1o:['App or settings only, or within reach from the ground','A ladder is needed, up to 3.5 m','Higher than 3.5 m, roof or hard to reach'],q2o:['One device, no drilling','One or two devices, with drilling or cables','Three or more devices, or a full system'],cvH:'Do you already have a CV?',cvo:['Yes, I want it checked','No, help me make one'],detH:'Your details',name:'Your name',phone:'Your WhatsApp number',bought:'Was the equipment bought from Sabino Solutions?',bo:['Yes','No','Not sure'],welcome:'Welcome back! Your {disc} loyalty discount on labour is applied.',quote:'Quote',total:'Total',from:'from',pdf:'Download quote (PDF)',wa:'Continue on WhatsApp',empty:'Your quote fills in as you choose.',add:'Add',sold:'Sold out',tier:{basic:'Basic service',standard:'Standard service',pro:'Pro service'},tierD:{basic:'Ground level or app work',standard:'Ladder work up to 3.5 m',pro:'With helper, above 3.5 m or large jobs'},incl:'1.5 h included',diag:'Check of equipment not bought from us',disc:'Loyalty discount ({disc} of labour)',need:'answer 2 questions',terms:['Every service includes 1.5 hours. Extra time is {extra} per 30 minutes, without discount.','Materials (brackets, cable, anchors) are charged separately.','The {diag} check is deducted if you go ahead with the repair.','Pro jobs: final price confirmed after inspection.','Prices in USD. Valid for {valid} days.'],unsure:'If the equipment was not bought from us, a {diag} check may apply.',pdfOk:'Quote saved.',pdfNo:'Download isn’t available here. Use WhatsApp — the full quote is in the message.',fill:'Add your name and WhatsApp number first.',foot:'Sabino Solutions · Bonaire · Part of Jayda Ventures B.V.',ownH:'Owner tools',ownP:'Generate a code for a returning customer’s number. Send the code to Claude to add them to the discount list.',ownBtn:'Make code',waHi:'Hi Sabino Solutions! I’d like to continue with this quote:',noAi:'Matched with our quick check.',other:'We couldn’t place this exactly. Pick the closest option below or ask us on WhatsApp.',techOn:'Installation or repair needed',addInstall:'Add installation for these products',prodLine:'Products'},
nl:{rtMonths:'Looptijd (maanden)',monthsW:'maanden',rtTermBand:'{d}% looptijdkorting (staffel {b} maanden)',pos:'Je functie (voor de overeenkomst)',org:'Naam organisatie (voor de overeenkomst)',agrTitle:'Aanvullende voorwaarden',rtSmallNote:'Voor organisaties tot {n} medewerkers bieden we het full-stack pakket. Heb je maar één of een paar gebieden nodig? Boek ze dan per uur.',rtGoHrc:'Boek HR-advies per uur',rtFull:'Full-stack pakket',rtFullD:'Alle zes RODVA(O)-gebieden, geprijsd op de grootte van je organisatie.',rtPick:'Losse gebieden',rtPickD:'Alleen de gebieden die je kiest, geprijsd op uren per gebied.',rtIncl:'Inbegrepen:',rtFullLine:'Full stack (alle RODVA(O)-gebieden)',rtEmp:'Hoeveel medewerkers heb je?',rtEmpNote:'Tel iedereen op de loonlijst, inclusief parttimers, exclusief oproepkrachten.',rtBandL:'Gefactureerd als tot {n} medewerkers',rtHourlyL:'Meer dan {n} medewerkers: prijs op basis van uren per gebied',rtEmpNeed:'Vul je aantal medewerkers in om de prijs te zien.',emps:'medewerkers',rtRev:'Het tarief is gebaseerd op het aantal medewerkers bij ondertekening en wordt elke {rev} maanden herzien.',hrcSum:'Bekijk de RODVA(O)-diensten',perHour:'per uur',hrs:'u',hrcRt:'Liever doorlopende ondersteuning? Stel een maandelijkse retainer samen',hrcNote:'Kies de diensten en het aantal uren dat je nodig hebt.',rtCard:'HR-retainer (RODVA(O))',rtCardD:'Doorlopende HR-ondersteuning per maand — kies de gebieden die je nodig hebt.',rtOpen:'Stel je retainer samen',rtH:'Stel je HR-retainer samen',rtAreas:'Welke gebieden heb je nodig?',rtInt:'Hoe intensief?',rtIntO:['Laag — ongeveer 1 dagdeel per week (16–20 u/maand)','Normaal — ongeveer 2 dagdelen per week (24–32 u/maand)','Intensief — 3+ dagdelen per week (tot 80 u/maand)'],rtTerm:'Looptijd',rtTermO:['0–6 maanden','7–12 maanden','13–24 maanden','25+ maanden'],rtMonth:'per maand',rtAdd:'Toevoegen aan offerte',rtUpd:'Offerte bijwerken',rtRem:'Retainer verwijderen',rtLine:'HR-retainer',rtTerms:['Retainer per maand, excl. {tax}% ABB. Intensiteit is een planningsinschatting, geen vast aantal uren.','Advieswerk (strategie, reorganisatie, cao) wordt apart gefactureerd tegen {adv}/uur. Werving wordt per zoekopdracht geprijsd.'],monthly:'Per maand',rtMin:'Kies minstens één gebied.',h1:'Wat kunnen we voor je doen?',lead:'Vind de juiste dienst: HR-ondersteuning, of installatie en reparatie. Voeg producten toe als je ze nodig hebt. Je krijgt direct een offerte en gaat verder met ons via WhatsApp.',tabP:'Beschrijf je probleem',tabPs:'Wij stellen de juiste dienst voor',tabB:'Bekijk de catalogus',tabBs:'Diensten, met producten als aanvulling',probH:'Wat is er aan de hand?',probPh:'Bijvoorbeeld: we hebben 15 medewerkers en zoeken hulp met contracten en HR-beleid',analyze:'Vind de juiste dienst',thinking:'We lezen je probleem…',aiNote:'Voor jou voorgesteld:',techH:'Twee korte vragen',q1:'Waar is het werk?',q2:'Hoe groot is de klus?',q1o:['Alleen app of instellingen, of bereikbaar vanaf de grond','Ladder nodig, tot 3,5 m','Hoger dan 3,5 m, op het dak of moeilijk bereikbaar'],q2o:['Eén apparaat, niet boren','Eén of twee apparaten, met boren of kabels','Drie of meer apparaten, of een heel systeem'],cvH:'Heb je al een cv?',cvo:['Ja, ik wil het laten checken','Nee, help me er een te maken'],detH:'Je gegevens',name:'Je naam',phone:'Je WhatsApp-nummer',bought:'Is de apparatuur gekocht bij Sabino Solutions?',bo:['Ja','Nee','Weet ik niet'],welcome:'Welkom terug! Je loyaliteitskorting van {disc} op arbeid is toegepast.',quote:'Offerte',total:'Totaal',from:'vanaf',pdf:'Download offerte (PDF)',wa:'Verder via WhatsApp',empty:'Je offerte vult zich terwijl je kiest.',add:'Toevoegen',sold:'Uitverkocht',tier:{basic:'Basic service',standard:'Standaard service',pro:'Pro service'},tierD:{basic:'Op grondniveau of in de app',standard:'Werk met ladder tot 3,5 m',pro:'Met helper, boven 3,5 m of grote klussen'},incl:'1,5 uur inbegrepen',diag:'Controle apparatuur niet bij ons gekocht',disc:'Loyaliteitskorting ({disc} van arbeid)',need:'beantwoord 2 vragen',terms:['Elke dienst is inclusief 1,5 uur. Extra tijd is {extra} per 30 minuten, zonder korting.','Materialen (beugels, kabel, pluggen) worden apart gerekend.','De controle van {diag} wordt verrekend als je doorgaat met de reparatie.','Pro-klussen: eindprijs na inspectie.','Prijzen in USD. {valid} dagen geldig.'],unsure:'Is de apparatuur niet bij ons gekocht, dan kan een controle van {diag} gelden.',pdfOk:'Offerte opgeslagen.',pdfNo:'Downloaden kan hier niet. Gebruik WhatsApp — de volledige offerte staat in het bericht.',fill:'Vul eerst je naam en WhatsApp-nummer in.',foot:'Sabino Solutions · Bonaire · Onderdeel van Jayda Ventures B.V.',ownH:'Eigenaar',ownP:'Maak een code voor het nummer van een vaste klant. Stuur de code naar Claude om de klant aan de kortingslijst toe te voegen.',ownBtn:'Maak code',waHi:'Hallo Sabino Solutions! Ik wil graag verder met deze offerte:',noAi:'Gekoppeld met onze snelle check.',other:'We konden dit niet precies plaatsen. Kies de beste optie hieronder of vraag het ons via WhatsApp.',techOn:'Installatie of reparatie nodig',addInstall:'Installatie toevoegen voor deze producten',prodLine:'Producten'},
pap:{rtMonths:'Durashon di kontrakt (luna)',monthsW:'luna',rtTermBand:'{d}% deskuento pa durashon (grupo {b} luna)',pos:'Bo funshon (pa e akuerdo)',org:'Nòmber di organisashon (pa e akuerdo)',agrTitle:'Kondishonnan adishonal',rtSmallNote:'Pa organisashon te {n} empleado nos ta ofresé e pakete kompleto. Bo mester solamente un òf algun área? Reservá nan pa ora.',rtGoHrc:'Reservá konsultoria di HR pa ora',rtFull:'Pakete kompleto',rtFullD:'Tur seis área di RODVA(O), ku preis segun tamaño di bo organisashon.',rtPick:'Área individual',rtPickD:'Solamente e áreanan ku bo skohe, ku preis segun ora pa área.',rtIncl:'Inkluí:',rtFullLine:'Pakete kompleto (tur área di RODVA(O))',rtEmp:'Kuantu empleado bo tin?',rtEmpNote:'Konta tur hende riba e lista di pago, inkluso esnan part-time, ekskluí esnan riba yamada.',rtBandL:'Fakturá komo te {n} empleado',rtHourlyL:'Mas ku {n} empleado: preis segun ora pa área',rtEmpNeed:'Yena bo kantidat di empleado pa mira e preis.',emps:'empleado',rtRev:'E tarifa ta basá riba e kantidat di empleado na momentu di firma i ta wòrdu revisá kada {rev} luna.',hrcSum:'Wak e servisionan RODVA(O)',perHour:'pa ora',hrs:'ora',hrcRt:'Bo ke sosten kontinuo? Kompone un retainer mensual',hrcNote:'Skohe e servisionan i kuantu ora bo mester.',rtCard:'Retainer di HR (RODVA(O))',rtCardD:'Sosten di HR kontinuo pa luna — skohe e áreanan ku bo mester.',rtOpen:'Kompone bo retainer',rtH:'Kompone bo retainer di HR',rtAreas:'Kua área bo mester?',rtInt:'Kon intensivo?',rtIntO:['Abou — mas o ménos 1 mei dia pa siman (16–20 ora/luna)','Normal — mas o ménos 2 mei dia pa siman (24–32 ora/luna)','Intensivo — 3+ mei dia pa siman (te 80 ora/luna)'],rtTerm:'Durashon di kontrakt',rtTermO:['0–6 luna','7–12 luna','13–24 luna','25+ luna'],rtMonth:'pa luna',rtAdd:'Agregá na oferta',rtUpd:'Aktualisá oferta',rtRem:'Kita retainer',rtLine:'Retainer di HR',rtTerms:['Retainer pa luna, sin {tax}% ABB. Intensidat ta un estimashon, no un kantidat fiho di ora.','Trabou di konseho (estrategia, reorganisashon, CAO) ta wòrdu fakturá apart na {adv}/ora. Rekrutamentu tin preis pa búsketa.'],monthly:'Pa luna',rtMin:'Skohe por lo ménos un área.',h1:'Kiko nos por hasi pa bo?',lead:'Haña e servisio korekto: sosten di HR, òf instalashon i drechamentu. Agregá produkto si bo mester nan. Bo ta haña un oferta mesora i bo por sigui ku nos via WhatsApp.',tabP:'Deskribí bo problema',tabPs:'Nos ta sugerí e servisio korekto',tabB:'Wak e katálogo',tabBs:'Servisio, ku produkto komo adishon',probH:'Kiko ta pasando?',probPh:'Por ehèmpel: nos tin 15 empleado i nos mester yudansa ku kontrakt i maneho di HR',analyze:'Buska e servisio korekto',thinking:'Nos ta lesa bo problema…',aiNote:'Sugerensia pa bo:',techH:'Dos pregunta kòrtiku',q1:'Unda e trabou ta?',q2:'Kon grandi e trabou ta?',q1o:['Solamente den e app òf e setting, òf bo por yega for di abou','Mester di trapi, te ku 3.5 m','Mas haltu ku 3.5 m, riba dak òf difísil pa yega'],q2o:['Un aparato, sin boor','Un òf dos aparato, ku boor òf kabel','Tres aparato òf mas, òf un sistema kompleto'],cvH:'Bo tin un CV kaba?',cvo:['Si, mi ke pa nan kontrolé','No, yuda mi traha un'],detH:'Bo datonan',name:'Bo nòmber',phone:'Bo number di WhatsApp',bought:'Bo a kumpra e ekipo serka Sabino Solutions?',bo:['Si','No','Mi no sa'],welcome:'Bon biní bèk! Bo deskuento di {disc} riba trabou ta apliká.',quote:'Oferta',total:'Total',from:'for di',pdf:'Download oferta (PDF)',wa:'Sigui riba WhatsApp',empty:'Bo oferta ta yena miéntras bo ta skohe.',add:'Agregá',sold:'Agotá',tier:{basic:'Servisio Basic',standard:'Servisio Standard',pro:'Servisio Pro'},tierD:{basic:'Na abou òf den e app',standard:'Trabou ku trapi te 3.5 m',pro:'Ku yudante, mas haltu ku 3.5 m òf trabou grandi'},incl:'1.5 ora inkluí',diag:'Chèk di ekipo no kumprá serka nos',disc:'Deskuento di lealtat ({disc} di trabou)',need:'kontestá 2 pregunta',terms:['Kada servisio ta inkluí 1.5 ora. Tempu ekstra ta {extra} pa kada 30 minüt, sin deskuento.','Material (soporte, kabel, plug) ta wòrdu kobrá apart.','E chèk di {diag} ta wòrdu deskontá si bo sigui ku e drechamentu.','Trabou Pro: preis final despues di inspekshon.','Preis na USD. Válido pa {valid} dia.'],unsure:'Si bo no a kumpra e ekipo serka nos, un chèk di {diag} por aplika.',pdfOk:'Oferta wardá.',pdfNo:'Download no ta funshoná aki. Usa WhatsApp — henter e oferta ta den e mensahe.',fill:'Yena bo nòmber i number di WhatsApp promé.',foot:'Sabino Solutions · Boneiru · Parti di Jayda Ventures B.V.',ownH:'Doño',ownP:'Traha un kòdigo pa e number di un kliente fiel. Manda e kòdigo pa Claude pa agregá e kliente na e lista di deskuento.',ownBtn:'Traha kòdigo',waHi:'Bon dia Sabino Solutions! Mi ke sigui ku e oferta aki:',noAi:'Konektá ku nos chèk rápido.',other:'Nos no por a ubiká esaki eksaktamente. Skohe e opshon mas serka abou òf puntra nos via WhatsApp.',techOn:'Mester di instalashon òf drechamentu',addInstall:'Agregá instalashon pa e produktonan aki',prodLine:'Produkto'}};
const norm=p=>({...p,n:typeof p.n==='string'?{en:p.n}:(p.n||{en:String(p.id||'')}),d:p.d||{}});
let P=DEFP.map(norm);
const S={hrcOpen:false,rtOpen:false,rt:{areas:['governance'],hours:32,term:'7-12',added:false,emp:null,mode:'full',months:12},lang:'en',mode:null,main:'services',cat:'hr',cart:{},tech:false,techKind:null,q1:null,q2:null,cv:null,ai:null,bought:null,name:'',phone:'',ret:false,addInst:false,instN:null,lastAdd:null};
try{const l=localStorage.getItem('ss_lang');if(T[l])S.lang=l}catch(e){}
const qno='SQ-'+new Date().toISOString().slice(2,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const discTxt=()=>Math.abs(CFG.disc-33.333)<.1?'1/3':Math.round(CFG.disc)+'%';
const fill=v=>typeof v==='string'?v.replace(/\{extra\}/g,usd(+CFG.extra)).replace(/\{diag\}/g,usd(+CFG.diag)).replace(/\{disc\}/g,discTxt()).replace(/\{valid\}/g,CFG.valid).replace(/\{tax\}/g,CFG.rt.tax).replace(/\{adv\}/g,usd(+CFG.rt.adv)).replace(/\{rev\}/g,CFG.sm.rev):Array.isArray(v)?v.map(fill):v;
const t=k=>fill(T[S.lang][k]);
const nm=p=>p.n[S.lang]||p.n.en||'';const ds=p=>p.d[S.lang]||p.d.en||'';const pic=p=>p.imgData||IMG[p.img]||IMG.hr2;
const usd=n=>'$'+(Math.round(n*100)/100).toLocaleString('en-US',{minimumFractionDigits:n%1?2:0});
const byId=id=>P.find(p=>p.id===id);
$('logo').src=IMG.hr2;
const installable=()=>Object.keys(S.cart).some(id=>catOf(byId(id)?.c)?.inst);
const techActive=()=>S.mode==='problem'?S.tech:(S.addInst&&installable())||S.tech;
function tier(){if(S.q1==null||S.q2==null)return null;return['basic','standard','pro'][Math.max(S.q1,S.q2)]}
function calc(){
 const L=[];let total=0,from=false;
 for(const[id,q]of Object.entries(S.cart)){const[bid,ar]=id.split(':');const p=byId(bid);if(!p)continue;if(ar){L.push({t:nm(p)+' – '+(ANAME[ar]||ar)+' × '+q+' '+t('hrs'),v:p.p*q});total+=p.p*q;continue}L.push({t:nm(p)+(q>1?' × '+q:''),v:p.p*q});total+=p.p*q}
 {const pc=+CFG.qdPct||0;if(pc>0){let u=0,sub=0;for(const[id,q]of Object.entries(S.cart)){const p=byId(id.split(':')[0]);if(p&&catOf(p.c)?.main==='products'){u+=+q;sub+=p.p*q}}
  if(u>=(+CFG.qdMin||3)&&sub>0){const d=Math.round(sub*pc)/100;L.push({t:t2('qdLine').replace('{p}',pc).replace('{n}',+CFG.qdMin||3),v:-d,disc:1});total-=d}}}
 if(techActive()){const tr=tier();
  if(!tr)L.push({t:t('techOn'),v:null,pend:1});
  else{const pr=+CFG[tr];L.push({t:t('tier')[tr]+' · '+t('incl'),v:pr,sub:t('tierD')[tr]+(instOn()?' · '+t2('instOf').replace('{n}',instCount()).replace('{m}',devCount()):'')});total+=pr;if(tr==='pro')from=true;
   if(S.ret){const d=Math.round(pr*CFG.disc/100);L.push({t:t('disc'),v:-d,disc:1});total-=d}}
  if(S.bought===1&&S.techKind!=='install'){L.push({t:t('diag'),v:+CFG.diag});total+=+CFG.diag}}
 let monthly=0;
 const rp=S.rt.added?retPrice(S.rt.areas,S.rt.hours,S.rt.term,S.rt.emp,S.rt.mode):null;if(rp){monthly=rp.price;L.push({t:t('rtLine')+': '+(S.rt.mode==='full'?t('rtFullLine'):S.rt.areas.map(a=>ANAME[a]).join(' + ')),sub:S.rt.emp+' '+t('emps')+(rp.model==='band'?' ('+t('rtBandL').replace('{n}',rp.band.max)+')':'')+' · '+t('rtIntO')[HRS.indexOf(S.rt.hours)].split(' — ')[0]+' · '+S.rt.months+' '+t('monthsW'),v:monthly,monthly:1})}
 return{L,total,from,monthly}}
function rtPriceBox(){const R=S.rt;const rp=retPrice(R.areas,R.hours,R.term,R.emp,R.mode);const ok=!!rp;
 const note=R.mode!=='full'&&!R.areas.length?t('rtMin'):!(R.emp>0)?t('rtEmpNeed'):rp.model==='band'?t('rtBandL').replace('{n}',rp.band.max):R.mode==='pick'?t('rtPickD'):t('rtHourlyL').replace('{n}',smTop());
 const pb=$('rtPr');if(pb)pb.innerHTML=`<b style="font-size:clamp(26px,4vw,34px)">${ok?esc(usd(rp.price)):'—'}</b><span class="note">${ok?esc(t('rtMonth'))+' · ':''}${esc(note)}</span>`;
 const tn=$('rtTermNote');if(tn)tn.textContent=R.months>0?t('rtTermBand').replace('{d}',+CFG.rt.term[R.term]||0).replace('{b}',R.term.replace('-','–')):'';
 const ad=document.querySelector('[data-rtadd]');if(ad)ad.disabled=!ok||!(R.months>0)}
function rtRender(){const sec=$('rtStep');sec.hidden=!S.rtOpen;if(!S.rtOpen)return;const R=S.rt;
 sec.innerHTML=`<h2>${esc(t('rtH'))}</h2><div class="f"><label for="rtEmp">${esc(t('rtEmp'))}</label><input type="number" id="rtEmp" min="1" step="1" inputmode="numeric" value="${R.emp??''}" placeholder="15"><span class="note">${esc(t('rtEmpNote'))}</span></div>
 ${(()=>{const small=!(R.emp>smTop());if(small)R.mode='full';return''})()}<div class="opts" style="margin-bottom:14px">${[['full',t('rtFull'),t('rtFullD')],...(R.emp>smTop()?[['pick',t('rtPick'),t('rtPickD')]]:[])].map(([k,a,b])=>`<button class="opt" data-rtm="${k}" aria-pressed="${R.mode===k}"><span><b>${esc(a)}</b><br><span class="note">${esc(b)}</span></span></button>`).join('')}</div>
 ${R.emp>smTop()?'':`<div class="ai" style="margin:0 0 12px"><span class="note">${esc(t('rtSmallNote').replace('{n}',smTop()))}</span><div class="row" style="margin-top:6px"><button class="btn ghost sm" data-gohrc="1">${esc(t('rtGoHrc'))}</button></div></div>`}
 ${R.mode==='full'?`<p class="note">${esc(t('rtIncl'))} ${AREAS.map(a=>ANAME[a[0]]).join(' · ')}</p>`:`<p class="note">${esc(t('rtAreas'))}</p><div class="opts">${AREAS.map(([id,l,c,b])=>`<button class="opt" data-rta="${id}" aria-pressed="${R.areas.includes(id)}"><i style="background:${c};color:#fff">${l||'G'}</i><span><b>${ANAME[id]}</b><br><span class="note">${esc(b[S.lang])}</span></span></button>`).join('')}</div>`}
 <p class="note" style="margin-top:14px">${esc(t('rtInt'))}</p><div class="opts">${HRS.map((h,i)=>`<button class="opt" data-rth="${h}" aria-pressed="${R.hours===h}"><span>${esc(t('rtIntO')[i])}</span></button>`).join('')}</div>
 <div class="f" style="margin-top:14px"><label for="rtMon">${esc(t('rtMonths'))}</label><input type="number" id="rtMon" min="1" max="120" step="1" inputmode="numeric" value="${R.months??''}"><span class="note" id="rtTermNote"></span></div>
 <div class="ai" id="rtPr" style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap"></div>
 <div class="row"><button class="btn" data-rtadd="1">${esc(R.added?t('rtUpd'):t('rtAdd'))}</button>${R.added?`<button class="btn ghost" data-rtrem="1">${esc(t('rtRem'))}</button>`:''}</div>`;rtPriceBox()}
/* automatic rules: more devices = bigger job */
const DEFSUG={wyzeog:['sd'],wyzev3:['sd'],anran:['sd'],bulb:['pop'],pop:['bulb'],dot:['bulb']},DEFACC=['sd'];
const isAcc=p=>p&&(p.acc!=null?!!p.acc:DEFACC.includes(p.id));
const sugOf=p=>p?(Array.isArray(p.sug)?p.sug:(DEFSUG[p.id]||[])):[];
const devCount=()=>Object.entries(S.cart).reduce((n,[id,q])=>{const p=byId(id.split(':')[0]);return n+(catOf(p?.c)?.inst&&!isAcc(p)?+q||0:0)},0);
const instOn=()=>techActive()&&(S.addInst||S.techKind==='install')&&devCount()>0;
const instCount=()=>{const n=devCount();return S.instN==null?n:Math.max(1,Math.min(S.instN,n))};
function minQ2(){if(!instOn())return 0;const n=instCount();return n>=3?2:n===2?1:0}
function autoRules(){const m=minQ2();if(m&&(S.q2==null||S.q2<m))S.q2=m;if(S.instN!=null&&S.instN>=devCount())S.instN=null}
function render(){autoRules();
 document.documentElement.lang=S.lang==='pap'?'pap':S.lang;
 document.querySelectorAll('[data-t]').forEach(e=>{const v=t(e.dataset.t);if(typeof v==='string')e.textContent=v});
 document.querySelectorAll('.langs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===S.lang));
 $('prob').placeholder=t('probPh');
 $('tabP').setAttribute('aria-pressed',S.mode==='problem');$('tabB').setAttribute('aria-pressed',S.mode==='browse');
 $('probStep').hidden=S.mode!=='problem';$('browseStep').hidden=S.mode!=='browse';
 // catalogue
 if(!catOf(S.cat)||catOf(S.cat).main!==S.main)S.cat=(CATS.find(c=>c.main===S.main)||{}).id;
 $('mains').innerHTML=Object.entries(MAINS).map(([k,v],i)=>`<button class="main" data-main="${k}" aria-pressed="${S.main===k}"><small>${i+1}</small>${esc(v[S.lang])}</button>`).join('');
 $('cats').innerHTML=CATS.filter(c=>c.main===S.main).map(c=>`<button class="chip" data-c="${esc(c.id)}" aria-pressed="${S.cat===c.id}">${esc(cn(c,S.lang))}</button>`).join('');
 if(S.cat==='tech'){
  $('prods').innerHTML=['basic','standard','pro'].map(k=>`<div class="p"><img alt="" src="${IMG.hr2}"><div><h3>${esc(t('tier')[k])}</h3><div class="d">${esc(t('tierD')[k])} · ${esc(t('incl'))}</div><div class="pr">${k==='pro'?esc(t('from'))+' ':''}${usd(+CFG[k])}</div></div></div>`).join('')+`<div class="row" style="grid-column:1/-1"><button class="btn" id="techAdd">${esc(t('techOn'))}</button></div>`;
 }else $('prods').innerHTML=(S.cat==='hr'?rtCard():'')+(P.filter(p=>p.c===S.cat).map(card).join('')||(S.cat==='hr'?'':`<p class="empty">—</p>`));
 $('instB').innerHTML=(S.mode==='browse'&&installable()&&!S.tech)?`<div class="row"><button class="btn ghost" id="instBtn">${esc(t('addInstall'))}</button></div>`:'';
 // ai output
 renderAi();
 // tech questions
 const showTech=techActive();$('techStep').hidden=!showTech;
 $('q1').innerHTML=t('q1o').map((o,i)=>`<button class="opt" data-q="q1" data-i="${i}" aria-pressed="${S.q1===i}"><i>${['Basic','Standard','Pro'][i]}</i><span>${esc(o)}</span></button>`).join('');
 const mq=minQ2(),dn=devCount();$('q2').innerHTML=(instOn()&&dn>1?`<div class="instn"><span>${esc(t2('instQ'))}</span><div class="qty" style="margin:0"><button data-inst="-1" aria-label="−">−</button><output>${instCount()} / ${dn}</output><button data-inst="1" aria-label="+">+</button></div></div>`:'')+(mq?`<p class="note autonote">${esc(t2('autoQ2').replace('{n}',instCount()).replace('{t}',t('tier')[['basic','standard','pro'][mq]]))}</p>`:'')+t('q2o').map((o,i)=>`<button class="opt" data-q="q2" data-i="${i}" aria-pressed="${S.q2===i}"${i<mq?' disabled':''}><i>${['Basic','Standard','Pro'][i]}</i><span>${esc(o)}</span></button>`).join('');
 $('cvStep').hidden=!(S.mode==='problem'&&S.ai&&S.ai.kind==='cv');
 $('cvq').innerHTML=t('cvo').map((o,i)=>`<button class="opt" data-cv="${i}" aria-pressed="${S.cv===i}"><span>${esc(o)}</span></button>`).join('');
 rtRender();
 const any=Object.keys(S.cart).length||showTech||S.rt.added;
 $('detStep').hidden=!any;$('orgF').hidden=!S.rt.added;$('posF').hidden=!S.rt.added;
 $('boughtF').hidden=!(showTech&&S.techKind!=='install'&&S.mode==='problem');
 $('bought').innerHTML=t('bo').map((o,i)=>`<button class="opt" data-b="${i}" aria-pressed="${S.bought===i}"><span>${esc(o)}</span></button>`).join('')+(S.bought===2?`<p class="note">${esc(t('unsure'))}</p>`:'');
 $('welcome').innerHTML=S.ret?`<div class="welcome">${esc(t('welcome'))}</div>`:'';
 renderTicket();afterRender()}
function rtCard(){return`<div class="p" style="grid-column:1/-1;border-color:var(--teal)"><img alt="" src="${IMG.hr2}"><div><h3>${esc(t('rtCard'))}</h3><div class="d">${esc(t('rtCardD'))}</div><button class="btn sm" data-rtopen="1" style="margin-top:6px">${esc(t('rtOpen'))}</button></div></div>`}
function hrcCard(p){return`<div class="p" style="grid-column:1/-1"><img alt="" src="${esc(pic(p))}"><div><h3>${esc(nm(p))}</h3><div class="d">${esc(ds(p))}</div><div class="pr">${usd(p.p)} <span class="note">${esc(t('perHour'))}</span></div></div>
 <details class="hrc" style="grid-column:1/-1"${S.hrcOpen?' open':''}><summary data-hrc="1">${esc(t('hrcSum'))}</summary><p class="note">${esc(t('hrcNote'))}</p>
 ${AREAS.map(([id,l,c,b])=>{const k='hrc:'+id,q=S.cart[k]||0;return`<div class="arw"><i style="background:${c}">${l||'G'}</i><div><b>${ANAME[id]}</b><div class="note">${esc(b[S.lang])}</div><div class="note">${usd(p.p)} ${esc(t('perHour'))}</div></div><div class="qty" style="margin:0"><button data-m="${k}" aria-label="−">−</button><output>${q}${q?' '+esc(t('hrs')):''}</output><button data-a="${k}" aria-label="+">+</button></div></div>`}).join('')}
 ${rtHint(p)}<div class="row"><button class="btn ghost sm" data-rtopen="1">${esc(t('hrcRt'))}</button></div></details></div>`}
function card(p){if(p.id==='hrc')return hrcCard(p);const q=S.cart[p.id]||0;
 return`<div class="p${p.so?' sold':''}"><img alt="" src="${esc(pic(p))}"><div><h3>${esc(nm(p))}</h3><div class="d">${esc(ds(p))}</div><div class="pr">${usd(p.p)}${p.o?`<s>${usd(p.o)}</s>`:''}</div>${p.so?`<div class="out">${esc(t('sold'))}</div>${(a=>a?`<div class="alt"><span>${esc(t2('altTry'))} <b>${esc(nm(a))}</b> · ${usd(a.p)}</span><button class="btn ghost sm" data-a="${a.id}" data-sugfrom="${p.id}">${esc(t('add'))}</button></div>`:'')(altFor(p))}`:`<div class="qty"><button data-m="${p.id}" aria-label="−">−</button><output>${q}</output><button data-a="${p.id}" aria-label="+">+</button></div>`}</div></div>`}
function renderAi(){const o=$('aiOut');if(!S.ai){o.innerHTML='';return}
 const a=S.ai;let h=`<div class="ai"><b>${esc(t('aiNote'))}</b> ${esc(a.summary||'')}${a.local?`<div class="note">${esc(t('noAi'))}</div>`:''}</div>`;
 if(a.kind==='other')h+=`<p class="note">${esc(t('other'))}</p>`;
 const sug=(a.products||[]).map(byId).filter(p=>p&&!p.so);
 if(sug.length)h+=`<div class="prods" style="margin-top:10px">${sug.map(card).join('')}</div>`;
 if(S.mode==='problem'&&installable()&&!S.tech)h+=`<div class="row"><button class="btn ghost" id="instBtn">${esc(t('addInstall'))}</button></div>`;
 o.innerHTML=h}
function renderTicket(){const{L,total,from,monthly}=calc();
 $('qno').textContent=qno;$('waNo').textContent='WhatsApp: +'+String(CFG.wa).replace(/\D/g,'');
 $('lines').innerHTML=L.length?L.map(l=>`<div class="li${l.disc?' disc':''}"><span>${esc(l.t)}${l.sub?`<br><span class="note">${esc(l.sub)}</span>`:''}</span><span>${l.v==null?`<span class="note">${esc(t('need'))}</span>`:(l.v<0?'−'+usd(-l.v):usd(l.v))+(l.monthly?`<br><span class="note">${esc(t('rtMonth'))}</span>`:'')}</span></div>`).join(''):`<div class="empty">${esc(t('empty'))}</div>`;
 $('total').innerHTML=(from?`<small>${esc(t('from'))} </small>`:'')+esc(usd(total));
 $('otot').hidden=!!monthly&&!total;$('mtot').hidden=!monthly;$('mtot').innerHTML=`<span>${esc(t('monthly'))}</span><span>${esc(usd(monthly))}</span>`;
 const tl=t('terms').filter((x,i)=>techActive()?(i!==2||L.some(l=>l.t===t('diag'))):(i===4&&(total>0||!monthly)));const tl2=monthly?[...tl,...t('rtTerms'),t('rtRev')]:tl;$('terms').innerHTML=tl2.map(x=>`<li>${esc(x)}</li>`).join('');
 const ok=L.length&&!L.some(l=>l.pend);
 $('pdf').disabled=!ok;$('wa').href='https://wa.me/'+String(CFG.wa).replace(/\D/g,'')+'?text='+encodeURIComponent(waText());
 $('wa').setAttribute('aria-disabled',!ok)}
function waText(){const{L,total,from,monthly}=calc();
 return[t('waHi'),'',t('quote')+' '+qno,...L.filter(l=>l.v!=null).map(l=>'• '+l.t+(l.sub&&l.monthly?' ('+l.sub+')':'')+': '+(l.v<0?'−'+usd(-l.v):usd(l.v))+(l.monthly?' '+t('rtMonth'):'')),total||!monthly?t('total')+': '+(from?t('from')+' ':'')+usd(total):'',monthly?t('monthly')+': '+usd(monthly):'','',S.mode==='problem'&&$('prob').value.trim()?'“'+$('prob').value.trim().slice(0,300)+'”':'',S.name?t('name')+': '+S.name:''].filter((x,i,a)=>x!==''||a[i-1]!=='').join('\n')}
// matching
function local(txt){const s=txt.toLowerCase();const has=w=>w.some(x=>s.includes(x));
 const prods=P.filter(p=>!p.so&&s.includes(nm(p).toLowerCase().split(' ')[0].toLowerCase().replace(/[^a-z0-9]/g,''))).map(p=>p.id);
 if(has(['cv','resume','curriculum','sollicit','aplik','vacature','job application']))return{kind:'cv',summary:t('cvH'),products:[]};
 if(has(['hr','personeel','employee','staff','cao','ontslag','salary','salaris','trahador','empleado']))return{kind:'hr',summary:nm(byId('hrc')),products:['hrc']};
 if(has(['app','wifi','wi-fi','login','password','wachtwoord','reset','setting','instelling','notific','konekt','connect']))return{kind:'app',summary:t('tierD').basic,products:prods};
 if(has(['broken','kapot','not working','werkt niet','no ta traha','offline','repair','fix','drecha','repar','defect']))return{kind:'repair',summary:t('techOn'),products:prods};
 if(has(['mount','install','monte','hang','kolga','instal','ophang','camera','kamera','doorbell','deurbel','bèl']))return{kind:'install',summary:t('techOn'),products:prods};
 if(prods.length)return{kind:'product',summary:'',products:prods};
 return{kind:'other',summary:'',products:[]}}
function applyMatch(a){S.ai=a;S.cv=null;
 S.tech=['install','repair','app'].includes(a.kind);S.techKind=S.tech?a.kind:null;
 if(a.kind==='hr'&&!(a.products||[]).includes('hrc'))a.products=['hrc',...(a.products||[])];
 if(a.kind==='app'&&S.q1==null){S.q1=0;S.q2=0}
 render()}
let sample=null;cuse('sample').then(s=>{sample=s});
$('analyze').onclick=async()=>{const txt=$('prob').value.trim();if(!txt)return $('prob').focus();
 $('analyze').disabled=true;$('aiState').textContent=t('thinking');let a=null;
 if(sample){try{const cat=P.filter(p=>!p.so).map(p=>`${p.id}: ${nm(p)} ($${p.p}${p.so?', sold out':''})`).join('\n');
  const r=await sample(`You sort customer requests for Sabino Solutions, a service-first business on Bonaire. Its main services are HR (CV review, co-creating a CV, HR consultancy per hour, monthly HR retainers) and installing/repairing cameras and smart devices (also ones it did not sell); it also sells security cameras, smart-home and productivity devices as add-ons.\nCatalogue:\n${cat}\n\nCustomer wrote (any language): """${txt.slice(0,1500)}"""\n\nReturn ONLY JSON: {"kind":"install|repair|app|cv|hr|product|other","summary":"one short friendly sentence in ${{en:'English',nl:'Dutch',pap:'Papiamentu'}[S.lang]} saying what we will do","products":["catalogue ids worth suggesting, in stock only, max 3"]}. install = mount/set up new device; repair = device broken or misbehaving; app = only app, Wi-Fi or settings; cv = CV help; hr = HR advice or ongoing HR support for an organisation (retainer); product = wants to buy something.`,{modelTier:'quick'});
  const m=r.text.match(/\{[\s\S]*\}/);if(m){a=JSON.parse(m[0]);if(!['install','repair','app','cv','hr','product','other'].includes(a.kind))a=null;else a.products=(Array.isArray(a.products)?a.products:[]).filter(id=>byId(id))}}catch(e){a=null}}
 if(!a){a=local(txt);a.local=1}
 $('analyze').disabled=false;$('aiState').textContent='';applyMatch(a)};
// returning customers
async function hashPhone(raw){let d=raw.replace(/\D/g,'');if(d.length===7)d='599'+d;if(d.length<10)return null;
 const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(d),'PBKDF2',false,['deriveBits']);
 const b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode('sabino-solutions-v1'),iterations:60000,hash:'SHA-256'},k,256);
 return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
let ph;$('ph').oninput=e=>{S.phone=e.target.value;clearTimeout(ph);ph=setTimeout(async()=>{let h=null;try{h=await hashPhone(S.phone)}catch(x){}S.ret=!!h&&(RETURNING.includes(h)||await isLoyal(h));render()},450);renderTicket()};
document.addEventListener('input',e=>{if(e.target.id==='rtMon'){const n=parseInt(e.target.value,10);S.rt.months=n>0?Math.min(n,120):null;if(S.rt.months)S.rt.term=termOf(S.rt.months);rtPriceBox();renderTicket();return}if(e.target.id!=='rtEmp')return;const n=parseInt(e.target.value,10);const was=S.rt.emp>smTop();S.rt.emp=n>0?n:null;if((S.rt.emp>smTop())!==was){rtRender();const i=$('rtEmp');i.focus();try{const l=i.value.length;i.setSelectionRange(l,l)}catch(x){}}rtPriceBox();renderTicket()});
$('org').oninput=e=>{S.org=e.target.value};$('pos').oninput=e=>{S.pos=e.target.value};
$('nm').oninput=e=>{S.name=e.target.value;renderTicket()};
// events
document.addEventListener('click',e=>{const sm=e.target.closest('summary[data-hrc]');if(sm){S.hrcOpen=!sm.parentElement.open;return}const b=e.target.closest('button');if(!b)return;
 if(b.dataset.l){S.lang=b.dataset.l;try{localStorage.setItem('ss_lang',S.lang)}catch(x){}return render()}
 if(b.id==='tabP'){S.mode='problem';return render()}
 if(b.id==='tabB'){S.mode='browse';return render()}
 if(b.dataset.c){S.cat=b.dataset.c;return render()}
 if(b.dataset.main){S.main=b.dataset.main;S.cat=null;return render()}
 if(b.dataset.a){S.cart[b.dataset.a]=(S.cart[b.dataset.a]||0)+1;if(!b.dataset.sugfrom&&!b.dataset.a.includes(':'))S.lastAdd=b.dataset.a;return render()}
 if(b.dataset.m){const q=(S.cart[b.dataset.m]||0)-1;if(q>0)S.cart[b.dataset.m]=q;else delete S.cart[b.dataset.m];return render()}
 if(b.dataset.q){S[b.dataset.q]=+b.dataset.i;return render()}
 if(b.dataset.cv){S.cv=+b.dataset.cv;delete S.cart.cvco;delete S.cart.cvrev;S.cart[S.cv?'cvco':'cvrev']=1;return render()}
 if(b.dataset.b){S.bought=+b.dataset.b;return render()}
 if(b.id==='techAdd'){S.tech=true;S.techKind=S.techKind||'install';$('techStep').hidden=false;render();return $('techStep').scrollIntoView({behavior:'smooth'})}
 if(b.dataset.rtopen){S.rtOpen=true;render();return $('rtStep').scrollIntoView({behavior:'smooth'})}
 if(b.dataset.rta){const a=S.rt.areas;S.rt.areas=a.includes(b.dataset.rta)?a.filter(x=>x!==b.dataset.rta):[...a,b.dataset.rta];S.rt.areas.sort((x,y)=>AREAS.findIndex(r=>r[0]===x)-AREAS.findIndex(r=>r[0]===y));return render()}
 if(b.dataset.gohrc){S.mode='browse';S.main='services';S.cat='hr';S.hrcOpen=true;render();return $('browseStep').scrollIntoView({behavior:'smooth'})}
 if(b.dataset.rtm){S.rt.mode=b.dataset.rtm;return render()}
 if(b.dataset.rth){S.rt.hours=+b.dataset.rth;return render()}
 if(b.dataset.rtadd){S.rt.added=true;return render()}
 if(b.dataset.rtrem){S.rt.added=false;S.rtOpen=false;return render()}
 if(b.id==='instBtn'){S.addInst=true;S.tech=true;S.techKind='install';return render()}});
// PDF
const ACTS={onboarding:['Offer, pre-boarding and new-hire paperwork, including personnel file setup','Orientation schedule and role-specific onboarding checklist','30/60/90-day check-ins'],
development:['Individual development plans and training needs analysis','Performance review framework design','Career pathing and internal mobility planning'],
vitality:['Engagement surveys and pulse checks','Wellbeing, workload balance, and absenteeism and burnout monitoring','Manager check-in cadences and team culture support'],
alignment:['Org chart, reporting lines and job description alignment','Goal-setting framework (KPIs/OKRs)','Job evaluation and compensation-structure alignment'],
offboarding:['Resignation/termination paperwork and compliance sign-off','Exit interviews and knowledge transfer','Access and asset deprovisioning, and final pay coordination'],
governance:['Employee handbook and HR policy development','Compliance with Bonaire labour law and industry standards','Employee relations: workplace concerns, investigations, conflict resolution and disciplinary processes, including one-on-one or team conversations','HR document drafting (contracts, warnings, notices)']};
const OUTC={onboarding:'New hires are oriented and productive faster, and every start is handled the same, compliant way.',development:'Clear development plans and a performance framework that grow capability inside the organisation.',vitality:'Early signals of disengagement, absence or burnout are picked up and acted on before they turn into resignations.',alignment:'Structure, roles, goals and pay fit together and are documented, preventing inequity and unclear reporting lines.',offboarding:'Exits are handled compliantly and respectfully, with knowledge kept in the organisation.',governance:'A complete HR framework that protects the client legally and operationally.'};
const ABLURB={onboarding:'Getting new hires oriented, equipped and productive from day one.',development:'Building people’s skills and career paths once they are established.',vitality:'Keeping people engaged, well, and less likely to burn out or leave.',alignment:'Making sure structure, roles, goals and pay fit together coherently.',offboarding:'Handling exits cleanly, respectfully and with minimal disruption.',governance:'The compliance and policy layer that runs underneath every stage.'};
function letterFoot(d){const C=CFG.co;const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);d.setFont('helvetica','normal');d.setFontSize(8);d.setTextColor(110);d.setDrawColor(200);d.setLineWidth(.2);d.line(14,280,196,280);
 d.text(['Sabino Solutions · KvK '+C.kvk,'Tel: +'+String(CFG.wa).replace(/\D/g,'')+' · '+C.email],14,284);d.text(String(C.bank).split('|').map(x=>x.trim()).filter(Boolean).slice(0,4),196,284,{align:'right'});d.text(i+' / '+n,105,291,{align:'center'})}}
function agreementPages(d){const C=CFG.co,R=S.rt;const rp=retPrice(R.areas,R.hours,R.term,R.emp,R.mode);if(!rp)return;
 const areas=R.mode==='full'?ALLA():R.areas;const jour=areas.filter(id=>id!=='governance');const gov=areas.includes('governance');const aN=2;const client=(S.org||'').trim()||S.name.trim()||'[Client]';const pos=(S.pos||'').trim();const rep=S.name.trim()&&(S.org||'').trim()?', represented by '+S.name.trim()+(pos?', '+pos:''):'';
 const termL=(R.months||12)+' month'+((R.months||12)===1?'':'s');const lvl=['Low','Normal','Intense'][HRS.indexOf(R.hours)];const lvlD=['about 1 half-day session per week (16–20 hours per month)','about 2 half-day sessions per week (24–32 hours per month)','3 or more half-day sessions per week (up to 80 hours per month)'][HRS.indexOf(R.hours)];
 const TOP=43,BOT=276;let y=0,dry=false;
 const head=()=>{d.addPage();d.setFillColor(17,20,22);d.rect(0,0,210,34,'F');try{d.addImage(IMG.hr2,'JPEG',14,6,22,22)}catch(x){}
  d.setTextColor(255);d.setFont('helvetica','bold');d.setFontSize(15);d.text('RETAINER AGREEMENT – HR SERVICES',42,16);d.setFont('helvetica','normal');d.setFontSize(9.5);d.text('Sabino Solutions · '+t('agrTitle')+' · Quote '+qno,42,23);d.setTextColor(17);y=TOP};
 const teal=(yy,w=182)=>{if(dry)return;d.setDrawColor(17,163,168);d.setLineWidth(.4);d.line(14,yy,14+w,yy)};
 const H=x=>{y+=2;if(!dry){d.setFont('helvetica','bold');d.setFontSize(12);d.setTextColor(17);d.text(x,14,y)}y+=2.5;teal(y);y+=6};
 const Sh=x=>{if(!dry){d.setFont('helvetica','bold');d.setFontSize(11);d.setTextColor(11,127,132);d.text(x,14,y);d.setTextColor(17)}y+=5.8};
 const Sh2=x=>{if(!dry){d.setFont('helvetica','bold');d.setFontSize(10.2);d.text(x,14,y)}y+=5.2};
 const P=(x,it)=>{d.setFont('helvetica',it?'italic':'normal');d.setFontSize(10);const ls=d.splitTextToSize(x,182);if(!dry)d.text(ls,14,y,{lineHeightFactor:1.15});y+=ls.length*4.65+1.4;d.setFont('helvetica','normal')};
 const B=x=>{d.setFont('helvetica','normal');d.setFontSize(10);const ls=d.splitTextToSize(x,172);if(!dry){d.setTextColor(17,163,168);d.text('•',18,y);d.setTextColor(17);d.text(ls,23,y,{lineHeightFactor:1.15})}y+=ls.length*4.65+.5};
 const gap=()=>{y+=2.2};
 // keep-together block: measure, break page if needed, then draw
 const block=fn=>{const y0=y;dry=true;y=0;fn();const h=y;dry=false;y=y0;if(y+h>BOT&&y>TOP)head();fn()};
 const blocks=[
  ()=>{P('Client: '+client+rep);P('Consultant: '+C.consultant+', representing Sabino Solutions');gap()},
  ()=>{H('Purpose');P('This agreement outlines the terms under which Sabino Solutions will provide HR services for '+client+' for a term of '+termL+', starting on a date to be agreed by both parties. Sabino Solutions proposes a flexible monthly retainer that provides budget predictability while ensuring capacity for both planned work and operational needs. All support is context-sensitive, confidential, and aligned with the responsibilities and position of the people within the organisation.');
   P((R.mode==='full'?'This retainer outlines a full stack HR service agreement covering all RODVA(O) areas':'This retainer covers the RODVA(O) areas listed under Scope of Services')+' to set up, optimise and execute the HR frameworks for the client, including managing HR operations and compliance. It also outlines the additional advisory services that can be requested and fall outside the scope of this retainer.');gap()},
  ()=>{H('1. Scope of Services');P('The retainer covers the following support'+(gov&&jour.length?': the governance layer and the RODVA(O) employee journey.':gov?': the governance layer.':': the RODVA(O) employee journey.'));
   if(gov){Sh('Governance');P('The compliance and policy layer that runs underneath every stage of the employee journey.');for(const a of ACTS.governance)B(a);P('Outcome: '+OUTC.governance,1)}gap()},
  ...jour.map((id,i)=>()=>{if(i===0){Sh('RODVA(O) employee journey');P('Support across the following stage'+(jour.length>1?'s':'')+' of the employee journey:')}Sh2(ANAME[id]+' – '+ABLURB[id].replace(/\.$/,''));for(const a of ACTS[id])B(a);P('Outcome: '+OUTC[id],1);gap()}),
  ()=>{H(aN+'. Additional & Outside of Scope Services');Sh('Advisory services (not included in the retainer, billed separately)');P('Advisory services fall outside the scope of this retainer and are billed separately every month at '+usd(+CFG.rt.adv)+' per hour. They include, but are not limited to: organisational design and restructuring, leadership coaching or management training, change-management projects, Collective Labour Agreement (CLA) development or negotiation, and high-level HR strategy or long-term planning.');gap()},
  ()=>{Sh('Outside of scope (not included in the retainer)');P('Payroll and recruitment services are not part of this agreement. Recruitment is available separately as a per-search project fee.');gap()},
  ()=>{H((aN+1)+'. Duration');P('This agreement is valid for '+termL+' from the agreed start date, with the option to renew upon mutual agreement.');gap()},
  ()=>{H((aN+2)+'. Fee and accessibility');P('The retainer fee is '+usd(rp.price)+' per month and is subject to an additional '+CFG.rt.tax+'% tax (ABB).');
   P('The agreed intensity level is '+lvl+': '+lvlD+'. This is a planning estimate, not a fixed hour count. The Consultant remains flexibly available for services within the scope of this agreement on an outcome basis; there is no set number of hours to be worked per month, and availability is subject to the Consultant’s capacity.');
   if(rp.model==='band'){const lo=(CFG.sm.bands[CFG.sm.bands.indexOf(rp.band)-1]?.max||0)+1;P('This fee applies to organisations with up to '+rp.band.max+' employees (band '+lo+'–'+rp.band.max+'). At the moment of signing, '+client+' has '+R.emp+' employee'+(R.emp===1?'':'s')+'.');P('Headcount counts everyone on the payroll, part-time employees included and on-call staff excluded. It is reviewed every '+CFG.sm.rev+' months. As long as the headcount stays within this band, the fee does not change; if it moves into another band, the fee is adjusted to that band from the review onwards.')}gap()},
  ()=>{H((aN+3)+'. Reporting');P('The Consultant will regularly provide a summary of (strategic) activities, project deliverables, and any additional hours billed.');gap()},
  ()=>{H((aN+4)+'. Termination & Renewal');P('Either party may terminate the agreement with '+C.notice+' days’ written notice. Renewal terms will be discussed at least one month before the end of the term. Renewal is subject to indexation: the fee is adjusted in line with inflation each year from January 1st.');gap()},
  ()=>{const day=+C.payDay;const sfx=[11,12,13].includes(day%100)?'th':({1:'st',2:'nd',3:'rd'})[day%10]||'th';H((aN+5)+'. Terms & Conditions');
   B('Approval of full services: Sabino Solutions may use employees and trainees to carry out tasks within the scope of this retainer, to guarantee the desired outcome, at no extra cost.');
   B('Payment terms: by agreeing to this retainer, the client agrees to pay the retainer fee no later than the '+day+sfx+' of each month. Invoices for advisory services are paid within '+C.advDays+' business days.');
   B('Flexible scope of services: the scope of this agreement can be amended if both parties agree. An amendment can be requested at any point during the agreement.');gap()},
  ()=>{y+=4;teal(y,182);y+=7;if(!dry){d.setFont('helvetica','normal');d.setFontSize(10);d.text([C.consultant+', Consultant','Sabino Solutions','','Date: ________________','Signature: ________________'],14,y);d.text([(S.name.trim()||'[Name]')+', '+(pos||'[Position]'),client,'','Date: ________________','Signature: ________________'],110,y)}y+=26}];
 head();for(const f of blocks)block(f)}
let downloads=null;cuse('downloads').then(d=>{downloads=d});
/* quote snapshot -> PDF (used for download, preview and saved quotes) */
function currentSnap(){const{L,total,from,monthly}=calc();
 return{qno,when:Date.now(),name:S.name.trim(),phone:S.phone.trim(),org:S.org||'',pos:S.pos||'',lang:S.lang,
  lines:L.filter(l=>l.v!=null).map(l=>({t:String(l.t),v:+l.v||0,sub:l.sub?String(l.sub):'',m:!!l.monthly})),total:+total||0,from:!!from,monthly:+monthly||0,
  terms:[...(techActive()?t('terms'):[t('terms')[4]]),...(monthly?[...t('rtTerms'),t('rtRev')]:[])].map(String),
  prob:S.mode==='problem'?$('prob').value.trim().slice(0,400):'',rt:monthly?JSON.parse(JSON.stringify(S.rt)):null}}
function buildPdf(Q){const{jsPDF}=window.jspdf||{};if(!jsPDF)return null;
 const keep={lang:S.lang,rt:S.rt,name:S.name,phone:S.phone,org:S.org,pos:S.pos};
 if(T[Q.lang])S.lang=Q.lang;if(Q.rt)S.rt=Q.rt;S.name=Q.name||'';S.phone=Q.phone||'';S.org=Q.org||'';S.pos=Q.pos||'';
 try{const d=new jsPDF({unit:'mm',format:'a4'});d.setFillColor(17,20,22);d.rect(0,0,210,34,'F');
  try{d.addImage(IMG.hr2,'JPEG',14,6,22,22)}catch(x){}
  d.setTextColor(255);d.setFont('helvetica','bold');d.setFontSize(18);d.text('SABINO SOLUTIONS',42,17);d.setFontSize(10);d.setFont('helvetica','normal');d.text('Bonaire · WhatsApp +'+String(CFG.wa).replace(/\D/g,''),42,24);
  d.setTextColor(17);d.setFont('helvetica','bold');d.setFontSize(16);d.text(t('quote')+' '+Q.qno,14,48);
  d.setFont('helvetica','normal');d.setFontSize(10);d.text(new Date(Q.when||Date.now()).toLocaleDateString(S.lang==='en'?'en-GB':'nl-NL'),196,48,{align:'right'});
  d.text(t('name')+': '+(Q.name||''),14,56);d.text(t('phone')+': '+(Q.phone||''),14,62);
  let y=74;d.setDrawColor(17,163,168);d.setLineWidth(.6);d.line(14,y-5,196,y-5);
  for(const l of Q.lines||[]){const lines=d.splitTextToSize(l.t+(l.sub?' — '+l.sub:''),140);d.text(lines,14,y);d.setFont('helvetica','bold');d.text((l.v<0?'-'+usd(-l.v):usd(l.v))+(l.m?' / '+t('rtMonth'):''),196,y,{align:'right'});d.setFont('helvetica','normal');y+=lines.length*5+3}
  d.line(14,y,196,y);y+=9;d.setFont('helvetica','bold');d.setFontSize(14);d.text(t('total'),14,y);d.text((Q.from?t('from')+' ':'')+usd(Q.total||0),196,y,{align:'right'});if(Q.monthly){y+=8;d.text(t('monthly'),14,y);d.text(usd(Q.monthly),196,y,{align:'right'})}
  y+=12;d.setFont('helvetica','normal');d.setFontSize(9);d.setTextColor(90);
  for(const x of Q.terms||[]){const ls=d.splitTextToSize('• '+x,182);d.text(ls,14,y);y+=ls.length*4.5+1}
  if(Q.prob){y+=4;const ls=d.splitTextToSize('“'+Q.prob+'”',182);d.text(ls,14,y)}
  if(Q.monthly&&Q.rt)agreementPages(d);
  letterFoot(d);return d}
 finally{Object.assign(S,keep)}}
function quoteReady(){if(!S.name.trim()||S.phone.replace(/\D/g,'').length<7){$('pdfMsg').textContent=t('fill');return false}return true}
async function savePdf(Q){const d=buildPdf(Q);if(!d||!downloads)return t('pdfNo');try{await downloads.save({filename:Q.qno+'.pdf',data:d.output('blob')});return t('pdfOk')}catch(x){return t('pdfNo')}}
$('pdf').onclick=async()=>{if(!quoteReady())return;$('pdfMsg').textContent=await savePdf(currentSnap())};
// ---------- data (db) ----------
let db=null,dbEmpty=false;
const sortP=a=>a.sort((x,y)=>(x.ord||0)-(y.ord||0));
async function isLoyal(h){if(!db)return false;try{return(await db.doc('loyal/'+h).get()).exists}catch(e){return false}}
cuse('db').then(d=>{db=d;if(!d)return;
 db.collection('products').onSnapshot(sn=>{
  if(sn.empty){if(!sn.metadata.fromCache){dbEmpty=true;P=DEFP.map(norm)}}
  else{dbEmpty=false;P=sortP(sn.docs.map(x=>norm({...x.data(),id:x.id})))}
  if(!sn.metadata.fromCache)catalogueLoaded();
  render();renderAdmin()},()=>{});
 db.doc('config/news').onSnapshot(sn=>{NEWS=sn.exists?sn.data():null;if(!sn.metadata.fromCache)newsLoaded()},()=>{});
 db.doc('config/cats').onSnapshot(sn=>{const l=sn.exists&&sn.data().list;if(Array.isArray(l)&&l.length){CATS=l.map(c=>({...c,n:c.n||{en:c.id}}));if(!CATS.some(c=>c.id==='tech'))CATS.push({...DEFCATS.find(c=>c.id==='tech')})}render();renderAdmin()},()=>{});
 db.doc('config/main').onSnapshot(sn=>{if(sn.exists)CFG=mergeCfg(sn.data());render();renderAdmin()},()=>{});
});
// ---------- customer app: onboarding, profile, updates ----------
const T2={
en:{preview:'Preview quote',dlPdf:'Download PDF',prevLoad:'Preparing preview…',prevFail:'The preview could not load. You can still download the PDF.',instQ:'How many should we install now?',instOf:'installing {n} of {m} devices',qdLine:'Quantity discount ({p}% on products, from {n} items)',altTry:'Try instead:',sugT:'Often added with {n}',sugAdd:'Add',rtHintH:'You picked {h} hours ({x}).',rtHintCheap:'A monthly retainer for these areas costs {y} a month and includes about 16–20 hours. That saves {s} a month.',rtHintGen:'Need help every month? A retainer gives you a fixed monthly price for ongoing HR support.',rtHintEmp:'Enter your number of employees in the retainer to see its price.',rtHintBtn:'Compare with a retainer',draftT:'Continue your quote?',draftL:'You were building a quote with {n} items ({x}).',draftGo:'Continue',draftNew:'Start fresh',reuse:'Use again',reused:'Quote loaded with today’s prices.',accT:'Your account',accL:'Sign in to keep your details and quotes on any device.',google:'Continue with Google',or:'or with email',email:'Email',pass:'Password',signIn:'Sign in',signUp:'Create account',forgot:'Forgot password?',resetSent:'We sent a reset link to {e}.',noAcc:'Continue without an account',signedAs:'Signed in as {e}',signOut:'Sign out',saveAll:'Sign in to keep your details on all your devices',myQ:'My quotes',myQEmpty:'No saved quotes yet. A quote is saved when you download it or send it on WhatsApp.',autoQ2:'You picked {n} devices, so at least {t} applies.',qSent:'Sabino Solutions received your quote.',qFail:'Your quote could not be sent to Sabino Solutions. Check your internet and try again.',aboutLa:'We use this to fill in your quotes.',err:{'bad-email':'Check the email address.',wrong:'The email or password is not right.',exists:'There is already an account with this email. Sign in instead.',weak:'Use a password of at least 6 characters.',busy:'Too many tries. Wait a moment and try again.',offline:'No internet connection.',closed:'Sign-in was cancelled.',other:'That didn’t work. Please try again.'},hi:'Hi {name}, what can we do for you?',hiG:'What can we do for you?',onbT:'Welcome to Sabino Solutions',onbL:'HR support, installation and repair, and smart devices on Bonaire. Get a clear price in a minute.',
 how:['Tell us what you need, or browse the catalogue','Watch your quote fill in as you choose','Download it as a PDF or send it to us on WhatsApp'],
 start:'Get started',guest:'Continue as guest',aboutT:'About you',aboutL:'We use this to fill in your quotes. It stays on this device.',forWho:'Who is the quote for?',forO:['Myself','A business or organisation'],
 emp:'Number of employees',intT:'What are you interested in?',intL:'We’ll open the right place for you and tell you when there’s something new.',intO:['HR and CV help','Installation and repair','Products and devices'],
 notify:'Show me new products, price drops and items back in stock',back:'Back',next:'Next',done:'Show my options',guestLbl:'Guest',meT:'Your details',forget:'Forget my details',save:'Save',
 upT:'Updates',upEmpty:'Nothing new since your last visit.',upFirst:'You’ll see new products, price drops and items back in stock here.',markRead:'Mark all as read',close:'Close',
 evNew:'New',evBack:'Back in stock',evDrop:'Price drop',evOut:'Sold out — in your quote',evNews:'From Sabino Solutions',nowWas:'now {p}, was {o}',view:'View',viewQuote:'View quote',
 liveBack:'{n} is back in stock',liveNew:'New in the catalogue: {n}',liveOut:'{n} just sold out and was removed from your quote',needName:'Add your name to continue.'},
nl:{preview:'Bekijk offerte',dlPdf:'Download pdf',prevLoad:'Voorbeeld wordt gemaakt…',prevFail:'Het voorbeeld kon niet laden. Je kunt de pdf wel downloaden.',instQ:'Hoeveel moeten we nu installeren?',instOf:'{n} van {m} apparaten installeren',qdLine:'Staffelkorting ({p}% op producten, vanaf {n} stuks)',altTry:'Probeer in plaats daarvan:',sugT:'Vaak samen met {n}',sugAdd:'Toevoegen',rtHintH:'Je koos {h} uur ({x}).',rtHintCheap:'Een maandelijkse retainer voor deze gebieden kost {y} per maand, met ongeveer 16–20 uur. Dat bespaart {s} per maand.',rtHintGen:'Elke maand hulp nodig? Met een retainer betaal je een vaste maandprijs voor doorlopende HR-ondersteuning.',rtHintEmp:'Vul in de retainer je aantal medewerkers in om de prijs te zien.',rtHintBtn:'Vergelijk met een retainer',draftT:'Verder met je offerte?',draftL:'Je was bezig met een offerte met {n} onderdelen ({x}).',draftGo:'Verder',draftNew:'Opnieuw beginnen',reuse:'Opnieuw gebruiken',reused:'Offerte geladen met de prijzen van vandaag.',accT:'Je account',accL:'Log in om je gegevens en offertes op elk apparaat te bewaren.',google:'Doorgaan met Google',or:'of met e-mail',email:'E-mail',pass:'Wachtwoord',signIn:'Inloggen',signUp:'Account maken',forgot:'Wachtwoord vergeten?',resetSent:'We hebben een herstellink gestuurd naar {e}.',noAcc:'Doorgaan zonder account',signedAs:'Ingelogd als {e}',signOut:'Uitloggen',saveAll:'Log in om je gegevens op al je apparaten te bewaren',myQ:'Mijn offertes',myQEmpty:'Nog geen opgeslagen offertes. Een offerte wordt bewaard als je hem downloadt of via WhatsApp stuurt.',autoQ2:'Je koos {n} apparaten, dus minstens {t} is nodig.',qSent:'Sabino Solutions heeft je offerte ontvangen.',qFail:'Je offerte kon niet naar Sabino Solutions worden gestuurd. Controleer je internet en probeer opnieuw.',aboutLa:'Hiermee vullen we je offertes in.',err:{'bad-email':'Controleer het e-mailadres.',wrong:'E-mail of wachtwoord klopt niet.',exists:'Er is al een account met dit e-mailadres. Log in.',weak:'Gebruik een wachtwoord van minstens 6 tekens.',busy:'Te veel pogingen. Wacht even en probeer opnieuw.',offline:'Geen internetverbinding.',closed:'Inloggen is geannuleerd.',other:'Dat lukte niet. Probeer het opnieuw.'},hi:'Hoi {name}, wat kunnen we voor je doen?',hiG:'Wat kunnen we voor je doen?',onbT:'Welkom bij Sabino Solutions',onbL:'HR-ondersteuning, installatie en reparatie, en slimme apparaten op Bonaire. Binnen een minuut een duidelijke prijs.',
 how:['Vertel wat je nodig hebt, of bekijk de catalogus','Zie je offerte groeien terwijl je kiest','Download hem als pdf of stuur hem via WhatsApp'],
 start:'Aan de slag',guest:'Doorgaan als gast',aboutT:'Over jou',aboutL:'Hiermee vullen we je offertes in. Het blijft op dit apparaat.',forWho:'Voor wie is de offerte?',forO:['Voor mezelf','Voor een bedrijf of organisatie'],
 emp:'Aantal medewerkers',intT:'Waar ben je in geïnteresseerd?',intL:'We openen de juiste plek en laten je weten als er iets nieuws is.',intO:['HR- en cv-hulp','Installatie en reparatie','Producten en apparaten'],
 notify:'Laat me nieuwe producten, prijsverlagingen en weer leverbare artikelen zien',back:'Terug',next:'Volgende',done:'Toon mijn opties',guestLbl:'Gast',meT:'Je gegevens',forget:'Vergeet mijn gegevens',save:'Opslaan',
 upT:'Updates',upEmpty:'Niets nieuws sinds je laatste bezoek.',upFirst:'Hier zie je nieuwe producten, prijsverlagingen en weer leverbare artikelen.',markRead:'Alles gelezen',close:'Sluiten',
 evNew:'Nieuw',evBack:'Weer leverbaar',evDrop:'Prijsverlaging',evOut:'Uitverkocht — in je offerte',evNews:'Van Sabino Solutions',nowWas:'nu {p}, was {o}',view:'Bekijk',viewQuote:'Bekijk offerte',
 liveBack:'{n} is weer leverbaar',liveNew:'Nieuw in de catalogus: {n}',liveOut:'{n} is net uitverkocht en uit je offerte gehaald',needName:'Vul je naam in om verder te gaan.'},
pap:{preview:'Wak e oferta',dlPdf:'Download PDF',prevLoad:'Preparando e ehempel…',prevFail:'E ehempel no por a karga. Bo por download e PDF tòg.',instQ:'Kuantu nos mester instalá awor?',instOf:'instalando {n} di {m} aparato',qdLine:'Deskuento pa kantidat ({p}% riba produkto, for di {n} pida)',altTry:'Purba esaki en bes:',sugT:'Hopi bes kumpra huntu ku {n}',sugAdd:'Agregá',rtHintH:'Bo a skohe {h} ora ({x}).',rtHintCheap:'Un retainer mensual pa e áreanan aki ta kosta {y} pa luna i ta inkluí mas o ménos 16–20 ora. Esei ta spar {s} pa luna.',rtHintGen:'Bo mester yudansa tur luna? Ku un retainer bo ta paga un preis fiho pa luna pa sosten di HR kontinuo.',rtHintEmp:'Yena bo kantidat di empleado den e retainer pa mira e preis.',rtHintBtn:'Kompará ku un retainer',draftT:'Sigui ku bo oferta?',draftL:'Bo tabata traha un oferta ku {n} pida ({x}).',draftGo:'Sigui',draftNew:'Kuminsá di nobo',reuse:'Usa atrobe',reused:'Oferta kargá ku e preisnan di awe.',accT:'Bo kuenta',accL:'Drenta pa warda bo datonan i ofertanan riba kualke aparato.',google:'Sigui ku Google',or:'òf ku email',email:'Email',pass:'Kontraseña',signIn:'Drenta',signUp:'Traha kuenta',forgot:'Lubidá bo kontraseña?',resetSent:'Nos a manda un link pa {e}.',noAcc:'Sigui sin kuenta',signedAs:'Drentá komo {e}',signOut:'Sali',saveAll:'Drenta pa warda bo datonan riba tur bo aparatonan',myQ:'Mi ofertanan',myQEmpty:'Ainda no tin oferta wardá. Un oferta ta keda wardá ora bo download e òf manda e via WhatsApp.',autoQ2:'Bo a skohe {n} aparato, pues por lo ménos {t} ta apliká.',qSent:'Sabino Solutions a risibí bo oferta.',qFail:'Bo oferta no por a wòrdu mandá pa Sabino Solutions. Chèk bo internet i purba atrobe.',aboutLa:'Nos ta usa esaki pa yena bo ofertanan.',err:{'bad-email':'Chèk e email.',wrong:'E email òf kontraseña no ta korekto.',exists:'Tin un kuenta kaba ku e email aki. Drenta.',weak:'Usa un kontraseña di por lo ménos 6 karakter.',busy:'Hopi purba. Warda un ratu i purba atrobe.',offline:'No tin konekshon ku internet.',closed:'Drenta a wòrdu kanselá.',other:'E no a bai bon. Purba atrobe.'},hi:'Halo {name}, kiko nos por hasi pa bo?',hiG:'Kiko nos por hasi pa bo?',onbT:'Bon biní na Sabino Solutions',onbL:'Sosten di HR, instalashon i drechamentu, i aparato inteligente na Boneiru. Haña un preis kla den un minüt.',
 how:['Bisa nos kiko bo mester, òf wak e katálogo','Mira bo oferta yena miéntras bo ta skohe','Download e komo PDF òf manda e pa nos via WhatsApp'],
 start:'Kuminsá',guest:'Sigui komo bishitante',aboutT:'Tokante bo',aboutL:'Nos ta usa esaki pa yena bo ofertanan. E ta keda riba e aparato aki.',forWho:'Pa ken e oferta ta?',forO:['Pa mi mes','Pa un kompania òf organisashon'],
 emp:'Kantidat di empleado',intT:'Den kiko bo ta interesá?',intL:'Nos ta habri e lugá korekto i ta laga bo sa ora tin algu nobo.',intO:['Yudansa ku HR i CV','Instalashon i drechamentu','Produkto i aparato'],
 notify:'Mustra mi produkto nobo, preis mas abou i artíkulo ku ta disponibel atrobe',back:'Bèk',next:'Siguiente',done:'Mustra mi opshonnan',guestLbl:'Bishitante',meT:'Bo datonan',forget:'Lubidá mi datonan',save:'Warda',
 upT:'Notisia',upEmpty:'Nada nobo for di bo último bishita.',upFirst:'Aki bo ta mira produkto nobo, preis mas abou i artíkulo disponibel atrobe.',markRead:'Tur lesá',close:'Sera',
 evNew:'Nobo',evBack:'Disponibel atrobe',evDrop:'Preis mas abou',evOut:'Agotá — den bo oferta',evNews:'For di Sabino Solutions',nowWas:'awor {p}, tabata {o}',view:'Wak',viewQuote:'Wak oferta',
 liveBack:'{n} ta disponibel atrobe',liveNew:'Nobo den e katálogo: {n}',liveOut:'{n} a bira agotá i a sali for di bo oferta',needName:'Yena bo nòmber pa sigui.'}};
const t2=k=>T2[S.lang][k];
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let PROF=LS.get('ss_profile',null);   // {name,phone,kind:0|1,org,pos,emp,int:[0,1,2],notify}
let NEWS=null;
const EV={list:[],ready:false,newsReady:false};
let prevP=null;
const AU=window.SS_AUTH||{on:false,user:null,onChange(){}};
const IS_ADMIN_PAGE=!!window.SS_ADMIN;

/* profile -> quote fields */
function applyProfile(){if(!PROF)return;
 S.name=PROF.name||'';S.phone=PROF.phone||'';$('nm').value=S.name;$('ph').value=S.phone;
 if(PROF.kind===1){S.org=PROF.org||'';S.pos=PROF.pos||'';$('org').value=S.org;$('pos').value=S.pos;if(PROF.emp>0)S.rt.emp=PROF.emp}
 if(S.phone)$('ph').dispatchEvent(new Event('input'))}
function startView(){const I=PROF?.int||[];
 if(I.length===1&&I[0]===2){S.mode='browse';S.main='products';S.cat=null}
 else if(I.length===1&&I[0]===0){S.mode='browse';S.main='services';S.cat='hr'}
 else S.mode='problem'}
function saveProfile(p){PROF=p;LS.set('ss_profile',p);
 const u=AU.user;if(u&&db)db.doc('users/'+u.uid).set({prof:p,email:u.email||'',updated:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).catch(e=>console.warn(e))}

let OB={step:0,d:{}};
/* accounts: load the profile saved with the account */
let lastUid=null;
AU.onChange(async u=>{const uid=u?u.uid:null;if(uid===lastUid)return;lastUid=uid;afterRender();
 if(!u||IS_ADMIN_PAGE)return;if(!db)db=await cuse('db');if(!db)return;
 try{const sn=await db.doc('users/'+u.uid).get();const p=sn.exists&&sn.data().prof;
  if(p){const first=!PROF;PROF=p;LS.set('ss_profile',p);LS.set('ss_onb','done');applyProfile();if(first)startView();render();
   if(OB.acc&&$('sheetRoot').innerHTML){OB.acc=false;closeSheet()}}
  else{if(PROF)saveProfile(PROF);
   if(OB.acc&&$('sheetRoot').innerHTML){OB.acc=false;OB.d.name=OB.d.name||u.displayName||'';OB.step=2;drawOnb()}}}
 catch(e){console.warn(e)}});

/* onboarding sheet: 0 welcome · 1 account · 2 about you · 3 interests */
function openOnb(step){OB={step:step||0,d:{name:'',phone:'',kind:0,org:'',pos:'',emp:'',int:[],notify:true,...(PROF||{})}};drawOnb()}
function closeSheet(){$('sheetRoot').innerHTML='';draftOk=true;document.body.style.overflow=''}
function sheet(html){$('sheetRoot').innerHTML=`<div class="scrim" id="scrim"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`;document.body.style.overflow='hidden'}
function pips(n){return`<div class="pips">${[0,1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`}
const G_ICON='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function drawOnb(){const d=OB.d,s=OB.step,u=AU.user;let h='';
 const head=(ti,le)=>`<div class="hd"><img alt="" src="${IMG.hr2}"><h2>${esc(ti)}</h2>${le?`<p>${esc(le)}</p>`:''}${pips(s)}</div>`;
 if(s===0)h=head(t2('onbT'),t2('onbL'))+`<div class="bd"><ol class="how">${t2('how').map((x,i)=>`<li><b>${i+1}</b><span>${esc(x)}</span></li>`).join('')}</ol>
  <div class="f" style="margin:18px 0 0"><label for="obLang">Language · Taal · Idioma</label><select class="in" id="obLang">${[['en','English'],['nl','Nederlands'],['pap','Papiamentu']].map(([k,l])=>`<option value="${k}"${S.lang===k?' selected':''}>${l}</option>`).join('')}</select></div></div>
  <div class="ft"><button class="btn ghost" data-ob="guest">${esc(t2('guest'))}</button><button class="btn" data-ob="next">${esc(t2('start'))}</button></div>`;
 if(s===1)h=head(t2('accT'),t2('accL'))+`<div class="bd">
  <button class="btn ghost gbtn" data-ob="google">${G_ICON}<span>${esc(t2('google'))}</span></button>
  <p class="orl"><span>${esc(t2('or'))}</span></p>
  <div class="f"><label for="obEm">${esc(t2('email'))}</label><input type="email" id="obEm" autocomplete="email" value="${esc(OB.em||'')}"></div>
  <div class="f"><label for="obPw">${esc(t2('pass'))}</label><input type="password" id="obPw" autocomplete="current-password"></div>
  <div class="row" style="margin-top:4px"><button class="btn" data-ob="signin">${esc(t2('signIn'))}</button><button class="btn ghost" data-ob="signup">${esc(t2('signUp'))}</button></div>
  <p class="note" style="margin-top:10px"><button class="lnk" data-ob="reset">${esc(t2('forgot'))}</button></p>
  <p class="note" id="obErr" role="alert"></p></div>
  <div class="ft"><button class="btn ghost" data-ob="back">${esc(t2('back'))}</button><button class="btn ghost" data-ob="noacc">${esc(t2('noAcc'))}</button></div>`;
 if(s===2)h=head(PROF?t2('meT'):t2('aboutT'),u?t2('aboutLa'):t2('aboutL'))+`<div class="bd">
  ${AU.on?(u?`<div class="acct"><span>${esc(t2('signedAs').replace('{e}',u.email||u.displayName||''))}</span><span class="row" style="margin:0"><button class="btn ghost sm" data-ob="myq">${esc(t2('myQ'))}</button><button class="btn ghost sm" data-ob="signout">${esc(t2('signOut'))}</button></span></div>`
   :`<div class="acct"><span>${esc(t2('saveAll'))}</span><button class="btn ghost sm" data-ob="toacc">${esc(t2('signIn'))}</button></div>`):''}
  <div class="f"><label for="obN">${esc(t('name'))}</label><input type="text" id="obN" autocomplete="name" value="${esc(d.name)}"></div>
  <div class="f"><label for="obP">${esc(t('phone'))}</label><input type="tel" id="obP" autocomplete="tel" placeholder="+599 7XX XXXX" value="${esc(d.phone)}"></div>
  <p class="note" style="margin:4px 0 8px">${esc(t2('forWho'))}</p><div class="opts">${t2('forO').map((o,i)=>`<button class="opt" data-obk="${i}" aria-pressed="${d.kind===i}"><span>${esc(o)}</span></button>`).join('')}</div>
  <div ${d.kind===1?'':'hidden'} style="margin-top:12px"><div class="g2"><div class="f"><label for="obO">${esc(t('org'))}</label><input type="text" id="obO" value="${esc(d.org)}"></div><div class="f"><label for="obR">${esc(t('pos'))}</label><input type="text" id="obR" value="${esc(d.pos)}"></div></div>
  <div class="f"><label for="obE">${esc(t2('emp'))}</label><input type="number" id="obE" min="1" step="1" inputmode="numeric" value="${esc(d.emp||'')}"></div></div>
  <p class="note" id="obErr"></p></div>
  <div class="ft"><button class="btn ghost" data-ob="${PROF?'close':'back'}">${esc(PROF?t2('close'):t2('back'))}</button><button class="btn" data-ob="next">${esc(t2('next'))}</button></div>`;
 if(s===3)h=head(t2('intT'),t2('intL'))+`<div class="bd"><div class="opts">${t2('intO').map((o,i)=>`<button class="opt" data-obi="${i}" aria-pressed="${d.int.includes(i)}"><span>${esc(o)}</span></button>`).join('')}</div>
  <label class="chk" style="margin-top:16px"><input type="checkbox" id="obNt"${d.notify!==false?' checked':''}><span>${esc(t2('notify'))}</span></label>
  ${PROF&&!u?`<div class="row"><button class="btn ghost sm" data-ob="forget">${esc(t2('forget'))}</button></div>`:''}</div>
  <div class="ft"><button class="btn ghost" data-ob="back">${esc(t2('back'))}</button><button class="btn" data-ob="done">${esc(PROF?t2('save'):t2('done'))}</button></div>`;
 sheet(h)}
function readOnb(){const d=OB.d,g=id=>$(id)?.value.trim();
 if(OB.step===1)OB.em=g('obEm')||'';
 if(OB.step===2){d.name=g('obN')||'';d.phone=g('obP')||'';if($('obO')){d.org=g('obO')||'';d.pos=g('obR')||'';d.emp=parseInt(g('obE'),10)||''}}
 if(OB.step===3&&$('obNt'))d.notify=$('obNt').checked}
function obErr(code){const e=$('obErr');if(e)e.textContent=code?(t2('err')[code]||t2('err').other):''}
async function accAction(a){readOnb();const em=OB.em,pw=$('obPw')?.value||'';let r=null;
 document.querySelectorAll('.sheet .btn').forEach(b=>b.disabled=true);obErr(null);OB.acc=true;
 if(a==='google')r=await AU.google();
 else if(a==='reset'){if(!em)r='bad-email';else{r=await AU.reset(em);if(!r){document.querySelectorAll('.sheet .btn').forEach(b=>b.disabled=false);$('obErr').textContent=t2('resetSent').replace('{e}',em);return}}}
 else r=await(a==='signup'?AU.signUp(em,pw):AU.signIn(em,pw));
 if(!$('obErr'))return;document.querySelectorAll('.sheet .btn').forEach(b=>b.disabled=false);
 if(r){OB.acc=false;if(r!=='closed')obErr(r)}}
document.addEventListener('change',e=>{if(e.target.id==='obLang'){setLang(e.target.value);drawOnb()}if(e.target.id==='langSel')setLang(e.target.value)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='obPw'){e.preventDefault();accAction('signin')}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ob],[data-obk],[data-obi],[data-up],[data-upgo]');
 if(!b){if(e.target.id==='scrim'&&(PROF||LS.get('ss_onb',null)))closeSheet();return}
 const d=OB.d;
 if(b.dataset.obk!==undefined){readOnb();d.kind=+b.dataset.obk;return drawOnb()}
 if(b.dataset.obi!==undefined){readOnb();const i=+b.dataset.obi;d.int=d.int.includes(i)?d.int.filter(x=>x!==i):[...d.int,i];return drawOnb()}
 const a=b.dataset.ob;
 if(a==='guest'){LS.set('ss_onb','guest');closeSheet();startView();render();return}
 if(a==='close'){closeSheet();return}
 if(['google','signin','signup','reset'].includes(a))return accAction(a);
 if(a==='noacc'){OB.step=2;return drawOnb()}
 if(a==='toacc'){readOnb();OB.step=1;return drawOnb()}
 if(a==='signout'){AU.signOut();PROF=null;LS.set('ss_profile',null);closeSheet();render();return}
 if(a==='myq')return openMyQuotes();
 if(a==='back'){readOnb();OB.step--;if(OB.step===1&&(!AU.on||AU.user))OB.step=0;return drawOnb()}
 if(a==='next'){readOnb();if(OB.step===2&&!d.name){$('obErr').textContent=t2('needName');$('obN').focus();return}
  OB.step++;if(OB.step===1&&(!AU.on||AU.user))OB.step=2;return drawOnb()}
 if(a==='forget'){PROF=null;LS.set('ss_profile',null);LS.set('ss_onb',null);S.name=S.phone=S.org=S.pos='';['nm','ph','org','pos'].forEach(i=>$(i).value='');S.ret=false;closeSheet();render();openOnb(0);return}
 if(a==='done'){readOnb();const first=!PROF;saveProfile({name:d.name,phone:d.phone,kind:d.kind,org:d.org,pos:d.pos,emp:d.emp,int:d.int,notify:d.notify});LS.set('ss_onb','done');closeSheet();applyProfile();if(first)startView();render();computeEvents();return}
 if(b.dataset.up==='read'){markRead();return openUpdates()}
 if(b.dataset.up==='close'){closeSheet();return}
 if(b.dataset.up==='me'){return openOnb(2)}
 if(b.dataset.upgo){const p=byId(b.dataset.upgo);closeSheet();if(p){S.mode='browse';const c=catOf(p.c);if(c){S.main=c.main;S.cat=c.id}render();$('browseStep').scrollIntoView({behavior:'smooth'})}}});

/* language */
function setLang(l){if(!T[l])return;S.lang=l;try{localStorage.setItem('ss_lang',l)}catch(x){}render()}

/* quotes: saved for Sabino Solutions (and for the customer's account) when downloaded or sent */
let lastSent='';
function quoteDoc(via){const Q=currentSnap();const u=AU.user;const cut=(x,n)=>String(x||'').slice(0,n);
 return{qno:Q.qno,uid:u?u.uid:null,email:u&&u.email||null,name:cut(Q.name,120),phone:cut(Q.phone,40),org:cut(Q.org,120),pos:cut(Q.pos,120),lang:Q.lang,
  lines:Q.lines.slice(0,50).map(l=>({t:cut(l.t,300),v:l.v,sub:cut(l.sub,300),m:l.m})),total:Q.total,from:Q.from,monthly:Q.monthly,terms:Q.terms.slice(0,12).map(x=>cut(x,600)),
  prob:cut(Q.prob,600),rt:Q.rt,st8:stateSnap(),via,st:'new',ts:firebase.firestore.FieldValue.serverTimestamp()}}
async function sendQuote(via){if(!db||IS_ADMIN_PAGE)return;if(!S.name.trim()||S.phone.replace(/\D/g,'').length<7)return;
 const q=quoteDoc(via);const sig=JSON.stringify([q.name,q.phone,q.lines,q.total,q.monthly]);if(sig===lastSent)return;
 try{await db.collection('quotes').add(q);lastSent=sig;sentState=JSON.stringify(q.st8);LS.set('ss_draft',null);toast(t2('qSent'))}catch(e){console.warn(e);toast(t2('qFail'))}}
$('pdf').addEventListener('click',()=>sendQuote('pdf'));
// WhatsApp: save the quote first, then open WhatsApp (otherwise the phone switches apps before it is saved)
$('wa').addEventListener('click',e=>{const a=$('wa');if(a.getAttribute('aria-disabled')==='true'){e.preventDefault();$('pdfMsg').textContent=t('fill');return}
 if(!db||IS_ADMIN_PAGE)return;e.preventDefault();const url=a.href;let w=null;try{w=window.open('about:blank','_blank')}catch(x){}
 Promise.race([sendQuote('whatsapp'),new Promise(r=>setTimeout(r,4000))]).then(()=>{if(w&&!w.closed)w.location.href=url;else location.href=url})});
let MYQ=[];
async function openMyQuotes(){const u=AU.user;let L=[];
 sheet(`<div class="hd"><h2>${esc(t2('myQ'))}</h2></div><div class="bd"><p class="note">…</p></div>`);
 try{const sn=await db.collection('quotes').where('uid','==',u.uid).limit(50).get();L=sn.docs.map(x=>x.data()).sort((a,b)=>(b.ts?.seconds||0)-(a.ts?.seconds||0))}catch(e){console.warn(e)}MYQ=L;
 const row=(q,i)=>`<div class="ev"><div style="flex:1"><div class="k">${esc(q.qno)} · ${q.ts?esc(new Date(q.ts.seconds*1000).toLocaleDateString()):''}</div>
  ${q.lines.map(l=>`<div class="note">${esc(l.t)}: ${esc(usd(l.v))}${l.m?' '+esc(t('rtMonth')):''}</div>`).join('')}
  <b>${q.total?esc(t('total'))+' '+esc(usd(q.total)):''}${q.total&&q.monthly?' + ':''}${q.monthly?esc(usd(q.monthly))+' '+esc(t('rtMonth')):''}</b><div class="row" style="margin:8px 0 0"><button class="btn ghost sm" data-pvq="${i}">${esc(t2('preview'))}</button>${q.st8?`<button class="btn ghost sm" data-reuse="${i}">${esc(t2('reuse'))}</button>`:''}</div></div></div>`;
 sheet(`<div class="hd"><h2>${esc(t2('myQ'))}</h2></div><div class="bd">${L.length?L.map(row).join(''):`<p class="note">${esc(t2('myQEmpty'))}</p>`}</div>
  <div class="ft"><button class="btn ghost" data-up="me">${esc(t2('back'))}</button><button class="btn" data-up="close">${esc(t2('close'))}</button></div>`)}

/* ---------- smart suggestions ---------- */
function altFor(p){const c=P.filter(x=>x.id!==p.id&&x.c===p.c&&!x.so&&!isAcc(x));c.sort((a,b)=>Math.abs(a.p-p.p)-Math.abs(b.p-p.p));return c[0]||null}
function rtHint(p){const ks=Object.keys(S.cart).filter(k=>k.startsWith('hrc:'));const H=ks.reduce((n,k)=>n+(+S.cart[k]||0),0);if(H<8)return'';
 const x=H*p.p,areas=ks.map(k=>k.slice(4)),emp=S.rt.emp||(PROF&&PROF.emp)||null;let msg=t2('rtHintH').replace('{h}',H).replace('{x}',usd(x))+' ';
 if(emp>0){const mode=emp>smTop()?'pick':'full';const rp=retPrice(areas,HRS[0],S.rt.term,emp,mode);if(rp&&rp.price<x)msg+=t2('rtHintCheap').replace('{y}',usd(rp.price)).replace('{s}',usd(x-rp.price));else msg+=t2('rtHintGen')}
 else msg+=t2('rtHintGen')+' '+t2('rtHintEmp');
 return`<div class="ai hint"><span>${esc(msg)}</span><div class="row" style="margin:8px 0 0"><button class="btn sm" data-rtopen="1" data-rtfrom="1">${esc(t2('rtHintBtn'))}</button></div></div>`}
function drawSug(){const box=$('sugBar');if(!box)return;const p=S.lastAdd&&byId(S.lastAdd);
 const L=p&&S.cart[p.id]?sugOf(p).map(byId).filter(x=>x&&!x.so&&!S.cart[x.id]):[];
 if(!L.length){box.hidden=true;box.innerHTML='';return}
 box.hidden=false;box.innerHTML=`<div class="sugin"><div class="sugh"><b>${esc(t2('sugT').replace('{n}',nm(p)))}</b><button class="x" data-sugx="1" aria-label="${esc(t2('close'))}">×</button></div>
  ${L.slice(0,2).map(x=>`<div class="sugr"><img alt="" src="${esc(pic(x))}"><span>${esc(nm(x))}<br><b>${usd(x.p)}</b></span><button class="btn sm" data-a="${x.id}" data-sugfrom="${p.id}">${esc(t2('sugAdd'))}</button></div>`).join('')}</div>`}
/* choices snapshot: drafts and "use again" */
function stateSnap(){const k=['cart','addInst','tech','techKind','q1','q2','instN','bought','cv','mode','main','cat','rtOpen','hrcOpen'];const o={};for(const x of k)o[x]=S[x];o.rt=JSON.parse(JSON.stringify(S.rt));o.ai=S.ai?{kind:S.ai.kind,products:S.ai.products||[],summary:S.ai.summary||''}:null;o.prob=$('prob').value.slice(0,1500);return o}
function applySnap(o){if(!o)return;for(const[k,v]of Object.entries(o))if(k!=='prob'&&k in S)S[k]=k==='cart'?{...v}:v;$('prob').value=o.prob||'';S.lastAdd=null}
let draftOk=false,sentState='';
function saveDraft(){if(!draftOk||IS_ADMIN_PAGE)return;const{L,total,monthly}=calc();const n=L.filter(l=>l.v!=null).length;
 if(!n){LS.set('ss_draft',null);return}const st=stateSnap();const sig=JSON.stringify(st);if(sig===sentState)return;LS.set('ss_draft',{when:Date.now(),n,x:total||monthly,mo:!total&&!!monthly,st})}
function offerDraft(){const d=LS.get('ss_draft',null);if(!d||!d.st||Date.now()-d.when>30*864e5||Object.keys(S.cart).length){draftOk=true;return false}
 sheet(`<div class="hd"><img alt="" src="${IMG.hr2}"><h2>${esc(t2('draftT'))}</h2><p>${esc(t2('draftL').replace('{n}',d.n).replace('{x}',usd(d.x)+(d.mo?' / '+t('rtMonth'):'')))}</p></div>
  <div class="ft"><button class="btn ghost" data-dr="new">${esc(t2('draftNew'))}</button><button class="btn" data-dr="go">${esc(t2('draftGo'))}</button></div>`);return true}
document.addEventListener('click',e=>{const b=e.target.closest('[data-inst],[data-sugx],[data-dr],[data-reuse],[data-rtfrom]');if(!b)return;const d=b.dataset;
 if(d.inst){const n=devCount();S.instN=Math.max(1,Math.min(n,instCount()+(+d.inst)));if(S.instN>=n)S.instN=null;const m=minQ2();if(S.q2!=null&&S.q2>m&&+d.inst<0)S.q2=m;return render()}
 if(d.sugx){S.lastAdd=null;return drawSug()}
 if(d.dr){const dr=LS.get('ss_draft',null);draftOk=true;closeSheet();if(d.dr==='go'&&dr){applySnap(dr.st);render()}else{LS.set('ss_draft',null)}return}
 if(d.reuse!==undefined){const q=MYQ[+d.reuse];if(q&&q.st8){applySnap(q.st8);closeSheet();render();toast(t2('reused'));$('ticket').scrollIntoView({behavior:'smooth'})}return}
 if(d.rtfrom){const ks=Object.keys(S.cart).filter(k=>k.startsWith('hrc:')).map(k=>k.slice(4));if(ks.length)S.rt.areas=ks;if(!S.rt.emp&&PROF&&PROF.emp>0)S.rt.emp=PROF.emp;S.rt.hours=HRS[0]}},true);

/* quote preview: the real PDF, drawn as pages (works on phones too) */
const asQ=q=>({...q,when:q.ts&&q.ts.seconds?q.ts.seconds*1000:(q.ts&&q.ts.toDate?q.ts.toDate().getTime():Date.now()),terms:q.terms||[],lines:(q.lines||[]).map(l=>({sub:'',...l}))});
let PDFJS=null;
function loadPdfjs(){if(PDFJS)return PDFJS;const B='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
 PDFJS=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=B+'pdf.min.js';sc.onload=()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc=B+'pdf.worker.min.js';res(window.pdfjsLib)};sc.onerror=()=>{PDFJS=null;rej(new Error('pdfjs'))};document.head.appendChild(sc)});return PDFJS}
const PV={};
async function openPreview(Q,opt){PV.Q=Q;PV.opt=opt||{};
 sheet(`<div class="hd"><h2>${esc(t('quote'))} ${esc(Q.qno)}</h2></div><div class="bd pvbd"><div id="pvPages"><p class="note">${esc(t2('prevLoad'))}</p></div><p class="note" id="pvMsg" role="status"></p></div>
  <div class="ft"><button class="btn ghost" data-pv="back">${esc(PV.opt.back?t2('back'):t2('close'))}</button>${PV.opt.noDownload?'':`<button class="btn" data-pv="dl">${esc(t2('dlPdf'))}</button>`}</div>`);
 $('sheetRoot').querySelector('.sheet').classList.add('wide');
 const d=buildPdf(Q);const box=$('pvPages');if(!d){box.innerHTML=`<p class="note">${esc(t('pdfNo'))}</p>`;return}
 try{const lib=await loadPdfjs();const doc=await lib.getDocument({data:d.output('arraybuffer')}).promise;if(PV.Q!==Q)return;box.innerHTML='';
  const W=Math.max(280,box.clientWidth||320),dpr=Math.min(2,window.devicePixelRatio||1);
  for(let n=1;n<=doc.numPages;n++){const pg=await doc.getPage(n);const v0=pg.getViewport({scale:1});const v=pg.getViewport({scale:W*dpr/v0.width});
   const c=document.createElement('canvas');c.width=v.width;c.height=v.height;c.className='pvpage';c.setAttribute('aria-label',t('quote')+' '+Q.qno+' · '+n+'/'+doc.numPages);box.appendChild(c);
   await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;if(PV.Q!==Q)return}}
 catch(e){console.warn(e);const url=d.output('bloburl');box.innerHTML=`<iframe class="pvframe" title="${esc(t('quote'))}" src="${url}"></iframe><p class="note">${esc(t2('prevFail'))}</p>`}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-pv],[data-pvq],#prevBtn');if(!b)return;
 if(b.id==='prevBtn')return openPreview(currentSnap(),{current:true});
 if(b.dataset.pvq!==undefined){const q=MYQ[+b.dataset.pvq];if(q)openPreview(asQ(q),{back:openMyQuotes});return}
 if(b.dataset.pv==='back'){const f=PV.opt.back;PV.Q=null;if(f)f();else closeSheet();return}
 if(b.dataset.pv==='dl'){const m=$('pvMsg');
  if(PV.opt.current){if(!S.name.trim()||S.phone.replace(/\D/g,'').length<7){m.textContent=t('fill');return}
   b.disabled=true;m.textContent=await savePdf(currentSnap());$('pdfMsg').textContent=m.textContent;sendQuote('pdf');b.disabled=false;return}
  b.disabled=true;m.textContent=await savePdf(PV.Q);b.disabled=false}});

/* updates (notifications) */
const snapOf=()=>Object.fromEntries(P.map(p=>[p.id,{p:+p.p||0,so:!!p.so}]));
function computeEvents(){if(!EV.ready)return;const seen=LS.get('ss_seen',null),wantShop=!PROF||PROF.notify!==false;const L=[];
 if(seen){for(const p of P){const o=seen[p.id];const inCart=!!S.cart[p.id];
   if(!o){if(wantShop&&!p.so)L.push({k:'new',p});continue}
   if(o.so&&!p.so&&wantShop)L.push({k:'back',p});
   else if(!p.so&&(+p.p||0)<o.p&&wantShop)L.push({k:'drop',p,o:o.p});
   if(p.so&&!o.so&&inCart)L.push({k:'out',p})}}
 else LS.set('ss_seen',snapOf());
 const nr=LS.get('ss_newsSeen',null);if(NEWS&&NEWS.on&&NEWS.id&&NEWS.id!==nr)L.unshift({k:'news'});
 EV.list=L;drawBell()}
function markRead(){LS.set('ss_seen',snapOf());if(NEWS?.id)LS.set('ss_newsSeen',NEWS.id);EV.list=[];drawBell()}
function drawBell(){const n=EV.list.length,d=$('bellDot');d.hidden=!n;d.textContent=n>9?'9+':n;
 if(n&&document.hidden&&'Notification' in window&&Notification.permission==='granted'&&!drawBell.sent){drawBell.sent=1;try{new Notification('Sabino Solutions',{body:t2('upT')+': '+n,icon:'icon-192.png'})}catch(e){}}}
function openUpdates(){const L=EV.list;const first=!LS.get('ss_seen',null);
 const row=e=>{if(e.k==='news'){const txt=NEWS[S.lang]||NEWS.en||'';return`<div class="ev"><div class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M16 8a5 5 0 0 1 0 8"/></svg></div><div><div class="k">${esc(t2('evNews'))}</div><div style="white-space:pre-wrap">${esc(txt)}</div></div></div>`}
  const p=e.p;const k={new:t2('evNew'),back:t2('evBack'),drop:t2('evDrop'),out:t2('evOut')}[e.k];
  return`<div class="ev${e.k==='out'?' n':''}"><img alt="" src="${esc(pic(p))}"><div><div class="k">${esc(k)}</div><b>${esc(nm(p))}</b><div class="note">${e.k==='drop'?esc(t2('nowWas').replace('{p}',usd(+p.p)).replace('{o}',usd(e.o))):esc(usd(+p.p))}</div>${e.k!=='out'?`<button class="btn ghost sm" style="margin-top:6px" data-upgo="${esc(p.id)}">${esc(t2('view'))}</button>`:''}</div></div>`};
 sheet(`<div class="hd"><h2>${esc(t2('upT'))}</h2></div><div class="bd">${L.length?L.map(row).join(''):`<p class="note">${esc(first?t2('upFirst'):t2('upEmpty'))}</p>`}</div>
  <div class="ft"><button class="btn ghost" data-up="close">${esc(t2('close'))}</button>${L.length?`<button class="btn" data-up="read">${esc(t2('markRead'))}</button>`:''}</div>`)}
function toast(m){$('toastRoot').innerHTML=`<div class="toast" role="status">${esc(m)}</div>`;clearTimeout(toast.t);toast.t=setTimeout(()=>$('toastRoot').innerHTML='',4200)}
function catalogueLoaded(){
 // live changes while the page is open
 if(prevP){const old=Object.fromEntries(prevP.map(p=>[p.id,p]));const msgs=[];
  for(const p of P){const o=old[p.id];
   if(o&&!o.so&&p.so&&S.cart[p.id]){delete S.cart[p.id];msgs.push(t2('liveOut').replace('{n}',nm(p)))}
   else if(PROF?.notify!==false){if(!o&&!p.so)msgs.push(t2('liveNew').replace('{n}',nm(p)));else if(o&&o.so&&!p.so)msgs.push(t2('liveBack').replace('{n}',nm(p)))}}
  if(msgs.length)toast(msgs[0])}
 prevP=P.map(p=>({...p}));EV.ready=true;computeEvents()}
function newsLoaded(){EV.newsReady=true;computeEvents()}
cuse('db').then(d=>{if(!d){EV.ready=true;computeEvents()}});

/* header + quote bar after each render */
function afterRender(){
 const nmTxt=(S.name||PROF?.name||'').trim();const first=nmTxt.split(/\s+/)[0];
 $('hiH').textContent=first?t2('hi').replace('{name}',first):t2('hiG');
 $('meAv').textContent=first?first[0].toUpperCase():'?';$('meLbl').textContent=first||t2('guestLbl');
 $('meBtn').classList.toggle('in',!!AU.user);
 $('langSel').value=S.lang;
 const{total,monthly,L}=calc();const any=L.length>0;$('qbar').classList.toggle('on',any);
 drawSug();saveDraft();
 const pb=$('prevBtn');if(pb){pb.textContent=t2('preview');pb.disabled=!L.some(l=>l.v!=null)}
 $('qbarT').textContent=usd(total||monthly)+(monthly&&!total?' / '+t('rtMonth'):'');$('qbarBtn').textContent=t2('viewQuote')}
$('qbarBtn').onclick=()=>$('ticket').scrollIntoView({behavior:'smooth'});
$('bellBtn').onclick=()=>{openUpdates();if('Notification' in window&&Notification.permission==='default'&&PROF?.notify!==false)Notification.requestPermission().catch(()=>{})};
$('meBtn').onclick=()=>openOnb(2);
$('nm').addEventListener('input',()=>afterRender());

/* owner tools: only on the admin page, and only for admins */
if(IS_ADMIN_PAGE)cuse('user').then(async u=>{let ok=false;try{ok=!!u&&await u.canEdit()}catch(e){}
 if(!ok)return showGate();const s=document.createElement('script');s.src='admin.js';document.body.appendChild(s)});

/* admin sign-in gate */
function showGate(){const u=AU.user;const unver=u&&!u.emailVerified&&(u.providerData||[]).some(x=>x.providerId==='password');
 const msg=!AU.on?'Firebase is not connected yet. Fill in firebase-config.js first.':!u?'Sign in with your admin account.':unver?'Confirm your email address first: we send you a link, you tap it, then come back here and tap “I confirmed it”.':'You are signed in as '+esc(u.email||'')+', but this account has no admin rights.';
 sheet(`<div class="hd"><img alt="" src="${IMG.hr2}"><h2>Admin</h2><p>${msg}</p></div>
 <div class="bd">${!AU.on?'':u?(unver?`<div class="row"><button class="btn" data-g="verify">Send confirmation email</button><button class="btn ghost" data-g="check">I confirmed it</button></div>`:'')+`<div class="row"><button class="btn ghost" data-g="out">Sign out</button></div>`
  :`<button class="btn ghost gbtn" data-g="google">${G_ICON}<span>Continue with Google</span></button><p class="orl"><span>or with email</span></p>
  <div class="f"><label for="gEm">Email</label><input type="email" id="gEm" autocomplete="email"></div><div class="f"><label for="gPw">Password</label><input type="password" id="gPw" autocomplete="current-password"></div>
  <div class="row"><button class="btn" data-g="in">Sign in</button><button class="btn ghost" data-g="up">Create account</button></div>`}<p class="note" id="gErr" role="alert"></p><p class="note"><a href="./">Go to the customer app</a></p></div>`);
 $('sheetRoot').onclick=async e=>{const b=e.target.closest('[data-g]');if(!b)return;b.disabled=true;let r=null;const g=b.dataset.g;
  if(g==='google')r=await AU.google();else if(g==='in')r=await AU.signIn($('gEm').value.trim(),$('gPw').value);else if(g==='up')r=await AU.signUp($('gEm').value.trim(),$('gPw').value);
  else if(g==='verify'){r=await AU.verify();if(!r){b.disabled=false;$('gErr').textContent='Sent. Check your inbox (and spam), tap the link, then tap “I confirmed it”.';return}}
  else if(g==='check')r=await AU.refresh();else r=await AU.signOut();
  if(r){b.disabled=false;$('gErr').textContent=T2.en.err[r]||T2.en.err.other}else location.reload()}}

/* start */
if(IS_ADMIN_PAGE){if(location.hash!=='#admin')history.replaceState(null,'','#admin');render()}
else{applyProfile();
 if(PROF)startView();else S.mode='problem';
 render();
 // signed-in customers on a new device: wait briefly for their saved profile before showing the welcome
 const askOnb=()=>{if(!PROF&&!LS.get('ss_onb',null)&&!$('sheetRoot').innerHTML){draftOk=true;openOnb(0)}else if(!$('sheetRoot').innerHTML)offerDraft();else draftOk=true};
 if(AU.on)Promise.race([AU.ready.then(u=>u&&new Promise(r=>{const t=setInterval(()=>{if(PROF){clearInterval(t);r()}},100);setTimeout(()=>{clearInterval(t);r()},2500)})),new Promise(r=>setTimeout(r,3000))]).then(askOnb);
 else askOnb()}
