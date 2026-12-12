// website/chatbot.js
document.addEventListener('DOMContentLoaded', () => {
  // Create Chat Bubble Button
  const chatToggle = document.createElement('button');
  chatToggle.id = 'gl-chat-toggle';
  chatToggle.innerHTML = '💬';
  chatToggle.setAttribute('aria-label', 'Chat with GOLDEN LENS');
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
      <div class="gl-msg gl-bot">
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
    chatWindow.classList.toggle('gl-open');
    if (chatWindow.classList.contains('gl-open')) {
      chatInput.focus();
    }
  });

  closeBtn.addEventListener('click', () => {
    chatWindow.classList.remove('gl-open');
  });

  // Add Message to UI (Preserves line breaks cleanly)
  function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `gl-msg ${sender === 'user' ? 'gl-user' : 'gl-bot'}`;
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