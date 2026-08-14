const Project = require("../models/Project");

exports.createProject = async (req, res) => {
  try {
    const project = await Project.create({
      title: req.body.title || "Untitled Project",
      owner: req.user.id,
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: "Failed to create project", error: err.message });
  }
};

exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch project", error: err.message });
  }
};

exports.listProjects = async (req, res) => {
  try {
    const projects = await Project.find({ owner: req.user.id }).sort({ updatedAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Failed to list projects", error: err.message });
  }
};

exports.saveProject = async (req, res) => {
  try {
    const { canvasHtml, canvasCss, canvasData, title } = req.body;
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { $set: { canvasHtml, canvasCss, canvasData, ...(title && { title }) } },
      { new: true }
    );
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: "Failed to save project", error: err.message });
  }
};
