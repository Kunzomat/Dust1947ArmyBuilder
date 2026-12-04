# Analyse: Aeldari Night Spinner (units.id 772) – Waffenwerte und 10 AP

Stand: 2026-11-12 · Art: reine Analyse (nur SELECT/SHOW, keine Code-/DB-Änderung, kein Commit)

Gliederung pro Abschnitt: **Fakten** (nachgewiesen, mit Quelle/Query), **Annahmen**, **Balance-Einschätzung**.

---

## 1. Zusammenfassung

- **Fakt:** Die Doomweaver-Werte des Auftraggebers sind in der DB exakt so hinterlegt (weapon 588, `weapon_stats` 4597–4607): Infanterie L1–4 `***`/1, Fahrzeuge L1–7 `10/5/3/2/1/1/1`, jeweils Damage 1.
- **Fakt:** Die 10 AP sind **kein Handwert, sondern exakt das Ergebnis der Formel** in `backend/unit_rating.php` (`compute_theoretical_points_components`, Scale 0,25). Ich habe die Formel nachgebaut: Night Spinner → raw 40,84 × 0,25 = 10,2 → **10**. Von 136 Einheiten des game_system 2 stimmen 118 exakt mit der Formel überein.
- **Fakt (Kernproblem):** Die Formel kennt nur `*` (= 5 Würfel) und `#` (= 3 Schaden). `**` und `***` werden über `(float)"***"` zu **0 Würfeln**. Die gesamte Infanterie-Feuerkraft des Doomweavers (`***` = die stärkste Eigenschaft der Waffe) geht daher mit **0** in den Preis ein. Nur die Fahrzeugzeilen (Ø 3,29 Würfel) zählen.
- **Fakt:** Rechnet man `***` nach der Projektkonvention (`*` = 5 ≙ ca. 5 Modelle, also `***` = 15), ergibt dieselbe Formel **15 AP**.
- **Annahme (gut begründet, aber nicht als Regeltext belegt):** `***` = 3 Würfel pro Zielmodell. Belegt ist nur: offizielle Blast-Regel „1 Würfel pro Miniatur der Zieleinheit“ + das Frontend rendert `***` als Doppel-Blast + Blast (3 Blast-Symbole). Eine Regeldefinition von `**`/`***` steht weder in der DB noch in den Repo-Docs/PDFs.
- **Balance-Einschätzung:** 10 AP sind für diese Feuerkraft zu niedrig. Vorschlag: **15 AP** (Spanne 14–16). Zusätzlich zwei Datenauffälligkeiten (Passengers 11, Reichweite „4-12“ wird als 4 gewertet).

---

## 2. Datengrundlage

**Fakten (Quelle: Live-DB `dust1947`, Pod `mysql`, nur SELECT/SHOW; Repo-Dateien):**

| Quelle | Inhalt |
|---|---|
| Tabellen `units`, `unit_weapons`, `weapons`, `weapon_stats`, `weapon_rules`, `unit_rules`, `rules` | Einheiten-/Waffendaten (Anhang A) |
| `backend/unit_rating.php`, `unit_points.php`, `admin_api.php` (calculate_points) | Punkteformel |
| `dust1947-frontend/src/components/CardFront.js` (`renderStatSymbols`) | Darstellung von `*`/`**`/`#` |
| `backend/database/migration_weapon_stats_widen_dice_damage.sql` | Spalte wegen `***` verbreitert |
| `cards/Dust1947/Rules & Platoons/Dust 1947 Errata & FAQ.pdf`, `Dust1947_v1.1 (1).pdf` (per `pdftotext`) | Offizielle Blast-/Artillery-Regeln |
| `git log -S` | siehe Abschnitt 7 |

