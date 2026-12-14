// website/api/chat.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Security Check 1: Allow requests only from goldenlensphoto.com & Vercel preview URLs
  const origin = req.headers.origin || req.headers.referer || '';
  const isAllowedOrigin =
    origin.includes('goldenlensphoto.com') ||
    origin.includes('vercel.app') ||
    origin.includes('localhost') ||
    origin.includes('127.0.0.1');

  if (!isAllowedOrigin) {
    return res.status(403).json({ error: 'Unauthorized origin.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is missing in server settings.' });
  }

  const { messages } = req.body || {};
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Invalid messages format.' });
  }

  // Security Check 2: Prevent spam / oversized payloads
  if (messages.length > 20) {
    return res.status(400).json({ error: 'Conversation limit reached. Please refresh to start a new chat.' });
  }
  const lastMsg = String(messages[messages.length - 1]?.text || '');
  if (lastMsg.length > 500) {
    return res.status(400).json({ error: 'Message too long. Please keep it under 500 characters.' });
  }

  const systemPrompt = `You are the official AI Customer Support Assistant for "GOLDEN LENS Photography" (based in Aluthgama, Sri Lanka, covering Kalutara, Colombo, Maharagama, Nugegoda, Dehiwala, and islandwide).
Always reply politely, concisely, and helpfully in the exact language the user uses (Sinhala, English, or Tamil).
IMPORTANT FORMATTING RULE: Do NOT use Markdown symbols like **, *, or ### in your replies. Use clean plain text, line breaks, bullet dots (•), and emojis so the message looks clean inside a mobile chat bubble.

=== CONTACT & BOOKING ===
- WhatsApp / Call: +94 72 196 3804 (https://wa.me/94721963804)
- Website: https://goldenlensphoto.com
- Camera & Gear: Sony Alpha a6400 mirrorless camera, Sony FE 50mm f/1.8 lens, Godox V1 round-head flash & TT520 II lighting.

=== PACKAGES & PRICING (All prices in LKR) ===
1. GRADUATION (Extra edited photo: Rs. 250 each)
  - Single - Basic: Rs. 3,000 (30 min session, 20 edited photos)
  - Single - Standard: Rs. 5,000 (1 hour, 30 high-end retouched photos)
  - Single - Premium: Rs. 7,000 (1 hour, 35 high-end retouched photos + 1 min cinematic video)
  - Couple Session: Rs. 8,000 (1 hour, 35 photos, High-end retouch)
  - Group (3+ persons, max 20): Rs. 2,500 per person (~20 mins & 15 high-end retouched photos per person)
2. BIRTHDAY - ADULTS (Extra edited photo: Rs. 150 each)
  - Outdoor Basic: Rs. 5,000 (1 hr, 15 photos) | Plus: Rs. 8,000 (1.5 hrs, 25 photos) | Premium: Rs. 10,000 (2 hrs, 35 photos)
  - Indoor Basic: Rs. 5,500 (1 hr, 15 photos) | Plus: Rs. 8,500 (1.5 hrs, 35 photos) | Premium: Rs. 11,000 (2 hrs, 45 photos)
3. BABY / KIDS BIRTHDAY (Ages 1-12 | Extra photo: Rs. 250)
  - Outdoor Basic: Rs. 5,000 (1 hr, 15 photos) | Plus: Rs. 8,000 (1.5 hrs, 25 photos) | Premium: Rs. 10,000 (2 hrs, 45 photos)
  - Indoor Basic: Rs. 5,500 (1 hr, 15 photos) | Plus: Rs. 8,500 (1.5 hrs, 35 photos) | Premium: Rs. 11,000 (2 hrs, 45 photos)
4. PUBERTY / COMING OF AGE: Rs. 4,500 (1 hour, 10 photos, High-end retouch)
5. MATERNITY: Basic Rs. 6,000 (1 hr, 15 photos) | Plus Rs. 8,000 (1.5 hrs, 25 photos) | Premium Rs. 10,000 (2 hrs, 35 photos)
6. ENGAGEMENT: Rs. 15,000 (4 hours, 25 photos, High-end retouch, couple + family photos)
7. PRE-SHOOT: Rs. 10,000 (2 hours, 30 photos, High-end retouch)
8. FAMILY / GROUP PORTRAIT (Extra person: Rs. 800 each)
  - Standard Family: Rs. 6,000 (1 hr, 25 photos, up to 5 persons) | Large Family: Rs. 8,000 (1 hr, 25 photos, up to 10 persons)
9. EVENT COVERAGE (1-12 hrs | Extra photo: Rs. 40): Party Rs. 2,500/hr (30 photos/hr) | Corporate/AGM Rs. 2,500/hr (20 photos/hr)
10. ANNIVERSARY: Basic Rs. 5,000 (1 hr, 15 photos) | Plus Rs. 8,000 (1.5 hrs, 25 photos) | Premium Rs. 10,000 (2 hrs, 35 photos)
11. SPORTS / ACTION: Rs. 3,500 base fee + Rs. 2,000 per hour
12. WEDDINGS & CUSTOM SHOOTS: Custom packages tailored to client requirements — invite them to click "Book Now" or contact on WhatsApp (+94 72 196 3804).

=== PHOTO FRAMES & DELIVERY ===
- Photo Frames & Prints (All prices in LKR):
  • 4x6": Rs. 650
  • 5x7": Rs. 850
  • 6x8": Rs. 1,100
  • 8x10": Rs. 1,600
  • 8x12": Rs. 1,800
  • 10x12": Rs. 2,200
  • 10x15": Rs. 2,600
  • 12x15": Rs. 2,750
  • 12x18": Rs. 2,900
  • 16x24": Rs. 7,000
  • 20x30": Rs. 10,200
  • 24x36": Rs. 14,000
  • Thank You Card: Rs. 120
- Delivery Time: Digital edited photos delivered via Google Drive within 3–5 working days (Weddings/Large events: 7–14 days). Express 24-hour delivery available for an additional Rs. 1,500.
- Transport / Travel Fees: Transport is NOT free for any location. Transport charges depend on the shoot location/distance, and our team will inform you of the exact transport fee once you share your location.`;

  try {
    const contents = messages.map((m) => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: String(m.text || '') }]
    }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || 'Gemini API request failed.'
      });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'සමාවෙන්න, පිළිතුරක් ලබා ගැනීමට නොහැකි වුණා.';

    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({ error: 'Server error: ' + error.message });
  }
}