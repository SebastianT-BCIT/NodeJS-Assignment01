const express = require("express");
const router = express.Router();
const data = require("../../../data/projects");
const projects = data.projects;

router.get("/projects", (req, res) => {
  try {
    const q = req.query.q?.toLowerCase();

    let results = projects.filter((p) => p.status === true);

    if (q) {
      results = results.filter((project) => {
        return (coincidence =
          project.title.toLowerCase().includes(q) ||
          project.tagline.toLowerCase().includes(q) ||
          project.description.toLowerCase().includes(q) ||
          project.stack.some((item) => item.toLowerCase().includes(q)) ||
          project.tags.some((item) => item.toLowerCase().includes(q)));
      });
    }
    res.json(results);
  } catch (err) {
    console.error("Error on GET /api/projects:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/projects/:id", (req, res) => {
  try {
    const id = req.params.id;
    const project = projects.find((p) => p.id === id && p.status === true);

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    res.json(project);
  } catch (err) {
    console.error("Error on GET /api/projects/:id:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.use((req, res) => {
  res.status(404).json({ error: "404 - Not found" });
});

module.exports = router;
