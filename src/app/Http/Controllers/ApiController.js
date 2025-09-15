import DatabaseInfoService from "#services/DatabaseInfoService";

class ApiController {
  static getDatabaseName(req, res) {
    const dbs = DatabaseInfoService.getDatabaseOptions();
    res.json({ databases: dbs });
  }
}

export default ApiController;
