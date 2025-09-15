// import ProviderService from "../Services/ProviderService.js";

// class ToolController {
//     static async providerSwitch(req, res) {
//         try {
//             const { updates } = req.body;

//             if (!updates || !Array.isArray(updates) || updates.length === 0) {
//                 return res.status(400).json({ error: "請提供有效的更新資料" });
//             }

//             const results = await ProviderService.updateProviderStatus(updates);
//             res.json({ success: true, results });
//         } catch (error) {
//             console.error("❌ 更新 Provider 狀態失敗:", error);
//             res.status(500).json({ error: "伺服器錯誤", details: error.message });
//         }
//     }

//     static async productSwitch(req, res) {
//         try {
//             const { updates } = req.body;

//             if (!updates || !Array.isArray(updates) || updates.length === 0) {
//                 return res.status(400).json({ error: "請提供有效的更新資料" });
//             }

//             const results = await ProviderService.updateProductStatus(updates);
//             res.json({ success: true, results });
//         } catch (error) {
//             console.error("❌ 更新 Provider 狀態失敗:", error);
//             res.status(500).json({ error: "伺服器錯誤", details: error.message });
//         }
//     }
// }

// export default ToolController;
