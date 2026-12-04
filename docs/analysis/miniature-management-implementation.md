# Miniaturenverwaltung – Implementierungsbericht

Grundlage: `docs/analysis/miniature-management.md`. Keine Commits, keine neuen Abhängigkeiten.

## Datenbank
- Dump vor der Änderung: `database/dump-dust1947-20261117-140549.sql` (erstellt und geprüft).
- Migration `backend/database/migration_miniatures.sql` (idempotent, angewendet):
  - `miniature_types` (faction_id FK RESTRICT, UNIQUE(faction_id,name), `equipment` Freitext)
  - `unit_miniatures` (unit_id FK CASCADE, type FK RESTRICT, quantity CHECK > 0, UNIQUE(unit_id,type))
  - `miniature_inventory` (PK = type, FK CASCADE, quantity CHECK ≥ 0; fehlende Zeile = Bestand 0)
- Das Spielsystem wird über Fraktion → Bloc abgeleitet (keine redundante Spalte).
- Bestehende Daten unverändert (563 Units vor/nach).

## Neue/geänderte Dateien
Backend: `miniature_stock.php` (+ `.test.php`, 12 Checks), `miniatures_admin.php` (neu); `admin_api.php` (Routing), `army_api.php` (`armies.get` liefert `miniature_stock`).
Frontend neu: `miniatureApi.js`, `components/MiniatureInventory.js`, `MiniatureStockAlert.js` (+ Test), `admin/MiniatureTypeManager.js`, `admin/UnitMiniaturesPanel.js`.
Frontend geändert: `App.js` (dritter Modus, Warnung, Reload beim Rückwechsel), `AdminPanel.js` (Tab 9), `admin/UnitManager.js` (Panel im Unit-Dialog).

## API (`admin_api.php?action=…`)
`miniature_types.list|get|create|update|delete` (delete → 409 mit Unit-Liste bei Verwendung), `unit_miniatures.get|set` (transaktionaler Ersatz; lehnt Duplikate, Menge außerhalb 1–1000 und Typen eines anderen Spielsystems ab), `miniature_inventory.list|set` (negativ → 400).

## Fachlogik
Bedarf = Σ (Einheitenanzahl × Typmenge), nur innerhalb der aktuellen Armee. Fehlbestand = Warnung (kein Blocker), Einheiten ohne Zusammensetzung → „Zusammensetzung nicht definiert“. Keine Reservierung, keine Bestandsänderung durch Armeen.

## Validierung
- PHP-Tests (Stock, Validierung, Actions) und Jest (Unit-/Stock-/CardFront-/Validation-Tests): grün. `ActionManager.test.js` schlägt auch ohne meine Änderungen fehl (vorbestehend).
- API-Test mit Statuscodes: create 201, Duplikat 409, ungültige Fraktion 400, negativer Bestand 400, doppelte Zuordnung 400, Menge 0 400, Löschen in Verwendung 409, Cross-System 400.
- Browser: alle drei Bereiche erreichbar (Desktop + Mobil 390 px, kein Overflow); Bestand per UI geändert (4 → 1); Armee „Space Marine I“ zeigt „ZZTEST Marine 2: 1 fehlen (benötigt 2, vorhanden 1)“ und die Liste undefinierter Einheiten; Armee „Steel Legion I“ zeigt keine Warnung (keine Beeinflussung); Unit-Editor lädt Zusammensetzung inkl. Modellanzahl.
- Testdaten (ZZTEST-Typ, Zuordnung Unit 710) entfernt; alle drei Tabellen leer.

## Offene Punkte
- `units.clone` (zwei Code-Pfade in `admin_api.php`) kopiert die Zusammensetzung nicht.
- Ausrüstung ist Freitext statt Verknüpfung mit der Waffenverwaltung (Waffen sind an Units gebunden; Wiederverwendung bräuchte eine weitere Tabelle).
- Zusammensetzung neuer Units erst nach dem Anlegen (Bearbeiten-Dialog) möglich.
- Bei Wechsel in den Mobil-Modus heißt der Button „Miniaturen“ (Platz).
- Mehrfach-Einheiten, Bestand 0 und Entfernen einer Einheit sind durch die PHP-Unit-Tests abgedeckt, im Browser wurden nur Fehlbestand, nicht definierte Zusammensetzung, Bestandsänderung und Armeewechsel geprüft.
- `App.js` enthielt bereits vorher unabhängige uncommittete Änderungen. Antworten des Backends beginnen (vorbestehend) mit einem BOM.

