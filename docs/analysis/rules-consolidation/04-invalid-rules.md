# 04 – Fehlerhafte, unvollständige und nichtssagende Regeln

Klassifikation je Regel (mehrere Befunde möglich). Vergleich gegen PDF; „KORREKT“ = Name im PDF vorhanden und bei Stichprobe/Textabgleich ohne Widerspruch (**Symbole nur visuell geprüft, nicht Pixel für Pixel**). Regeln, die nur über den Namen dem PDF zugeordnet wurden, sind als „KORREKT (Name)“ zu lesen.

## Häufigkeit der Befunde
| Befund | Anzahl Regeln |
|---|---|
| NICHT GEFUNDEN | 48 |
| KORREKT | 48 |
| PROJEKTSPEZIFISCH | 43 |
| DUPLIKAT | 33 |
| MANUELL PRÜFEN | 27 |
| SYMBOL/PLATZHALTER DEFEKT | 20 |
| UNVOLLSTÄNDIG | 18 |
| NICHTSSAGEND | 7 |
| ZEICHENKODIERUNG (???) | 7 |
| FEHLERHAFT | 6 |
| TIPPFEHLER | 4 |
| PLATZHALTER "#" UNAUFGELÖST | 1 |

## Regeln mit Problemen
| ID | Name | Befunde | Beschreibung |
|---|---|---|---|
| 1 | ARMOR 3 | NICHTSSAGEND, NICHT GEFUNDEN | Platzhalter in Deutsch („Diese Einheit ignoriert x Schaden …“), unbenutzt, nicht im PDF. |
| 2 | FAST | NICHTSSAGEND, NICHT GEFUNDEN | Platzhalter „FAST“, unbenutzt, nicht im PDF. |
| 3 | AIR TRAFFIC CONTROL | SYMBOL/PLATZHALTER DEFEKT | Symbole entfernt („On or ,“). |
| 6 | AND STAY DOWN | ZEICHENKODIERUNG (???), NICHT GEFUNDEN | Apostroph als `???`. |
| 7 | ARTILLERY OBSERVER | UNVOLLSTÄNDIG | Kurztext länger als Volltext, Volltext abgeschnitten (S. 6). |
| 8 | ASSAULT SHIELD | DUPLIKAT |  |
| 12 | BERSERK | SYMBOL/PLATZHALTER DEFEKT | BERSERK: `[Symbol]` nicht renderbar. |
| 17 | CHARGE | UNVOLLSTÄNDIG | Nichtstandard „Close-Combat Action“; Joined Units fehlen (S. 6). |
| 18 | CHEAT DEATH | SYMBOL/PLATZHALTER DEFEKT | Symbole entfernt. |
| 19 | COMMAND SQUAD | DUPLIKAT |  |
| 22 | DAMAGE RESILIENT | SYMBOL/PLATZHALTER DEFEKT | Symbolplatzhalter `[symbol]`, gestrippt. |
| 25 | DEVOUR | ZEICHENKODIERUNG (???) | Apostroph als `???`. |
| 27 | ENGINEER VEHICLE | UNVOLLSTÄNDIG, NICHTSSAGEND | ENGINEER VEHICLE ohne konkrete Wirkung (S. 6/10). |
| 29 | EXPERT | SYMBOL/PLATZHALTER DEFEKT | Symbole entfernt („hits on as well as“). |
| 30 | FIGHTING SPIRIT | SYMBOL/PLATZHALTER DEFEKT | `[symbol]`, full_text leer. |
| 31 | FLAME BURST | DUPLIKAT |  |
| 32 | FIRST STRIKE | UNVOLLSTÄNDIG | FIRST STRIKE unvollständig (S. 6). |
| 35 | GENERAL | UNVOLLSTÄNDIG | Freie OFFICER-Aktion fehlt; „+1 Würfel“ entspricht „2 Würfel“ (S. 6). |
| 37 | GRAPPLE | UNVOLLSTÄNDIG | GRAPPLE unvollständig (S. 6/10). |
| 38 | HALF-TRACKED MOVE | DUPLIKAT, NICHT GEFUNDEN |  |
| 44 | LARGE ORDNANCE | ZEICHENKODIERUNG (???) | Apostroph als `???`. |
| 45 | LASER WEAPONS | UNVOLLSTÄNDIG, DUPLIKAT | Nur Klarstellung (S. 7), Haupteffekt (S. 10) fehlt. |
| 50 | MECHANIC | UNVOLLSTÄNDIG | MECHANIC unvollständig (S. 6/8). |
| 57 | NOTHIN???S EASY | ZEICHENKODIERUNG (???), DUPLIKAT, NICHT GEFUNDEN | Name „NOTHIN???S EASY“. |
| 58 | OFFICER | UNVOLLSTÄNDIG | OFFICER: Aktionen nicht benannt (S. 6/8). |
| 59 | PASSENGERS | UNVOLLSTÄNDIG, PLATZHALTER "#" UNAUFGELÖST | Platzhalter „#“ unaufgelöst; Wert nur in `unit_rules.note` (nur für 8 Zeilen belegt). |
| 60 | PILOT | ZEICHENKODIERUNG (???), NICHT GEFUNDEN | PILOT: Text „vehicle requires specific pilot“ (PDF: PILOT: NAME), Code nutzt PILOT als Skill → semantischer Konflikt. |
| 63 | RED BANNER | DUPLIKAT |  |
| 65 | SAVAGE ANIMAL | FEHLERHAFT | Text mit SCOUT-Text vermischt; Symbolplatzhalter wurde zum Wort „SCOUT“ (PDF S. 7 SAVAGE ANIMAL: ⊕ as well as ★). |
| 67 | SMALL VEHICLES | DUPLIKAT |  |
| 69 | SPY | ZEICHENKODIERUNG (???) | Apostroph als `???`. |
| 70 | SPORES (FUNGI FROM YUGGOTH) | DUPLIKAT, NICHT GEFUNDEN |  |
| 71 | STEEL GUARD | SYMBOL/PLATZHALTER DEFEKT | Symbole entfernt. |
| 73 | SUPERHUMANS | UNVOLLSTÄNDIG, SYMBOL/PLATZHALTER DEFEKT, DUPLIKAT | `[Symbol]` nicht renderbar; unvollständig (S. 7). |
| 74 | SUPPORT WEAPON | ZEICHENKODIERUNG (???) | Apostroph als `???`. |
| 75 | TAKE AIM | SYMBOL/PLATZHALTER DEFEKT | Symbole entfernt. |
| 77 | TRAILBLAZER | DUPLIKAT |  |
| 79 | ZOMBIE | SYMBOL/PLATZHALTER DEFEKT | Symbole entfernt. |
| 80 | LARGE VEHICLES | NICHTSSAGEND, DUPLIKAT, NICHT GEFUNDEN | Leer, unbenutzt. |
| 81 | HUGE VEHICLES | NICHTSSAGEND, DUPLIKAT, NICHT GEFUNDEN | Leer, unbenutzt. |
| 82 | PHASER WEAPONS | DUPLIKAT, NICHT GEFUNDEN |  |
| 84 | ARTILLERY WEAPONS | FEHLERHAFT, UNVOLLSTÄNDIG, DUPLIKAT | PDF-Text (S. 10) steht abgeschnitten im short_text (Tippfehler „polnt“), full_text leer – Feldmissbrauch. |
| 85 | Psyker | PROJEKTSPEZIFISCH |  |
| 2147483733 | TESLA | FEHLERHAFT, UNVOLLSTÄNDIG | DB „hit“, PDF „takes damage“; „cannot fight“ fehlt (PDF S. 10). |
| 2147483734 | LARGE VEHICLE | NICHTSSAGEND, NICHT GEFUNDEN | short_text „Large vehicle“ wiederholt nur den Namen; PDF S. 3: 2 Felder. |
| 2147483735 | HUGE VEHICLE | NICHTSSAGEND, NICHT GEFUNDEN | short_text „Huge vehicle“; PDF S. 3: 4 Felder. |
| 2147483736 | ADVANCED REACTIVE FIRE | SYMBOL/PLATZHALTER DEFEKT, MANUELL PRÜFEN | ADVANCED REACTIVE FIRE: Platzhalter „[Hit Symbol]/[Shield Symbol]“ nicht renderbar; Symbolsemantik im PDF nicht zuverlässig lesbar → MANUELL PRÜFEN. |
| 2147483739 | FLAME | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483740 | RAID | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483742 | SPORES | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483744 | Ace Air Pilot | SYMBOL/PLATZHALTER DEFEKT, NICHT GEFUNDEN | `[crosshair]` nicht renderbar, kein short_text. |
| 2147483746 | Ace Pilot | SYMBOL/PLATZHALTER DEFEKT | `[crosshair]` nicht renderbar. |
| 2147483747 | Air Alert | FEHLERHAFT, SYMBOL/PLATZHALTER DEFEKT | DB „friendly Units“, PDF „friendly vehicles“ (S. 6); `[crosshair]` nicht renderbar. |
| 2147483748 | Air Assault | UNVOLLSTÄNDIG | AIR ASSAULT unvollständig (S. 6). |
| 2147483749 | Airborne | UNVOLLSTÄNDIG, SYMBOL/PLATZHALTER DEFEKT | Kein Schildfolgen-Hinweis, keine Dach-/Join-Regeln (S. 6). |
| 2147483751 | Artillery | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483753 | Cutting | UNVOLLSTÄNDIG, SYMBOL/PLATZHALTER DEFEKT | CUTTING: `[Symbol]`-Platzhalter, unvollständig (S. 10); Ähnlichkeit 0.97 mit „Laser“ (Textbaustein-Kopie?). |
| 2147483754 | Get Moving You... | SYMBOL/PLATZHALTER DEFEKT, TIPPFEHLER, NICHT GEFUNDEN | Name abgeschnitten („Get Moving You…“), Text `[Symbol]`, nicht im PDF. |
| 2147483756 | Half-Tracked | DUPLIKAT |  |
| 2147483758 | Laser | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483760 | Nothin's Easy | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483764 | Phaser | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483765 | Pilot: Bloody Baron | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483766 | Pilot: Demolisher | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483767 | Pilot: Koshka | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483768 | Pilot: Luisa | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483769 | Pilot: Nikolai | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483770 | Pilot: Red Ace | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483771 | Pilot: Sigrid | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483772 | Pilot: Snow Lynx | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483773 | Pilot: Tom | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483775 | Power Scope | SYMBOL/PLATZHALTER DEFEKT, TIPPFEHLER, NICHT GEFUNDEN | Tippfehler „appy“, `[crosshair]`. |
| 2147483778 | Reload | FEHLERHAFT | DB blockiert Attack Action der Einheit; PDF S. 10: waffenspezifisch. bonus_factor −4. |
| 2147483779 | Salvo | MANUELL PRÜFEN, NICHT GEFUNDEN | SALVO: gegen PDF S. 10 prüfen (Symbolik/Reload). |
| 2147483780 | SCOUT | TIPPFEHLER | Tippfehler „recieve“. |
| 2147483781 | Sibling: The Dragon | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483782 | Sibling: The Phoenix | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483783 | Small Vehicle | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483784 | SNIPER | UNVOLLSTÄNDIG | Keine Anführer-Einschränkung (SNIPER S. 10). |
| 2147483785 | Spotter | SYMBOL/PLATZHALTER DEFEKT, NICHT GEFUNDEN | `[crosshair]` nicht renderbar. |
| 2147483787 | Super Human | UNVOLLSTÄNDIG, DUPLIKAT | unvollständig (S. 7). |
| 2147483788 | Trail Blazer | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483789 | Volley | FEHLERHAFT | DB: „fire all remaining ammunition“; PDF S. 10: Anzahl Munitionsboxen wählen und Würfel multiplizieren. |
| 2147483792 | EXPERT: DC-15S Blaster Carbine | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483793 | EXPERT: DC-17 Blaster Pistol | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483794 | EXPERT: Lightsaber | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483795 | Smoke Granades | TIPPFEHLER, NICHT GEFUNDEN | Tippfehler „Granades“ (Smoke Grenades). |
| 2147483797 | Raid | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483800 | Deadly | DUPLIKAT, PROJEKTSPEZIFISCH |  |
| 2147483801 | Energy Shield | SYMBOL/PLATZHALTER DEFEKT, NICHT GEFUNDEN | Literales „★“ statt Platzhalter. |
| 2147483804 | Flyover | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483805 | Flyover : Grenade | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483806 | Command Squad | DUPLIKAT |  |
| 2147483807 | EXPERT: Chainsword | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483808 | Company Banner | DUPLIKAT, NICHT GEFUNDEN |  |
| 2147483809 | Assault Shield | DUPLIKAT |  |
| 2147483810 | EXPERT: Twin Blaster Pistols | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483811 | EXPERT: Chainaxe | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483812 | EXPERT: Energie Fist | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483813 | EXPERT: Energie Sword | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483814 | EXPERT: Energie Axe | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483815 | EXPERT: Bolt Pistol | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483816 | EXPERT: Plasma Pistol | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483817 | EXPERT: Crozius Arcanum | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483818 | EXPERT: Enginseer Axe | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |
| 2147483819 | EXPERT: Servo-Arm | PROJEKTSPEZIFISCH, MANUELL PRÜFEN |  |

