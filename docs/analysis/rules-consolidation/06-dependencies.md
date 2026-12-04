# 06 – Abhängigkeiten

## Datenmodell
- `unit_rules(unit_id, unit_rule_id→rules.id, note)` – FK `ON DELETE CASCADE`: **Löschen einer Regel löscht still alle Zuordnungen.**
- `weapon_rules(weapon_id, rule_id)` – FK `ON DELETE CASCADE`.
- Armeen referenzieren Regeln nur indirekt über Einheiten (`army_units`). Gespeicherte Armeen: 15, `army_units`: 216.
- Keine Waisen-Zuordnungen gefunden. `unit_rules.ability_id` ungenutzt. `unit_rules.note` nur für Regel #59 (Wert „11“, 8×).

## Kennzahlen
- `unit_rules`: 985, `weapon_rules`: 905 (davon 575 spiegeln eine Einheitenregel derselben Waffen-Einheit; 42 Doppelpaare), Waffen ohne Regeln: 101 von 325, Waffen ohne Einheit: 14.
- Waffenregeln, die nie als Einheitenregel gespiegelt werden: GRENADE (55), EXPERT (35), Artillery (27), Laser (26), FLAME (23), TESLA (19), Phaser (17), Reload (16), FLAME BURST (13), SNIPER (13), SALVO (13), VOLLEY (13), GRAPPLE (10), RADIATION (9) → typische Waffenregeln.

## Code-Abhängigkeiten (Namens-/ID-basiert) – Zusammenführen/Umbenennen riskant
| Stelle | Abhängigkeit |
|---|---|
| `army_api.php` l.91–108 | UPPER(TRIM(name)) in (MERCENARY, COMMISSAR, PILOT, SIBLINGS) |
| `army_api.php` l.270 | `UPPER(r2.name) = 'MERCENARY'` |
| `army_api.php` l.911 | Kommentar „fixed unit_rule_id=52 for mercenary“ |
| `armyValidation.js` l.134–147 | `hasRule` MERCENARY, COMMISSAR, PILOT/ACE PILOT, SIBLINGS |
| `unit_rating.php` l.180–200 | Summe `bonus_factor` je Regel → Punkte |
| `CardFront.js` | Anzeige `short_text`, Platzhalter `[TARGET]`,`[BLOCK]`/`[BLOC]`,`[SHIELD]` |

