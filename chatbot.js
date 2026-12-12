// website/chatbot.js
document.addEventListener('DOMContentLoaded', () => {
 // 1. Create Chat Bubble Button inside #floatingSocials (Matches WhatsApp & Facebook alignment)
  const chatToggle = document.createElement('button');
  chatToggle.id = 'gl-chat-btn';
  chatToggle.className = 'floating-btn';
  chatToggle.type = 'button';
  chatToggle.innerHTML = `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#ffffff" stroke="#b5891e" stroke-width="3"/>
      <path d="M18 30C18 21.5 24 16 32 16C40 16 46 21.5 46 30" stroke="#7c8798" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="14" y="26" width="5" height="11" rx="2.5" fill="#9aa5b4"/>
      <rect x="45" y="26" width="5" height="11" rx="2.5" fill="#9aa5b4"/>
      <rect x="20" y="22" width="24" height="18" rx="7" fill="#e6ecf5"/>
      <rect x="22" y="24" width="20" height="14" rx="5" fill="#13222b"/>
      <path d="M25.5 30.5C26.3 28.8 28.7 28.8 29.5 30.5" stroke="#4fd1c5" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M34.5 30.5C35.3 28.8 37.7 28.8 38.5 30.5" stroke="#4fd1c5" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M30.2 33.8C30.8 35.2 33.2 35.2 33.8 33.8" stroke="#4fd1c5" stroke-width="2" stroke-linecap="round"/>
      <path d="M23 48C23 43.5 27 41 32 41C37 41 41 43.5 41 48" fill="#d9e2ec"/>
    </svg>
  `;
  chatToggle.setAttribute('aria-label', 'Chat with GOLDEN LENS Assistant');

  const floatingContainer = document.getElementById('floatingSocials');
  if (floatingContainer) {
    floatingContainer.prepend(chatToggle);
  } else {
    document.body.appendChild(chatToggle);
  }

  // 2. Create Chat Window
  const chatWindow = document.createElement('div');
  chatWindow.id = 'gl-chat-window';
  chatWindow.innerHTML = `
    <div class="gl-chat-header">
      <div>
        <h4>GOLDEN LENS Assistant</h4>
        <span>Online • සිංහල | English | தமிழ்</span>
      </div>
      <button id="gl-chat-close" aria-label="Close chat">✕</button>
    </div>
    <div class="gl-chat-messages" id="gl-chat-messages"></div>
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

  let selectedLang = 'si';
  let conversationHistory = [];

  // Multi-language Menu Configuration
  const menus = {
    si: {
      welcome: 'ආයුබෝවන්! ✨ GOLDEN LENS Photography වෙත සාදරයෙන් පිළිගනිමු.\n\nඔබට දැනගැනීමට අවශ්‍ය සේවාව පහතින් තෝරන්න:',
      placeholder: 'ඔබේ පණිවිඩය මෙතැන ලියන්න...',
      bookNowBtn: '📅 දැන්ම වෙන්කරවා ගන්න (Book Now)',
      bookPromptMsg: 'ඔබට Shoot එකක් වෙන්කරවා ගැනීමට (Book කිරීමට) අවශ්‍ය නම් පහත "Book Now" බොත්තම ඔබන්න 👇',
      backBtn: '🔙 ප්‍රධාන මෙනුවට (Main Menu)',
      changeLangBtn: '🌐 භාෂාව වෙනස් කරන්න',
      otherIntro: 'අනෙකුත් සේවාවන් සහ විස්තර පහතින් තෝරන්න:',
      main: [
        { label: '🎓 Graduation Packages', q: 'Graduation packages සහ මිල ගණන් පැහැදිලිව සිංහලෙන් කියන්න.' },
        { label: '🎂 Birthday Packages', q: 'Birthday shoot packages (Adults & Kids) සහ මිල ගණන් සිංහලෙන් කියන්න.' },
        { label: '💍 Wedding & Pre-shoot', q: 'Wedding, Engagement සහ Pre-shoot packages ගැන සිංහලෙන් විස්තර කියන්න.' },
        { label: '📞 WhatsApp Contact', q: 'GOLDEN LENS WhatsApp අංකය සහ සම්බන්ධ කරගන්නා ආකාරය සිංහලෙන් කියන්න.' },
        { label: '📸 Camera & Equipment', q: 'GOLDEN LENS භාවිතා කරන කැමරා සහ උපකරණ ගැන සිංහලෙන් කියන්න.' },
        { label: '➕ වෙනත් විස්තර (Other)', action: 'other' }
      ],
      other: [
        { label: '🖼️ Photo Frame Prices', q: 'Photo frames සියලුම ප්‍රමාණයන් සහ මිල ගණන් සිංහලෙන් කියන්න.' },
        { label: '🚚 Delivery Time', q: 'Photos edit කරලා delivery කරන්න ගතවන දවස් සහ Express/Rush ගාස්තු සිංහලෙන් කියන්න.' },
        { label: '🤰 Maternity & Puberty', q: 'Maternity සහ Puberty (වැඩිවියට පැමිණීමේ) shoot packages සිංහලෙන් කියන්න.' },
        { label: '👨‍👩‍👧‍👦 Family & Events', q: 'Family portrait, Anniversary, Event සහ Sports packages සිංහලෙන් කියන්න.' },
        { label: '📍 Location & Travel', q: 'GOLDEN LENS තියෙන ස්ථානය සහ Travel fees ගැන සිංහලෙන් කියන්න.' }
      ]
    },
    en: {
      welcome: 'Welcome to GOLDEN LENS Photography! ✨\n\nPlease select a service below or type your question:',
      placeholder: 'Type your message here...',
      bookNowBtn: '📅 Book Now',
      bookPromptMsg: 'Ready to book your session? Click the "Book Now" button below to go straight to our booking form 👇',
      backBtn: '🔙 Back to Main Menu',
      changeLangBtn: '🌐 Change Language',
      otherIntro: 'Please select from our other services & details below:',
      main: [
        { label: '🎓 Graduation Packages', q: 'Please list all Graduation packages and prices clearly in English.' },
        { label: '🎂 Birthday Packages', q: 'Please list all Birthday shoot packages (Adults & Kids) and prices in English.' },
        { label: '💍 Wedding & Pre-shoot', q: 'Please share details about Wedding, Engagement, and Pre-shoot packages in English.' },
        { label: '📞 WhatsApp Contact', q: 'How can I contact GOLDEN LENS via WhatsApp? Reply in English.' },
        { label: '📸 Camera & Equipment', q: 'What cameras and lighting equipment does GOLDEN LENS use? Reply in English.' },
        { label: '➕ Other Details', action: 'other' }
      ],
      other: [
        { label: '🖼️ Photo Frame Prices', q: 'Please list all Photo Frame sizes and prices in English.' },
        { label: '🚚 Delivery Time', q: 'What are the photo delivery timelines and Express/Rush fees? Reply in English.' },
        { label: '🤰 Maternity & Puberty', q: 'Please share Maternity and Puberty shoot packages and prices in English.' },
        { label: '👨‍👩‍👧‍👦 Family & Events', q: 'Please share Family, Anniversary, Event, and Sports photography packages in English.' },
        { label: '📍 Location & Travel', q: 'Where is GOLDEN LENS located and how do travel fees work? Reply in English.' }
      ]
    },
    ta: {
      welcome: 'GOLDEN LENS Photography-க்கு நல்வரவு! ✨\n\nகீழே உள்ள விருப்பத்தைத் தேர்ந்தெடுக்கவும் அல்லது உங்கள் கேள்வியை தட்டச்சு செய்யவும்:',
      placeholder: 'உங்கள் செய்தியை இங்கே தட்டச்சு செய்யவும்...',
      bookNowBtn: '📅 இப்போதே முன்பதிவு செய்க (Book Now)',
      bookPromptMsg: 'நீங்கள் Shoot முன்பதிவு செய்ய விரும்பினால் கீழே உள்ள "Book Now" பொத்தானை அழுத்தவும் 👇',
      backBtn: '🔙 முதன்மை மெனு (Main Menu)',
      changeLangBtn: '🌐 மொழியை மாற்றவும்',
      otherIntro: 'மற்ற சேவைகள் மற்றும் விவரங்களைத் தேர்ந்தெடுக்கவும்:',
      main: [
        { label: '🎓 Graduation Packages', q: 'Graduation packages மற்றும் விலை விவரங்களை தமிழில் தெளிவாக கூறவும்.' },
        { label: '🎂 Birthday Packages', q: 'Birthday shoot packages மற்றும் விலை விவரங்களை தமிழில் கூறவும்.' },
        { label: '💍 Wedding & Pre-shoot', q: 'Wedding, Engagement மற்றும் Pre-shoot packages பற்றி தமிழில் கூறவும்.' },
        { label: '📞 WhatsApp Contact', q: 'GOLDEN LENS WhatsApp எண் மற்றும் தொடர்பு விவரங்களை தமிழில் கூறவும்.' },
        { label: '📸 Camera & Equipment', q: 'GOLDEN LENS பயன்படுத்தும் கேமரா மற்றும் உபகரணங்கள் பற்றி தமிழில் கூறவும்.' },
        { label: '➕ மேலும் விவரங்கள் (Other)', action: 'other' }
      ],
      other: [
        { label: '🖼️ Photo Frame Prices', q: 'Photo frames அளவுகள் மற்றும் விலை விவரங்களை தமிழில் கூறவும்.' },
        { label: '🚚 Delivery Time', q: 'புகைப்படங்கள் வழங்கப்படும் நாட்கள் (Delivery time) பற்றி தமிழில் கூறவும்.' },
        { label: '🤰 Maternity & Puberty', q: 'Maternity மற்றும் Puberty shoot packages பற்றி தமிழில் கூறவும்.' },
        { label: '👨‍👩‍👧‍👦 Family & Events', q: 'Family, Anniversary மற்றும் Event packages பற்றி தமிழில் கூறவும்.' },
        { label: '📍 Location & Travel', q: 'GOLDEN LENS இருப்பிடம் மற்றும் பயணக் கட்டணங்கள் பற்றி தமிழில் கூறவும்.' }
      ]
    }
  };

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

  // Navigate smoothly to #booking section on the page
  function goToBookingSection() {
    chatWindow.classList.remove('open');
    const bookingEl = document.querySelector('#booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = '#booking';
    }
  }

  // Append Text Bubble
  function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `gl-msg ${sender === 'user' ? 'user' : 'bot'}`;
    msgDiv.style.whiteSpace = 'pre-line';
    msgDiv.textContent = text;
    messagesBox.appendChild(msgDiv);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return msgDiv;
  }

  // Step 1: Show Language Selector
  function showLanguageSelector() {
    appendMessage('ආයුබෝවන්! Welcome! வணக்கம்! ✨\nකරුණාකර ඔබේ භාෂාව තෝරන්න / Please select your language:', 'bot');

    const chipContainer = document.createElement('div');
    chipContainer.className = 'gl-quick-replies';

    const langs = [
      { code: 'si', label: '🇱🇰 සිංහල' },
      { code: 'en', label: '🇬🇧 English' },
      { code: 'ta', label: '🇱🇰 தமிழ்' }
    ];

    langs.forEach((l) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gl-chip gl-lang-chip';
      btn.textContent = l.label;
      btn.addEventListener('click', () => {
        selectedLang = l.code;
        chatInput.placeholder = menus[selectedLang].placeholder;
        appendMessage(l.label, 'user');
        showMainMenu();
      });
      chipContainer.appendChild(btn);
    });

    messagesBox.appendChild(chipContainer);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  // Step 2: Show Main Menu (5 Services + Other + Book Now)
  function showMainMenu() {
    const langData = menus[selectedLang];
    appendMessage(langData.welcome, 'bot');

    const chipContainer = document.createElement('div');
    chipContainer.className = 'gl-quick-replies';

    langData.main.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gl-chip';
      btn.textContent = item.label;
      btn.addEventListener('click', () => {
        if (item.action === 'other') {
          appendMessage(item.label, 'user');
          showOtherMenu();
        } else {
          sendQuestion(item.q, item.label);
        }
      });
      chipContainer.appendChild(btn);
    });

    // Direct Book Now button in Main Menu
    const bookBtn = document.createElement('button');
    bookBtn.type = 'button';
    bookBtn.className = 'gl-chip gl-book-chip';
    bookBtn.textContent = langData.bookNowBtn;
    bookBtn.addEventListener('click', goToBookingSection);
    chipContainer.appendChild(bookBtn);

    // Change Language option
    const langBtn = document.createElement('button');
    langBtn.type = 'button';
    langBtn.className = 'gl-chip gl-nav-chip';
    langBtn.textContent = langData.changeLangBtn;
    langBtn.addEventListener('click', () => {
      showLanguageSelector();
    });
    chipContainer.appendChild(langBtn);

    messagesBox.appendChild(chipContainer);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  // Step 3: Show "Other" Sub-Menu
  function showOtherMenu() {
    const langData = menus[selectedLang];
    appendMessage(langData.otherIntro, 'bot');

    const chipContainer = document.createElement('div');
    chipContainer.className = 'gl-quick-replies';

    langData.other.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gl-chip';
      btn.textContent = item.label;
      btn.addEventListener('click', () => {
        sendQuestion(item.q, item.label);
      });
      chipContainer.appendChild(btn);
    });

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'gl-chip gl-nav-chip';
    backBtn.textContent = langData.backBtn;
    backBtn.addEventListener('click', () => {
      showMainMenu();
    });
    chipContainer.appendChild(backBtn);

    messagesBox.appendChild(chipContainer);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  // Step 4: Append "Book Now" + "Back to Main Menu" buttons after EVERY reply
  function appendActionButtonsAfterReply() {
    const langData = menus[selectedLang];
    const chipContainer = document.createElement('div');
    chipContainer.className = 'gl-quick-replies';

    const bookBtn = document.createElement('button');
    bookBtn.type = 'button';
    bookBtn.className = 'gl-chip gl-book-chip';
    bookBtn.textContent = langData.bookNowBtn;
    bookBtn.addEventListener('click', goToBookingSection);

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'gl-chip gl-nav-chip';
    backBtn.textContent = langData.backBtn;
    backBtn.addEventListener('click', () => {
      showMainMenu();
    });

    chipContainer.appendChild(bookBtn);
    chipContainer.appendChild(backBtn);
    messagesBox.appendChild(chipContainer);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  // Send Question to Backend API (with instant Booking intent detection)
  async function sendQuestion(promptText, displayLabel = null) {
    if (!promptText) return;

    appendMessage(displayLabel || promptText, 'user');

    // Check if user directly asks to book a session
    const lowerText = promptText.toLowerCase();
    const isDirectBookingIntent =
      !displayLabel &&
      (lowerText.includes('book') ||
        lowerText.includes('වෙන්කර') ||
        lowerText.includes('වෙන් කර') ||
        lowerText.includes('reserve') ||
        lowerText.includes('appointment'));

    if (isDirectBookingIntent) {
      appendMessage(menus[selectedLang].bookPromptMsg, 'bot');
      appendActionButtonsAfterReply();
      return;
    }

    conversationHistory.push({ role: 'user', text: promptText });

    const typingDiv = appendMessage('...', 'bot');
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
        appendActionButtonsAfterReply();
      } else {
        appendMessage(data.error || 'සමාවෙන්න, දෝෂයක් සිදු වුණා. කරුණාකර නැවත උත්සාහ කරන්න.', 'bot');
        appendActionButtonsAfterReply();
      }
    } catch (err) {
      messagesBox.removeChild(typingDiv);
      appendMessage('Network දෝෂයක්. කරුණාකර අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කරන්න.', 'bot');
      appendActionButtonsAfterReply();
    }
  }

  // Handle Manual Form Submit
  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userText = chatInput.value.trim();
    if (!userText) return;
    chatInput.value = '';
    await sendQuestion(userText);
  });

  // Initialize Chatbot with Language Selector
  showLanguageSelector();
});