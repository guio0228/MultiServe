import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const dbConfigPath = path.resolve("src/bootstrap/cache/config.cached.json");
const raw = fs.readFileSync(dbConfigPath, "utf8");
const dbConfigs = JSON.parse(raw);

function parseEnvVariables(config) {
  return JSON.parse(JSON.stringify(config), (key, value) => {
    if (typeof value === "string" && value.startsWith("$")) {
      return process.env[value.slice(1)] ?? value;
    }
    return value;
  });
}

export function getDbConfig(db) {
  if (!dbConfigs[db]) throw new Error(`No DB config found for ${db}`);
  return parseEnvVariables(dbConfigs[db].mysqlOptions);
}

export function listDatabases() {
  return Object.entries(dbConfigs).map(([code, config]) => ({
    code,
    brand: config.brand || code,
  }));
}

export const allDbConfigs = Object.keys(dbConfigs);
