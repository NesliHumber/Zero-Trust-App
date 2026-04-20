// Main Backend Application

/*
Loads environment variables
Creates HTTPS server (using cert + key)
Serves frontend files
Handles login API
Hashes & verifies passwords
Starts WebSocket server

USERS → mock database (with hashed passwords)
/login POST → verifies user & returns JWT
HTTPS setup → required for wss://
*/

const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const https = require("https");
const fs = require("fs");
const cors = require("cors");
const bcrypt = require("bcrypt");

const { generateToken } = require("./jwtService");
const setupWebSocket = require("./wsHandler");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../client")));

console.log("SECRET:", process.env.SECRET_KEY);

// HTTPS CERT (SELF-SIGNED for dev)
const httpsOptions = {
  key: fs.readFileSync(path.join(__dirname, "key.pem")),
  cert: fs.readFileSync(path.join(__dirname, "cert.pem")),
};

// USERS with hashed passwords
const USERS = [
  {
    id: 1,
    username: "alice",
    password: bcrypt.hashSync("1234", 10),
  },
  {
    id: 2,
    username: "bob",
    password: bcrypt.hashSync("1234", 10),
  },
  {
    id: 3,
    username: "charlie",
    password: bcrypt.hashSync("1234", 10),
  },
];

// GET login page
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

// LOGIN with bcrypt
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = USERS.find((u) => u.username === username);

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = generateToken(user); // JWT generation: Calls → jwtService.js
  res.json({ token });
});

// HTTPS SERVER
const server = https.createServer(httpsOptions, app);

// WebSocket
setupWebSocket(server);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🔐 HTTPS Server running on https://localhost:${PORT}`);
});