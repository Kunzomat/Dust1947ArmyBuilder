<?php
// Standalone regression tests: no database, config, credentials or writes.
// php backend/army_validation.test.php
require_once __DIR__ . '/army_validation.php';

$checks = 0;
function checkArmy($condition, $message) {
    global $checks;
    $checks++;
    if (!$condition) throw new RuntimeException($message);
}
function armyTestUnit($overrides = []) {
    return array_merge([
        'army_unit_id' => 1, 'unit_id' => 500, 'unit_name' => 'Unit',
        'faction_id' => 1, 'bloc_id' => 1, 'type' => 'I', 'unit_points' => 10,
        'quantity' => 1, 'rule_names' => ['ARMOR 2'],
    ], $overrides);
}
function armyTestResult($units) {
    return dust1947_validate_army_composition(['id' => 1, 'bloc_id' => 1, 'points_limit' => 100], $units, [], []);
}
function armyTestRules($units) {
    return array_column(armyTestResult($units)['violations'], 'rule');
}

foreach (['H', 'HERO', 'I', 'V', 'A'] as $type) {
    foreach ([true, 1, '1', false, 0, '0', null] as $flag) {
        $unit = armyTestUnit(['type' => $type, 'is_unique' => $flag]);
        $expected = in_array($flag, [true, 1, '1'], true);
        foreach ([
            [$unit, array_merge($unit, ['army_unit_id' => 2])],
            [array_merge($unit, ['quantity' => '2'])],
        ] as $units) {
            checkArmy(in_array(15, armyTestRules($units), true) === $expected, "Rule 15: $type / " . var_export($flag, true));
        }
        checkArmy(!in_array(15, armyTestRules([$unit]), true), 'A single unique unit is allowed');
    }
}
$hero = armyTestUnit(['type' => 'H']);
$copies = [$hero, array_merge($hero, ['army_unit_id' => 2])];
checkArmy(armyTestResult($copies)['isValid'], 'Missing flag means generic hero duplicates allowed');
checkArmy(!in_array(15, armyTestRules([
    array_merge($hero, ['is_unique' => true]),
    array_merge($hero, ['army_unit_id' => 2, 'unit_id' => 501, 'is_unique' => true]),
]), true), 'Same display name with distinct unit identities is allowed');

$infantry = armyTestUnit(['army_unit_id' => 10, 'unit_id' => 10]);
$heroes = array_map(static fn($unit) => array_merge($unit, [
    'is_unique' => false, 'attached_to_army_unit_id' => 10,
]), $copies);
$rules = armyTestRules(array_merge([$infantry], $heroes));
checkArmy(in_array(17, $rules, true) && !in_array(15, $rules, true), 'Generic heroes still obey attachment maximum');
$siblings = array_map(static fn($unit) => array_merge($unit, ['rule_names' => ['ARMOR 2', 'SIBLINGS']]), $heroes);
checkArmy(armyTestResult(array_merge([$infantry], $siblings))['isValid'], 'Siblings exception is unchanged');
$uniqueSiblings = array_map(static fn($unit) => array_merge($unit, ['is_unique' => true]), $siblings);
$rules = armyTestRules(array_merge([$infantry], $uniqueSiblings));
checkArmy(in_array(15, $rules, true) && !in_array(17, $rules, true), 'Siblings does not override uniqueness');
$longType = array_map(static fn($unit) => array_merge($unit, ['type' => 'HERO']), $heroes);
checkArmy(!in_array(17, armyTestRules(array_merge([$infantry], $longType)), true), 'Do not broaden legacy hero predicate');

// --- bloc_faction (factions.bloc_faction exposed as unit.bloc_faction) ---
function blocTestRegular($points, $o = []) {
    static $n = 5000;
    return armyTestUnit(array_merge(['army_unit_id' => ++$n, 'unit_id' => $n, 'unit_points' => $points, 'bloc_faction' => 0], $o));
}
function blocTestBloc($points, $o = []) {
    return blocTestRegular($points, array_merge(['faction_id' => 5, 'bloc_faction' => 1], $o));
}
$r = armyTestResult([blocTestRegular(90), blocTestRegular(10, ['type' => 'H']), blocTestRegular(10, ['type' => 'H'])]);
checkArmy($r['forceType'] === 'Faction Force' && $r['bonusApAvailable'] === 10 && $r['isValid'], 'Regular army keeps faction bonus');

$r = armyTestResult([blocTestRegular(80), blocTestBloc(20)]);
checkArmy($r['forceType'] === 'Faction Force' && $r['bonusApAvailable'] === 10, 'Bloc units keep faction bonus');
$r = armyTestResult([blocTestRegular(80), blocTestBloc(20, ['bloc_faction' => 0])]);
checkArmy($r['forceType'] === 'Bloc Force' && $r['bonusApAvailable'] === 0, 'Same unit without flag is a foreign faction');

$r = armyTestResult([blocTestRegular(60), blocTestBloc(40)]);
checkArmy($r['forceType'] === 'Bloc Force' && abs($r['factionShare'] - 0.6) < 1e-9 && !$r['pureBlocForce'], 'Bloc units do not count toward 75% share');
$r = armyTestResult([blocTestRegular(75), blocTestBloc(25)]);
checkArmy($r['forceType'] === 'Faction Force', 'Exactly 75% regular share qualifies');

$r = armyTestResult([blocTestBloc(90), blocTestBloc(20, ['type' => 'H'])]);
checkArmy($r['pureBlocForce'] && $r['bonusApAvailable'] === 10 && $r['bonusApUsed'] === 10 && $r['isValid'], 'Pure bloc army gets bonus financed by bloc hero');
checkArmy(in_array(7, armyTestRules([blocTestBloc(60), blocTestBloc(50)]), true), 'Bloc bonus needs a hero');
$r = armyTestResult([blocTestBloc(60), blocTestRegular(50)]);
checkArmy(!$r['pureBlocForce'] && in_array(6, array_column($r['violations'], 'rule'), true), 'Bloc + regular is not pure bloc');

$r = armyTestResult([blocTestRegular(75), blocTestRegular(20, ['faction_id' => 2]), blocTestBloc(10)]);
checkArmy($r['forceType'] === 'Bloc Force' && $r['bonusApAvailable'] === 0, 'Foreign regular faction still blocks faction bonus');

$r = armyTestResult([blocTestRegular(90), blocTestBloc(20, ['type' => 'H'])]);
checkArmy($r['isValid'] && $r['bonusApUsed'] === 10, 'Bloc hero finances bonus points');
checkArmy(in_array(7, armyTestRules([blocTestRegular(90), blocTestBloc(20)]), true), 'Bloc infantry cannot finance bonus points');

$foreign = blocTestBloc(20, ['bloc_id' => 2, 'faction_id' => 6]);
$r = armyTestResult([blocTestRegular(80), $foreign]);
checkArmy(in_array(1, array_column($r['violations'], 'rule'), true) && $r['bonusApAvailable'] === 0, 'Foreign-bloc bloc unit still violates rule 1');
$r = armyTestResult([$foreign]);
checkArmy(in_array(1, array_column($r['violations'], 'rule'), true) && !$r['pureBlocForce'], 'Foreign-bloc bloc unit is no pure bloc army');

$legacy = [blocTestRegular(80), blocTestRegular(20, ['faction_id' => 2])];
$noFlag = array_map(static function ($u) { unset($u['bloc_faction']); return $u; }, $legacy);
checkArmy(armyTestResult($noFlag) === armyTestResult($legacy), 'Missing flag equals regular faction');

echo "Army validation: $checks checks passed.\n";