## Pro Regel
| ID | Name | System Regel | Einheitenzeilen | Waffenzeilen | Einheiten (Systeme) | Waffen | Armeen | Systemübergreifend |
|---|---|---|---|---|---|---|---|---|
| 1 | ARMOR 3 | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 2 | FAST | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 3 | AIR TRAFFIC CONTROL | NULL (übergreifend) | 4 | 3 | Seahorse [Dus], Storch [Dus], Controller [Dus], Red Ace [Dus] | Dual Machinegun, Pistol [variant 2], Quad Heavy Machinegun | 0 |  |
| 4 | AMMO REPLENISH | NULL (übergreifend) | 1 | 0 | Tech-Priest Enginseer "Magos Hestian-47" [War] |  | 2 |  |
| 5 | AMPHIBIOUS | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 6 | AND STAY DOWN | NULL (übergreifend) | 3 | 2 | Di Giorgio [Dus], Frank [Dus], Roza [Dus] | Bare Knuckles, Pistol [variant 2] | 0 |  |
| 7 | ARTILLERY OBSERVER | NULL (übergreifend) | 17 | 11 | Ranger Observer Squad [Dus], Recon Mickey [Dus], Recon Mickey [Dus], Recon Mickey II [Dus] … (+13) | Anti-Aircraft Gun (Turret), Assault Rifle, Automatic Rifle, BAR Automatic Rifle … (+6) | 0 |  |
| 8 | ASSAULT SHIELD | NULL (übergreifend) | 5 | 5 | Steel Guards Anti-Infantry Squad [Dus], Steel Guards Anti-Tank Squad [Dus], Steel Guards Tesla Squad [Dus], Karl the Hammer [Dus] … (+1) | Dual Machineguns [variant 2], RPG-12, RPG-15, Steel Glove … (+1) | 0 |  |
| 9 | ASSAULT VEHICLE | NULL (übergreifend) | 5 | 5 | Transport Truck [Dus], Assault Truck [Dus], Assault Truck [Dus], Invader [Dus] … (+1) | Dual Gatling Gun, Heavy Machinegun, Quad Heavy Machinegun, Rocket Pod (Front) … (+1) | 0 |  |
| 10 | ASSASSIN | NULL (übergreifend) | 7 | 11 | OZZ 117 [Dus], Frank von Stein [Dus], Sigrid [Dus], Kaori [Dus] … (+3) | Dual Claws, Dual Knives, Guandao, Heavy Panzer Gloves … (+7) | 0 |  |
| 11 | AT THE DOUBLE | NULL (übergreifend) | 8 | 3 | Action Jackson [Dus], Action Jackson [Dus], Stefan [Dus], Sturmgrenadier Assault Engineer Squad [Dus] … (+4) | Assault Rifle, Panzerfaust, Phaser Rifle | 5 |  |
| 12 | BERSERK | Dust 1947 | 13 | 12 | Chaplain "Cassius Severus" [War], Rhino [Dus], Shaun [Dus], Frank von Stein [Dus] … (+9) | Claymore, Dual Claws, Dual Heavy Rocket Punch, Dual Knives … (+8) | 5 | **ja** |
| 13 | BLACK OPS | NULL (übergreifend) | 5 | 3 | Bazooka Joe [Dus], The Phoenix [Dus], Cad Bane [Sta], Count Dooku [Sta] … (+1) | Grenade Launcher, Guandao, Pistol [variant 2] | 3 |  |
| 14 | BLUTKREUZ | NULL (übergreifend) | 1 | 0 | Totenmeister [Dus] |  | 0 |  |
| 15 | BRAVE | Dust 1947 | 14 | 3 | Lieutenant "Konrad Falkenberg" [War], Desert Scorpions Heavy Kill Squad [Dus], Diver [Dus], Diver [Dus] … (+10) | .45 ACP Pistol, Phaser Submachine Gun, Submachine Gun | 6 | **ja** |
| 16 | CAMOUFLAGE | Dust 1947 | 24 | 10 | Ranger Observer Squad [Dus], Ranger Sniper Squad [Dus], USMC Observer Squad [Dus], USMC Reconnaissance Squad [Dus] … (+20) | Assault Rifle, Automatic Rifle, BAR Automatic Rifle, Crossbow … (+6) | 0 | **ja** |
| 17 | CHARGE | Dust 1947 | 47 | 24 | Chaplain "Cassius Severus" [War], Assault Squad (Jump Pack) [War], Assault Squad (Jump Pack + Flame) [War], Assault Squad (Jump Pack Eviscerator) [War] … (+43) | Abomination's Bite, Circular Saw, Claws, Claymore … (+19) | 11 | **ja** |
| 18 | CHEAT DEATH | NULL (übergreifend) | 11 | 8 | Frank [Dus], Jack [Dus], Sergeant Victory [Dus], Bull's Eye [Dus] … (+7) | .45 ACP Pistol, BAR Automatic Rifle, Bare Knuckles, Demo Charge … (+4) | 3 |  |
| 19 | COMMAND SQUAD | Dust 1947 | 15 | 17 | Bravo Company Ranger Command Squad [Dus], Heavy Ranger Command Squad [Dus], Ranger Command Squad [Dus], USMC Command Squad [Dus] … (+11) | Assault Rifle, Automatic Rifle, BAR Automatic Rifle, Dual Machinegun … (+13) | 1 | **ja** |
| 20 | COMMAND VEHICLE | NULL (übergreifend) | 6 | 7 | Mobile HQ [Dus], Command Truck [Dus], Command Truck [Dus], Kommandowagen [Dus] … (+2) | Anti-Aircraft Gun (Turret), Dual Machineguns, Heavy Machinegun, Submachine Gun … (+1) | 0 |  |
| 21 | COMMISSAR | NULL (übergreifend) | 1 | 2 | Commissar Poon [Dus] | Demo Charge, Pistol [variant 2] | 0 |  |
| 22 | DAMAGE RESILIENT | NULL (übergreifend) | 98 | 24 | Captain "Lucius Corvinus" [War], Chaplain "Cassius Severus" [War], Tactical Squad (Plasmagun) [War], Tactical Squad (Plasma Pistol & Energie Sword) [War] … (+94) | Anti-Tank Gun, Circular Saw, Claws, Deadly Punch … (+20) | 11 |  |
| 23 | DEFENSIVE TACTICS | NULL (übergreifend) | 4 | 2 | Yakov [Dus], Tanya [Dus], Autarch (Reaper Launcher) [War], Veteranensergeant "Sextus Aquilius" [War] | Machinegun, Pistol [variant 2] | 4 |  |
| 24 | DESERT FOX | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 25 | DEVOUR | NULL (übergreifend) | 1 | 1 | Lilith (Possessed) [Dus] | Abomination's Bite | 0 |  |
| 26 | DOZER BLADE | NULL (übergreifend) | 4 | 5 | Devastator [Dus], Fireball [Dus], Punisher [Dus], Bergeluther [Dus] | Assault Phaser Gun (Front), Dual Anti-Tank Guns, Dual Heavy Machineguns (Turret), Dual Machineguns (Turret) … (+1) | 0 |  |
| 27 | ENGINEER VEHICLE | NULL (übergreifend) | 12 | 5 | Mickey ARV [Dus], Bergeluther [Dus], Loth [Dus], Loth Tropical [Dus] … (+8) | Combat Claw (Front), Dual Combat Claw (Front), Heavy Machinegun, Light Gun (Front) … (+1) | 0 |  |
| 28 | EXECUTE | NULL (übergreifend) | 1 | 2 | Tina and Hyäne [Dus] | Hyena Bite, Pistol [variant 1] | 0 |  |
| 29 | EXPERT | NULL (übergreifend) | 3 | 35 | Stefan [Dus], Koshka [Dus], Yakov [Dus] | Auto Grenade Launcher, BAR Automatic Rifle, Bare Knuckles, Claymore … (+31) | 0 |  |
| 30 | FIGHTING SPIRIT | NULL (übergreifend) | 7 | 6 | Johnny One-Eye [Dus], Manfred [Dus], Kurt [Dus], Koshka [Dus] … (+3) | Assault Rifle, Demo Charge, Light Submachine Gun, Panzerfaust … (+2) | 0 |  |
| 31 | FLAME BURST | NULL (übergreifend) | 0 | 13 |  | Flamer, Bomb (Front), Dual Machineguns [variant 2], Flammfaust … (+9) | 6 |  |
| 32 | FIRST STRIKE | NULL (übergreifend) | 37 | 13 | Chaplain "Cassius Severus" [War], Assault Squad (Jump Pack) [War], Assault Squad (Jump Pack + Flame) [War], Assault Squad (Jump Pack Eviscerator) [War] … (+33) | Claws, Claymore, Dog Bite, Dual Heavy Rocket Punch … (+9) | 13 |  |
| 33 | FLYING | NULL (übergreifend) | 41 | 20 | Chaplain "Cassius Severus" [War], Assault Squad (Jump Pack) [War], Assault Squad (Jump Pack + Flame) [War], Assault Squad (Jump Pack Eviscerator) [War] … (+37) | Assault Rifle, Automatic Bazooka, Claws, Dual Heavy Rocket Punch … (+15) | 7 |  |
| 34 | FOLLOW ME | NULL (übergreifend) | 2 | 0 | Vasiliy [Dus], Commissar "Gregor Schwarz" [War] |  | 1 |  |
| 35 | GENERAL | NULL (übergreifend) | 10 | 2 | Captain "Lucius Corvinus" [War], The Desert Fox [Dus], Iron Joe [Dus], General Grievous [Sta] … (+6) | Laser Pistol, Pistol [variant 2] | 6 |  |
| 36 | GORILLA | NULL (übergreifend) | 7 | 7 | Gorilla Pioneer Squad [Dus], Gorilla Squad [Dus], Jacob [Dus], Markus [Dus] … (+3) | Circular Saw, Deadly Punch, Flammfaust, Heavy Panzer Gloves … (+3) | 0 |  |
| 37 | GRAPPLE | NULL (übergreifend) | 0 | 10 |  | Combat Claw (Front), Dog Bite, Dual Combat Claw (Front), Hyena Bite … (+6) | 0 |  |
| 38 | HALF-TRACKED MOVE | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 39 | HELICOPTER | NULL (übergreifend) | 14 | 9 | Seahorse [Dus], Flying Banana [Dus], Air Ambulance [Dus], Assaulter [Dus] … (+10) | Bomb (Front), Dual Gatling Gun, Dual Machinegun, Dual Medium Guns (Front) … (+3) | 0 |  |
| 40 | INFANTRY ACE | NULL (übergreifend) | 11 | 6 | Autarch Wayleaper (Banshee Blade) [War], Diver [Dus], Diver [Dus], Rolf [Dus] … (+7) | Auto Grenade Launcher, Guandao, Modified Assault Rifle, Pistol [variant 2] … (+2) | 6 |  |
| 41 | INTERROGATE | NULL (übergreifend) | 1 | 2 | Tina and Hyäne [Dus] | Hyena Bite, Pistol [variant 1] | 0 |  |
| 42 | JAMMER | NULL (übergreifend) | 1 | 0 | Storch [Dus] |  | 0 |  |
| 43 | KILLING SPREE | NULL (übergreifend) | 7 | 2 | Johnny One-Eye [Dus], Angela [Dus], Luisa [Dus], Clone Trooper Captain Rex [Sta] … (+3) | Pistol [variant 1], Recoilless Rifle | 2 |  |
| 44 | LARGE ORDNANCE | NULL (übergreifend) | 0 | 2 |  | Gliding Bomb (Front), Quad Autocannons (Front) | 0 |  |
| 45 | LASER WEAPONS | NULL (übergreifend) | 0 | 7 |  | Twin Lascannon, Lascannon, Bright lance, Twin Bright Lance … (+3) | 9 |  |
| 46 | LESSER MYTHOS CREATURES | NULL (übergreifend) | 1 | 2 | Mi-Go Assault Squad [Dus] | Claws, Fungi From Yuggoth | 0 |  |
| 47 | LONER | NULL (übergreifend) | 6 | 3 | The Chef [Dus], Angela [Dus], Cad Bane [Sta], B2-HA4 [Sta] … (+2) | Dual Blowtorches, Kitchen Knives, Pistol [variant 1] | 1 |  |
| 48 | LUCKY | NULL (übergreifend) | 8 | 8 | Crazy Jimmy [Dus], Jack [Dus], The Chef [Dus], The Priest [Dus] … (+4) | .45 ACP Pistol, Auto Grenade Launcher, BAR Automatic Rifle, Dual Blowtorches … (+4) | 0 |  |
| 49 | MAKESHIFT REPAIR | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 50 | MECHANIC | NULL (übergreifend) | 12 | 5 | Gilmore [Dus], Mickey ARV [Dus], Rosie [Dus], Loth [Dus] … (+8) | BAR Automatic Rifle, Dual Combat Claw (Front), Heavy Machinegun, Paired Claws (Front) … (+1) | 4 |  |
| 51 | MEDEVAC | NULL (übergreifend) | 1 | 0 | Air Ambulance [Dus] |  | 0 |  |
| 52 | MERCENARY | NULL (übergreifend) | 16 | 20 | Militzsquad [War], Emma [Dus], Justine & Co [Dus], Luisa [Dus] … (+12) | .45 ACP Pistol, Auto Grenade Launcher, BAR Automatic Rifle, Demo Charge … (+10) | 1 |  |
| 53 | MINDLESS | NULL (übergreifend) | 1 | 0 | Zombie Squad [Dus] |  | 0 |  |
| 54 | MOVE AND FIRE | NULL (übergreifend) | 7 | 10 | Tom [Dus], USMC Rifle Squad [Dus], Lara [Dus], Manfred [Dus] … (+3) | Assault Rifle, BAR Automatic Rifle, Dual Machineguns, Old Submachine Gun … (+6) | 0 |  |
| 55 | MYTHOS CREATURE | NULL (übergreifend) | 2 | 4 | Spawn of Cthulhu [Dus], Avatar of Nyarlathotep [Dus] | Claws, Eldritch Fire (Turret), Psychic Scream (Turret) | 0 |  |
| 56 | NAVAL UNIT | NULL (übergreifend) | 1 | 1 | LCM-46 [Dus] | Heavy Machinegun | 0 |  |
| 57 | NOTHIN???S EASY | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 58 | OFFICER | NULL (übergreifend) | 35 | 11 | Captain "Lucius Corvinus" [War], Autarch (Energie Schild) [War], Lieutenant "Konrad Falkenberg" [War], Action Jackson [Dus] … (+31) | BAR Automatic Rifle, Demo Charge, Dual Machetes, Grenade Launcher … (+7) | 13 |  |
| 59 | PASSENGERS | NULL (übergreifend) | 8 | 0 | Wave Serpent (Bright Lance) [War], Wave Serpent (Shuriken Cannon) [War], Falcon (Scatter Laser) [War], Falcon (Bright Lance) [War] … (+4) |  | 3 |  |
| 60 | PILOT | NULL (übergreifend) | 4 | 4 | Jack [Dus], Tom [Dus], Gregory & Izzy [Dus], Nikolai [Dus] | BAR Automatic Rifle, Izzy's Bite, Pistol [variant 2], Submachine Gun | 0 |  |
| 61 | PSYCHIC SCREAM | NULL (übergreifend) | 0 | 3 |  | Claws, Eldritch Fire (Turret), Psychic Scream (Turret) | 0 |  |
| 62 | RADIATION | NULL (übergreifend) | 0 | 9 |  | Meltagun, Radiation Beam, Dragon fusion gun, Dragon fusion pistol … (+5) | 4 |  |
| 63 | RED BANNER | NULL (übergreifend) | 1 | 0 | Vasiliy [Dus] |  | 0 |  |
| 64 | RESURRECTION | NULL (übergreifend) | 1 | 0 | Totenmeister [Dus] |  | 0 |  |
| 65 | SAVAGE ANIMAL | NULL (übergreifend) | 0 | 5 |  | Dog Bite, Hyena Bite, Izzy's Bite, Pistol [variant 1] … (+1) | 0 |  |
| 66 | SEALIFTER | NULL (übergreifend) | 1 | 1 | LCM-46 [Dus] | Heavy Machinegun | 0 |  |
| 67 | SMALL VEHICLES | NULL (übergreifend) | 6 | 0 | Bike Squad (Bolter) [War], Bike Squad (Plasma) [War], Attack Bike (Heavy Bolter) [War], Attack Bike (Multi-Melta) [War] … (+2) |  | 0 |  |
| 68 | SMOKE LAUNCHERS | NULL (übergreifend) | 39 | 31 | Bulldog [Dus], Devastator [Dus], Fireball [Dus], Long Tom II [Dus] … (+35) | Anti-Tank Gun, Assault Phaser Gun (Front), Combat Claw (Front), Dual Anti-Aircraft Guns … (+22) | 0 |  |
| 69 | SPY | NULL (übergreifend) | 5 | 6 | The Chef [Dus], The Priest [Dus], Bull's Eye [Dus], Angela (Spy) [Dus] … (+1) | Demo Charge, Dual Blowtorches, Dynamite, Kitchen Knives … (+2) | 0 |  |
| 70 | SPORES (FUNGI FROM YUGGOTH) | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 71 | STEEL GUARD | NULL (übergreifend) | 10 | 7 | Steel Guards Anti-Infantry Squad [Dus], Steel Guards Anti-Tank Squad [Dus], Steel Guards Assault Squad [Dus], Steel Guards Command Squad [Dus] … (+6) | Dual Machineguns [variant 2], Heavy Shotgun, Heavy Sniper Rifle, RPG-12 … (+3) | 0 |  |
| 72 | STRONGPOINT | NULL (übergreifend) | 6 | 6 | Dual Field Phaser [Dus], Field Phaser [Dus], Dual Field Laser Gun [Dus], Field Laser Gun [Dus] … (+2) | Assault Rifle, BAR Automatic Rifle, Dual Laser Gun, Dual Phaser Gun … (+2) | 0 |  |
| 73 | SUPERHUMANS | NULL (übergreifend) | 1 | 0 | General Grievous [Sta] |  | 3 |  |
| 74 | SUPPORT WEAPON | NULL (übergreifend) | 27 | 22 | Heavy Weapons Team (Autocannon) [War], Heavy Weapons Team (Lascannon) [War], Heavy Weapons Team (Mortar) [War], Dual Field Phaser [Dus] … (+23) | Anti-Tank Gun, Assault Rifle, BAR Automatic Rifle, Dog Bite … (+18) | 3 |  |
| 75 | TAKE AIM | NULL (übergreifend) | 2 | 0 | Nikolai [Dus], B2-HA4 [Sta] |  | 1 |  |
| 76 | TRACKED | NULL (übergreifend) | 21 | 15 | Pershing II [Dus], Pershing III [Dus], Wolverine II [Dus], Wolverine III [Dus] … (+17) | Anti-Tank Gun, Anti-Tank Gun (Turret) [variant 1], Dual Triple Recoilless Guns (Turret), Heavy Howitzer (Turret) … (+11) | 0 |  |
| 77 | TRAILBLAZER | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 78 | WHEELED | Dust 1947 | 13 | 9 | Command Truck [Dus], Command Truck [Dus], Transport Truck [Dus], Gun Truck [Dus] … (+9) | Anti-Aircraft Gun (Turret), Dual Anti-Aircraft Guns, Flamethrower, Heavy Machinegun … (+5) | 0 |  |
| 79 | ZOMBIE | NULL (übergreifend) | 7 | 8 | Frank von Stein [Dus], Grenadier X [Dus], Totenmeister [Dus], Zombie Grenadier Squad [Dus] … (+3) | Circular Saw, Dual Claws, Mine, Panzer Gloves … (+4) | 0 |  |
| 80 | LARGE VEHICLES | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 81 | HUGE VEHICLES | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 82 | PHASER WEAPONS | NULL (übergreifend) | 0 | 5 |  | Plasma Pistol, Plasma Cannon, Plasma Gun, Twin Plasma Gun … (+1) | 4 |  |
| 84 | ARTILLERY WEAPONS | NULL (übergreifend) | 0 | 0 |  |  | 0 |  |
| 85 | Psyker | Warhammer 40k | 6 | 0 | Warlocks [War], Primaris Psyker "Erasmus Veyr" [War], Spiritseer [War], Farseer [War] … (+2) |  | 8 |  |
| 2147483733 | TESLA | Dust 1947 | 0 | 19 |  | Dual Light Tesla Gun (Front), Dual Machineguns [variant 2], Heavy Machinegun, Heavy Tesla Gun … (+15) | 4 |  |
| 2147483734 | LARGE VEHICLE | Dust 1947 | 21 | 17 | Bulldog [Dus], Pershing II [Dus], Pershing III [Dus], Six Shooter [Dus] … (+17) | Anti-Aircraft Gun (Turret), Dual Anti-Aircraft Guns, Dual Anti-Tank Guns, Dual Machineguns … (+13) | 0 |  |
| 2147483735 | HUGE VEHICLE | Dust 1947 | 7 | 11 | Devastator [Dus], Fireball [Dus], Long Tom II [Dus], Mobile HQ [Dus] … (+3) | Assault Phaser Gun (Front), Dual Anti-Tank Guns, Dual Heavy Machineguns (Turret), Dual Machineguns (Turret) … (+5) | 0 |  |
| 2147483736 | ADVANCED REACTIVE FIRE | Dust 1947 | 20 | 26 | Mobile HQ [Dus], Rattler [Dus], Sergeant Victory [Dus], Skysweeper [Dus] … (+16) | BAR Automatic Rifle, Dual Anti-Aircraft Guns, Dual Anti-Aircraft Guns (Turret), Dual Machineguns … (+14) | 0 |  |
| 2147483737 | AIRMOBILE | Dust 1947 | 20 | 5 | Aleksei (TSh) [Dus], Anatoly (TSh) [Dus], GRAND'MA [Dus], Maksim [Dus] … (+16) | Dual Gatling Gun, Dual Light Tesla Gun (Front), Machinegun, Quad Anti-Aircraft Guns … (+1) | 0 |  |
| 2147483738 | COMBAT MEDIC | Dust 1947 | 2 | 2 | Costa [Dus], Emma [Dus] | .45 ACP Pistol, BAR Automatic Rifle | 0 |  |
| 2147483739 | FLAME | Dust 1947 | 0 | 23 |  | Flamethrower, Claws, Dual Blowtorches, Dual Heavy Flamethrower … (+17) | 0 |  |
| 2147483740 | RAID | Dust 1947 | 9 | 4 | Gun Truck [Dus], Assault Truck [Dus], Assault Truck [Dus], BARC Speeder + Sidecar [Sta] … (+5) | Heavy Machinegun, Phaser Gun, Recoilless Gun (Front), Twin Heavy Machinegun (Turret) | 2 | **ja** |
| 2147483741 | PASSENGERS (2) | Dust 1947 | 2 | 2 | Assault Truck [Dus], Assault Truck [Dus] | Heavy Machinegun, Twin Heavy Machinegun (Turret) | 0 |  |
| 2147483742 | SPORES | Dust 1947 | 0 | 2 |  | Claws, Fungi From Yuggoth | 0 |  |
| 2147483743 | PASSENGERS (18) | Dust 1947 | 1 | 2 | Flying Banana [Dus] | Dual Machinegun | 0 |  |
| 2147483744 | Ace Air Pilot | Dust 1947 | 2 | 2 | The Bloody Baron [Dus], Red Ace [Dus] | Laser Pistol, Pistol [variant 2] | 0 |  |
| 2147483745 | Ace Gunner | Dust 1947 | 1 | 2 | Gregory & Izzy [Dus] | Izzy's Bite, Pistol [variant 2] | 0 |  |
| 2147483746 | Ace Pilot | Dust 1947 | 3 | 2 | Crazy Jimmy [Dus], Panzerprinz [Dus], Koshka [Dus] | Pistol [variant 1], Pistol [variant 2] | 0 |  |
| 2147483747 | Air Alert | Dust 1947 | 2 | 5 | Mobile HQ [Dus], Controller [Dus] | Heavy Machinegun, Quad Heavy Machinegun, Submachine Gun | 0 |  |
| 2147483748 | Air Assault | Dust 1947 | 4 | 1 | Nastasia [Dus], Nikita [Dus], Nina [Dus], Nikita [Dus] | Dual Quad Heavy Machineguns (Front) | 0 |  |
| 2147483749 | Airborne | Dust 1947 | 20 | 20 | Fallschirm RSO/Flak 3 [Dus], Fallschirm RSO/Laserkanone [Dus], Fallschirm RSO/Pak 40 [Dus], Fallschirmjäger Anti-Aircraft Squad [Dus] … (+16) | Anti-Tank Gun, Demo Charge, Dual Laser Gun, Dual Rocket Launcher … (+12) | 0 | **ja** |
| 2147483750 | Airlifter | Dust 1947 | 1 | 1 | Carrier [Dus] | Quad Heavy Machinegun | 0 |  |
| 2147483751 | Artillery | Dust 1947 | 0 | 27 |  | Mortar, Anti-Tank Gun, Assault Rifle, BAR Automatic Rifle … (+15) | 2 |  |
| 2147483752 | Crazy Jimmy | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483753 | Cutting | Dust 1947 | 0 | 4 |  | Chainsaw, Circular Saw, Dual Chainsaws, Power Drill | 0 |  |
| 2147483754 | Get Moving You... | Dust 1947 | 2 | 1 | Iron Joe [Dus], Obi-Wan Kenobi [Sta] | Pistol [variant 2] | 2 | **ja** |
| 2147483755 | GRENADE | Dust 1947 | 0 | 55 |  | Assault Rifle, Auto Grenade Launcher, Automatic Bazooka, Automatic Rifle … (+48) | 7 |  |
| 2147483756 | Half-Tracked | Dust 1947 | 3 | 1 | Hanomag [Dus], Kommandowagen [Dus], Pakwagen 251 [Dus] | Anti-Tank Gun | 0 |  |
| 2147483757 | Head Shot | Dust 1947 | 1 | 1 | Cad Bane [Sta] | Pistol [variant 1] | 1 | **ja** |
| 2147483758 | Laser | Dust 1947 | 0 | 26 |  | Assault Rifle, Dual Knives, Dual Laser Gun, Dual Machineguns … (+16) | 2 |  |
| 2147483759 | Mechanic Crew | Dust 1947 | 1 | 1 | Justine & Co [Dus] | Mechanics' Tools | 0 |  |
| 2147483760 | Nothin's Easy | Dust 1947 | 2 | 1 | Frank [Dus], Commissar "Gregor Schwarz" [War] | Bare Knuckles | 1 | **ja** |
| 2147483761 | Passengers (12) | Dust 1947 | 18 | 3 | Stummel [Dus], Sturmluther [Dus], Rhino Transport Tank [War], Razorback Transport Tank (Lascannon) [War] … (+14) | Dual Anti-Aircraft Guns, Dual Machineguns, Howitzer (Front) | 0 | **ja** |
| 2147483762 | Passengers (3) | Dust 1947 | 1 | 0 | Kommandowagen [Dus] |  | 0 |  |
| 2147483763 | Passengers (6) | Dust 1947 | 12 | 14 | Fireball [Dus], Mobile HQ [Dus], Punisher [Dus], Command Truck [Dus] … (+8) | Anti-Aircraft Gun (Turret), Dual Anti-Tank Guns, Dual Gatling Gun, Dual Heavy Machineguns (Turret) … (+8) | 0 | **ja** |
| 2147483764 | Phaser | Dust 1947 | 0 | 17 |  | Assault Phaser Gun (Front), BAR Automatic Rifle, Dual Heavy Machineguns (Turret), Dual Machineguns (Turret) … (+11) | 0 |  |
| 2147483765 | Pilot: Bloody Baron | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483766 | Pilot: Demolisher | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483767 | Pilot: Koshka | Dust 1947 | 1 | 0 | GRAND'MA [Dus] |  | 0 |  |
| 2147483768 | Pilot: Luisa | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483769 | Pilot: Nikolai | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483770 | Pilot: Red Ace | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483771 | Pilot: Sigrid | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483772 | Pilot: Snow Lynx | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483773 | Pilot: Tom | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483774 | Possessed | Dust 1947 | 2 | 3 | Lilith [Dus], Lilith (Possessed) [Dus] | Abomination's Bite, Old Submachine Gun, Sacrificial Dagger | 0 |  |
| 2147483775 | Power Scope | Dust 1947 | 3 | 4 | Bull's Eye [Dus], Steel Guards Sniper Squad [Dus], Silence [Dus] | Demo Charge, Heavy Sniper Rifle, Pistol [variant 2], Steel Glove | 0 |  |
| 2147483776 | Quick Recovery | Dust 1947 | 1 | 2 | Galeazzo [Dus] | Demo Charge, Submachine Gun | 0 |  |
| 2147483777 | Radar | Dust 1947 | 2 | 3 | Geist [Dus], Hexe [Dus] | Dual Autocannons (Turret), Gliding Bomb (Front), Quad Autocannons (Front) | 0 |  |
| 2147483778 | Reload | Dust 1947 | 0 | 16 |  | Anti-Tank Gun, Dual Laser Gun, Dual Rocket Launcher, Dual Triple RPG … (+10) | 4 |  |
| 2147483779 | Salvo | Dust 1947 | 0 | 13 |  | Assault Rifle, Dual Light Tesla Gun (Front), Dual Machineguns, Dual Medium Phaser Guns (Front) … (+9) | 2 |  |
| 2147483780 | SCOUT | Dust 1947 | 37 | 31 | Allied Heavy Commando Kill Squad [Dus], Allied Heavy Commando Kill Squad [Dus], Fireball [Dus], Machete Mack [Dus] … (+33) | Anti-Aircraft Gun (Turret), Assault Rifle, Automatic Rifle, BAR Automatic Rifle … (+24) | 0 | **ja** |
| 2147483781 | Sibling: The Dragon | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483782 | Sibling: The Phoenix | Dust 1947 | 0 | 0 |  |  | 0 |  |
| 2147483783 | Small Vehicle | Dust 1947 | 3 | 0 | BA-64D [Dus], BARC Speeder Squad [Sta], STAP (Single Trooper Aerial Platform) Squad [Sta] |  | 0 | **ja** |
| 2147483784 | SNIPER | Dust 1947 | 0 | 13 |  | Assault Rifle, Automatic Rifle, Crossbow, Demo Charge … (+9) | 0 |  |
| 2147483785 | Spotter | Dust 1947 | 4 | 2 | Ranger Sniper Squad [Dus], USMC Sniper Squad [Dus], Desert Scorpions Sniper Squad [Dus], Sturmgrenadier Sniper Squad [Dus] | Assault Rifle, Automatic Rifle | 0 |  |
| 2147483786 | Stealth | Dust 1947 | 0 | 3 |  | Crossbow, Machette & Dagger, Pistol [variant 2] | 0 |  |
| 2147483787 | Super Human | Dust 1947 | 2 | 2 | Sergeant Victory [Dus], Winter Child [Dus] | Sucker Punch, VK Pistol | 0 |  |
| 2147483788 | Trail Blazer | Dust 1947 | 2 | 4 | Machete Mack [Dus], Christoph [Dus] | BAR Automatic Rifle, Dual Machetes, Panzerfaust 100, Pistol [variant 2] | 0 |  |
| 2147483789 | Volley | Dust 1947 | 0 | 13 |  | Bomb (Front), Dual Gatling Gun, Heavy Bomb (Front), Light Bomb (Front) … (+9) | 0 |  |
| 2147483790 | Wire Guided | Dust 1947 | 0 | 3 |  | Quad Autocannons (Front), X-4 Missile (Front), Hellstrike Missiles | 0 |  |
| 2147483791 | REPULSOR | Star Wars | 1 | 0 | AAT – Armored Assault Tank [Sta] |  | 3 |  |
| 2147483792 | EXPERT: DC-15S Blaster Carbine | Star Wars | 1 | 0 | Clone Trooper Commander Cody [Sta] |  | 1 |  |
| 2147483793 | EXPERT: DC-17 Blaster Pistol | Star Wars | 2 | 0 | Clone Trooper Captain Rex [Sta], Padmé Amidala [Sta] |  | 1 |  |
| 2147483794 | EXPERT: Lightsaber | NULL (übergreifend) | 6 | 0 | Obi-Wan Kenobi [Sta], Anakin Skywalker [Sta], Darth Maul [Sta], Count Dooku [Sta] … (+2) |  | 2 |  |
| 2147483795 | Smoke Granades | Dust 1947 | 2 | 0 | Karl the Hammer [Dus], Steel Guards Close Combat Squad [Dus] |  | 0 |  |
| 2147483796 | ROCKET PACK | Dust 1947 | 2 | 0 | Karl the Hammer [Dus], Steel Guards Close Combat Squad [Dus] |  | 0 |  |
| 2147483797 | Raid | NULL (übergreifend) | 6 | 0 | Bike Squad (Bolter) [War], Bike Squad (Plasma) [War], Attack Bike (Heavy Bolter) [War], Attack Bike (Multi-Melta) [War] … (+2) |  | 0 |  |
| 2147483798 | VEHICLE SQUADRON | NULL (übergreifend) | 4 | 0 | Bike Squad (Bolter) [War], Bike Squad (Plasma) [War], BARC Speeder Squad [Sta], STAP (Single Trooper Aerial Platform) Squad [Sta] |  | 0 |  |
| 2147483800 | Deadly | Warhammer 40k | 0 | 2 |  | Death spinner, Death Weavers | 1 |  |
| 2147483801 | Energy Shield | Warhammer 40k | 1 | 0 | Autarch (Energie Schild) [War] |  | 3 |  |
| 2147483802 | Teleport | Warhammer 40k | 9 | 0 | Autarch (Death Spinner) [War], Autarch (Dragon Fusion Gun) [War], Warp Spiders [War], Warp Spiders (Death Weavers) [War] … (+5) |  | 1 |  |
| 2147483803 | Mastery | Warhammer 40k | 1 | 0 | Farseer [War] |  | 1 |  |
| 2147483804 | Flyover | Warhammer 40k | 0 | 0 |  |  | 0 |  |
| 2147483805 | Flyover : Grenade | Warhammer 40k | 0 | 0 |  |  | 0 |  |
| 2147483806 | Command Squad | Warhammer 40k | 4 | 0 | Infantry Command Squad [War], Tempestus Infantry Command Squad [War], Company Command Squad [War], Command Squad [War] |  | 3 |  |
| 2147483807 | EXPERT: Chainsword | Warhammer 40k | 2 | 0 | Commissar "Gregor Schwarz" [War], Ministorum Priest "Matthias Dorn" [War] |  | 1 |  |
| 2147483808 | Company Banner | Warhammer 40k | 2 | 0 | Company Command Squad [War], Command Squad [War] |  | 3 |  |
| 2147483809 | Assault Shield | Warhammer 40k | 1 | 0 | Command Squad [War] |  | 2 |  |
| 2147483810 | EXPERT: Twin Blaster Pistols | Star Wars | 1 | 0 | Cad Bane [Sta] |  | 1 |  |
| 2147483811 | EXPERT: Chainaxe | Warhammer 40k | 0 | 0 |  |  | 0 |  |
| 2147483812 | EXPERT: Energie Fist | Warhammer 40k | 3 | 0 | Captain "Lucius Corvinus" [War], Chaplain "Cassius Severus" [War], Brakk „Eisenfaust“ [War] |  | 2 |  |
| 2147483813 | EXPERT: Energie Sword | Warhammer 40k | 7 | 0 | Lieutenant "Konrad Falkenberg" [War], Captain"	Konrad von Falkenhorst" [War], Lieutenant "Emil Falkner" [War], Lieutenant "Marcus Drusus" [War] … (+3) |  | 5 |  |
| 2147483814 | EXPERT: Energie Axe | Warhammer 40k | 2 | 0 | Lieutenant "Titus Varro" [War], Veteranensergeant "Decimus Scaevola" [War] |  | 2 |  |
| 2147483815 | EXPERT: Bolt Pistol | Warhammer 40k | 15 | 0 | Captain "Lucius Corvinus" [War], Chaplain "Cassius Severus" [War], Lieutenant "Konrad Falkenberg" [War], Commissar "Gregor Schwarz" [War] … (+11) |  | 6 |  |
| 2147483816 | EXPERT: Plasma Pistol | Warhammer 40k | 0 | 0 |  |  | 0 |  |
| 2147483817 | EXPERT: Crozius Arcanum | Warhammer 40k | 1 | 0 | Librarian "Octavius Aelianus" [War] |  | 2 |  |
| 2147483818 | EXPERT: Enginseer Axe | Warhammer 40k | 2 | 0 | Tech-Priest Enginseer "Magos Hestian-47" [War], Techmarine "Vulcanus Ferratus" [War] |  | 4 |  |
| 2147483819 | EXPERT: Servo-Arm | Warhammer 40k | 2 | 0 | Tech-Priest Enginseer "Magos Hestian-47" [War], Techmarine "Vulcanus Ferratus" [War] |  | 4 |  |

