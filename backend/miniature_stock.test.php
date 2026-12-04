<?php
// Standalone regression tests: no database, config, credentials or writes.
// php backend/miniature_stock.test.php
require_once __DIR__ . '/miniature_stock.php';

$checks = 0;
function checkStock($condition, $message) {
    global $checks;
    $checks++;
    if (!$condition) throw new RuntimeException($message);
}

$tactical = [
    ['miniature_type_id' => 1, 'name' => 'Space Marine mit Bolter', 'faction_name' => 'SM', 'quantity' => 3],
    ['miniature_type_id' => 2, 'name' => 'Sergeant', 'faction_name' => 'SM', 'quantity' => 1],
    ['miniature_type_id' => 3, 'name' => 'Space Marine mit Flammenwerfer', 'faction_name' => 'SM', 'quantity' => 1],
];
$compositions = [10 => $tactical, 11 => [$tactical[0]]];
$inventory = [1 => 10, 2 => 2, 3 => 1];
$byType = fn($r) => array_column($r['requirements'], null, 'miniature_type_id');

// 3 x Tactical Squad (example of the specification)
$r = dust1947_calculate_miniature_stock([['unit_id' => 10, 'unit_name' => 'Tactical Squad', 'quantity' => 3]], $compositions, $inventory);
$t = $byType($r);
checkStock($t[1]['needed'] === 9 && $t[1]['missing'] === 0, 'bolter enough');
checkStock($t[2]['needed'] === 3 && $t[2]['missing'] === 1, 'sergeant 1 missing');
checkStock($t[3]['needed'] === 3 && $t[3]['missing'] === 2, 'flamer 2 missing');
checkStock($r['has_shortage'] === true && count($r['missing']) === 2, 'two missing types');

// same unit in several army rows + different unit sharing a type: summed
$r = dust1947_calculate_miniature_stock([
    ['unit_id' => 10, 'unit_name' => 'Tactical Squad', 'quantity' => 1],
    ['unit_id' => 10, 'unit_name' => 'Tactical Squad', 'quantity' => 1],
    ['unit_id' => 11, 'unit_name' => 'Bolter Team', 'quantity' => 2],
], $compositions, $inventory);
checkStock($byType($r)[1]['needed'] === 12 && $byType($r)[1]['missing'] === 2, 'shared type summed across rows/units');
checkStock(count($byType($r)[1]['units']) === 2, 'both units listed');

// stock 0 and missing inventory row both count as 0
$r = dust1947_calculate_miniature_stock([['unit_id' => 11, 'unit_name' => 'Bolter Team', 'quantity' => 1]], $compositions, [1 => 0]);
checkStock($byType($r)[1]['in_stock'] === 0 && $byType($r)[1]['missing'] === 3, 'stock 0');
$r = dust1947_calculate_miniature_stock([['unit_id' => 11, 'unit_name' => 'Bolter Team', 'quantity' => 1]], $compositions, []);
checkStock($byType($r)[1]['in_stock'] === 0 && $r['has_shortage'], 'no inventory row = 0');

// composition not defined: reported explicitly, never "fully available", no requirements
$r = dust1947_calculate_miniature_stock([['unit_id' => 99, 'unit_name' => 'Ohne', 'quantity' => 2]], $compositions, $inventory);
checkStock($r['undefined_units'][0]['name'] === 'Ohne' && $r['undefined_units'][0]['quantity'] === 2, 'undefined unit reported');
checkStock($r['requirements'] === [] && $r['has_shortage'] === false, 'undefined unit adds no requirements');

// removing a unit / empty army: no requirements; inventory input is never modified
$before = $inventory;
$r = dust1947_calculate_miniature_stock([], $compositions, $inventory);
checkStock($r['requirements'] === [] && $r['undefined_units'] === [] && $inventory === $before, 'empty army');

// surplus stock is not a shortage
$r = dust1947_calculate_miniature_stock([['unit_id' => 11, 'unit_name' => 'Bolter Team', 'quantity' => 1]], $compositions, [1 => 50]);
checkStock($r['missing'] === [] && $r['has_shortage'] === false, 'surplus');

echo "miniature_stock tests passed ($checks checks)\n";