- `units` 772: Night Spinner, faction_id 2 (Aeldari), game_system_id 2 (Warhammer 40k), points 10, points_override NULL, speed 3, march_speed 6, type V, level 4, health 4, is_unique 0, notes leer, Bild `AD_SP_BRL.png`.
- Unit-Regeln (`unit_rules`): **FLYING** (bonus_factor 4), **PASSENGERS** (note „11“, bonus_factor 2).
- Waffen (`unit_weapons`):
  1. Twin Shuriken Catapult (weapon 106), Reichweite 4, Anzahl 1, Arc **F**, keine Waffenregel. Stats: V1 3/1, V2 1/1; I1 6/1, I2 5/1, I3 3/1, I4 2/1.
  2. **Doomweaver** (weapon 588), Reichweite **4-12**, Anzahl 1, Arc **T** (Turret), disposable 0, Waffenregel **Artillery** (rules.id 2147483751, bonus_factor 6): „Can fire under control of an Artillery Observer. Ignores infantry save.“
- Der Doomweaver hat **keine** Ammo-/One-Shot-/Reload-/Salvo-Beschränkung (disposable 0, nur Artillery). Mindestreichweite 4 ergibt sich aus dem Format „4-12“ (gleiches Format wie Mortar/Earthshaker).
- Keine Felder für Edition/Quelle/Zeitstempel in `units`, `weapons`, `weapon_stats` (nur `rules.created_at`).

**Annahmen:** „Artillery“-Regeltext stammt von der DB (Quelle `rules`), ob die Waffe tatsächlich Indirect-Fire-Regeln mit Observer nutzt, ist Spielentscheidung.

---

## 3. Bedeutung von `*`, `**`, `***`

**Fakten:**
- Offizielle Regel (Dust1947_v1.1 PDF, Schnellreferenz): „*Blast (symbol): Roll 1 die for each miniature in the target unit.* – Erscheint das Symbol links vom Slash, ist es eine Blast-Waffe und trifft alle Bodeneinheiten im selben Feld.“ (Errata/FAQ: „Blast Weapons … affects all Ground Units on the same square, roll separately for each Unit“). Das Blast-Symbol ist in der DB als `*` gespeichert.
- DB-Regeltexte (`rules`): keine Definition für `**`/`***` (Suche nach `**`, „dice“, „per model“, „blast“ in `rules.full_text` ohne passenden Treffer; `FLAME BURST`/`FLAME` beschreiben nur Flächen-/Suppression-Effekt).
- Frontend `CardFront.js` `renderStatSymbols`: tokenisiert `**` vor `*`; `*` → ein Blast-Icon, `**` → „double blast“-Icon, `#` → Totenkopf. `***` wird als `**` + `*` gerendert = **drei Blast-Symbole**. Kommentar im Code bestätigt die Zuordnung.
- Backend `unit_rating.php`: `*` = 5 Würfel (Kommentar „`*` = 5 Würfel“), `#` = 3 Schaden. `**`/`***` nicht behandelt (→ 0).
- Verbreitung (Query A1): `*` 417 Zeilen/66 Waffen, `**` 163/26, `***` nur **8 Zeilen/2 Waffen** (Doomweaver und Chem Cannon, wpn 574, Reichweite 3, Infanterie `***`/`#`).
- `migration_weapon_stats_widen_dice_damage.sql`: Spalte wurde auf VARCHAR(16) verbreitert, weil „`***` (3 chars) failed“ – die Notation wurde also bewusst für diese Waffe eingeführt.

**Annahmen:** `*` = 1, `**` = 2, `***` = 3 Würfel pro Zielmodell (Blast-Multiplikator). Passt zu Rendering und zur offiziellen Blast-Regel, ist aber **nicht ausdrücklich dokumentiert**. Gegen Fahrzeuge (1 Miniatur) liefert ein Blast-Symbol 1 Würfel (Earthshaker: V `*`).

**Balance-Einschätzung:** Die Lesart des Auftraggebers (1 Modell = 3, 5 = 15, 10 = 30) ist plausibel und konsistent; sie sollte als Regeltext in `rules`/Doku nachgetragen werden.

---

## 4. Feuerkraft des Doomweavers (Würfelzahlen, Damage je 1)

