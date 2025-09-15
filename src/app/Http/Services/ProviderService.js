// import DatabaseService from "./DatabaseService.js";
// import fs from "fs";
// import path from "path";

// const dbConfigPath = path.join(process.cwd(), "config/dbconfig");

// function getAvailableDbNames() {
//   return fs
//     .readdirSync(dbConfigPath)
//     .filter((file) => file.endsWith(".json"))
//     .map((file) => file.replace(".json", ""));
// }

// async function getProductProviderList() {
//   try {
//     const availableDbNames = getAvailableDbNames();

//     const queries = availableDbNames.map(async (dbName) => {
//       const connection = DatabaseService.getConnection(dbName);
//       if (!connection) {
//         console.warn(`無法連接 ${dbName}，跳過`);
//         return null;
//       }

//       const query = `
//                 SELECT provider.id AS provider_id,
//                        provider.index,
//                        provider.status AS provider_status,
//                        product.id AS product_id,
//                        product.code AS product_code,
//                        product.status AS product_status
//                 FROM provider
//                 JOIN product ON provider.product_id = product.id
//             `;

//       try {
//         const [results] = await connection.query(query);
//         return results.map((row) => ({
//           provider_id: row.provider_id,
//           provider_index: row.index,
//           provider_status: row.provider_status,
//           product_id: row.product_id,
//           product_code: row.product_code,
//           product_status: row.product_status,
//           db_name: dbName,
//         }));
//       } catch (err) {
//         console.error(`查詢 ${dbName} 發生錯誤:`, err);
//         return null;
//       }
//     });

//     const results = await Promise.all(queries);
//     const flatResults = results.flat().filter(Boolean);

//     let structuredData = {};

//     flatResults.forEach((row) => {
//       const server = row.db_name;
//       if (!row.provider_index) {
//         return;
//       }
//       const providerProduct = row.provider_index.split("#");

//       if (providerProduct.length !== 2) {
//         return;
//       }

//       const product = providerProduct[0].trim();
//       const provider = providerProduct[1].trim().toLowerCase();

//       if (!structuredData[server]) {
//         structuredData[server] = {};
//       }
//       if (!structuredData[server][product]) {
//         structuredData[server][product] = {
//           product_status: row.product_status,
//           provider_index: row.provider_index,
//           provider: [],
//         };
//       }

//       structuredData[server][product].provider.push({
//         provider: provider,
//         provider_status: row.provider_status,
//       });
//     });

//     return structuredData;
//   } catch (error) {
//     console.error("❌ 取得所有遊戲供應商時發生錯誤:", error);
//     return {};
//   }
// }

// async function getProductList(params) {
//   try {
//     const dataList = await getProductProviderList();
//     const transformData = (data) => {
//       return Object.fromEntries(
//         Object.entries(data).map(([key, value]) => [
//           key,
//           Object.fromEntries(
//             Object.entries(value).map(([subKey, subValue]) => {
//               const { provider, ...rest } = subValue;
//               return [subKey, rest];
//             })
//           ),
//         ])
//       );
//     };

//     const newData = transformData(dataList);
//     console.log(newData);
//     return newData;
//   } catch (error) {
//     console.error("❌ 取得產品清單時發生錯誤:", error);
//     return [];
//   }
// }
// async function getProviderList(params = {}) {
//   try {
//     const {
//       providers = "all",
//       product = "all",
//       server = "all",
//       status = "all",
//     } = params;

//     const dataList = await getProductProviderList();
//     const transformData = (data) => {
//       let result = {};

//       Object.entries(data).forEach(([dbname, products]) => {
//         Object.entries(products).forEach(([providerKey, details]) => {
//           if (!details.provider) return;

//           details.provider.forEach(({ provider, provider_status }) => {
//             if (
//               (providers !== "all" && providers !== provider) ||
//               (product !== "all" && product !== providerKey) ||
//               (server !== "all" && server !== dbname) ||
//               (status !== "all" && status !== String(provider_status))
//             ) {
//               return;
//             }

