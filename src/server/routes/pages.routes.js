const express = require("express");
const router = express.Router();
const path = require("path");

const pagesDir = path.join(__dirname, "../../pages");

router.get("/", (req, res) => {
  res.sendFile(path.join(pagesDir, "index.html"));
});

router.get("/about", (req, res) => {
  res.sendFile(path.join(pagesDir, "about.html"));
});

router.get("/projects", (req, res) => {
  res.sendFile(path.join(pagesDir, "projects.html"));
});

router.get("/contact", (req, res) => {
  res.sendFile(path.join(pagesDir, "contact.html"));
});

router.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  console.log("New contact message:");
  console.log({ name, email, message });

  res.status(200).json({ success: true, message: "Message received successfully!" });
});

module.exports = router;
