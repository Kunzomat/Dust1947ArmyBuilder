import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton,
  List, ListItem, ListItemText, MenuItem, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import { Add, Close, ContentCopy, Delete, Edit } from '@mui/icons-material';
import { ADMIN_CLONE_BUTTON_COLOR } from './adminStyles';
import { miniatureApi, filterMiniatureTypes } from '../../miniatureApi';

const EMPTY_FORM = { name: '', game_system_id: '', faction_id: '', weapon_ids: [] };

export function FactionsForSystem({ factions, gameSystemId }) {
  return factions
    .filter((f) => !gameSystemId || String(f.game_system_id ?? '') === String(gameSystemId))
    .map((f) => <MenuItem key={f.id} value={String(f.id)}>{f.name}</MenuItem>);
}

export default function MiniatureTypeManager() {
  const [types, setTypes] = useState([]);
  const [factions, setFactions] = useState([]);
  const [gameSystems, setGameSystems] = useState([]);
  const [weapons, setWeapons] = useState([]);
  const [filters, setFilters] = useState({ gameSystemId: '', factionId: '', query: '' });
  const [error, setError] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [weaponQuery, setWeaponQuery] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const [typeRows, factionRows, systemRows, weaponRows] = await Promise.all([
        miniatureApi('miniature_types.list'),
        miniatureApi('factions.list'),
        miniatureApi('game_systems.list'),
        miniatureApi('weapons.list'),
      ]);
      setTypes(Array.isArray(typeRows) ? typeRows : []);
      setFactions(Array.isArray(factionRows) ? factionRows : []);
      setGameSystems(Array.isArray(systemRows) ? systemRows : []);
      setWeapons(Array.isArray(weaponRows) ? weaponRows : []);
    } catch (e) {
      setError(`Fehler beim Laden: ${e.message}`);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const visible = useMemo(() => filterMiniatureTypes(types, filters), [types, filters]);

  const openDialog = (row = null, clone = false) => {
    setEditingId(row && !clone ? row.id : null);
    setWeaponQuery('');
    setForm(row
      ? { name: row.name, game_system_id: String(row.game_system_id ?? ''), faction_id: String(row.faction_id), weapon_ids: row.weapon_ids || [] }
      : { ...EMPTY_FORM, game_system_id: filters.gameSystemId, faction_id: filters.factionId });
    setFormError('');
    setDialogOpen(true);
  };

  // Weapons are offered only for the game system of the selected faction.
  const formSystemId = String(factions.find((f) => String(f.id) === form.faction_id)?.game_system_id ?? '');
  const weaponOptions = formSystemId ? weapons.filter((w) => String(w.game_system_id ?? '') === formSystemId) : [];
  const selectedWeapons = form.weapon_ids.map((id, index) => ({ weapon: weapons.find((w) => Number(w.id) === Number(id)), index })).filter((e) => e.weapon);

  const addWeapon = (w) => setForm({ ...form, weapon_ids: [...form.weapon_ids, Number(w.id)] });
  const removeWeapon = (index) => setForm({ ...form, weapon_ids: form.weapon_ids.filter((_, i) => i !== index) });
  const q = weaponQuery.trim().toLowerCase();
  const weaponMatches = q ? weaponOptions.filter((w) => w.name.toLowerCase().includes(q)).slice(0, 20) : [];

  const changeFaction = (factionId) => {
    const systemId = String(factions.find((f) => String(f.id) === factionId)?.game_system_id ?? '');
    setForm({
      ...form,
      faction_id: factionId,
      weapon_ids: form.weapon_ids.filter((id) => String(weapons.find((w) => Number(w.id) === Number(id))?.game_system_id ?? '') === systemId),
    });
  };

  const save = async () => {
    setFormError('');
    if (!form.name.trim() || !form.faction_id) {
      setFormError('Name und Fraktion sind Pflichtfelder.');
      return;
    }
    try {
      await miniatureApi(editingId ? 'miniature_types.update' : 'miniature_types.create', {
        method: editingId ? 'PUT' : 'POST',
        body: { id: editingId, name: form.name, faction_id: Number(form.faction_id), weapon_ids: form.weapon_ids },
      });
      setDialogOpen(false);
      load();
    } catch (e) {
      setFormError(e.message);
    }
  };

  const remove = async (row) => {
    if (!window.confirm(`Miniaturentyp "${row.name}" löschen?`)) return;
    try {
      await miniatureApi('miniature_types.delete', { method: 'DELETE', params: { id: row.id } });
      load();
    } catch (e) {
      const units = e.data?.units?.map((u) => u.name).join(', ');
      setError(e.status === 409 && units
        ? `"${row.name}" wird von Einheiten verwendet und kann nicht gelöscht werden: ${units}`
        : `Fehler beim Löschen: ${e.message}`);
    }
  };

  return (
    <Box data-testid="miniature-type-manager">
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6">Miniaturentypen</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => openDialog()}>Neuer Miniaturentyp</Button>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Definiert konkrete Miniaturen; die Ausrüstung ist Teil der Bezeichnung. Den vorhandenen Bestand pflegst du in der Miniaturenverwaltung.
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 2 }}>
        <TextField select size="small" label="Spielsystem" value={filters.gameSystemId} sx={{ minWidth: 200 }}
          onChange={(e) => setFilters({ ...filters, gameSystemId: e.target.value, factionId: '' })}>
          <MenuItem value="">Alle</MenuItem>
          {gameSystems.map((g) => <MenuItem key={g.id} value={String(g.id)}>{g.name}</MenuItem>)}
        </TextField>
        <TextField select size="small" label="Fraktion" value={filters.factionId} sx={{ minWidth: 200 }}
          onChange={(e) => setFilters({ ...filters, factionId: e.target.value })}>
          <MenuItem value="">Alle</MenuItem>
          {FactionsForSystem({ factions, gameSystemId: filters.gameSystemId })}
        </TextField>
        <TextField size="small" label="Name" value={filters.query}
          onChange={(e) => setFilters({ ...filters, query: e.target.value })} />
      </Stack>

      <Box sx={{ overflowX: 'auto' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Spielsystem</TableCell>
              <TableCell>Fraktion</TableCell>
              <TableCell align="right">Aktionen</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((row) => (
              <TableRow key={row.id} hover>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.game_system_name || '–'}</TableCell>
                <TableCell>{row.faction_name}</TableCell>
                <TableCell align="right">
                  <IconButton size="small" aria-label="Miniaturentyp bearbeiten" onClick={() => openDialog(row)}><Edit fontSize="small" /></IconButton>
                  <IconButton size="small" color={ADMIN_CLONE_BUTTON_COLOR} aria-label="Miniaturentyp klonen" title="Miniaturentyp klonen" onClick={() => openDialog(row, true)}><ContentCopy fontSize="small" /></IconButton>
                  <IconButton size="small" color="error" aria-label="Miniaturentyp löschen" onClick={() => remove(row)}><Delete fontSize="small" /></IconButton>
                </TableCell>
              </TableRow>
            ))}
            {visible.length === 0 && (
              <TableRow><TableCell colSpan={4}><Typography variant="body2" color="text.secondary">Keine Miniaturentypen gefunden.</Typography></TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </Box>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? 'Miniaturentyp bearbeiten' : 'Neuer Miniaturentyp'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {formError && <Alert severity="error">{formError}</Alert>}
            <TextField select label="Spielsystem" value={form.game_system_id}
              onChange={(e) => setForm({ ...form, game_system_id: e.target.value, faction_id: '', weapon_ids: [] })}>
              <MenuItem value="">Alle</MenuItem>
              {gameSystems.map((g) => <MenuItem key={g.id} value={String(g.id)}>{g.name}</MenuItem>)}
            </TextField>
            <TextField select required label="Fraktion" value={form.faction_id}
              onChange={(e) => changeFaction(e.target.value)}>
              {FactionsForSystem({ factions, gameSystemId: form.game_system_id })}
            </TextField>
            <TextField required label="Name" value={form.name}             placeholder="z. B. Sergeant mit Plasmapistole und Energieschwert"
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <TextField label="Waffe hinzufügen" value={weaponQuery} disabled={!form.faction_id}
              onChange={(e) => setWeaponQuery(e.target.value)}
              helperText={form.faction_id ? 'Bestehende Waffen des Spielsystems; neue Waffen werden in der Waffenverwaltung angelegt.' : 'Zuerst Fraktion wählen'} />
            {q && (
              <List dense disablePadding sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }} data-testid="weapon-matches">
                {weaponMatches.map((w) => (
                  <ListItem key={w.id} secondaryAction={<IconButton edge="end" size="small" aria-label={`Waffe hinzufügen ${w.name}`} onClick={() => addWeapon(w)}><Add fontSize="small" /></IconButton>}>
                    <ListItemText primary={w.name} />
                  </ListItem>
                ))}
                {weaponMatches.length === 0 && <ListItem><ListItemText secondary="Keine passenden Waffen" /></ListItem>}
              </List>
            )}
            <Typography variant="subtitle2">Zugeordnete Waffen ({selectedWeapons.length})</Typography>
            <List dense disablePadding sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }} data-testid="assigned-weapons">
              {selectedWeapons.map(({ weapon: w, index }) => (
                <ListItem key={index} secondaryAction={<IconButton edge="end" size="small" aria-label={`Waffe entfernen ${w.name}`} onClick={() => removeWeapon(index)}><Close fontSize="small" /></IconButton>}>
                  <ListItemText primary={w.name} />
                </ListItem>
              ))}
              {selectedWeapons.length === 0 && <ListItem><ListItemText secondary="Keine Waffen zugeordnet" /></ListItem>}
            </List>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Abbrechen</Button>
          <Button variant="contained" onClick={save}>Speichern</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
