
const scriptUrl = "https://script.google.com/macros/s/AKfycbwZrOINEHR7RXTpAZ2g995sh3nSKNjciiVLPhUD2ypwt-qNdQulLhKHpYNP0wdPXehn/exec";

function toggleChat() {
    document.getElementById("chat-box").classList.toggle("open");
}

function saveUser() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value.replace(/^0/, '');
    if (!name || !phone) return alert("لطفاً نام و شماره را وارد کنید");

    localStorage.setItem("anykar_name", name);
    localStorage.setItem("anykar_phone", phone);
    document.getElementById("user-info").classList.add("hidden");
    document.getElementById("chat-input").classList.remove("hidden");
}

function sendMessage() {
    const message = document.getElementById("message").value;
    const name = localStorage.getItem("anykar_name");
    const phone = localStorage.getItem("anykar_phone");

    if (!message) return;

    fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, message })
    }).then(res => {
        const chatBody = document.getElementById("chat-body");
        const msgElement = document.createElement("div");
        msgElement.textContent = "شما: " + message;
        chatBody.appendChild(msgElement);
        document.getElementById("message").value = "";
    });
}

window.addEventListener("load", () => {
    if (localStorage.getItem("anykar_name") && localStorage.getItem("anykar_phone")) {
        document.getElementById("user-info").classList.add("hidden");
        document.getElementById("chat-input").classList.remove("hidden");
    }
});
