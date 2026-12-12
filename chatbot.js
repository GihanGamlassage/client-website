// website/chatbot.js
document.addEventListener('DOMContentLoaded', () => {
  // Create Chat Bubble Button with Support Agent SVG Icon (like Dialog Dia)
  const chatToggle = document.createElement('button');
  chatToggle.id = 'gl-chat-btn';
  chatToggle.innerHTML = `
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
      <circle cx="12" cy="11" r="3"></circle>
      <path d="M8 18c0-2.2 1.8-4 4-4s4 1.8 4 4"></path>
    </svg>
  `;
  chatToggle.setAttribute('aria-label', 'Chat with GOLDEN LENS Support');
  document.body.appendChild(chatToggle);

  // Create Chat Window
  const chatWindow = document.createElement('div');
  chatWindow.id = 'gl-chat-window';
  chatWindow.innerHTML = `
    <div class="gl-chat-header">
      <div>
        <h4>GOLDEN LENS Assistant</h4>
        <span>Online • Ask in සිංහල / English / தமிழ்</span>
      </div>
      <button id="gl-chat-close" aria-label="Close chat">✕</button>
    </div>
    <div class="gl-chat-messages" id="gl-chat-messages">
      <div class="gl-msg bot">
        ආයුබෝවන්! ✨ GOLDEN LENS Photography වෙත සාදරයෙන් පිළිගනිමු.<br><br>
        පහත බොත්තමක් තෝරන්න, නැතහොත් ඔබේ ප්‍රශ්නය ටයිප් කරන්න:
      </div>
      <div class="gl-quick-replies" id="gl-quick-replies">
        <button class="gl-chip" data-q="Graduation packages සහ මිල ගණන් මොනවාද?">🎓 Graduation Packages</button>
        <button class="gl-chip" data-q="Birthday shoot packages සහ මිල ගණන් මොනවාද?">🎂 Birthday Packages</button>
        <button class="gl-chip" data-q="Wedding සහ Pre-shoot packages කොහොමද?">💍 Wedding & Pre-shoot</button>
        <button class="gl-chip" data-q="Photo frames මිල ගණන් සහ delivery දවස් කීයද?">🖼️ Frames & Delivery</button>
        <button class="gl-chip" data-q="ඔබව WhatsApp හරහා සම්බන්ධ කරගන්නේ කොහොමද?">📞 WhatsApp Contact</button>
      </div>
    </div>
    <form class="gl-chat-input-area" id="gl-chat-form">
      <input type="text" id="gl-chat-input" placeholder="ඔබේ පණිවිඩය මෙතැන ලියන්න..." autocomplete="off" required />
      <button type="submit" id="gl-chat-send" aria-label="Send">➤</button>
    </form>
  `;
  document.body.appendChild(chatWindow);

  const closeBtn = document.getElementById('gl-chat-close');
  const chatForm = document.getElementById('gl-chat-form');
  const chatInput = document.getElementById('gl-chat-input');
  const messagesBox = document.getElementById('gl-chat-messages');
  const quickReplies = document.getElementById('gl-quick-replies');

  let conversationHistory = [];

  // Toggle Open/Close
  chatToggle.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
    if (chatWindow.classList.contains('open')) {
      chatInput.focus();
    }
  });

  closeBtn.addEventListener('click', () => {
    chatWindow.classList.remove('open');
  });

  // Add Message to UI
  function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `gl-msg ${sender === 'user' ? 'user' : 'bot'}`;
    msgDiv.style.whiteSpace = 'pre-line';
    msgDiv.textContent = text;
    messagesBox.appendChild(msgDiv);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return msgDiv;
  }

  // Send Question Function
  async function sendQuestion(userText) {
    if (!userText) return;

    appendMessage(userText, 'user');
    conversationHistory.push({ role: 'user', text: userText });

    const typingDiv = appendMessage('ටයිප් කරමින් පවතී...', 'bot');
    typingDiv.style.opacity = '0.7';

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationHistory })
      });

      const data = await response.json();
      messagesBox.removeChild(typingDiv);

      if (response.ok && data.reply) {
        appendMessage(data.reply, 'bot');
        conversationHistory.push({ role: 'model', text: data.reply });
      } else {
        appendMessage(data.error || 'සමාවෙන්න, දෝෂයක් සිදු වුණා. කරුණාකර නැවත උත්සාහ කරන්න.', 'bot');
      }
    } catch (err) {
      messagesBox.removeChild(typingDiv);
      appendMessage('Network දෝෂයක්. කරුණාකර අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කරන්න.', 'bot');
    }
  }

  // Handle Quick Question Chip Clicks
  quickReplies.querySelectorAll('.gl-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const question = chip.getAttribute('data-q');
      sendQuestion(question);
    });
  });

  // Handle Form Submit
  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userText = chatInput.value.trim();
    if (!userText) return;
    chatInput.value = '';
    await sendQuestion(userText);
  });
});