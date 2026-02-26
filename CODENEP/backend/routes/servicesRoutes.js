import express from "express";
import { getServicesData, updateServicesData } from "../controllers/servicesController.js";

const router = express.Router();

router.get("/", getServicesData);
router.put("/", updateServicesData);

export default router;
