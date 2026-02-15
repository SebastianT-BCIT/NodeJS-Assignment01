const express = require("express");
const morgan = require("morgan");
const path = require("path");

const pagesRouter = require("./src/server/routes/pages.routes");
const apiRouter = require("./src/server/routes/api.routes");

const app = express();

app.use(morgan("dev"));
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", apiRouter);
app.use("/", pagesRouter);

app.use((req, res) => {
  res.status(404).send("Global 404");
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
