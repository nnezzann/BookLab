const express = require("express");
const bookRouter = require("./routes/bookRoutes");

const app = express();

app.use(express.json());
app.use("/", bookRouter);

module.exports = app;
