// Manages real-time chat communication via WebSockets, ensuring only authenticated users can send messages.

/*
Accepts WebSocket connections
Verifies JWT on every message
Stores connected users
Broadcasts messages to all clients
*/

const WebSocket = require("ws");
const { verifyToken } = require("./jwtService");

const clients = new Map();

function setupWebSocket(server) {
  const wss = new WebSocket.Server({ server });

  // An event listener on the WebSocket server -> when a new client connects, run this function:
  wss.on("connection", (ws) => {
    console.log("🔌 Client connected");

    ws.on("message", (message) => {
      try {
        const data = JSON.parse(message);

        console.log("📩 Incoming:", data);
        console.log("🔐 Verifying JWT...");

        const user = verifyToken(data.token);

        if (!user) {
          console.log("❌ JWT INVALID → rejected");
          ws.send(JSON.stringify({ error: "Invalid token" }));
          return;
        }

        clients.set(ws, user.username);

        console.log("✅ JWT VALID:", user.username);

        if (!data.message) return;

        // Broadcast
        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(
              JSON.stringify({
                user: user.username,
                message: data.message,
              })
            );
          }
        });
      } catch {
        ws.send(JSON.stringify({ error: "Invalid format" }));
      }
    });

    ws.on("close", () => {
      clients.delete(ws);
      console.log("❌ User disconnected");
    });
  });
}

module.exports = setupWebSocket;