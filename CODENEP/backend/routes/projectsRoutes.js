import express from "express";
import { getProjectsData, getProjectById, updateProjectsData } from "../controllers/projectsController.js";

const router = express.Router();

router.get("/", getProjectsData);
router.get("/:id", getProjectById);
router.put("/", updateProjectsData);

export default router;
