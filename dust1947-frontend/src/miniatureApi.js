// Shared admin-API helper for the miniature features (same base URL / API key
// convention as the existing admin managers).
const API_BASE = (process.env.REACT_APP_API_BASE || "/backend/army_api.php").replace("/army_api.php", "");
const API_KEY = process.env.REACT_APP_API_KEY;

export async function miniatureApi(action, { method = "GET", params = {}, body } = {}) {
  const query = new URLSearchParams({ action });
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") query.set(key, String(value));
  });
  const response = await fetch(`${API_BASE}/admin_api.php?${query.toString()}`, {
    method,
    headers: { "X-API-Key": API_KEY || "", ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || `HTTP ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  return data;
}

// Game-system / faction / name filtering shared by the Admin tab and the
// Miniaturenverwaltung. `gameSystemId` and `factionId` are strings ("" = all).
export function filterMiniatureTypes(rows, { gameSystemId = "", factionId = "", query = "" } = {}) {
  const needle = query.trim().toLowerCase();
  return rows.filter(
    (row) =>
      (!gameSystemId || String(row.game_system_id ?? "") === String(gameSystemId)) &&
      (!factionId || String(row.faction_id) === String(factionId)) &&
      (!needle || row.name.toLowerCase().includes(needle))
  );
}

// Inventory summary per game system and faction.
export function summarizeInventory(rows) {
  const groups = new Map();
  rows.forEach((row) => {
    const key = `${row.game_system_name || "–"}|${row.faction_name}`;
    if (!groups.has(key)) {
      groups.set(key, {
        key,
        game_system_name: row.game_system_name || "–",
        faction_name: row.faction_name,
        types: 0,
        without_stock: 0,
        total: 0,
      });
    }
    const group = groups.get(key);
    group.types += 1;
    group.total += Number(row.inventory_quantity) || 0;
    if (!Number(row.inventory_quantity)) group.without_stock += 1;
  });
  return Array.from(groups.values()).sort(
    (a, b) => a.game_system_name.localeCompare(b.game_system_name) || a.faction_name.localeCompare(b.faction_name)
  );
}
