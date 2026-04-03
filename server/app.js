import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  socket.on("message", ({ room, message }) => {
    console.log("Received message:", message);
    io.to(room).emit("recivedMessage", message);
  });
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
const port = 3000;

app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello world");
});

server.listen(port, () => {
  console.log(`Server is listening to port ${port}`);
});
