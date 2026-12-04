-- Apply before deploying code that reads factions.bloc_faction.
-- bloc_faction = 1: all units of the faction are treated rule-wise as bloc units
-- of the faction's bloc (army composition / bonus point calculation).
-- All existing factions become regular factions (DEFAULT 0). No change on units.
-- Idempotent: the column is only added when missing, reruns keep edited values.
USE dust1947;

SET @bloc_faction_exists := (
  SELECT COUNT(*)
  FROM INFORMATION_SCHEMA.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'factions' AND COLUMN_NAME = 'bloc_faction'
);
SET @sql := IF(@bloc_faction_exists = 0,
  'ALTER TABLE factions ADD COLUMN bloc_faction BOOLEAN NOT NULL DEFAULT 0 AFTER symbol_url',
  'SELECT "factions.bloc_faction already exists"');
PREPARE stmt FROM @sql; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- Verification (expected: 0 rows when run directly after the first migration)
-- SELECT id, name FROM factions WHERE bloc_faction <> 0;