## Korrektur: Reduktion auf das Minimum (2026-11-18)
Backup vor der Schemaänderung: `database/dump-dust1947-20261118-082844.sql` (320.984 Bytes, enthält die Miniaturen-Tabellen). Alle drei Tabellen waren leer (0 Zeilen), es gab keine Datenmigration und keinen Datenverlust.

Migration `backend/database/migration_miniatures_minimal.sql` (angewendet; `migration_miniatures.sql` erzeugt für neue Datenbanken direkt das Minimalschema):
- `miniature_types`: entfernt `equipment`, `created_at`, `updated_at` → nur `id`, `name`, `faction_id` (Ausrüstung ist Teil des Namens).
- `unit_miniatures`: entfernt `id`; PK = (`unit_id`, `miniature_type_id`) → nur `unit_id`, `miniature_type_id`, `quantity`.
- `miniature_inventory`: entfernt `updated_at` → nur `miniature_type_id` (PK), `quantity`.
- Beibehalten (Constraints, keine Spalten): Fremdschlüssel, `UNIQUE(faction_id, name)`, CHECK `quantity > 0` bei Zuordnungen. Das Spielsystem kommt weiterhin über Fraktion → Bloc.

Entfernte Funktionalität: Feld „Ausrüstung“ (API, Admin-Dialog, Tabellen, Bestandsansicht, Unit-Editor), Endpunkt `miniature_types.get`, Spalte „Verwendet in Einheiten“ (`used_in_units`), optionale `game_system_id`-Prüfung beim Anlegen.
Geänderte Dateien: `miniatures_admin.php`, `migration_miniatures.sql`, `migration_miniatures_minimal.sql` (neu), `MiniatureTypeManager.js`, `MiniatureInventory.js`, `UnitMiniaturesPanel.js`.
Erneut geprüft: Typ anlegen/ändern/Duplikat (409), Zuordnung setzen/lesen, Bestand setzen (negativ 400), Löschen in Verwendung 409, Armeeprüfung (3 benötigt, 2 vorhanden → 1 fehlt; andere Armee ohne Warnung), PHP- und Jest-Tests grün; Testdaten entfernt (0/0/0, 563 Units).
Die frühere Aussage „Ausrüstung ist Freitext“ ist damit überholt.
## Erweiterung: Waffen je Miniaturentyp

- Migration `backend/database/migration_miniature_weapons.sql`: Tabelle `miniature_weapons` (`miniature_type_id`, `weapon_id`, zusammengesetzter PK, FKs mit ON DELETE/UPDATE CASCADE, Index auf `weapon_id`). Start leer, keine automatische Übernahme.
- Backend `backend/miniatures_admin.php`: `miniature_types.list` liefert `weapon_ids`; `create`/`update` akzeptieren optional `weapon_ids` (transaktional; fehlt der Schlüssel, bleiben Zuordnungen unverändert). Validierung: Liste, keine Duplikate, Waffe existiert, Spielsystem der Waffe = Spielsystem der Fraktion.
- Frontend `MiniatureTypeManager.js`: Mehrfachauswahl "Waffen" (nur Waffen des gewählten Spielsystems), Laden und Speichern der Zuordnungen.
- Nicht verändert: `unit_weapons`, Waffenberechnung, Karten, Punkte, Bestandsvalidierung.
- Prüfung: ohne/eine/mehrere Waffen, Laden, Entfernen, andere Typen unbeeinflusst, `unit_weapons` (1245) und `weapons` (325) unverändert; Jest 16/16; Browser ohne Konsolenfehler. Testdaten wieder entfernt (`miniature_weapons` = 0 Zeilen).

### Mehrfach identische Waffen

- Migration migration_miniature_weapons_duplicates.sql: miniature_weapons erhält technischen Schlüssel id (AUTO_INCREMENT, PK) statt PK (miniature_type_id, weapon_id); jede Zuordnung ist ein eigener Datensatz, kein Mengenfeld. Bestehende Zeilen blieben erhalten.
- Backend: weapon_ids darf Duplikate enthalten; UI: Plus fügt immer einen weiteren Eintrag hinzu, jeder Eintrag hat ein eigenes X, Klonen übernimmt alle Einträge.
