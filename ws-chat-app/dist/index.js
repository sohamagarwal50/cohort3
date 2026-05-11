import { WebSocketServer, WebSocket } from "ws";
let allSockets = [];
let users = 0;
const ws = new WebSocketServer({ port: 8080 });
ws.on("connection", (socket) => {
    users++;
    console.log(`User ${users} connected`);
    socket.on("message", (message) => {
        const msg = JSON.parse(message.toString());
        if (msg.type === "join") {
            console.log(`User joined room: ${msg.payload.roomId}`);
            allSockets.push({ socket: socket, roomId: msg.payload.roomId });
        }
        else if (msg.type === "chat") {
            console.log("user wants to chat");
            const userRoomId = allSockets.find(user => user.socket === socket)?.roomId;
            for (let i = 0; i < allSockets.length; i++) {
                if (allSockets[i]?.roomId === userRoomId && allSockets[i]?.socket !== socket) {
                    allSockets[i]?.socket.send(msg.payload.message);
                }
            }
        }
    });
});
//# sourceMappingURL=index.js.map