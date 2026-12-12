// website/chatbot.js
document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '94721963804';

  // 1. Create Chat Bubble Button inside #floatingSocials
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

  // Interactive Booking Wizard State
  let bookingState = {
    active: false,
    step: null, // 'name' | 'phone' | 'category' | 'package' | 'dateLocation'
    name: '',
    phone: '',
    category: '',
    package: ''
  };

  // Packages per Category for Interactive Booking
  // Packages per Category (Supports Multi-level Sub-menus like Birthday -> Adults/Kids -> Outdoor/Indoor -> Tiers)
  const bookingPackages = {
    Graduation: [
      { label: '🥉 Single Basic — Rs. 3,000 (30 min, 20 edited)', value: 'Graduation Single Basic - Rs. 3,000 (30 min, 20 edited photos)' },
      { label: '🥈 Single Standard — Rs. 5,000 (1 hr, 20 retouch)', value: 'Graduation Single Standard - Rs. 5,000 (1 hr, 20 high-end retouched)' },
      { label: '🥇 Single Premium — Rs. 7,000 (1 hr, 30 retouch + 1m video)', value: 'Graduation Single Premium - Rs. 7,000 (1 hr, 30 retouched + 1 min video)' },
      { label: '💑 Couple Session — Rs. 8,000 (1 hr, 35 retouch)', value: 'Graduation Couple Session - Rs. 8,000 (1 hr, 35 high-end retouched)' },
      { label: '👥 Group (3–20 pax) — Rs. 2,500/person (15 retouch each)', value: 'Graduation Group Session - Rs. 2,500 per person (15 retouched each)' }
    ],
    Birthday: [
      {
        label: '🎂 Adults Birthday',
        sub: [
          {
            label: '🌳 Outdoor Shoot',
            sub: [
              { label: '🥉 Basic — Rs. 5,000 (1 hr, 15 photos)', value: 'Adults Birthday - Outdoor Basic (Rs. 5,000 | 1 hr, 15 photos)' },
              { label: '🥈 Plus — Rs. 8,000 (1.5 hrs, 25 photos)', value: 'Adults Birthday - Outdoor Plus (Rs. 8,000 | 1.5 hrs, 25 photos)' },
              { label: '🥇 Premium — Rs. 10,000 (2 hrs, 35 photos)', value: 'Adults Birthday - Outdoor Premium (Rs. 10,000 | 2 hrs, 35 photos)' }
            ]
          },
          {
            label: '🏠 Indoor Shoot',
            sub: [
              { label: '🥉 Basic — Rs. 5,500 (1 hr, 15 photos)', value: 'Adults Birthday - Indoor Basic (Rs. 5,500 | 1 hr, 15 photos)' },
              { label: '🥈 Plus — Rs. 8,500 (1.5 hrs, 35 photos)', value: 'Adults Birthday - Indoor Plus (Rs. 8,500 | 1.5 hrs, 35 photos)' },
              { label: '🥇 Premium — Rs. 11,000 (2 hrs, 45 photos)', value: 'Adults Birthday - Indoor Premium (Rs. 11,000 | 2 hrs, 45 photos)' }
            ]
          }
        ]
      },
      {
        label: '🧸 Kids Birthday (Ages 1–12)',
        sub: [
          {
            label: '🌳 Outdoor Shoot',
            sub: [
              { label: '🥉 Basic — Rs. 5,000 (1 hr, 15 photos)', value: 'Kids Birthday (1-12) - Outdoor Basic (Rs. 5,000 | 1 hr, 15 photos)' },
              { label: '🥈 Plus — Rs. 8,000 (1.5 hrs, 25 photos)', value: 'Kids Birthday (1-12) - Outdoor Plus (Rs. 8,000 | 1.5 hrs, 25 photos)' },
              { label: '🥇 Premium — Rs. 10,000 (2 hrs, 45 photos)', value: 'Kids Birthday (1-12) - Outdoor Premium (Rs. 10,000 | 2 hrs, 45 photos)' }
            ]
          },
          {
            label: '🎈 Indoor Shoot',
            sub: [
              { label: '🥉 Basic — Rs. 5,500 (1 hr, 15 photos)', value: 'Kids Birthday (1-12) - Indoor Basic (Rs. 5,500 | 1 hr, 15 photos)' },
              { label: '🥈 Plus — Rs. 8,500 (1.5 hrs, 35 photos)', value: 'Kids Birthday (1-12) - Indoor Plus (Rs. 8,500 | 1.5 hrs, 35 photos)' },
              { label: '🥇 Premium — Rs. 11,000 (2 hrs, 45 photos)', value: 'Kids Birthday (1-12) - Indoor Premium (Rs. 11,000 | 2 hrs, 45 photos)' }
            ]
          }
        ]
      }
    ],
    'Wedding & Pre-shoot': [
      { label: '📸 Pre-Shoot — Rs. 10,000 (2 hrs, 30 retouch)', value: 'Pre-Shoot Package - Rs. 10,000 (2 hrs, 30 high-end retouched)' },
      { label: '💍 Engagement — Rs. 15,000 (4 hrs, 20 retouch)', value: 'Engagement Package - Rs. 15,000 (4 hrs, 20 high-end retouched)' },
      { label: '👰 Full Wedding Coverage (Custom Quote)', value: 'Full Wedding Coverage (Custom Quote)' }
    ],
    'Maternity & Puberty': [
      { label: '🌸 Puberty / Coming of Age — Rs. 4,500 (1 hr, 10 retouch)', value: 'Puberty / Coming of Age - Rs. 4,500 (1 hr, 10 high-end retouched)' },
      { label: '🤰 Maternity Basic — Rs. 6,000 (1 hr, 15 photos)', value: 'Maternity Basic - Rs. 6,000 (1 hr, 15 photos)' },
      { label: '🤰 Maternity Plus — Rs. 8,000 (1.5 hrs, 25 photos)', value: 'Maternity Plus - Rs. 8,000 (1.5 hrs, 25 photos)' },
      { label: '🤰 Maternity Premium — Rs. 10,000 (2 hrs, 35 photos)', value: 'Maternity Premium - Rs. 10,000 (2 hrs, 35 photos)' }
    ],
    'Family & Events': [
      { label: '👨‍👩‍👧 Standard Family (up to 5) — Rs. 6,000 (1 hr, 25 photos)', value: 'Standard Family Portrait - Rs. 6,000 (1 hr, 25 photos, up to 5 pax)' },
      { label: '👨‍👩‍👧‍👦 Large Family (up to 10) — Rs. 8,000 (1 hr, 25 photos)', value: 'Large Family Portrait - Rs. 8,000 (1 hr, 25 photos, up to 10 pax)' },
      { label: '🥂 Anniversary Basic — Rs. 5,000 (1 hr, 15 photos)', value: 'Anniversary Basic - Rs. 5,000 (1 hr, 15 photos)' },
      { label: '🥂 Anniversary Plus — Rs. 8,000 (1.5 hrs, 25 photos)', value: 'Anniversary Plus - Rs. 8,000 (1.5 hrs, 25 photos)' },
      { label: '🥂 Anniversary Premium — Rs. 10,000 (2 hrs, 35 photos)', value: 'Anniversary Premium - Rs. 10,000 (2 hrs, 35 photos)' },
      { label: '🎉 Event / Party Coverage — Rs. 2,500/hr (30 photos/hr)', value: 'Event / Party Coverage - Rs. 2,500/hr (30 photos/hr)' },
      { label: '🏢 Corporate / AGM — Rs. 2,500/hr (20 photos/hr)', value: 'Corporate / AGM Coverage - Rs. 2,500/hr (20 photos/hr)' },
      { label: '⚽ Sports / Action — Rs. 3,500 base + Rs. 2,000/hr', value: 'Sports / Action Coverage - Rs. 3,500 base + Rs. 2,000/hr' }
    ],

     'Photo Frames & Prints': [
      { label: '🖼️ 4x6" — Rs. 650', value: 'Photo Frame 4x6" - Rs. 650' },
      { label: '🖼️ 5x7" — Rs. 850', value: 'Photo Frame 5x7" - Rs. 850' },
      { label: '🖼️ 6x8" — Rs. 1,100', value: 'Photo Frame 6x8" - Rs. 1,100' },
      { label: '🖼️ 8x10" — Rs. 1,600', value: 'Photo Frame 8x10" - Rs. 1,600' },
      { label: '🖼️ 8x12" — Rs. 1,800', value: 'Photo Frame 8x12" - Rs. 1,800' },
      { label: '🖼️ 10x12" — Rs. 2,200', value: 'Photo Frame 10x12" - Rs. 2,200' },
      { label: '🖼️ 10x15" — Rs. 2,600', value: 'Photo Frame 10x15" - Rs. 2,600' },
      { label: '🖼️ 12x15" — Rs. 2,750', value: 'Photo Frame 12x15" - Rs. 2,750' },
      { label: '🖼️ 12x18" — Rs. 2,900', value: 'Photo Frame 12x18" - Rs. 2,900' },
      { label: '🖼️ 16x24" — Rs. 7,000', value: 'Photo Frame 16x24" - Rs. 7,000' },
      { label: '🖼️ 20x30" — Rs. 10,200', value: 'Photo Frame 20x30" - Rs. 10,200' },
      { label: '🖼️ 24x36" — Rs. 14,000', value: 'Photo Frame 24x36" - Rs. 14,000' },
      { label: '💌 Thank You Card — Rs. 100', value: 'Thank You Card - Rs. 100' }
    ],
      
    'Custom Shoot': [
      { label: '✨ Custom Package (Discuss Details)', value: 'Custom Shoot Package' }
    ]
  };
  // Multi-language Text & Menu Configuration
  const menus = {
    si: {
      welcome: 'ආයුබෝවන්! ✨ GOLDEN LENS Photography වෙත සාදරයෙන් පිළිගනිමු.\n\nඔබට දැනගැනීමට අවශ්‍ය සේවාව පහතින් තෝරන්න, නැතහොත් දැන්ම Book කරන්න:',
      placeholder: 'ඔබේ පණිවිඩය මෙතැන ලියන්න...',
      bookNowBtn: '📅 දැන්ම වෙන්කරවා ගන්න (Book Now)',
      backBtn: '🔙 ප්‍රධාන මෙනුවට (Main Menu)',
      changeLangBtn: '🌐 භාෂාව වෙනස් කරන්න',
      cancelBookingBtn: '❌ Booking නවත්වන්න',
      otherIntro: 'අනෙකුත් සේවාවන් සහ විස්තර පහතින් තෝරන්න:',
      askName: '📝 ඔබේ Shoot එක වෙන්කරවා ගැනීමට පියවර කිහිපයකින් විස්තර ලබා දෙන්න.\n\n1️⃣ පළමුව, ඔබේ නම ඇතුළත් කරන්න:',
      askPhone: '2️⃣ ස්තූතියි! දැන් ඔබේ දුරකථන අංකය (ඉලක්කම් 10) ඇතුළත් කරන්න (උදා: 0712345678):',
      invalidPhone: '⚠️ ඔබ ඇතුළත් කළ අංකය වැරදියි. කරුණාකර නිවැරදි ඉලක්කම් 10ක දුරකථන අංකයක් ඇතුළත් කරන්න (උදා: 0712345678):',
      askCategory: '3️⃣ අංකය තහවුරු වුණා! දැන් ඔබට අවශ්‍ය Photography සේවාව තෝරන්න:',
      askPackage: '4️⃣ කරුණාකර ඔබ කැමති Package එක තෝරන්න:',
      askDateLoc: '5️⃣ ඔබට අවශ්‍ය දිනය සහ ස්ථානය (Date & Location) ටයිප් කර එවන්න (නැතහොත් පහත Skip බොත්තම ඔබන්න):',
      skipDateBtn: '⏭️ තවම තීරණය කර නැත (Skip)',
      bookingReady: '✅ ඔබේ Booking විස්තර සූදානම්!\n\nපහත බොත්තම එබූ විට ඔබේ විස්තර සමඟ කෙළින්ම GOLDEN LENS WhatsApp වෙත යොමු වේ:',
      sendWhatsappBtn: '📲 Send Booking via WhatsApp',
      main: [
        { label: '🎓 Graduation Packages', q: 'Graduation packages 3 (Rs. 3,000, Rs. 5,000, Rs. 7,000) සහ විස්තර පැහැදිලිව සිංහලෙන් කියන්න.' },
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
      welcome: 'Welcome to GOLDEN LENS Photography! ✨\n\nPlease select a service below or click Book Now to schedule your session:',
      placeholder: 'Type your message here...',
      bookNowBtn: '📅 Book Now',
      backBtn: '🔙 Back to Main Menu',
      changeLangBtn: '🌐 Change Language',
      cancelBookingBtn: '❌ Cancel Booking',
      otherIntro: 'Please select from our other services & details below:',
      askName: '📝 Let’s book your session in a few quick steps!\n\n1️⃣ First, please enter your Name:',
      askPhone: '2️⃣ Thank you! Now please enter your 10-digit Telephone Number (e.g., 0712345678):',
      invalidPhone: '⚠️ Invalid phone number. Please enter a valid 10-digit Sri Lankan phone number (e.g., 0712345678):',
      askCategory: '3️⃣ Number verified! Please select the Photography Category:',
      askPackage: '4️⃣ Please choose your preferred Package:',
      askDateLoc: '5️⃣ Please type your preferred Date & Location (or click Skip below):',
      skipDateBtn: '⏭️ Not decided yet (Skip)',
      bookingReady: '✅ Your Booking Summary is Ready!\n\nClick the button below to send your details directly to GOLDEN LENS via WhatsApp:',
      sendWhatsappBtn: '📲 Send Booking via WhatsApp',
      main: [
        { label: '🎓 Graduation Packages', q: 'Please list the 3 Graduation packages (Rs. 3,000, Rs. 5,000, Rs. 7,000) clearly in English.' },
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
      welcome: 'GOLDEN LENS Photography-க்கு நல்வரவு! ✨\n\nகீழே உள்ள விருப்பத்தைத் தேர்ந்தெடுக்கவும் அல்லது இப்போதே முன்பதிவு செய்யவும்:',
      placeholder: 'உங்கள் செய்தியை இங்கே தட்டச்சு செய்யவும்...',
      bookNowBtn: '📅 இப்போதே முன்பதிவு செய்க (Book Now)',
      backBtn: '🔙 முதன்மை மெனு (Main Menu)',
      changeLangBtn: '🌐 மொழியை மாற்றவும்',
      cancelBookingBtn: '❌ முன்பதிவை ரத்து செய்',
      otherIntro: 'மற்ற சேவைகள் மற்றும் விவரங்களைத் தேர்ந்தெடுக்கவும்:',
      askName: '📝 உங்கள் Shoot முன்பதிவு செய்ய கீழே உள்ள விவரங்களை வழங்கவும்.\n\n1️⃣ முதலில், உங்கள் பெயரை உள்ளிடவும்:',
      askPhone: '2️⃣ நன்றி! இப்போது உங்கள் 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும் (உதா: 0712345678):',
      invalidPhone: '⚠️ தவறான எண். தயவுசெய்து சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும் (உதா: 0712345678):',
      askCategory: '3️⃣ எண் உறுதிப்படுத்தப்பட்டது! இப்போது Photography வகையைத் தேர்ந்தெடுக்கவும்:',
      askPackage: '4️⃣ உங்கள் விருப்பமான Package-ஐத் தேர்ந்தெடுக்கவும்:',
      askDateLoc: '5️⃣ விரும்பிய தேதி மற்றும் இடத்தை தட்டச்சு செய்யவும் (அல்லது Skip அழுத்தவும்):',
      skipDateBtn: '⏭️ இன்னும் முடிவு செய்யவில்லை (Skip)',
      bookingReady: '✅ உங்கள் முன்பதிவு விவரங்கள் தயார்!\n\nகீழே உள்ள பொத்தானை அழுத்தி WhatsApp மூலம் நேரடியாக அனுப்பவும்:',
      sendWhatsappBtn: '📲 Send Booking via WhatsApp',
      main: [
        { label: '🎓 Graduation Packages', q: 'Graduation packages (Rs. 3,000, Rs. 5,000, Rs. 7,000) விவரங்களை தமிழில் கூறவும்.' },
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

  // Append Text Bubble
  // Format Bot Text cleanly (No raw * or ### symbols)
  function formatBotHTML(rawText) {
    let safe = rawText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    safe = safe.replace(/^#{1,6}\s*(.+)$/gm, '<strong style="color:#9e7614;font-size:14px;">$1</strong>');
    safe = safe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/^\s*[\*\-]\s+/gm, '• ');
    safe = safe.replace(/\*/g, '');

    return safe;
  }

  // Append Text Bubble
  function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `gl-msg ${sender === 'user' ? 'user' : 'bot'}`;
    msgDiv.style.whiteSpace = 'pre-line';
    if (sender === 'user') {
      msgDiv.textContent = text;
    } else {
      msgDiv.innerHTML = formatBotHTML(text);
    }
    messagesBox.appendChild(msgDiv);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return msgDiv;
  }

  function resetBooking() {
    bookingState = { active: false, step: null, name: '', phone: '', category: '', package: '' };
  }

  // =========================================================================
  // INTERACTIVE CHATBOT BOOKING WIZARD -> WHATSAPP
  // =========================================================================
  function startBookingWizard() {
    const langData = menus[selectedLang];
    bookingState = { active: true, step: 'name', name: '', phone: '', category: '', package: '' };
    appendMessage(langData.askName, 'bot');

    const chipContainer = document.createElement('div');
    chipContainer.className = 'gl-quick-replies';
    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'gl-chip gl-nav-chip';
    cancelBtn.textContent = langData.cancelBookingBtn;
    cancelBtn.addEventListener('click', () => {
      resetBooking();
      showMainMenu();
    });
    chipContainer.appendChild(cancelBtn);
    messagesBox.appendChild(chipContainer);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    chatInput.focus();
  }

  function showBookingCategories() {
    const langData = menus[selectedLang];
    appendMessage(langData.askCategory, 'bot');

    const chipContainer = document.createElement('div');
    chipContainer.className = 'gl-quick-replies';

    const categories = [
      { label: '🎓 Graduation', key: 'Graduation' },
      { label: '🎂 Birthday', key: 'Birthday' },
      { label: '💍 Wedding & Pre-shoot', key: 'Wedding & Pre-shoot' },
      { label: '🤰 Maternity & Puberty', key: 'Maternity & Puberty' },
      { label: '👨‍👩‍👧‍👦 Family & Events', key: 'Family & Events' },
      { label: '🖼️ Photo Frames & Prints', key: 'Photo Frames & Prints' },
      { label: '✨ Custom Shoot', key: 'Custom Shoot' }
    ];

    categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gl-chip';
      btn.textContent = cat.label;
      btn.addEventListener('click', () => {
        bookingState.category = cat.key;
        bookingState.step = 'package';
        appendMessage(cat.label, 'user');
        showBookingPackages(cat.key);
      });
      chipContainer.appendChild(btn);
    });

    messagesBox.appendChild(chipContainer);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

function showBookingPackages(categoryKey, customList = null) {
    const langData = menus[selectedLang];
    appendMessage(langData.askPackage, 'bot');

    const chipContainer = document.createElement('div');
    chipContainer.className = 'gl-quick-replies';

    const pkgs = customList || bookingPackages[categoryKey] || bookingPackages['Custom Shoot'];
    pkgs.forEach((pkg) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gl-chip';
      btn.textContent = pkg.label;
      btn.addEventListener('click', () => {
        appendMessage(pkg.label, 'user');
        if (pkg.sub) {
          // Drill down into the next sub-level (e.g., Adults -> Outdoor -> Basic/Plus/Premium)
          showBookingPackages(categoryKey, pkg.sub);
        } else {
          bookingState.package = pkg.value;
          bookingState.step = 'dateLocation';
          askDateAndLocation();
        }
      });
      chipContainer.appendChild(btn);
    });

    messagesBox.appendChild(chipContainer);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function askDateAndLocation() {
    const langData = menus[selectedLang];
    appendMessage(langData.askDateLoc, 'bot');

    const chipContainer = document.createElement('div');
    chipContainer.className = 'gl-quick-replies';

    const skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'gl-chip gl-nav-chip';
    skipBtn.textContent = langData.skipDateBtn;
    skipBtn.addEventListener('click', () => {
      finalizeWhatsAppBooking('Not decided yet');
    });

    chipContainer.appendChild(skipBtn);
    messagesBox.appendChild(chipContainer);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    chatInput.focus();
  }

  function finalizeWhatsAppBooking(dateAndLoc) {
    const langData = menus[selectedLang];
    const summaryText =
      `📸 *NEW BOOKING REQUEST - GOLDEN LENS*\n\n` +
      `👤 *Name:* ${bookingState.name}\n` +
      `📞 *Phone:* ${bookingState.phone}\n` +
      `🎯 *Category:* ${bookingState.category}\n` +
      `📦 *Package:* ${bookingState.package}\n` +
      `📍 *Date & Location:* ${dateAndLoc}`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;

    appendMessage(
      `${langData.bookingReady}\n\n` +
      `👤 Name: ${bookingState.name}\n` +
      `📞 Phone: ${bookingState.phone}\n` +
      `🎯 Category: ${bookingState.category}\n` +
      `📦 Package: ${bookingState.package}\n` +
      `📍 Date & Location: ${dateAndLoc}`,
      'bot'
    );

    const chipContainer = document.createElement('div');
    chipContainer.className = 'gl-quick-replies';

    const waBtn = document.createElement('a');
    waBtn.href = waUrl;
    waBtn.target = '_blank';
    waBtn.rel = 'noopener';
    waBtn.className = 'gl-chip gl-wa-chip';
    waBtn.textContent = langData.sendWhatsappBtn;

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'gl-chip gl-nav-chip';
    backBtn.textContent = langData.backBtn;
    backBtn.addEventListener('click', () => {
      resetBooking();
      showMainMenu();
    });

    chipContainer.appendChild(waBtn);
    chipContainer.appendChild(backBtn);
    messagesBox.appendChild(chipContainer);
    messagesBox.scrollTop = messagesBox.scrollHeight;

    resetBooking();
  }

  function handleBookingInput(userText) {
    const langData = menus[selectedLang];

    if (bookingState.step === 'name') {
      bookingState.name = userText;
      bookingState.step = 'phone';
      appendMessage(userText, 'user');
      appendMessage(langData.askPhone, 'bot');
      return;
    }

    if (bookingState.step === 'phone') {
      appendMessage(userText, 'user');
      // Strip spaces/dashes and validate exact 10 digits
      const digitsOnly = userText.replace(/\D/g, '');
      if (digitsOnly.length !== 10) {
        appendMessage(langData.invalidPhone, 'bot');
        return;
      }
      bookingState.phone = digitsOnly;
      bookingState.step = 'category';
      showBookingCategories();
      return;
    }

    if (bookingState.step === 'dateLocation') {
      appendMessage(userText, 'user');
      finalizeWhatsAppBooking(userText);
      return;
    }
  }

  // =========================================================================
  // MENUS & AI Q&A
  // =========================================================================
  function showLanguageSelector() {
    resetBooking();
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

  function showMainMenu() {
    resetBooking();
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

    // Interactive Book Now button
    const bookBtn = document.createElement('button');
    bookBtn.type = 'button';
    bookBtn.className = 'gl-chip gl-book-chip';
    bookBtn.textContent = langData.bookNowBtn;
    bookBtn.addEventListener('click', () => {
      appendMessage(langData.bookNowBtn, 'user');
      startBookingWizard();
    });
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

  function appendActionButtonsAfterReply() {
    const langData = menus[selectedLang];
    const chipContainer = document.createElement('div');
    chipContainer.className = 'gl-quick-replies';

    const bookBtn = document.createElement('button');
    bookBtn.type = 'button';
    bookBtn.className = 'gl-chip gl-book-chip';
    bookBtn.textContent = langData.bookNowBtn;
    bookBtn.addEventListener('click', () => {
      appendMessage(langData.bookNowBtn, 'user');
      startBookingWizard();
    });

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

  async function sendQuestion(promptText, displayLabel = null) {
    if (!promptText) return;

    appendMessage(displayLabel || promptText, 'user');

    // Start booking wizard if user types "book" or "වෙන්කර"
    const lowerText = promptText.toLowerCase();
    const isDirectBookingIntent =
      !displayLabel &&
      (lowerText.includes('book') ||
        lowerText.includes('වෙන්කර') ||
        lowerText.includes('වෙන් කර') ||
        lowerText.includes('reserve'));

    if (isDirectBookingIntent) {
      startBookingWizard();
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

    // Route input to Booking Wizard if active
    if (bookingState.active) {
      handleBookingInput(userText);
      return;
    }

    await sendQuestion(userText);
  });

  // Initialize Chatbot
  showLanguageSelector();
});