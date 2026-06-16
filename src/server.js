const express = require("express");
const bookRouter = require("./routes/bookRoutes");
const connectDB = require("./config/db");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const PORT = process.env.PORT || 3000;
const startServer = async () => {
  app.use(express.json());
  app.use("/", bookRouter);

  app.listen(PORT);
};
startServer()
  .then(() => {
    console.log(`Server successfully started on port ${PORT}`);
  })
  .catch((error) => {
    console.error("Server could not start");
    console.error(error);
  });
