import { CaseCategory, CasePriority } from '../types/models';
import { analyzeConversation, RateLimitError } from '../lib/gemini';

export interface AIResponse {
  category: CaseCategory | string;
  department: string;
  priority: CasePriority | string;
  location?: string;
  incidentDate?: string;
  incidentTime?: string;
  aiSummary?: string;
  missingInformation?: string[];
  isComplete: boolean;
  questions: string[];
  reply: string;
  retryAfter?: number;
}

export class AIService {
  static async analyzeInput(text: string, activeComplaint: any, currentMessages: any[], language: string = 'en'): Promise<AIResponse> {
    const aiSummary = activeComplaint?.aiSummary;
    const missingInformation = activeComplaint?.missingInformation;
    
    // Format history for Gemini using currentMessages
    const formattedMessages = currentMessages.map((msg: any) => ({
      role: msg.sender === 'ai' ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    try {
      const response = await analyzeConversation({
        messages: formattedMessages,
        language,
        aiSummary,
        missingInformation
      });
      
      return {
        reply: response.reply || "I understand. Please tell me more.",
        isComplete: !!response.isComplete,
        category: response.extractedDetails?.category || 'Other',
        department: response.extractedDetails?.department || 'General Legal Counsel',
        priority: response.extractedDetails?.priority || 'Medium',
        location: response.extractedDetails?.location,
        incidentDate: response.extractedDetails?.incidentDate,
        incidentTime: response.extractedDetails?.incidentTime,
        aiSummary: response.extractedDetails?.aiSummary,
        missingInformation: response.extractedDetails?.missingInformation || [],
        questions: response.suggestions || []
      };
    } catch (error: any) {
      if (error instanceof RateLimitError || error.name === "RateLimitError") {
        return {
          reply: "Nyaya AI is currently receiving a high number of requests. Please wait a few seconds and try again.",
          isComplete: false,
          category: activeComplaint?.category || 'Other',
          department: activeComplaint?.department || 'General Legal Counsel',
          priority: activeComplaint?.priority || 'Medium',
          missingInformation: activeComplaint?.missingInformation || [],
          questions: ["Retry"],
          retryAfter: error.retryAfter || 15
        };
      }
      
      const errMsg = error?.message || "";
      let reply = "I am having trouble connecting to the server. Please check your internet connection and try again.";
      if (errMsg === "GEMINI_UNAVAILABLE") {
        reply = "Nyaya AI services are temporarily unavailable. Please try again in a moment.";
      } else if (errMsg === "NETWORK_ERROR") {
        reply = "Network error detected. Please check your internet connection and try again.";
      } else if (errMsg.includes("Sarvam") || errMsg.includes("Speech")) {
        reply = "Speech recognition service encountered an error. Please try again or use the keyboard.";
      }

      console.error("Gemini Error:", error?.message || error);
      return {
        reply,
        isComplete: false,
        category: activeComplaint?.category || 'Other',
        department: activeComplaint?.department || 'General Legal Counsel',
        priority: activeComplaint?.priority || 'Medium',
        missingInformation: activeComplaint?.missingInformation || [],
        questions: ["Retry"]
      };
    }
  }
}
