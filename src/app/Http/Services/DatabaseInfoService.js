import { listDatabases } from "#bootstrap/database";

class DatabaseInfoService {
  static getDatabaseOptions() {
    return listDatabases();
  }
}

export default DatabaseInfoService;
