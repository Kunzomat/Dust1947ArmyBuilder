# 10 – Externe Regelrecherche (Phase 3)

Stand: Recherche nach Phase 1. **Keine Datenbank-, Code- oder Zuordnungsänderungen, keine Commits.**
Alle Arbeitsdateien (Downloads, OCR-Texte) liegen außerhalb des Repositorys im Session-Ordner.

## 1. Zusammenfassung

| Ergebnis | Aussage |
|---|---|
| **GET MOVING YOU BUNCH OF MONKEYS** | Ist im offiziellen Regelbuch (2016, gedruckt S. 157) **und** in unserer lokalen `Dust1947_v1.1.pdf` (S. 8) vollständig beschrieben. Alle sieben Hypothesen aus der Aufgabenstellung werden **bestätigt**. Die Regel war nie "ungeklärt": Sie ist in der DB als **Aktion** (`actions.id = 11`) hinterlegt, nicht als `rules`-Eintrag. Offen war nur die Spetsnaz-Variante #2147483754 – diese ist jetzt durch die Iron-Joe-Karte belegt. |
| Neu erschlossene Primärquellen | Offizielles Regelbuch 2016 (170 S.), Errata & FAQ Feb 2019 (V4), offizielle Unit-Cards (Scans, 2015–2017) |
| Durch Quellen **offiziell bestätigt** | die Mehrzahl der offenen Dust-Regeln (Abschnitt 4/5) |
| **Echte Widersprüche zur DB** | ADVANCED REACTIVE FIRE (Zusatz "does not apply to units joined") und SUPERHUMANS ("not at the same time"); dazu Textlücken (Airborne-Errata, Sniper, Grapple, Passengers u. a.) |
| Nicht Dust-spezifisch (Warhammer 40k / Star Wars / Dune) | nicht belegbar, ausdrücklich **keine Dust-Quelle** → bleibt offen (Abschnitt 6) |

**Wichtige Korrektur zur Ausgangsannahme:** Die Aussage "die Analyse hat keine ausreichende Referenz gefunden" trifft für GMYBOM nicht zu (siehe `02-official-rule-reference.md`, PDF S. 8). Der Google-Screenshot war **nicht angehängt**; geprüft wurden die Hypothesen aus dem Aufgabentext.

## 2. Quellenstrategie und Zugriff

| Stufe | Quelle | URL | Zugriff / Einschränkung |
|---|---|---|---|
| 1 | Dust 1947 Rule Book (Dust Studio, Juni 2016, 170 S.) | https://www.dustusa.net/s/Dust-1947-Rule-Book-compressed.pdf | Text ist in Kurven (kein Textlayer) → **OCR** (RapidOCR) der Seiten 144–165; Leerzeichen/Symbole werden von der OCR verschluckt. Kritische Stellen wurden zusätzlich **visuell** geprüft (S. 150/155 gedruckt). |
| 1 | Errata & FAQ Feb 2019 V4 (20 S.) | https://www.dustusa.net/pdf/DUST_1947_ERRATAS_&_FAQ_WEB_FEB_2019_V4_72DPI.pdf | Textlayer vorhanden; Symbole (Würfelsymbole) fehlen im Text. |
| 1 | Offizielle Downloads-Seite | https://www.dustusa.net/downloads | Liste: Rulebook, Errata 2019, Allied planes, Range Visual Aide, Katalog 2018, ENLIST-App |
| 2 | Allied Planes neue Regeln | https://www.dustusa.net/pdf/AL-PLANES0.pdf | nur Bilder, nicht ausgewertet (keine offene Regel betroffen) |
| 2 | Offizielle Unit-Cards (Scans mit ©Dust Studio 2015–2017) | https://github.com/usmcgeek/dust47cardrepo (Ordner Allies/Axis/SSU/Mercenaries/Mythos) | Community-Repository mit **Scans der offiziellen Karten** → eingestuft als *Sekundärquelle mit Primärinhalt* (Kartentext offiziell, Hosting inoffiziell). 783 Bilder per OCR durchsucht, Schlüsselkarten visuell geprüft. |
| 4/5 | BGG-Threads (`/thread/2379557`, `/thread/1597904`, `/thread/2810447`) | boardgamegeek.com | nur als Hinweis |
| 6 | Websuche (KI-Zusammenfassungen) | – | **nur Recherchehinweis**, nichts übernommen. Eine Zusammenfassung nannte für GMYBOM Reichweite 6"/12" und "Aktivierung des Offiziers endet" → **widerspricht** Regelbuch (Reichweite 2, Aktivierung des *Command Squad* endet) → verworfen. |
| – | dust1947.fandom.com | – | HTTP 403 (nicht abrufbar). Keine Fandom-Inhalte verwendet. |
| – | arationalmind.com | – | Karten-PDFs sind reine Bilder; Hauptseite nicht erreichbar (DNS). |

