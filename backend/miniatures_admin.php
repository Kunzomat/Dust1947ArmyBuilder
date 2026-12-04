<?php
// Miniature management endpoints. Included from admin_api.php after API-key auth.
//   miniature_types.list|create|update|delete       (master data, Admin; create/update accept weapon_ids)
//   unit_miniatures.get|set                         (unit composition, Admin)
//   miniature_inventory.list|set                    (stock, Miniaturenverwaltung)
// The game system of a type is derived from factions -> blocs.sytem_id.

function miniatureText($value, $field, $max, $required = true)
{
    if ($value === null && !$required) return null;
    if (!is_string($value) || preg_match('//u', $value) !== 1) {
        throw new InvalidArgumentException("$field must be text");
    }
    $text = trim(preg_replace('/\s+/u', ' ', $value));
    if (($required && $text === '') || preg_match_all('/./us', $text) > $max) {
        throw new InvalidArgumentException("$field is required and must not exceed $max characters");
    }
    return $text === '' ? null : $text;
}

function miniatureInt($value, $field, $min = 0, $max = 1000000)
{
    if ((!is_int($value) && !is_string($value)) || !preg_match('/^\d+$/D', (string)$value)
        || (int)$value < $min || (int)$value > $max) {
        throw new InvalidArgumentException("$field must be an integer between $min and $max");
    }
    return (int)$value;
}

function miniatureRows($conn, $filters)
{
    $where = [];
    $types = '';
    $params = [];
    if (($filters['game_system_id'] ?? '') !== '') {
        $where[] = 'b.sytem_id = ?';
        $types .= 'i';
        $params[] = (int)$filters['game_system_id'];
    }
    if (($filters['faction_id'] ?? '') !== '') {
        $where[] = 'mt.faction_id = ?';
        $types .= 'i';
        $params[] = (int)$filters['faction_id'];
    }
    if (trim((string)($filters['q'] ?? '')) !== '') {
        $where[] = 'mt.name LIKE ?';
        $types .= 's';
        $params[] = '%' . str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], trim($filters['q'])) . '%';
    }
    $sql = "
        SELECT mt.id, mt.name, mt.faction_id,
               f.name AS faction_name, b.sytem_id AS game_system_id, gs.name AS game_system_name,
               COALESCE(mi.quantity, 0) AS inventory_quantity,
               (SELECT GROUP_CONCAT(mw.weapon_id ORDER BY mw.weapon_id) FROM miniature_weapons mw WHERE mw.miniature_type_id = mt.id) AS weapon_ids
        FROM miniature_types mt
        JOIN factions f ON f.id = mt.faction_id
        LEFT JOIN blocs b ON b.id = f.bloc_id
        LEFT JOIN game_systems gs ON gs.id = b.sytem_id
        LEFT JOIN miniature_inventory mi ON mi.miniature_type_id = mt.id
        " . ($where ? 'WHERE ' . implode(' AND ', $where) : '') . "
        ORDER BY gs.name, f.name, mt.name";
    $stmt = $conn->prepare($sql);
    if ($params) $stmt->bind_param($types, ...$params);
    $stmt->execute();
    $rows = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
    foreach ($rows as &$r) {
        foreach (['id', 'faction_id', 'inventory_quantity'] as $k) $r[$k] = (int)$r[$k];
        $r['game_system_id'] = $r['game_system_id'] === null ? null : (int)$r['game_system_id'];
        $r['weapon_ids'] = $r['weapon_ids'] === null ? [] : array_map('intval', explode(',', $r['weapon_ids']));
    }
    return $rows;
}

// Validates a list of weapon ids: must exist and belong to the given game system.
function miniatureCleanWeaponIds($conn, $value, $systemId)
{
    if (!is_array($value) || !array_is_list($value)) throw new InvalidArgumentException('weapon_ids must be a list');
    $clean = [];
    $checked = [];
    foreach ($value as $raw) {
        $id = miniatureInt($raw, 'weapon_id', 1, 4294967295);
        if (isset($checked[$id])) { $clean[] = $id; continue; }
        $stmt = $conn->prepare("SELECT game_system_id FROM weapons WHERE id = ?");
        $stmt->bind_param('i', $id);
        $stmt->execute();
        $weapon = $stmt->get_result()->fetch_assoc();
        if (!$weapon) throw new InvalidArgumentException("weapon $id does not exist");
        if ($weapon['game_system_id'] === null || (int)$weapon['game_system_id'] !== $systemId) {
            throw new InvalidArgumentException("weapon $id belongs to a different game system");
        }
        $checked[$id] = true;
        $clean[] = $id;
    }
    return $clean;
}

