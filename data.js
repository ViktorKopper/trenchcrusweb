const RULE_PLACEHOLDER = "DOPLNIŤ PRESNÉ ZNENIE / HODNOTU Z OFICIÁLNYCH PRAVIDIEL.";

const rules = [
  {
    id: "basics",
    title: "Základy hry",
    icon: "✠",
    intro: "Trench Crusade je skirmish hra: malé vojnové družiny, zákopy, relikvie, špina, krv a veľmi zlé rozhodnutia. Táto sekcia vysvetľuje jadro hry bez toho, aby si musel listovať pravidlá počas každého hodu.",
    blocks: [
      { title: "Čo je warband", text: "Warband je tvoja malá armáda. Zvyčajne obsahuje leadera, základnú pechotu, špecialistov, support a občas veľkú hrozbu. Dôležité nie je mať najviac modelov, ale mať odpoveď na objektívy, streľbu, melee a morálku." },
      { title: "Model / jednotka", text: "Model je jeden fyzický kus na stole. Jednotka je herný profil, ktorý model reprezentuje. Pri proxy armáde používaj jasný mapping, aby súper vždy vedel, čo je čo." },
      { title: "Ducats / body", text: "Ducats sú limit na stavbu warbandy. Slúžia ako rozpočet na modely a výbavu. Presné hodnoty modelov doplň z oficiálnych pravidiel." },
      { title: "Activation", text: "Aktivácia je moment, keď konkrétny model koná: pohne sa, vystrelí, zaútočí, použije schopnosť alebo interaguje s cieľom. Presný počet akcií a detaily: " + RULE_PLACEHOLDER },
      { title: "Objective", text: "Objective je cieľ scenára. No-BS: nevyhráva vždy ten, kto viac zabije. Často vyhráva ten, kto vie držať stred, prežiť, odtiahnuť relikviu alebo blokovať súpera." }
    ],
    examples: [
      "Pred hrou si priprav: rulebook, kocky, meter, tokeny statusov, zoznam warbandy, terrain, objective markery.",
      "Ak nie si istý pravidlom, označ si ho ako DOPLNIŤ a počas prvej hry používaj konzistentný ruling."
    ]
  },
  {
    id: "round",
    title: "Priebeh hry / Round structure",
    icon: "⌛",
    intro: "Použi ako checklist pri stole. Presné timing okná doplň podľa oficiálnych pravidiel.",
    timeline: ["Príprava scenára", "Deployment", "Začiatok kola", "Striedanie aktivácií", "Koniec kola", "Kontrola objective", "Koniec hry / víťazstvo"],
    blocks: [
      { title: "Príprava hry", text: "Vyber scenár, rozlož terrain, urč deployment zóny, polož objective markery a priprav warband listy." },
      { title: "Deployment", text: "Rozmiestni modely podľa scenára. Nevyhadzuj support modely dopredu bez krytia. Heavy weapon potrebuje line of sight, melee hrozby potrebujú bezpečný prístup." },
      { title: "Aktivácie", text: "Hráči aktivujú modely podľa pravidiel. Snaž sa aktivovať kľúčové modely vtedy, keď majú reálny dopad, nie automaticky hneď na začiatku." },
      { title: "Koniec kola", text: "Skontroluj statusy, objective, prípadné ongoing efekty, morale alebo rout testy. " + RULE_PLACEHOLDER }
    ]
  },
  {
    id: "actions",
    title: "Akcie a aktivácie",
    icon: "⚙",
    intro: "Každá aktivácia má byť rozhodnutie. Pohyb bez plánu je len pomalá samovražda.",
    actions: [
      { name: "Pohyb", when: "Keď potrebuješ lepšiu pozíciu, objective alebo kryt.", example: "Trooper sa presunie za ruinu tak, aby videl objective, ale neukázal celé telo heavy gunnerovi." },
      { name: "Streľba", when: "Keď máš line of sight, dosah a rozumnú šancu niečo dosiahnuť.", example: "Freeman strieľa na exposed cieľ namiesto modelu v plnom kryte." },
      { name: "Melee / charge", when: "Keď chceš zamknúť cieľ, doraziť zranený model alebo využiť silnú melee jednotku.", example: "War Wolf nejde do stredu sám; čaká, kým support zmäkčí cieľ." },
      { name: "Interakcia s objective", when: "Keď scenár vyžaduje držanie, zbieranie, aktivovanie alebo presun cieľa.", example: "Slabý pilgrim často urobí viac tým, že drží objective, než keď vystrelí mizerný shot." },
      { name: "Špeciálna schopnosť", when: "Keď schopnosť zmení tempo kola, buffne jednotku alebo zlomí súperov plán.", example: "Chorister alebo clergy support sa aktivuje pred útokom hlavnej údernej jednotky." }
    ]
  },
  {
    id: "movement",
    title: "Pohyb a terén",
    icon: "⛓",
    intro: "Terrain je štvrtá armáda na stole. Kto ignoruje kryt, ten zbiera modely zo stola.",
    blocks: [
      { title: "Normálny pohyb", text: "Model sa pohybuje do svojej povolenej vzdialenosti. Presné hodnoty pohybu: " + RULE_PLACEHOLDER },
      { title: "Ťažký terén", text: "Blato, ruiny, ostnatý drôt a krátery by mali spomaľovať alebo obmedzovať pohyb podľa pravidiel scenára." },
      { title: "Line of Sight", text: "Ak model reálne nevidí cieľ cez terrain/modely, nemal by naň strieľať. Hrany, výška a kryt si dohodni pred hrou." },
      { title: "Cover", text: "Kryt znižuje šancu byť zasiahnutý alebo zranený podľa pravidiel. Rozlišuj partial cover a full cover. " + RULE_PLACEHOLDER },
      { title: "Zákopy a ruiny", text: "Ideálne na držanie objective, ale pozor na flamethrowery, granáty a melee jednotky, ktoré ťa v nich môžu zavrieť." }
    ],
    diagram: "STRELEC  ───── line of sight ─────>  CIEĽ\n            [nízky múr] = partial cover\nSTRELEC  ───── X [plná stena] X ─────> CIEĽ = no line of sight"
  },
  {
    id: "shooting",
    title: "Streľba",
    icon: "⌖",
    intro: "Streľba nie je len o zabíjaní. Je to kontrola línií, nútenie súpera schovať sa a trestanie zlého pohybu.",
    steps: ["Vyber strelca", "Vyber cieľ", "Skontroluj dosah a výhľad", "Aplikuj cover/modifikátory", "Hoď kocky", "Vyhodnoť zásah", "Vyhodnoť zranenie/status"],
    blocks: [
      { title: "Výber cieľa", text: "Strieľaj na model, ktorý reálne mení hru: objective runner, leader, heavy weapon, support alebo exposed elitár." },
      { title: "Range", text: "Krátky dosah býva spoľahlivejší, dlhý dosah bezpečnejší. Presné range bands doplň z profilu zbrane." },
      { title: "Heavy weapons", text: "Heavy gun drží lane. Nepresúvaj ho každé kolo bez dôvodu. Postav ho tak, aby súper musel rešpektovať oblasť stola." },
      { title: "Flamethrower / blast / template", text: "Používaj proti zhlukom, krytom a zákopom. Presné pravidlá template/blast: " + RULE_PLACEHOLDER }
    ]
  },
  {
    id: "melee",
    title: "Boj na blízko",
    icon: "⚔",
    intro: "Melee je rozhodné, brutálne a riskantné. Dobrý charge vyhrá hru. Zlý charge daruje súperovi model zadarmo.",
    blocks: [
      { title: "Charge", text: "Použi, keď máš šancu doraziť kľúčový model alebo zamknúť strelca. Presný charge postup: " + RULE_PLACEHOLDER },
      { title: "Engagement", text: "Model v kontakte/engagement zóne je viazaný bojom. Presné pravidlá odchodu z boja doplň z rulebooku." },
      { title: "Viac modelov v boji", text: "Číselná prevaha a podpora môžu zmeniť súboj. Neposielaj elitára do miesta, kde ho obklopia lacné modely." },
      { title: "Príklad", text: "War Wolf útočí až po tom, čo trooperi prinútia cieľ minúť aktiváciu alebo vyjsť z krytu. Potom ide na model, ktorý naozaj stojí za risk." }
    ]
  },
  {
    id: "injuries",
    title: "Zranenia, smrť a statusy",
    icon: "☠",
    intro: "Statusy si znač tokenmi. Pamäť je sviňa a pri tretej hre večer už nikto nevie, kto horí.",
    statuses: [
      { name: "Wound", meaning: "Model utrpel poškodenie.", source: "Zásah, melee, výbuch, schopnosť.", remove: RULE_PLACEHOLDER, remember: "Sleduj kumuláciu zranení." },
      { name: "Downed", meaning: "Model je vyradený dočasne alebo leží.", source: "Ťažké zranenie.", remove: RULE_PLACEHOLDER, remember: "Môže blokovať objective alebo sa stať ľahkým cieľom." },
      { name: "Dead / removed", meaning: "Model je mimo hry.", source: "Smrteľné zranenie alebo pravidlo scenára.", remove: "Neodstraňuje sa počas hry, iba ak scenár hovorí inak.", remember: "V kampani rieš casualty postup." },
      { name: "Pinned", meaning: "Model je pod tlakom a má obmedzené možnosti.", source: "Streľba, výbuch, špeciálna schopnosť.", remove: RULE_PLACEHOLDER, remember: "Pinned model nemusí byť mŕtvy, ale vie stratiť tempo." },
      { name: "Burning", meaning: "Model horí alebo má ongoing fire efekt.", source: "Flamethrower, výbušnina, schopnosť.", remove: RULE_PLACEHOLDER, remember: "Oheň rieš na začiatku/konci podľa pravidiel." },
      { name: "Fear / Horror", meaning: "Psychologický tlak alebo nadprirodzený teror.", source: "Monštrá, relikvie, okultné jednotky.", remove: RULE_PLACEHOLDER, remember: "Morálka často rozhodne skôr než damage." }
    ]
  },
  {
    id: "morale",
    title: "Morale / Faith / Panic",
    icon: "☩",
    intro: "Morálka je kontrola rozpadu warbandy. Leader a support modely držia líniu pokope.",
    blocks: [
      { title: "Morale test", text: "Testuj v situáciách určených pravidlami: straty, fear, rout, špeciálne schopnosti. Presné hodnoty a timing: " + RULE_PLACEHOLDER },
      { title: "Leader", text: "Chráň leadera. Nie je to len drahý model, je to stabilizátor celej warbandy." },
      { title: "Faith / religious mechanics", text: "Pilgrims a Antioch štýl často stavajú na viere, supporte a disciplíne. Presné schopnosti doplň podľa listu jednotiek." },
      { title: "Panic / rout", text: "Keď sa warband zlomí, už nehrá podľa tvojho plánu. Sleduj thresholdy a nenechaj lacné modely zomierať bez účelu." }
    ]
  },
  {
    id: "equipment",
    title: "Weapons & Equipment guide",
    icon: "⚒",
    intro: "Výbava má riešiť konkrétny problém. Nekupuj cool veci len preto, že vyzerajú cool. Teda dobre, občas áno, ale potom neplač.",
    equipment: [
      { type: "Rifle", use: "Univerzálna streľba a držanie línií.", pros: "Flexibilita, bezpečná vzdialenosť.", cons: "Nemusí stačiť na armor alebo hordy." },
      { type: "Pistol", use: "Officer, close range, backup zbraň.", pros: "Lacná a tematická.", cons: "Krátky dosah." },
      { type: "Shotgun", use: "Čistenie blízkeho priestoru.", pros: "Tlak v ruinách a zákopoch.", cons: "Musíš ísť bližšie." },
      { type: "Machine gun", use: "Lane control a trestanie pohybu.", pros: "Súper rešpektuje zónu.", cons: "Potrebuje pozíciu a často support." },
      { type: "Flamethrower", use: "Kryty, zhluky, zákopy.", pros: "Psychologická aj mechanická hrozba.", cons: "Riskantný dosah a drahý nosič." },
      { type: "Grenade", use: "Vyháňanie cieľov z krytu.", pros: "Flexibilné riešenie problémov.", cons: "Jednorazové/obmedzené podľa pravidiel." },
      { type: "Melee weapon", use: "Dorážanie, charge, board pressure.", pros: "Rozhoduje rýchlo.", cons: "Musíš prežiť cestu." },
      { type: "Armor / shield", use: "Prežitie na objective.", pros: "Lepšia odolnosť.", cons: "Cena, pohyb, špecializácia." },
      { type: "Relics / occult support", use: "Buff, debuff, morálka, špeciálne triky.", pros: "Mení pravidlá lokálne.", cons: "Vyžaduje dobrý timing." }
    ]
  },
  {
    id: "scenarios",
    title: "Scenarios / Objectives",
    icon: "◇",
    intro: "Scenár je plán bitky. Ak ho ignoruješ, hráš deathmatch a prehráš proti človeku, ktorý hrá objective.",
    blocks: [
      { title: "Hold ground", text: "Drž priestor. Potrebuješ lacnejšie telá, kryt a support. Ideálne pre Pilgrims." },
      { title: "Extraction", text: "Zober a odnes. Potrebuješ mobilné modely a screen, ktorý obetuješ bez slzy." },
      { title: "Kill scenario", text: "Zabíjanie je cieľ. Aj tak nepúšťaj leadera dopredu ako idiot." },
      { title: "Ritual / relic objective", text: "Stred stola sa zmení na mlynček. Priprav plán na kontrolu priestoru a denial." },
      { title: "Universal tips", text: "Používaj cover, chráň leadera, neprestreľuj sa s lepším gunline súperom, a hlavne čítaj scoring pred prvou aktiváciou." }
    ]
  },
  {
    id: "campaign-rules",
    title: "Campaign mode",
    icon: "✎",
    intro: "Kampaň je tam, kde modely začnú mať príbehy, jazvy a traumy. Sleduj všetko písomne.",
    blocks: [
      { title: "Flow kampane", text: "Vytvor warband, odohraj scenár, zapíš casualties, rewards, upgrades, nové nákupy a zmeny výbavy." },
      { title: "Casualties", text: "Po hre vyhodnoť zranenia a dlhodobé následky podľa pravidiel. " + RULE_PLACEHOLDER },
      { title: "Rewards & upgrades", text: "Ducats/rewards investuj do toho, čo ti v predchádzajúcej hre reálne chýbalo: bodies, heavy weapon, medic, morale alebo melee threat." },
      { title: "Campaign log", text: "Zapisuj skóre, straty a poznámky. Po troch hrách uvidíš, čo v liste nefunguje." }
    ]
  }
];

