<?php
// Miniature stock check for the CURRENTLY SELECTED army only.
// No reservations: other armies are never read and the inventory is never
// changed by army edits.

/**
 * Pure calculation (no DB access).
 *
 * @param array $armyUnits    rows with unit_id, unit_name, quantity (army_units)
 * @param array $compositions unit_id => [ ['miniature_type_id','name','faction_name','quantity'], ... ]
 * @param array $inventory    miniature_type_id => quantity (missing key = 0)
 */
function dust1947_calculate_miniature_stock(array $armyUnits, array $compositions, array $inventory): array {
    $unitCounts = [];
    $unitNames = [];
    foreach ($armyUnits as $row) {
        $unitId = (int)($row['unit_id'] ?? 0);
        $qty = max(0, (int)($row['quantity'] ?? 1));
        $unitCounts[$unitId] = ($unitCounts[$unitId] ?? 0) + $qty;
        $unitNames[$unitId] = $row['unit_name'] ?? ('#' . $unitId);
    }

    $needs = [];
    $undefinedUnits = [];
    foreach ($unitCounts as $unitId => $count) {
        $items = $compositions[$unitId] ?? [];
        if (!$items) {
            $undefinedUnits[] = ['unit_id' => $unitId, 'name' => $unitNames[$unitId], 'quantity' => $count];
            continue;
        }
        foreach ($items as $item) {
            $typeId = (int)$item['miniature_type_id'];
            if (!isset($needs[$typeId])) {
                $needs[$typeId] = [
                    'miniature_type_id' => $typeId,
                    'name' => $item['name'],
                    'faction_name' => $item['faction_name'] ?? null,
                    'needed' => 0,
                    'units' => [],
                ];
            }
            $needs[$typeId]['needed'] += $count * (int)$item['quantity'];
            $needs[$typeId]['units'][$unitNames[$unitId]] = true;
        }
    }

    $requirements = [];
    $missing = [];
    $totalNeeded = 0;
    foreach ($needs as $typeId => $need) {
        $inStock = max(0, (int)($inventory[$typeId] ?? 0));
        $row = [
            'miniature_type_id' => $typeId,
            'name' => $need['name'],
            'faction_name' => $need['faction_name'],
            'needed' => $need['needed'],
            'in_stock' => $inStock,
            'missing' => max(0, $need['needed'] - $inStock),
            'units' => array_keys($need['units']),
        ];
        $totalNeeded += $need['needed'];
        $requirements[] = $row;
        if ($row['missing'] > 0) $missing[] = $row;
    }
    usort($requirements, fn($a, $b) => strcasecmp($a['name'], $b['name']));
    usort($missing, fn($a, $b) => strcasecmp($a['name'], $b['name']));

    return [
        'requirements' => $requirements,
        'missing' => $missing,
        'undefined_units' => $undefinedUnits,
        'total_needed' => $totalNeeded,
        'has_shortage' => count($missing) > 0,
    ];
}

/** Loads composition + inventory for the units of one army and calculates. */
function dust1947_load_miniature_stock(mysqli $conn, array $armyUnits): array {
    $unitIds = array_values(array_unique(array_map('intval', array_column($armyUnits, 'unit_id'))));
    $compositions = [];
    $inventory = [];
    if ($unitIds) {
        $in = implode(',', $unitIds);
        $res = $conn->query("
            SELECT um.unit_id, um.miniature_type_id, um.quantity, mt.name, f.name AS faction_name
            FROM unit_miniatures um
            JOIN miniature_types mt ON mt.id = um.miniature_type_id
            LEFT JOIN factions f ON f.id = mt.faction_id
            WHERE um.unit_id IN ($in)
        ");
        foreach ($res->fetch_all(MYSQLI_ASSOC) as $r) {
            $compositions[(int)$r['unit_id']][] = $r;
        }
        $typeIds = [];
        foreach ($compositions as $items) {
            foreach ($items as $i) $typeIds[(int)$i['miniature_type_id']] = true;
        }
        if ($typeIds) {
            $tin = implode(',', array_keys($typeIds));
            $res = $conn->query("SELECT miniature_type_id, quantity FROM miniature_inventory WHERE miniature_type_id IN ($tin)");
            foreach ($res->fetch_all(MYSQLI_ASSOC) as $r) {
                $inventory[(int)$r['miniature_type_id']] = (int)$r['quantity'];
            }
        }
    }
    return dust1947_calculate_miniature_stock($armyUnits, $compositions, $inventory);
}