**Fakten (aus `weapon_stats`):** Trefferwahrscheinlichkeit pro Würfel ist **aus den vorhandenen Daten/Regeltexten nicht ableitbar** (Würfelsymbole in den PDFs nicht extrahierbar, Backend rechnet nur mit Würfelanzahl × Damage). Daher werden Würfelzahlen angegeben; Erwartungstreffer nur als Illustration unter der **Annahme p = 1/3** pro Würfel (Platzhalter, nicht belegt). Verhältnisse zwischen den Waffen sind von p unabhängig. Infanterie-Rettungswürfe/Deckung sind nicht eingerechnet (Artillery-Text: „Ignores infantry save“).

### 4.1 Gegen Infanterie (Level 1–4 identisch, `***`/1)

| Zielgröße (Modelle) | Doomweaver (3/Modell) | Würfel gesamt = max. Schaden | Erwartete Treffer (p=⅓, Annahme) |
|---|---|---|---|
| 1 | 3 | 3 | 1,0 |
| 3 | 9 | 9 | 3,0 |
| 5 | 15 | 15 | 5,0 |
| 10 | 30 | 30 | 10,0 |

Ob die Treffer bei Level 1–4 gleich viele Würfel bedeuten: ja, laut DB gilt `***` für alle vier Level (Rüstung wirkt dann nur über den Rettungswurf des Ziels).

Vergleichswaffen gegen Infanterie (Würfel, Quelle `weapon_stats`):

| Waffe (Einheit, AP) | 1 Mod. | 3 | 5 | 10 | Anmerkung |
|---|---|---|---|---|---|
| **Doomweaver** (Night Spinner, 10) | 3 | 9 | 15 | 30 | `***`, R 4-12, Turret |
| Earthshaker (Basilisk, 17) | 2 | 6 | 10 | 20 | `**`, R 4-18, Arc F |
| Aeldari Missile Launcher (War Walker, 8) | 2 | 6 | 10 | 20 | `**`, R 12, Arc F |
| Hydra Quad Autocannon (21) | 2 | 6 | 10 | 20 | `**`, R 14, F |
| Aeldari Flamer / Flamer (Wraithlord Flamer, 24) | 1 | 3 | 5 | 10 | `*`, R 1 |
| Firestorm Scatter Laser (19) | L1/L2/L3/L4: 15/13/10/8 | – | – | – | **feste** Würfel, R 14, Arc F |
| Falcon Shuriken Cannon (18) | 9/9/7/5 | – | – | – | feste Würfel, R 8 |
| Twin Shuriken Catapult | 6/5/3/2 | – | – | – | feste Würfel, R 4 |

→ Der Doomweaver ist gegen **kleine** Einheiten (1–3 Modelle) schwächer oder gleich stark wie ein Firestorm; ab ca. **5 Modellen** (15 Würfel) erreicht er dessen L1-Wert und übertrifft ihn gegen Level 3–4 (10/8); bei **10 Modellen** (30) liefert er das Zwei- bis Vierfache des Firestorms. Er ist die stärkste Anti-Infanterie-Waffe pro Modell in der gesamten Datenbank (Chem Cannon ist die einzige weitere `***`-Waffe, R 3).

### 4.2 Gegen Fahrzeuge (Level 1–7), Damage 1

| Fahrzeug-Level | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Doomweaver Würfel | 10 | 5 | 3 | 2 | 1 | 1 | 1 |
| Max. Schaden | 10 | 5 | 3 | 2 | 1 | 1 | 1 |
| Erw. Treffer (p=⅓, Annahme) | 3,3 | 1,7 | 1,0 | 0,7 | 0,3 | 0,3 | 0,3 |
| Zum Vergleich: Bright Lance (Würfel/Dmg) | 8/2 | 7/2 | 6/2 | 5/2 | 4/2 | 3/1 | 2/1 |
| Pulse Laser (Falcon) | 10/1 | 10/1 | 10/1 | 10/1 | 10/1 | 10/1 | 10/1 |
| Firestorm Scatter Laser | 20/1 | 15/1 | 12/1 | 10/1 | 8/1 | 6/1 | 3/1 |
| Earthshaker (Basilisk) | 1/# | 1/3 | 1/3 | 1/2 | 1/2 | 1/1 | 1/1 |

