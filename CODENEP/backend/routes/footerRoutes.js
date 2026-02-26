import express from "express";
import { getFooterData, updateFooterData } from "../controllers/footerController.js";

const router = express.Router();

router.get("/", getFooterData);
router.put("/", updateFooterData);

export default router;
