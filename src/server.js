const app = require("./app");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();

  return new Promise((resolve, reject) => {
    app.listen(PORT, () => {
      resolve(PORT);
    });
  });
};

startServer()
  .then((port) => {
    console.log(`Server successfully started on port ${port}`);
  })
  .catch((error) => {
    console.error("Server could not start");
    console.error(error);
  });
