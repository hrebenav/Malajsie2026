// ► Tady se mění obsah webu. Vzhled a chování jsou v style.css a app.js.
const gm=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const RATE=5.35;
const BLOCKS={
  way:{t:'Cesta tam',c:'var(--kl)'},
  kl:{t:'Kuala Lumpur',w:'26.–28. 12.',c:'var(--kl)'},
  lgk:{t:'Langkawi',w:'28. 12. – 2. 1.',c:'var(--lgk)'},
  pen:{t:'Penang',w:'2.–4. 1.',c:'var(--pen)'},
  open:{t:'Cameron Highlands',w:'4.–6. 1.',c:'var(--open)'},
  sin:{t:'Singapur',w:'6.–8. 1.',c:'var(--kl)'},
  home:{t:'Cesta domů',c:'var(--kl)'}
};
const M={
  kl:gm('Regalia Residence, 2 Jalan Anjung Putra, Kuala Lumpur'),
  lav:gm('Lavigo Resort, Pantai Cenang, Langkawi'),
  thai:gm('Villa Thai, Jalan Bohor Tempoyak, Pantai Cenang, Langkawi'),
  beacon:gm('Beacon Executive Suites, 142 Jalan Sungai Pinang, George Town, Penang')
};
const DAYS=[
 {d:'2026-12-25',b:'way',t:'Odlet z Prahy',s:'10:30, přes Istanbul',li:['Na letišti být kolem 8:00, terminál 1','Praha 10:30, Istanbul Sabiha Gökçen 15:10, let PC304 trvá 2 h 40 min','Přestup 2 h 10 min','Istanbul 17:20, Kuala Lumpur 8:45 druhý den, let PC7615 trvá 10 h 25 min','Rohlíky a pití do letadla'],a:[['Letiště Praha',gm('Václav Havel Airport Prague Terminal 1')]]},
 {d:'2026-12-26',b:'kl',t:'Přílet do Kuala Lumpur',s:'přílet 8:45',li:['Po příletu pasová kontrola, k ní je potřeba vyplněná karta MDAC','Cesta do centra, oběd a potom check-in','Odpoledne bazén a aklimatizace, posun je +7 hodin'],n:'NaiBnB v Regalia Residence',a:[['Navigovat na ubytování',M.kl]]},
 {d:'2026-12-27',b:'kl',t:'Melaka a mešita Putra',s:'celodenní výlet z Kuala Lumpur',li:['Mešita Putra v Putrajayi, růžová mešita u jezera, leží po cestě na jih','Dál do Melaky, z Kuala Lumpur je to asi 2 hodiny','Do mešity zakrytá ramena a kolena, ženy i vlasy. Kolem poledne a odpoledne bývají pro návštěvníky přestávky na modlitbu'],n:'NaiBnB v Regalia Residence',a:[['Mešita Putra',gm('Putra Mosque Putrajaya')],['Melaka',gm('Jonker Street Melaka')]],tips:'kl'},
 {d:'2026-12-28',b:'kl',t:'Večer přelet na Langkawi',s:'odlet 20:05',li:['Dopoledne a odpoledne ještě v Kuala Lumpur, domluvit úschovu batohů po check-outu','Z centra vyrazit kolem 16:30, letiště je asi hodinu daleko','Odlet 20:05, přílet 21:10, let trvá 1 h 5 min'],w:'Lavigo má podle rezervačních webů check-in jen do 22:00. Napište jim předem, že dorazíte kolem 22:00.',n:'Lavigo Resort, Langkawi',a:[['Navigovat na Lavigo',M.lav]]},
 {d:'2026-12-29',b:'lgk',t:'Langkawi',s:'volný program',li:['Pláž Pantai Cenang, bazén, půjčení skútrů','V resortu je samoobslužná prádelna'],n:'Lavigo Resort',tips:'lgk'},
 {d:'2026-12-30',b:'lgk',t:'Langkawi',s:'volný program',li:['Dobrý den na lanovku a Sky Bridge, pokud bude jasno'],n:'Lavigo Resort',tips:'lgk'},
 {d:'2026-12-31',b:'lgk',t:'Stěhování a Silvestr',s:'přesun do Vila Thai',li:['Check-out z Laviga do 12:00, přesun do Vila Thai, k pláži je to asi 13 minut pěšky','Večer oslava na pláži Pantai Cenang'],n:'Vila Thai, Langkawi',a:[['Navigovat na Vila Thai',M.thai]],tips:'lgk'},
 {d:'2027-01-01',b:'lgk',t:'Nový rok na Langkawi',s:'volný program',li:['Dospat Silvestr, pláž, masáž'],n:'Vila Thai, Langkawi',tips:'lgk'},
 {d:'2027-01-02',b:'lgk',t:'Večer přelet do Penangu',s:'odlet 17:45',li:['Dopoledne ještě u moře','Na letišti být kolem 16:00','Odlet 17:45, let trvá asi 40 minut','Večer jídlo ve stáncích v George Townu'],n:'Beacon Executive Suites, George Town',a:[['Navigovat na Beacon',M.beacon],['Letiště Langkawi',gm('Langkawi International Airport')]]},
 {d:'2027-01-03',b:'pen',t:'George Town a okolí',s:'jediný celý den v Penangu',li:['Dopoledne staré město a street art','Odpoledne Penang Hill nebo chrám Kek Lok Si','Večer bazén a jídlo na Gurney Drive'],n:'Beacon Executive Suites, George Town',tips:'pen'},
 {d:'2027-01-04',b:'open',t:'Přes Ipoh do hor',s:'Penang, Ipoh, Cameron Highlands',li:['Z Penangu do Ipohu 2–3 hodiny','Zastávka v Ipohu: staré město, bílá káva, oběd','Odpoledne do Cameron Highlands, asi 2 hodiny, a tam přespat'],n:'Cameron Highlands, zatím nezarezervováno',a:[['Ipoh',gm('Concubine Lane Ipoh')],['Tanah Rata',gm('Tanah Rata Cameron Highlands')]],tips:'road'},
 {d:'2027-01-05',b:'open',t:'Hory a zpátky do Kuala Lumpur',s:'odpoledne přejezd',li:['Ráno čajové plantáže. Je tu chladněji, hodí se mikina','Potom do Kuala Lumpur, autobus jede asi 4,5 hodiny'],n:'Kuala Lumpur, zatím nezarezervováno',tips:'road'},
 {d:'2027-01-06',b:'sin',t:'Přelet do Singapuru',s:'let zatím nekoupený',li:['Před cestou vyplnit SG Arrival Card','Večer světelná show v Gardens by the Bay','Kdo do Singapuru neletí, má do 8. 1. večer volno, třeba na moře. V lednu spíš na západním pobřeží, na východě je monzun'],n:'Singapur, zatím nezarezervováno',tips:'sin'},
 {d:'2027-01-07',b:'sin',t:'Singapur',s:'celý den',li:['Marina Bay, čtvrti Chinatown a Little India','Jídlo v hawker centrech, je nejlevnější'],n:'Singapur, zatím nezarezervováno',tips:'sin'},
 {d:'2027-01-08',b:'sin',t:'Ze Singapuru do Kuala Lumpur',s:'na letišti ve 23:00',li:['Pro návrat do Malajsie vyplnit novou kartu MDAC','Přilétejte nejpozději kolem 20:00, ať máte rezervu na zpoždění','Qatar odlétá z terminálu 1. Pokud přiletíte na terminál 2, přejíždí se mezi nimi vlakem','Sraz všech nejpozději ve 23:00 na terminálu 1'],w:'Domů letíte už v noci z pátku na sobotu, ve 2:00. Na páteční noc hotel nepotřebujete.',a:[['KLIA, terminál 1',gm('KLIA Terminal 1')]]},
 {d:'2027-01-09',b:'home',t:'Domů přes Dauhá',s:'odlet 2:00, Praha 12:55',li:['Kuala Lumpur 2:00, Dauhá 4:45, let trvá 7 h 45 min','Přestup 3 h 55 min','Dauhá 8:40, Praha 12:55, let trvá 6 h 15 min'],a:[]}
];
// t = čistá doba letu po přepočtu časových pásem (Praha +1, Istanbul a Dauhá +3, Malajsie +8)
const FLIGHTS=[
 {d:'pá 25. 12.',f:['10:30','Praha, T1'],to:['15:10','Istanbul Sabiha Gökçen'],t:'2 h 40 min',n:'Pegasus PC304. V Istanbulu je o 2 hodiny víc než v Praze. Přestup 2 h 10 min. Odbavené zavazadlo v ceně. Online check-in je otevřený od 18. 12.'},
 {d:'pá 25. 12.',f:['17:20','Istanbul Sabiha Gökçen'],to:['8:45','Kuala Lumpur, so 26. 12.'],t:'10 h 25 min',n:'Pegasus PC7615. V Malajsii je o 5 hodin víc než v Istanbulu. Celá cesta z Prahy i s přestupem trvá 15 h 15 min.'},
 {d:'po 28. 12.',f:['20:05','Kuala Lumpur'],to:['21:10','Langkawi'],t:'1 h 5 min',n:'Podle času jde nejspíš o AirAsia AK6326, a tedy terminál 2. Ověřte na letence. Jen příruční zavazadlo.'},
 {d:'so 2. 1.',f:['17:45','Langkawi'],to:['18:25','Penang'],t:'asi 40 min',n:'Čas příletu je odhad podle délky letu. Jen příruční zavazadlo.'},
 {d:'so 9. 1.',f:['2:00','Kuala Lumpur, T1'],to:['4:45','Dauhá'],t:'7 h 45 min',n:'V Dauhá je o 5 hodin méně než v Malajsii. Qatar Airways QR849. Odbavené zavazadlo 25 kg v ceně.'},
 {d:'so 9. 1.',f:['8:40','Dauhá'],to:['12:55','Praha, T1'],t:'6 h 15 min',n:'V Praze je o 2 hodiny méně než v Dauhá. Celá cesta domů i s přestupem trvá 17 h 55 min. Qatar Airways QR291. Online check-in se otevírá 48 hodin předem.'}
];
const STAYS=[
 {n:'NaiBnB in Regalia Residence',w:'26.–28. 12., 2 noci',ok:'Zarezervováno',p:'Kuala Lumpur. Dvě ložnice, dva bazény. Metro PWTC je asi 7 minut pěšky.',pr:'867 Kč na osobu',a:[['Navigovat',M.kl],['Booking','https://www.booking.com/Share-aaSx50']]},
 {n:'Lavigo Resort',w:'28.–31. 12., 3 noci',ok:'Zarezervováno',p:'Langkawi, Pantai Cenang. Bazén, každý pár má svou ložnici, prádelna. Check-in 15:00–22:00, check-out do 12:00.',pr:'1 330 Kč na osobu',a:[['Navigovat',M.lav],['Booking','https://www.booking.com/Share-nAktd5']]},
 {n:'Vila Thai',w:'31. 12. – 2. 1., 2 noci',ok:'Zarezervováno',p:'Langkawi, Pantai Cenang. Tři pokoje, pláž asi 13 minut pěšky.',pr:'asi 400 Kč na osobu',a:[['Navigovat',M.thai],['Booking','https://www.booking.com/Share-FeIlWV']]},
 {n:'Beacon Executive Suites',w:'2.–4. 1., 2 noci',ok:'Zarezervováno',p:'Penang, George Town, 1,7 km od centra. Dvě ložnice a rozkládací gauč, bazén na střeše. Check-in do 23:00.',pr:'616 Kč na osobu',a:[['Navigovat',M.beacon],['Booking','https://www.booking.com/Share-LEwlF1']]},
 {n:'Cameron Highlands',w:'4.–5. 1., 1 noc',ask:'Není zarezervováno',p:'Nejpraktičtější je městečko Tanah Rata, odkud jezdí autobusy.',pr:'',a:[]},
 {n:'Kuala Lumpur',w:'5.–6. 1., 1 noc',ask:'Není zarezervováno',p:'Hodí se místo blízko KL Sentral, odkud jezdí vlak na letiště.',pr:'',a:[]},
 {n:'Singapur',w:'6.–8. 1., 2 noci',ask:'Není zarezervováno',p:'Jen pro ty, kdo letí. Singapur je výrazně dražší než Malajsie.',pr:'',a:[]}
];
const COSTS=[['Praha – Kuala Lumpur a zpět','24 395 Kč'],['Kuala Lumpur – Langkawi','asi 1 650 Kč'],['Langkawi – Penang','asi 38 €'],['Ubytování 26. 12. – 2. 1.','asi 2 600 Kč'],['Penang, 2 noci','616 Kč']];
const PL={kl:['Kuala Lumpur','var(--kl)'],lgk:['Langkawi','var(--lgk)'],pen:['Penang','var(--pen)'],road:['Cestou na jih','var(--open)'],sin:['Singapur','var(--kl)']};
const TIPS=[
 {id:'putra',b:'kl',t:'Mešita Putra',p:'Růžová mešita na břehu jezera v Putrajayi, asi 40 minut od centra. Návštěvníkům půjčují pláště.',q:'Putra Mosque Putrajaya'},
 {id:'melaka',b:'kl',t:'Melaka',p:'Staré přístavní město na seznamu UNESCO: červené náměstí, Jonker Street a čínsko-malajská kuchyně.',q:'Jonker Street Melaka'},
 {id:'chang',b:'kl',t:'Bary na Changkat Bukit Bintang',p:'Ulice s bary a restauracemi, pár minut od Jalan Alor. Alkohol je v Malajsii mimo Langkawi drahý.',q:'Changkat Bukit Bintang'},
 {id:'batu',b:'kl',t:'Batu Caves',p:'Hinduistický chrám v jeskyni nad 272 barevnými schody. Hlavní jeskyně je zdarma. Zakrytá ramena a kolena, pozor na opice. Jede tam vlak KTM Komuter.',q:'Batu Caves'},
 {id:'fire',b:'kl',t:'Světlušky v Kuala Selangor',p:'Večerní plavba mezi stromy obsypanými světluškami. Je to asi hodinu a půl od města, nejsnáz s objednaným výletem nebo autem.',q:'Kampung Kuantan Fireflies Park'},
 {id:'klcc',b:'kl',t:'Petronas a park KLCC',p:'Věže jsou nejhezčí po setmění z parku pod nimi, kde večer svítí fontány.',q:'KLCC Park'},
 {id:'alor',b:'kl',t:'Večeře na Jalan Alor',p:'Ulice plná stánků a restaurací. Dobré místo na první satay a mango.',q:'Jalan Alor Kuala Lumpur'},
 {id:'sky',b:'lgk',t:'SkyCab a Sky Bridge',p:'Lanovka na horu a zahnutý visutý most. Cizinci platí asi 89 MYR, ověřte, že lístek zahrnuje i most. Obvykle 9:30–18:00, při větru zavírají.',q:'Langkawi SkyCab'},
 {id:'mang',b:'lgk',t:'Mangrovy v Kilim Geoparku',p:'Projížďka lodí mezi vápencovými skalami a mangrovy, s orly a opicemi. Půl dne.',q:'Kilim Karst Geoforest Park'},
 {id:'seven',b:'lgk',t:'Vodopád Seven Wells',p:'Přírodní bazénky nad vodopádem, kousek od lanovky. Nahoru vede hodně schodů.',q:'Seven Wells Waterfall Langkawi'},
 {id:'rhu',b:'lgk',t:'Pláž Tanjung Rhu',p:'Klidnější pláž na severu ostrova, hezký cíl na skútru.',q:'Tanjung Rhu Beach Langkawi'},
 {id:'yoga',b:'lgk',t:'Jóga a masáž',p:'Masážních salonů je podél Pantai Cenang spousta.',q:'massage Pantai Cenang Langkawi'},
 {id:'nye',b:'lgk',t:'Silvestr na Pantai Cenang',p:'Na pláži bývá živo a ohňostroj. Oficiální odpočet se minulý rok konal v Kuahu. Alkohol je na Langkawi bez daně, a tak levnější než jinde v Malajsii.',q:'Pantai Cenang Beach'},
 {id:'art',b:'pen',t:'Street art v George Townu',p:'Historické centrum je na seznamu UNESCO. Nejlepší pěšky ráno, začněte v Armenian Street.',q:'Armenian Street George Town Penang'},
 {id:'hill',b:'pen',t:'Penang Hill',p:'Zubačka na kopec s výhledem na celé město. Zpáteční lístek pro cizince asi 30 MYR.',q:'Penang Hill Lower Station'},
 {id:'kek',b:'pen',t:'Chrám Kek Lok Si',p:'Velký buddhistický chrám s pagodou, blízko dolní stanice na Penang Hill, takže se dá spojit do jednoho výletu.',q:'Kek Lok Si Temple'},
 {id:'gur',b:'pen',t:'Jídlo na Gurney Drive',p:'Večerní stánky. Zkuste char kway teow a penangskou laksu.',q:'Gurney Drive Hawker Centre'},
 {id:'tea',b:'road',t:'Čajové plantáže Cameron Highlands',p:'Zelené kopce a čajovna s výhledem. Otevírací dobu ověřte, některé čajovny mají jeden den v týdnu zavřeno.',q:'BOH Tea Centre Sungei Palas'},
 {id:'mossy',b:'road',t:'Mossy Forest',p:'Mlžný prales, jen s průvodcem. Podle průvodce z roku 2026 je dřevěný chodník od října 2025 kvůli sesuvu zavřený. Před cestou ověřte.',q:'Mossy Forest Cameron Highlands'},
 {id:'ipoh',b:'road',t:'Ipoh',p:'Staré koloniální město a jeskynní chrámy. Na kafe: Ipoh je domovem bílé kávy, zkuste ji ve starých kavárnách v centru.',q:'Concubine Lane Ipoh'},
 {id:'gard',b:'sin',t:'Gardens by the Bay',p:'Obří svítící stromy, večer se světelnou show. Venkovní část je zdarma.',q:'Gardens by the Bay Supertree Grove',img:'singapur-stromy.jpg',alt:'Svítící umělé stromy v Gardens by the Bay v noci'},
 {id:'mar',b:'sin',t:'Večer u Marina Bay',p:'Procházka přes Helix Bridge kolem zálivu s výhledem na mrakodrapy.',q:'Helix Bridge Singapore',img:'singapur-marina.jpg',alt:'Noční Marina Bay s hotelem Marina Bay Sands'}
];
const TODO=[
 {t:'Hned',i:[
  {id:'mdac',u:1,t:'Vyplnit kartu MDAC',p:'Povinná a zdarma, každý sám za sebe. Jde to nejdřív tři dny před příletem, tedy od 23. 12.',a:['Jak na to','#rada-mdac']},
  {id:'lav',t:'Napsat do Laviga o pozdním příjezdu',p:'Check-in končí ve 22:00, letadlo přistává ve 21:10.',a:['Zpráva ke zkopírování','#rada-lavigo']},
  {id:'pas',t:'Zkontrolovat pas',p:'Platnost aspoň 6 měsíců. Vízum Češi do 90 dnů nepotřebují.',a:['Informace MZV','https://mzv.gov.cz/jnp/cz/encyklopedie_statu/asie/malajsie/cestovani/visa.html']},
  {id:'poj',t:'Cestovní pojištění',p:'Zkontrolovat, že kryje i jízdu na skútru.'},
  {id:'idp',t:'Mezinárodní řidičák na skútr',p:'Vydá ho obecní úřad obce s rozšířenou působností, před Vánoci mají otevřeno naposledy 23. 12. Zeptejte se, který typ platí v Malajsii a jestli vaše skupina stačí na skútr 125 ccm.',a:['Podrobnosti','#rada-ridicak']},
  {id:'vak',t:'Proplacení očkování',p:'Pojišťovny na část vakcín přispívají. Podle chatu dává VZP 1 000 Kč na břišní tyfus a 500 Kč na žloutenku.'}]},
 {t:'Domluvit společně',i:[
  {id:'mel',t:'Doprava 27. 12.',p:'Mešita Putra a Melaka v jednom dni. Pro šest lidí se vyplatí auto s řidičem.'},
  {id:'jih',t:'Ubytování 4.–8. 1.',p:'Chybí Cameron Highlands (4. 1.), Kuala Lumpur (5. 1.) a Singapur (6. a 7. 1.).'},
  {id:'busy',t:'Přejezdy 4. a 5. 1.',p:'Penang – Ipoh – Cameron Highlands – Kuala Lumpur. Autobusů do hor jezdí jen pár denně.'},
  {id:'sin',t:'Lety do Singapuru a zpět',p:'Tam 6. 1., zpátky 8. 1. s rezervou před odletem domů. K tomu SG Arrival Card (zdarma, nejdřív tři dny předem) a nová MDAC na návrat do Malajsie.',a:['SG Arrival Card','https://www.ica.gov.sg/enter-depart/arriving/overview/sg-arrival-card']}]},
 {t:'Den před odletem',i:[
  {id:'chk',t:'Online check-in',p:'U Pegasusu je otevřený od 18. 12. Stáhnout si palubní lístek do telefonu.'},
  {id:'sim',t:'SIM karta nebo eSIM',p:'eSIM jde koupit už doma, fyzická SIM na letišti po příletu. Singapur si pohlídejte zvlášť.'},
  {id:'map',t:'Stáhnout offline mapy',p:'Kuala Lumpur, Langkawi a Penang v Google Mapách.'},
  {id:'grab',t:'Nainstalovat Grab',p:'Taxi a jídlo, v Malajsii i Singapuru.'},
  {id:'drozd',t:'Registrace v DROZD',p:'Ambasáda vás pak v nouzi najde.',a:['drozd.mzv.gov.cz','https://drozd.mzv.gov.cz']}]}
];
const PACK=['Pas a letenky','Peněženka, platební karta','Mobil, nabíječka, powerbanka','Adaptér do zásuvky typu G','Sluchátka, špunty do uší, polštářek','Rohlíky a pití do letadla','Léky','Plavky a ručník','Trička, kraťasy, šaty','Oblečení zakrývající ramena a kolena do chrámů','Mikina do letadla a do hor','Boty na výlety a sandály','Pláštěnka nebo deštník','Sluneční brýle','Kartáček, pasta, deodorant','Kosmetika v obalech do 100 ml','Hry a karty','Knížka'];
const MDAC='https://imigresen-online.imi.gov.my/mdac/main',SGAC='https://www.ica.gov.sg/enter-depart/arriving/overview/sg-arrival-card';
// Důležité rady: w = kdy, t = nadpis, s = shrnutí, l = kroky, a = odkazy
const GUIDE=[
 {id:'mdac',w:'od 23. 12.',t:'Příjezdová karta MDAC',s:'Bez ní vás do Malajsie nemusí pustit. Je zdarma a každý si ji vyplňuje sám za sebe.',l:['Vyplňuje se online nejdřív tři dny před příletem. Zkuste to 23. 12., a kdyby formulář datum ještě nevzal, znovu 24. 12.','Připravte si pas a e-mail. Číslo letu, kterým přiletíte do Kuala Lumpur, je PC7615.','Datum příletu: 26. 12. 2026. Datum odletu: 9. 1. 2027. Kdo letí do Singapuru, opouští Malajsii už 6. 1.','Adresa ubytování: Regalia Residence, 2 Jalan Anjung Putra, 50480 Kuala Lumpur.','Potvrzení si uložte do telefonu jako screenshot.','Pozor na falešné weby, které chtějí platbu. Oficiální formulář je jen na adrese imi.gov.my.'],a:[['Vyplnit MDAC',MDAC]]},
 {id:'ridicak',w:'23. 12.',t:'Mezinárodní řidičák na skútr',s:'Před svátky ho úřad vydá naposledy 23. 12.',l:['Vydává ho obecní úřad obce s rozšířenou působností. Vezměte si občanku, řidičák a fotku.','Řekněte, že jedete do Malajsie. Typů je víc a úřad vydává ten podle cílové země. Rezervační weby uvádějí Ženevskou úmluvu z roku 1949.','Zeptejte se, jestli vám v zahraničí stačí skupina B na skútr do 125 ccm. V Česku stačí jen na automat, jinde to platit nemusí.','V Malajsii mějte u sebe mezinárodní i český řidičák.']},
 {id:'rezervace',w:'co nejdřív',t:'Co ještě zarezervovat',s:'Je sezona a místa pro šest lidí rychle mizí.',l:['Ubytování: Cameron Highlands 4. 1., Kuala Lumpur 5. 1., Singapur 6. a 7. 1.','Lety: Kuala Lumpur – Singapur 6. 1. a zpátky 8. 1.','Doprava 27. 12. do Putrajayi a Melaky, nejpohodlněji auto s řidičem.']},
 {id:'pojisteni',w:'před odletem',t:'Cestovní pojištění',s:'Ověřte hlavně jízdu na skútru.',l:['Zeptejte se, jestli pojistka kryje skútr a za jakých podmínek. Bez správného řidičského oprávnění nemusí pojišťovna nic zaplatit.','Pojistka musí platit v Malajsii i v Singapuru, od 25. 12. do 9. 1.','Číslo pojistky a asistenční linky si uložte do telefonu.']},
 {id:'pas',w:'před odletem',t:'Pas a víza',s:'Pas platný aspoň 6 měsíců, vízum nepotřebujete.',l:['Češi můžou být v Malajsii jako turisti bez víza až 90 dnů.','Vyfoťte si stránku s fotkou a mějte ji v telefonu i v e-mailu.'],a:[['Informace MZV','https://mzv.gov.cz/jnp/cz/encyklopedie_statu/asie/malajsie/cestovani/visa.html']]},
 {id:'ockovani',w:'před odletem',t:'Příspěvek na očkování',s:'Pojišťovny část peněz vracejí.',l:['VZP podle zkušenosti ze skupiny přispívá 1 000 Kč na břišní tyfus a 500 Kč na žloutenku.','Žádost jde podat v aplikaci, zabere asi 5 minut. Schovejte si účtenku.']},
 {id:'zavazadla',w:'při balení',t:'Jen příruční zavazadlo',s:'Na lety na Langkawi a do Penangu nemáte odbavená zavazadla.',l:['Limit si ověřte na letence. AirAsia mívá 7 kg dohromady za batoh i tašku.','Tekutiny jen v obalech do 100 ml. Opalovací krém, repelent a mléko po opalování kupte na místě.','Dokoupené odbavené zavazadlo stálo na těchto letech přes 1 000 Kč.','Na mezikontinentálních letech odbavené zavazadlo v ceně máte, u Qataru 25 kg.','Vyprat jde v Lavigu, je tam samoobslužná prádelna.']},
 {id:'lavigo',w:'28. 12.',t:'Pozdní příjezd do Laviga',s:'Check-in končí ve 22:00 a vy přistáváte ve 21:10.',l:['Napište jim předem přes Booking a nechte si pozdní příjezd potvrdit.','Z letiště je to autem asi 10 minut, Grab nebo taxi objednejte hned po přistání.'],copy:'Hello, we have a reservation for 28–31 December for 6 people. Our flight lands in Langkawi at 21:10, so we may arrive around or shortly after 22:00. Could you please confirm that late check-in is possible and how we will get the keys? Thank you!',a:[['Navigovat na Lavigo',M.lav]]},
 {id:'checkout',w:'28. 12.',t:'Batohy v Kuala Lumpur',s:'Letíte až večer, ale z apartmánu musíte dopoledne.',l:['Domluvte s apartmánem úschovu batohů po check-outu.','Z centra vyrazte kolem 16:30, na letiště KLIA je to asi hodinu.','Na letence si zkontrolujte terminál. AirAsia létá z terminálu 2.']},
 {id:'silvestr',w:'31. 12.',t:'Silvestr na Langkawi',s:'Ten den se i stěhujete.',l:['Z Laviga musíte do 12:00, potom přesun do Vila Thai.','Na pláž Pantai Cenang je to odtud asi 13 minut pěšky.','Alkohol nakupte na Langkawi. Je bez daně, jinde v Malajsii je drahý.']},
 {id:'hory',w:'4.–5. 1.',t:'Přejezd přes Ipoh do hor',s:'Dva dny s dlouhými přesuny, jízdenky kupte předem.',l:['Penang – Ipoh trvá 2–3 hodiny, z Ipohu do Cameron Highlands asi 2 hodiny.','Autobusů do hor jezdí jen pár denně. V šesti lidech porovnejte cenu s autem s řidičem.','Z Cameron Highlands do Kuala Lumpur jede autobus asi 4,5 hodiny.','Mossy Forest měl podle průvodce z roku 2026 zavřený chodník. Před cestou ověřte, jestli je otevřený.','Vezměte si mikinu a nepromokavou bundu.']},
 {id:'singapur',w:'od 4. 1.',t:'Karta do Singapuru (SG Arrival Card)',s:'Jen pro ty, kdo letí do Singapuru. Je taky zdarma.',l:['Vyplňuje se nejdřív tři dny před příletem, den příletu se počítá. Pro 6. 1. tedy od 4. 1.','Nikdy za ni neplaťte, placené weby nejsou oficiální.','Elektronické cigarety a vapy do Singapuru vůbec neberte, jsou zakázané.'],a:[['SG Arrival Card',SGAC]]},
 {id:'mdac2',w:'před 8. 1.',t:'Druhá karta MDAC',s:'Návrat ze Singapuru je nový vstup do Malajsie.',l:['Vyplňte celý formulář znovu, tentokrát s příletem 8. 1. a číslem letu ze Singapuru.','Datum odletu z Malajsie: 9. 1. 2027.'],a:[['Vyplnit MDAC',MDAC]]},
 {id:'domu',w:'8.–9. 1.',t:'Odlet domů ve 2:00 v noci',s:'Na letiště musíte už v pátek 8. 1. večer.',l:['Let ze Singapuru vybírejte tak, abyste přistáli nejpozději kolem 20:00. Je to samostatná letenka, takže kvůli zpoždění na vás Qatar nepočká.','Qatar odlétá z KLIA, terminál 1. Pokud přistanete na terminálu 2, jede mezi nimi vlak.','Sraz všech ve 23:00 na terminálu 1. Hotel na poslední noc nepotřebujete.','Online check-in Qataru se otevírá 48 hodin předem, tedy 7. 1. ve 2:00.']},
 {id:'more',w:'6.–8. 1.',t:'Kdo jede místo Singapuru k moři',s:'Vybírejte západní pobřeží.',l:['Na východě (Tioman, Perhentian, Kapas) je v lednu monzun a řada resortů má zavřeno.','Na letišti KLIA buďte 8. 1. nejpozději ve 23:00.']}
];
const FACTS=[
 {t:'Doprava',l:['Ve městech je nejjednodušší Grab, cenu vidíte předem.','Na skútr vždy helma a mezinárodní řidičák. Bez správného oprávnění nemusí pojišťovna nic zaplatit.','V Malajsii se jezdí vlevo.']},
 {t:'Počasí',l:['Kolem 30 °C a vlhko po celou cestu, odpoledne může přijít liják.','Langkawi a Penang mají v lednu sušší období. Na východním pobřeží je monzun.']},
 {t:'Peníze a elektřina',l:['Platí se ringgitem (MYR), ve stáncích hotově.','Zásuvky jsou britského typu G. Adaptér stojí na místě pár desítek korun.']},
 {t:'Na co si dát pozor',l:['Za drogy hrozí v Malajsii i Singapuru extrémně přísné tresty.','Do Singapuru se nesmí vozit elektronické cigarety ani vapy.','Kohoutkovou vodu raději nepít.']},
 {t:'Pomoc',l:['Tísňová linka v Malajsii: <a href="tel:999">999</a>','<a href="https://mzv.gov.cz/kualalumpur" target="_blank" rel="noopener">Česká ambasáda v Kuala Lumpur</a>']}
];
