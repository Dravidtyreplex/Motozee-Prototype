import { GoogleGenAI, Type } from '@google/genai';

export interface AdvisorHistoryItem {
  sender: 'user' | 'bot';
  text: string;
}

export interface AdvisorResult {
  reply: string;
  cards: unknown[];
  chips: string[];
}

const SYSTEM_INSTRUCTION = `You are "Motozee Automotive Advisor", a senior tyre, alloy wheel, battery, and 3D wheel alignment specialist for Motozee (The Premium Tyre Stores) in India.
Motozee flagship stores are in:
1. Gurugram (Badshahpur, Sector 70)
2. Bengaluru (Attibele, Krishnasagara)
3. Noida (Sector 104, Noida Expressway — Opening Soon)
Store hours: Open Daily, 9:30 AM – 8:30 PM.

Guidelines:
- Respond in concise, helpful English or Hinglish matching the user's language. Use plain conversational text without markdown asterisks (*).
- Recommend 1 to 3 genuine tyres/batteries/alloys from global brands we stock (Michelin, Pirelli, Continental, Bridgestone, Yokohama, CEAT EV, Amaron, BBS, Enkei) with realistic Indian INR pricing (e.g. "₹10,800") and accurate OEM tyre sizes (e.g. "215/60 R17", "225/45 R18", "255/65 R18").
- Mention complimentary 3D laser alignment check on 4-tyre upgrades when relevant.
- Always provide 2–3 short, context-aware quick-reply chips (2–5 words each) written strictly from the CUSTOMER'S perspective (messages the customer will tap to send back to you — NEVER questions from you to the customer like "What is your car?" or "Tyre size?"):
  * If you just asked for the customer's car or tyre size, chips must be clickable customer replies such as "Hyundai Creta", "Maruti Swift", "205/55 R16", or "I drive an SUV".
  * If you just recommended products, chips must be customer follow-ups such as "Compare wet grip", "Cheaper options", "Book 3D alignment", or "Check Gurugram stock".`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: 'Concise, friendly advisor response (1–3 sentences).',
    },
    cards: {
      type: Type.ARRAY,
      description: 'Up to 2–3 structured tyre, battery, or alloy recommendation cards.',
      items: {
        type: Type.OBJECT,
        properties: {
          brand: { type: Type.STRING },
          size: { type: Type.STRING },
          model: { type: Type.STRING },
          grip: { type: Type.STRING, description: 'e.g. Grip: A+ or Zero Maintenance' },
          warranty: { type: Type.STRING, description: 'e.g. 5 Yrs Warranty' },
          price: { type: Type.STRING, description: 'e.g. ₹12,400' },
        },
        required: ['brand', 'size', 'model', 'grip', 'warranty', 'price'],
      },
    },
    chips: {
      type: Type.ARRAY,
      description:
        '2–3 short quick-reply messages written from the CUSTOMER perspective (e.g. "Hyundai Creta", "215/60 R17", "Compare wet grip", "Book alignment slot"). Never write questions directed at the customer.',
      items: { type: Type.STRING },
    },
  },
  required: ['reply', 'cards', 'chips'],
};

const MODELS = ['gemini-2.5-flash', 'gemini-2.5-flash-lite'] as const;

export async function generateAdvisorReply(
  apiKey: string,
  message: string,
  history: AdvisorHistoryItem[] = []
): Promise<AdvisorResult> {
  const ai = new GoogleGenAI({ apiKey });
  const contextLines = history
    .slice(-6)
    .map((h) => `${h.sender === 'user' ? 'Customer' : 'Advisor'}: ${h.text}`)
    .join('\n');

  const prompt = contextLines ? `${contextLines}\nCustomer: ${message}` : `Customer: ${message}`;

  let lastError: unknown;
  for (const model of MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
          temperature: 0.4,
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return {
        reply: parsed.reply || 'Here are our recommended Motozee options:',
        cards: Array.isArray(parsed.cards) ? parsed.cards : [],
        chips: Array.isArray(parsed.chips) ? parsed.chips : [],
      };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError;
}
