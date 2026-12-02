// Send message on Enter key press
const p2pMessageInput = document.getElementById("p2p-send-btn");
const p2pMessage = document.getElementById("p2p-message");
p2pMessage.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        p2pMessage.required = false;
        p2pMessageInput.click();
        
    }
});

// Toggle the side panel

const sidebutton = document.getElementById("sidebutton");
const sidepanel = document.getElementById("side");
const sidecontent = document.getElementById("side-content");

sidebutton.addEventListener("click", () => {
    if (sidepanel.style.width === "250px") {
        sidepanel.style.width = "52px";
        sidebutton.innerHTML = "↷";
        sidecontent.style.display = "none";
    } else {
        sidepanel.style.width = "250px";
        sidebutton.innerHTML = "⤬"; 
        sidecontent.style.display = "block";
    }
})

