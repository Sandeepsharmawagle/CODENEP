import { readData, writeData } from "../utils/fileHelper.js";

const FILE = "projects.json";

export const getProjectsData = (req, res) => {
  try {
    const data = readData(FILE);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getProjectById = (req, res) => {
  try {
    const data = readData(FILE);
    const project = data.projects.find((p) => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateProjectsData = (req, res) => {
  try {
    const current = readData(FILE);
    const updated = { ...current, ...req.body };
    if (req.body.projects) {
      updated.projects = JSON.parse(req.body.projects);
    }
    writeData(FILE, updated);
    res.json({ message: "Projects updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
