const button = document.createElement("button");

button.innerText = "Chat";
button.style.position = "fixed";
button.style.bottom = "20px";
button.style.right = "20px";
button.style.padding = "12px";

document.body.appendChild(button);

const chatWindow = document.createElement("div");

chatWindow.innerHTML = `
<div id="chatbox" style="
position:fixed;
bottom:70px;
right:20px;
width:300px;
height:400px;
background:white;
border:1px solid #ccc;
display:none;
flex-direction:column;
">
<div id="messages" style="flex:1;overflow:auto;"></div>
<input id="input" placeholder="Type message..." />
</div>
`;

document.body.appendChild(chatWindow);

button.onclick = () => {
  const box = document.getElementById("chatbox");
  box.style.display = box.style.display === "none" ? "flex" : "none";
};

document.addEventListener("keydown", async (e) => {

 if(e.key === "Enter"){

   const input = document.getElementById("input");
   const msg = input.value;

   const response = await fetch("http://127.0.0.1:8000/chat",{
     method:"POST",
     headers:{
       "Content-Type":"application/json"
     },
     body:JSON.stringify({
       message:msg,
       session_id:"123"
     })
   });

   const data = await response.json();

   const messages = document.getElementById("messages");

   messages.innerHTML += `<div>You: ${msg}</div>`;
   messages.innerHTML += `<div>Bot: ${data.reply}</div>`;

   input.value="";
 }
});