# 05 – Offizielle Regeln ohne Entsprechung in der Datenbank

Abgleich der PDF-Skills/Waffenregeln gegen `rules.name` (Namensvergleich) und `actions`. Nur Abwesenheit des Namens wird gemeldet; fachliche Abdeckung durch andere Mechanismen (Felder in `units`/`weapons`) ist separat vermerkt.

## Skills und Waffenregeln
| PDF-Name | Seite | in `rules`? |
|---|---|---|
| ACE AIR PILOT | 6 | ja |
| ACE PILOT | 6 | ja |
| ADVANCED REACTIVE FIRE | 6 | ja |
| AIR ALERT | 6 | ja |
| AIR ASSAULT | 6 | ja |
| AIRBORNE | 6 | ja |
| AIRCRAFT | 6 | **NEIN** |
| AIRLIFTER | 6 | ja |
| AIRMOBILE | 6 | ja |
| AIR PILOT | 6 | ja |
| AIR TRAFFIC CONTROL | 6 | ja |
| AMMO REPLENISH | 6 | ja |
| AMPHIBIOUS | 6 | ja |
| AND STAY DOWN | 6 | ja |
| ARTILLERY OBSERVER | 6 | ja |
| ASSAULT SHIELD | 6 | ja |
| ASSAULT VEHICLE | 6 | ja |
| ASSASSIN | 6 | ja |
| AT THE DOUBLE | 6 | ja |
| BERSERK | 6 | ja |
| BLACK OPS | 6 | ja |
| BLUTKREUZ | 6 | ja |
| BRAVE | 6 | ja |
| CAMOUFLAGE | 6 | ja |
| CHARGE | 6 | ja |
| CHEAT DEATH | 6 | ja |
| COMMAND SQUAD | 6 | ja |
| COMMAND VEHICLE | 6 | ja |
| COMMISSAR | 6 | ja |
| DAMAGE RESILIENT | 6 | ja |
| DEFENSIVE TACTICS | 6 | ja |
| DESERT FOX | 6 | ja |
| DEVOUR | 6 | ja |
| DOZER BLADE | 6 | ja |
| ENGINEER VEHICLE | 6 | ja |
| EXECUTE | 6 | ja |
| EXPERT | 6 | ja |
| FIGHTING SPIRIT | 6 | ja |
| FLAME BURST | 6 | ja |
| FIRST STRIKE | 7 | ja |
| FLYING | 7 | ja |
| FOLLOW ME | 7 | ja |
| GENERAL | 7 | ja |
| GORILLA | 7 | ja |
| GRAPPLE | 7 | ja |
| HALF-TRACKED | 7 | ja |
| HELICOPTER | 7 | ja |
| INFANTRY ACE | 7 | ja |
| INTERROGATE | 7 | ja |
| JAMMER | 7 | ja |
| KILLING SPREE | 7 | ja |
| LARGE ORDNANCE | 7 | ja |
| LASER WEAPONS | 7 | ja |
| LESSER MYTHOS CREATURES | 7 | ja |
| LONER | 7 | ja |
| LUCKY | 7 | ja |
| MAKESHIFT REPAIR | 7 | ja |
| MECHANIC | 7 | ja |
| MEDEVAC | 7 | ja |
| MERCENARY | 7 | ja |
| MINDLESS | 7 | ja |
| MOVE AND FIRE | 7 | ja |
| MYTHOS CREATURE | 7 | ja |
| NAVAL UNIT | 7 | ja |
| NOTHIN | 6–7 | ja |
| OFFICER | 7 | ja |
| PASSENGERS | 7 | ja |
| PILOT: NAME | 7 | ja |
| PSYCHIC SCREAM | 7 | ja |
| RADIATION | 7 | ja |
| RED BANNER | 7 | ja |
| RESURRECTION | 7 | ja |
| SAVAGE ANIMAL | 7 | ja |
| SCOUT | 7 | ja |
| SEALIFTER | 7 | ja |
| SMALL VEHICLES | 7 | ja |
| SMOKE LAUNCHERS | 7 | ja |
| SPY | 7 | **NEIN** |
| SPORES | 7 | ja |
| STEEL GUARD | 7 | ja |
| STRONGPOINT | 7 | ja |
| SUPERHUMANS | 7 | ja |
| SUPPORT WEAPON | 7 | ja |
| TAKE AIM | 7 | ja |
| TRACKED | 7 | ja |
| TRAILBLAZER | 7 | ja |
| WHEELED | 7 | ja |
| ZOMBIE | 7 | ja |
| ARTILLERY WEAPONS (Waffenregel) | 10 | ja |
| CUTTING (Waffenregel) | 10 | ja |
| FLAME (Waffenregel) | 10 | ja |
| GRENADE (Waffenregel) | 10 | ja |
| LASER (Waffenregel) | 10 | ja |
| LIMITED-AMMO (Waffenregel) | 10 | **NEIN** |
| PHASER (Waffenregel) | 10 | ja |
| POWER SCOPES (Waffenregel) | 10 | ja |
| RELOAD (Waffenregel) | 10 | ja |
| SALVO (Waffenregel) | 10 | ja |
| SNIPER (Waffenregel) | 10 | ja |
| SPOTTERS (Waffenregel) | 10 | ja |
| TESLA (Waffenregel) | 10 | ja |
| VOLLEY (Waffenregel) | 10 | ja |
| WIRE-GUIDED (Waffenregel) | 10 | ja |
| SMOKESCREEN (Waffenregel) | 10 | **NEIN** |
| UNDER-BARREL WEAPONS (Waffenregel) | 11 | **NEIN** |

