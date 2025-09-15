// import DatabaseService from "./DatabaseService.js";
// import CurrencyService from "./CurrencyService.js";

// import fs from "fs";
// import path from "path";

// const dbConfigPath = path.join(process.cwd(), "config/dbconfig");

// function getAvailableDbNames() {
//   return fs
//     .readdirSync(dbConfigPath)
//     .filter((file) => file.endsWith(".json"))
//     .map((file) => file.replace(".json", ""));
// }

// async function getDemoList(filters = {}) {
//   try {
//     const is_testMap = {
//       no: 0,
//       yes: 1,
//       all: "all",
//     };
//     const { currency = "all", server = "all", is_test = "all" } = filters;

//     const currencyMap = await CurrencyService.getCurrencyList();
//     let availableDbNames = getAvailableDbNames();

//     if (currency !== "all") {
//       availableDbNames = currencyMap[currency] || [];
//     }
//     if (server !== "all") {
//       availableDbNames = availableDbNames.includes(server) ? [server] : [];
//     }
//     const queries = availableDbNames.map(async (dbName) => {
//       const connection = DatabaseService.getConnection(dbName);
//       if (!connection) {
//         console.warn(`無法連接 ${dbName}，跳過`);
//         return null;
//       }

//       let query = `
//                 SELECT account.username,account.is_test
//                 FROM account
//                 WHERE account.username = 'alexander'
//             `;
//       let params = [];
//       if (is_testMap[is_test] !== "all") {
//         query += ` AND account.is_test = ?`;
//         params.push(is_testMap[is_test]);
//       }
//       // console.log(`執行查詢: ${query} with params: ${params}`);
//       try {
//         const [results] = await connection.query(query, params);
//         return results.map((row) => ({
//           username: row.username,
//           is_test: row.is_test,
//           db_name: dbName,
//         }));
//       } catch (err) {
//         console.error(`查詢 ${dbName} 發生錯誤:`, err);
//         return null;
//       }
//     });

//     const results = await Promise.all(queries);
//     const flatResults = results.flat().filter(Boolean);
//     console.log(flatResults);

//     return flatResults;
//   } catch (error) {
//     console.error("❌ 取得所有遊戲供應商時發生錯誤:", error);
//     return {};
//   }
// }

// async function updateDemoStatus(updates) {
//   if (!Array.isArray(updates) || updates.length === 0) {
//     throw new Error("請提供有效的更新資料");
//   }

//   const updatePromises = updates.map(async ({ server, username, is_test }) => {
//     const connection = DatabaseService.getConnection(server);
//     if (!connection) {
//       console.warn(`⚠️ 無法連接資料庫: ${server}`);
//       return {
//         server,
//         username,
//         is_test,
//         success: false,
//         error: "無法連接資料庫",
//       };
//     }

//     try {
//       const query = "UPDATE account SET is_test = ? WHERE username = ?";
//       // console.log(`執行查詢: ${query} with values: ${is_test}, ${username}`);
//       const [result] = await connection.query(query, [is_test, username]);

//       return {
//         server,
//         username,
//         is_test,
//         success: result.affectedRows > 0,
//         message: result.affectedRows > 0 ? "更新成功" : "找不到該帳號",
//       };
//     } catch (err) {
//       console.error(`❌ 更新失敗 (${server} - ${username}):`, err);
//       return {
//         server,
//         username,
//         is_test,
//         success: false,
//         error: err.message,
//       };
//     }
//   });

//   return Promise.all(updatePromises);
// }

// export default {
//   getDemoList,
//   updateDemoStatus,
//   getAvailableDbNames,
// };
