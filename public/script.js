        
      
      // Sidebar toggle
      const sidebar = document.getElementById("sidebar");
      document.getElementById("sidebarToggle").addEventListener("click", () => {
        sidebar.classList.toggle("-translate-x-full");
      });

      // Pomodoro Timer
      let timerInterval, remaining = 25 * 60;
      const display = document.getElementById("timerDisplay");
      function updateDisplay() {
        const m = String(Math.floor(remaining / 60)).padStart(2, "0");
        const s = String(remaining % 60).padStart(2, "0");
        display.textContent = `${m}:${s}`;
      }
      document.getElementById("startBtn").addEventListener("click", () => {
        if (timerInterval) return;
        timerInterval = setInterval(() => {
          remaining--;
          updateDisplay();
          if (remaining <= 0) {
            clearInterval(timerInterval);
            alert("Pomodoro finished!");
          }
        }, 1000);
      });
      document.getElementById("pauseBtn").addEventListener("click", () => {
        clearInterval(timerInterval);
        timerInterval = null;
      });
      document.getElementById("resetBtn").addEventListener("click", () => {
        clearInterval(timerInterval);
        timerInterval = null;
        remaining = 25 * 60;
        updateDisplay();
      });

      // Chatbot logic
      const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function addMessage(sender, text) {
  const msg = document.createElement('div');
  msg.className = sender === 'user' ? 'text-right my-1' : 'text-left my-1';
  msg.innerHTML = `<span class="inline-block px-3 py-2 rounded-lg ${sender === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200'}">${text}</span>`;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  addMessage('user', message);
  userInput.value = '';

  addMessage('ai', '⏳ Typing...');

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    chatBox.lastChild.remove(); // remove "Typing..."
    addMessage('ai', data.reply);
  } catch (error) {
    chatBox.lastChild.remove();
    addMessage('ai', '⚠️ Error connecting to server.');
  }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') sendMessage();
});
