import express from "express";
import path from "path";

const router = express.Router();

// **📌 提供 Views**
router.get("/", (req, res) =>
  res.sendFile(path.join(process.cwd(), "/client/index.html"))
);
// **📌 提供 Views**

router.get("/tools", (req, res) =>
  res.sendFile(path.join(process.cwd(), "/client/views/tools.html"))
);
router.get("/providerSwitch", (req, res) =>
  res.sendFile(path.join(process.cwd(), "/client/views/providerSwitch.html"))
);
router.get("/productSwitch", (req, res) =>
  res.sendFile(path.join(process.cwd(), "/client/views/productSwitch.html"))
);
router.get("/demoSwitch", (req, res) =>
  res.sendFile(path.join(process.cwd(), "/client/views/demoSwitch.v2.html"))
);
export default router;
