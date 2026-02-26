import express from "express";
import multer from "multer";
import { getNavbar, updateNavbar } from "../controllers/navbarController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", getNavbar);
router.put("/", upload.single("logo"), updateNavbar);

export default router;
