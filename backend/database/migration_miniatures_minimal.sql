-- Reduziert die Miniaturen-Tabellen auf das Minimum (nur fuer Datenbanken, die
-- migration_miniatures.sql in der urspruenglichen Fassung erhalten haben).
-- Nicht idempotent: einmalig ausfuehren. Die Tabellen waren zum Zeitpunkt der
-- Migration leer; es gehen keine Daten verloren.

ALTER TABLE miniature_types
    DROP COLUMN equipment,
    DROP COLUMN created_at,
    DROP COLUMN updated_at;

ALTER TABLE unit_miniatures
    DROP COLUMN id,
    DROP INDEX uq_unit_miniatures_unit_type,
    ADD PRIMARY KEY (unit_id, miniature_type_id);

ALTER TABLE miniature_inventory
    DROP COLUMN updated_at;
