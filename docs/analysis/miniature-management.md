# Architekturentwurf: Miniaturenverwaltung

Status: Entwurf (nur Analyse, keine Implementierung, keine DB-Änderung, kein Commit).

## 0. Verbindliche Vorgaben

1. Drei gleichberechtigte Hauptbereiche: **Army Builder**, **Admin**, **Miniaturenverwaltung**. Letztere ist kein Admin-Untermenü.
2. **Admin** (Stammdaten): Miniaturentypen definieren; Einheiten um eine Zusammensetzung (Miniaturentyp × Stückzahl) erweitern. Die Zusammensetzung beschreibt den Bedarf und ist unabhängig vom Bestand.
3. **Miniaturenverwaltung** (Bestandsdaten): zeigt alle im Admin definierten Typen, pflegt ausschließlich die Bestandsmengen. Typen werden dort weder angelegt, umbenannt noch gelöscht.
4. **Army Builder**: Bedarf der aktuell gewählten Armee gegen den Bestand prüfen. Keine Reservierungen, keine Berücksichtigung anderer gespeicherter Armeen.

## 1. Bestandsaufnahme (wiederverwendbar)

| Thema | Vorhanden | Folgerung |
|---|---|---|
| Schema | `backend/database/schema.sql` + `migration_*.sql`; Tabellen u. a. `game_systems`, `blocs`, `factions`, `units` (`faction_id`, `game_system_id`), `army_units` (`army_id`, `unit_id`, `quantity`) | Neue Migration `migration_miniatures.sql` im gleichen Stil (idempotent, `IF NOT EXISTS`), Ausführung über `migrate.php`/Dust-Ops |
| Spielsystem | Nur an `units` (`game_system_id`), `factions` hat keines; System einer Fraktion ergibt sich über Einheiten/Bloc | Typen erhalten eigene `faction_id`; `game_system_id` wird explizit gespeichert (nullable wie bei `units`), damit Filter einfach bleiben |
| Admin-API | `backend/admin_api.php`, Muster `?action=<entität>.<list\|get\|create\|update\|delete>` | Neue Aktionen `miniature_types.*`, `unit_miniatures.*` im selben Muster |
| Army-API | `army_api.php` (Armeen, Validierung an Zeilen ~497, ~925 via `dust1947_validate_army_composition`) | Bestandsprüfung dort einbinden; Bestand lesen über neue Aktionen |
| Frontend-API | `apiClient.js` `apiCall(action, params, method)` | Wiederverwenden, kein neuer Client |
| Admin-UI | `components/AdminPanel.js` (8 Tabs, Tab-Index in `sessionStorage`, `ADMIN_TAB_COUNT`), `admin/*Manager.js`, `UnitEditDialog` in `UnitManager.js` | Neuer Tab „Miniaturentypen"; Zusammensetzung als Abschnitt im `UnitEditDialog` |
| Validierung | Frontend `armyValidation.js` (`validateArmyComposition`), Backend `army_validation.php` (`dust1947_validate_army_composition`), beide mit Tests | Bestandsregel in beiden Schichten analog zu bestehenden Regeln (`dust1947_create_message`) |
| Navigation | `App.js`: `mode` (`'builder'`/`'admin'`) in `sessionStorage` `dust1947_mode`; zwei identische `ToggleButtonGroup`-Blöcke (Desktop/Mobil, ca. Z. 612–651); `AdminPanel` bei `mode==='admin'`; mobile `BottomNavigation` nur im Builder für `activePane` | Dritter Modus `'miniatures'` |

Nicht wiederverwendbar: kein bestehendes Konzept für Miniaturen/Bestand.

## 2. Datenmodell

```
game_systems 1─n units n─1 factions n─1 blocs
                  │
                  │ 1
                  n
            unit_miniatures n ─ 1 miniature_types 1 ─ 1 miniature_inventory
                                    │ n
                                    1
                                factions (+ game_systems)
```

### `miniature_types` (Definition, nur Admin)
| Spalte | Typ | Hinweis |
|---|---|---|
| id | INT AUTO_INCREMENT PK | |
| name | VARCHAR(150) NOT NULL | z. B. „Space Marine mit Bolter" |
| description | TEXT NULL | Ausrüstung, z. B. „Sergeant mit Plasmapistole und Energieschwert" |
| faction_id | INT NOT NULL | FK `factions(id)` ON DELETE CASCADE (wie `units`) |
| game_system_id | INT UNSIGNED NULL | FK `game_systems(id)` ON DELETE SET NULL |
| created_at | TIMESTAMP | |

