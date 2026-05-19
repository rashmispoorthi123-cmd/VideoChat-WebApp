const express = require("express");
const app = express();

const server = require("http").createServer(app);

const io = require("socket.io")(server);

app.use(express.static("public"));

io.on("connection", socket => {

    console.log("User Connected");

    socket.on("join-room", room => {

        socket.join(room);

        socket.to(room).emit("message", "A user joined the room");

        socket.on("send-message", msg => {

            io.to(room).emit("message", msg);

        });

        socket.on("disconnect", () => {

            io.to(room).emit("message", "User disconnected");

        });

    });

});

server.listen(3000, () => {

    console.log("Server running on http://localhost:3000");

});