Fakt: Doomweaver ist gegen Fahrzeuge Level 1–2 brauchbar (Rüstung 1: 10 Würfel), ab Level 4 schwach (≤2 Würfel), ab Level 5 nur 1 Würfel.

**Balance-Einschätzung:** Das Fahrzeugprofil ist unauffällig/zurückhaltend (Ø 3,3 Würfel × Damage 1). Die Stärke der Waffe liegt eindeutig gegen Infanterie.

---

## 5. Punktekostenvergleich (Aeldari-Fahrzeuge, Query A4/A5)

| id | Einheit | AP | HP | Lvl | Speed/March | Hauptwaffen (Arc) | Regeln |
|---|---|---|---|---|---|---|---|
| 771 | War Walkers (Aeld. Missile Launcher) | 8 | 6 | 3 | 3/5 | Aeldari Missile Launcher R12 (F), `**` | Passengers 12 |
| **772** | **Night Spinner** | **10** | **4** | **4** | 3/6 | **Doomweaver R4-12 (T)** `***`, Twin Shuriken Cat. (F) | Flying, Passengers 11, Artillery |
| 767 | War Walkers (Shuriken Cannon) | 11 | 6 | 3 | 3/5 | Shuriken Cannon | Passengers 12 |
| 770 | War Walkers (Starcannon) | 14 | 6 | 3 | 3/5 | – | – |
| 120/674 | Wave Serpent | 16 | 6 | 4 | 3/6 | Twin Bright Lance R12 (T) + Twin Shuriken Cat. | Flying, Passengers 11 |
| 768/769 | War Walkers (Bright Lance/Scatter Laser) | 16 | 6 | 3 | 3/5 | – | – |
| 677 | Falcon (Shuriken Cannon) | 18 | 4 | 4 | 3/6 | Pulse Laser R16 (T) + Shuriken Cannon R8 (T) + Twin Shuriken Cat. | Flying, Passengers 11 |
| **773** | **Firestorm** | **19** | 4 | 4 | 3/6 | Firestorm Scatter Laser R14 (F) 20/15/12/10/8/6/3 vs V, 15/13/10/8 vs I, +Twin Shuriken Cat. | Flying, Passengers 11, Adv. Reactive Fire |
| 765 | Wraithlord | 20 | 6 | 4 | 2/4 | 2× Shuriken Cat. + 2× Bright Lance | – |
| 678 | Falcon (Starcannon) | 20 | 4 | 4 | 3/6 | – | – |
| 675/676 | Falcon (Scatter Laser/Bright Lance) | 21 | 4 | 4 | 3/6 | – | – |
| 766 | Wraithlord (Flamer) | 24 | 6 | 4 | 2/4 | Flamer ×2 + Scatter Laser ×2 | – |

Andere Fraktionen mit ähnlicher Rolle (Blast/Indirect, Query A3), nur Einheiten mit AP > 0 (in game_system 1 sind AP fast überall 0):
- Basilisk (Steel Legion, 17 AP, HP 6, L4, Speed 2/4): Earthshaker `**` R 4-18 (F), Artillery.
- Hydra (21 AP), Hellhound (Inferno Cannon `**`, R 3, 19 AP), Leman Russ Demolisher (`**`, 26 AP).
- Infanterie mit Blast: Dark Reaper (Tempest Launcher, `**`, 8 AP), Mortar-Teams (`*`, 9–12 AP).
- Ø-Preis game_system 2 Fahrzeuge: 17,5 AP (Min 8, Max 34, 37 Einheiten).
- **Fire Prism ist nicht in der DB** (nur Falcon, Firestorm, Wave Serpent, Wraithlord, War Walkers, Night Spinner als Aeldari-Fahrzeuge).

**Fakten:** Night Spinner hat dieselbe Hülle wie Falcon/Firestorm (HP 4, L4, 3/6, Flying), kostet aber 10 gegenüber 18–21. Der günstigere Preis entsteht ausschließlich durch die Formel-Lücke (Abschnitt 6).
**Balance-Einschätzung:** Night Spinner ist der günstigste Flyer mit Level 4, 8–11 AP billiger als die Konkurrenz, hat aber mit dem Doomweaver gegen Infanterie mit ≥5 Modellen mehr Feuerkraft als der Firestorm (19 AP).

