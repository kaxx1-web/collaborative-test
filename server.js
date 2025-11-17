import express from "express";
import http from "http";
import { Server } from "socket.io";

const PORT = process.env.PORT || 3000;
const app = express();
const server = http.createServer(app);

// Enable CORS so your GH Pages or React app can connect
const io = new Server(server, {
  cors: {
    origin: "*",             // you can restrict this later
    methods: ["GET", "POST"]
  }
});


app.use(express.static("docs"));

io.on("connection", (socket) => {
    console.log("a user connected:", + socket.id);
    
    socket.on("draw", (data) => {
        socket.broadcast.emit("draw", data);
    });

    socket.on("clear", () => {
        socket.broadcast.emit("clear");
    });
    socket.on("disconnect", () => {
        console.log("user disconnected", socket.id);
    });
});

// server.listen(PORT, () => {
//     console.log(`listening on *:${PORT}`);
// });

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// server.listen(PORT, () => {
//     console.log("server is running on http://localhost:${PORT}");
// });