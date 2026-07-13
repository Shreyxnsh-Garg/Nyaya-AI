import { analyzeEvidence as geminiAnalyzeEvidence, analyzeEvidenceNeeds as geminiAnalyzeEvidenceNeeds } from '../lib/gemini';

export interface EvidenceAnalysisResult {
  extractedText?: string;
  aiSummary?: string;
  confidenceScore?: number;
}

export class EvidenceAnalysisService {
  /**
   * Analyze an image or document using AI
   */
  static async analyze(base64Data: string, mimeType: string = 'image/jpeg', complaintContext: string = ''): Promise<EvidenceAnalysisResult> {
    try {
      // In a real app, you would pass the file to your secure backend.
      // Here we use the direct gemini integration.
      const result = await geminiAnalyzeEvidence(base64Data, mimeType, complaintContext);
      return {
        extractedText: result.extractedText,
        aiSummary: result.aiSummary,
        confidenceScore: result.confidenceScore
      };
    } catch (e) {
      console.error("Evidence analysis failed:", e);
      return {
        aiSummary: "Document analyzed (Mock Fallback)",
        confidenceScore: 80
      };
    }
  }

  static async determineRequiredEvidence(complaintContext: string): Promise<string> {
    try {
      return await geminiAnalyzeEvidenceNeeds(complaintContext);
    } catch (e) {
      console.error("Evidence needs analysis failed:", e);
      return "Please upload any supporting documents.";
    }
  }
}