**Nicht in `rules` gefunden: 5** → AIRCRAFT, SPY, LIMITED-AMMO, SMOKESCREEN, UNDER-BARREL WEAPONS

## Einordnung
- **SIBLINGS**: Code (`armyValidation.js`, `army_api.php`) erwartet eine Regel SIBLINGS, DB hat nur unbenutzte „Sibling: The Dragon/Phoenix“. PDF erwähnt SIBLINGS nur im Helden-Abschnitt (S. 3–5).
- **AIR PILOT / ACE AIR PILOT / AIRCRAFT**: Hinweis auf „Ace Air Pilot“ (#2147483744) existiert; „AIR PILOT“ und „AIRCRAFT“ ggf. über `units.type` abgebildet → MANUELL PRÜFEN.
- **LIMITED-AMMO**: eventuell über `weapons.disposable` abgebildet.
- **SMOKESCREEN**: existiert als Aktion in `actions` (id 28).
- **UNDER-BARREL WEAPONS**, **POWER SCOPES**, **SPOTTERS**, **WIRE-GUIDED**: nicht als Regel vorhanden; Anwendbarkeit auf konkrete Waffen unbekannt → nicht automatisch ergänzen.
- **PILOT: NAME**: DB hat „PILOT“ (#60) und „Pilot: X“-Regeln (unbenutzt) – Zuordnung fraglich.
- **Spielregeln S. 9–11** (CLEARING, CRITICAL HITS, HEIGHT ADVANTAGE, RESERVE, WEATHER, Gelände): keine Einheiten-/Waffenregeln → in `rules` nicht erwartbar.
- **Command Actions (S. 8)**: bereits in `actions` (RALLY, GET MOVING…, AMMO DROP, GET UP…, INJECT STIMULANTS, MAKESHIFT REPAIR) – **nicht** fehlend.
- Es werden keine Regeln erfunden; Neuaufnahmen sind nur ein Vorschlag nach Rücksprache.

- **SPY**: als Aktion SPY REVEALED! in ctions (id 26) vorhanden, aber keine gleichnamige Regel in ules → MANUELL PRÜFEN.

