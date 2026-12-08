/**
 * =============================================================================
 * GOLDEN LENS PHOTOGRAPHY — EDITABLE WEBSITE CONFIGURATION
 * =============================================================================
 * Edit this file to customize your studio details, WhatsApp number, text,
 * portfolio photos, categories, and services — without touching HTML or CSS!
 *
 * HOW TO ADD YOUR OWN PHOTOS:
 * 1. Copy your edited photos into "website/photos/<category>/"
 *    (e.g. "website/photos/graduation/grad-01.jpg").
 * 2. Add or edit an entry inside `PORTFOLIO_ITEMS` below.
 * 3. Save this file and refresh `website/index.html` in your browser.
 * =============================================================================
 */

window.SITE_CONFIG = {
  // Brand & Header
  brandMark: "G",
  logoMarkImage: "assets/logo-mark.jpg",
  logoBannerImage: "assets/logo-banner.jpg",
  brandName: "Golden Lens",
  brandSubtitle: "Photography",
  footerTagline: "Capturing Moments. Creating Memories.",

  // WhatsApp Booking Number (Used in wa.me link & displayed on booking section)
  whatsappNumber: "94721963804",
  whatsappDisplay: "+94 72 196 3804",

  // Optional Social Links shown in Footer (leave "" to hide)
  instagramUrl: "",
  facebookUrl: "",

  // Hero Section
  hero: {
    eyebrow: "Golden Lens Photography",
    titleBefore: "Moments\nmade ",
    titleAccent: "golden.",
    subtitle:
      "Beautiful photographs, genuine emotions and memories worth keeping. Explore our work and let’s create something special together.",
    primaryBtnText: "Explore Portfolio",
    secondaryBtnText: "Book Your Shoot",
    note: "PORTRAITS · CELEBRATIONS · YOUR STORY",
    // Set e.g. "photos/wedding/wed1.JPG" to replace the default editorial camera art
    image: "photos/wedding/wed3.JPG",
    stampTitle: "Every frame tells a story.",
    stampSubtitle: "Golden Lens Photography",
  },

  // About Section
  about: {
    eyebrow: "Behind the camera",
    heading: "More than a photograph. A memory that stays.",
    paragraphs: [
      "Golden Lens Photography is here to capture real moments with care and creativity. Whether it’s a graduation, a birthday, a kids session, a wedding or a celebration of your own, every story deserves to be remembered beautifully.",
      "Browse the portfolio, tell us what you’re planning and get in touch to discuss your shoot.",
    ],
    signature: "Golden Lens Photography",
    // Set e.g. "photos/custom/cus1.jpg" to display a portrait instead of "GL."
    image: "",
    monogram: "GL.",
  },

  // Booking Section
  booking: {
    eyebrow: "Let’s make it memorable",
    heading: "Have a moment worth capturing?",
    description:
      "Send us a booking request with a few details. Your message will open in WhatsApp, ready for you to review and send to Golden Lens Photography.",
  },
};

/**
 * PORTFOLIO CATEGORIES (Used in filter tabs & booking dropdown)
 */
window.CATEGORIES = [
  { id: "graduation", label: "Graduation", bookingOption: "Graduation Photography" },
  { id: "birthday", label: "Birthday", bookingOption: "Birthday Photography" },
  { id: "kids", label: "Kids", bookingOption: "Kids Photography" },
  { id: "wedding", label: "Wedding", bookingOption: "Wedding Photography" },
  { id: "events", label: "Events", bookingOption: "Event Photography" },
  { id: "engagement", label: "Engagement", bookingOption: "Engagement Photography" },
  { id: "pre-shoot", label: "Pre-shoot", bookingOption: "Pre-shoot Photography" },
  { id: "custom", label: "Custom", bookingOption: "Other / Custom Idea" },
];

/**
 * PORTFOLIO GALLERY ITEMS
 * Every photo from your `website/photos/` folders with curated editorial captions.
 */