const armies = [
  {
    id: "heretic-legions",
    name: "Heretic Legions",
    subtitle: "The Damned Host",
    factionType: "Official faction collection",
    accent: "red",
    theme: "Démonická zákopová légia: čierna oceľ, červené handry, hrdza, okultizmus, deformovaní veteráni a zvieracia hrozba v blate.",
    playstyle: "Agresívny tlak, monster threat, okultný support, špinavý trading modelov a trestanie súperovej chyby.",
    firstGame: ["1x Heretic Priest", "5–6x Heretic Trooper", "1x Death Commando", "1x Anointed Heavy", "1x Artillery Witch", "1x War Wolf alebo Chorister podľa scenára"],
    units: [
      { id: "heretic-priest", name: "Heretic Priest", count: 1, role: "Leader / occult commander", type: "leader", description: "Veliteľ prekliatej družiny. Drží identitu listu a vytvára tlak cez prítomnosť a schopnosti.", strengths: ["Leader aura", "Tematický stred armády", "Synergia so supportom"], weaknesses: ["Strata leadera bolí", "Nechce byť izolovaný"], tactics: "Drž ho tak, aby ovplyvňoval boj, ale nebol prvý model na odstrel.", paintingNotes: "Čierny plášť, krvavo červené symboly, chorá koža, zelený alebo červený okultný glow.", stats: RULE_PLACEHOLDER },
      { id: "heretic-trooper", name: "Heretic Trooper", count: 6, role: "Line infantry / bodies", type: "troop", description: "Základná krv a špina warbandy. Držia objective, screenia a umierajú za drahšie modely.", strengths: ["Počet modelov", "Flexibilita", "Lacné aktivácie"], weaknesses: ["Nie sú hviezdy", "Bez supportu padajú"], tactics: "Neplytvaj nimi, ale neboj sa ich obetovať, keď tým otvoríš lane pre War Wolfa alebo Witch.", paintingNotes: "Hrdzavé zbrane, špinavé uniformy, červené handry, zakrvavené bandáže.", stats: RULE_PLACEHOLDER },
      { id: "death-commando", name: "Death Commando", count: 1, role: "Elite killer / disruption", type: "elite", description: "Model na vyberanie dôležitých cieľov alebo narušenie súperovej zadnej línie.", strengths: ["Threat projection", "Dobrý cieľ na trade", "Psychologický tlak"], weaknesses: ["Ak ho pošleš sám, zomrie", "Potrebuje plán"], tactics: "Použi ho na target, ktorý sa oplatí. Nie na náhodného basic troopera v kryte.", paintingNotes: "Tmavý armor, ostré kontrasty, zbraň ako rituálny nástroj smrti.", stats: RULE_PLACEHOLDER },
      { id: "anointed-heavy", name: "Anointed Heavy Infantry", count: 1, role: "Armoured bruiser / special weapon", type: "heavy", description: "Ťažký model, ktorý vie držať tlak a niesť silnú výbavu.", strengths: ["Odolnosť", "Dobrý nosič drahej výbavy", "Board presence"], weaknesses: ["Drahý", "Môže byť pomalý"], tactics: "Postav ho tam, kde musí súper investovať viac než jednu lacnú aktiváciu na jeho odstránenie.", paintingNotes: "Masívny hrdzavý kov, čierne hrany, červené voskové pečate.", stats: RULE_PLACEHOLDER },
      { id: "artillery-witch", name: "Artillery Witch", count: 1, role: "Occult artillery / support", type: "support", description: "Support model, ktorý trestá zhluky, kryt alebo statické hranie.", strengths: ["Dosah vplyvu", "Tlak na pozície", "Núti súpera hýbať sa"], weaknesses: ["Chrániť pred rushom", "Vyžaduje dobrý timing"], tactics: "Použi ju na rozbitie súperovho bezpečného postavenia pred tým, než ide War Wolf alebo Death Commando.", paintingNotes: "Bledá koža, temný plášť, okultné runy, žiariaca munícia/relikvia.", stats: RULE_PLACEHOLDER },
      { id: "war-wolf", name: "War Wolf Assault Beast", count: 1, role: "Monster threat / melee missile", type: "monster", description: "Veľká hrozba, ktorá mení pohyb súpera. Aj keď nič nezabije, núti ho hrať inak.", strengths: ["Melee pressure", "Psychologická dominancia", "Threat range"], weaknesses: ["Focus fire", "Zlé nasadenie ho zabije"], tactics: "Nechoď s ním cez otvorené pole. Použi terrain, screen a timing. Keď vybehne, musí niečo roztrhať.", paintingNotes: "Chorá koža, zaschnutá krv, čierne pazúry, kovové implantáty.", stats: RULE_PLACEHOLDER },
      { id: "chorister", name: "Chorister", count: 1, role: "Debuff / morale support", type: "support", description: "Creepy support. Jeho hodnota je v tom, že zhorší súperov plán alebo posilní tvoj timing.", strengths: ["Support aura", "Debuff potential", "Tematický model"], weaknesses: ["Nechce byť vpredu", "Bez ochrany padá"], tactics: "Drž ho za líniou a aktivuj vtedy, keď jeho efekt pomôže rozhodujúcemu útoku.", paintingNotes: "Tmavá róba, vosková maska, krvavé noty, okultné sviece.", stats: RULE_PLACEHOLDER }
    ]
  },
  {
    id: "trench-pilgrims",
    name: "Trench Pilgrims",
    subtitle: "Procession of Ash and Faith",
    factionType: "Official faction collection",
    accent: "bone",
    theme: "Fanatická púť cez zákopy: relikvie, popol, drevo, kosťová biela, špinavé plátno a sväté násilie.",
    playstyle: "Držanie objective, množstvo tiel, faith support, obetovanie slabších jednotiek a kontrola priestoru cez prítomnosť.",
    firstGame: ["1x Communicant", "1x War Prophet", "1x Shrine Anchorite", "5–6x Trench Pilgrim", "2–3x Ecclesiastic Prisoner", "1x Castigator"],
    units: [
      { id: "communicant", name: "Communicant", count: 1, role: "Leader / holy command", type: "leader", description: "Náboženský stred procesie. Drží fanatikov pokope a smeruje tlak na objective.", strengths: ["Veliteľská rola", "Faith identity", "Synergie s davom"], weaknesses: ["Strata rozbije plán", "Potrebuje ochranu"], tactics: "Nech vedie procesiu, nie samovražedný charge. Drž ho za telami pútnikov.", paintingNotes: "Kosťová biela, tmavé drevo, červené pečate, popol na lemoch.", stats: RULE_PLACEHOLDER },
      { id: "war-prophet", name: "War Prophet", count: 1, role: "Support preacher / morale engine", type: "support", description: "Model, ktorý predáva tému armády: hlas viery uprostred delostrelectva.", strengths: ["Morale support", "Buff timing", "Výborný lore model"], weaknesses: ["Nie je hlavný damage dealer", "Chce screen"], tactics: "Aktivuj ho tak, aby posilnil push na objective alebo stabilizoval líniu po stratách.", paintingNotes: "Zašpinená róba, svitky, krvavé nápisy, staré kovové relikvie.", stats: RULE_PLACEHOLDER },
      { id: "shrine-anchorite", name: "Shrine Anchorite", count: 1, role: "Anchor / center-piece", type: "heavy", description: "Ťažký náboženský bod na stole. Pôsobí ako pohyblivý oltár a vizuálny magnet.", strengths: ["Board presence", "Drží stred", "Skvelý objective anchor"], weaknesses: ["Drahý cieľ", "Zraniteľný na focused fire"], tactics: "Nedávaj ho na kraj stola. Patrí do priestoru, kde jeho prítomnosť mení scoring.", paintingNotes: "Kameň, drevo, vosk, sviece, prach, zlomené ikony.", stats: RULE_PLACEHOLDER },
      { id: "trench-pilgrim", name: "Trench Pilgrim", count: 6, role: "Basic bodies / objective holders", type: "troop", description: "Masa veriacich tiel. Ich úloha je držať, blokovať, obetovať sa a robiť špinavú robotu.", strengths: ["Počet", "Objective utility", "Screening"], weaknesses: ["Slabší individuálne", "Potrebujú support"], tactics: "Rozdeľ ich do dvojíc/trojíc. Jeden drží objective, druhý kryje alebo blokuje charge lane.", paintingNotes: "Špinavé plátno, blato, popol, jednoduché drevo a kov.", stats: RULE_PLACEHOLDER },
      { id: "ecclesiastic-prisoner", name: "Ecclesiastic Prisoners", count: 3, role: "Sacrificial bodies / disruption", type: "troop", description: "Väzni a kajúcnici. Perfektní na špinavé úlohy a tlak na objective.", strengths: ["Obetovateľnosť", "Screening", "Tematická sila"], weaknesses: ["Nespoliehaj sa na nich v dueli", "Môžu byť ľahká korisť"], tactics: "Použi ich ako speed bump, objective runnerov alebo živý múr pre dôležitejšie modely.", paintingNotes: "Bledá koža, reťaze, roztrhané látky, krv a prach.", stats: RULE_PLACEHOLDER },
      { id: "castigator", name: "Castigator", count: 1, role: "Discipline / punishment specialist", type: "elite", description: "Tvrdý disciplinárny model. Vyzerá ako problém a má sa tak aj hrať.", strengths: ["Morale/control theme", "Dobrý charakter", "Threat piece"], weaknesses: ["Nepreceňovať", "Chce správny matchup"], tactics: "Drž ho pri línii, kde môže trestať prielomy alebo podporiť tlak." , paintingNotes: "Čierna koža, mosadz, krvavé nástroje, sväté znaky." , stats: RULE_PLACEHOLDER }
    ]
  },
  {
    id: "new-antioch-proxy",
    name: "New Antioch Proxy",
    subtitle: "Cruciform Order of St George",
    factionType: "Proxy force – používa pravidlá New Antioch, ale modely sú tematická náhrada.",
    accent: "brass",
    theme: "Disciplinovaný krížový rád: olivové kabáty, biele kríže, mosadz, field surgery, clergy support a ťažkí rytieri so strelnými zbraňami.",
    playstyle: "Konzervatívnejšie hranie, disciplinovaná streľba, armoured elites, medic/clergy support a kontrola línií cez heavy gun.",
    firstGame: ["1x Ace / Officer", "1x Heavy Field-Knight with gun", "1x Barber Surgeon", "1x Clergy", "5–6x Freemen A", "2–3x Field-Knights"],
    units: [
      { id: "ace-officer", name: "Ace / Officer", count: 1, role: "Officer / Lieutenant / elite character", type: "leader", description: "Charakter model pre velenie proxy Antioch s pištoľou a dôstojníckym feelingom.", strengths: ["Jasný leader vzhľad", "Dobrá identita", "Flexibilný proxy"], weaknesses: ["Treba jasne oznámiť oficiálny ekvivalent", "Nie je tank"], tactics: "Použi ho ako mozog formácie. Nech riadi, nie predáva svoj život v prvom kole.", paintingNotes: "Olivový kabát, mosadzné detaily, biely kríž, červená pečať.", proxyFor: "DOPLNIŤ oficiálny New Antioch ekvivalent", stats: RULE_PLACEHOLDER },
      { id: "heavy-field-knight-gun", name: "Heavy Field-Knight with gun", count: 1, role: "Heavy weapon specialist / heavy infantry", type: "heavy", description: "Ťažký strelec, ktorý kontroluje lane a núti súpera neprechádzať otvoreným stredom.", strengths: ["Lane control", "Armoured look", "Ťažká výzbroj"], weaknesses: ["Drahý cieľ", "Potrebuje line of sight"], tactics: "Postav ho do lane, ktorý musí súper prekročiť. Chráň ho pred flankom.", paintingNotes: "Tmavá zelená, oceľ, mosadz, spálená hlaveň, špinavé čižmy.", proxyFor: "Heavy weapon / heavy infantry", stats: RULE_PLACEHOLDER },
      { id: "barber-surgeon", name: "Barber Surgeon", count: 1, role: "Medic / support", type: "support", description: "Medic/support model. Perfektný pre kampaň a pre udržanie elitných kusov pri živote.", strengths: ["Support identity", "Campaign flavor", "Chráni investície"], weaknesses: ["Nie je frontliner", "Musí byť blízko relevantných modelov"], tactics: "Drž ho za Field-Knightmi a pri leaderovi. Nie pri lacnom modeli na okraji mapy.", paintingNotes: "Krvavá zástera, mosadzné nástroje, bledé rukavice, temný kríž.", proxyFor: "Medic/support", stats: RULE_PLACEHOLDER },
      { id: "clergy-support", name: "Clergy support", count: 1, role: "Priest / chaplain / morale support", type: "support", description: "Náboženský support, ktorý dodáva Antioch proxy armáde svätú vojenskú identitu.", strengths: ["Morale/faith flavor", "Support aura", "Vizuálna dominanta"], weaknesses: ["Chrániť", "Nie je damage dealer"], tactics: "Aktivuj pred rozhodujúcim pushom alebo keď potrebuješ udržať formáciu pokope.", paintingNotes: "Krémová róba, červený vosk, mosadz, špinavý lem od blata.", proxyFor: "Priest/chaplain support", stats: RULE_PLACEHOLDER },
      { id: "freemen-a", name: "Freemen A", count: 6, role: "Basic infantry / yeomen / line troops", type: "troop", description: "Základná pechota proxy Antioch. Drží objective, strieľa a tvorí screen pre drahšie modely.", strengths: ["Jadro listu", "Drží priestor", "Lacné telá"], weaknesses: ["Nie sú elitní", "Bez krytu zomierajú"], tactics: "Hraj ich disciplinovane. Dvojice v kryte, nie random sprint do stredu." , paintingNotes: "Uniformná olivová, béžové popruhy, blato, tmavá oceľ." , proxyFor: "Basic infantry / yeomen", stats: RULE_PLACEHOLDER },
      { id: "field-knights", name: "Field-Knights", count: 3, role: "Elite infantry / shock troops", type: "elite", description: "Elitná pechota s krížovým vizuálom. Tvoje kvalitné kusy na držanie kľúčového priestoru alebo protiútok.", strengths: ["Elitný vzhľad", "Tlak", "Dobrá identita proxy armády"], weaknesses: ["Drahšie modely", "Nechcú byť obklopení"], tactics: "Použi ich ako druhú líniu za Freemanmi alebo ako tvrdý blok na objective." , paintingNotes: "Biele kríže na tmavých plášťoch, ošúchaný kov, červené purity seals." , proxyFor: "Elite infantry / shock troops", stats: RULE_PLACEHOLDER }
    ]
  }
];

const paintingGuides = [
  {
    army: "Heretic Legions",
    quick: "Čierny primer → tmavo červené látky → hrdzavý kov → chorá koža → červený/ zelený glow → krv a blato.",
    detailed: ["Armor drybrush tmavou oceľou a hrdzou", "Látky drž v tmavej červenej až bordovej", "Kožu rob bledú, fialovú, zelenkastú", "Okultné prvky nech majú jeden výrazný glow", "Base: blato, krv, rozbitý kov"],
    mistakes: ["Príliš čistý kov", "Príliš veľa jasných farieb", "Glow všade bez kontroly"],
    basing: "Mokrý trench mud, ostnatý drôt, rozbité drevo, krvavé kaluže."
  },
  {
    army: "Trench Pilgrims",
    quick: "Bone primer alebo svetlý zenithal → špinavé látky → drevo → popol → zaschnutá krv → relikvie.",
    detailed: ["Plátno maľuj krémovo, potom špinavé washe", "Drevo nech je tmavé a staré", "Kov len minimálne a ošúchaný", "Relikvie zvýrazni kosťovou a mosadzou", "Popol/prach na spodkoch rób"],
    mistakes: ["Príliš biele a čisté róby", "Žiadne blato", "Všetky modely rovnaký odtieň"],
    basing: "Popol, spálené drevo, kamenné relikvie, pútnický prach."
  },
  {
    army: "New Antioch Proxy",
    quick: "Tmavý primer → olivová uniforma → krémová látka → oceľ/mosadz → biele kríže → červené pečate → blato.",
    detailed: ["Freemen drž v jednotnej olivovej", "Field-Knights nech majú viac kovu a biele kríže", "Clergy a Barber Surgeon odlíš svetlou látkou", "Heavy gun očerni pri hlavni", "Weathering: škrabance, prach, blato"],
    mistakes: ["Vyzerá príliš fantasy rytier a málo WW1", "Čisté biele kríže bez poškodenia", "Chýba spoločná heraldika"],
    basing: "Battlefield mud, ostnatý drôt, rozbité tehly, nábojnice, sväté pečate v blate."
  }
];

const glossary = [
  ["Activation", "Aktivácia", "Moment, keď model koná."],
  ["Warband", "Vojnová družina / warband", "Tvoja malá armáda."],
  ["Ducats", "Dukáty / body", "Rozpočet na modely a výbavu."],
  ["Injury", "Zranenie", "Výsledok poškodenia alebo casualty efekt."],
  ["Morale", "Morálka", "Schopnosť warbandy držať sa pokope."],
  ["Cover", "Kryt", "Terrain chrániaci model."],
  ["Line of Sight", "Priama viditeľnosť", "Či model vidí cieľ."],
  ["Objective", "Cieľ", "Vec, ktorú scenár chce kontrolovať/splniť."],
  ["Scenario", "Scenár", "Podmienky bitky a víťazstva."],
  ["Campaign", "Kampaň", "Séria hier s vývojom warbandy."],
  ["Equipment", "Výbava", "Zbrane, armor, relikvie, predmety."],
  ["Ranged Attack", "Strelecký útok", "Útok na diaľku."],
  ["Melee Attack", "Útok na blízko", "Boj v kontakte."],
  ["Leader", "Vodca", "Veliteľský model."],
  ["Support", "Podpora", "Model, ktorý buffuje, lieči, debuffuje alebo pomáha."],
  ["Elite", "Elita", "Drahší a kvalitnejší model."],
  ["Heavy Weapon", "Ťažká zbraň", "Silná zbraň na kontrolu priestoru alebo veľký damage."]
];


