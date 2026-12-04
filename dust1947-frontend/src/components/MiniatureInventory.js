import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert, Box, Card, CardContent, Container, FormControlLabel, MenuItem, Paper, Stack, Switch,
  Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import { miniatureApi, filterMiniatureTypes, summarizeInventory } from '../miniatureApi';

function StockField({ row, onSaved, onError }) {
  const [value, setValue] = useState(String(row.inventory_quantity));
  useEffect(() => { setValue(String(row.inventory_quantity)); }, [row.inventory_quantity]);

  const commit = async () => {
    const quantity = parseInt(value, 10);
    if (!(quantity >= 0)) {
      setValue(String(row.inventory_quantity));
      onError('Der Bestand muss eine Zahl ≥ 0 sein.');
      return;
    }
    if (quantity === Number(row.inventory_quantity)) return;
    try {
      await miniatureApi('miniature_inventory.set', {
        method: 'POST',
        body: { miniature_type_id: row.id, quantity },
      });
      onSaved(row.id, quantity);
    } catch (e) {
      setValue(String(row.inventory_quantity));
      onError(`Bestand konnte nicht gespeichert werden: ${e.message}`);
    }
  };

  return (
    <TextField size="small" type="number" value={value} sx={{ width: 100 }}
      inputProps={{ min: 0, 'aria-label': `Bestand ${row.name}` }}
      onChange={(e) => setValue(e.target.value)} onBlur={commit}
      onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); }} />
  );
}

export default function MiniatureInventory() {
  const [rows, setRows] = useState([]);
  const [factions, setFactions] = useState([]);
  const [gameSystems, setGameSystems] = useState([]);
  const [filters, setFilters] = useState({ gameSystemId: '', factionId: '', query: '' });
  const [onlyEmpty, setOnlyEmpty] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [typeRows, factionRows, systemRows] = await Promise.all([
        miniatureApi('miniature_types.list'),
        miniatureApi('factions.list'),
        miniatureApi('game_systems.list'),
      ]);
      setRows(typeRows);
      setFactions(factionRows);
      setGameSystems(systemRows);
      setError('');
    } catch (e) {
      setError(`Fehler beim Laden: ${e.message}`);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const updateStock = (id, quantity) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, inventory_quantity: quantity } : r)));

  const filtered = useMemo(() => {
    const base = filterMiniatureTypes(rows, filters);
    return onlyEmpty ? base.filter((r) => !Number(r.inventory_quantity)) : base;
  }, [rows, filters, onlyEmpty]);

  const summary = useMemo(() => summarizeInventory(filterMiniatureTypes(rows, filters)), [rows, filters]);
  const totalStock = filtered.reduce((sum, r) => sum + (Number(r.inventory_quantity) || 0), 0);

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }} data-testid="miniature-inventory">
      <Paper sx={{ p: 2 }}>
        <Typography variant="h4" gutterBottom>🧰 Miniaturenverwaltung</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Hier pflegst du den tatsächlich vorhandenen Bestand je Miniaturentyp. Miniaturentypen selbst werden im Admin-Bereich (Tab „Miniaturentypen“) angelegt und geändert.
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 2 }} alignItems={{ md: 'center' }}>
          <TextField size="small" label="Name suchen" value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })} />
          <TextField select size="small" label="Spielsystem" value={filters.gameSystemId} sx={{ minWidth: 200 }}
            onChange={(e) => setFilters({ ...filters, gameSystemId: e.target.value, factionId: '' })}>
            <MenuItem value="">Alle</MenuItem>
            {gameSystems.map((g) => <MenuItem key={g.id} value={String(g.id)}>{g.name}</MenuItem>)}
          </TextField>
          <TextField select size="small" label="Fraktion" value={filters.factionId} sx={{ minWidth: 200 }}
            onChange={(e) => setFilters({ ...filters, factionId: e.target.value })}>
            <MenuItem value="">Alle</MenuItem>
            {factions
              .filter((f) => !filters.gameSystemId || String(f.game_system_id ?? '') === filters.gameSystemId)
              .map((f) => <MenuItem key={f.id} value={String(f.id)}>{f.name}</MenuItem>)}
          </TextField>
          <FormControlLabel control={<Switch checked={onlyEmpty} onChange={(e) => setOnlyEmpty(e.target.checked)} />}
            label="Nur ohne Bestand" />
        </Stack>

        <Typography variant="subtitle1" sx={{ mb: 1 }}>Bestand nach Spielsystem und Fraktion</Typography>
        <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1} sx={{ mb: 3 }}>
          {summary.map((s) => (
            <Card key={s.key} variant="outlined" sx={{ minWidth: 200 }}>
              <CardContent sx={{ py: 1, '&:last-child': { pb: 1 } }}>
                <Typography variant="caption" color="text.secondary">{s.game_system_name}</Typography>
                <Typography variant="subtitle2">{s.faction_name}</Typography>
                <Typography variant="body2">{s.total} Miniaturen · {s.types} Typen</Typography>
                {s.without_stock > 0 && <Typography variant="caption" color="warning.main">{s.without_stock} ohne Bestand</Typography>}
              </CardContent>
            </Card>
          ))}
          {summary.length === 0 && <Typography variant="body2" color="text.secondary">Keine Miniaturentypen vorhanden.</Typography>}
        </Stack>

        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Spielsystem</TableCell>
                <TableCell>Fraktion</TableCell>
                <TableCell align="right">Vorhanden</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((r) => (
                <TableRow key={r.id} hover>
                  <TableCell>{r.name}</TableCell>
                  <TableCell>{r.game_system_name || '–'}</TableCell>
                  <TableCell>{r.faction_name}</TableCell>
                  <TableCell align="right"><StockField row={r} onSaved={updateStock} onError={setError} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        <Stack spacing={1} sx={{ display: { xs: 'flex', md: 'none' } }}>
          {filtered.map((r) => (
            <Card key={r.id} variant="outlined">
              <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                <Typography variant="subtitle2">{r.name}</Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  {[r.game_system_name, r.faction_name].filter(Boolean).join(' · ')}
                </Typography>
                <Box sx={{ mt: 1 }}><StockField row={r} onSaved={updateStock} onError={setError} /></Box>
              </CardContent>
            </Card>
          ))}
        </Stack>

        {filtered.length === 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>Keine Miniaturentypen gefunden.</Typography>
        )}
        <Typography variant="body2" sx={{ mt: 2 }} data-testid="inventory-total">
          Gesamtbestand (gefilterte Auswahl): <strong>{totalStock}</strong> Miniaturen in {filtered.length} Typen
        </Typography>
      </Paper>
    </Container>
  );
}
