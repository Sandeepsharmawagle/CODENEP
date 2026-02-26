import { readData, writeData } from "../utils/fileHelper.js";

const FILE = "about.json";

export const getAboutData = (req, res) => {
  try {
    const data = readData(FILE);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateAboutData = (req, res) => {
  try {
    const current = readData(FILE);
    const updated = { ...current, ...req.body };
    if (req.body.stats) {
      updated.stats = JSON.parse(req.body.stats);
    }
    if (req.file) {
      updated.image = `/uploads/${req.file.filename}`;
    }
    writeData(FILE, updated);
    res.json({ message: "About updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
