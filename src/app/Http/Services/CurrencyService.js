// import DatabaseService from "./DatabaseService.js";
// import fs from "fs";
// import path from "path";

// const dbConfigPath = path.join(process.cwd(), "config/dbconfig");

// // **取得所有可用的 dbName**
// function getAvailableDbNames() {
//   return fs
//     .readdirSync(dbConfigPath)
//     .filter((file) => file.endsWith(".json"))
//     .map((file) => file.replace(".json", ""));
// }

// async function getCurrencyList() {
//   try {
//     const availableDbNames = getAvailableDbNames();

//     const queries = availableDbNames.map(async (dbName) => {
//       const connection = DatabaseService.getConnection(dbName);
//       if (!connection) {
//         console.warn(`⚠️ 無法連接 ${dbName}，跳過`);
//         return [];
//       }

//       const query = `
//                 SELECT currency.id AS currency_id,
//                        currency.code AS currency_code
//                 FROM currency
//                 WHERE status = 1
//             `;

//       try {
//         const [results] = await connection.query(query);
//         return results.map((row) => ({
//           currency_code: row.currency_code,
//           db_name: dbName,
//         }));
//       } catch (err) {
//         console.error(`❌ 查詢 ${dbName} 發生錯誤:`, err);
//         return [];
//       }
//     });

//     const results = await Promise.all(queries);

//     // 扁平化所有結果
//     const flatResults = results.flat();

//     // 整理成 { currency_code: [db1, db2] } 格式
//     const grouped = {};
//     for (const row of flatResults) {
//       if (!grouped[row.currency_code]) {
//         grouped[row.currency_code] = [];
//       }
//       if (!grouped[row.currency_code].includes(row.db_name)) {
//         grouped[row.currency_code].push(row.db_name);
//       }
//     }

//     return grouped;
//   } catch (error) {
//     console.error("❌ 取得所有遊戲供應商時發生錯誤:", error);
//     return {};
//   }
// }

// export default {
//   getCurrencyList,
// };
