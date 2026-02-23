const data = require("../../data/projects");
const projects = data.projects;

function projectsView(req, res, q = "") {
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
    return res.render("projects", { title: "Projects", projects: results });
  } catch (err) {
    return res.status(500).render("projects", { title: "Projects", projects: [] });
  }
}

function projectDetailsView(req, res) {
  try {
    const id = req.params.id;
    const project = projects.find((p) => p.id === id && p.status === true);

    if (!project) {
      return res.status(404).render("404", { title: "Project Not Found" });
    }

    return res.render("project-details", { title: `Project ${id}`, project, projects, layout: "./layouts/layout-sidebar" });
  } catch (err) {
    res.status(500).render("project-details", { title: "Project Details", project: null });
  }
}

module.exports = { projectsView, projectDetailsView };
