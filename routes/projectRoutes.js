const express = require("express");
const router = express.Router();
const { createProject, getProject, listProjects, saveProject } = require("../controllers/projectController");
const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.post("/", createProject);
router.get("/", listProjects);
router.get("/:id", getProject);
router.put("/:id", saveProject);

module.exports = router;
