-- Zuordnung Miniaturentyp <-> Waffen (nur Stammdatenpflege).
CREATE TABLE IF NOT EXISTS miniature_weapons (
    miniature_type_id INT UNSIGNED NOT NULL,
    weapon_id INT UNSIGNED NOT NULL,
    PRIMARY KEY (miniature_type_id, weapon_id),
    KEY idx_miniature_weapons_weapon (weapon_id),
    CONSTRAINT fk_miniature_weapons_type FOREIGN KEY (miniature_type_id)
        REFERENCES miniature_types(id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_miniature_weapons_weapon FOREIGN KEY (weapon_id)
        REFERENCES weapons(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
