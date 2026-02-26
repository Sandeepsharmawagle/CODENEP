import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import navbarRoutes from "./routes/navbarRoutes.js";
import heroRoutes from "./routes/heroRoutes2.js";
import aboutRoutes from "./routes/aboutRoutes.js";
import servicesRoutes from "./routes/servicesRoutes.js";
import projectsRoutes from "./routes/projectsRoutes.js";
import testimonialsRoutes from "./routes/testimonialsRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import footerRoutes from "./routes/footerRoutes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Module-wise Routes
app.use("/api/navbar", navbarRoutes);
app.use("/api/hero", heroRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/testimonials", testimonialsRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/footer", footerRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});