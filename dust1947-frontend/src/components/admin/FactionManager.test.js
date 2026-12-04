import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import FactionManager, { BLOC_FACTION_DESCRIPTION, isBlocFaction } from './FactionManager';

let factions;
let writes;

beforeEach(() => {
  sessionStorage.clear();
  writes = [];
  factions = [
    { id: 1, name: 'Regular Faction', description: '', symbol_url: '', bloc_id: 1, bloc_name: 'Allies', bloc_faction: false },
    // Stored value loads correctly: DB drivers may deliver 1 / "1" / true.
    { id: 2, name: 'Allied Bloc Units', description: '', symbol_url: '', bloc_id: 1, bloc_name: 'Allies', bloc_faction: 1 }
  ];
  jest.spyOn(window, 'alert').mockImplementation(() => {});
  global.fetch = jest.fn(async (url, options = {}) => {
    const action = new URL(url, 'http://localhost').searchParams.get('action');
    let result = {};
    if (action === 'factions.list') result = factions;
    else if (action === 'blocs.list') result = [{ id: 1, name: 'Allies' }];
    else if (action === 'game_systems.list' || action === 'images.list') result = [];
    else if (action === 'factions.create' || action === 'factions.update') {
      writes.push({ action, data: JSON.parse(options.body) });
      result = { id: 99, message: 'ok' };
    }
    return { ok: true, json: async () => result };
  });
});

afterEach(() => {
  jest.restoreAllMocks();
  delete global.fetch;
});

async function start() {
  render(<FactionManager />);
  await screen.findByText('Regular Faction');
}

async function save() {
  fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Speichern' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
}

function openEdit(rowText) {
  const row = screen.getByText(rowText).closest('tr');
  fireEvent.click(within(row).getByTestId('EditIcon').closest('button'));
}

test('isBlocFaction normalizes stored values', () => {
  expect([true, 1, '1'].every((value) => isBlocFaction({ bloc_faction: value }))).toBe(true);
  expect([false, 0, '0', null, undefined].some((value) => isBlocFaction({ bloc_faction: value }))).toBe(false);
  expect(isBlocFaction(undefined)).toBe(false);
});

test('overview marks bloc factions only', async () => {
  await start();
  const regularRow = screen.getByText('Regular Faction').closest('tr');
  const blocRow = screen.getByText('Allied Bloc Units').closest('tr');
  expect(within(blocRow).getByText('Bloc')).toBeInTheDocument();
  expect(within(regularRow).queryByText('Bloc')).not.toBeInTheDocument();
});

test('create dialog defaults to unchecked, shows the description and saves a bloc faction', async () => {
  await start();
  fireEvent.click(screen.getByRole('button', { name: /Neue Faction/ }));
  const dialog = screen.getByRole('dialog');
  const checkbox = within(dialog).getByLabelText('Bloc Faction');
  expect(checkbox).not.toBeChecked();
  expect(within(dialog).getByText(BLOC_FACTION_DESCRIPTION)).toBeInTheDocument();

  fireEvent.change(within(dialog).getByLabelText('Name'), { target: { value: 'New Bloc Faction' } });
  fireEvent.mouseDown(within(dialog).getByRole('combobox', { name: 'Bloc' }));
  fireEvent.click(await screen.findByRole('option', { name: 'Allies' }));
  fireEvent.click(checkbox);
  await save();

  expect(writes).toHaveLength(1);
  expect(writes[0].action).toBe('factions.create');
  expect(writes[0].data).toMatchObject({ name: 'New Bloc Faction', bloc_id: 1, bloc_faction: true });
});

test('creating without touching the checkbox sends bloc_faction=false', async () => {
  await start();
  fireEvent.click(screen.getByRole('button', { name: /Neue Faction/ }));
  fireEvent.change(within(screen.getByRole('dialog')).getByLabelText('Name'), { target: { value: 'Plain' } });
  await save();
  expect(writes[0].data.bloc_faction).toBe(false);
});

test('edit dialog shows the stored value and persists changes', async () => {
  await start();
  openEdit('Allied Bloc Units');
  let dialog = screen.getByRole('dialog');
  expect(within(dialog).getByLabelText('Bloc Faction')).toBeChecked();
  fireEvent.click(within(dialog).getByLabelText('Bloc Faction'));
  await save();
  expect(writes[0]).toMatchObject({ action: 'factions.update', data: { id: 2, bloc_faction: false } });

  openEdit('Regular Faction');
  dialog = screen.getByRole('dialog');
  expect(within(dialog).getByLabelText('Bloc Faction')).not.toBeChecked();
  fireEvent.click(within(dialog).getByLabelText('Bloc Faction'));
  await save();
  expect(writes[1]).toMatchObject({ action: 'factions.update', data: { id: 1, bloc_faction: true } });
});
