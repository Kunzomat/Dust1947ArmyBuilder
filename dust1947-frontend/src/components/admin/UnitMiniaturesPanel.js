import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert, Box, Button, IconButton, MenuItem, Stack, Table, TableBody, TableCell, TableHead,
  TableRow, TextField, Typography,
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';
import { miniatureApi } from '../../miniatureApi';

// Composition of one unit: which miniature types (and how many) one unit needs.
// Independent of the inventory. Saved explicitly with the "Speichern" button.
export default function UnitMiniaturesPanel({ unit }) {
  const [items, setItems] = useState([]);
  const [allTypes, setAllTypes] = useState([]);
  const [newType, setNewType] = useState('');
  const [newQty, setNewQty] = useState('1');
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState(null);

  const load = useCallback(async () => {
    if (!unit?.id) return;
    try {
      const [composition, types] = await Promise.all([
        miniatureApi('unit_miniatures.get', { params: { unit_id: unit.id } }),
        miniatureApi('miniature_types.list'),
      ]);
      setItems(composition.items.map((i) => ({ miniature_type_id: i.miniature_type_id, quantity: i.quantity })));
      setAllTypes(types);
      setDirty(false);
      setMessage(null);
    } catch (e) {
      setMessage({ severity: 'error', text: `Fehler beim Laden: ${e.message}` });
    }
  }, [unit?.id]);

  useEffect(() => { load(); }, [load]);

  const typeById = new Map(allTypes.map((t) => [t.id, t]));
  // Only types of the unit's game system can be assigned (enforced server-side too).
  const unitSystemId = unit?.game_system_id ? String(unit.game_system_id) : '';
  const available = allTypes.filter(
    (t) => !items.some((i) => i.miniature_type_id === t.id) && (!unitSystemId || String(t.game_system_id ?? '') === unitSystemId)
  );
  const quantityOf = (i) => (/^\d+$/.test(String(i.quantity)) ? parseInt(i.quantity, 10) : 0);
  const invalid = items.some((i) => quantityOf(i) < 1 || quantityOf(i) > 1000);
  const totalModels = items.reduce((sum, i) => sum + quantityOf(i), 0);

  const add = () => {
    const typeId = Number(newType);
    const quantity = parseInt(newQty, 10);
    if (!typeId || !(quantity >= 1)) return;
    setItems([...items, { miniature_type_id: typeId, quantity }]);
    setNewType('');
    setNewQty('1');
    setDirty(true);
    setMessage(null);
  };

  const changeQty = (typeId, value) => {
    setItems(items.map((i) => (i.miniature_type_id === typeId ? { ...i, quantity: value } : i)));
    setDirty(true);
    setMessage(null);
  };

  const remove = (typeId) => {
    setItems(items.filter((i) => i.miniature_type_id !== typeId));
    setDirty(true);
    setMessage(null);
  };

  const save = async () => {
    try {
      const payload = items.map((i) => ({ miniature_type_id: i.miniature_type_id, quantity: quantityOf(i) }));
      const result = await miniatureApi('unit_miniatures.set', { method: 'POST', body: { unit_id: unit.id, items: payload } });
      if (Number(result?.unit_id) !== Number(unit.id)) throw new Error('Unerwartete Antwort des Servers - nicht gespeichert.');
      await load();
      setMessage({ severity: 'success', text: 'Zusammensetzung gespeichert.' });
    } catch (e) {
      setMessage({ severity: 'error', text: `Fehler beim Speichern: ${e.message}` });
    }
  };

  return (
    <Box data-testid="unit-miniatures-panel">
      <Typography variant="subtitle2" sx={{ mb: 1 }}>Zusammensetzung (Bedarf je Einheit):</Typography>
      {items.length === 0 && (
        <Alert severity="warning" sx={{ mb: 2 }}>Zusammensetzung nicht definiert</Alert>
      )}
      {dirty && <Alert severity="info" sx={{ mb: 2 }}>Ungespeicherte Änderungen - mit „Zusammensetzung speichern“ übernehmen (der Button „Speichern“ des Dialogs speichert sie nicht).</Alert>}
      {message && <Alert severity={message.severity} sx={{ mb: 2 }}>{message.text}</Alert>}
      {items.length > 0 && (
        <Table size="small" sx={{ mb: 2 }}>
          <TableHead>
            <TableRow>
              <TableCell>Miniaturentyp</TableCell>
              <TableCell>Fraktion</TableCell>
              <TableCell align="right" sx={{ width: 110 }}>Anzahl</TableCell>
              <TableCell align="right" />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((i) => {
              const t = typeById.get(i.miniature_type_id);
              return (
                <TableRow key={i.miniature_type_id}>
                  <TableCell>{t ? t.name : `#${i.miniature_type_id}`}</TableCell>
                  <TableCell>{t?.faction_name || ''}</TableCell>
                  <TableCell align="right">
                    <TextField size="small" type="number" value={i.quantity} inputProps={{ min: 1, 'aria-label': 'Anzahl' }} error={quantityOf(i) < 1}
                      onChange={(e) => changeQty(i.miniature_type_id, e.target.value)} sx={{ width: 90 }} />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small" color="error" aria-label="Zuordnung entfernen" onClick={() => remove(i.miniature_type_id)}>
                      <Delete fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
      <Typography variant="body2" sx={{ mb: 2 }} data-testid="unit-miniatures-total">
        Gesamte Modellanzahl: <strong>{totalModels}</strong>
      </Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 2 }}>
        <TextField select size="small" label="Miniaturentyp hinzufügen" value={newType} sx={{ flex: 1, minWidth: 240 }}
          onChange={(e) => setNewType(e.target.value)}>
          {available.map((t) => (
            <MenuItem key={t.id} value={String(t.id)}>{`${t.name} (${t.faction_name})`}</MenuItem>
          ))}
          {available.length === 0 && <MenuItem disabled value="">Keine weiteren Miniaturentypen verfügbar</MenuItem>}
        </TextField>
        <TextField size="small" type="number" label="Anzahl" value={newQty} inputProps={{ min: 1 }}
          onChange={(e) => setNewQty(e.target.value)} sx={{ width: 100 }} />
        <Button variant="outlined" startIcon={<Add />} onClick={add} disabled={!newType}>Hinzufügen</Button>
      </Stack>
      <Button variant="contained" onClick={save} disabled={!dirty || invalid}>Zusammensetzung speichern</Button>
    </Box>
  );
}