Eindeutig: `UNIQUE (faction_id, name)`.

### `unit_miniatures` (Bedarf je Einheit, Admin)
| Spalte | Typ | Hinweis |
|---|---|---|
| id | INT PK | |
| unit_id | INT NOT NULL | FK `units(id)` ON DELETE CASCADE |
| miniature_type_id | INT NOT NULL | FK `miniature_types(id)` ON DELETE **RESTRICT** (kein stilles Verlieren von Bedarf) |
| quantity | INT NOT NULL DEFAULT 1 | CHECK > 0 |

Eindeutig: `UNIQUE (unit_id, miniature_type_id)`. Bedarf gilt **je einmal gekaufter Einheit**.

### `miniature_inventory` (Bestand, Miniaturenverwaltung)
| Spalte | Typ | Hinweis |
|---|---|---|
| miniature_type_id | INT PK | FK `miniature_types(id)` ON DELETE CASCADE; 1:1 |
| quantity | INT NOT NULL DEFAULT 0 | CHECK >= 0 |
| updated_at | TIMESTAMP ON UPDATE | |

Typen ohne Zeile gelten als Bestand 0 (LEFT JOIN, `COALESCE(quantity,0)`); eine Zeile wird erst beim ersten Speichern per Upsert angelegt. So braucht das Anlegen eines Typs im Admin keine Bestandslogik.

### Offene Modellfrage
Bedarf einer Einheit mit `army_units.quantity` > 1: Gesamtbedarf = `army_units.quantity × unit_miniatures.quantity`. Ob `quantity` bei Trupps die Anzahl der Trupps oder Modelle bedeutet, ist vor Umsetzung gegen die vorhandene Logik (`dust1947_get_quantity`, `army_validation.php`) zu bestätigen und im Test festzuschreiben.

## 3. Navigation der drei Bereiche

