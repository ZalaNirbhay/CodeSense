const express = require("express");
const app = express();
const aiRoutes = require("./src/routes/ai.routes");
require("dotenv").config();
const cors = require("cors");
app.use(cors());
app.use(express.json());

app.use("/ai", aiRoutes);
app.get("/", (req, res) => {
  res.send("Hello World nirbhay");
});

module.exports = app;
