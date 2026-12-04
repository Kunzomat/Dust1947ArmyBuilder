-- Dieselbe Waffe darf einem Miniaturentyp mehrfach zugeordnet werden:
-- jede Zuordnung ist ein eigener Datensatz (technischer Schluessel id, kein Mengenfeld).
ALTER TABLE miniature_weapons
    ADD KEY idx_miniature_weapons_type (miniature_type_id),
    DROP PRIMARY KEY,
    ADD COLUMN id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY FIRST;
