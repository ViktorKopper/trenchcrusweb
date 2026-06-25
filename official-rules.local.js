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
