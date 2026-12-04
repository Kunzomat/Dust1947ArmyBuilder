import React from 'react';
import { Alert, Box } from '@mui/material';

// Warning-only display of the miniature stock check for the current army.
// `stock` is the `miniature_stock` payload from armies.get; never blocks anything.
export default function MiniatureStockAlert({ stock }) {
  if (!stock) return null;
  const missing = stock.missing || [];
  const undefinedUnits = stock.undefined_units || [];
  if (missing.length === 0 && undefinedUnits.length === 0) return null;

  return (
    <>
      {missing.length > 0 && (
        <Alert severity="warning" variant="outlined" data-testid="miniature-stock-warning">
          <strong>Miniaturenbestand reicht nicht aus:</strong>
          <Box component="ul" sx={{ m: 0, pl: 3 }}>
            {missing.map((m) => (
              <li key={m.miniature_type_id}>
                {`${m.name}: ${m.missing} fehlen (benötigt ${m.needed}, vorhanden ${m.in_stock})`}
              </li>
            ))}
          </Box>
        </Alert>
      )}
      {undefinedUnits.length > 0 && (
        <Alert severity="info" variant="outlined" data-testid="miniature-undefined-units">
          {`Zusammensetzung nicht definiert: ${undefinedUnits.map((u) => u.name || u.unit_name).join(', ')}`}
        </Alert>
      )}
    </>
  );
}
