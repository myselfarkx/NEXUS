
const chatBody = document.getElementById("chat-body");
const inputField = document.getElementById("user-input");

function sendMessage() {
  const userInput = inputField.value.trim();
  if (!userInput) return;

  addMessage("You", userInput);
  inputField.value = "";

  // Simulated bot responses
  setTimeout(() => {
    const reply = getBotReply(userInput);
    addMessage("Nexy", reply);
  }, 500);
}

function addMessage(sender, message) {
  const msgDiv = document.createElement("div");
  msgDiv.innerHTML = `<strong>${sender}:</strong> ${message}`;
  msgDiv.style.marginBottom = "10px";
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function getBotReply(message) {
  message = message.toLowerCase();

  if (message.includes("project") || message.includes("submit")) {
    return "To submit your project, go to the Dashboard → Submit Experiment.";
  } else if (message.includes("quiz")) {
    return "Check out the Quiz section under Dashboard to test your knowledge.";
  } else if (message.includes("leaderboard")) {
    return "The leaderboard shows the top innovators based on XP points!";
  } else if (message.includes("ai") || message.includes("quantum") || message.includes("biotech")) {
    return "These topics are covered under the Explore Science section coming soon!";
  } else if (message.includes("who are you")) {
    return "I'm Nexy, your AI assistant on the N.E.X.U.S. platform. Ask me anything!";
  } else if (message.includes("teachers") || message.includes("kaustav") || message.includes("supriyo")) {
    return "Mr. Kaustav Sengupta & Mr. Supriyo Das are the teachers-in-charge of NEXUS and the EPS CS Club.";
  } else {
    return "Hmm... I'm not sure about that yet. Try asking about projects, dashboard, science topics, or platform help!";
  }
}
