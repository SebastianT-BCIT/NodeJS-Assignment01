const express = require("express");
const morgan = require("morgan");
const path = require("path");
const app = express();

const pagesRouter = require("./src/server/routes/pages.routes");
const apiRouter = require("./src/server/routes/api.routes");

const expressLayouts = require("express-ejs-layouts");

app.set("views", path.join(__dirname, "views"));

app.set("view engine", "ejs");

app.use(expressLayouts);
app.use(morgan("dev"));
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", apiRouter);
app.use("/", pagesRouter);

app.use((req, res) => {
  res.status(404).send("Global 404");
});

app.set("layout", "./layouts/layout-full");

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
