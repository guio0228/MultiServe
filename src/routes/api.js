import express from "express";

import ApiController from "../app/Http/Controllers/ApiController.js";

const router = express.Router();

router.get("/database-name", ApiController.getDatabaseName);

export default router;