function miniatureReplaceWeapons($conn, $typeId, $weaponIds)
{
    $stmt = $conn->prepare("DELETE FROM miniature_weapons WHERE miniature_type_id = ?");
    $stmt->bind_param('i', $typeId);
    $stmt->execute();
    $stmt = $conn->prepare("INSERT INTO miniature_weapons (miniature_type_id, weapon_id) VALUES (?, ?)");
    foreach ($weaponIds as $weaponId) {
        $stmt->bind_param('ii', $typeId, $weaponId);
        $stmt->execute();
    }
}

function miniatureSystemOfFaction($conn, $factionId)
{
    $stmt = $conn->prepare("SELECT b.sytem_id FROM factions f LEFT JOIN blocs b ON b.id = f.bloc_id WHERE f.id = ?");
    $stmt->bind_param('i', $factionId);
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();
    if (!$row) throw new InvalidArgumentException('faction_id does not exist');
    return $row['sytem_id'] === null ? null : (int)$row['sytem_id'];
}

function miniatureRespond($data, $code = 200)
{
    http_response_code($code);
    echo json_encode($data);
}

function handleMiniatureAdmin($conn, $action, $method)
{
    $body = $method === 'GET' || $method === 'DELETE' ? [] : (json_decode(file_get_contents('php://input'), true) ?: []);
    try {
        switch ($action) {
            case 'miniature_types.list':
                miniatureRespond(miniatureRows($conn, $_GET));
                return;

            case 'miniature_types.create':
            case 'miniature_types.update': {
                $isUpdate = $action === 'miniature_types.update';
                $name = miniatureText($body['name'] ?? null, 'name', 255);
                $factionId = miniatureInt($body['faction_id'] ?? null, 'faction_id', 1, 4294967295);
                $systemId = miniatureSystemOfFaction($conn, $factionId);
                // weapon_ids is optional on update: when omitted, existing assignments stay untouched.
                $weaponIds = array_key_exists('weapon_ids', $body) ? miniatureCleanWeaponIds($conn, $body['weapon_ids'], $systemId) : null;
                $conn->begin_transaction();
                try {
                    if ($isUpdate) {
                        $id = miniatureInt($body['id'] ?? null, 'id', 1, 4294967295);
                        $stmt = $conn->prepare("UPDATE miniature_types SET name=?, faction_id=? WHERE id=?");
                        $stmt->bind_param('sii', $name, $factionId, $id);
                        $stmt->execute();
                    } else {
                        $stmt = $conn->prepare("INSERT INTO miniature_types (name, faction_id) VALUES (?, ?)");
                        $stmt->bind_param('si', $name, $factionId);
                        $stmt->execute();
                        $id = $conn->insert_id;
                    }
                    if ($weaponIds !== null) miniatureReplaceWeapons($conn, $id, $weaponIds);
                    $conn->commit();
                } catch (Throwable $e) {
                    $conn->rollback();
                    throw $e;
                }
                miniatureRespond(['id' => $id, 'message' => $isUpdate ? 'Miniature type updated' : 'Miniature type created'], $isUpdate ? 200 : 201);
                return;
            }

            case 'miniature_types.delete': {
                $id = miniatureInt($_GET['id'] ?? null, 'id', 1, 4294967295);
                $stmt = $conn->prepare("SELECT u.id, u.name FROM unit_miniatures um JOIN units u ON u.id = um.unit_id WHERE um.miniature_type_id = ? ORDER BY u.name");
                $stmt->bind_param('i', $id);
                $stmt->execute();
                $units = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
                if ($units) {
                    miniatureRespond(['error' => 'Miniature type is used by units', 'units' => $units], 409);
                    return;
                }
                $stmt = $conn->prepare("DELETE FROM miniature_types WHERE id = ?");
                $stmt->bind_param('i', $id);
                $stmt->execute();
                miniatureRespond(['message' => 'Miniature type deleted', 'deleted' => $stmt->affected_rows]);
                return;
            }

            case 'unit_miniatures.get': {
                $unitId = miniatureInt($_GET['unit_id'] ?? null, 'unit_id', 1, 4294967295);
                $stmt = $conn->prepare("
                    SELECT um.miniature_type_id, um.quantity, mt.name, f.name AS faction_name
                    FROM unit_miniatures um
                    JOIN miniature_types mt ON mt.id = um.miniature_type_id
                    JOIN factions f ON f.id = mt.faction_id
                    WHERE um.unit_id = ? ORDER BY mt.name");
                $stmt->bind_param('i', $unitId);
                $stmt->execute();
                $items = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
                foreach ($items as &$i) {
                    $i['miniature_type_id'] = (int)$i['miniature_type_id'];
                    $i['quantity'] = (int)$i['quantity'];
                }
                miniatureRespond(['unit_id' => $unitId, 'items' => $items, 'total_models' => array_sum(array_column($items, 'quantity'))]);
                return;
            }

            case 'unit_miniatures.set': {
                $unitId = miniatureInt($body['unit_id'] ?? null, 'unit_id', 1, 4294967295);
                $items = $body['items'] ?? null;
                if (!is_array($items) || !array_is_list($items)) throw new InvalidArgumentException('items must be a list');
                $stmt = $conn->prepare("SELECT faction_id FROM units WHERE id = ?");
                $stmt->bind_param('i', $unitId);
                $stmt->execute();
                $unit = $stmt->get_result()->fetch_assoc();
                if (!$unit) { miniatureRespond(['error' => 'Unit not found'], 404); return; }
                $unitSystem = miniatureSystemOfFaction($conn, (int)$unit['faction_id']);

                $clean = [];
                foreach ($items as $item) {
                    $typeId = miniatureInt($item['miniature_type_id'] ?? null, 'miniature_type_id', 1, 4294967295);
                    $qty = miniatureInt($item['quantity'] ?? null, 'quantity', 1, 1000);
                    if (isset($clean[$typeId])) throw new InvalidArgumentException('duplicate miniature type in composition');
                    $stmt = $conn->prepare("SELECT faction_id FROM miniature_types WHERE id = ?");
                    $stmt->bind_param('i', $typeId);
                    $stmt->execute();
                    $type = $stmt->get_result()->fetch_assoc();
                    if (!$type) throw new InvalidArgumentException("miniature type $typeId does not exist");
                    if (miniatureSystemOfFaction($conn, (int)$type['faction_id']) !== $unitSystem) {
                        throw new InvalidArgumentException('miniature type belongs to a different game system than the unit');
                    }
                    $clean[$typeId] = $qty;
                }

                $conn->begin_transaction();
                try {
                    $stmt = $conn->prepare("DELETE FROM unit_miniatures WHERE unit_id = ?");
                    $stmt->bind_param('i', $unitId);
                    $stmt->execute();
                    $stmt = $conn->prepare("INSERT INTO unit_miniatures (unit_id, miniature_type_id, quantity) VALUES (?, ?, ?)");
                    foreach ($clean as $typeId => $qty) {
                        $stmt->bind_param('iii', $unitId, $typeId, $qty);
                        $stmt->execute();
                    }
                    $conn->commit();
                } catch (Throwable $e) {
                    $conn->rollback();
                    throw $e;
                }
                miniatureRespond(['unit_id' => $unitId, 'total_models' => array_sum($clean), 'message' => 'Composition saved']);
                return;
            }

            case 'miniature_inventory.list':
                miniatureRespond(miniatureRows($conn, $_GET));
                return;

            case 'miniature_inventory.set': {
                $typeId = miniatureInt($body['miniature_type_id'] ?? null, 'miniature_type_id', 1, 4294967295);
                $qty = miniatureInt($body['quantity'] ?? null, 'quantity', 0, 1000000);
                $stmt = $conn->prepare("SELECT 1 FROM miniature_types WHERE id = ?");
                $stmt->bind_param('i', $typeId);
                $stmt->execute();
                if (!$stmt->get_result()->fetch_assoc()) { miniatureRespond(['error' => 'Miniature type not found'], 404); return; }
                $stmt = $conn->prepare("INSERT INTO miniature_inventory (miniature_type_id, quantity) VALUES (?, ?) ON DUPLICATE KEY UPDATE quantity = VALUES(quantity)");
                $stmt->bind_param('ii', $typeId, $qty);
                $stmt->execute();
                miniatureRespond(['miniature_type_id' => $typeId, 'quantity' => $qty, 'message' => 'Inventory saved']);
                return;
            }
        }
        miniatureRespond(['error' => 'Invalid action'], 400);
    } catch (InvalidArgumentException $e) {
        miniatureRespond(['error' => $e->getMessage()], 400);
    } catch (mysqli_sql_exception $e) {
        if ($e->getCode() === 1062) {
            miniatureRespond(['error' => 'A miniature type with this name already exists for the faction'], 409);
        } elseif ($e->getCode() === 1451) {
            miniatureRespond(['error' => 'Referenced by other data'], 409);
        } else {
            miniatureRespond(['error' => 'Database error'], 500);
        }
    }
}
