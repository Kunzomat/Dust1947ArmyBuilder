# 08 – Zusammenfassung und Priorisierung

## Kennzahlen
| Kennzahl | Wert |
|---|---|
| Gesamtzahl untersuchter Regeln | 170 |
| Korrekt validiert (Name im PDF, kein Widerspruch; Symbole nur visuell) | 48 |
| Exakte Duplikate (gleicher Name + gleicher Text) | 0 |
| Textgleiche Paare mit anderem Namen/System (nicht zusammenführen) | 6 |
| Semantische Duplikate/Schreibvarianten (Regeln in Gruppen B/C) | 24 |
| Fehlerhafte Regeln | 6 |
| Unvollständige Regeln | 18 |
| Nichtssagende Regeln | 7 |
| Nicht zuordenbar (NICHT GEFUNDEN in PDF; davon projektspezifisch bzw. andere Systeme) | 48 |
| Manuell zu prüfen | 27 |
| Fehlende offizielle Regeln (PDF-Name ohne DB-Entsprechung, siehe 05) | 5 |
| Regeln mit Zusammenführungs-/Löschpotenzial (konkrete Kandidaten) | 13 |

Zusätzlich: unbenutzte Regeln 27; Regeln mit `???`-Kodierungsfehler 7; Regeln mit nicht renderbaren Platzhaltern 20; doppelte `weapon_rules`-Paare 42.

## Top-20-Probleme
1. Zeichenkodierung: Apostroph als `???` in 7 Regeln (#6, 25, 44, 57, 60, 69, 74).
2. Nicht renderbare Würfelsymbol-Platzhalter (`[Symbol]`, `[crosshair]`, `[Shield Symbol]`, `★`) – erscheinen literal auf der Karte.
3. Entfernte Symbole in Regeltexten („hits on  as well as “), z. B. EXPERT #29, BERSERK-Kontext, #3, 18, 22, 71, 75, 79.
4. LARGE/HUGE VEHICLE: nichtssagend (nur Name) bzw. leere Plural-Dubletten #80/#81.
5. SAVAGE ANIMAL #65 mit SCOUT-Text vermischt.
6. VOLLEY #2147483789 widerspricht PDF S. 10.
7. RELOAD #2147483778 widerspricht PDF (bonus_factor −4).
8. TESLA #2147483733 weicht ab.
9. AIR ALERT #2147483747 „Units“ statt „vehicles“.
10. Platzhalter-Regeln #1 „ARMOR 3“, #2 „FAST“ (Deutsch, unbenutzt, nicht im PDF).
11. #84 ARTILLERY WEAPONS: Feldmissbrauch, abgeschnittener PDF-Text.
12. PASSENGERS #59 mit unaufgelöstem „#“; 5 weitere Varianten.
13. PILOT #60: DB-/Code-/PDF-Semantik widersprüchlich; Pilot-X-Regeln fast alle unbenutzt.
14. SIBLINGS: Code erwartet Regel, DB hat keine (nur unbenutzte Sibling:*).
15. RAID/Raid (2 Regeln, gleiche Wirkung).
16. SUPERHUMANS / Super Human; unvollständig.
17. NOTHIN'S EASY: kaputter Name in #57 vs. benutzte Variante.
18. PHASER/Phaser, SPORES, HALF-TRACKED, TRAILBLAZER Dubletten (je 1 unbenutzt).
19. Systemzuordnung: viele `game_system_id=1`-Regeln werden von anderen Systemen verwendet; EXPERT-Familie (18 Regeln) und SW-`[SHIELD]`-Abweichung.
20. 42 doppelte `weapon_rules`-Paare; 27 unbenutzte Regeln; FK-CASCADE-Risiko; Namens-/Punktelogik (MERCENARY etc.) verhindert naives Umbenennen/Mergen.

## Empfohlene Bereinigungsreihenfolge
1. **Backup** (Dump) + Punktebaseline (`unit_rating`) für alle Einheiten sichern.
2. **Kodierung `???`** korrigieren (nur Text, kein Verhalten).
3. **Tippfehler & Platzhalter** (`[crosshair]`→`[TARGET]` etc.) – niedrigstes Risiko; Anzeige auf der Karte prüfen.
4. **Unbenutzte Dubletten löschen** (#1, 2, 80, 81, 84, 57, 70, 38, 77, 2147483805) nach Referenz-Check (keine Zuordnungen, kein Code-Bezug).
5. **Texte nach PDF korrigieren** (#65, 2147483789, 2147483778, 2147483733, 2147483747, 35, 45, 31, 29, 2147483734/735).
6. **Doppelte `weapon_rules` bereinigen** (nach Vergleich der Punkte).
7. **Zusammenführen benutzter Dubletten** (RAID, SUPERHUMANS, PHASER) – mit Umhängen der Zuordnungen und Punktevergleich.
8. **Klärung durch Fachseite**: PILOT/SIBLINGS, EXPERT-Familie, Systemzuordnung, SW-Expert-Symbol, Advanced Reactive Fire, Take Aim.
9. Erst danach strukturelle Änderungen (Parameter statt eigener Regeln, UNIQUE-Constraints).

## Methodische Grenzen
- Würfelsymbole des PDFs sind Grafiken; symbolabhängige Vergleiche nur visuell/stichprobenartig.
- „KORREKT“ basiert auf Namens- und Inhaltsabgleich mit den Skill-Texten; ein wortgenauer Vergleich aller Regeltexte ist bei Symbolstellen nicht möglich.
- Keine DB-/Code-Änderungen, keine Commits.
