

// keepalive.js
import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3001;

const MAIN_URL = process.env.MAIN_URL; // Render URL of main server

app.get("/", (req, res) => {
  res.send("KeepAlive server running");
});

// Ping main server every 4 minutes
setInterval(async () => {
  try {
    console.log("Pinging main server...");
    await fetch(MAIN_URL);
  } catch (e) {
    console.log("Failed to ping main:", e.message);
  }
}, 4 * 60 * 1000);

app.listen(PORT, () => {
  console.log("KeepAlive running on port", PORT);
});
