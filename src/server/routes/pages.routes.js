const express = require("express");
const router = express.Router();
const path = require("path");
const { projectsView, projectDetailsView } = require("../../../public/js/projects");

router.get("/", (req, res) => {
  res.render("index", { title: "Home" });
});

router.get("/about", (req, res) => {
  res.render("about", { title: "About" });
});

router.get("/projects", projectsView);

router.get("/projects/:id", projectDetailsView);

router.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact" });
});

router.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  console.log("New contact message:");
  console.log({ name, email, message });
  res.status(200).render("contact-success", { title: "Contact-success" });
});

module.exports = router;
