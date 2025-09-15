// server.ts
import dotenv from "dotenv";
import { type Application } from "express"; 
import createApp from "#app";
import logger from "#bootstrap/logger";

dotenv.config();

const app: Application = createApp();
const port = Number(process.env.PORT ?? 3020);


(async () => {
  try {
    // 靜態檔：直接送 dist

    app.listen(port, () => {
      console.log(`http://localhost:${port}`);
    });
  } catch (error) {
    logger.error(error instanceof Error ? error.stack ?? error.message : error);
    process.exit(1);
  }
})();

process.on("uncaughtException", (error: Error) => {
  logger.error("Uncaught Exception:", error.stack ?? error.message);
  process.exit(1);
});

process.on("unhandledRejection", (reason: unknown) => {
  logger.error("Unhandled Rejection:", reason);
  process.exit(1);
});
