import { ReportValidator } from "../Validators/index.js";
import { DatabaseService } from "../Services/index.js";

class ReportController {
  static process(req, res) {
    const { action } = req.params;

    const fn = ReportController[action];
    if (typeof fn !== "function") {
      return res
        .status(404)
        .json({ ok: false, error: `unknown action: ${action}` });
    }
    const result = fn(req, res);

    return result;
  }

  static postExportUnusedChipExcel(req, res) {
    const params = req.body;
    const { error, value } =
      ReportValidator.postExportUnusedChipExcelSchema.validate(params);

    if (error) {
      return res.status(400).json({ ok: false, error: error.details });
    }
    console.log(value);
    const queries = value.server.map(async (dbName) => {
      const connection = DatabaseService.getConnection(dbName);
      console.log(connection);
      if (!connection) {
        return [];
      }
      const query = `
    SELECT *
    FROM 
      Account
`;
      const [results] = await connection.query(query);
      console.log([results]);
    });

    console.log(queries);
    return res.json({ ok: true, msg: "done" });
  }
}
export default ReportController;
