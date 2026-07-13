class TextToSpeechService {
  private synth =
    typeof window !== "undefined"
      ? window.speechSynthesis
      : null;

  speak(text: string, language: string): Promise<void> {
    return new Promise((resolve) => {
      if (!this.synth) {
        resolve();
        return;
      }

      this.synth.cancel();

      const utterance = new SpeechSynthesisUtterance(text);

      switch (language) {
        case "हिन्दी":
          utterance.lang = "hi-IN";
          break;

        case "தமிழ்":
          utterance.lang = "ta-IN";
          break;

        case "తెలుగు":
          utterance.lang = "te-IN";
          break;

        default:
          utterance.lang = "en-IN";
      }

      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onend = () => {
        resolve();
      };

      utterance.onerror = (e) => {
        console.error("Speech synthesis error", e);
        resolve();
      };

      this.synth.speak(utterance);
    });
  }

  stop() {
    this.synth?.cancel();
  }
}

export default new TextToSpeechService();