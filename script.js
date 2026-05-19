const socket = io();

const video = document.getElementById("video");

navigator.mediaDevices.getUserMedia({
    video:true,
    audio:true
})
.then(stream=>{

    video.srcObject = stream;

});

function joinRoom(){

    const room = document.getElementById("roomId").value;

    socket.emit("join-room", room);

}

function sendMessage(){

    const input = document.getElementById("messageInput");

    socket.emit("send-message", input.value);

    input.value = "";

}

socket.on("message", msg=>{

    const chatBox = document.getElementById("chatBox");

    const p = document.createElement("p");

    p.innerText = msg;

    chatBox.appendChild(p);

});