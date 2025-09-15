import Database from "better-sqlite3";
import path from "path";

const outFile = path.resolve("src/storage/app/fg_system.db");
const db = new Database(outFile, { fileMustExist: false });

// 建議的性能參數
db.pragma("journal_mode = WAL");
db.pragma("synchronous = NORMAL");

// 建立 users 表
//  password SHA-256 雜湊 (固定 64 長度)
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    username   CHAR(20) UNIQUE NOT NULL,
    password   CHAR(64) NOT NULL,
    created_at CHAR(19) NOT NULL DEFAULT (datetime('now')),
    updated_at CHAR(19) NOT NULL DEFAULT (datetime('now')),
    deleted_at CHAR(19) DEFAULT NULL
  )
`);
