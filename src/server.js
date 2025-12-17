// server.js (CommonJS)
const express = require("express");
require("dotenv").config();
const router = require("./Routes/index.js");

const app = express();
const PORT = 5000

app.use(express.json());

// Root route
app.get("/", (_req, res) => {
  res.json("hi, prisma running successfully...");
});

// Use routes
app.use(router);

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