---

## 6. Wie kommen die 10 AP zustande? (Aufgabe 4 + 8)

**Fakten (Nachweis: Python-Nachbau der PHP-Formel gegen DB; Anhang B):**
- Formel (`unit_rating.php`): Überlebensfähigkeit `HP × 2 × (Level×0,5) × (1 + (speed + march/2)/30)`, Feuerkraft Σ `Anzahl × Ø(dice×damage je Zieltyp, V ×1,1, A ×1,05) × (1 + Range/24) × Arc (F/R/L ×0,75) × Disposable`, plus Σ `bonus_factor` aller Unit- und Waffenregeln; `Punkte = round(raw × 0,25)`. Der Admin-Button im UnitManager („Punkte aktualisieren“, `calculate_points`) schreibt dieses Ergebnis nach `units.points`.
- Night Spinner: Surv 19,2 (4 HP, L4, Mobilität 1,2); Feuerkraft 9,64 (Doomweaver 4,22 + Twin Shuriken 5,43); Sonderregeln 12 (Flying 4 + Passengers 2 + Artillery 6) → raw 40,84 → ×0,25 = 10,21 → **10 AP** (exakter Treffer).
- Die Formel reproduziert den hinterlegten Preis bei 118/136 Einheiten des game_system 2 exakt (Rest meist manuell gesetzt/±1–3, z. B. Warp Spiders Death Weavers 12 statt 10); bei Scale 0,33 trifft keine einzige Einheit → 0,25 wurde verwendet.
- Doomweaver im Rating: Infanterie-Zeilen `***` → `(float)"***"` = 0, Anteil an Feuerkraft nur 4,22 (nur Fahrzeug-Stats, Range 4-12 als 4 gewertet).
- Sensitivität (Query-frei, Skript): `***` = 0 → 10 AP · 5 → 12 · 10 → 13 · **15 → 15** · 30 → 19 AP.
- Keine dokumentierte Balance-Begründung: kein Treffer in Repo (`grep Night Spinner|Doomweaver` leer, auch in Dumps/`backups/`/Seeds/Import-Skripten), kein `notes`-Eintrag, kein Kommentar. `git log -S "Night Spinner"`/`"Doomweaver"`/`"Firestorm"` → keine Commits (Einheit 772/773 sind die jüngsten IDs und wurden nach den letzten Dumps live in der DB angelegt).

**Annahmen:** Die 10 AP wurden mit dem Admin-Tool aus der Formel übernommen, ohne zu bemerken, dass `***` mit 0 bewertet wird.

**Balance-Einschätzung:** Es gibt **keine nachvollziehbare Balance-Begründung** für 10 AP außer „Formelergebnis“. Die Formel ist im vorliegenden Fall systematisch fehlerhaft, weil sie die Hauptstärke der Waffe nicht sieht.

---

## 7. Regelversionen / Mischung von Quellen? (Aufgabe 7)

**Fakten:**
- Keine Edition-/Quelle-/created-/updated-Felder bei `units`, `weapons`, `weapon_stats`. `rules.created_at` existiert, ist aber für Waffen/Einheiten nicht nutzbar.
- ID-Reihenfolge: Doomweaver = weapons.id 588 (höchste; AUTO_INCREMENT 589), Stats 4597–4607 (höchste, AUTO_INCREMENT 4608), Night Spinner 772, Firestorm 773 (höchste). Aeldari Missile Launcher (586), Firestorm Scatter Laser (587), Doomweaver (588) wurden im Block angelegt → gleiche Eingabe-Session, kein Hinweis auf unterschiedliche Quelle.
- Die Dokumente im Repo: Rulebook v1.1 (08.10.2026), Errata & FAQ (29.10.2026). Night Spinner wird darin nicht erwähnt (die Aeldari-Einheiten sind 40k-Crossover-Inhalte, game_system 2 – vermutlich Eigenbau).
- Punkte und Waffen sind konsistent mit **einer** Formelversion (Scale 0,25, Level-1-Rabatt, /30-Mobilität); die Formel ist im Code mehrfach geändert (Kommentare „vorher 1.0 → jetzt 40 % Rabatt“, „NEU:“) – das beeinflusst ältere vs. neuere Preise, aber nicht die DB-Daten selbst.

