const API_KEY = "AIzaSyAGa2uJNUrQtB7QlQ6QuNXQBKZCXNIJuzQ";
const API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-pro:generateContent?key=${API_KEY}`;

document.addEventListener("DOMContentLoaded", () => {
    const chatbotToggler = document.getElementById("chatbot-toggler");
    const chatbotPopup = document.getElementById("chatbot-popup");
    const closeChatbot = document.getElementById("close-chatbot");
    const chatBody = document.getElementById("chat-body");
    const chatForm = document.querySelector(".chat-form");
    const messageInput = document.getElementById("message-input");
    const sendButton = document.getElementById("send-message");
    const fileInput = document.getElementById("file-input");
    const fileUpload = document.getElementById("file-upload");
    const emojiPicker = document.getElementById("emoji-picker");
  
    // Toggle Chatbot Visibility
    const toggleChatbot = () => {
      const isHidden = chatbotPopup.hasAttribute("hidden");
      if (isHidden) {
        chatbotPopup.removeAttribute("hidden");
        chatbotToggler.setAttribute("aria-label", "Close Chatbot");
      } else {
        chatbotPopup.setAttribute("hidden", "");
        chatbotToggler.setAttribute("aria-label", "Open Chatbot");
      }
    };
  
    chatbotToggler.addEventListener("click", toggleChatbot);
    closeChatbot.addEventListener("click", () => chatbotPopup.setAttribute("hidden", ""));
  
    // Send Message
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
  
      const messageText = messageInput.value.trim();
      if (messageText === "") return;
  
      appendMessage("user", messageText);
      messageInput.value = "";
      chatBody.scrollTop = chatBody.scrollHeight;
  
      // Simulate Bot Response
      setTimeout(() => {
        appendMessage("bot", "I'm here to assist you!");
        chatBody.scrollTop = chatBody.scrollHeight;
      }, 1000);
    });
  
    // Append Message
    const appendMessage = (sender, message) => {
      const messageDiv = document.createElement("div");
      messageDiv.classList.add("message", sender === "bot" ? "bot-message" : "user-message");
  
      if (sender === "bot") {
        const botAvatar = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        botAvatar.setAttribute("class", "bot-avatar");
        botAvatar.setAttribute("width", "50");
        botAvatar.setAttribute("height", "50");
        botAvatar.setAttribute("viewBox", "0 0 1024 1024");
        botAvatar.innerHTML = `
          <path d="M738.3 287.6H285.7c-59 0-106.8 47.8-106.8 106.8v303.1c0 59 47.8 106.8 106.8 106.8h81.5v111.1c0 .7.8 1.1 1.4.7l166.9-110.6 41.8-.8h117.4l43.6-.4c59 0 106.8-47.8 106.8-106.8V394.5c0-59-47.8-106.9-106.8-106.9zM351.7 448.2c0-29.5 23.9-53.5 53.5-53.5s53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5-53.5-23.9-53.5-53.5zm157.9 267.1c-67.8 0-123.8-47.5-132.3-109h264.6c-8.6 61.5-64.5 109-132.3 109zm110-213.7c-29.5 0-53.5-23.9-53.5-53.5s23.9-53.5 53.5-53.5 53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5z" />
        `;
        messageDiv.appendChild(botAvatar);
      }
  
      const messageText = document.createElement("div");
      messageText.classList.add("message-text");
      messageText.textContent = message;
  
      messageDiv.appendChild(messageText);
      chatBody.appendChild(messageDiv);
    };
  
    // File Upload
    fileUpload.addEventListener("click", () => fileInput.click());
  
    fileInput.addEventListener("change", () => {
      if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        if (file.size > 5000000) {
          alert("File size should not exceed 5MB.");
          fileInput.value = "";
        } else {
          appendMessage("user", `Uploaded: ${file.name}`);
        }
      }
    });
  
    // Emoji Picker (Example with Placeholder Library)
    emojiPicker.addEventListener("click", () => {
      // Placeholder functionality for emoji picker
      appendMessage("user", "🙂"); // Replace with actual emoji picker logic
    });
  
    // Accessibility: Close chatbot on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !chatbotPopup.hasAttribute("hidden")) {
        chatbotPopup.setAttribute("hidden", "");
      }
    });
  });
  