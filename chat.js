function toggleChat() {
  const chatBox = document.getElementById("chat-container");
  chatBox.classList.toggle("hidden");
}

function handleKey(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
}

function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (message === "") return;

  appendMessage("user", message);
  input.value = "";

  // Simulated AI response
  setTimeout(() => {
    const reply = getBotResponse(message);
    appendMessage("bot", reply);
  }, 600);
}

function appendMessage(sender, text) {
  const msgDiv = document.createElement("div");
  msgDiv.className = sender === "bot" ? "bot-msg" : "user-msg";
  msgDiv.innerHTML = `<strong>${sender === "bot" ? "Nexy" : "You"}:</strong> ${text}`;
  document.getElementById("chat-body").appendChild(msgDiv);
  document.getElementById("chat-body").scrollTop = document.getElementById("chat-body").scrollHeight;
}

function getBotResponse(input) {
  input = input.toLowerCase();

  if (input.includes("project") || input.includes("upload")) {
    return "You can upload your project in the ‘My Projects’ section on the dashboard.";
  } else if (input.includes("ai") || input.includes("quantum") || input.includes("biotech")) {
    return "Check out our Quantum, AI, and Biotech modules under 'Advanced Topics'.";
  } else if (input.includes("who created") || input.includes("founder")) {
    return "NEXUS was founded by passionate innovators like Aditya Roy!";
  } else if (input.includes("teachers") || input.includes("kaustav") || input.includes("supriyo")) {
    return "Your project guides are Mr. Kaustav Sengupta and Mr. Supriyo Das.";
  } else if (input.includes("experiment") || input.includes("submit")) {
    return "Submit experiments via Dashboard → My Experiments.";
  } else if (input.includes("stats") || input.includes("leaderboard")) {
    return "Visit the Dashboard leaderboard to track XP and contributions.";
  } else if (input.includes("who are you") || input.includes("nexy")) {
    return "I'm Nexy 🤖, your science AI assistant at NEXUS. Ask me anything!";
  }

  return "I'm still learning! Try asking about projects, teachers, AI topics, or dashboard help.";
}
