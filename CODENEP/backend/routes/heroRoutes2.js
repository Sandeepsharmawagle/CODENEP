import express from "express";
import multer from "multer";
import { getHeroData, updateHeroData } from "../controllers/heroController2.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", getHeroData);
router.put("/", upload.single("backgroundImage"), updateHeroData);

export default router;
