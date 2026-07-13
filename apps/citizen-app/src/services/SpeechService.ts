export interface ISpeechProvider {
  /**
   * Starts listening to speech and returns the final transcribed text.
   * Periodically calls onTextChange with interim transcripts.
   */
  startListening(onTextChange: (text: string) => void, languageCode: string): Promise<string>;

  /**
   * Stops the active listening session.
   */
  stopListening(): void;

  /**
   * Checks if this provider is supported in the current environment.
   */
  isSupported(): boolean;
}

export class BrowserSpeechProvider implements ISpeechProvider {
  private recognition: any = null;
  private isListening = false;
  private recognitionResolve: ((text: string) => void) | null = null;
  
  private sessionTranscript = '';
  private currentChunk = '';
  private lastProcessedIndex = 0;

  isSupported(): boolean {
    if (typeof window === 'undefined') return false;
    const supported = !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
    if (!supported) {
      console.log("[Speech] Browser does not support SpeechRecognition");
    }
    return supported;
  }

  private initRecognition(languageCode: string, onTextChange: (text: string) => void) {
    if (!this.isSupported()) return;

    // Guarantee completely clean state by destroying any old instance
    if (this.recognition) {
      try {
        this.recognition.onend = null; // Prevent stale onend triggers
        this.recognition.stop();
      } catch (e) {}
      this.recognition = null;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    this.recognition = new SpeechRecognition();
    console.log("[Speech] Recognition object created");
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = languageCode;

    this.recognition.onstart = () => {
      console.log("[Speech] onstart");
    };

    this.recognition.onaudiostart = () => {
      console.log("[Speech] onaudiostart");
    };

    this.recognition.onspeechstart = () => {
      console.log("[Speech] onspeechstart");
    };

    this.recognition.onresult = (event: any) => {
      let interimTranscript = '';
      
      // If the browser cleared results for a new session, reset our tracker
      if (event.results.length < this.lastProcessedIndex) {
        this.lastProcessedIndex = 0;
      }

      for (let i = event.resultIndex; i < event.results.length; i++) {
        // Skip results we have already processed in previous buggy sessions
        if (i < this.lastProcessedIndex) continue;

        if (event.results[i].isFinal) {
          this.currentChunk += event.results[i][0].transcript + " ";
          this.lastProcessedIndex = i + 1;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      
      const fullText = (this.sessionTranscript + " " + this.currentChunk + interimTranscript).trim();
      onTextChange(fullText.replace(/\s+/g, ' '));
    };

    this.recognition.onerror = (event: any) => {
      console.log("[Speech] onerror", event.error);
      console.error("BrowserSpeechProvider error", event.error);
      this.stopListening();
    };

    this.recognition.onend = () => {
      if (this.currentChunk.trim()) {
        this.sessionTranscript += (this.sessionTranscript ? " " : "") + this.currentChunk.trim();
      }
      this.currentChunk = '';
      
      if (this.isListening) {
        try {
          this.recognition.start();
        } catch (e) {
          console.error("Failed to restart recognition", e);
        }
      } else {
        if (this.recognitionResolve) {
          const finalTranscript = this.sessionTranscript.trim();
          this.recognitionResolve(finalTranscript.length < 3 ? "" : finalTranscript);
          this.recognitionResolve = null;
        }
      }
    };
  }

  async startListening(onTextChange: (text: string) => void, languageCode: string): Promise<string> {
    console.log("[Speech] Started listening");
    this.isListening = true;
    this.sessionTranscript = '';
    this.currentChunk = '';
    this.lastProcessedIndex = 0;

    // Clear old promise reference
    if (this.recognitionResolve) {
       this.recognitionResolve("");
       this.recognitionResolve = null;
    }

    this.initRecognition(languageCode, onTextChange);

    return new Promise((resolve, reject) => {
      this.recognitionResolve = resolve;

      if (this.recognition) {
        try {
          this.recognition.start();
          console.log("[Speech] Recognition started");
        } catch (e) {
          console.error("Failed to start speech recognition", e);
          reject(e);
        }
      } else {
        reject(new Error("Speech recognition not supported or initialized."));
      }
    });
  }

  stopListening(): void {
    this.isListening = false;
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {}
    }
  }
}

export class MockSpeechProvider implements ISpeechProvider {
  isSupported(): boolean {
    return true;
  }

  async startListening(onTextChange: (text: string) => void, languageCode: string): Promise<string> {
    throw new Error("Browser speech recognition is not supported in this environment.");
  }

  stopListening(): void {
  }
}

import { SarvamSpeechProvider } from './SarvamSpeechProvider';

/**
 * SpeechService handles audio input from the user.
 * It uses a provider-based architecture to easily swap between Browser implementations,
 * mock implementations, and Sarvam AI implementations with automatic fallbacks.
 */
export class SpeechService {
  private static activeProvider: ISpeechProvider | null = null;
  private static browserProvider = new BrowserSpeechProvider();
  private static sarvamProvider = new SarvamSpeechProvider();
  private static mockProvider = new MockSpeechProvider();
  private static activeSessionId: string | null = null;

  /**
   * Helper to map our app language names (e.g. 'English', 'हिन्दी') to BCP 47 locale codes.
   * Defaults to 'en-IN'.
   */
  private static getLanguageCode(language: string): string {
    const langMap: Record<string, string> = {
      'English': 'en-IN',
      'हिन्दी': 'hi-IN',
      'मराठी': 'mr-IN',
      'ગુજરાતી': 'gu-IN',
      'বাংলা': 'bn-IN',
      'தமிழ்': 'ta-IN',
      'తెలుగు': 'te-IN',
      'ಕನ್ನಡ': 'kn-IN',
      'മലയാളം': 'ml-IN',
      'ਪੰਜਾਬੀ': 'pa-IN',
      'অসমীয়া': 'as-IN',
      'ଓଡ଼ିଆ': 'or-IN',
      'اردو': 'ur-IN',
    };
    return langMap[language] || 'en-IN';
  }

  static async startListening(onTextChange: (text: string) => void, language: string = 'English'): Promise<string> {
    const sessionId = Math.random().toString(36).substring(7);
    this.activeSessionId = sessionId;
    const languageCode = this.getLanguageCode(language);
    console.log(`Speech Session #${sessionId} Started | Selected language: ${language} | LanguageCode sent: ${languageCode}`);

    // 1. Try Sarvam first
    let sarvamFailedDuringUpload = false;
    try {
      if (this.sarvamProvider.isSupported()) {
        console.log(`[DEBUG] Speech Session #${sessionId} Selecting SarvamSpeechProvider`);
        this.activeProvider = this.sarvamProvider;
        const transcript = await this.sarvamProvider.startListening(onTextChange, languageCode);
        this.activeProvider = null;
        console.log(`[DEBUG] Speech Session #${sessionId} Transcript returned by SarvamSpeechProvider: "${transcript}" (raw)`);
        return transcript;
      } else {
        console.log(`[DEBUG] Speech Session #${sessionId} SarvamSpeechProvider is not supported.`);
      }
    } catch (e: any) {
      this.activeProvider = null;
      if (e?.phase === 'upload') {
        sarvamFailedDuringUpload = true;
        console.log(`[DEBUG] Speech Session #${sessionId} SarvamSpeechProvider failed during upload phase. Error: ${e.message}`);
      } else {
        console.warn(`[DEBUG] Speech Session #${sessionId} SarvamSpeechProvider failed to start. Error:`, e);
      }
    }

    if (sarvamFailedDuringUpload) {
      console.log(`[DEBUG] Speech Session #${sessionId} Skipping Browser fallback because Sarvam already recorded audio and failed during upload.`);
      throw new Error("Speech recognition upload failed. Please try again.");
    }

    // 2. Fallback to Browser if Sarvam fails to start
    try {
      if (this.browserProvider.isSupported()) {
        console.log(`[DEBUG] Speech Session #${sessionId} BrowserSpeechProvider is started after Sarvam failed to initialize.`);
        this.activeProvider = this.browserProvider;
        const transcript = await this.browserProvider.startListening(onTextChange, languageCode);
        this.activeProvider = null;
        console.log(`[DEBUG] Speech Session #${sessionId} Transcript returned by BrowserSpeechProvider: "${transcript}" (raw)`);
        return transcript;
      }
    } catch (e) {
      this.activeProvider = null;
      console.warn(`[DEBUG] Speech Session #${sessionId} Browser provider failed`, e);
    }

    // 3. Ultimate Fallback to Mock
    console.log(`[DEBUG] Speech Session #${sessionId} Selecting MockSpeechProvider as ultimate fallback.`);
    this.activeProvider = this.mockProvider;
    const transcript = await this.mockProvider.startListening(onTextChange, languageCode);
    this.activeProvider = null;
    console.log(`[DEBUG] Speech Session #${sessionId} Transcript returned by MockSpeechProvider: "${transcript}" (raw)`);
    return transcript;
  }

  static stopListening(): void {
    if (this.activeSessionId) {
      console.log(`[DEBUG] Speech Session #${this.activeSessionId} Stopped`);
    }
    if (this.activeProvider) {
      this.activeProvider.stopListening();
    }
  }
}
