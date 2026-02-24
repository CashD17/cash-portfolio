const contactBtn = document.querySelector(".contact");

const contactSection = document.querySelector(".bottom2"); 

contactBtn.addEventListener("click", () => {
  contactSection.scrollIntoView({ behavior: "smooth" });
});




const sendBtn = document.querySelector(".contact3");
const nameInput = document.querySelector(".txt");
const emailInput = document.querySelector(".email");
const messageInput = document.querySelector(".msg");

sendBtn.addEventListener("click", function () {

    // Remove previous error styles
    nameInput.style.borderBottom = "2px solid white";
    emailInput.style.borderBottom = "2px solid white";
    messageInput.style.borderBottom = "2px solid white";

    let hasError = false;

    // Check NAME
    if (nameInput.value.trim() === "") {
        nameInput.style.borderBottom = "2px solid red";
        hasError = true;
    }

    // Check EMAIL
    if (emailInput.value.trim() === "") {
        emailInput.style.borderBottom = "2px solid red";
        hasError = true;
    }

    // Check MESSAGE
    if (messageInput.value.trim() === "") {
        messageInput.style.borderBottom = "2px solid red";
        hasError = true;
    }

    if (hasError) {
        alert("Please fill in all fields.");
        return;
    }

    // Success
    alert("Message sent successfully ✅");

    // Clear inputs
    nameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";
});