- `App.js`: `mode` erhält den Wert `'miniatures'`; Wiederherstellung aus `sessionStorage` erlaubt `builder|admin|miniatures` (heute fällt alles außer `admin` auf `builder`).
- Die doppelte `ToggleButtonGroup` (Desktop/Mobil) wird um einen dritten `ToggleButton` „Miniaturen" erweitert; Stil identisch zu den vorhandenen (weiß auf Blau, `Mui-selected`). Die zwei Blöcke bleiben unverändert strukturiert (kein Refactoring); dritter Button in beiden.
- Mobil: Im Header ist der Umschalter bereits sichtbar und die `BottomNavigation` nur im Builder aktiv (`pb: 72px` nur bei `builder`). Der dritte Bereich ist daher mobil über die Header-Umschaltung erreichbar. Zu prüfen im Test: Breite < 900 px, drei Buttons passen ohne Überlauf (ggf. nur Icon + kurzes Label „Miniaturen").
- Render: `{mode === 'miniatures' && <MiniatureInventory />}` neben `AdminPanel`.
- Neue Komponente `components/MiniatureInventory.js`, kein Untertab von `AdminPanel`.

## 4. Admin-Erweiterungen

### 4.1 Tab „Miniaturentypen"
- `AdminPanel.js`: Tab hinzufügen, `ADMIN_TAB_COUNT` 8 → 9. Neuer Tab wird **ans Ende** gehängt, damit gespeicherte Tab-Indizes in `sessionStorage` gültig bleiben.
- `admin/MiniatureTypeManager.js` im Stil der anderen Manager (Tabelle, Anlegen/Bearbeiten-Dialog, Löschen mit Bestätigung).
- Felder: Name, Beschreibung/Ausrüstung, Spielsystem, Fraktion. Fraktionsliste wird nach Spielsystem gefiltert (wie in der Einheitenverwaltung).
- Filter: Spielsystem, Fraktion, Name. Anzeige „verwendet in N Einheiten".
- Löschen blockiert mit Meldung, solange Einheiten den Typ verwenden (FK RESTRICT, API liefert 409 mit Einheitenliste). Typ klonen (üblich in dieser App) optional.

### 4.2 Einheitenzusammensetzung
- Abschnitt „Zusammensetzung" in `UnitEditDialog` (`UnitManager.js`): Liste Zeilen {Miniaturentyp (Auswahl, nur gleiche Fraktion, ggf. gleiches Spielsystem), Stückzahl ≥ 1}, Zeile hinzufügen/entfernen, Summe der Modelle.
- Speichern zusammen mit der Einheit (`units.create/update` erhält optional `miniatures: [{miniature_type_id, quantity}]`; fehlt das Feld, bleibt die Zusammensetzung unverändert – abwärtskompatibel). Klonen übernimmt die Zusammensetzung.
- Einheiten ohne Zusammensetzung sind gültig; sie erzeugen keinen Bedarf (Hinweis „keine Zusammensetzung hinterlegt" im Army Builder, kein Fehler).
- Keine Änderung an Punkteberechnung oder bestehender Armeevalidierung.

## 5. Oberfläche der Miniaturenverwaltung

`components/MiniatureInventory.js`, Layout wie der Admin-Bereich (eine `Paper`-Fläche, Tabelle, gleiche Typografie/Farben).

- Filterleiste: Spielsystem, Fraktion (abhängig vom Spielsystem), Namenssuche, Schalter „nur ohne Bestand".
- Tabelle: Name, Spielsystem, Fraktion, Bestand (inline editierbares Zahlenfeld, ganzzahlig ≥ 0), Status-Chip (Bestand 0 hervorgehoben).
- Speichern: je Zeile beim Verlassen/Enter, mit Fehlermeldung bei Fehlschlag; keine Mehrfach-Bearbeitung nötig im ersten Schritt.
- Kopfzeile: Gesamtsumme Miniaturen, Anzahl Typen, Anzahl Typen ohne Bestand (bezogen auf aktuelle Filter).
- Gruppierte Übersicht (Gesamtbestand) nach Fraktion als Summenzeilen oder Gruppierung per Umschalter.
- Mobil: Tabelle wird zu Kartenliste (Name, Fraktion, Bestandsfeld), Filter einklappbar.
- Keine Schaltflächen zum Anlegen/Löschen/Umbenennen von Typen; Hinweistext mit Verweis auf Admin → Miniaturentypen.

## 6. Bestandsvalidierung im Army Builder

Berechnung (rein armeebezogen):

```
Bedarf[typ] = Σ über army_units der gewählten Armee ( army_units.quantity × unit_miniatures.quantity )
Fehlmenge[typ] = max(0, Bedarf[typ] − Bestand[typ])
```

- Nur Zeilen der aktuell gewählten Armee; keine Summierung über andere Armeen, keine Reservierung, keine Sperren.
- Ergebnis als Meldungen im bestehenden Validierungs-Panel (Backend: `dust1947_create_message`, Frontend: gleiche Struktur). Schweregrad: **Warnung**, nicht Fehler (Armee bleibt speicher- und exportierbar) – Entscheidung des Auftraggebers, siehe Offene Punkte.
- Meldungsinhalt: Typname, benötigt, vorhanden, fehlt, betroffene Einheiten.
- Implementierung zunächst als Backend-Funktion `dust1947_validate_miniature_stock($army, $units, $unitMiniatures, $inventory)` (reine Funktion, testbar wie `army_validation.test.php`), in `dust1947_validate_army_composition` eingehängt oder daneben; Frontend spiegelt nur das Ergebnis (`armyDetail` enthält Bedarf/Bestand), um doppelte Logik zu vermeiden. Falls das Frontend wie heute selbst validiert (`validateArmyComposition(armyDetail)`), liefert `army_api.php` `miniature_requirements` und `miniature_stock` mit.
- Bestand ändert sich, ohne dass Armeen gespeichert werden; Validierung wird deshalb bei jedem Laden/Ändern der Armee neu berechnet, nicht persistiert.

## 7. API-Endpunkte

Muster wie bestehend (`?action=...`, Methoden GET/POST/PUT/DELETE gemäß vorhandener Konvention).

Admin (`admin_api.php`, Auth wie übrige Admin-Aktionen):
| Action | Zweck |
|---|---|
| `miniature_types.list` | Filter `game_system_id`, `faction_id`, `q`; inkl. `used_in_units` |
| `miniature_types.get` | Einzelner Typ |
| `miniature_types.create` / `.update` | Name, Beschreibung, Fraktion, Spielsystem |
| `miniature_types.delete` | 409 bei Verwendung |
| `unit_miniatures.get` (`unit_id`) | Zusammensetzung einer Einheit |
| `unit_miniatures.set` (`unit_id`, `items[]`) | Zusammensetzung ersetzen (transaktional); zusätzlich über `units.create/update` mit `miniatures` |

Miniaturenverwaltung (Bestand; im Army-API-Skript oder eigenem Handler, Rechte wie Army Builder/Admin zu entscheiden):
| Action | Zweck |
|---|---|
| `miniature_inventory.list` | Typen LEFT JOIN Bestand, Filter wie oben, plus Summen |
| `miniature_inventory.set` (`miniature_type_id`, `quantity`) | Upsert, Validierung ganzzahlig ≥ 0, Typ existiert |

Army Builder (`army_api.php`):
| Action | Zweck |
|---|---|
| bestehende Armee-Details | erweitert um `miniature_requirements[]` {type_id, name, needed, in_stock, missing, units[]} |

Fehlerformat und Auth-Prüfung (`auth.php`) wie bestehende Endpunkte. Alle Eingaben über Prepared Statements.

## 8. Implementierungsplan

Gemäß Projekt-Workflow (Ops → Test → Dev → Ops → Test → Master).

1. **Klärung** (Master/Auftraggeber): Offene Punkte unten; Bedeutung von `army_units.quantity`; Rechte für die Bestandspflege.
2. **Ops**: Umgebungs-Check, DB-Backup (`scripts/db/export-db-dump.ps1`).
3. **Test**: Baseline (Jest, PHP-Tests `army_validation.test.php`, E2E Basisabläufe).
4. **Dev – DB**: `migration_miniatures.sql` (3 Tabellen, Constraints, idempotent), `schema.sql` ergänzen.
5. **Dev – Backend**: Admin-Aktionen (`miniature_types.*`, `unit_miniatures.*`), Inventar-Aktionen, `units.*` erweitern, Armee-Details um Bedarf, `dust1947_validate_miniature_stock` mit PHP-Tests (Bedarf, Mengen > 1, Fehlmenge, Einheit ohne Zusammensetzung, andere Armeen unbeeinflusst, Typ ohne Inventarzeile = 0).
6. **Dev – Admin-UI**: `MiniatureTypeManager`, Tab (Index 8), Zusammensetzung im `UnitEditDialog` (+ Jest-Tests analog `UnitManager.test.js`).
7. **Dev – Navigation und Miniaturenverwaltung**: `mode` erweitern, dritter Button in beiden Gruppen, `MiniatureInventory` (Desktop-Tabelle, Mobil-Karten), Tests.
8. **Dev – Army Builder**: Anzeige der Bestandsmeldungen im Validierungs-Panel, Test.
9. **Ops**: Migration anwenden, Deployment, Health-Check.
10. **Test**: Feature-E2E (Typ anlegen → Zusammensetzung → Bestand pflegen → Armee mit Fehlmenge/ohne), Desktop und Mobil (< 900 px), Regression (Army Builder, Admin-Tabs, Reload behält Modus).
11. **Master**: Bewertung und Bericht.

Risiken: Auswirkung auf Tab-Persistenz (neuer Tab am Ende), Spielsystem-Zuordnung der Fraktionen (siehe §1), Datenerfassung der Zusammensetzungen für bestehende Einheiten (große manuelle Pflegearbeit; ggf. später Importhilfe).

## 9. Offene Punkte für den Auftraggeber

1. Schweregrad bei Fehlbestand: Warnung oder harter Fehler?
2. Bedeutung von `army_units.quantity` (Trupps vs. Modelle) bestätigen.
3. Wer darf Bestand pflegen (offen wie Army Builder oder nur angemeldet wie Admin)?
4. Gleiche Miniatur für mehrere Fraktionen (z. B. Söldner) – eigener Typ je Fraktion (Entwurf) oder fraktionsübergreifend?
5. Sollen Einheiten ohne Zusammensetzung in der Validierung gemeldet werden?