//             if (!result[provider]) {
//               result[provider] = {};
//             }

//             if (!result[provider][providerKey]) {
//               result[provider][providerKey] = [];
//             }

//             result[provider][providerKey].push({
//               bd: dbname,
//               status: provider_status,
//             });
//           });
//         });
//       });

//       return result;
//     };

//     const newData = transformData(dataList);
//     return newData;
//   } catch (error) {
//     console.error("❌ 取得產品清單時發生錯誤:", error);
//     return {};
//   }
// }
// // async function getGameProvider(params = {}) {
// //   try {
// //     const {
// //       providers = "all",
// //       product = "all",
// //       server = "all",
// //       status = "all",
// //     } = params;

// //     const dataList = await getProductProviderList();
// //     const transformData = (data) => {
// //       let result = {};

// //       Object.entries(data).forEach(([dbname, products]) => {
// //         Object.entries(products).forEach(([providerKey, details]) => {
// //           if (!details.provider) return;

// //           details.provider.forEach(({ provider, provider_status }) => {
// //             if (
// //               (providers !== "all" && providers !== provider) ||
// //               (product !== "all" && product !== providerKey) ||
// //               (server !== "all" && server !== dbname)
// //             ) {
// //               return;
// //             }

// //             if (!result[provider]) {
// //               result[provider] = {};
// //             }

// //             if (!result[provider][providerKey]) {
// //               result[provider][providerKey] = [];
// //             }

// //             result[provider][providerKey].push({
// //               bd: dbname,
// //               status: provider_status,
// //             });
// //           });
// //         });
// //       });

// //       return result;
// //     };

// //     const newData = transformData(dataList);
// //     return newData;
// //   } catch (error) {
// //     console.error("❌ 取得產品清單時發生錯誤:", error);
// //     return {};
// //   }
// // }

// async function updateProviderStatus(updates) {
//   if (!updates || !Array.isArray(updates) || updates.length === 0) {
//     throw new Error("請提供有效的更新資料");
//   }

//   const updatePromises = updates.map(
//     async ({ provider, product, server, status }) => {
//       const connection = DatabaseService.getConnection(server);
//       if (!connection) {
//         console.warn(`⚠️ 無法連接資料庫: ${server}`);
//         return {
//           provider,
//           product,
//           server,
//           success: false,
//           error: "無法連接資料庫",
//         };
//       }

//       try {
//         const query = "UPDATE provider SET status = ? WHERE `index` = ?";
//         const indexValue = `${product}#${provider}`;
//         await connection.query(query, [status, indexValue]);
//         return { provider, product, server, success: true };
//       } catch (err) {
//         console.error(`❌ 更新 Provider 狀態失敗:`, err);
//         return {
//           provider,
//           product,
//           server,
//           success: false,
//           error: err.message,
//         };
//       }
//     }
//   );

//   return Promise.all(updatePromises);
// }
// async function updateProductStatus(updates) {
//   if (!updates || !Array.isArray(updates) || updates.length === 0) {
//     throw new Error("請提供有效的更新資料");
//   }

//   const updatePromises = updates.map(async ({ code, server, status }) => {
//     const connection = DatabaseService.getConnection(server);
//     if (!connection) {
//       console.warn(`⚠️ 無法連接資料庫: ${server}`);
//       return { code, server, success: false, error: "無法連接資料庫" };
//     }

//     try {
//       const query = "UPDATE product SET status = ? WHERE `code` = ?";
//       await connection.query(query, [status, code]);
//       //console.log(query, [status, code]);
//       return { code, server, success: true };
//     } catch (err) {
//       console.error(`❌ 更新 Provider 狀態失敗:`, err);
//       return { code, server, success: false, error: err.message };
//     }
//   });

//   return Promise.all(updatePromises);
// }
// export default {
//   getProductProviderList,
//   getAvailableDbNames,
//   updateProviderStatus,
//   updateProductStatus,
//   getProviderList,
//   getProductList,
// };