## Rein projektspezifische / nicht im PDF auffindbare Regeln (kein Fehler)

#2147483738 COMBAT MEDIC, #2147483745 Ace Gunner, #2147483752 Crazy Jimmy, #2147483755 GRENADE, #2147483757 Head Shot, #2147483759 Mechanic Crew, #2147483774 Possessed, #2147483776 Quick Recovery, #2147483777 Radar, #2147483786 Stealth, #2147483790 Wire Guided, #2147483791 REPULSOR, #2147483796 ROCKET PACK, #2147483798 VEHICLE SQUADRON, #2147483802 Teleport, #2147483803 Mastery


## Korrekt (Name im PDF, kein Widerspruch gefunden)

#4 AMMO REPLENISH, #5 AMPHIBIOUS, #9 ASSAULT VEHICLE, #10 ASSASSIN, #11 AT THE DOUBLE, #13 BLACK OPS, #14 BLUTKREUZ, #15 BRAVE, #16 CAMOUFLAGE, #20 COMMAND VEHICLE, #21 COMMISSAR, #23 DEFENSIVE TACTICS, #24 DESERT FOX, #26 DOZER BLADE, #28 EXECUTE, #33 FLYING, #34 FOLLOW ME, #36 GORILLA, #39 HELICOPTER, #40 INFANTRY ACE, #41 INTERROGATE, #42 JAMMER, #43 KILLING SPREE, #46 LESSER MYTHOS CREATURES, #47 LONER, #48 LUCKY, #49 MAKESHIFT REPAIR, #51 MEDEVAC, #52 MERCENARY, #53 MINDLESS, #54 MOVE AND FIRE, #55 MYTHOS CREATURE, #56 NAVAL UNIT, #61 PSYCHIC SCREAM, #62 RADIATION, #64 RESURRECTION, #66 SEALIFTER, #68 SMOKE LAUNCHERS, #72 STRONGPOINT, #76 TRACKED, #78 WHEELED, #2147483737 AIRMOBILE, #2147483741 PASSENGERS (2), #2147483743 PASSENGERS (18), #2147483750 Airlifter, #2147483761 Passengers (12), #2147483762 Passengers (3), #2147483763 Passengers (6)


## Systemzuordnung
Mehrere Regeln mit `game_system_id=1` werden von Einheiten anderer Systeme genutzt (z. B. BERSERK, BRAVE, CHARGE, CAMOUFLAGE, COMMAND SQUAD, TESLA, SCOUT, GRENADE, Laser, Passengers (12)). Siehe 06-dependencies.md. Das ist ein Zuordnungsproblem der Spalte, kein Textfehler.
