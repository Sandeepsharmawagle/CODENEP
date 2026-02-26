import { readData, writeData } from "../utils/fileHelper.js";

const FILE = "hero.json";

export const getHeroData = (req, res) => {
  try {
    const data = readData(FILE);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateHeroData = (req, res) => {
  try {
    const current = readData(FILE);
    const updated = { ...current, ...req.body };
    if (req.file) {
      updated.backgroundImage = `/uploads/${req.file.filename}`;
    }
    writeData(FILE, updated);
    res.json({ message: "Hero updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