**Annahmen:** Hinweise auf unterschiedliche Regelversionen gibt es für diese Einheit nicht; falls die Werte aus einem Fremdregelwerk (z. B. 40k-Datasheet) umgerechnet wurden, ist die Quelle nirgendwo festgehalten.

---

## 8. Mögliche Datenfehler / Balanceprobleme

**Fakten:**
1. **Formel-Lücke `**`/`***`:** 0 Würfel. Betroffen laut Query/Skript (Preis aktuell → mit `**`=10, `***`=15): Night Spinner 10 → 15, War Walker Aeldari ML 8 → 14, Dark Reaper Tempest 8 → 12, Basilisk 17 → 19, Hellhound 19 → 21, Hydra 21 → 24, Demolisher 26 → 30, Valkyrie 17 → 19, Nikita/Nadya (SSU/Merc.) deutlich höher. Warp Spiders (Death Weavers) wurden bereits manuell auf 12 gesetzt.
2. **PASSENGERS(11) am Night Spinner:** Falcon, Firestorm, Wave Serpent und Night Spinner haben identisch „FLYING + PASSENGERS(11)“ – sieht wie kopierte Vorlage (Wave Serpent) aus. Night Spinner (und Firestorm) transportieren in der Vorlage normalerweise keine Passagiere. *Annahme:* Fremdwissen zum Tabletop, nicht im Repo belegt. Wirkung: +2 bonus_factor ≈ +0,5 AP.
3. **Range „4-12“:** `(float)"4-12"` ergibt 4 → Reichweitenfaktor 1,17 statt ≈1,5; gilt auch für Basilisk/Mortare (Unterbewertung von Artillerie).
4. **Doppelte Waffenzeilen** bei anderen Einheiten (War Walkers ML/Bright Lance, Wraithlord: dieselbe Waffe zweimal mit gleichem Arc F): vermutlich zwei `unit_weapons`-Einträge für zwei Waffenmodelle (bewusst), nicht weiter geprüft; für den Night Spinner irrelevant (Waffen je einmal).
5. **`unit_points.php` selektiert `u.models`**, die Spalte existiert im aktuellen `units`-Schema nicht (SHOW CREATE TABLE). Der Endpunkt würde fehlschlagen (nicht getestet); `admin_api.php` fällt auf models=1 zurück.
6. Armor/Level: Night Spinner Level 4/HP 4 passt zu Falcon/Firestorm; unauffällig.

**Balance-Einschätzung:**
- Doomweaver gegen große Infanterieeinheiten (10 Modelle = 30 Würfel, Artillery ignoriert Infanterie-Save) ist die stärkste Waffe der DB gegen Infanterie. Für 10 AP plus 4 HP/Level 4, Flyer, Turret-Arc und Reichweite 12 ist das Preis-Leistungs-Verhältnis zu gut.
- Gegenargumente (Entlastung): Mindestreichweite 4, geringe Wirkung gegen Fahrzeuge ab Level 3, nur 4 HP, Schaden 1; gegen Einzelmodelle nur 3 Würfel. Außerdem könnte „Artillery“ im Spiel Observer-Bedingungen verlangen (bonus_factor 6 bewertet das schon).

---

## 9. Empfehlung

