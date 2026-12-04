/**
 * Static check of the bloc_faction migration / schema (no database needed).
 * Test 1: existing factions are regular (false) after the migration.
 */
const fs = require("fs");
const path = require("path");

const dbDir = path.resolve(__dirname, "../../backend/database");
const migration = fs.readFileSync(path.join(dbDir, "migration_add_faction_bloc_faction.sql"), "utf8");
const schema = fs.readFileSync(path.join(dbDir, "schema.sql"), "utf8");

describe("factions.bloc_faction migration", () => {
  test("adds a BOOLEAN NOT NULL DEFAULT 0 column to factions only when missing", () => {
    expect(migration).toMatch(/ALTER TABLE factions ADD COLUMN bloc_faction BOOLEAN NOT NULL DEFAULT 0/);
    expect(migration).toMatch(/INFORMATION_SCHEMA\.COLUMNS/);
    expect(migration).toMatch(/= 0,/);
  });

  test("never sets existing factions to bloc and does not touch units", () => {
    const executable = migration
      .split("\n")
      .filter((line) => !line.trim().startsWith("--"))
      .join("\n");
    expect(executable).not.toMatch(/UPDATE\s+factions/i);
    expect(executable).not.toMatch(/bloc_faction\s*=\s*1/i);
    expect(executable).not.toMatch(/ALTER TABLE units/i);
    expect(executable).not.toMatch(/\b(DROP|DELETE|TRUNCATE)\b/i);
  });

  test("base schema defines the same column", () => {
    const factionsTable = schema.match(/CREATE TABLE IF NOT EXISTS factions \([\s\S]*?\n\);/)[0];
    expect(factionsTable).toMatch(/bloc_faction BOOLEAN NOT NULL DEFAULT FALSE/);
    expect(factionsTable).toMatch(/bloc_id INT NOT NULL/);
    const unitsTable = schema.match(/CREATE TABLE IF NOT EXISTS units \([\s\S]*?\n\);/)[0];
    expect(unitsTable).not.toMatch(/bloc_faction/);
    expect(unitsTable).toMatch(/faction_id INT NOT NULL|faction_id INT/);
  });
});
