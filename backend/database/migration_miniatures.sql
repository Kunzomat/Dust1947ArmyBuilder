-- Miniaturenverwaltung: Miniaturentypen, Einheitenzusammensetzung, Bestand.
-- Idempotent (IF NOT EXISTS). Bestehende Tabellen/Daten werden nicht veraendert.
-- Das Spielsystem eines Miniaturentyps ergibt sich aus factions -> blocs.sytem_id.

CREATE TABLE IF NOT EXISTS miniature_types (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    faction_id INT UNSIGNED NOT NULL,
    UNIQUE KEY uq_miniature_types_faction_name (faction_id, name),
    CONSTRAINT fk_miniature_types_faction FOREIGN KEY (faction_id)
        REFERENCES factions(id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS unit_miniatures (
    unit_id INT UNSIGNED NOT NULL,
    miniature_type_id INT UNSIGNED NOT NULL,
    quantity INT UNSIGNED NOT NULL DEFAULT 1,
    PRIMARY KEY (unit_id, miniature_type_id),
    KEY idx_unit_miniatures_type (miniature_type_id),
    CONSTRAINT chk_unit_miniatures_quantity CHECK (quantity > 0),
    CONSTRAINT fk_unit_miniatures_unit FOREIGN KEY (unit_id)
        REFERENCES units(id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_unit_miniatures_type FOREIGN KEY (miniature_type_id)
        REFERENCES miniature_types(id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS miniature_inventory (
    miniature_type_id INT UNSIGNED NOT NULL PRIMARY KEY,
    quantity INT UNSIGNED NOT NULL DEFAULT 0,
    CONSTRAINT fk_miniature_inventory_type FOREIGN KEY (miniature_type_id)
        REFERENCES miniature_types(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