## Systemübergreifende Nutzung (Regel-System ≠ System der Einheiten)
14 Regeln: #12 BERSERK, #15 BRAVE, #16 CAMOUFLAGE, #17 CHARGE, #19 COMMAND SQUAD, #2147483740 RAID, #2147483749 Airborne, #2147483754 Get Moving You..., #2147483757 Head Shot, #2147483760 Nothin's Easy, #2147483761 Passengers (12), #2147483763 Passengers (6), #2147483780 SCOUT, #2147483783 Small Vehicle


## Unbenutzte Regeln (27)
#1 ARMOR 3, #2 FAST, #5 AMPHIBIOUS, #24 DESERT FOX, #38 HALF-TRACKED MOVE, #49 MAKESHIFT REPAIR, #57 NOTHIN???S EASY, #70 SPORES (FUNGI FROM YUGGOTH), #77 TRAILBLAZER, #80 LARGE VEHICLES, #81 HUGE VEHICLES, #84 ARTILLERY WEAPONS, #2147483752 Crazy Jimmy, #2147483765 Pilot: Bloody Baron, #2147483766 Pilot: Demolisher, #2147483768 Pilot: Luisa, #2147483769 Pilot: Nikolai, #2147483770 Pilot: Red Ace, #2147483771 Pilot: Sigrid, #2147483772 Pilot: Snow Lynx, #2147483773 Pilot: Tom, #2147483781 Sibling: The Dragon, #2147483782 Sibling: The Phoenix, #2147483804 Flyover, #2147483805 Flyover : Grenade, #2147483811 EXPERT: Chainaxe, #2147483816 EXPERT: Plasma Pistol

Unbenutzt = keine Einheit, keine Waffe. Löschen hätte keine Zuordnungsverluste (aber: Code-Namensbezüge prüfen, `bonus_factor` irrelevant).

## Auswirkungen einer Zusammenführung
- Umhängen der Zuordnungen vor dem Löschen (Cascade!); bei Zielregel evtl. bereits vorhandene Zuordnung → Doppelzeile (bei `unit_rules` ohne UNIQUE-Constraint möglich, bei `weapon_rules` existieren bereits 42 Doppelpaare).
- Unterschiedliche `bonus_factor` ändern Einheitenpunkte; vor Merge Punkte aller betroffenen Einheiten vergleichen.
- Gespeicherte Armeen sind über Einheiten betroffen (Punkte-/Validierungsänderung).
- `weapons.game_system_id` ist unzuverlässig; Systemzuordnung stattdessen über Einheiten/Fraktionen prüfen.
