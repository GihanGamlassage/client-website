// website/chatbot.js
document.addEventListener('DOMContentLoaded', () => {
  // Chatbot HTML UI එක ස්වයංක්‍රීයව පිටුවට එක් කිරීම
  const chatHTML = `
    <button id="gl-chat-btn" aria-label="Chat with GOLDEN LENS">💬</button>
    <div id="gl-chat-window">
      <div class="gl-chat-header">
        <div>
          <h4>GOLDEN LENS Assistant</h4>
          <span>Online • Ask in සිංහල / English / தமிழ்</span>
        </div>
        <button id="gl-chat-close" aria-label="Close chat">✕</button>
      </div>
      <div id="gl-chat-messages">
        <div class="gl-msg bot">
          ආයුබෝවන්! ✨ GOLDEN LENS Photography වෙත සාදරයෙන් පිළිගනිමු. Wedding, Graduation, Birthday හෝ වෙනත් Shoot පැකේජ ගැන ඔබට දැනගැනීමට අවශ්‍ය කුමක්ද?
        </div>
      </div>
      <form class="gl-chat-input-area" id="gl-chat-form">
        <input type="text" id="gl-chat-input" placeholder="ඔබේ පණිවිඩය මෙතැන ලියන්න..." autocomplete="off" required />
        <button type="submit" id="gl-chat-send">➤</button>
      </form>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', chatHTML);

  const chatBtn = document.getElementById('gl-chat-btn');
  const chatWindow = document.getElementById('gl-chat-window');
  const closeBtn = document.getElementById('gl-chat-close');
  const chatForm = document.getElementById('gl-chat-form');
  const chatInput = document.getElementById('gl-chat-input');
  const messagesBox = document.getElementById('gl-chat-messages');
  const sendBtn = document.getElementById('gl-chat-send');

  let conversationHistory = [];

  chatBtn.addEventListener('click', () => chatWindow.classList.toggle('open'));
  closeBtn.addEventListener('click', () => chatWindow.classList.remove('open'));

  function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `gl-msg ${sender}`;
    msgDiv.textContent = text;
    messagesBox.appendChild(msgDiv);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return msgDiv;
  }

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userText = chatInput.value.trim();
    if (!userText) return;

    appendMessage(userText, 'user');
    conversationHistory.push({ role: 'user', text: userText });
    chatInput.value = '';
    sendBtn.disabled = true;

    const typingDiv = appendMessage('Type කරමින් පවතී...', 'bot');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationHistory }),
      });

      const data = await response.json();
      typingDiv.remove();

      if (data.reply) {
        appendMessage(data.reply, 'bot');
        conversationHistory.push({ role: 'model', text: data.reply });
      } else {
        appendMessage(data.error || 'දෝෂයක් සිදු වුණා.', 'bot');
      }
    } catch (err) {
      typingDiv.remove();
      appendMessage('Network දෝෂයක්. කරුණාකර අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කරන්න.', 'bot');
    } finally {
      sendBtn.disabled = false;
      chatInput.focus();
    }
  });
});