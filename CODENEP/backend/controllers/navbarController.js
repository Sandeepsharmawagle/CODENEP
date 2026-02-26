import { readData, writeData } from "../utils/fileHelper.js";

const FILE = "navbar.json";

export const getNavbar = (req, res) => {
  try {
    const data = readData(FILE);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateNavbar = (req, res) => {
  try {
    const current = readData(FILE);
    const updated = { ...current, ...req.body };
    if (req.file) {
      updated.logo = `/uploads/${req.file.filename}`;
    }
    writeData(FILE, updated);
    res.json({ message: "Navbar updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
