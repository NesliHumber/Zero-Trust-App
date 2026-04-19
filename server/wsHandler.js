const WebSocket = require("ws");
const { verifyToken } = require("./jwtService");
const clients = new Map();

function setupWebSocket(server) {
  const wss = new WebSocket.Server({ server });

  wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.on("message", (message) => {
      try {
        const data = JSON.parse(message);

        console.log("📩 Incoming message:", data);
        // 🔐 VERIFY TOKEN
        console.log("🔐 Verifying JWT...");

        const user = verifyToken(data.token);

        if (!user) {
          console.log("❌ INVALID TOKEN: JWT INVALID → Message rejected");
          ws.send(JSON.stringify({ error: "Invalid token" }));
          return;
        }

        // Track user
        clients.set(ws, user.username);
        console.log("Connected users:", [...clients.values()]);

        console.log(`✅ VALID TOKEN: JWT VALID for user: ${user.username}`);
        console.log(`Message accepted from ${user.username}: ${data.message}`);

        // Broadcast to all clients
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

      } catch (err) {
        ws.send(JSON.stringify({ error: "Invalid format" }));
      }

      ws.on("close", () => {
        clients.delete(ws);
        console.log("User disconnected");
      });
    });
  });
}

module.exports = setupWebSocket;