**Balance-Einschätzung / Vorschlag (nicht umgesetzt):**
- Punkte des Night Spinner von **10 auf 15 AP** anheben (Spanne 14–16). Begründung: dieselbe Formel mit der projektinternen Konvention (`*`=5 Würfel ≙ 5 Modelle, `***`=15) ergibt 15; Korrektur der Range-Berechnung (+~1,5 AP) und Entfernen von Passengers(11) (−~0,5 AP) heben sich fast auf (netto ~15–16). Damit liegt er weiter unter Falcon/Firestorm (18–21), was wegen Mindestreichweite und schwacher Fahrzeug-Wirkung vertretbar ist.
- Vorher Auftraggeber bestätigen: (a) `***` = 3 Würfel/Modell; (b) Night Spinner transportiert keine Passagiere (dann Unit-Regel PASSENGERS entfernen); (c) Doomweaver braucht Artillery Observer?
- Systemisch (Dust-Dev-Aufgabe, wenn gewünscht): `unit_rating.php` um `**` (=10) und `***` (=15) erweitern bzw. `n × 5` aus der Anzahl der Sterne ableiten; Range-Parsing für Bereiche („4-12“ → Maximalwert) korrigieren. Danach die betroffenen Einheiten (Abschnitt 8, Punkt 1) neu bewerten. Dazu Regeltext für `**`/`***` in Doku/`rules` ergänzen.
- Keine Preisänderung ohne Freigabe; DB-Updates ausschließlich durch Dust-Ops/Auftraggeber.

---

## Anhang A – verwendete SQL-Abfragen (nur SELECT/SHOW)

```sql
-- A0 Schema
SHOW CREATE TABLE units\G  -- ebenso weapons, weapon_stats, unit_weapons, weapon_rules, unit_rules, rules
-- A1 Nicht-numerische Dice-Werte
SELECT dice,COUNT(*),COUNT(DISTINCT weapon_id) FROM weapon_stats WHERE dice NOT REGEXP '^[0-9]+$' GROUP BY dice;
-- A2 Night Spinner
SELECT * FROM units WHERE id=772;
SELECT uw.*,w.* FROM unit_weapons uw JOIN weapons w ON w.id=uw.weapon_id WHERE uw.unit_id=772;
SELECT ws.* FROM weapon_stats ws JOIN unit_weapons uw ON uw.weapon_id=ws.weapon_id WHERE uw.unit_id=772;
SELECT r.* FROM weapon_rules wr JOIN rules r ON r.id=wr.rule_id JOIN unit_weapons uw ON uw.weapon_id=wr.weapon_id WHERE uw.unit_id=772;
SELECT ur.*,r.* FROM unit_rules ur JOIN rules r ON r.id=ur.unit_rule_id WHERE ur.unit_id=772;
-- A3 Waffen mit Blast-/Stern-Würfeln inkl. Stats und Regeln
SELECT w.id,w.name,w.`range`,(SELECT GROUP_CONCAT(CONCAT(target_type,target_level,':',dice,'/',damage)) FROM weapon_stats WHERE weapon_id=w.id) FROM weapons w WHERE w.id IN (SELECT weapon_id FROM weapon_stats WHERE dice LIKE '*%');
-- A4 Aeldari-Fahrzeuge
SELECT id,name,points,points_override,speed,march_speed,type,level,health,is_unique FROM units WHERE faction_id=2 AND type<>'I' ORDER BY type,points;
-- A5 Waffen/Regeln der Vergleichsfahrzeuge (771,773,677,674,765,766,768) per unit_weapons/weapon_stats/weapon_rules; unit_rules für Aeldari-Fahrzeuge
-- A6 Ø-Preis nach game_system
SELECT game_system_id,type,COUNT(*),MIN(points),ROUND(AVG(points),1),MAX(points) FROM units WHERE type='V' GROUP BY game_system_id,type;
-- A7 Provenienz
SELECT MAX(id),COUNT(*) FROM units; SELECT id,name,created_at FROM rules ORDER BY created_at DESC LIMIT 8;
```

## Anhang B – Formel-Nachbau (read-only)

Temporäres Skript `%TEMP%\rating_check.py` (außerhalb des Repos) liest units/unit_weapons/weapons/weapon_stats/rules via SELECT und implementiert `compute_theoretical_points_components` (inkl. PHP-Cast-Verhalten `(float)"***"=0`, `(float)"4-12"=4`). Ergebnisse siehe Abschnitt 6/8. Vorlagen: `backend/unit_rating.php`, `backend/admin_api.php` (calculate_points, ohne `system` → Scale 0,25).

Git (read-only): `git log -S "Night Spinner"`, `-S "Doomweaver"`, `-S "Firestorm"` → keine Treffer.
