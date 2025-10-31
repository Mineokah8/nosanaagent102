import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import { readDocument, summarizeText } from "./tools/index.js"; // imports all tools

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // allow all origins for dev; tighten for production
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());

// ✅ Base route
app.get("/", (req, res) => {
  res.send(
    "🚀 MCP Server is running with /read, /summarize, and /analyze tools!"
  );
});

// ✅ Socket connection
io.on("connection", (socket) => {
  console.log("⚡ Client connected:", socket.id);

  // Handle incoming messages from the frontend
  socket.on("user_message", async (msg) => {
    console.log("📩 Received from frontend:", msg);

    let reply = "";

    try {
      // Simple agent logic
      if (msg.startsWith("/read")) {
        const filename = msg.split(" ")[1];
        const result = await readDocument(filename);
        reply = result.success ? result.content : result.error;
      } else if (msg.startsWith("/summarize")) {
        const text = msg.replace("/summarize ", "");
        const result = await summarizeText(text);
        reply = result.success
          ? result.summary
          : "⚠️ Could not summarize text.";
      } else {
        reply = `🤖 Try commands:
        • /read <filename>
        • /summarize <text>
        • /analyze <text>`;
      }
    } catch (error) {
      console.error("❌ Agent Error:", error);
      reply = "An error occurred while processing your request.";
    }

    // Send reply back to frontend
    socket.emit("agent_reply", reply);
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    console.log("❎ Client disconnected:", socket.id);
  });
});

// ✅ Start server
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`✅ MCP Server listening on port ${PORT}`);
});
