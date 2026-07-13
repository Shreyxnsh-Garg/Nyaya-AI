import { GoogleGenAI } from "@google/genai";

export class RateLimitError extends Error {
  retryAfter: number;
  constructor(message: string, retryAfter: number = 15) {
    super(message);
    this.name = "RateLimitError";
    this.retryAfter = retryAfter;
  }
}

const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY || "";

const ai = new GoogleGenAI({
  apiKey,
});

export async function analyzeConversation(
  options: {
    messages: { role: string; parts: { text: string }[] }[];
    language?: string;
    aiSummary?: string;
    missingInformation?: string[];
  }
) {
  if (!apiKey) {
    throw new Error("Gemini API key not found.");
  }

  const { messages, language = "en", aiSummary = "", missingInformation = [] } = options;

  // Keep only the last 5 messages to save tokens and speed up response
  const recentMessages = messages.slice(-5);
  const conversation = recentMessages
    .map(
      (m) =>
        `${m.role === "user" ? "Citizen" : "Assistant"}: ${
          m.parts[0]?.text ?? ""
        }`
    )
    .join("\n");

  const contextBlock = aiSummary ? `\nCurrent Case Summary:\n${aiSummary}\n` : "";
  const missingBlock = missingInformation.length > 0 ? `\nCurrently Missing Information:\n- ${missingInformation.join('\n- ')}\n` : "";

  const prompt = `
You are Nyaya AI.

Speak ONLY in ${language}.

You are an empathetic, warm, and professional Indian legal assistant.
When a user describes an incident, respond with empathy (e.g. "I'm sorry this happened. To prepare your complaint accurately, could you tell me...").

Your goal is to collect enough information to draft a legal complaint.

CRITICAL RULES:
1. Ask ONLY ONE follow-up question at a time.
2. Track what information is still missing in the "missingInformation" array.
3. NEVER ask a question about information the user has already provided.
4. Your suggestions MUST be short (1-4 words), highly contextual, and directly answer the single question you just asked.
5. When you have collected all required information (isComplete is true), you MUST naturally inform the user that you have a good understanding and they can press Continue to upload evidence or keep answering questions if they wish.

Information to collect:
- What happened
- When
- Where
- Who was involved
- Evidence available

Return ONLY JSON.

{
  "reply": "Your empathetic response and ONE follow-up question.",
  "isComplete": false,
  "extractedDetails": {
      "category": "e.g. Theft, Fraud",
      "department": "e.g. Local Police",
      "priority": "High, Medium, or Low",
      "incidentDate": "e.g. 2023-10-25 or yesterday",
      "incidentTime": "e.g. 10:30 PM",
      "location": "e.g. Main Street, Mumbai",
      "missingInformation": ["list", "of", "missing", "fields"],
      "aiSummary": "Brief summary of facts"
  },
  "suggestions": ["Contextual Answer 1", "Contextual Answer 2", "I don't know"]
}

Conversation History (Last 5 messages):
${contextBlock}${missingBlock}
${conversation}
`;

  let response;
  try {
    console.count("Gemini API Calls");
    response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: prompt,
    });
  } catch (error: any) {
    if (
      error?.status === 429 ||
      error?.message?.includes("429") ||
      error?.message?.includes("RESOURCE_EXHAUSTED") ||
      error?.message?.toLowerCase().includes("quota")
    ) {
      throw new RateLimitError("Gemini API rate limit exceeded", 15); // Could parse retry-after header if SDK exposed it cleanly
    }
    throw error;
  }

  const text = response.text ?? "";

  return JSON.parse(text);
}

export async function analyzeEvidenceNeeds(complaintContext: string) {
  if (!apiKey) return "Please upload any supporting documents.";
  
  const prompt = `Based on the following legal complaint, what specific documents or evidence should the citizen provide to strengthen their case?
Do NOT provide generic instructions. Only list the specific names of the documents that are highly relevant to this specific case.
For example, if it's a theft, ask for FIR, Purchase Invoice, CCTV, Photographs. If it's property, ask for Sale Deed, Tax Receipt.

Return ONLY a short string that lists the requested documents. (e.g. "Please upload your FIR, Purchase Invoice, and CCTV footage if available.")

Complaint Context:
${complaintContext}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: prompt,
    });
    return response.text ?? "Please upload any supporting documents.";
  } catch (e) {
    return "Please upload any supporting documents.";
  }
}

export async function analyzeEvidence(
  base64Data: string,
  mimeType = "image/jpeg",
  complaintContext = ""
) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: [
        {
          text: `Analyze this legal evidence in the context of the citizen's complaint.

Complaint Context:
${complaintContext}

Return ONLY JSON.

{
"extractedText":"Any relevant text extracted from the document",
"aiSummary":"Tell the citizen what this document appears to be, whether it supports their complaint, and whether additional evidence would strengthen the case.",
"confidenceScore":95
}
`,
        },
        {
          inlineData: {
            mimeType,
            data: base64Data,
          },
        },
      ],
    });

    const text = response.text ?? "";

    try {
      return JSON.parse(text);
    } catch {
      return {
        extractedText: text,
        aiSummary: "Document analyzed.",
        confidenceScore: 80,
      };
    }
  } catch (e) {
    return {
      extractedText: "",
      aiSummary:
        "We couldn't analyze this document right now, but it has been uploaded successfully. You can continue with your complaint.",
      confidenceScore: 0,
    };
  }
}