/* Bundled private official layer for static/offline loading. Standalone copies are kept as tc-catalog.js and tc-reference.js. */
window.TRENCH_OFFICIAL_DATA = {
  game: "Trench Crusade",
  sourceName: "Trench Crusade Digital Rulebook + Warbands of Trench Crusade",
  sourceVersion: "1.0.3 private local battlekit extract",
  sourceStatus: "Private Official Data Layer",
  importedAt: "2026-06-25",
  notes: "Private hardcoded layer generated from locally supplied PDFs. Stores structured facts, names, and page references only; see official PDFs for exact wording.",
  factions: [
    { id: "heretic-legions", name: "Heretic Legions", sourcePage: "Warbands p. 109-116" },
    { id: "trench-pilgrims", name: "Trench Pilgrims", sourcePage: "Warbands p. 53-59" },
    { id: "new-antioch", name: "New Antioch", sourcePage: "Warbands p. 27-34" }
  ],
  battlekit: [
    { id: "na-automatic-pistol", name: "Automatic Pistol", type: "weapon", subtype: "ranged", cost: 20, currency: "ducats", factionIds: ["new-antioch"], requiredAnyKeywords: ["ELITE"], limit: "3", restrictions: ["ELITE only", "Limit: 3"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-automatic-rifle", name: "Automatic Rifle", type: "weapon", subtype: "ranged", cost: 40, currency: "ducats", factionIds: ["new-antioch"], limit: "1", rules: ["Bayonet Lug"], restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-automatic-shotgun", name: "Automatic Shotgun", type: "weapon", subtype: "ranged", cost: 15, currency: "ducats", factionIds: ["new-antioch"], limit: "2", rules: ["Bayonet Lug", "Shield Combo"], restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-bolt-action-rifle", name: "Bolt-Action Rifle", type: "weapon", subtype: "ranged", cost: 10, currency: "ducats", factionIds: ["new-antioch"], rules: ["Bayonet Lug"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-flamethrower", name: "Flamethrower", type: "weapon", subtype: "ranged", cost: 30, currency: "ducats", factionIds: ["new-antioch"], limit: "3", restrictions: ["Limit: 3"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-grenade-launcher", name: "Grenade Launcher", type: "weapon", subtype: "ranged", cost: 30, currency: "ducats", factionIds: ["new-antioch"], limit: "2", restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-heavy-flamethrower", name: "Heavy Flamethrower", type: "weapon", subtype: "ranged", cost: 55, currency: "ducats", factionIds: ["new-antioch"], limit: "1", restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-heavy-shotgun", name: "Heavy Shotgun", type: "weapon", subtype: "ranged", cost: 20, currency: "ducats", factionIds: ["new-antioch"], limit: "2", rules: ["Shield Combo"], restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-machine-gun", name: "Machine Gun", type: "weapon", subtype: "ranged", cost: 50, currency: "ducats", factionIds: ["new-antioch"], limit: "2", restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-pistol", name: "Pistol", type: "weapon", subtype: "ranged", cost: 6, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-semi-automatic-rifle", name: "Semi-Automatic Rifle", type: "weapon", subtype: "ranged", cost: 15, currency: "ducats", factionIds: ["new-antioch"], rules: ["Bayonet Lug"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-shotgun", name: "Shotgun", type: "weapon", subtype: "ranged", cost: 10, currency: "ducats", factionIds: ["new-antioch"], rules: ["Bayonet Lug", "Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-sniper-rifle", name: "Sniper Rifle", type: "weapon", subtype: "ranged", cost: 35, currency: "ducats", factionIds: ["new-antioch"], limit: "3", restrictions: ["Limit: 3"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-submachine-gun", name: "Submachine Gun", type: "weapon", subtype: "ranged", cost: 30, currency: "ducats", factionIds: ["new-antioch"], limit: "2", rules: ["Bayonet Lug", "Shield Combo"], restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-bayonet", name: "Bayonet", type: "weapon", subtype: "melee", cost: 2, currency: "ducats", factionIds: ["new-antioch"], rules: ["Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-great-hammer-maul", name: "Great Hammer/Maul", type: "weapon", subtype: "melee", cost: 10, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-great-sword-axe", name: "Great Sword/Axe", type: "weapon", subtype: "melee", cost: 12, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-misericordia", name: "Misericordia", type: "weapon", subtype: "melee", cost: 15, currency: "ducats", factionIds: ["new-antioch"], allowedProfileIds: ["combat-medic"], limit: "1", restrictions: ["Combat Medic only", "Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-polearm", name: "Polearm", type: "weapon", subtype: "melee", cost: 7, currency: "ducats", factionIds: ["new-antioch"], rules: ["Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-sword-axe", name: "Sword/Axe", type: "weapon", subtype: "melee", cost: 4, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-trench-club", name: "Trench Club", type: "weapon", subtype: "melee", cost: 3, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-trench-knife", name: "Trench Knife", type: "weapon", subtype: "melee", cost: 1, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-frag-grenades", name: "Frag Grenades", type: "weapon", subtype: "grenade", cost: 7, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-incendiary-grenades", name: "Incendiary Grenades", type: "weapon", subtype: "grenade", cost: 15, currency: "ducats", factionIds: ["new-antioch"], limit: "2", restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-satchel-charge", name: "Satchel Charge", type: "weapon", subtype: "grenade", cost: 15, currency: "ducats", factionIds: ["new-antioch"], limit: "3", rules: ["Consumable"], restrictions: ["Limit: 3", "1 per model"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 24" },
    { id: "na-heavy-ballistic-shield", name: "Heavy Ballistic Shield", type: "equipment", subtype: "shield", cost: 15, currency: "ducats", factionIds: ["new-antioch"], requiresAnyItemIds: ["na-machine-armour"], requiresAnyCostOptionIds: ["machine"], rules: ["Shield Combo"], restrictions: ["Machine Armour only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-trench-shield", name: "Trench Shield", type: "equipment", subtype: "shield", cost: 10, currency: "ducats", factionIds: ["new-antioch"], rules: ["Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-engineer-body-armour", name: "Engineer Body Armour", type: "equipment", subtype: "armor", cost: 45, currency: "ducats", factionIds: ["new-antioch"], allowedProfileIds: ["combat-engineer"], restrictions: ["Combat Engineer only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-machine-armour", name: "Machine Armour", type: "equipment", subtype: "armor", cost: 50, currency: "ducats", factionIds: ["new-antioch"], allowedProfileIds: ["mechanized-heavy-infantry"], requiredAnyKeywords: ["ELITE"], limit: "1 excluding Mechanized Heavy Infantry", restrictions: ["ELITE or Mechanized Heavy Infantry only", "Limit: 1 excluding Mechanized Heavy Infantry"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-reinforced-armour", name: "Reinforced Armour", type: "equipment", subtype: "armor", cost: 40, currency: "ducats", factionIds: ["new-antioch"], allowedProfileIds: ["mechanized-heavy-infantry"], requiredAnyKeywords: ["ELITE"], restrictions: ["ELITE or Mechanized Heavy Infantry only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-standard-armour", name: "Standard Armour", type: "equipment", subtype: "armor", cost: 15, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-binoculars", name: "Binoculars", type: "equipment", subtype: "gear", cost: 10, currency: "ducats", factionIds: ["new-antioch"], requiredAnyKeywords: ["ELITE"], restrictions: ["ELITE only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-combat-helmet", name: "Combat Helmet", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["new-antioch"], rules: ["Headgear"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-field-shrine", name: "Field Shrine", type: "equipment", subtype: "gear", cost: 2, currency: "glory", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-gas-mask", name: "Gas Mask", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-martyrdom-pills", name: "Martyrdom Pills", type: "equipment", subtype: "gear", cost: 1, currency: "glory", factionIds: ["new-antioch"], requiredAnyKeywords: ["ELITE"], limit: "2", rules: ["Consumable"], restrictions: ["ELITE only", "Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-medi-kit", name: "Medi-kit", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-mountaineer-kit", name: "Mountaineer Kit", type: "equipment", subtype: "gear", cost: 3, currency: "ducats", factionIds: ["new-antioch"], limit: "4", restrictions: ["Limit: 4"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-musical-instrument", name: "Musical Instrument", type: "equipment", subtype: "gear", cost: 15, currency: "ducats", factionIds: ["new-antioch"], limit: "1", restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-shovel", name: "Shovel", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },
    { id: "na-troop-flag", name: "Troop Flag", type: "equipment", subtype: "gear", cost: 1, currency: "glory", factionIds: ["new-antioch"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 25" },

    { id: "tp-automatic-pistol", name: "Automatic Pistol", type: "weapon", subtype: "ranged", cost: 20, currency: "ducats", factionIds: ["trench-pilgrims"], limit: "2", restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-blunderbuss", name: "Blunderbuss", type: "weapon", subtype: "ranged", cost: 5, currency: "ducats", factionIds: ["trench-pilgrims"], rules: ["Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-bolt-action-rifle", name: "Bolt-Action Rifle", type: "weapon", subtype: "ranged", cost: 10, currency: "ducats", factionIds: ["trench-pilgrims"], rules: ["Bayonet Lug"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-flamethrower", name: "Flamethrower", type: "weapon", subtype: "ranged", cost: 30, currency: "ducats", factionIds: ["trench-pilgrims"], limit: "2", restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-machine-gun", name: "Machine Gun", type: "weapon", subtype: "ranged", cost: 2, currency: "glory", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-musket", name: "Musket", type: "weapon", subtype: "ranged", cost: 5, currency: "ducats", factionIds: ["trench-pilgrims"], rules: ["Bayonet Lug"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-pistol", name: "Pistol", type: "weapon", subtype: "ranged", cost: 6, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-punt-gun", name: "Punt Gun", type: "weapon", subtype: "ranged", cost: 20, currency: "ducats", factionIds: ["trench-pilgrims"], limit: "2", restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-semi-automatic-rifle", name: "Semi-Automatic Rifle", type: "weapon", subtype: "ranged", cost: 15, currency: "ducats", factionIds: ["trench-pilgrims"], rules: ["Bayonet Lug"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-shotgun", name: "Shotgun", type: "weapon", subtype: "ranged", cost: 10, currency: "ducats", factionIds: ["trench-pilgrims"], rules: ["Bayonet Lug", "Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-sniper-rifle", name: "Sniper Rifle", type: "weapon", subtype: "ranged", cost: 2, currency: "glory", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-submachine-gun", name: "Submachine Gun", type: "weapon", subtype: "ranged", cost: 2, currency: "glory", factionIds: ["trench-pilgrims"], rules: ["Bayonet Lug", "Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 49" },
    { id: "tp-anti-tank-hammer", name: "Anti-Tank Hammer", type: "weapon", subtype: "melee", cost: 35, currency: "ducats", factionIds: ["trench-pilgrims"], requiredAnyKeywords: ["ELITE"], limit: "3", restrictions: ["ELITE only", "Limit: 3"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-bayonet", name: "Bayonet", type: "weapon", subtype: "melee", cost: 2, currency: "ducats", factionIds: ["trench-pilgrims"], rules: ["Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-flail-scourge", name: "Flail/Scourge", type: "weapon", subtype: "melee", cost: 5, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-great-hammer-maul", name: "Great Hammer/Maul", type: "weapon", subtype: "melee", cost: 10, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-great-sword-axe", name: "Great Sword/Axe", type: "weapon", subtype: "melee", cost: 12, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-misericordia", name: "Misericordia", type: "weapon", subtype: "melee", cost: 15, currency: "ducats", factionIds: ["trench-pilgrims"], limit: "1", restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-polearm", name: "Polearm", type: "weapon", subtype: "melee", cost: 7, currency: "ducats", factionIds: ["trench-pilgrims"], rules: ["Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-sword-axe", name: "Sword/Axe", type: "weapon", subtype: "melee", cost: 4, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-trench-club", name: "Trench Club", type: "weapon", subtype: "melee", cost: 3, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-trench-knife", name: "Trench Knife", type: "weapon", subtype: "melee", cost: 1, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-incendiary-grenades", name: "Incendiary Grenades", type: "weapon", subtype: "grenade", cost: 15, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-molotov-cocktail", name: "Molotov Cocktail", type: "weapon", subtype: "grenade", cost: 5, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-warcross", name: "Warcross", type: "weapon", subtype: "grenade", cost: 5, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-holy-icon-shield", name: "Holy Icon Shield", type: "equipment", subtype: "shield", cost: 2, currency: "glory", factionIds: ["trench-pilgrims"], requiredAnyKeywords: ["ELITE"], rules: ["Shield Combo"], restrictions: ["ELITE only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-trench-shield", name: "Trench Shield", type: "equipment", subtype: "shield", cost: 10, currency: "ducats", factionIds: ["trench-pilgrims"], rules: ["Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-reinforced-armour", name: "Reinforced Armour", type: "equipment", subtype: "armor", cost: 40, currency: "ducats", factionIds: ["trench-pilgrims"], requiredAnyKeywords: ["ELITE"], restrictions: ["ELITE only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-standard-armour", name: "Standard Armour", type: "equipment", subtype: "armor", cost: 15, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-blessed-icon", name: "Blessed Icon", type: "equipment", subtype: "gear", cost: 15, currency: "ducats", factionIds: ["trench-pilgrims"], rules: ["Consumable"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-field-shrine", name: "Field Shrine", type: "equipment", subtype: "gear", cost: 2, currency: "glory", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-gas-mask", name: "Gas Mask", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-holy-relic", name: "Holy Relic", type: "equipment", subtype: "gear", cost: 2, currency: "glory", factionIds: ["trench-pilgrims"], requiredAnyKeywords: ["ELITE"], restrictions: ["ELITE only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-incendiary-ammunition", name: "Incendiary Ammunition", type: "equipment", subtype: "gear", cost: 15, currency: "ducats", factionIds: ["trench-pilgrims"], limit: "1", rules: ["Consumable"], restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-iron-capirote", name: "Iron Capirote", type: "equipment", subtype: "gear", cost: 7, currency: "ducats", factionIds: ["trench-pilgrims"], rules: ["Headgear"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-martyrdom-pills", name: "Martyrdom Pills", type: "equipment", subtype: "gear", cost: 20, currency: "ducats", factionIds: ["trench-pilgrims"], limit: "3", rules: ["Consumable"], restrictions: ["Limit: 3"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-medi-kit", name: "Medi-kit", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["trench-pilgrims"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-mountaineer-kit", name: "Mountaineer Kit", type: "equipment", subtype: "gear", cost: 3, currency: "ducats", factionIds: ["trench-pilgrims"], limit: "1", restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-musical-instrument", name: "Musical Instrument", type: "equipment", subtype: "gear", cost: 15, currency: "ducats", factionIds: ["trench-pilgrims"], limit: "1", restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },
    { id: "tp-troop-flag", name: "Troop Flag", type: "equipment", subtype: "gear", cost: 1, currency: "glory", factionIds: ["trench-pilgrims"], limit: "1", restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 50" },

    { id: "hl-anti-materiel-rifle", name: "Anti-Materiel Rifle", type: "weapon", subtype: "ranged", cost: 3, currency: "glory", factionIds: ["heretic-legions"], limit: "1", restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-automatic-rifle", name: "Automatic Rifle", type: "weapon", subtype: "ranged", cost: 2, currency: "glory", factionIds: ["heretic-legions"], limit: "2", rules: ["Bayonet Lug"], restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-automatic-shotgun", name: "Automatic Shotgun", type: "weapon", subtype: "ranged", cost: 15, currency: "ducats", factionIds: ["heretic-legions"], rules: ["Bayonet Lug", "Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-bolt-action-rifle", name: "Bolt-Action Rifle", type: "weapon", subtype: "ranged", cost: 10, currency: "ducats", factionIds: ["heretic-legions"], rules: ["Bayonet Lug"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-flamethrower", name: "Flamethrower", type: "weapon", subtype: "ranged", cost: 30, currency: "ducats", factionIds: ["heretic-legions"], limit: "3", restrictions: ["Limit: 3"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-grenade-launcher", name: "Grenade Launcher", type: "weapon", subtype: "ranged", cost: 30, currency: "ducats", factionIds: ["heretic-legions"], limit: "2", restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-heavy-flamethrower", name: "Heavy Flamethrower", type: "weapon", subtype: "ranged", cost: 55, currency: "ducats", factionIds: ["heretic-legions"], limit: "2", restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-machine-gun", name: "Machine Gun", type: "weapon", subtype: "ranged", cost: 50, currency: "ducats", factionIds: ["heretic-legions"], limit: "1", restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-pistol", name: "Pistol", type: "weapon", subtype: "ranged", cost: 6, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-semi-automatic-rifle", name: "Semi-Automatic Rifle", type: "weapon", subtype: "ranged", cost: 15, currency: "ducats", factionIds: ["heretic-legions"], rules: ["Bayonet Lug"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-shotgun", name: "Shotgun", type: "weapon", subtype: "ranged", cost: 10, currency: "ducats", factionIds: ["heretic-legions"], rules: ["Bayonet Lug", "Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-silenced-pistol", name: "Silenced Pistol", type: "weapon", subtype: "ranged", cost: 15, currency: "ducats", factionIds: ["heretic-legions"], requiredAnyKeywords: ["ELITE"], restrictions: ["ELITE only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-submachine-gun", name: "Submachine Gun", type: "weapon", subtype: "ranged", cost: 2, currency: "glory", factionIds: ["heretic-legions"], rules: ["Bayonet Lug", "Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 105" },
    { id: "hl-bayonet", name: "Bayonet", type: "weapon", subtype: "melee", cost: 2, currency: "ducats", factionIds: ["heretic-legions"], rules: ["Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-blasphemous-staff", name: "Blasphemous Staff", type: "weapon", subtype: "melee", cost: 2, currency: "glory", factionIds: ["heretic-legions"], requiredAnyKeywords: ["ELITE"], restrictions: ["ELITE only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-great-hammer-maul", name: "Great Hammer/Maul", type: "weapon", subtype: "melee", cost: 10, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-great-sword-axe", name: "Great Sword/Axe", type: "weapon", subtype: "melee", cost: 12, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-hellblade", name: "Hellblade", type: "weapon", subtype: "melee", cost: 1, currency: "glory", factionIds: ["heretic-legions"], limit: "2", restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-polearm", name: "Polearm", type: "weapon", subtype: "melee", cost: 7, currency: "ducats", factionIds: ["heretic-legions"], rules: ["Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-sacrificial-blade", name: "Sacrificial Blade", type: "weapon", subtype: "melee", cost: 23, currency: "ducats", factionIds: ["heretic-legions"], requiredAnyKeywords: ["ELITE"], limit: "2", restrictions: ["ELITE only", "Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-sword-axe", name: "Sword/Axe", type: "weapon", subtype: "melee", cost: 4, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-tartarus-claws", name: "Tartarus Claws", type: "weapon", subtype: "melee", cost: 15, currency: "ducats", factionIds: ["heretic-legions"], allowedProfileIds: ["death-commando"], restrictions: ["Death Commando only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-trench-club", name: "Trench Club", type: "weapon", subtype: "melee", cost: 3, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-trench-knife", name: "Trench Knife", type: "weapon", subtype: "melee", cost: 1, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-frag-grenades", name: "Frag Grenades", type: "weapon", subtype: "grenade", cost: 7, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-gas-grenades", name: "Gas Grenades", type: "weapon", subtype: "grenade", cost: 10, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-incendiary-grenades", name: "Incendiary Grenades", type: "weapon", subtype: "grenade", cost: 15, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-trench-shield", name: "Trench Shield", type: "equipment", subtype: "shield", cost: 10, currency: "ducats", factionIds: ["heretic-legions"], rules: ["Shield Combo"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-reinforced-armour", name: "Reinforced Armour", type: "equipment", subtype: "armor", cost: 40, currency: "ducats", factionIds: ["heretic-legions"], allowedProfileIds: ["anointed-heavy-infantry"], requiredAnyKeywords: ["ELITE"], restrictions: ["Anointed or ELITE only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-standard-armour", name: "Standard Armour", type: "equipment", subtype: "armor", cost: 15, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-binoculars", name: "Binoculars", type: "equipment", subtype: "gear", cost: 10, currency: "ducats", factionIds: ["heretic-legions"], requiredAnyKeywords: ["ELITE"], restrictions: ["ELITE only"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-combat-helmet", name: "Combat Helmet", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["heretic-legions"], rules: ["Headgear"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-gas-mask", name: "Gas Mask", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-hellbound-soul-contract", name: "Hellbound Soul Contract", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["heretic-legions"], allowedProfileIds: ["heretic-trooper"], limit: "3", restrictions: ["Heretic Troopers and Legionnaires only", "Limit: 3"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-incendiary-ammunition", name: "Incendiary Ammunition", type: "equipment", subtype: "gear", cost: 15, currency: "ducats", factionIds: ["heretic-legions"], limit: "1", rules: ["Consumable"], restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-infernal-brand", name: "Infernal Brand", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-mountaineer-kit", name: "Mountaineer Kit", type: "equipment", subtype: "gear", cost: 3, currency: "ducats", factionIds: ["heretic-legions"], limit: "2", restrictions: ["Limit: 2"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-musical-instrument", name: "Musical Instrument", type: "equipment", subtype: "gear", cost: 15, currency: "ducats", factionIds: ["heretic-legions"], limit: "1", restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-shovel", name: "Shovel", type: "equipment", subtype: "gear", cost: 5, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-troop-flag", name: "Troop Flag", type: "equipment", subtype: "gear", cost: 1, currency: "glory", factionIds: ["heretic-legions"], limit: "1", restrictions: ["Limit: 1"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-unholy-relic", name: "Unholy Relic", type: "equipment", subtype: "gear", cost: 15, currency: "ducats", factionIds: ["heretic-legions"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" },
    { id: "hl-unholy-trinket", name: "Unholy Trinket", type: "equipment", subtype: "gear", cost: 15, currency: "ducats", factionIds: ["heretic-legions"], rules: ["Consumable"], source: "Warbands of Trench Crusade", sourcePage: "Warbands p. 106" }
  ],
  units: [
    {
      id: "heretic-priest",
      officialUnitId: "heretic-priest",
      localUnitId: "heretic-priest",
      factionId: "heretic-legions",
      name: "Heretic Priest",
      aliases: ["Priest", "Heretic Legions leader"],
      sourcePage: "Warbands p. 109",
      cost: "80 ducats",
      builder: { factionBuilderId: "heretic-legions", cost: 80, min: 1, max: 1, required: true, category: "leader" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "+2 DICE", melee: "+2 DICE", armour: "0" },
      keywords: ["HERETIC", "ELITE", "LEADER", "TOUGH"],
      equipment: [{ name: "Any Heretic Legions armoury battlekit", sourcePage: "Warbands p. 109" }],
      abilities: [{ name: "Puppet Master ACTION", sourcePage: "Warbands p. 109", note: "Short forced-movement occult action; use official wording at table." }],
      notes: "Required leader for a Heretic Legions warband."
    },
    {
      id: "heretic-trooper",
      officialUnitId: "heretic-trooper",
      localUnitId: "heretic-trooper",
      factionId: "heretic-legions",
      name: "Heretic Trooper",
      aliases: ["Heretic Troopers", "Heretic Legionnaire"],
      sourcePage: "Warbands p. 112",
      cost: "30 ducats",
      builder: { factionBuilderId: "heretic-legions", cost: 30, min: 0, max: null, required: false, category: "troop" },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+0 DICE", armour: "0" },
      alternateProfiles: [
        { name: "Heretic Legionnaire", movement: "6\"/Infantry", ranged: "See ability", melee: "See ability", armour: "0", baseSize: "25mm" }
      ],
      keywords: ["HERETIC"],
      equipment: [{ name: "Any Heretic Legions armoury battlekit", sourcePage: "Warbands p. 112" }],
      abilities: [{ name: "Heretic Legionnaires", sourcePage: "Warbands p. 112", note: "Upgrade option changes one combat characteristic; check exact limit in PDF." }]
    },
    {
      id: "death-commando",
      officialUnitId: "death-commando",
      localUnitId: "death-commando",
      factionId: "heretic-legions",
      name: "Death Commando",
      aliases: ["Death Commando infiltrator"],
      sourcePage: "Warbands p. 110",
      cost: "90 ducats",
      builder: { factionBuilderId: "heretic-legions", cost: 90, min: 0, max: 1, required: false, category: "elite" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "+1 DICE", melee: "+2 DICE", armour: "0" },
      keywords: ["HERETIC", "ELITE", "INFILTRATOR"],
      equipment: [
        { name: "Heretic Legions battlekit with listed restrictions", sourcePage: "Warbands p. 110" },
        { name: "Silenced Pistols" },
        { name: "Tormentor Chains" },
        { name: "Gas Grenades" }
      ],
      abilities: [
        { name: "Stealth Generator", sourcePage: "Warbands p. 110", note: "Makes ranged attacks against it harder." },
        { name: "Hide ACTION", sourcePage: "Warbands p. 110", note: "Terrain-based concealment action; see official trigger and break conditions." }
      ]
    },
    {
      id: "anointed-heavy-infantry",
      officialUnitId: "anointed-heavy-infantry",
      localUnitId: "anointed-heavy",
      factionId: "heretic-legions",
      name: "Anointed Heavy Infantry",
      aliases: ["Anointed Heavy", "Anointed"],
      sourcePage: "Warbands p. 115",
      cost: "95 ducats",
      builder: { factionBuilderId: "heretic-legions", cost: 95, min: 0, max: 5, required: false, category: "heavy" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "+1 DICE", melee: "+1 DICE", armour: "-2" },
      keywords: ["HERETIC", "STRONG"],
      equipment: [
        { name: "Reinforced Armour", sourcePage: "Warbands p. 115" },
        { name: "Infernal Brand", sourcePage: "Warbands p. 115" },
        { name: "Any Heretic Legions armoury battlekit except armour", sourcePage: "Warbands p. 115" }
      ],
      abilities: []
    },
    {
      id: "artillery-witch",
      officialUnitId: "artillery-witch",
      localUnitId: "artillery-witch",
      factionId: "heretic-legions",
      name: "Artillery Witch",
      aliases: ["Witch", "Infernal artillery"],
      sourcePage: "Warbands p. 116",
      cost: "100 ducats",
      builder: { factionBuilderId: "heretic-legions", cost: 100, min: 0, max: 1, required: false, category: "support" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "-1 DICE", armour: "0" },
      keywords: ["HERETIC", "ARTIFICIAL", "NEGATE FEAR", "NEGATE GAS"],
      equipment: [
        { name: "Infernal Bombs", sourcePage: "Warbands p. 116" },
        { name: "Heretic Legions battlekit except ranged weapons and grenades", sourcePage: "Warbands p. 116" }
      ],
      abilities: [
        { name: "Abiotic Life", sourcePage: "Warbands p. 116", note: "Gas attacks are less effective against it." },
        { name: "Artillery Witch Battery", sourcePage: "Warbands p. 116", note: "Campaign/list-building allowance for a second Witch at higher warband value." },
        { name: "Levitate", sourcePage: "Warbands p. 116", note: "Simplifies climb, jump, and fall handling." }
      ]
    },
    {
      id: "war-wolf-assault-beast",
      officialUnitId: "war-wolf-assault-beast",
      localUnitId: "war-wolf",
      factionId: "heretic-legions",
      name: "War Wolf Assault Beast",
      aliases: ["War Wolf"],
      sourcePage: "Warbands p. 113",
      cost: "145 ducats",
      builder: { factionBuilderId: "heretic-legions", cost: 145, min: 0, max: 1, required: false, category: "monster" },
      baseSize: "50mm",
      stats: { movement: "8\"/Infantry", ranged: "-", melee: "+2 DICE", armour: "-3" },
      keywords: ["HERETIC", "ARTIFICIAL", "FEAR", "NEGATE DIFFICULT TERRAIN", "TOUGH"],
      equipment: [
        { name: "Chainsaw Mouth", sourcePage: "Warbands p. 113" },
        { name: "Shredding Claws", sourcePage: "Warbands p. 113" }
      ],
      abilities: [
        { name: "Assault Beast", sourcePage: "Warbands p. 113", note: "Two built-in melee weapons with special attack handling." },
        { name: "Loping Dash", sourcePage: "Warbands p. 113", note: "Dash action is more reliable." }
      ]
    },
    {
      id: "chorister",
      officialUnitId: "chorister",
      localUnitId: "chorister",
      factionId: "heretic-legions",
      name: "Chorister",
      aliases: ["Unholy singer"],
      sourcePage: "Warbands p. 111",
      cost: "65 ducats",
      builder: { factionBuilderId: "heretic-legions", cost: 65, min: 0, max: 1, required: false, category: "support" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "-2 DICE", melee: "+2 DICE", armour: "0" },
      keywords: ["HERETIC", "ELITE", "FEAR"],
      equipment: [{ name: "Any Heretic Legions armoury battlekit", sourcePage: "Warbands p. 111" }],
      abilities: [{ name: "Unholy Hymns", sourcePage: "Warbands p. 111", note: "Enemy success rolls nearby are worsened; check exact range in PDF." }]
    },
    {
      id: "war-prophet",
      officialUnitId: "war-prophet",
      localUnitId: "war-prophet",
      factionId: "trench-pilgrims",
      name: "War Prophet",
      aliases: ["Prophet", "Prophetess"],
      sourcePage: "Warbands p. 53",
      cost: "80 ducats",
      builder: { factionBuilderId: "trench-pilgrims", cost: 80, min: 1, max: 1, required: true, category: "leader" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "+2 DICE", melee: "+2 DICE", armour: "0" },
      keywords: ["PILGRIM", "ELITE", "LEADER"],
      equipment: [{ name: "Any Trench Pilgrims armoury battlekit", sourcePage: "Warbands p. 53" }],
      abilities: [
        { name: "Loudspeakers ACTION", sourcePage: "Warbands p. 53", note: "Moves nearby friendly models toward visible enemies or normally if none are visible." },
        { name: "Laying on of Hands ACTION", sourcePage: "Warbands p. 53", note: "Removes Blood Markers from a nearby friendly model on a successful roll." },
        { name: "Memento Mori", sourcePage: "Warbands p. 53", note: "First Out of Action result is softened; cannot also take TOUGH." }
      ],
      notes: "Required leader for a Trench Pilgrims warband."
    },
    {
      id: "communicant",
      officialUnitId: "communicant",
      localUnitId: "communicant",
      factionId: "trench-pilgrims",
      name: "Communicant",
      aliases: ["Holy bruiser"],
      sourcePage: "Warbands p. 54",
      cost: "100 ducats",
      builder: { factionBuilderId: "trench-pilgrims", cost: 100, min: 0, max: 1, required: false, category: "elite" },
      baseSize: "40mm",
      stats: { movement: "6\"/Infantry", ranged: "-3 DICE", melee: "+2 DICE", armour: "0" },
      keywords: ["PILGRIM", "ELITE", "REGENERATE 1", "STRONG", "TOUGH"],
      equipment: [
        { name: "Communicant Cross", sourcePage: "Warbands p. 54" },
        { name: "Iron Capirote" },
        { name: "Gas Mask" },
        { name: "Any Trench Pilgrims armoury battlekit", sourcePage: "Warbands p. 54" }
      ],
      abilities: [
        { name: "Bodyguard", sourcePage: "Warbands p. 54", note: "Can take some hits for nearby PILGRIM models; blast attacks are excluded." },
        { name: "The Communicant Cross", sourcePage: "Warbands p. 54", note: "Built-in protective equipment reference." }
      ]
    },
    {
      id: "castigator",
      officialUnitId: "castigator",
      localUnitId: "castigator",
      factionId: "trench-pilgrims",
      name: "Castigator",
      aliases: ["Pilgrim disciplinarian"],
      sourcePage: "Warbands p. 55",
      cost: "50 ducats",
      builder: { factionBuilderId: "trench-pilgrims", cost: 50, min: 0, max: 1, required: false, category: "elite" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "+1 DICE", melee: "+1 DICE", armour: "0" },
      keywords: ["PILGRIM", "ELITE"],
      equipment: [{ name: "Any Trench Pilgrims armoury battlekit", sourcePage: "Warbands p. 55" }],
      abilities: [
        { name: "Enforced Orthodoxy ACTION", sourcePage: "Warbands p. 55", note: "Can stand nearby friendly Down models back up." },
        { name: "Whip of God", sourcePage: "Warbands p. 55", note: "Can attack friendly models for morale benefit later." },
        { name: "Zealot Strength", sourcePage: "Warbands p. 55", note: "Paid STRONG upgrade option." }
      ]
    },
    {
      id: "trench-pilgrim",
      officialUnitId: "trench-pilgrim",
      localUnitId: "trench-pilgrim",
      factionId: "trench-pilgrims",
      name: "Trench Pilgrim",
      aliases: ["Trench Pilgrims", "Martyr Penitent"],
      sourcePage: "Warbands p. 56",
      cost: "30 ducats",
      builder: { factionBuilderId: "trench-pilgrims", cost: 30, min: 0, max: null, required: false, category: "troop" },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+0 DICE", armour: "0" },
      alternateProfiles: [
        { name: "Martyr Penitent", movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+1 DICE", armour: "0", baseSize: "25mm" }
      ],
      keywords: ["PILGRIM"],
      equipment: [{ name: "Any Trench Pilgrims armoury battlekit", sourcePage: "Warbands p. 56" }],
      abilities: [
        { name: "Resurrection", sourcePage: "Warbands p. 56", note: "Campaign resurrection path into Martyr Penitent profile." },
        { name: "Zealot Strength", sourcePage: "Warbands p. 56", note: "Limited STRONG upgrade with base-size change." }
      ]
    },
    {
      id: "ecclesiastic-prisoner",
      officialUnitId: "ecclesiastic-prisoner",
      localUnitId: "ecclesiastic-prisoner",
      factionId: "trench-pilgrims",
      name: "Ecclesiastic Prisoner",
      aliases: ["Ecclesiastic Prisoners", "Prisoner"],
      sourcePage: "Warbands p. 58",
      cost: "20 ducats",
      builder: { factionBuilderId: "trench-pilgrims", cost: 20, min: 0, max: null, required: false, category: "troop" },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "-", melee: "-1 DICE", armour: "0" },
      keywords: ["PILGRIM"],
      equipment: [
        { name: "Iron Capirote", sourcePage: "Warbands p. 58" },
        { name: "Martyrdom Device option", sourcePage: "Warbands p. 58" }
      ],
      abilities: [
        { name: "Awaited", sourcePage: "Warbands p. 58", note: "Martyrdom Device casualty handling for morale." },
        { name: "Feeble Flailing", sourcePage: "Warbands p. 58", note: "Can make a weak melee attack even without a melee weapon." },
        { name: "Mad Dash", sourcePage: "Warbands p. 58", note: "Dash is more reliable." },
        { name: "Martyrdom Device", sourcePage: "Warbands p. 58", note: "Explosive option; see official injury details." }
      ]
    },
    {
      id: "anchorite-shrine",
      officialUnitId: "anchorite-shrine",
      localUnitId: "shrine-anchorite",
      factionId: "trench-pilgrims",
      name: "Anchorite Shrine",
      aliases: ["Shrine Anchorite", "Anchorite"],
      sourcePage: "Warbands p. 59",
      cost: "140 ducats",
      builder: { factionBuilderId: "trench-pilgrims", cost: 140, min: 0, max: 1, required: false, category: "heavy" },
      baseSize: "60mm",
      stats: { movement: "6\"/Infantry", ranged: "-", melee: "+2 DICE", armour: "-3" },
      keywords: ["PILGRIM", "FEAR", "NEGATE SHRAPNEL", "STRONG", "TOUGH"],
      equipment: [
        { name: "Bonebreaker Mace", sourcePage: "Warbands p. 59" },
        { name: "Catherine Wheel", sourcePage: "Warbands p. 59" }
      ],
      abilities: [
        { name: "Broken on the Wheel", sourcePage: "Warbands p. 59", note: "Pre-game sacrifice changes its protection state until the first serious result." },
        { name: "Symphony of Slaughter", sourcePage: "Warbands p. 59", note: "Uses two built-in melee weapons with special sequencing." }
      ]
    },
    {
      id: "lieutenant",
      officialUnitId: "lieutenant",
      localUnitId: "ace-officer",
      factionId: "new-antioch",
      name: "Lieutenant",
      aliases: ["Ace / Officer", "Officer", "New Antioch leader"],
      sourcePage: "Warbands p. 27",
      cost: "70 ducats",
      builder: { factionBuilderId: "new-antioch", cost: 70, min: 1, max: 1, required: true, category: "leader" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "+2 DICE", melee: "+2 DICE", armour: "0" },
      keywords: ["NEW ANTIOCH", "ELITE", "LEADER", "TOUGH"],
      equipment: [{ name: "Any New Antioch armoury battlekit", sourcePage: "Warbands p. 27" }],
      abilities: [{ name: "Hold Your Fire! ACTION", sourcePage: "Warbands p. 27", note: "Orders an eligible enemy model to activate; check line of sight and timing in PDF." }],
      notes: "Official mapping for the local Ace / Officer proxy."
    },
    {
      id: "trench-cleric",
      officialUnitId: "trench-cleric",
      localUnitId: "clergy-support",
      factionId: "new-antioch",
      name: "Trench Cleric",
      aliases: ["Clergy support", "Chaplain", "Cleric"],
      sourcePage: "Warbands p. 29",
      cost: "60 ducats",
      builder: { factionBuilderId: "new-antioch", cost: 60, min: 0, max: 1, required: false, category: "support" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "+1 DICE", melee: "+1 DICE", armour: "0" },
      keywords: ["NEW ANTIOCH", "ELITE", "NEGATE FEAR"],
      equipment: [{ name: "Any New Antioch armoury battlekit", sourcePage: "Warbands p. 29" }],
      abilities: [
        { name: "God is With Us! ACTION", sourcePage: "Warbands p. 29", note: "Places a Blessing Marker on itself or nearby friendly model on success." },
        { name: "Onward Christian Soldiers!", sourcePage: "Warbands p. 29", note: "Nearby friendly NEW ANTIOCH models gain fear protection." }
      ],
      notes: "Official mapping for the local Clergy support proxy."
    },
    {
      id: "yeomen",
      officialUnitId: "yeomen",
      localUnitId: "freemen-a",
      factionId: "new-antioch",
      name: "Yeomen",
      aliases: ["Freemen A", "Yeoman", "Trench Mole"],
      sourcePage: "Warbands p. 30",
      cost: "30 ducats",
      builder: { factionBuilderId: "new-antioch", cost: 30, min: 0, max: null, required: false, category: "troop" },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+0 DICE", armour: "0" },
      alternateProfiles: [
        { name: "Trench Mole", movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+0 DICE", armour: "0", baseSize: "25mm" }
      ],
      keywords: ["NEW ANTIOCH"],
      equipment: [
        { name: "Bolt-Action Rifle reduced-cost option", sourcePage: "Warbands p. 30" },
        { name: "Any New Antioch armoury battlekit", sourcePage: "Warbands p. 30" }
      ],
      abilities: [{ name: "Trench Moles", sourcePage: "Warbands p. 30", note: "Limited INFILTRATOR upgrade option." }],
      notes: "Official mapping for the local Freemen A proxy."
    },
    {
      id: "shock-troopers",
      officialUnitId: "shock-troopers",
      localUnitId: "field-knights",
      factionId: "new-antioch",
      name: "Shock Troopers",
      aliases: ["Field-Knights", "Shock Trooper"],
      sourcePage: "Warbands p. 31",
      cost: "45 ducats",
      builder: { factionBuilderId: "new-antioch", cost: 45, min: 0, max: 5, required: false, category: "elite" },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+1 DICE", armour: "0" },
      keywords: ["NEW ANTIOCH"],
      equipment: [{ name: "Any New Antioch armoury battlekit", sourcePage: "Warbands p. 31" }],
      abilities: [
        { name: "Assault Drill", sourcePage: "Warbands p. 31", note: "Can ignore HEAVY on one melee weapon under listed limit." },
        { name: "Shock Charge", sourcePage: "Warbands p. 31", note: "Charge bonus is more reliable." }
      ],
      notes: "Official mapping for the local Field-Knights proxy."
    },
    {
      id: "mechanized-heavy-infantry",
      officialUnitId: "mechanized-heavy-infantry",
      localUnitId: "heavy-field-knight-gun",
      factionId: "new-antioch",
      name: "Mechanized Heavy Infantry",
      aliases: ["Heavy Field-Knight with gun", "Mechanized Heavy", "MHI"],
      sourcePage: "Warbands p. 33",
      cost: "85 or 95 ducats",
      builder: {
        factionBuilderId: "new-antioch",
        min: 0,
        max: 3,
        required: false,
        category: "heavy",
        costOptions: [
          { id: "reinforced", label: "Reinforced Armour", cost: 85 },
          { id: "machine", label: "Machine Armour", cost: 95 }
        ]
      },
      baseSize: "40mm",
      stats: { movement: "6\"/Infantry", ranged: "+1 DICE", melee: "+0 DICE", armour: "-2/-3" },
      keywords: ["NEW ANTIOCH", "STRONG"],
      equipment: [
        { name: "Reinforced Armour or Machine Armour", sourcePage: "Warbands p. 33" },
        { name: "Any New Antioch armoury battlekit except armour", sourcePage: "Warbands p. 33" }
      ],
      abilities: [],
      notes: "Official mapping for the local Heavy Field-Knight with gun proxy."
    },
    {
      id: "combat-medic",
      officialUnitId: "combat-medic",
      localUnitId: "barber-surgeon",
      factionId: "new-antioch",
      name: "Combat Medic",
      aliases: ["Barber Surgeon", "Medic"],
      sourcePage: "Warbands p. 34",
      cost: "65 ducats",
      builder: { factionBuilderId: "new-antioch", cost: 65, min: 0, max: 1, required: false, category: "support" },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+0 DICE", armour: "-1" },
      keywords: ["NEW ANTIOCH", "NEGATE FEAR"],
      equipment: [
        { name: "Standard Armour", sourcePage: "Warbands p. 34" },
        { name: "Gas Mask", sourcePage: "Warbands p. 34" },
        { name: "Medi-kit", sourcePage: "Warbands p. 34" },
        { name: "Misericordia", sourcePage: "Warbands p. 34" },
        { name: "Any New Antioch armoury battlekit except armour", sourcePage: "Warbands p. 34" }
      ],
      abilities: [
        { name: "Expert Medic", sourcePage: "Warbands p. 34", note: "Treat action is more reliable with a Medi-kit." },
        { name: "Finish the Fallen", sourcePage: "Warbands p. 34", note: "Melee attacks are harsher against eligible Down targets." }
      ],
      notes: "Official mapping for the local Barber Surgeon proxy."
    }
  ],
  mappings: [
    { localUnitId: "heretic-priest", officialUnitId: "heretic-priest", aliases: ["Heretic Priest"] },
    { localUnitId: "heretic-trooper", officialUnitId: "heretic-trooper", aliases: ["Heretic Troopers"] },
    { localUnitId: "death-commando", officialUnitId: "death-commando", aliases: ["Death Commando"] },
    { localUnitId: "anointed-heavy", officialUnitId: "anointed-heavy-infantry", aliases: ["Anointed Heavy Infantry"] },
    { localUnitId: "artillery-witch", officialUnitId: "artillery-witch", aliases: ["Artillery Witch"] },
    { localUnitId: "war-wolf", officialUnitId: "war-wolf-assault-beast", aliases: ["War Wolf Assault Beast"] },
    { localUnitId: "chorister", officialUnitId: "chorister", aliases: ["Chorister"] },
    { localUnitId: "war-prophet", officialUnitId: "war-prophet", aliases: ["War Prophet"] },
    { localUnitId: "communicant", officialUnitId: "communicant", aliases: ["Communicant"] },
    { localUnitId: "castigator", officialUnitId: "castigator", aliases: ["Castigator"] },
    { localUnitId: "trench-pilgrim", officialUnitId: "trench-pilgrim", aliases: ["Trench Pilgrim"] },
    { localUnitId: "ecclesiastic-prisoner", officialUnitId: "ecclesiastic-prisoner", aliases: ["Ecclesiastic Prisoners"] },
    { localUnitId: "shrine-anchorite", officialUnitId: "anchorite-shrine", aliases: ["Shrine Anchorite", "Anchorite Shrine"] },
    { localUnitId: "ace-officer", officialUnitId: "lieutenant", aliases: ["Ace / Officer", "Officer"] },
    { localUnitId: "heavy-field-knight-gun", officialUnitId: "mechanized-heavy-infantry", aliases: ["Heavy Field-Knight with gun"] },
    { localUnitId: "barber-surgeon", officialUnitId: "combat-medic", aliases: ["Barber Surgeon"] },
    { localUnitId: "clergy-support", officialUnitId: "trench-cleric", aliases: ["Clergy support"] },
    { localUnitId: "freemen-a", officialUnitId: "yeomen", aliases: ["Freemen A"] },
    { localUnitId: "field-knights", officialUnitId: "shock-troopers", aliases: ["Field-Knights"] }
  ]
};

window.TRENCH_OFFICIAL_RULES = {
  game: "Trench Crusade",
  sourceName: "Trench Crusade Digital Rulebook",
  sourceVersion: "1.0.2 private local extract",
  sourceStatus: "Private Official Rules Layer",
  importedAt: "2026-06-25",
  notes: "Private Slovak summary layer. It keeps short paraphrases, steps, and page references only; use the official PDF for exact rules text.",
  sections: [
    {
      id: "basics",
      ruleId: "basics",
      title: "Zaklady hry",
      sourcePage: "Digital Rulebook p. 14-15",
      summary: "Hra sa deli na Turns. Kazdy Turn ma Initiative Phase, Activation Phase a Morale Phase. Hrac s mensim poctom modelov ziska iniciativu a vyberie, ci aktivuje prvy alebo druhy.",
      steps: [
        "Na zaciatku Turnu urci iniciativu podla poctu modelov; pri zhode hodte kockou.",
        "V Activation Phase sa hraci striedaju v aktivacii neaktivovanych modelov.",
        "Kazdy model sa aktivuje najviac raz za Turn.",
        "Po aktivaciach vyries Morale Phase a zacni dalsi Turn."
      ],
      reminders: [
        "Pri spore najprv pouzi Core Rules, potom otvor Comprehensive Rules.",
        "Pocet modelov ovplyvnuje iniciativu, takze straty menia tempo hry."
      ]
    },
    {
      id: "round-structure",
      ruleId: "round",
      title: "Priebeh kola",
      sourcePage: "Digital Rulebook p. 14, 20-21",
      summary: "Turn je prakticky checklist: iniciativa, striedave aktivacie a moralka. Ked jeden hrac nema dalsie modely na aktivaciu, super dokonci zostavajuce aktivacie a prejde sa do Morale Phase.",
      steps: [
        "Initiative Phase: urci, kto rozhoduje o prvej/druhej aktivacii.",
        "Activation Phase: vyber model, vykonaj jeho akcie a oznac ho ako aktivovany.",
        "Ak jeden hrac minie aktivacie, druhy dokonci svoje zostavajuce modely.",
        "Morale Phase: skontroluj Down/Out of Action modely a pripadne Shaken stav."
      ],
      reminders: [
        "Failed Risky Success Roll okamzite konci aktivaciu modelu.",
        "Po Morale Phase Turn konci."
      ]
    },
    {
      id: "actions",
      ruleId: "actions",
      title: "Akcie a aktivacie",
      sourcePage: "Digital Rulebook p. 14-15, 34-37",
      summary: "Aktivovany model moze vykonat dostupne ACTIONS v lubovolnom poradi, ale Move, Charge a Retreat su vzajomne vylucne. Dash je extra pohyb cez Risky Success Roll.",
      steps: [
        "Vyber Move, Charge alebo Retreat, nie viac nez jednu z tychto troch moznosti.",
        "Dash mozes pridat k pohybu, ale pri zlyhani Risky rollu aktivacia konci.",
        "Shoot je dostupny iba s ranged weapon a mimo blizkeho kontaktu s nepriatelom.",
        "Fight je dostupny s melee weapon proti cielu v 1\".",
        "Special ACTIONS z profilov ries podla konkretnej jednotky."
      ],
      reminders: [
        "Shoot sa normalne nekombinuje s Charge/Fight, pokial weapon alebo pravidlo nepovie inak.",
        "Ak model zacina pri nepriatelovi, odchod ries cez Retreat."
      ]
    },
    {
      id: "movement",
      ruleId: "movement",
      title: "Pohyb a teren",
      sourcePage: "Digital Rulebook p. 14, 34-37",
      summary: "Model sa hybe podla Movement hodnoty. Do 1\" od nepriatelskeho modelu sa dostanes iba cez Charge; model, ktory uz je pri nepriatelovi, sa odpoji cez Retreat.",
      steps: [
        "Move: posun model do hodnoty Movement; bez hodu, ak neriesis lezenie alebo iny risk.",
        "Charge: vyber viditelny ciel do 12\", hod D6 a pridaj Movement.",
        "Retreat: pred ustupom mozu nepriatelia v kontakte udriet jednou melee zbranou.",
        "Climb/Jump/Dash pouzivaju Risky Success Roll alebo Injury Roll podla situacie."
      ],
      reminders: [
        "Difficult terrain spomaluje pohyb; terrain keywords si dohodni pred hrou.",
        "Cover vyzaduje terrain medzi modelmi a aspon ciastocne blokovanie line of sight."
      ]
    },
    {
      id: "shooting",
      ruleId: "shooting",
      title: "Strelba",
      sourcePage: "Digital Rulebook p. 16",
      summary: "Ranged Attack vyzaduje ranged weapon, viditelny ciel a dosah. Po uspesnom Success Rolle nasleduje Injury Roll; Critical Success pridava +1 INJURY DICE.",
      steps: [
        "Vyber ranged weapon.",
        "Vyber viditelny ciel v dosahu.",
        "Aplikuj modifikatory ako elevated position, cover a long range.",
        "Hod Success Roll; pri uspechu urob Injury Roll.",
        "Ak strielas do melee, najprv urci, ci zasahujes friendly alebo enemy ciel."
      ],
      reminders: [
        "Cover a long range su typicke -1 DICE postihy.",
        "Vyska aspon 3\" nad cielom dava strelcovi vyhodu."
      ]
    },
    {
      id: "melee",
      ruleId: "melee",
      title: "Boj na blizko",
      sourcePage: "Digital Rulebook p. 17",
      summary: "Melee Attack cieli model do 1\". Uspesny Fight vedie na Injury Roll; viac melee zbrani znamena postupne utoky s postihom na dalsi utok.",
      steps: [
        "Vyber melee weapon a ciel v 1\".",
        "Hod Success Roll s aktualnymi modifikatormi.",
        "Pri uspechu urob Injury Roll; pri Critical Success pridaj +1 INJURY DICE.",
        "Pri dvoch melee zbraniach ries utoky za sebou a druhy je horsi.",
        "Diving Charge vyzaduje Risky roll a moze pridat bonus do dalsieho melee utoku."
      ],
      reminders: [
        "FEAR zhorsuje melee roll, ak ho nema aj druhy model.",
        "Defended obstacle funguje podobne ako cover proti melee."
      ]
    },
    {
      id: "injuries",
      ruleId: "injuries",
      title: "Zranenia a statusy",
      sourcePage: "Digital Rulebook p. 18-20, 27-28",
      summary: "Injury Roll pouziva dve kocky s +/- INJURY DICE. Vysledok 1 alebo menej je No Effect, 2-6 Minor Hit, 7-8 Down a 9+ Out of Action.",
      steps: [
        "Hod Injury Roll s prislusnymi injury dice.",
        "Pridaj injury/result modifikatory z armour, battlekit, abilities a keywords.",
        "Pri Minor Hit poloz Blood Marker.",
        "Pri Down poloz Blood Marker a oznac model ako Down.",
        "Pri Out of Action odstran model z hry."
      ],
      reminders: [
        "Blood Markers moze super spendovat na horsie Success alebo Injury rolly.",
        "Blessing Markers pomahaju vlastnym Success rollom alebo znizuju Injury Dice.",
        "Model Down ma horsie rollovanie, vstava pri dalsej aktivacii a pohyb je v tej aktivacii obmedzeny.",
        "Maximalny total armour/injury modifier do minusu je limitovany; over exact cap v PDF."
      ]
    },
    {
      id: "morale",
      ruleId: "morale",
      title: "Morale",
      sourcePage: "Digital Rulebook p. 21",
      summary: "V Morale Phase testuj, ak je polovica modelov warbandy, zaokruhlene nahor, Down alebo Out of Action. Failure spravi warband Shaken; dalsi neuspech v nasledujucej Morale Phase znamena utek a prehru.",
      steps: [
        "Spocitaj modely Down a Out of Action.",
        "Ak dosiahnu polovicu warbandy zaokruhlenu nahor, hod Success Roll.",
        "Success: warband pokracuje.",
        "Failure: warband je Shaken.",
        "Shaken warband musi dalsi Turn testovat znovu; dalsi failure konci hru."
      ],
      reminders: [
        "Success Rolls Shaken warbandy sa spravaju ako Risky.",
        "Down modely sa rataju do morale tlaku, nie iba Out of Action modely."
      ]
    },
    {
      id: "equipment",
      ruleId: "equipment",
      title: "Weapons, battlekit a keywords",
      sourcePage: "Digital Rulebook p. 52; Warbands faction armouries p. 23-26, 49-52, 104-108",
      summary: "Battlekit a keywords menia sposob, akym zbrane, armour a special vybava pracuju. V appke su ulozene iba nazvy a kratke referencie; presny wording ostava v PDF.",
      steps: [
        "Pri kazdej jednotke najprv over, ake armoury a battlekit moze pouzit.",
        "Skontroluj weapon type, range a keywords.",
        "Potom aplikuj faction-specific obmedzenia a limit hodnoty.",
        "Consumable alebo limitovane kusy si znac na rostere."
      ],
      reminders: [
        "HEAVY, ASSAULT, BLAST, GAS, SHRAPNEL, RISKY a podobne keywords ovplyvnuju timing aj rollovanie.",
        "Proxy model musi mat pred hrou jasne dohodnutu official vybavu."
      ]
    },
    {
      id: "scenarios",
      ruleId: "scenarios",
      title: "Scenarios a objectives",
      sourcePage: "Digital Rulebook Scenarios section",
      summary: "Scenar urcuje deployment, objective, scoring a koniec hry. Pred prvou aktivaciou si precitaj scoring, nie az ked je prvy model mrtvy.",
      steps: [
        "Vyber alebo nahod scenar.",
        "Rozloz terrain a objective markery podla scenara.",
        "Deployment ries presne podla instrukcii scenara.",
        "Na konci kazdeho relevantneho Turnu skontroluj scoring a win condition."
      ],
      reminders: [
        "Kill plan nie je automaticky win plan.",
        "Lacne modely casto vyhravaju scenar tym, ze drzia alebo blokujú objective."
      ]
    },
    {
      id: "campaign-rules",
      ruleId: "campaign-rules",
      title: "Campaign mode",
      sourcePage: "Digital Rulebook p. 87, 95-97",
      summary: "Kampan spaja jednotlive hry. Po hre nasleduje Campaign Phase: osudy vyradenych modelov, skusenosti, exploration, loot a nabor alebo upravy warbandy.",
      steps: [
        "Vytvor warband s patronom a aktualnym rosterom.",
        "Odohr aj scenar normalnymi pravidlami.",
        "Po hre vyries taken Out of Action modely.",
        "Pridel skill/experience a kampanove vysledky.",
        "Pouzi loot na nabor, battlekit alebo opravy rosteru."
      ],
      reminders: [
        "Kampanova hra nie je len jedna bitka; chran drahe modely a sleduj zranenia.",
        "Po 11 kampanovych hrach sa riesi finalny 12. game podla kampanoveho ramca."
      ]
    }
  ]
};

/* Private scenario, terrain and Prussian Stosstruppen layer. Structured facts only; verify exact wording in the official PDFs. */
(function applyScenarioMapPrussianLayer() {
  const data = window.TRENCH_OFFICIAL_DATA;
  if (!data) return;
  const arr = value => Array.isArray(value) ? value : [];
  const keyOf = item => item?.id || [item?.localUnitId, item?.officialUnitId].filter(Boolean).join(":") || item?.name || "";
  const upsert = (field, items) => {
    const incoming = arr(items).filter(Boolean);
    const keys = new Set(incoming.map(keyOf).filter(Boolean));
    data[field] = arr(data[field]).filter(item => !keys.has(keyOf(item))).concat(incoming);
  };
  const ps = "prussian-stosstruppen";
  const psItem = (id, name, type, subtype, cost, sourcePage, extra = {}) => ({
    id: `ps-${id}`,
    name,
    type,
    subtype,
    cost,
    currency: extra.currency || "ducats",
    factionIds: [ps],
    source: "Prussian Stosstruppen Warband",
    sourcePage,
    ...extra
  });

  data.sourceName = "Trench Crusade Digital Rulebook + Warbands of Trench Crusade + Prussian Stosstruppen Warband";
  data.sourceVersion = "1.0.4 private scenario map prussian extract";
  data.importedAt = "2026-06-25";
  data.notes = "Private hardcoded layer generated from locally supplied PDFs. Adds scenario generator data, battlefield archetypes and Prussian Stosstruppen structured references. Stores facts, names and page references only; see official PDFs for exact wording.";

  upsert("factions", [
    { id: ps, name: "Prussian Stosstruppen", parentFactionId: "new-antioch", sourcePage: "Prussian Stosstruppen p. 7, 11" }
  ]);

  upsert("warbandVariants", [
    {
      id: ps,
      factionId: "new-antioch",
      builderFactionId: ps,
      name: "Prussian Stosstruppen",
      sourcePage: "Prussian Stosstruppen p. 7, 11-12",
      budget: "700 ducats",
      allegiance: "Faithful",
      notes: "Warband variant of New Antioch. Uses Stosstruppen of the Free State of Prussia naming and its own armoury.",
      rules: [
        { name: "Expert Fireteams", sourcePage: "Prussian Stosstruppen p. 12", note: "May include up to three two-model Fireteams; FIRETEAM keyword is free. Use PDF for Concentrated Attack wording." },
        { name: "Masters of the Grenade", sourcePage: "Prussian Stosstruppen p. 12", note: "Grenades used by this warband gain +4 inch range; verify exact wording in PDF." }
      ]
    }
  ]);

  data.terrainArchetypes = [
    {
      id: "no-mans-land",
      name: "No Man's Land",
      sourcePage: "Digital Rulebook p. 65",
      summary: "Open battlefield with trenches, ruins, hills, difficult/dangerous areas and landmarks.",
      setupNotes: [
        "Use at least two pieces of each listed terrain type where possible.",
        "Pieces more than 8 inches across or long count as two pieces.",
        "Terrain pieces should be at least 3 inches from any other terrain.",
        "Trenches are only used if wholly within deployment zones shown by the scenario map."
      ],
      terrainTypes: [
        { id: "trenches", name: "Trenches", description: "Dug-in trench section or trench line fragment.", placementNote: "Only place where the scenario permits trenches.", gameplayNote: "Use trench terrain rules from the PDF.", sourcePage: "Digital Rulebook p. 65", recommendedTiles: 2 },
        { id: "ruined-buildings", name: "Ruined Buildings", description: "Large broken building footprint.", placementNote: "Good objective cover or line-of-sight blocker.", gameplayNote: "Ruins usually shape movement, cover and vertical play.", sourcePage: "Digital Rulebook p. 65", recommendedTiles: 2 },
        { id: "ruined-corners", name: "Ruined Corners", description: "Small broken wall or corner ruin.", placementNote: "Use to break fire lanes without sealing the board.", gameplayNote: "Useful for cover and short movement decisions.", sourcePage: "Digital Rulebook p. 65", recommendedTiles: 2 },
        { id: "hills", name: "Hills", description: "Raised ground or artillery-scarred mound.", placementNote: "Keep approaches readable.", gameplayNote: "Creates high ground and line-of-sight choices.", sourcePage: "Digital Rulebook p. 65", recommendedTiles: 2 },
        { id: "dangerous-terrain", name: "Dangerous Terrain", description: "Barbed wire, swampy ground or other lethal ground.", placementNote: "Place as pressure zones, not full board blockers.", gameplayNote: "Use dangerous terrain rules from the PDF.", sourcePage: "Digital Rulebook p. 65", recommendedTiles: 2 },
        { id: "difficult-terrain", name: "Difficult Terrain", description: "Craters, rubble, fallen trees or churned mud.", placementNote: "Use to slow direct routes.", gameplayNote: "Use difficult terrain rules from the PDF.", sourcePage: "Digital Rulebook p. 65", recommendedTiles: 2 },
        { id: "landmarks", name: "Landmarks", description: "Statue, shrine, altar or similar focal point.", placementNote: "Strong visual anchor for objectives.", gameplayNote: "Treat by agreed terrain profile.", sourcePage: "Digital Rulebook p. 65", recommendedTiles: 2 }
      ]
    },
    {
      id: "decimated-ruins",
      name: "Decimated Ruins",
      sourcePage: "Digital Rulebook p. 66",
      summary: "Dense ruined battlefield built around many ruined buildings and corners.",
      setupNotes: [
        "Use at least six ruined buildings and at least two of each other listed terrain sort where possible.",
        "Place ruins first.",
        "First ruin can be anywhere; later ruins should be 3 to 9 inches from another ruin.",
        "Other terrain should be at least 3 inches from any other terrain."
      ],
      terrainTypes: [
        { id: "ruined-buildings", name: "Ruined Buildings", description: "Main broken structures and objective anchors.", placementNote: "Place before other terrain.", gameplayNote: "Main cover and line-of-sight structure.", sourcePage: "Digital Rulebook p. 66", recommendedTiles: 4 },
        { id: "ruined-corners", name: "Ruined Corners", description: "Secondary wall fragments around the ruined core.", placementNote: "Keep within the ruin spacing band when possible.", gameplayNote: "Breaks fire lanes and supports cover movement.", sourcePage: "Digital Rulebook p. 66", recommendedTiles: 2 },
        { id: "dangerous-terrain", name: "Dangerous Terrain", description: "Hazard pocket among the ruins.", placementNote: "Do not make every approach lethal.", gameplayNote: "Use dangerous terrain rules from the PDF.", sourcePage: "Digital Rulebook p. 66", recommendedTiles: 2 },
        { id: "difficult-terrain", name: "Difficult Terrain", description: "Rubble, craters or wreckage.", placementNote: "Use between ruins as movement friction.", gameplayNote: "Use difficult terrain rules from the PDF.", sourcePage: "Digital Rulebook p. 66", recommendedTiles: 2 },
        { id: "landmarks", name: "Landmarks", description: "Shrine, statue or bombed civic marker.", placementNote: "Good focal point beside objective lanes.", gameplayNote: "Treat by agreed terrain profile.", sourcePage: "Digital Rulebook p. 66", recommendedTiles: 2 }
      ]
    },
    {
      id: "trench-lines",
      name: "Trench Lines",
      sourcePage: "Digital Rulebook p. 67",
      summary: "Trench network crossing the board, with supporting hazards, difficult ground and landmarks.",
      setupNotes: [
        "Use enough trenches to reach from one battlefield edge to the opposite edge.",
        "Place trenches first.",
        "First trench enters from one edge; later trenches connect to the existing network.",
        "Other terrain should be at least 1 inch from trenches and 3 inches from other terrain."
      ],
      terrainTypes: [
        { id: "trenches", name: "Trenches", description: "Connected trench network tile.", placementNote: "Connect into a continuous edge-to-edge network.", gameplayNote: "Use trench terrain rules from the PDF.", sourcePage: "Digital Rulebook p. 67", recommendedTiles: 5 },
        { id: "ruined-corners", name: "Ruined Corners", description: "Ruined firing corner near the trench network.", placementNote: "Keep at least 1 inch from trenches.", gameplayNote: "Cover and short lane shaping.", sourcePage: "Digital Rulebook p. 67", recommendedTiles: 2 },
        { id: "dangerous-terrain", name: "Dangerous Terrain", description: "Wire, mines or other dangerous pocket.", placementNote: "Keep at least 1 inch from trenches.", gameplayNote: "Use dangerous terrain rules from the PDF.", sourcePage: "Digital Rulebook p. 67", recommendedTiles: 2 },
        { id: "difficult-terrain", name: "Difficult Terrain", description: "Mud, craters or churned approaches.", placementNote: "Use to slow approaches into or around trenches.", gameplayNote: "Use difficult terrain rules from the PDF.", sourcePage: "Digital Rulebook p. 67", recommendedTiles: 2 },
        { id: "landmarks", name: "Landmarks", description: "Shrine, signal marker or command relic.", placementNote: "Keep legal distance from trenches and other terrain.", gameplayNote: "Treat by agreed terrain profile.", sourcePage: "Digital Rulebook p. 67", recommendedTiles: 2 }
      ]
    }
  ];

  data.scenarios = [
    {
      id: "claim-no-mans-land",
      name: "Claim No Man's Land",
      sourcePage: "Digital Rulebook p. 151-153",
      summary: "Five terrain objectives in No Man's Land; hold objectives across four turns.",
      battlefield: ["No Man's Land"],
      forces: "No special force restrictions.",
      setup: ["Use No Man's Land archetype.", "First five terrain pieces cover objective marker locations.", "The whole terrain piece is treated as the objective."],
      deployment: ["Roll-off; winner chooses deployment zone.", "Alternate deployment starting with the player with more models.", "Infiltrators must deploy normally."],
      specialRules: ["Control objectives by having more friendly models on, in or within 1 inch of the terrain piece."],
      gameLength: "4 turns",
      victory: ["Immediate win if no enemy models remain or opponent flees.", "End each turn: 2 VP per controlled objective.", "End game: 1 VP per completed Glorious Deed."],
      gloriousDeeds: ["Bloodletting", "Cast Them Down", "Hold Your Ground", "Lord of War", "Resist and Bite", "Sniper", "Suicidal Bravery"],
      notes: ["Use the scenario map in the PDF for marker locations."]
    },
    {
      id: "hunt-for-heroes",
      name: "Hunt for Heroes",
      sourcePage: "Digital Rulebook p. 154-157",
      summary: "Elite-focused hunt with secret Marks, Assets and battlefield events.",
      battlefield: ["No Man's Land"],
      forces: "Both players include as many ELITE models as possible.",
      setup: ["Set four objective markers on terrain.", "Set four Defence Works markers: Gun Batteries and Machine Gun Emplacements."],
      deployment: ["Roll-off and alternate deployment.", "Infiltrators may use special deployment, but not within 8 inches of an objective."],
      specialRules: ["After deployment, each player secretly marks up to three enemy ELITE models and one friendly ELITE Asset.", "From turn 2 onward, Unforeseen Events can occur on the listed roll."],
      gameLength: "5 turns",
      victory: ["End each turn: score for presence near objectives and for controlled objectives.", "End game: VP for deeds, enemy Marks Out of Action and surviving friendly Asset."],
      gloriousDeeds: ["Sharpshooter", "Dangerous Fall", "Death From Above", "High Risk, High Reward", "Kill their Leaders"],
      notes: ["Use PDF for exact Defence Works and event details."]
    },
    {
      id: "relic-hunt",
      name: "Relic Hunt",
      sourcePage: "Digital Rulebook p. 158-160",
      summary: "Six Reliquaries, limited initial forces and reinforcements.",
      battlefield: ["No Man's Land"],
      forces: "No special force restrictions.",
      setup: ["Set six Reliquary markers at map locations.", "Some Reliquaries are removed at the end of early turns.", "Models claim a Reliquary with the listed action while close enough."],
      deployment: ["Roll-off and alternate.", "Maximum six models deploy initially; larger bases count as listed in the scenario.", "Remaining models arrive as reinforcements.", "Infiltrators deploy normally."],
      specialRules: ["No Morale Checks; neither player can flee.", "Reinforcements arrive at the start of each turn using the scenario procedure."],
      gameLength: "4 turns",
      victory: ["Turns 1-3: VP for claimed Reliquaries up to the scenario cap.", "Turn 4: claimed Reliquaries are worth more.", "End game: 1 VP per completed Glorious Deed."],
      gloriousDeeds: ["Blood Sacrifice", "Cast Them Down", "Protect the Relic", "Relic Hunter", "Resist and Bite", "Sniper"],
      notes: ["Use PDF for exact marker removal timing and scoring caps."]
    },
    {
      id: "trench-warfare",
      name: "Trench Warfare",
      sourcePage: "Digital Rulebook p. 161-163",
      summary: "Attacker assaults defended trenches and mine markers.",
      battlefield: ["No Man's Land"],
      forces: "Decide attacker and defender; campaign defender uses the listed reduced force value.",
      setup: ["Do not place terrain in deployment zones during terrain setup.", "Defender sets three long trench sections at map locations and may add more.", "Defender sets twelve Mine Markers and secretly notes duds."],
      deployment: ["Attacker starts alternating deployment.", "Infiltrators may use special deployment; attacking infiltrators have the scenario distance restriction."],
      specialRules: ["Mine markers and trench control use scenario-specific rules."],
      gameLength: "After turn 4 the attacker rolls; game may end or continue to turn 5.",
      victory: ["Score each turn for controlled 8 inch or longer trench sections.", "Attackers score more for uncontested captured trench sections.", "End game: 1 VP per completed Glorious Deed."],
      gloriousDeeds: ["Good Hunting", "Headshot", "Hold your Ground", "Into the Trenches!", "Survive to Tell the Tale", "Victory or Death"],
      notes: ["Use PDF for exact mine and trench scoring wording."]
    },
    {
      id: "armoured-train",
      name: "Armoured Train",
      sourcePage: "Digital Rulebook p. 164-167",
      summary: "Raid locked wagons and supply crates on a 48 x 48 battlefield.",
      battlefield: ["No Man's Land"],
      forces: "Campaign field strength is 15 models per player.",
      setup: ["Set armoured train wagons on raised embankments or bridge as shown.", "Central wagon includes a Gun Battery marker.", "Locked wagons contain supply crates."],
      deployment: ["Roll-off and alternate deployment.", "Infiltrators deploy normally."],
      specialRules: ["Use actions to unlock wagons and open crates.", "Crates may be carried, destroyed or looted according to the scenario."],
      gameLength: "5 turns",
      victory: ["End game: VP for deeds, drawn supplies, destroyed crates and escaped crates."],
      gloriousDeeds: ["King of the Hill", "Meat-Grinder", "No Stone Left Unturned", "Over the Enemy Line", "Supply Run"],
      notes: ["Use PDF for train, crate and action details."]
    },
    {
      id: "dragon-hunt",
      name: "Dragon Hunt",
      sourcePage: "Digital Rulebook p. 168-174",
      summary: "Both warbands fight around a neutral Dragon and Peasants.",
      battlefield: ["No Man's Land", "Trench Lines"],
      forces: "Requires a Dragon model and six Peasants.",
      setup: ["Place the Dragon before terrain at the midpoint.", "Place Peasants after terrain using the listed distance restrictions."],
      deployment: ["Roll-off and alternate deployment.", "Infiltrators may use special deployment but must keep away from Dragon and Peasants as listed."],
      specialRules: ["Dragon and Peasants are neutral models treated as enemies by both sides.", "Neutral activation uses the scenario procedure.", "Dragon rules are extensive; use PDF at table."],
      gameLength: "After turn 4 roll to see if the game ends or continues to turn 5.",
      victory: ["If the Dragon leaves the battlefield, the game is a draw.", "Score for Peasants, damaging the Dragon and completed deeds."],
      gloriousDeeds: ["Dragon Slayer", "Fire with Fire", "Genocidal", "Opportunist", "Off My Back"],
      notes: ["Use PDF p. 170-172 for the Dragon profile and exact neutral model rules."]
    },
    {
      id: "supply-raid",
      name: "Supply Raid",
      sourcePage: "Digital Rulebook p. 175-177",
      summary: "Attacker destroys supply caches while defender protects them.",
      battlefield: ["No Man's Land", "Decimated Ruins"],
      forces: "Decide attacker and defender by model count or roll-off.",
      setup: ["Set six Supply Cache markers with the scenario placement restrictions.", "Defender places first, then players alternate marker placement."],
      deployment: ["Defender deploys a limited starting force.", "Attacker deploys a limited starting force plus D3.", "Remaining models arrive as reinforcements.", "Infiltrators may use special deployment."],
      specialRules: ["Supply Caches can be destroyed by eligible heavy ranged or melee attacks.", "Reinforcements use the Relic Hunt style procedure."],
      gameLength: "4 turns",
      victory: ["Attacker scores for destroyed caches.", "Defender scores for caches not destroyed.", "Both players score for enemy models Out of Action and deeds."],
      gloriousDeeds: ["Daring Raid", "Hold your Ground", "Rampage", "Save the Supplies!", "Stop Them!", "Victory or Death"],
      notes: ["Use PDF for exact cache placement and destruction conditions."]
    },
    {
      id: "from-below",
      name: "From Below",
      sourcePage: "Digital Rulebook p. 178-184",
      summary: "Harvest Ichor near pits while artillery shells may wake worse things.",
      battlefield: ["Any archetype"],
      forces: "No special force restrictions beyond scenario deployment limits.",
      setup: ["Place three Ichor Pit markers before terrain.", "Terrain cannot be within the listed distance of Ichor Pits.", "Place four Artillery Shell markers after terrain."],
      deployment: ["Only half of each force deploys; no reinforcements.", "Infiltrators may use special deployment but must keep away from markers as listed."],
      specialRules: ["Ichor Pits create difficult and dangerous ground nearby.", "Models can fill, trade, steal and extract vials.", "Artillery Shells can explode and may awaken the Beast.", "Hell Tick rules are extensive; use PDF."],
      gameLength: "The Beast awakening ends the game in a draw; otherwise roll after turn 4 to see if turn 5 is played.",
      victory: ["End game: VP for extracted Ichor Vials and completed deeds."],
      gloriousDeeds: ["Bloodlust", "For Science", "Ichor Frenzy", "Risk Taker", "Sadistic Wretch", "Vial Thief"],
      notes: ["Use PDF p. 181-183 for Hell Tick details."]
    },
    {
      id: "fields-of-glory",
      name: "Fields of Glory",
      sourcePage: "Digital Rulebook p. 185-186",
      summary: "Straight trench-lines clash focused on Glorious Deeds.",
      battlefield: ["Trench Lines"],
      forces: "No special force restrictions.",
      setup: ["Use the Trench Lines battlefield archetype."],
      deployment: ["Roll-off; winner chooses deployment zone.", "Alternate deployment starting with the player with more models.", "Infiltrators can deploy normally or by special rules."],
      specialRules: ["No extra marker rules beyond the scenario map and trench-lines battlefield."],
      gameLength: "4 turns",
      victory: ["Immediate win if no enemy models remain or opponent flees.", "End game: VP for completed Glorious Deeds, with extra VP for listed deeds."],
      gloriousDeeds: ["Death From Above", "Elite Hunter", "No Escape", "Personal Revenge", "Reaper", "Risk It All", "The Real Killer", "Trench Raider"],
      notes: ["Use PDF for extra VP values by deed."]
    },
    {
      id: "dont-breathe",
      name: "Don't Breathe",
      sourcePage: "Digital Rulebook p. 187-191",
      summary: "Assault or defend trench bunkers while gas mines and gas clouds shape the board.",
      battlefield: ["No Man's Land"],
      forces: "Decide attacker and defender by model count or roll-off.",
      setup: ["Use a 48 x 48 battlefield.", "Do not set terrain in either deployment zone.", "Defender sets six long trench sections, four Bunker markers and twelve Gas Mine markers."],
      deployment: ["Roll-off for deployment zones.", "Defender and attacker deploy limited starting forces; the rest are reinforcements.", "Attacker starts alternating deployment.", "Attacking infiltrators cannot deploy close to Bunker markers."],
      specialRules: ["Gas Mine markers may be duds or create Gas Clouds.", "Gas Clouds can be detonated by eligible attacks.", "Attacking ELITE models receive Demo Charges for bunker destruction."],
      gameLength: "After turn 5 the attacker rolls; game may end or continue to turn 6.",
      victory: ["Score each turn for trench sections.", "Attacker scores for bunkers destroyed by Demo Charge that turn.", "End game: VP for deeds and controlled Bunkers."],
      gloriousDeeds: ["Burning Sight", "Combustive", "Deep Breaths", "Iron Lungs", "Poisonous Rage"],
      notes: ["Use PDF for gas mine, gas cloud and demo charge wording."]
    },
    {
      id: "the-high-ground",
      name: "The High Ground",
      sourcePage: "Digital Rulebook p. 192-194",
      summary: "Five tall terrain objectives; secret top priority objective for each player.",
      battlefield: ["No Man's Land", "Decimated Ruins"],
      forces: "No special force restrictions.",
      setup: ["Use at least a 36 x 36 battlefield.", "First five terrain pieces cover objective marker locations.", "Objective terrain should be at least 6 inches tall; central objective uses the tallest available piece."],
      deployment: ["Roll-off; winner chooses deployment zone.", "Alternate deployment starting with the player with more models.", "Infiltrators may use special deployment but cannot deploy close to objectives."],
      specialRules: ["After deployment each player secretly writes down one Top Priority Objective."],
      gameLength: "5 turns",
      victory: ["Score VP for enemies taken Out of Action by Diving Charge melee.", "End each turn: score for controlled objectives.", "End game: score for deeds and controlling top priority objectives."],
      gloriousDeeds: ["Back to the Mud", "Death From Above", "Down with You", "Victory or Death", "King of the Hill"],
      notes: ["Use PDF for exact top priority objective scoring."]
    },
    {
      id: "great-war",
      name: "Great War",
      sourcePage: "Digital Rulebook p. 195-196",
      summary: "No morale, no deeds, only victory points for enemy cost destroyed.",
      battlefield: ["Any archetype"],
      forces: "No special force restrictions.",
      setup: ["Player setting up terrain chooses any battlefield archetype."],
      deployment: ["Roll-off; winner chooses deployment zone.", "Alternate deployment starting with the player with more models.", "Infiltrators can deploy normally or by special rules."],
      specialRules: ["Neither side takes Morale Checks.", "Neither player can choose to flee."],
      gameLength: "5 turns",
      victory: ["Immediate win if no enemy models remain.", "Otherwise score VP for enemy models taken Out of Action based on their total cost.", "There are no Glorious Deeds in this scenario."],
      gloriousDeeds: [],
      notes: ["Use PDF for ducat/glory conversion formula."]
    }
  ];

  upsert("battlekit", [
    psItem("automatic-pistol", "Automatic Pistol", "weapon", "ranged", 20, "Prussian Stosstruppen p. 13", { requiredAnyKeywords: ["ELITE"], limit: "3", restrictions: ["ELITE only", "Limit: 3"] }),
    psItem("automatic-rifle", "Automatic Rifle", "weapon", "ranged", 40, "Prussian Stosstruppen p. 13", { limit: "1", rules: ["Bayonet Lug"], restrictions: ["Limit: 1"] }),
    psItem("automatic-shotgun", "Automatic Shotgun", "weapon", "ranged", 15, "Prussian Stosstruppen p. 13", { limit: "2", rules: ["Bayonet Lug", "Shield Combo"], restrictions: ["Limit: 2"] }),
    psItem("bolt-action-rifle", "Bolt-Action Rifle", "weapon", "ranged", 10, "Prussian Stosstruppen p. 13", { rules: ["Bayonet Lug"] }),
    psItem("flamethrower", "Flamethrower", "weapon", "ranged", 30, "Prussian Stosstruppen p. 13", { limit: "3", restrictions: ["Limit: 3"] }),
    psItem("heavy-flamethrower", "Heavy Flamethrower", "weapon", "ranged", 55, "Prussian Stosstruppen p. 13", { limit: "1", restrictions: ["Limit: 1"] }),
    psItem("heavy-shotgun", "Heavy Shotgun", "weapon", "ranged", 20, "Prussian Stosstruppen p. 13", { limit: "2", rules: ["Shield Combo"], restrictions: ["Limit: 2"] }),
    psItem("machine-gun", "Machine Gun", "weapon", "ranged", 50, "Prussian Stosstruppen p. 13", { limit: "1", restrictions: ["Limit: 1"] }),
    psItem("pistol", "Pistol", "weapon", "ranged", 6, "Prussian Stosstruppen p. 13"),
    psItem("semi-automatic-rifle", "Semi-Automatic Rifle", "weapon", "ranged", 15, "Prussian Stosstruppen p. 13", { rules: ["Bayonet Lug"] }),
    psItem("shotgun", "Shotgun", "weapon", "ranged", 10, "Prussian Stosstruppen p. 13", { rules: ["Bayonet Lug", "Shield Combo"] }),
    psItem("sniper-rifle", "Sniper Rifle", "weapon", "ranged", 35, "Prussian Stosstruppen p. 13", { limit: "2", restrictions: ["Limit: 2"] }),
    psItem("submachine-gun", "Submachine Gun", "weapon", "ranged", 30, "Prussian Stosstruppen p. 13", { limit: "4", rules: ["Bayonet Lug", "Shield Combo"], restrictions: ["Limit: 4"] }),
    psItem("bayonet", "Bayonet", "weapon", "melee", 2, "Prussian Stosstruppen p. 14", { rules: ["Shield Combo"] }),
    psItem("great-hammer-maul", "Great Hammer/Maul", "weapon", "melee", 10, "Prussian Stosstruppen p. 14"),
    psItem("great-sword-axe", "Great Sword/Axe", "weapon", "melee", 12, "Prussian Stosstruppen p. 14"),
    psItem("misericordia", "Misericordia", "weapon", "melee", 15, "Prussian Stosstruppen p. 14", { allowedProfileIds: ["prussian-combat-medic"], limit: "1", restrictions: ["Combat Medic only", "Limit: 1"] }),
    psItem("polearm", "Polearm", "weapon", "melee", 7, "Prussian Stosstruppen p. 14", { rules: ["Shield Combo"] }),
    psItem("sword-axe", "Sword/Axe", "weapon", "melee", 4, "Prussian Stosstruppen p. 14"),
    psItem("tank-splitter-sword", "Tank-Splitter Sword", "weapon", "melee", 15, "Prussian Stosstruppen p. 14, 18", { limit: "2", rules: ["2-Handed", "+1 Injury Dice", "Critical", "Cumbersome", "Melt Armour summary"], restrictions: ["Limit: 2"] }),
    psItem("trench-club", "Trench Club", "weapon", "melee", 3, "Prussian Stosstruppen p. 14"),
    psItem("trench-knife", "Trench Knife", "weapon", "melee", 1, "Prussian Stosstruppen p. 14"),
    psItem("frag-grenades", "Frag Grenades", "weapon", "grenade", 7, "Prussian Stosstruppen p. 14"),
    psItem("incendiary-grenades", "Incendiary Grenades", "weapon", "grenade", 15, "Prussian Stosstruppen p. 14", { limit: "2", restrictions: ["Limit: 2"] }),
    psItem("satchel-charge", "Satchel Charge", "weapon", "grenade", 15, "Prussian Stosstruppen p. 14", { limit: "3", rules: ["Consumable"], restrictions: ["Limit: 3", "1 per model"] }),
    psItem("heavy-ballistic-shield", "Heavy Ballistic Shield", "equipment", "shield", 15, "Prussian Stosstruppen p. 14, 16", { requiresAnyItemIds: ["ps-machine-armour"], requiresAnyCostOptionIds: ["machine"], rules: ["Shield Combo", "Cover summary"], restrictions: ["Machine Armour only"] }),
    psItem("trench-shield", "Trench Shield", "equipment", "shield", 10, "Prussian Stosstruppen p. 14", { rules: ["Shield Combo"] }),
    psItem("engineer-body-armour", "Engineer Body Armour", "equipment", "armor", 45, "Prussian Stosstruppen p. 14, 16", { allowedProfileIds: ["prussian-combat-engineer"], restrictions: ["Combat Engineer only"], rules: ["Armour", "-2 injury modifier", "NEGATE SHRAPNEL"] }),
    psItem("machine-armour", "Machine Armour", "equipment", "armor", 50, "Prussian Stosstruppen p. 14, 18", { allowedProfileIds: ["prussian-hauptmann"], restrictions: ["Hauptmann only in builder; MHI variant cost already includes armour"], rules: ["Armour", "-3 injury modifier", "Bulky/Standfast summary"] }),
    psItem("reinforced-armour", "Reinforced Armour", "equipment", "armor", 40, "Prussian Stosstruppen p. 14", { allowedProfileIds: ["prussian-hauptmann"], restrictions: ["Hauptmann only in builder; MHI variant cost already includes armour"] }),
    psItem("standard-armour", "Standard Armour", "equipment", "armor", 15, "Prussian Stosstruppen p. 14"),
    psItem("binoculars", "Binoculars", "equipment", "gear", 10, "Prussian Stosstruppen p. 15", { requiredAnyKeywords: ["ELITE"], restrictions: ["ELITE only"] }),
    psItem("combat-helmet", "Combat Helmet", "equipment", "gear", 5, "Prussian Stosstruppen p. 15", { rules: ["Headgear"] }),
    psItem("field-shrine", "Field Shrine", "equipment", "gear", 2, "Prussian Stosstruppen p. 15", { currency: "glory", needsOfficialData: true, restrictions: ["Verify currency symbol in PDF extraction"] }),
    psItem("gas-mask", "Gas Mask", "equipment", "gear", 5, "Prussian Stosstruppen p. 15"),
    psItem("holy-smoke", "Holy Smoke", "equipment", "gear", 15, "Prussian Stosstruppen p. 15, 17", { allowedProfileIds: ["prussian-feldkaplan"], rules: ["Consumable", "NEGATE FEAR summary"], restrictions: ["Feldkaplan only"] }),
    psItem("medi-kit", "Medi-kit", "equipment", "gear", 5, "Prussian Stosstruppen p. 15"),
    psItem("mountaineer-kit", "Mountaineer Kit", "equipment", "gear", 3, "Prussian Stosstruppen p. 15", { limit: "4", restrictions: ["Limit: 4"] }),
    psItem("musical-instrument", "Musical Instrument", "equipment", "gear", 15, "Prussian Stosstruppen p. 15", { limit: "1", restrictions: ["Limit: 1"] }),
    psItem("shovel", "Shovel", "equipment", "gear", 5, "Prussian Stosstruppen p. 15"),
    psItem("troop-flag", "Troop Flag", "equipment", "gear", 1, "Prussian Stosstruppen p. 15", { currency: "glory", needsOfficialData: true, restrictions: ["Verify currency symbol in PDF extraction"] }),
    psItem("rapid-assault", "Rapid Assault", "upgrade", "skill", 5, "Prussian Stosstruppen p. 20, 27", { allowedProfileIds: ["prussian-hauptmann", "prussian-stosstruppen"], rules: ["Athleticism upgrade summary"], restrictions: ["Listed profiles only"] }),
    psItem("forward-positions", "Forward Positions", "upgrade", "skill", 10, "Prussian Stosstruppen p. 27", { allowedProfileIds: ["prussian-stosstruppen"], limit: "2", rules: ["INFILTRATOR upgrade summary"], restrictions: ["Up to 2 Stosstruppen"] }),
    psItem("fireteam", "Fireteam Marker", "upgrade", "keyword", 0, "Prussian Stosstruppen p. 12", { limit: "6 models / three fireteams", rules: ["FIRETEAM keyword marker for two-model Fireteams"], restrictions: ["Use exact pairing rules in PDF"] })
  ]);

  upsert("units", [
    {
      id: "prussian-hauptmann",
      officialUnitId: "prussian-hauptmann",
      localUnitId: "prussian-hauptmann",
      factionId: ps,
      name: "Hauptmann",
      aliases: ["Lieutenant", "Prussian Lieutenant"],
      sourcePage: "Prussian Stosstruppen p. 20",
      cost: "70 ducats",
      builder: { factionBuilderId: ps, cost: 70, min: 1, max: 1, required: true, category: "leader" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "+2 DICE", melee: "+2 DICE", armour: "0" },
      keywords: ["NEW ANTIOCH", "ELITE", "LEADER", "TOUGH"],
      equipment: [{ name: "Any Stosstruppen armoury battlekit", sourcePage: "Prussian Stosstruppen p. 20" }],
      abilities: [
        { name: "Hold Your Fire! ACTION", sourcePage: "Prussian Stosstruppen p. 20", note: "Order/timing ability; verify exact wording in PDF." },
        { name: "Athleticism: Rapid Assault option", sourcePage: "Prussian Stosstruppen p. 20", note: "Paid Rapid Assault upgrade option." }
      ]
    },
    {
      id: "prussian-sniper-priest",
      officialUnitId: "prussian-sniper-priest",
      localUnitId: "prussian-sniper-priest",
      factionId: ps,
      name: "Sniper Priest",
      sourcePage: "Prussian Stosstruppen p. 21",
      cost: "50 ducats",
      builder: { factionBuilderId: ps, cost: 50, min: 0, max: 1, required: false, category: "elite" },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "+2 DICE", melee: "-1 DICE", armour: "0" },
      keywords: ["NEW ANTIOCH", "ELITE"],
      equipment: [{ name: "Any Stosstruppen armoury battlekit", sourcePage: "Prussian Stosstruppen p. 21" }],
      abilities: [
        { name: "Absolute Faith", sourcePage: "Prussian Stosstruppen p. 21", note: "Faith protection/benefit; verify exact wording in PDF." },
        { name: "Aim ACTION", sourcePage: "Prussian Stosstruppen p. 21", note: "Aiming action; use PDF wording." }
      ]
    },
    {
      id: "prussian-feldkaplan",
      officialUnitId: "prussian-feldkaplan",
      localUnitId: "prussian-feldkaplan",
      factionId: ps,
      name: "Feldkaplan",
      aliases: ["Trench Cleric"],
      sourcePage: "Prussian Stosstruppen p. 23",
      cost: "60 ducats",
      builder: { factionBuilderId: ps, cost: 60, min: 0, max: 1, required: false, category: "support" },
      baseSize: "32mm",
      stats: { movement: "6\"/Infantry", ranged: "+1 DICE", melee: "+1 DICE", armour: "0" },
      keywords: ["NEW ANTIOCH", "ELITE", "NEGATE FEAR"],
      equipment: [{ name: "Any New Antioch and Stosstruppen armoury battlekit", sourcePage: "Prussian Stosstruppen p. 23" }],
      abilities: [
        { name: "God is With Us! ACTION", sourcePage: "Prussian Stosstruppen p. 23", note: "Blessing-style action; verify exact wording." },
        { name: "Onward Christian Soldiers!", sourcePage: "Prussian Stosstruppen p. 23", note: "Fear protection support rule; verify exact wording." }
      ]
    },
    {
      id: "prussian-yeomen",
      officialUnitId: "prussian-yeomen",
      localUnitId: "prussian-yeomen",
      factionId: ps,
      name: "Yeomen",
      sourcePage: "Prussian Stosstruppen p. 25",
      cost: "30 ducats",
      builder: {
        factionBuilderId: ps,
        min: 0,
        max: null,
        required: false,
        category: "troop",
        costOptions: [
          { id: "base", label: "Base", cost: 30 },
          { id: "reduced-bolt-action-rifle", label: "With reduced Bolt-Action Rifle", cost: 35 }
        ]
      },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+0 DICE", armour: "0" },
      keywords: ["NEW ANTIOCH"],
      equipment: [
        { name: "Bolt-Action Rifle reduced-cost option", sourcePage: "Prussian Stosstruppen p. 25" },
        { name: "Any Stosstruppen armoury battlekit", sourcePage: "Prussian Stosstruppen p. 25" }
      ],
      abilities: []
    },
    {
      id: "prussian-stosstruppen",
      officialUnitId: "prussian-stosstruppen",
      localUnitId: "prussian-stosstruppen",
      factionId: ps,
      name: "Stosstruppen",
      aliases: ["Shock Troopers"],
      sourcePage: "Prussian Stosstruppen p. 27",
      cost: "45 ducats",
      builder: { factionBuilderId: ps, cost: 45, min: 2, max: 8, required: false, category: "elite" },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+1 DICE", armour: "0" },
      keywords: ["NEW ANTIOCH"],
      equipment: [{ name: "Any Stosstruppen armoury battlekit", sourcePage: "Prussian Stosstruppen p. 27" }],
      abilities: [
        { name: "Shock Charge", sourcePage: "Prussian Stosstruppen p. 27", note: "Charge bonus handling; verify exact wording." },
        { name: "Forward Positions", sourcePage: "Prussian Stosstruppen p. 27", note: "Limited paid INFILTRATOR upgrade." },
        { name: "Athleticism: Rapid Assault option", sourcePage: "Prussian Stosstruppen p. 27", note: "Paid Rapid Assault upgrade option." }
      ]
    },
    {
      id: "prussian-combat-engineer",
      officialUnitId: "prussian-combat-engineer",
      localUnitId: "prussian-combat-engineer",
      factionId: ps,
      name: "Combat Engineer",
      sourcePage: "Prussian Stosstruppen p. 28-29",
      cost: "80 ducats",
      builder: { factionBuilderId: ps, cost: 80, min: 0, max: 2, required: false, category: "support" },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+1 DICE", armour: "-2" },
      keywords: ["NEW ANTIOCH", "NEGATE MINED"],
      equipment: [
        { name: "Engineer Body Armour", sourcePage: "Prussian Stosstruppen p. 28" },
        { name: "Shovel", sourcePage: "Prussian Stosstruppen p. 28" },
        { name: "Any Stosstruppen armoury battlekit except armour", sourcePage: "Prussian Stosstruppen p. 28" }
      ],
      abilities: [
        { name: "Battlefield Demolition", sourcePage: "Prussian Stosstruppen p. 28", note: "Demolition support ability; verify exact wording." },
        { name: "Set Mine ACTION", sourcePage: "Prussian Stosstruppen p. 28", note: "Mine placement action; verify exact wording." },
        { name: "Defuse Mine", sourcePage: "Prussian Stosstruppen p. 29", note: "Mine interaction rule; verify exact wording." },
        { name: "Fortify ACTION", sourcePage: "Prussian Stosstruppen p. 29", note: "Terrain/position action; verify exact wording." }
      ]
    },
    {
      id: "prussian-mechanized-heavy-infantry",
      officialUnitId: "prussian-mechanized-heavy-infantry",
      localUnitId: "prussian-mechanized-heavy-infantry",
      factionId: ps,
      name: "Mechanized Heavy Infantry",
      sourcePage: "Prussian Stosstruppen p. 30",
      cost: "85 or 95 ducats",
      builder: {
        factionBuilderId: ps,
        min: 0,
        max: 1,
        required: false,
        category: "heavy",
        costOptions: [
          { id: "reinforced", label: "Reinforced Armour", cost: 85 },
          { id: "machine", label: "Machine Armour", cost: 95 }
        ]
      },
      baseSize: "40mm",
      stats: { movement: "6\"/Infantry", ranged: "+1 DICE", melee: "+0 DICE", armour: "-2/-3" },
      keywords: ["NEW ANTIOCH", "STRONG"],
      equipment: [
        { name: "Reinforced Armour or Machine Armour", sourcePage: "Prussian Stosstruppen p. 30" },
        { name: "Any Stosstruppen armoury battlekit except armour", sourcePage: "Prussian Stosstruppen p. 30" }
      ],
      abilities: []
    },
    {
      id: "prussian-combat-medic",
      officialUnitId: "prussian-combat-medic",
      localUnitId: "prussian-combat-medic",
      factionId: ps,
      name: "Combat Medic",
      sourcePage: "Prussian Stosstruppen p. 31",
      cost: "65 ducats",
      builder: { factionBuilderId: ps, cost: 65, min: 0, max: 1, required: false, category: "support" },
      baseSize: "25mm",
      stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+0 DICE", armour: "-1" },
      keywords: ["NEW ANTIOCH", "NEGATE FEAR"],
      equipment: [
        { name: "Standard Armour", sourcePage: "Prussian Stosstruppen p. 31" },
        { name: "Gas Mask", sourcePage: "Prussian Stosstruppen p. 31" },
        { name: "Medi-kit", sourcePage: "Prussian Stosstruppen p. 31" },
        { name: "Misericordia", sourcePage: "Prussian Stosstruppen p. 31" },
        { name: "Any Stosstruppen armoury battlekit except armour", sourcePage: "Prussian Stosstruppen p. 31" }
      ],
      abilities: [
        { name: "Expert Medic", sourcePage: "Prussian Stosstruppen p. 31", note: "Medic action reliability; verify exact wording." },
        { name: "Finish the Fallen", sourcePage: "Prussian Stosstruppen p. 31", note: "Melee effect against eligible Down targets; verify exact wording." }
      ]
    }
  ]);

  upsert("mappings", [
    { localUnitId: "prussian-hauptmann", officialUnitId: "prussian-hauptmann", aliases: ["Hauptmann", "Lieutenant"] },
    { localUnitId: "prussian-sniper-priest", officialUnitId: "prussian-sniper-priest", aliases: ["Sniper Priest"] },
    { localUnitId: "prussian-feldkaplan", officialUnitId: "prussian-feldkaplan", aliases: ["Feldkaplan", "Trench Cleric"] },
    { localUnitId: "prussian-yeomen", officialUnitId: "prussian-yeomen", aliases: ["Yeomen"] },
    { localUnitId: "prussian-stosstruppen", officialUnitId: "prussian-stosstruppen", aliases: ["Stosstruppen", "Shock Troopers"] },
    { localUnitId: "prussian-combat-engineer", officialUnitId: "prussian-combat-engineer", aliases: ["Combat Engineer"] },
    { localUnitId: "prussian-mechanized-heavy-infantry", officialUnitId: "prussian-mechanized-heavy-infantry", aliases: ["Mechanized Heavy Infantry"] },
    { localUnitId: "prussian-combat-medic", officialUnitId: "prussian-combat-medic", aliases: ["Combat Medic"] }
  ]);
})();

/* Private visual battlefield metadata layer. Local SVG abstractions only; see official PDFs for exact scenario maps. */
(function applyVisualBattlefieldLayer() {
  const data = window.TRENCH_OFFICIAL_DATA;
  if (!data) return;
  const arr = value => Array.isArray(value) ? value : [];
  data.sourceVersion = "1.0.5 private visual battlefield generator";
  data.visualBattlefieldVersion = "1.0.0";

  const visualByTerrainId = {
    "trenches": {
      visualType: "trench",
      label: "Trench",
      color: "#6b4a2c",
      icon: "TR",
      defaultSize: { width: 9, height: 2.4 },
      sizeRange: { width: [7, 13], height: [1.8, 3] },
      allowedShapes: ["segment", "zigzag"],
      placementWeight: 3,
      spacing: 1,
      canRotate: true
    },
    "ruined-buildings": {
      visualType: "ruin-building",
      label: "Ruin",
      color: "#6e6a61",
      icon: "RB",
      defaultSize: { width: 8, height: 6 },
      sizeRange: { width: [6, 11], height: [5, 9] },
      allowedShapes: ["broken-rect", "polygon"],
      placementWeight: 4,
      spacing: 3,
      canRotate: true
    },
    "ruined-corners": {
      visualType: "ruin-corner",
      label: "Corner",
      color: "#7d766a",
      icon: "RC",
      defaultSize: { width: 5, height: 5 },
      sizeRange: { width: [4, 7], height: [4, 7] },
      allowedShapes: ["l-wall"],
      placementWeight: 3,
      spacing: 3,
      canRotate: true
    },
    "hills": {
      visualType: "hill",
      label: "Hill",
      color: "#7f7b4d",
      icon: "HI",
      defaultSize: { width: 7, height: 5 },
      sizeRange: { width: [5, 10], height: [4, 8] },
      allowedShapes: ["contours"],
      placementWeight: 2,
      spacing: 3,
      canRotate: true
    },
    "dangerous-terrain": {
      visualType: "danger",
      label: "Danger",
      color: "#8b2024",
      icon: "DG",
      defaultSize: { width: 6, height: 5 },
      sizeRange: { width: [4, 9], height: [3, 7] },
      allowedShapes: ["wire", "hazard"],
      placementWeight: 3,
      spacing: 3,
      canRotate: true
    },
    "difficult-terrain": {
      visualType: "difficult",
      label: "Difficult",
      color: "#5d5244",
      icon: "DF",
      defaultSize: { width: 6, height: 5 },
      sizeRange: { width: [4, 9], height: [3, 7] },
      allowedShapes: ["craters", "rubble"],
      placementWeight: 3,
      spacing: 3,
      canRotate: true
    },
    "landmarks": {
      visualType: "landmark",
      label: "Landmark",
      color: "#b18a38",
      icon: "LM",
      defaultSize: { width: 4, height: 4 },
      sizeRange: { width: [3, 5], height: [3, 5] },
      allowedShapes: ["shrine", "statue"],
      placementWeight: 2,
      spacing: 3,
      canRotate: false
    },
    "open-ground": {
      visualType: "open",
      label: "Open",
      color: "#c8b989",
      icon: "OP",
      defaultSize: { width: 4, height: 4 },
      sizeRange: { width: [3, 6], height: [3, 6] },
      allowedShapes: ["empty"],
      placementWeight: 1,
      spacing: 2,
      canRotate: false
    }
  };

  arr(data.terrainArchetypes).forEach(archetype => {
    archetype.terrainTypes = arr(archetype.terrainTypes).map(type => ({
      ...type,
      visual: {
        ...(visualByTerrainId[type.id] || visualByTerrainId["open-ground"]),
        ...(type.visual || {})
      }
    }));
  });

  const defaultZones = [
    { id: "player-a", label: "Deployment A", x: 0, y: 0, width: 48, height: 8, tone: "a" },
    { id: "player-b", label: "Deployment B", x: 0, y: 40, width: 48, height: 8, tone: "b" }
  ];
  const defaultMap = {
    boardSize: { width: 48, height: 48 },
    allowedArchetypes: ["no-mans-land", "decimated-ruins", "trench-lines"],
    preferredArchetype: "no-mans-land",
    deploymentZones: defaultZones,
    objectiveMarkers: [],
    specialMarkers: [],
    markerPlacementNotes: ["Fallback battlefield overlay; verify exact scenario map in the official PDF."],
    deploymentNotes: ["Use the deployment instructions from the scenario page."],
    needsOfficialData: true
  };
  const marker = (id, label, x, y, type = "objective") => ({ id, label, x, y, type });
  const scenarioMap = {
    "claim-no-mans-land": {
      boardSize: { width: 48, height: 48 },
      allowedArchetypes: ["no-mans-land"],
      preferredArchetype: "no-mans-land",
      deploymentZones: defaultZones,
      objectiveMarkers: [
        marker("objective-1", "Objective 1", 12, 12),
        marker("objective-2", "Objective 2", 36, 12),
        marker("objective-3", "Objective 3", 24, 24),
        marker("objective-4", "Objective 4", 12, 36),
        marker("objective-5", "Objective 5", 36, 36)
      ],
      markerPlacementNotes: ["Objective markers sit on the first five objective terrain pieces; exact map positions are abstracted."],
      deploymentNotes: ["Roll-off chooses deployment zone; infiltrators deploy normally."],
      needsOfficialData: true
    },
    "relic-hunt": {
      boardSize: { width: 48, height: 48 },
      allowedArchetypes: ["no-mans-land"],
      preferredArchetype: "no-mans-land",
      deploymentZones: [
        { id: "player-a", label: "Deployment A", x: 0, y: 0, width: 12, height: 48, tone: "a" },
        { id: "player-b", label: "Deployment B", x: 36, y: 0, width: 12, height: 48, tone: "b" }
      ],
      objectiveMarkers: [
        marker("reliquary-1", "Reliquary 1", 16, 12, "relic"),
        marker("reliquary-2", "Reliquary 2", 32, 12, "relic"),
        marker("reliquary-3", "Reliquary 3", 16, 24, "relic"),
        marker("reliquary-4", "Reliquary 4", 32, 24, "relic"),
        marker("reliquary-5", "Reliquary 5", 16, 36, "relic"),
        marker("reliquary-6", "Reliquary 6", 32, 36, "relic")
      ],
      markerPlacementNotes: ["Reliquary timing/removal is summarized in the scenario brief; marker coordinates are an abstract readable layout."],
      deploymentNotes: ["Limited initial deployment, then reinforcements by scenario procedure."],
      needsOfficialData: true
    },
    "the-high-ground": {
      boardSize: { width: 36, height: 36 },
      allowedArchetypes: ["no-mans-land", "decimated-ruins"],
      preferredArchetype: "decimated-ruins",
      deploymentZones: [
        { id: "player-a", label: "Deployment A", x: 0, y: 0, width: 36, height: 6, tone: "a" },
        { id: "player-b", label: "Deployment B", x: 0, y: 30, width: 36, height: 6, tone: "b" }
      ],
      objectiveMarkers: [
        marker("high-1", "High Ground 1", 9, 9),
        marker("high-2", "High Ground 2", 27, 9),
        marker("high-3", "Tallest Objective", 18, 18),
        marker("high-4", "High Ground 4", 9, 27),
        marker("high-5", "High Ground 5", 27, 27)
      ],
      markerPlacementNotes: ["First five terrain pieces should be tall objective terrain; center uses the tallest available piece."],
      deploymentNotes: ["Infiltrators cannot deploy close to objectives when using special deployment."],
      needsOfficialData: false
    },
    "supply-raid": {
      boardSize: { width: 48, height: 48 },
      allowedArchetypes: ["no-mans-land", "decimated-ruins"],
      preferredArchetype: "decimated-ruins",
      deploymentZones: defaultZones,
      generatedMarkers: { type: "supply-caches", count: 6, label: "Supply Cache" },
      markerPlacementNotes: ["Generated cache positions avoid edges and each other; use exact scenario constraints at the table."],
      deploymentNotes: ["Attacker/defender limited deployment and reinforcements per scenario."],
      needsOfficialData: true
    },
    "trench-warfare": {
      boardSize: { width: 48, height: 48 },
      allowedArchetypes: ["no-mans-land"],
      preferredArchetype: "no-mans-land",
      allowTrenches: true,
      deploymentZones: [
        { id: "attacker", label: "Attacker DZ", x: 0, y: 0, width: 48, height: 10, tone: "a" },
        { id: "defender", label: "Defender DZ", x: 0, y: 32, width: 48, height: 16, tone: "b" }
      ],
      specialMarkers: [
        { id: "mine-area", label: "Mine Area", x: 6, y: 18, width: 36, height: 10, type: "area" },
        marker("trench-a", "Defender Trench", 12, 37, "trench-marker"),
        marker("trench-b", "Defender Trench", 24, 37, "trench-marker"),
        marker("trench-c", "Defender Trench", 36, 37, "trench-marker")
      ],
      markerPlacementNotes: ["Mine/trench positions are an abstract overlay based on the scenario map."],
      deploymentNotes: ["Attacker deploys first; attacking infiltrators have scenario restrictions."],
      needsOfficialData: true
    },
    "dont-breathe": {
      boardSize: { width: 48, height: 48 },
      allowedArchetypes: ["no-mans-land"],
      preferredArchetype: "no-mans-land",
      allowTrenches: true,
      deploymentZones: [
        { id: "attacker", label: "Attacker DZ", x: 0, y: 0, width: 48, height: 10, tone: "a" },
        { id: "defender", label: "Defender DZ", x: 0, y: 28, width: 48, height: 20, tone: "b" }
      ],
      specialMarkers: [
        { id: "gas-mine-area", label: "Gas Mine Area", x: 6, y: 12, width: 36, height: 10, type: "area" },
        marker("bunker-1", "Bunker", 14, 31, "bunker"),
        marker("bunker-2", "Bunker", 34, 31, "bunker"),
        marker("bunker-3", "Bunker", 14, 40, "bunker"),
        marker("bunker-4", "Bunker", 34, 40, "bunker")
      ],
      markerPlacementNotes: ["Bunkers and gas mine area are abstracted from the scenario map; verify exact placement in PDF."],
      deploymentNotes: ["Attacker starts deployment; both sides have limited initial models and reinforcements."],
      needsOfficialData: true
    },
    "great-war": {
      boardSize: { width: 48, height: 48 },
      allowedArchetypes: ["no-mans-land", "decimated-ruins", "trench-lines"],
      preferredArchetype: "trench-lines",
      deploymentZones: [
        { id: "player-a", label: "Deployment A", x: 0, y: 0, width: 48, height: 12, tone: "a" },
        { id: "player-b", label: "Deployment B", x: 0, y: 36, width: 48, height: 12, tone: "b" }
      ],
      markerPlacementNotes: ["No objective overlay; score by enemy cost destroyed."],
      deploymentNotes: ["No morale checks and no voluntary fleeing in this scenario."],
      needsOfficialData: false
    },
    "hunt-for-heroes": {
      ...defaultMap,
      allowedArchetypes: ["no-mans-land"],
      preferredArchetype: "no-mans-land",
      objectiveMarkers: [
        marker("objective-1", "Objective", 12, 16),
        marker("objective-2", "Objective", 36, 16),
        marker("objective-3", "Objective", 12, 32),
        marker("objective-4", "Objective", 36, 32)
      ],
      specialMarkers: [
        marker("gun-a", "Gun Battery", 18, 24, "gun"),
        marker("mg-a", "MG Emplacement", 30, 24, "mg")
      ]
    },
    "armoured-train": {
      ...defaultMap,
      allowedArchetypes: ["no-mans-land"],
      preferredArchetype: "no-mans-land",
      specialMarkers: [
        { id: "train-line", label: "Armoured Train Line", x: 8, y: 21, width: 32, height: 6, type: "train" },
        marker("gun-wagon", "Gun Battery Wagon", 24, 24, "gun")
      ]
    },
    "dragon-hunt": {
      ...defaultMap,
      allowedArchetypes: ["no-mans-land", "trench-lines"],
      preferredArchetype: "no-mans-land",
      specialMarkers: [
        marker("dragon", "Dragon", 24, 24, "monster"),
        marker("peasant-1", "Peasant", 12, 12, "neutral"),
        marker("peasant-2", "Peasant", 36, 12, "neutral"),
        marker("peasant-3", "Peasant", 12, 36, "neutral"),
        marker("peasant-4", "Peasant", 36, 36, "neutral")
      ]
    },
    "from-below": {
      ...defaultMap,
      preferredArchetype: "decimated-ruins",
      specialMarkers: [
        marker("ichor-1", "Ichor Pit", 16, 18, "ichor"),
        marker("ichor-2", "Ichor Pit", 32, 18, "ichor"),
        marker("ichor-3", "Ichor Pit", 24, 34, "ichor"),
        marker("shell-1", "Artillery Shell", 12, 28, "shell"),
        marker("shell-2", "Artillery Shell", 36, 28, "shell")
      ]
    },
    "fields-of-glory": {
      ...defaultMap,
      allowedArchetypes: ["trench-lines"],
      preferredArchetype: "trench-lines",
      needsOfficialData: false
    }
  };

  arr(data.scenarios).forEach(scenario => {
    scenario.mapMetadata = {
      ...defaultMap,
      ...(scenarioMap[scenario.id] || {}),
      sourcePage: scenario.sourcePage
    };
  });
})();

