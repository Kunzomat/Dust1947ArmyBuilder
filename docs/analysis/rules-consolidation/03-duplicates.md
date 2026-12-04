# 03 – Duplikate

Methodik: normalisierte Namen (Groß/Klein, Satzzeichen), normalisierte Texte, Ähnlichkeit (difflib ≥ 0.75), manuelle Prüfung gegen PDF. **Gleiche Namen im strengen Sinn (exakt identisch) gibt es nicht** – `rules.name` hat zwar keinen UNIQUE-Constraint, aber kein Namenspaar ist byte-identisch. Daher: **Typ A = identischer Text bei gleichem Systemkontext**, hier 0 echte; textgleiche Paare sind unten gelistet und unter B/D eingeordnet.

Legende: A exakt, B inhaltlich, C Schreibvariante, D teilweise überlappend. Systemübergreifende Fälle werden **nicht** zur Zusammenführung empfohlen.

## Typ C – Schreibvarianten / Typ B – inhaltliche Duplikate (gleiches System oder NULL)

### RAID  (B+C)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 2147483740 | RAID | Dust 1947 | 9 | 4 |
| 2147483797 | Raid | NULL (übergreifend) | 6 | 0 |
- **Unterschied:** Gleiche Wirkung („can't“ vs. „cannot“, Groß-/Kleinschreibung). #2147483740 gs=1 (9 Einh.), #2147483797 gs=NULL (6 Einh.). In `actions` existiert zusätzlich RAID (id 37). PDF S. 4–5 erwähnt Raid nur, ohne Definition.
- **Empfehlung:** Kanonisch #2147483740 (mehr Verwendungen) oder #2147483797 (gs=NULL, da sie in mehreren Systemen genutzt wird → Systemprüfung nötig). Zusammenführung erst nach Systemklärung.
- **Risiko:** mittel (bonus_factor prüfen)

### NOTHIN'S EASY  (C+B)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 57 | NOTHIN???S EASY | NULL (übergreifend) | 0 | 0 |
| 2147483760 | Nothin's Easy | Dust 1947 | 2 | 1 |
- **Unterschied:** #57 hat kaputten Namen („NOTHIN???S EASY“) und PDF-konformen Text, ist unbenutzt. #2147483760 ist in Verwendung (2 Einh., 1 Waffe), Text abweichend.
- **Empfehlung:** Kanonisch #2147483760 (Verwendung) nach Textabgleich mit PDF S. 7; #57 nach Referenzprüfung löschbar oder Text/Name übernehmen.
- **Risiko:** niedrig

### SUPERHUMANS  (B+C)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 73 | SUPERHUMANS | NULL (übergreifend) | 1 | 0 |
| 2147483787 | Super Human | Dust 1947 | 2 | 2 |
- **Unterschied:** Gleicher Inhalt (Ähnlichkeit 0.94); #73 enthält `[Symbol]`-Platzhalter (nicht renderbar), beide lassen „no under-fire/suppression tokens“ aus (PDF S. 7 prüfen).
- **Empfehlung:** Kanonisch #2147483787 (2 Einh./2 Waffen), Text laut PDF korrigieren. #73 (1 Einheit General Grievous, Star Wars) auf kanonische Regel umhängen – System beachten.
- **Risiko:** mittel

### SPORES  (B+C)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 70 | SPORES (FUNGI FROM YUGGOTH) | NULL (übergreifend) | 0 | 0 |
| 2147483742 | SPORES | Dust 1947 | 0 | 2 |
- **Unterschied:** Gleicher Inhalt; #70 unbenutzt (PDF-Name komplett).
- **Empfehlung:** Kanonisch #2147483742 (2 Waffen). #70 löschbar (unbenutzt).
- **Risiko:** niedrig

### HALF-TRACKED  (B+C)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 38 | HALF-TRACKED MOVE | NULL (übergreifend) | 0 | 0 |
| 2147483756 | Half-Tracked | Dust 1947 | 3 | 1 |
- **Unterschied:** #38 „HALF-TRACKED MOVE“ unbenutzt; #2147483756 „Half-Tracked“ in 3 Einheiten. PDF-Name: HALF-TRACKED (S. 6/7).
- **Empfehlung:** Kanonisch #2147483756 (ggf. in „HALF-TRACKED“ umbenennen). #38 löschbar.
- **Risiko:** niedrig

### TRAILBLAZER  (C)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 77 | TRAILBLAZER | NULL (übergreifend) | 0 | 0 |
| 2147483788 | Trail Blazer | Dust 1947 | 2 | 4 |
- **Unterschied:** Nur Schreibweise (Trailblazer / Trail Blazer). #77 unbenutzt.
- **Empfehlung:** Kanonisch #2147483788; Name auf PDF-Schreibweise „TRAILBLAZER“. #77 löschbar.
- **Risiko:** niedrig

### PHASER  (B)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 82 | PHASER WEAPONS | NULL (übergreifend) | 0 | 5 |
| 2147483764 | Phaser | Dust 1947 | 0 | 15 |
- **Unterschied:** #82 „PHASER WEAPONS“ = exakter PDF-Text (S. 10), #2147483764 „Phaser“ gleiche Wirkung, aber ohne short_text. 5 bzw. 17 Waffen.
- **Empfehlung:** Kanonisch #82 (PDF-Text) oder #2147483764 (mehr Verwendungen): Text von #82 übernehmen, dann Waffen zusammenführen. Doppelzuordnungen beachten.
- **Risiko:** mittel (22 Waffenzuordnungen)

### LARGE / HUGE VEHICLE  (C+B)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 80 | LARGE VEHICLES | NULL (übergreifend) | 0 | 0 |
| 2147483734 | LARGE VEHICLE | Dust 1947 | 21 | 17 |
| 81 | HUGE VEHICLES | NULL (übergreifend) | 0 | 0 |
| 2147483735 | HUGE VEHICLE | Dust 1947 | 7 | 9 |
- **Unterschied:** #80/#81 (Plural, leer, unbenutzt) vs. #2147483734/…735 (Singular, 17/11 Waffenzuordnungen, `short_text`='Large vehicle' → nichtssagend). PDF S. 3: groß = 2 Felder, riesig = 4 Felder.
- **Empfehlung:** Kanonisch #2147483734/#2147483735; Text nach PDF ergänzen. #80/#81 löschbar (leer, unbenutzt).
- **Risiko:** niedrig

### SMALL VEHICLE(S)  (C)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 67 | SMALL VEHICLES | NULL (übergreifend) | 6 | 0 |
| 2147483783 | Small Vehicle | Dust 1947 | 3 | 0 |
- **Unterschied:** Plural/Singular.
- **Empfehlung:** Prüfen, welche in Gebrauch ist, Name auf PDF-Schreibweise SMALL VEHICLES vereinheitlichen.
- **Risiko:** niedrig

### FLYOVER  (A/B)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 2147483804 | Flyover | Warhammer 40k | 0 | 0 |
| 2147483805 | Flyover : Grenade | Warhammer 40k | 0 | 0 |
- **Unterschied:** Identischer Text, beide unbenutzt, beide ohne full_text.
- **Empfehlung:** Eine behalten, andere löschen – Bedeutung „Grenade“ klären (MANUELL PRÜFEN).
- **Risiko:** niedrig

### ARTILLERY (WEAPONS)  (B/D)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 84 | ARTILLERY WEAPONS | NULL (übergreifend) | 0 | 0 |
| 2147483751 | Artillery | Dust 1947 | 0 | 19 |
- **Unterschied:** #84 enthält den (gekürzten, 255 Zeichen) PDF-Text im short_text, unbenutzt. #2147483751 „Artillery“ (27 Waffen) kürzere Fassung.
- **Empfehlung:** Kanonisch #2147483751 mit PDF-Text S. 10 vervollständigt; #84 löschbar.
- **Risiko:** niedrig

### FLAME / FLAME BURST / Deadly  (B/D)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 2147483739 | FLAME | Dust 1947 | 0 | 21 |
| 31 | FLAME BURST | NULL (übergreifend) | 0 | 13 |
| 2147483800 | Deadly | Warhammer 40k | 0 | 2 |
- **Unterschied:** #2147483739 „FLAME“ (Waffenregel, PDF S. 10) und #2147483800 „Deadly“ (Warhammer) haben **identischen Text**. #31 „FLAME BURST“ ist ein **Skill** (PDF S. 6/7), nicht die Waffenregel – anderer Inhalt.
- **Empfehlung:** FLAME und FLAME BURST NICHT zusammenführen. „Deadly“ (gs 2) als System-Variante behalten oder nach Bestätigung auf FLAME mappen.
- **Risiko:** hoch bei Zusammenführung

### LASER  (D)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 45 | LASER WEAPONS | NULL (übergreifend) | 0 | 7 |
| 2147483758 | Laser | Dust 1947 | 0 | 20 |
- **Unterschied:** #45 „LASER WEAPONS“ = nur die Klarstellung aus S. 7; #2147483758 „Laser“ = Haupteffekt S. 10. Zwei verschiedene PDF-Textstellen.
- **Empfehlung:** Nicht blind zusammenführen; Text zu einer vollständigen Regel kombinieren (S. 10 + S. 7).
- **Risiko:** mittel

## Typ D / systemübergreifend (gleicher Text, **nicht** zusammenführen)

### COMMAND SQUAD  (D)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 19 | COMMAND SQUAD | Dust 1947 | 15 | 17 |
| 2147483806 | Command Squad | Warhammer 40k | 4 | 0 |
- **Unterschied:** Ähnlichkeit 0.85; Warhammer-Variante nur Officer+Medic.
- **Empfehlung:** Getrennt lassen.
- **Risiko:** hoch

### ASSAULT SHIELD  (D)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 8 | ASSAULT SHIELD | NULL (übergreifend) | 5 | 5 |
| 2147483809 | Assault Shield | Warhammer 40k | 1 | 0 |
- **Unterschied:** Warhammer-Version mit erweitertem Text.
- **Empfehlung:** Getrennt lassen.
- **Risiko:** hoch

### RED BANNER / Company Banner  (A (textgleich, anderer Name, anderes System))
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 63 | RED BANNER | NULL (übergreifend) | 1 | 0 |
| 2147483808 | Company Banner | Warhammer 40k | 2 | 0 |
- **Unterschied:** Identischer Text, Dust vs. Warhammer.
- **Empfehlung:** Getrennt lassen (Systemgrenze).
- **Risiko:** hoch

### TRACKED / WHEELED / Half-Tracked  (A (textgleich) – aber verschiedene Regeln)
| ID | Name | System | Einh. | Waffen |
|---|---|---|---|---|
| 76 | TRACKED | NULL (übergreifend) | 21 | 15 |
| 78 | WHEELED | Dust 1947 | 13 | 9 |
| 2147483756 | Half-Tracked | Dust 1947 | 3 | 1 |
- **Unterschied:** Identischer PDF-Text („can be affected by type of terrain crossed, see terrain table“). PDF definiert drei eigene Skills. Die Regelwirkung unterscheidet sich über die Geländetabelle.
- **Empfehlung:** Nicht zusammenführen.
- **Risiko:** hoch

## Parametrisierte Familien (nicht zusammenführen ohne Parameterkonzept)

**EXPERT:** generische Regel #29 (PDF EXPERT (WEAPON)) plus 18 waffenspezifische „EXPERT: …“ (#2147483792–94, 807, 810–819). Zwei Textgruppen: Warhammer `[TARGET] as well as [BLOC]` (10 Regeln: 807, 811–819) und Star Wars `[TARGET] as well as [SHIELD]` (792, 793, 794, 810). Das SW-`[SHIELD]` widerspricht dem PDF (dort Stern) → **MANUELL PRÜFEN**. Konsolidierung: Waffenname in `note` statt eigener Regel – erfordert Code-/Datenänderung (note für Waffenregeln existiert nicht).

**PASSENGERS:** #59 (Text mit `#`, 8 Warhammer-Einheiten, note=11 für 8 Zeilen), #2147483741 (2), 743 (18), 761 (12), 762 (3), 763 (6). PDF kennt nur „PASSENGERS (#)“. Mathematik der Varianten: Panzerung 1–2 = 1 Platz, 3–4 = 2 Plätze – PDF-konform.

**Pilot: X** (#2147483765–773, 8 von 9 unbenutzt) und **Sibling: The Dragon/Phoenix** (#781/#782, unbenutzt, ähnlich 0.93). Projektspezifisch, ohne Wirkung.

## Doppelte Zuordnungen in `weapon_rules` (42 Paare)
Dieselbe (Waffe, Regel)-Kombination kommt mehrfach vor (nach der Tabelle ohne UNIQUE-Constraint). Auf der Karte wird dedupliziert (nach Regel-ID), die Punkteberechnung (`unit_rating.php`) prüfen.

| Waffe | Regel | Anzahl |
|---|---|---|
| Heavy Machinegun (#315) | ADVANCED REACTIVE FIRE (#2147483736) | 5 |
| Heavy Machinegun (#316) | MERCENARY (#52) | 5 |
| Dual Laser Gun (#270) | Laser (#2147483758) | 4 |
| Heavy Machinegun (#315) | SMOKE LAUNCHERS (#68) | 4 |
| Heavy Machinegun (#316) | Artillery (#2147483751) | 4 |
| Dual Machinegun (#276) | HELICOPTER (#39) | 3 |
| Dual Rocket Launcher (#289) | Reload (#2147483778) | 3 |
| Heavy Machinegun (#315) | COMMAND VEHICLE (#20) | 3 |
| Heavy Machinegun (#315) | HUGE VEHICLE (#2147483735) | 3 |
| Heavy Machinegun (#315) | Air Alert (#2147483747) | 3 |
| Heavy Machinegun (#315) | Artillery (#2147483751) | 3 |
| Heavy Machinegun (#315) | Passengers (6) (#2147483763) | 3 |
| Heavy Mortar (#329) | Artillery (#2147483751) | 3 |
| Laser Gun (#348) | Laser (#2147483758) | 3 |
| Phaser Gun (#397) | Phaser (#2147483764) | 3 |
| Claws (#238) | CHARGE (#17) | 2 |
| Claws (#238) | FLYING (#33) | 2 |
| Claws (#238) | MYTHOS CREATURE (#55) | 2 |
| Dual Anti-Aircraft Guns (#247) | ADVANCED REACTIVE FIRE (#2147483736) | 2 |
| Dual Anti-Tank Guns (#250) | SMOKE LAUNCHERS (#68) | 2 |
| Dual Machinegun (#276) | PASSENGERS (18) (#2147483743) | 2 |
| Dual Rocket Launcher (#289) | FLAME (#2147483739) | 2 |
| Dual Rocket Launcher (#289) | Airborne (#2147483749) | 2 |
| Dual Rocket Launcher (#289) | GRENADE (#2147483755) | 2 |
| Dual Rocket Launcher (#289) | SCOUT (#2147483780) | 2 |
| Dual Rocket Launcher (#289) | SMOKE LAUNCHERS (#68) | 2 |
| Flamethrower (#300) | FLAME (#2147483739) | 2 |
| Heavy Machinegun (#315) | SCOUT (#2147483780) | 2 |
| Heavy Machinegun (#315) | ARTILLERY OBSERVER (#7) | 2 |
| Heavy Machinegun (#316) | ADVANCED REACTIVE FIRE (#2147483736) | 2 |
| Laser Gun (#348) | Airborne (#2147483749) | 2 |
| Machinegun (#362) | MERCENARY (#52) | 2 |
| Quad Anti-Aircraft Guns (#408) | ADVANCED REACTIVE FIRE (#2147483736) | 2 |
| Quad Anti-Aircraft Guns (#408) | SCOUT (#2147483780) | 2 |
| Recoilless Rifle (#421) | GRENADE (#2147483755) | 2 |
| Recoilless Rifle (#421) | MERCENARY (#52) | 2 |
| Rocket Launcher (#427) | Airborne (#2147483749) | 2 |
| Rocket Launcher (#427) | GRENADE (#2147483755) | 2 |
| Submachine Gun (#443) | Airborne (#2147483749) | 2 |
| Submachine Gun (#443) | Laser (#2147483758) | 2 |
| Submachine Gun (#444) | ADVANCED REACTIVE FIRE (#2147483736) | 2 |
| Submachine Gun (#444) | Artillery (#2147483751) | 2 |