**Editionen:** Dust Tactics (FFG 2010) und Dust Warfare (2012+) wurden bewusst **nicht** zur Belegung herangezogen. Alle Belege sind **Dust 1947** (Dust Studio, 2016 + Errata 2019 + Unit-Cards 2015–2017). Nicht auffindbare Regeln werden nicht aus Tactics/Warfare "ergänzt".

Seitenzählung Regelbuch: gedruckte Seite = PDF-Seite − 5 (z. B. gedruckt 157 = PDF-S. 163).

## 3. GET MOVING YOU BUNCH OF MONKEYS! – Detailprüfung

Quellen: Regelbuch 2016, gedruckt **S. 157** (PDF 163), lokale `Dust1947_v1.1.pdf` **S. 8**, DB `actions.id = 11`.

**Wortlaut (Regelbuch, OCR + lokale PDF):**
> A Unit with an Officer may take a Get Moving You Bunch of Monkeys Special Action. If they do so, roll a die. On a roll of [Fraktionssymbol] the player selects any ground Unit that has already been Activated this Turn and is within Line of Sight and Range 2 (2 squares, 20 cm, or 8") of the Officer. The Command Squad's Activation immediately ends, and the selected Unit is Reactivated. With a successful Get Moving You Bunch of Monkeys Special Action, the player Activates two Units consecutively. A Unit may only be Reactivated once per Turn. If the Officer has access to a Radio Operator or Radio, they can Reactivate any Unit in the play area.

| Hypothese | Ergebnis | Beleg |
|---|---|---|
| Officer Special Action | **Bestätigt** | Regelbuch S. 157, "OFFICER SPECIAL ACTIONS" |
| Reaktivierung einer bereits aktivierten **Boden**einheit | **Bestätigt** ("any ground Unit that has already been Activated this Turn") | S. 157; keine Luftfahrzeuge (dafür gibt es *Air Traffic Control*, S. 146/Errata S. 6) |
| Erfolgswurf mit einem Dust-Würfel | **Bestätigt** (1 Würfel; Erfolg auf Fraktionssymbol; mit *General*-Skill zwei Würfel, S. 150) | S. 157; S. 150 "GENERAL" |
| Reichweite 2 | **Bestätigt** (2 Felder / 20 cm / 8") | S. 157 |
| Sichtlinie | **Bestätigt** (Line of Sight zum Ziel) | S. 157 |
| Funker-Bonus | **Bestätigt** – mit Radio Operator/Radio **beliebige** Einheit im Spielfeld, d. h. Reichweite/LoS entfallen | S. 157 |
| Begrenzung | **Präzisiert:** Nicht "einmal pro Runde pro Offizier", sondern **eine Einheit darf nur einmal pro Zug reaktiviert werden** | S. 157 |
| Aktivierung des Offiziers endet | **Falsch/Präzisierung:** Es endet die Aktivierung des **Command Squad** (der Einheit mit dem Offizier) | S. 157 |

**Weitere Regeln, die GMYBOM modifizieren (alle offiziell):**
- *Desert Fox* (Rommel, Karten AX100 Axis + NDAK-Variante): "Any Unit reactivated by Rommel using Get Moving You Bunch of Monkeys gains **At The Double** for that Activation." (Regelbuch gedruckt S. 150 "DESERT FOX"; Kartentext identisch.)
- *Iron Joe* (General Josef Akersovich Kameron, Spetsnaz, Karte **SU400**, visuell geprüft): "**GET MOVING YOU…**: Succeeds on [Zielkreuz] as well as [Fraktionssymbol Bloc/SSU] when using Get Moving You Monkeys on a Spetsnaz Unit." → bestätigt DB #2147483754, Platzhalter `[Symbol]` = **`[TARGET]` und `[BLOC]`**.
- *Master Deceiver* (Prof. Pr. Sumting-Wong, Karte SU500): gegnerische erfolgreiche GMYBOM-/Get-Moving-You-Monster-Würfe müssen wiederholt werden (nicht in DB geprüft).
- *High Priest* (Mythos): "Get Moving You Monster" – anderes Aktions-Pendant der Mythos (nicht Teil dieser Aufgabe).

**Edition:** Dust Tactics kennt "Get Moving You Bunch of Monkeys" nicht in dieser Form; die obige Fassung gehört ausschließlich zu **Dust 1947**. Unterschiede zu Warfare wurden nicht untersucht (keine Quelle, nicht nötig).

**DB-Abgleich:** `actions.id 11` (dice=1, Fraktionssymbol) = korrekt. Empfehlung: Aktions-Text beibehalten. Bei Bedarf *Funker*-Klausel prüfen (steht in DB laut Report 02 vollständig).

## 4. Regeln im Detail (Dust-Systeme)

Legende Sicherheit: **A** = offiziell bestätigt (Regelbuch/Errata), **B** = offiziell bestätigt durch Unit-Card-Scan (Kartentext identisch mit DB), **C** = durch Sekundärquelle gestützt, **D** = unbestätigt. Vorschlagstexte stehen in `11-proposed-rule-texts.md`.

| ID | Name | Quelle (Edition, Seite) | Befund | Sicherheit |
|---|---|---|---|---|
| 2147483754 | Get Moving You… (Iron Joe) | Karte SU400, DUST 1947 (© 2016) | Text identisch, Symbole = `[TARGET]` + `[BLOC]`; DB nutzt noch `[Symbol]` | B |
| 2147483752 | Crazy Jimmy | Karte AL203 (© 2015) | DB-Text identisch | B |
| 2147483745 | Ace Gunner | Karte (Gregory & Izzy, Allies) | identisch | B |
| 2147483776 | Quick Recovery | Karte (Galeazzo, Axis/Merc.); Regelbuch S. 147 "Airborne" | identisch; Karte nennt "A Unit share this skill with a Squad but not a Vehicle" (Tippfehler im Original) | B |
| 2147483777 | Radar | Karten (Night Bomber u. a., Axis) | identisch | B |
| 2147483786 | Stealth | Karte AL302 | identisch ("Attacking with this weapon does not remove Camouflage") | B |
| 2147483759 | Mechanic Crew | Karten (Mercenary Contractors/Justine's Crew) | DB-Text identisch; Karte enthält zusätzlich "Does not apply to Units Joined" → DB hat dies | B |
| 2147483738 | COMBAT MEDIC | Karte (Mercenary „Red Cross“) | identisch | B |
| 2147483774 | Possessed | Karten CT106a/b (Mythos, © 2017) | identisch | B |
| 2147483796 | ROCKET PACK | Karten (Steel Guards Close Combat Squad, Karl the Hammer) | Kurztext identisch ("Once per game gain Fly, Charge and double Move and March values"); `full_text` in DB **leer** → nur auffüllen | B |
| 2147483781/782 | Sibling: The Dragon / The Phoenix | Karten SU… (SSU Heroes); Errata S. 9/11 | Karte identisch; Errata: "Expert-Fähigkeit nur für Dragon & Phoenix, nicht auf angeschlossene Einheit übertragbar"; beide sind Helden; Dragon & Phoenix dürfen als einzige Helden-Paare dieselbe Squad begleiten | B + A |
| 2147483790 | Wire Guided | Regelbuch S. 145 "WIRE-GUIDED WEAPONS"; Karten AX602/AX923 u. a. | Aktuelle Fassung identisch. **Widerspruch:** ältere Karten (AX602/AX603-Reihe) formulieren "re-roll misses once when making an Attack and once more if needed when making a Sustained Attack" | A (Regelbuch), Widerspruch zwischen Kartenauflagen |
| 2147483740 / 2147483797 | RAID / Raid | Karten (Allies Gun Truck/Assault Truck, Axis u. a.); Errata S. 10 "REACTIVE ATTACK" | Kartentext: "The Vehicle can spend all its Actions to do a Raid Special Action. It can do MOVE + ATTACK + MOVE in this Activation but can't be reactivated for this turn." Errata: Reaktivangriff nach der ersten Bewegung. **Nicht** im Regelbuch 2016. #2147483797 (Systemlos) und #2147483740 (Dust) sind Duplikate. | B + A (Errata) |
| 60 | PILOT | Regelbuch S. 154 "PILOT: NAME" | DB-Text entspricht Regelbuch (Name des Helden als Variable) | A |
| 2147483765–773 | Pilot: <Name> | Regelbuch S. 154 + Karten | Namensspezifische Instanzen derselben Regel; Text pro Instanz plausibel | A/B |
| 59 | PASSENGERS | Regelbuch S. 154 ("PASSENGERS (#)"), Errata S. 10/11 | DB-Text unvollständig: Fehlen Hinweis auf Seiten 22/23 (Ein-/Ausstieg) und Zerstörungsregel (Errata) | A |
| 57 / 2147483760 | NOTHIN'S EASY | Regelbuch S. 153; Karte (Frank/Commissar) | Regelbuch: "Any Unit Joined by this Hero cannot gain Under Fire or Suppression tokens." #57 entspricht; #2147483760 (Kartentext "Does not gain Under fire or Suppression. Applies to Units Joined.") ist **inhaltlich identisch** (semantisches Duplikat, siehe Report 03) | A |
| 73 / 2147483787 | SUPERHUMANS | Regelbuch S. 155 (visuell geprüft) | **Widerspruch:** Regelbuch: "pass a normal **Cover Save** *and* an Infantry Save on [SHIELD] as well as [BLOC] and benefit from enhanced Cover (Bunkers). A Superhuman cannot be Suppressed (no Under Fire/Suppression tokens). Superhumans are Heroes … cannot Join other Units but can share a square." DB-Zusatz "…but not at the same time" findet sich **nicht** im Regelbuch → **FEHLERHAFT** (Cover-Save **und** Infantry Save gelten parallel). Es fehlt die Suppression-Immunität. | A |
| 2147483736 | ADVANCED REACTIVE FIRE | Regelbuch S. 146 (PDF 151) | Regelbuch: "A Unit with ARF **(and any Unit it has Joined or Hero that has Joined it)** can attempt a Reactive Attack if a Unit … is no more than Range 6 …; rolls of [SHIELD] as well as [BLOC] are successes for determining the number of Actions." DB-Zusatz "Does not apply to units joined" **widerspricht** dem Regelbuch (Joined Units ja). Außerdem: Errata S. 10 – nur 1 reagierende Einheit pro gegnerischer Aktivierung; die Spezialwürfel (Symbol-Kombi) gelten für die Reaktivangriff-Würfel. | A |
| 2147483749 | Airborne | Regelbuch S. 147; Errata S. 6 | Errata präzisiert: Platzierung auch auf Gebäudedach (Infanterie), nicht innerhalb Range 2 von Zielen; erste Aktion Nothing Action; danach Würfel: [BLOC]/[TARGET] → 2. Aktion, sonst zweite Nothing Action; darf Objective weder halten noch bestreiten; nur Airborne Units dürfen Airborne Units anschließen; Airborne Vehicle kann von nicht-Airborne Hero gepilotet werden. DB-Text deckt die Errata nicht ab | A |
| 2147483748 | Air Assault | Regelbuch S. 146 | Vollständig: "An Air Assault Vehicle can be carried by an Airlifter … does not need to Activate before the Airlifter … Aircraft eliminated → only takes Damage on rolls of [?] rather than [?]". Symbole der Schadenswürfe im OCR nicht lesbar → **manuell prüfen** (Seite 146 visuell) | A (teilw.) |
| 2147483784 | SNIPER | Regelbuch S. 144 | Vollständig: Beliebige Miniatur im Ziel wählen (nicht den Unit Leader, außer Held oder letzter Soldat); Cover- und Infantry Saves werden negiert; Spotter-Regel. DB-Text unvollständig (fehlt Leader-Ausnahme) | A |
| 37 | GRAPPLE | Regelbuch S. 141; Karten (Grapple-Weapon) | Regelbuch: Stunned-Token; Einheit darf nicht bewegen/marschieren, muss erste Aktion Nothing Action nehmen; Stunned Units kämpfen nicht (auch kein Retaliatory Attack); bei Infantrie alle Soldaten betroffen. DB nennt nur "Stunned Token" | A |
| 17 | CHARGE | Regelbuch S. 148 (OCR-Ende) | "(and any Unit it has Joined or Hero that has Joined it) may perform a free Attack Action using Close-Combat Weapons immediately after performing a March Move Action." Errata S. 10: Reaktivangriff nach der Bewegung | A |
| 32 | FIRST STRIKE | Regelbuch S. 150 (visuell geprüft); Errata S. 9 | Vollständig (siehe Vorschlag); DB-Text nur Teilregel | A |
| 58 | OFFICER | Regelbuch S. 153 | "A Hero that is an Officer may perform Officer Special Actions (pages 157, 158)"; Errata S. 10: Held darf nur drei Arten von Radio nutzen | A |
| 50 | MECHANIC | Regelbuch S. 153 | "May be assigned a Makeshift Repair Special Action (p. 159). May not perform it while Passenger or Pilot and may not target itself." | A |
| 27 | ENGINEER VEHICLE | Regelbuch S. 150 | "Has special equipment, such as a Dozer Blade or Pincer, that allows it to perform specific Engineering Special Actions (p. 145)." (Nur Verweis – S. 145 siehe Cutting/Grapple Weapons) | A |
| 7 | ARTILLERY OBSERVER | Regelbuch S. 147; Errata S. 6 | DB-Fulltext entspricht weitgehend Regelbuch; Errata: gültig nur solange die Miniatur mit dem Funkgerät im Spiel ist | A |
| 45 | LASER WEAPONS | Regelbuch S. 141; Errata S. 7 | DB-Text entspricht Errata (Re-Roll nur beim ersten Wurf); es fehlt die Grundregel (für jeden Treffer ein weiterer Würfel, der auf [BLOC] zusätzlich trifft, bis ein Fehlwurf fällt). Treffersymbole der Zusatzwürfel im OCR nicht lesbar → visuell prüfen | A |
| 31 | FLAME BURST | Errata S. 7 | Wortlaut vorhanden: Gruppen-Fireball, Suppression-Token (entfernt Under Fire), keine Infantry/Cover Saves; Blast-Template bzw. 1 Zielfeld im Grid | A |
| – | AIRCRAFT (fehlt in DB) | Regelbuch S. 147 + Errata S. 3 | vorhanden – siehe `05-missing-rules.md` | A |
| – | SPY (fehlt in DB als Regel; Aktion #26) | Regelbuch S. 154; Errata S. 8 | Heldenversion (2016) vs. Errata-Version (2019, für alle Units): **Widerspruch zwischen Editionen**; Errata ersetzt | A |
| – | LIMITED-AMMO | Regelbuch S. 141 | vorhanden | A |
| – | SMOKESCREEN | Regelbuch S. 139; Errata S. 4 (2×2 Felder) | vorhanden (Aktion #28) | A |
| – | UNDER-BARREL WEAPONS | nicht in Regelbuch/Errata gefunden | **unbestätigt** | D |

### Weitere im Regelbuch geprüfte Regeln (Auswahl, bestätigt)
Take Aim (S. 156: "Hits on [?] as well as [?] when making a **Sustained Attack** with Ranged weapons; not shared with joined Unit"), Expert–Weapon (S. 150: [BLOC] as well as [TARGET]), Fighting Spirit (S. 150: once per game, [BLOC] as well as [TARGET]), Steel Guard (S. 155: Cover Save nie, Infantry Save auf [SHIELD] as well as [BLOC], Damage Resilient), Wire-Guided/Volley/Grenade/Tesla-Waffen (S. 144/145), Defensive Tactics (S. 150), Follow Me (S. 150).

## 5. Statistik

Gezählt wird nach den Tabellenzeilen in Abschnitt 4 (eine Zeile kann mehrere Regel-IDs umfassen).

| Kategorie | Zeilen |
|---|---|
| Durch Regelbuch/Errata (A) bestätigt | 20 (u. a. Pilot, Passengers, Nothin's Easy, Superhumans, ARF, Airborne, Air Assault, Sniper, Grapple, Charge, First Strike, Officer, Mechanic, Engineer Vehicle, Artillery Observer, Laser, Flame Burst, Aircraft, Limited-Ammo, Smokescreen) |
| Durch offizielle Kartentexte (B) bestätigt | 11 (Iron Joe, Crazy Jimmy, Ace Gunner, Quick Recovery, Radar, Stealth, Mechanic Crew, Combat Medic, Possessed, Rocket Pack, Sibling) |
| Widersprüche DB ↔ offizielle Quellen | 2 sicher (ARF-Zusatz, SUPERHUMANS-Zusatz); weitere Textlücken siehe Tabelle |
| Widersprüche zwischen Quellen | Wire Guided (Kartenauflagen), SPY (2016 vs. 2019), Reaktivangriff-Reichweite (Errata 2019: Range 4) |
| Weiterhin unbestätigt (Dust) | UNDER-BARREL WEAPONS |

## 6. Nicht belegbare Regeln (andere Spielsysteme / Hausregeln)

Die folgenden Regeln stammen aus Systemen **ohne Dust-Quelle** (Warhammer 40k, Star Wars, Dune). Die Suche in Dust-1947-Quellen lieferte **keine** Entsprechung; **nicht verwechseln** mit Dust-Regeln gleichen Namens:

| ID | Name | System | Befund |
|---|---|---|---|
| 2147483757 | Head Shot | Star Wars (Cad Bane) | keine Dust-Quelle, keine Entsprechung in den Dust-Karten (783 Karten durchsucht); vermutlich projektspezifische Hausregel → **unbestätigt (D)** |
| 2147483791 | REPULSOR | Star Wars | keine Dust-Quelle → **unbestätigt** |
| 2147483798 | VEHICLE SQUADRON | Warhammer/Star Wars | keine Dust-Quelle → Hausregel |
| 2147483802 / 803 | Teleport / Mastery | Warhammer 40k (Psyker) | keine Dust-Quelle → Hausregel (Bezug: Dust-Psyker-Aktionen 1–3 in DB) |
| 2147483804 / 805 | Flyover / Flyover: Grenade | Warhammer 40k | keine Dust-Quelle → Hausregel |
| 2147483800 | Deadly | Warhammer 40k | keine Dust-Quelle → Hausregel |
| 85 | Psyker | Warhammer 40k | keine Dust-Quelle; "Psyker" der Mythos ist ein anderes Konzept |
| 2147483754 (Obi-Wan Kenobi, Sys 3) | Get Moving You… | Star Wars | **Zweckentfremdung** einer Dust-Regel auf eine Star-Wars-Einheit (Zuordnung `unit_rules`), Konsistenz mit Dust nicht belegt |

Hinweis: Die Zuordnung der Dust-Regeln (RAID, Get Moving You…, Quick Recovery u. a.) zu Warhammer-/Star-Wars-Einheiten (z. B. *Attack Bike*, *Bike Squad*, *BARC Speeder*, *Obi-Wan*) ist ein **Projektspezifikum** und durch keine Dust-Quelle gedeckt. Siehe `06-dependencies.md`.

## 7. Offene Fragen

1. ADVANCED REACTIVE FIRE: Regelbuch (2016) lässt Joined Units zu, Errata (2019) begrenzt nur auf **1** Reaktivangriff pro Aktivierung. Soll die DB-Klausel "Does not apply to units joined" **entfallen**? (Empfehlung: ja.)
2. SUPERHUMANS: Soll der unbelegte Zusatz "but not at the same time" gestrichen werden? (Empfehlung: ja.)
3. Reaktivangriff-Reichweite: Errata 2019 nennt **Range 4** für normale Reaktivangriffe; ADVANCED REACTIVE FIRE nennt im Regelbuch **Range 6**. Ob die Errata ARF überschreibt, ist nicht belegt → offen lassen.
4. Wire Guided: Welche Kartenauflage soll maßgeblich sein? (Empfehlung: Regelbuch-Fassung.)
5. Symbolwürfel mit OCR-Lücken (Air Assault-Schadenswürfel, Airborne zweite Aktion): vor Übernahme visuell am PDF prüfen.
