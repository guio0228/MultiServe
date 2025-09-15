// src/bootstrap/configCache.ts
import fs from "fs";
import path from "path";

type RawDatabases = Record<string, Record<string, unknown>>;

type CachedEntry = {
  mysqlOptions: {
    localPort: string,
    remoteHost: string,
    remotePort: string,
    database: string,
    username: string,
    password: string,
  },
} & Record<string, unknown>;

const srcFile = path.resolve("src/config/databases.json");
const outFile = path.resolve("src/bootstrap/cache/config.cached.json");

function buildCache(): void {

  const raw = fs.readFileSync(srcFile, "utf8");
  const dbs: RawDatabases = JSON.parse(raw);

  const cached: Record<string, CachedEntry> = {};

  for (const [key, val] of Object.entries(dbs)) {
    cached[key] = {
      ...val,
      mysqlOptions: {
        localPort: `$${key}_MYSQL_LOCAL_PORT`,
        remoteHost: `$${key}_MYSQL_REMOTE_HOST`,
        remotePort: `$${key}_MYSQL_REMOTE_PORT`,
        database: `$${key}_MYSQL_DATABASE`,
        username: `$${key}_MYSQL_USERNAME`,
        password: `$${key}_MYSQL_PASSWORD`,
      },
    };
  }

  fs.mkdirSync(path.dirname(outFile), { recursive: true });

  fs.writeFileSync(outFile, JSON.stringify(cached, null, 2), "utf8");
}

console.log("Building config cache...");
buildCache();
console.log("Config cache built successfully.");
