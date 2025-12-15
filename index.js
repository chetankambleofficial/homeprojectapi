const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors()); // Enable CORS for all routes

// Endpoint to get vessels
app.get("/api/vessels", (req, res) => {
  const filePath = path.join(__dirname, "data.json");
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error("Failed to read vessels.json:", err);
      return res.status(500).json({ error: "Failed to load vessels" });
    }
    try {
      const vessels = JSON.parse(data);
      res.json(vessels);
    } catch (parseError) {
      console.error("Failed to parse JSON:", parseError);
      res.status(500).json({ error: "Invalid JSON format" });
    }
  });
});

app.get("/api/general-ledger", (req, res) => {
  const filePath = path.join(__dirname, "generalLadger.json");
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error("Failed to read vessels.json:", err);
      return res.status(500).json({ error: "Failed to load general-ledger" });
    }
    try {
      const vessels = JSON.parse(data);
      res.json(vessels);
    } catch (parseError) {
      console.error("Failed to parse JSON:", parseError);
      res.status(500).json({ error: "Invalid JSON format" });
    }
  });
});

app.get("/api/openbillrequest", (req, res) => {
  const filePath = path.join(__dirname, "openbillrequest.json");
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error("Failed to read vessels.json:", err);
      return res.status(500).json({ error: "Failed to load general-ledger" });
    }
    try {
      const vessels = JSON.parse(data);
      res.json(vessels);
    } catch (parseError) {
      console.error("Failed to parse JSON:", parseError);
      res.status(500).json({ error: "Invalid JSON format" });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
