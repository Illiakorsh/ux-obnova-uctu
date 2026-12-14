# Obnova kompromitovaného účtu

Implementovaný prototyp k 3. odovzdávke predmetu Používateľské rozhrania a používateľský zážitok. React + TypeScript + Vite, bez backendu; všetky údaje sú vymyslené a simulované lokálne.

## Inštalácia a spustenie

Potrebný je Node.js 20.19+ alebo 22.12+.

```bash
git clone https://github.com/Illiakorsh/ux-obnova-uctu.git
cd ux-obnova-uctu
npm install
npm run dev
```

Aplikácia beží na adrese, ktorú vypíše Vite (zvyčajne http://localhost:5173). Produkčné zostavenie: `npm run build`, jeho náhľad: `npm run preview`.

| Adresa | Obsah |
| --- | --- |
| `/` | výber scenára |
| `/pp01` | PP01 – obnova účtu (hlavný scenár) |
| `/pp02` | PP02 – neplatný alebo vypršaný kód (problémový scenár) |

### Ako prejsť scenáre

- **PP01:** Začať obnovu → Pokračovať → zadať ľubovoľných 6 číslic a Overiť → zadať dvakrát rovnaké heslo s aspoň 12 znakmi → Odhlásiť všetky ostatné zariadenia → Pokračovať → Hotovo. Vedľajšie vetvy: Poslať kód znova, Nahlásiť podozrivú aktivitu, Zapnúť dvojfaktorové overenie.
- **PP02:** Začať obnovu → Pokračovať → Overiť (predvyplnený starý kód) → chyba → Skúsiť znova → Overiť (predvyplnený nový kód 615 204) → Pokračovať v obnove.

## Videoprezentácia

https://www.youtube.com/watch?v=wACftA302vI

## Štruktúra projektu

```
src/
  components/  znovupoužiteľné prvky (tlačidlo, pole, radio, oznámenie, štítok…)
  screens/     jedna obrazovka = jeden modul
  flow/        prechody medzi obrazovkami a router
  data/        simulované dáta
  styles/      dizajnové tokeny, základné štýly, komponenty
```

Dizajnový systém vychádza zo Simple Design System použitého vo Figme (farby, rozostupy, zaoblenia, typografia Inter).

**Responzivita a prístupnosť:** na mobile je obrazovka cez celý displej, na tablete v strede ako karta, na širokej obrazovke (od 960 px) je vľavo prehľad krokov obnovy a vpravo aktuálna obrazovka; každé pole má `label`; chyby a potvrdenia sa oznamujú cez `aria-live`; všetko sa dá ovládať klávesnicou a má viditeľný fokus. Oba scenáre boli prejdené v prehliadači Chromium s automatickou kontrolou axe (bez nájdených porušení) a skontrolované pri šírkach 320, 390, 768, 844, 1024 a 1440 px. Ručný test s čítačkou obrazovky neprebehol.

## Reflexia

### Výsledok

Oba scenáre sa dajú prejsť od začiatku do konca a každé tlačidlo na ne nejako reaguje. Ide však o prototyp: overenie, zmena hesla aj odhlásenie zariadení sú iba simulované.

### Najdôležitejšie zmeny oproti digitálnemu prototypu

- Hlavný a problémový scenár sú oddelené (`/pp01`, `/pp02`).
- Šípka späť funguje; na prvej obrazovke nie je.
- Tlačidlá, ktoré predtým nič nerobili, majú odozvu (nový kód, nahlásenie aktivity, dvojfaktorové overenie).
- Zotavenie z chyby má vlastné kroky: nový kód, potvrdenie o odoslaní a obrazovku „Kód overený“.
- V kóde pribudla kontrola kódu a hesla s textovou chybou pri poli.

### Ktoré pôvodné rozhodnutie bolo nesprávne

Spojenie oboch scenárov do jedného toku. Na obrazovke „Zadajte kód“ bolo tlačidlo „Zadať nesprávny kód (test PP02)“, ktoré by skutočný používateľ nikdy nemal. Testovacia pomôcka sa tak stala súčasťou rozhrania, hlavný scenár ponúkal odbočku bez zmyslu a chybový stav nevznikal prirodzene z toho, čo používateľ urobil. Po rozdelení má PP02 vlastný začiatok, príčinu chyby (starý kód) aj cestu späť do obnovy.

### Čo ostalo nevyriešené

- Používateľ bez prístupu k e-mailu aj telefónu nemá skutočné riešenie – „Požiadať podporu“ iba oznámi, že nie je súčasťou prototypu.
- Chyba kódu nehovorí, koľko pokusov ostáva.
- Sila hesla sa posudzuje len podľa dĺžky; použitie starého hesla sa nekontroluje.
- Druhé kliknutie na „Poslať kód znova“ (PP01) alebo „Nahlásiť podozrivú aktivitu“ skryje potvrdenie, lebo tak sú nastavené prechody vo Figme.
- Implementovaný prototyp ešte nebol testovaný s používateľmi.

### Čo by som testoval ďalej

- Zopakovať PP01 a PP02 s implementovaným prototypom na mobile a porovnať výsledky s prvým testovaním.
- Zadať menej navádzané úlohy: v prvom testovaní traja z piatich účastníkov nenašli žiadny problém, čo mohlo súvisieť aj s priamočiarym scenárom.
- Overiť, či si používateľ po chybe všimne, že dostal nový kód a starý už neplatí.
- Situáciu bez prístupu k e-mailu a telefónu.
- Ovládanie s čítačkou obrazovky.

## Deklarácia použitia generatívnej AI

- **Použitie AI:** Áno
- **Nástroje:** Figma Make, Figma AI agent, Claude, Claude Code (Anthropic)
- **Účely:**
  - *Figma Make* – návrh obrazoviek z môjho papierového prototypu a textov scenárov, prvý React kód.
  - *Figma AI agent* – nahradenie prvkov komponentmi Simple Design System, zapracovanie zmien po testovaní a rozdelenie na dva scenáre.
  - *Claude* – pomoc s plánom odovzdávky, scenárom testovania a protokolom.
  - *Claude Code* – prepracovanie exportu na modulárny React projekt, prechody podľa Figma Design v2, prístupnosť, kontrola formulárov, automatizované overenie a návrh textu tohto README vrátane reflexie.
- **Kritické posúdenie:** Tlačidlo „Zadať nesprávny kód (test PP02)“, ktoré Figma Make vložil do hlavného scenára, som odstránil, lebo miešalo oba scenáre. Upravené boli aj ďalšie výstupy z Figma Make: tlačidlá bez funkcie dostali odozvu a nápis „Silné heslo“, zobrazený vždy, sa teraz riadi zadaným heslom.
- **Moja práca:** scenáre a texty z 1. odovzdávky, kontrola obrazoviek a prepojení, testovanie s 5 účastníkmi, vyhodnotenie zistení, výber zmien a požiadavky na implementáciu.

## Nepovinné podklady

### Prehľad zmien

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| --- | --- | --- | --- |
| Šípka späť nefungovala (veľká závažnosť) | Návrat cez históriu prehliadača | testovanie, U1 | automatický priechod |
| Sivé tlačidlá nič nerobili (veľká) | Potvrdenia a obrazovka dvojfaktorového overenia | testovanie, U1 | automatický priechod |
| Písmo mohlo byť miestami tučnejšie (kozmetická) | Tučné názvy polí, zariadení a zmien | testovanie, U3 | vizuálna kontrola |
| Scenáre spojené v jednom toku | Dve samostatné adresy, odstránené testovacie tlačidlo | vlastná revízia | automatický priechod |
| Svetlý okraj polí mal nízky kontrast | Tmavší okraj `#767676` (odchýlka od Figmy) | WCAG 2.2, 1.4.11 | vizuálna kontrola |
| Prázdne formuláre sa dali odoslať | Kontrola kódu a hesla (odchýlka od Figmy) | prístupnosť a funkčnosť | automatický priechod |
| Iný spôsob overenia ukazoval text o e-maile | Text podľa zvoleného spôsobu | vlastná revízia | kontrola kódu |

### Odkazy

- [FigJam – výskum, testovanie a zistenia](https://www.figma.com/board/btzy6cUutMAyH4Tv7vSlQQ/UX-Korshunov-Illia?node-id=23-323)
- [Figma Design – prototyp v1 a v2](https://www.figma.com/design/uy5aeEG9iTKfQRTi6fmXFp/UX-Korshunov-Illia---Prototyp?node-id=0-1)
