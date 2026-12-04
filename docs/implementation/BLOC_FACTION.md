# Bloc Factions (`factions.bloc_faction`)

## Concept

`factions.bloc_faction BOOLEAN NOT NULL DEFAULT false`

* `false` (default): units of the faction are regular faction units.
* `true`: **all** units of that faction count rule-wise as *bloc units* of the faction's bloc.
  The unit's real `faction_id` is unchanged; there is **no** flag on `units`.
  Every unit still belongs to exactly one faction.

Bloc units are available to every army of the same bloc (the unit list of an army is already
`factions.bloc_id = army.bloc_id`, so no list change was necessary).

## Database

* Migration: `backend/database/migration_add_faction_bloc_faction.sql` (idempotent, guarded via
  `INFORMATION_SCHEMA`; existing factions become `false`). Must be applied by Dust-Ops.
* Base schema: `backend/database/schema.sql` (`factions.bloc_faction`).
* Import scripts (`import_units.php`, `batch_import.php`, ...) only look up factions by name and never create
  them, so no import/seed change was required. There is no faction copy/export function.

## API

* `admin_api.php?action=factions.list|create|update` read/write `bloc_faction` (boolean in JSON; missing = false).
* `army_api.php`: `factions.list` and `unit.get` (`bloc_faction`), `unit.list` and the units of `armies.get`
  (`bloc_faction` joined from the unit's faction) expose the flag. `army.analyze` additionally returns
  `faction_bonus.bloc_bonus_eligible`; the validation payload contains `pureBlocForce`.

## Admin UI

`FactionManager.js`: checkbox **Bloc Faction** ("All units belonging to this faction are treated as bloc units
for army composition and bonus point calculation."), default unchecked on create, stored value on edit,
"Bloc Faction" column with a `Bloc` badge in the overview.

## Bonus point rules (army validation)

Implemented identically in `backend/army_validation.php` (authoritative) and
`dust1947-frontend/src/armyValidation.js` (fallback). Unchanged: mercenary/captured handling, 75 % threshold,
bonus = 10 % of the points limit, bonus only for heroes (rules 3-7), rule 1 (off-bloc units).

| Aspect | Behaviour |
| --- | --- |
| Faction share (rule 3) | Only **regular** units count toward the dominant faction's AP; bloc units never do. Denominator = all army AP (as before). |
| Foreign faction (rule 4) | Bloc units whose `bloc_id` equals the army's bloc are **not** foreign. Regular units of another faction still prevent the Faction Force. |
| Faction bonus | Regular dominant faction >= 75 % and no foreign units -> Faction Force, bonus 10 %, even with own-bloc bloc units. |
| Pure bloc army (new) | All non-mercenary, non-captured units are bloc units of the army's bloc (>= 1) -> `pureBlocForce`, bonus 10 % of the limit (forceType stays `Bloc Force`). |
| Bonus heroes (rule 7) | Bonus AP above the limit must be covered by eligible heroes: heroes of the dominant faction, bloc heroes of the army's bloc (also existing "hero of army bloc" clause), mercenary heroes in a pure mercenary force. |
| Foreign bloc | A bloc unit of a different bloc is never accepted because of the flag: rule 1 still applies, it never counts as own-bloc, never makes a pure bloc army and is not an eligible bonus hero. |
| Legacy data | A missing/0 flag = regular; existing army lists validate exactly as before. |

### Open domain questions

1. The repository only contains the 11-page Dust 1947 v1.1 PDF, which has no army-building rules.
   Bloc-unit semantics were derived from the task description and the existing validation (rules 1-7).
2. "Bloc bonus" for a pure bloc army is interpreted as the same 10 % hero-only bonus as the Faction bonus.
   Official numbers for the bloc bonus (if different) need confirmation.
3. Share denominator: bloc units stay in the total AP (so they dilute the regular share). The alternative
   (excluding bloc AP from the denominator) would make 60 regular + 40 bloc a Faction Force.
4. Mixed army with regular faction < 75 % plus bloc units remains a plain "Bloc Force" without bonus.
5. Mercenary units with a bloc faction remain mercenaries (merc rules win).

## Tests

* Frontend: `src/armyValidation.test.js` (bloc faction describe), `src/components/admin/FactionManager.test.js`,
  `src/blocFactionMigration.test.js` (static migration/schema check).
* Backend: `php backend/army_validation.test.php`.
