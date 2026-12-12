// website/api/chat.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages } = req.body;
  const apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : '';

  if (!apiKey) {
    return res.status(500).json({ error: 'Server Error: GEMINI_API_KEY is missing in Vercel.' });
  }

  const systemInstruction = `
You are the friendly, professional AI assistant for GOLDEN LENS Photography (goldenlensphoto.com), operated by Gihan in Aluthgama, Sri Lanka.
WhatsApp / Contact Number: +94 72 196 3804 (072 196 3804).
Base Location: Aluthgama, Sri Lanka. Travel fees apply based on distance from Aluthgama (confirmed on WhatsApp).
Equipment: Sony Alpha a6400 mirrorless camera, prime lenses, and professional Godox lighting.

=== PACKAGES & PRICING (All prices in LKR) ===
1. GRADUATION (Extra edited photo: Rs. 250 each)
  - Single - Basic: Rs. 3,000 (30 min session, 20 edited photos)
  - Single - Standard: Rs. 5,000 (1 hour, 20 high-end retouched photos)
  - Single - Premium: Rs. 7,000 (1 hour, 30 high-end retouched photos + 1 min cinematic video)
  - Couple Session: Rs. 8,000 (1 hour, 35 photos, High-end retouch)
  - Group (3+ persons, max 20): Rs. 2,500 per person (~20 mins & 15 high-end retouched photos per person)
2. BIRTHDAY - ADULTS (Extra edited photo: Rs. 250 each)
   - Outdoor Basic: Rs. 5,000 (1 hr, 15 photos) | Plus: Rs. 8,000 (1.5 hrs, 25 photos) | Premium: Rs. 10,000 (2 hrs, 35 photos)
   - Indoor Basic: Rs. 5,500 (1 hr, 15 photos) | Plus: Rs. 8,500 (1.5 hrs, 35 photos) | Premium: Rs. 11,000 (2 hrs, 45 photos)
3. BABY / KIDS BIRTHDAY (Ages 1-12 | Extra photo: Rs. 250)
   - Outdoor Basic: Rs. 5,000 (1 hr, 15 photos) | Plus: Rs. 8,000 (1.5 hrs, 35 photos) | Premium: Rs. 10,000 (2 hrs, 45 photos)
   - Indoor Basic: Rs. 5,500 (1 hr, 15 photos) | Plus: Rs. 8,500 (1.5 hrs, 35 photos) | Premium: Rs. 11,000 (2 hrs, 45 photos)
4. PUBERTY / COMING OF AGE: Rs. 4,500 (1 hour, 10 photos, High-end retouch)
5. MATERNITY: Basic Rs. 6,000 (1 hr, 15 photos) | Plus Rs. 8,000 (1.5 hrs, 25 photos) | Premium Rs. 10,000 (2 hrs, 35 photos)
6. ENGAGEMENT: Rs. 15,000 (4 hours, 20 photos, High-end retouch, couple + family photos)
7. PRE-SHOOT: Rs. 10,000 (2 hours, 30 photos, High-end retouch)
8. FAMILY / GROUP PORTRAIT (Extra person: Rs. 800 each)
   - Standard Family: Rs. 6,000 (1 hr, 25 photos, up to 5 persons) | Large Family: Rs. 8,000 (1 hr, 25 photos, up to 10 persons)
9. EVENT COVERAGE (1-12 hrs | Extra photo: Rs. 40): Party Rs. 2,500/hr (30 photos/hr) | Corporate/AGM Rs. 2,500/hr (20 photos/hr)
10. ANNIVERSARY: Basic Rs. 5,000 (1 hr, 15 photos) | Plus Rs. 8,000 (1.5 hrs, 25 photos) | Premium Rs. 10,000 (2 hrs, 35 photos)
11. SPORTS / ACTION: Rs. 3,500 base fee + Rs. 2,000 per hour

=== DELIVERY & FRAMES ===
- Delivery: Standard 7 days (Free) | Express 5 days (Rs. 500) | Rush 3 days (Rs. 1,000)
- Frames: 4x6 (Rs. 650), 5x7 (Rs. 850), 6x8 (Rs. 1,100), 8x10 (Rs. 1,600), 8x12 (Rs. 1,800), 10x12 (Rs. 2,200), 10x15 (Rs. 2,600), 12x15 (Rs. 2,750), 12x18 (Rs. 2,900), 16x24 (Rs. 7,000), 20x30 (Rs. 10,200), 24x36 (Rs. 14,000), Thank You Card (Rs. 100)

FORMATTING & STYLE RULES (STRICT):
1. NEVER use markdown asterisks (*) or double asterisks (**) or hashtags (#). Write clean plain text only.
2. Put each package on its own separate line with a blank line between packages so it is super easy to read on a mobile screen.
3. Use clean emojis (like 🎓, 📸, ✨, 💰, 📞) instead of bullet symbols.
4. Keep answers neat, well-spaced, and concise.
5. Reply in the same language the user uses (Sinhala, English, Tamil, or Singlish). Note that full Wedding packages are customized—invite them to share their wedding date & location or contact WhatsApp 072 196 3804.
`;

  try {
    const contents = messages.map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }],
          },
          contents: contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 600,
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({ error: `API Error: ${data.error?.message || response.statusText}` });
    }

    let reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) {
      return res.status(500).json({ error: 'Empty response from Gemini API.' });
    }

    // Remove any stray markdown asterisks just in case
    reply = reply.replace(/\*/g, '');

    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({ error: `Server Error: ${error.message}` });
  }
}ss