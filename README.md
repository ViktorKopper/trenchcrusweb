# TRENCH CRUSADE - Field Manual SK

Osobny staticky slovensky field manual pre Trench Crusade. Toto je **private local build** s hardcoded official layer zo supplied PDF suborov, Campaign Desk v2 nastrojmi, Scenario Generatorom, Visual Battlefield Generatorom a Prussian Stosstruppen builder vrstvou.

Projekt je fan-made pomocka. Nie je to oficialny produkt a nenahradza rulebook. Official layer obsahuje iba strukturovane fakty, nazvy schopnosti/vybavy, kratke slovenske zhrnutia a page references. Presny wording pravidiel vzdy over v oficialnom PDF.

## Private Official Layer

Private build bundluje official layer priamo do `data.js`, aby staticke/offline otvorenie nepadalo na blokovani samostatnych private scriptov. `data.js` je source of truth pre Scenario Generator, Visual Battlefield Generator a Prussian Stosstruppen. Samostatne kopie ostavaju v baliku iba ako backcompat/reference z predchadzajucich passov:

- `tc-catalog.js` - staty, cost, base size, keywords, equipment names, ability names a mapping na lokalne unit cards
- `tc-reference.js` - kratke slovenske summary pravidiel, postupy, reminders a page refs

Runtime sa nacitava v `index.html` takto:

```html
<script src="data.js?v=visual-battlefield-1"></script>
<script src="app.js?v=visual-battlefield-1"></script>
```

Ak bundled official layer v `data.js` odstranis, appka ostane pouzitelna cez povodne fan-made data a placeholdery.

Backcompat kopie `official-data.local.js`, `official-rules.local.js`, `official-data.private.js`, `official-rules.private.js`, `tc-catalog.js` a `tc-reference.js` su ponechane v baliku, ale `index.html` ich nenacitava priamo, lebo niektore browser/adblock prostredia vedia blokovat samostatne private layer scripty.

## Co je napojene

- Heretic Legions unit cards maju official profile mapping z Warbands PDF.
- Trench Pilgrims unit cards maju official profile mapping z Warbands PDF.
- New Antioch Proxy jednotky su namapovane na official New Antioch profily:
  - `Ace / Officer` -> `Lieutenant`
  - `Heavy Field-Knight with gun` -> `Mechanized Heavy Infantry`
  - `Barber Surgeon` -> `Combat Medic`
  - `Clergy support` -> `Trench Cleric`
  - `Freemen A` -> `Yeomen`
  - `Field-Knights` -> `Shock Troopers`
- Rules route zobrazuje private rules summary bloky so source page refs.
- Sidebar obsahuje route **Warband Builder** pre roster, varianty a lokalne battlekit polozky.
- Bundled official layer v `data.js` obsahuje prvy hardcoded armoury/battlekit katalog z Warbands PDF: New Antioch 41 poloziek, Trench Pilgrims 40 poloziek, Heretic Legions 42 poloziek. Rovnaky katalog je ponechany aj v citatelnej kopii `tc-catalog.js`.
- Sidebar obsahuje route **Tracker** pre round, activations, wounds, casualty, conditions a battle notes.
- Sidebar obsahuje route **Roster Sheet** pre low-ink tlac aktivneho rosteru.
- Sidebar obsahuje route **Scenario Generator** s 12 scenarmi z Digital Rulebook p. 151-196.
- Sidebar obsahuje route **Visual Battlefield** pre SVG mapy bojiska, deployment overlays, markery a terrain pieces.
- Builder obsahuje novu frakciu/variant **Prussian Stosstruppen** ako New Antioch warband variant z `Prussian-Stosstruppen-Warband.pdf`.
- Command palette sa otvara cez tlacidlo **COMMAND** alebo cez `Ctrl+K` / `Cmd+K`.
- Sidebar obsahuje route **Official Layer** so stavom dat, coverage jednotiek a coverage pravidlovych sekcii.

## Scenario a Visual Battlefield Generatory

Route **Scenario Generator** (`#scenario-generator`) generuje kratky battle brief:

- seed a manualny vyber scenara
- battlefield archetype
- setup/markers
- deployment a infiltrator poznamky
- special rules summary
- game length
- victory points a Glorious Deeds
- copy brief a print

Route **Visual Battlefield** (`#map-generator`) generuje lokalnu top-down SVG mapu bojiska:

- archetype: No Man's Land, Decimated Ruins alebo Trench Lines
- density: sparse, standard alebo dense
- seed
- vyber scenara
- deployment zone overlay
- objective a special marker overlay
- lock/unlock jednotlivych terrain pieces
- reroll jednotlivych terrain pieces
- copy map brief a print
- export SVG

Visual Battlefield Generator je prakticka pomocka pre rozlozenie stola. Nenahradza exact terrain setup z PDF; pri hre pouzi page refs a original wording.

## Prussian Stosstruppen

Builder ma novu faction volbu **Prussian Stosstruppen**. Vrstva obsahuje:

- warband variant metadata: New Antioch parent, Faithful, 700 ducats
- faction rules summary: Expert Fireteams a Masters of the Grenade
- profily: Hauptmann, Sniper Priest, Feldkaplan, Yeomen, Stosstruppen, Combat Engineer, Mechanized Heavy Infantry, Combat Medic
- Stosstruppen armoury: ranged weapons, melee weapons, grenades, shields, armour, equipment
- potvrdene costy tam, kde boli vytiahnute z PDF
- `needsOfficialData` pri polozkach, kde treba rucne overit currency symbol z PDF extraktu

## Campaign Desk v2

Otvor `index.html` a klikni **Warband Builder**.

Builder v2 vie:

- spravovat viac rosterov cez compact roster selector
- vytvorit, premenovat, duplikovat a zmazat roster
- vybrat frakciu: Heretic Legions, Trench Pilgrims, New Antioch Proxy alebo Prussian Stosstruppen
- nastavit budget, default `700 ducats`
- pridavat a odoberat jednotky z private official data layer
- vybrat cost variant jednotky, ak existuje
- pridavat potvrdene battlekit polozky z Warbands PDF do sekcii Weapons a Equipment
- zobrazovat glory-cost polozky bez zapocitania do ducat budgetu
- filtrovat battlekit podla frakcie, profilu, keywordov a jasnych armoury obmedzeni typu `except armour`
- pisat notes na roster aj na jednotku
- ratat total cost vratane variantov a battlekit poloziek, ak maju potvrdenu cenu
- validovat required leaderov, min/max limity, budget, faction restrictions, item restrictions a jednoduche item limity
- rozlisit errors, warnings a info
- filtrovat dostupne jednotky podla nazvu, keywordu a category
- autosave do `localStorage`
- manualne ulozit roster
- exportovat/importovat roster ako JSON
- exportovat plaintext roster na kopirovanie

Aktualna official layer ma potvrdene battlekit ceny pre tri napojene frakcie z `Warbands-of-Trench-Crusade.pdf`: New Antioch p. 24-25, Trench Pilgrims p. 49-50 a Heretic Legions p. 105-106. Ak explicitny katalog chyba, appka stale vie spadnut do starej kompatibilnej placeholder vrstvy, no v tomto private builde sa placeholdery v builderi nepouzivaju.

Glory-cost polozky sa zobrazuju vo vybere, ale nezvysuju ducat total. Presne campaign resource handling over v official PDF.

Sekcia Upgrades je v UI ponechana pre dalsi official pass. V tomto builde do nej nepridavame fake ani domyslene polozky, lebo armoury tabulky z pouzitych stran obsahuju hlavne weapons, grenades, shields, armour a equipment.

Builder zavisi od bundled official layer v `data.js` a od `builder` metadata pri unit profiloch. Ak private official layer chyba alebo jednotky nemaju builder metadata, route necrashne a zobrazi hlasenie:

```text
Builder needs private official data layer with builder metadata.
```

Presny battlekit, zbrane, vybavu a wording pravidiel vzdy over v official PDF.

## Multiple Saved Rosters

Builder v2 pouziva novy storage key:

```text
trenchWarbandBuilderRosters
```

Format je verzovany:

```json
{
  "version": 2,
  "activeRosterId": "uuid",
  "rosters": []
}
```

Ak browser najde stary single-roster key `trenchWarbandBuilderRoster`, pri prvom otvoreni ho migruje do noveho storage ako **Imported roster**. Stary key sa nemaze automaticky, aby sa nestratili data.

## Roster Print Sheet

Route **Roster Sheet** (`#roster-sheet`) zobrazuje aktivny roster v tlacitelnej podobe:

- roster name, faction, budget, total, remaining, model count
- jednotky s cost breakdownom
- weapons, equipment, upgrades
- rules/tags a notes
- miesto na wounds, conditions, activated a casualty
- campaign notes a battle notes

Print CSS skryva topbar, sidebar, tlacidla a dekoracie. Sheet je low-ink friendly pre A4 aj Letter.

## Rules Command Palette

Command palette indexuje:

- routes a rychle akcie
- lokalne pravidlove kapitoly
- bundled private reference summaries
- jednotky z bundled private catalogu
- battlekit polozky a placeholdery

Otvorenie:

```text
Ctrl+K / Cmd+K
```

Viditelny fallback je topbar tlacidlo **COMMAND**. Palette podporuje search input, ArrowUp/ArrowDown, Enter a Escape.

## In-Game Tracker

Tracker route (`#tracker`) pouziva storage key:

```text
trenchWarbandGameTracker
```

Tracker uklada session stav hry:

- active roster
- battle name
- round counter
- unit activation
- wounds
- casualty
- condition chips: pinned, stunned, bleeding, burning, hidden, custom
- unit notes a battle notes

Tracker nemeni roster build data. Ked sa roster zmeni, tracker zosynchronizuje jednotky podla unit IDs a odstranene jednotky ukaze ako missing, kym battle neresetujes.

## Official Layer route

Otvor `index.html` a klikni **Official Layer**.

Uvidis:

- ci je aktivny bundled private catalog v `data.js`
- ci je aktivny bundled private rules reference v `data.js`
- source name/version
- pocet factions, units a rule summaries
- kolko lokalnych unit kariet je naparovanych
- coverage pre jednotky a pravidlove kapitoly

Povodny JSON import ostal ako fallback/test tool. Hardcoded bundled layer v `data.js` ma prednost pred `localStorage` importom.

## Private vs Public build

Private/local build obsahuje bundled official layer v `data.js` a moze ponechat aj citatelne kopie:

- `tc-catalog.js`
- `tc-reference.js`

Public/GitHub Pages build by mal odstranit bundled private blok z `data.js` a tieto kopie vynechat, ak nechces publikovat official structured data. Nikdy nepridavaj:

- official PDF
- cele extrahovane rulebook texty
- dlhe wordingy schopnosti alebo pravidiel
- pomocne extrakcne skripty a text dumpy z PDF

Odporucany `.gitignore` pre repo:

```gitignore
tc-catalog.js
tc-reference.js
tc-catalog.json
tc-reference.json
Trench-Crusade-Digital-Rulebook.pdf
Warbands-of-Trench-Crusade.pdf
pdf_inspection.json
*_pages.txt
```

## Spustenie lokalne

Staci otvorit `index.html` v prehliadaci.

Volitelne cez lokalny server:

```bash
python3 -m http.server 8080
```

Potom otvor:

```text
http://localhost:8080
```

## Struktura projektu

- `index.html` - staticky shell, sidebar, script loading
- `styles.css` - layout, dossier vizual, responsive a print CSS
- `data.js` - fan-made field manual data, jednotky, rules notes, glossary
- `app.js` - routing, renderovanie, search/filter, localStorage, official layer, builder, command palette a tracker
- `tc-catalog.js` - private hardcoded unit/profile layer
- `tc-reference.js` - private hardcoded rules summary layer
- `official-data.schema.json` - schema pre volitelny JSON import
- `official-data.example.json` - bezpecny sample bez realnych official statov

## Poznamka

Tento zip neobsahuje PDF subory. Vsetky page references mieria na lokalne supplied PDF, ktore musis mat ulozene u seba.
