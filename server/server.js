const path = require("path"); // imports Node.js’s built-in path module
require("dotenv").config({ path: path.join(__dirname, ".env") }); // tells dotenv to load environment variables from the .env file located in the same folder as the current file
console.log("cwd:", process.cwd());
console.log("SECRET:", process.env.SECRET_KEY);

/* path.join(__dirname, ".env") ---> creates an absolute path to that file

__dirname ---> “the directory where this file lives,” not where I happened to run the Node process from. 
That is why this is more reliable than using a relative path like "./.env", which can fail if I start the server from a different folder.

require("dotenv").config({ path: path.join(__dirname, ".env") });
---> So if server.js is inside my server folder, this line is basically saying: “Look for server/.env and load it now.
*/

const express = require("express");
const http = require("http");
const cors = require("cors");

const { generateToken } = require("./jwtService");
const setupWebSocket = require("./wsHandler");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../client")));

// Fake users (for demo)
const USERS = [
  { id: 1, username: "alice", password: "1234" },
  { id: 2, username: "bob", password: "1234" },
  { id: 3, username: "charlie", password: "1234" }
];

// GET /login -> LOGIN PAGE (frontend) -> returns a HTML page
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

// POST /login -> LOGIN ROUTE (API) -> handles login logic (API)
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = USERS.find(
    u => u.username === username && u.password === password
  );

  if (user) {
    const token = generateToken(user);
    return res.json({ token });
  }

  res.status(401).json({ error: "Invalid credentials" });
});

const server = http.createServer(app);

// Setup WebSocket
setupWebSocket(server);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});