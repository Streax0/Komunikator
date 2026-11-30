
const p2pMessageInput = document.getElementById("p2p-send-btn");
const p2pMessage = document.getElementById("p2p-message");
p2pMessage.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        p2pMessage.required = false;
        p2pMessageInput.click();
        
    }
});