window.PORTFOLIO_ITEMS = [
  // --- GRADUATION (13 photos) ---
  {
    title: "Graduation Moments",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad-01.jpg",
    description: "Warm convocation portraits preserving the pride and joy of graduation day.",
    featured: true,
  },
  {
    title: "Campus Pride",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad2.jpg",
    description: "Classic gown and cap portrait captured right after the ceremony.",
    featured: true,
  },
  {
    title: "Golden Hour Walk",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad3.jpg",
    description: "Candid celebration moments glowing in soft afternoon sunlight.",
  },
  {
    title: "Family Celebration",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad4.jpg",
    description: "Proud milestone frames shared with loved ones on convocation day.",
  },
  {
    title: "Degree in Hand",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad5.jpg",
    description: "Editorial detail and poised portraiture marking years of dedication.",
  },
  {
    title: "Friends Forever",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad6.jpg",
    description: "Joyful group memories celebrating the end of an unforgettable chapter.",
  },
  {
    title: "Tassel & Triumph",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad7.jpg",
    description: "Expressive convocation framing filled with genuine smiles and confidence.",
  },
  {
    title: "Steps of Achievement",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad8.jpg",
    description: "Architectural campus lines paired with timeless academic portraiture.",
  },
  {
    title: "Cap Toss Joy",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad9.jpg",
    description: "Unscripted energy and celebratory motion frozen in crisp detail.",
  },
  {
    title: "Quiet Reflection",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad10.jpg",
    description: "Thoughtful solo portrait celebrating a hard-earned milestone.",
  },
  {
    title: "Evening Glow",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad11.jpg",
    description: "Warm golden tones wrapping around a classic convocation silhouette.",
  },
  {
    title: "New Horizons",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/grad12.jpg",
    description: "Looking ahead to the next chapter with grace and celebration.",
  },
  {
    title: "Signature Convocation",
    subtitle: "Graduation Photography",
    category: "graduation",
    image: "photos/graduation/ps edited.jpg",
    description: "Fine-art retouched graduation portrait crafted with warm studio tones.",
  },

  // --- BIRTHDAY (12 photos) ---
  {
    title: "Birthday Stories",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd1.jpg",
    description: "Candid laughter, milestone details, and celebration moments captured naturally.",
    featured: true,
  },
  {
    title: "Candlelight Wishes",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd2.jpg",
    description: "Warm celebration portraits full of excitement and genuine smiles.",
    featured: true,
  },
  {
    title: "Celebration in Gold",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd3.jpg",
    description: "Styled birthday framing highlighting outfits, decor, and personality.",
  },
  {
    title: "Joyful Milestone",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd4.jpg",
    description: "Bright, expressive moments from a special day surrounded by loved ones.",
  },
  {
    title: "Editorial Birthday Frame",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd5.png",
    description: "Clean, polished portrait session designed for a standout birthday look.",
  },
  {
    title: "Party Sparkle",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd6.jpg",
    description: "Lively party atmosphere and authentic reactions caught in the moment.",
  },
  {
    title: "Sweet Memories",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd7.jpg",
    description: "Thoughtful close-ups of celebration details and heartfelt toasts.",
  },
  {
    title: "Golden Celebration",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd8.jpg",
    description: "Soft natural light illuminating a memorable birthday gathering.",
  },
  {
    title: "Pure Happiness",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd9.jpg",
    description: "Effortless candid emotion from start to finish of the celebration.",
  },
  {
    title: "Toast to Another Year",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd10.jpg",
    description: "Warm evening frames filled with friends, music, and laughter.",
  },
  {
    title: "Timeless Birthday Portrait",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/bd11.jpg",
    description: "Poised solo birthday portraits crafted to be treasured for years.",
  },
  {
    title: "Birthday Keepsake",
    subtitle: "Birthday Photography",
    category: "birthday",
    image: "photos/birthday/2.jpg",
    description: "Intimate celebration portrait capturing the spirit of the day.",
  },

  // --- KIDS (15 photos) ---
  {
    title: "Little Wonder",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid1.jpg",
    description: "Playful natural expressions and curiosity captured at eye level.",
    featured: true,
  },
  {
    title: "Sweetest Smile",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid2.png",
    description: "Soft, joyful children’s portrait crafted with gentle lighting.",
    featured: true,
  },
  {
    title: "Playful Afternoon",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid3.jpg",
    description: "Unposed childhood energy full of movement and bright laughter.",
  },
  {
    title: "Bright Eyes",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid4.jpg",
    description: "Heartwarming close-up preserving fleeting childhood innocence.",
  },
  {
    title: "Golden Childhood",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid5.jpg",
    description: "Warm outdoor framing made for family walls and keepsake albums.",
  },
  {
    title: "Tiny Explorer",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid6.jpg",
    description: "Storybook moments as little ones explore their surroundings.",
  },
  {
    title: "Pure Laughter",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid7.jpg",
    description: "Genuine giggles and spontaneous joy frozen in crisp detail.",
  },
  {
    title: "Gentle Portrait",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid8.jpg",
    description: "Calm, timeless children’s portrait bathed in soft ambient light.",
  },
  {
    title: "Carefree Moments",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid9.jpg",
    description: "Natural storytelling filled with warmth and playful charm.",
  },
  {
    title: "Sunshine & Smiles",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid10.JPG",
    description: "Radiant outdoor kids session bursting with color and happiness.",
  },
  {
    title: "Little Dreamer",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid11.JPG",
    description: "Quiet, expressive frame capturing a child’s natural personality.",
  },
  {
    title: "Storybook Frame",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid12.JPG",
    description: "Timeless portrait moment designed for families to cherish forever.",
  },
  {
    title: "Happy Steps",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid13.jpg",
    description: "Candid motion and cheerful expressions in a relaxed setting.",
  },
  {
    title: "Childhood Magic",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid14.jpg",
    description: "Warm, tender storytelling celebrating growing-up milestones.",
  },
  {
    title: "Tender Keepsake",
    subtitle: "Kids Photography",
    category: "kids",
    image: "photos/kids/kid15.jpg",
    description: "Classic kids portraiture full of personality and gentle warmth.",
  },

  // --- WEDDING (6 photos) ---
  {
    title: "Forever Begins",
    subtitle: "Wedding Photography",
    category: "wedding",
    image: "photos/wedding/wed1.JPG",
    description: "Timeless wedding storytelling focused on real feelings and fine details.",
    featured: true,
  },
  {
    title: "Vows in Golden Light",
    subtitle: "Wedding Photography",
    category: "wedding",
    image: "photos/wedding/wed2.JPG",
    description: "Romantic bridal framing glowing with natural warmth and grace.",
    featured: true,
  },
  {
    title: "Sacred Promises",
    subtitle: "Wedding Photography",
    category: "wedding",
    image: "photos/wedding/wed3.JPG",
    description: "Intimate ceremony moments honoring tradition, love, and family.",
  },
  {
    title: "Bridal Elegance",
    subtitle: "Wedding Photography",
    category: "wedding",
    image: "photos/wedding/wed4.JPG",
    description: "Poised wedding portraits capturing intricate attire and quiet emotion.",
  },
  {
    title: "Walk Together",
    subtitle: "Wedding Photography",
    category: "wedding",
    image: "photos/wedding/wed5.JPG",
    description: "Joyful couple frames celebrating the start of a lifetime together.",
  },
  {
    title: "Wedding Day Memories",
    subtitle: "Wedding Photography",
    category: "wedding",
    image: "photos/wedding/wed6.JPG",
    description: "Heartfelt celebration moments preserved in classic editorial style.",
  },

  // --- EVENTS (9 photos) ---
  {
    title: "Moments Together",
    subtitle: "Event Photography",
    category: "events",
    image: "photos/events/eve1.jpg",
    description: "Atmospheric coverage of gatherings, performances, and celebrations.",
    featured: true,
  },
  {
    title: "Evening Spotlight",
    subtitle: "Event Photography",
    category: "events",
    image: "photos/events/eve2.jpg",
    description: "Crisp stage and ambient event storytelling in dynamic lighting.",
    featured: true,
  },
  {
    title: "Crowd & Energy",
    subtitle: "Event Photography",
    category: "events",
    image: "photos/events/eve3.jpg",
    description: "Candid audience reactions and memorable highlights from the night.",
  },
  {
    title: "Celebration Stage",
    subtitle: "Event Photography",
    category: "events",
    image: "photos/events/eve4.jpg",
    description: "Full-scene framing capturing speakers, guests, and atmosphere.",
  },
  {
    title: "Shared Laughter",
    subtitle: "Event Photography",
    category: "events",
    image: "photos/events/eve5.jpg",
    description: "Natural guest interactions and warm event camaraderie.",
  },
  {
    title: "Highlight Reel",
    subtitle: "Event Photography",
    category: "events",
    image: "photos/events/eve6.jpg",
    description: "Sharp documentary coverage of key event moments as they unfold.",
  },

  // --- ENGAGEMENT & PRE-SHOOT PLACEHOLDERS (add photos when ready) ---
  {
    title: "Two Hearts, One Story",
    subtitle: "Engagement Photography",
    category: "engagement",
    placeholderLabel: "Add engagement photo 01",
    image: "photos/engagement/eng1.jpg",
    description: "Intimate engagement portraits and genuine emotion in soft golden light.",
  },
  {
    title: "Two Hearts, One Story",
    subtitle: "Engagement Photography",
    category: "engagement",
    placeholderLabel: "Add engagement photo 01",
    image: "photos/engagement/eng2.jpg",
    description: "Intimate engagement portraits and genuine emotion in soft golden light.",
  },

  {
    title: "Before the Big Day",
    subtitle: "Pre-shoot Photography",
    category: "pre-shoot",
    placeholderLabel: "Add pre-shoot photo 01",
    image: "",
    description: "Relaxed, creative couple sessions tailored around your personality and location.",
  },

  // --- CUSTOM / CREATIVE CONCEPTS (13 photos) ---
  {
    title: "Creative Vision 01",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus1.jpg",
    description: "Bespoke photography concept tailored around mood, lighting, and personal style.",
    featured: true,
  },
  {
    title: "Signature Frame",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus2.jpg",
    description: "Custom-directed portrait session built from your original creative idea.",
    featured: true,
  },
  {
    title: "Artistic Mood",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus3.jpg",
    description: "Expressive composition blending dramatic light and natural storytelling.",
  },
  {
    title: "Editorial Portrait",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus4.jpg",
    description: "Clean magazine-inspired framing designed to stand out.",
  },
  {
    title: "Styled Session",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus5.jpg",
    description: "Thoughtful styling and location scouting matched to your vision.",
  },
  {
    title: "Light & Shadow",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus6.jpg",
    description: "Sculpted contrast and rich tonal depth for unique visual impact.",
  },
  {
    title: "Personal Story",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus7.jpg",
    description: "One-of-a-kind session crafted around your hobby, brand, or theme.",
  },
  {
    title: "Golden Tone Study",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus8.jpg",
    description: "Warm color grading and refined portraiture with timeless appeal.",
  },
  {
    title: "Urban Frame",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus9.jpg",
    description: "Contemporary environmental portrait using natural city textures.",
  },
  {
    title: "Modern Classic",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus10.jpg",
    description: "Balanced framing that feels both fresh today and classic tomorrow.",
  },
  {
    title: "Quiet Poise",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus11.jpg",
    description: "Minimalist visual storytelling focused on expression and detail.",
  },
  {
    title: "Bespoke Concept",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus12.jpg",
    description: "Custom creative direction brought to life frame by frame.",
  },
  {
    title: "Studio Signature",
    subtitle: "Custom Concept Shoot",
    category: "custom",
    image: "photos/custom/cus13.jpg",
    description: "Tailored creative portrait made to match your exact idea.",
  },
];

/**
 * SERVICES GRID (01 / through 06 /)
 * Clicking any service card takes the visitor to the Booking form with that category pre-selected!
 */
window.SERVICES = [
  {
    num: "01 /",
    title: "Graduation",
    description: "Celebrate your achievement with portraits that preserve the moment.",
    bookingCategory: "Graduation Photography",
  },
  {
    num: "02 /",
    title: "Birthday",
    description: "Capture the smiles, details and celebrations you will remember.",
    bookingCategory: "Birthday Photography",
  },
  {
    num: "03 /",
    title: "Kids",
    description: "Playful, natural portraits preserving your little ones’ brightest moments.",
    bookingCategory: "Kids Photography",
  },
  {
    num: "04 /",
    title: "Engagement & Pre-shoot",
    description: "Natural, creative couple sessions telling the story of your next chapter.",
    bookingCategory: "Engagement Photography",
  },
  {
    num: "05 /",
    title: "Wedding",
    description: "Thoughtful coverage of the people, emotions and details of your day.",
    bookingCategory: "Wedding Photography",
  },
  {
    num: "06 /",
    title: "Events & Custom",
    description: "Have a different idea? Share your vision and let’s plan it together.",
    bookingCategory: "Other / Custom Idea",
  },
];
