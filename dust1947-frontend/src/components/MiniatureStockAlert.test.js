import React from 'react';
import { render, screen } from '@testing-library/react';
import MiniatureStockAlert from './MiniatureStockAlert';
import { filterMiniatureTypes, summarizeInventory } from '../miniatureApi';

describe('MiniatureStockAlert', () => {
  test('lists missing types with counts and undefined compositions', () => {
    render(
      <MiniatureStockAlert
        stock={{
          missing: [{ miniature_type_id: 1, name: 'Sergeant', needed: 3, in_stock: 2, missing: 1 }],
          undefined_units: [{ unit_id: 5, name: 'Mystery Squad' }],
        }}
      />
    );
    expect(screen.getByText(/Sergeant: 1 fehlen \(benötigt 3, vorhanden 2\)/)).toBeInTheDocument();
    expect(screen.getByText(/Zusammensetzung nicht definiert: Mystery Squad/)).toBeInTheDocument();
  });

  test('renders nothing when stock is sufficient', () => {
    const { container } = render(<MiniatureStockAlert stock={{ missing: [], undefined_units: [] }} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('miniature helpers', () => {
  const rows = [
    { id: 1, name: 'Marine', faction_id: 1, faction_name: 'SM', game_system_id: 1, game_system_name: 'A', inventory_quantity: 4 },
    { id: 2, name: 'Sergeant', faction_id: 1, faction_name: 'SM', game_system_id: 1, game_system_name: 'A', inventory_quantity: 0 },
    { id: 3, name: 'Droid', faction_id: 2, faction_name: 'DA', game_system_id: 2, game_system_name: 'B', inventory_quantity: 0 },
  ];
  test('filters by system, faction and name', () => {
    expect(filterMiniatureTypes(rows, { gameSystemId: '2' })).toHaveLength(1);
    expect(filterMiniatureTypes(rows, { factionId: '1', query: 'serg' })).toHaveLength(1);
  });
  test('summarizes per system and faction', () => {
    const s = summarizeInventory(rows);
    expect(s).toHaveLength(2);
    expect(s[0]).toMatchObject({ faction_name: 'SM', total: 4, types: 2, without_stock: 1 });
  });
});
