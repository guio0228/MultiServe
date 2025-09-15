import mysql from "mysql2/promise";
import { getDbConfig } from "#bootstrap/database";

const pools = {};

export function getPool(db) {
  if (!pools[db]) {
    console.log(`Creating pool for DB: ${db}`);
    const conf = getDbConfig(db);
    pools[db] = mysql.createPool({
      host: conf.remoteHost,
      port: conf.remotePort,
      user: conf.username,
      password: conf.password,
      database: conf.database,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      maxIdle: 5,
      idleTimeout: 60000,
    });
  }
  return pools[db];
}

export function getPools(dbs) {
  return Object.fromEntries(dbs.map((db) => [db, getPool(db)]));
}
