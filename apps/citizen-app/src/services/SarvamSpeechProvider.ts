import { ISpeechProvider } from './SpeechService';
import { Platform } from 'react-native';
import { AudioRecorder, requestRecordingPermissionsAsync } from 'expo-audio';

export class SarvamSpeechProvider implements ISpeechProvider {
  // We use this to track the most recently started recording session.
  private activeSessionId: string | null = null;
  // Callback to stop the currently active session.
  private stopActiveRecording: (() => void) | null = null;

  isSupported(): boolean {
    if (Platform.OS === 'web') {
      return typeof window !== 'undefined' && typeof navigator !== 'undefined' && 
             !!(navigator.mediaDevices && typeof MediaRecorder !== 'undefined');
    }
    // Android and iOS are supported via expo-audio
    return true;
  }

  async startListening(onTextChange: (text: string) => void, languageCode: string): Promise<string> {
    if (!this.isSupported()) {
      throw new Error("Speech recording is not supported in this environment.");
    }
    
    // Generate a unique session ID for this recording
    const sessionId = `S-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    this.activeSessionId = sessionId;
    
    console.log(`[Sarvam] Session #${sessionId} Started`);
    
    // If there is already an active recording, forcefully stop it.
    if (this.stopActiveRecording) {
      console.log(`[Sarvam] Session #${sessionId} Force stopping previous stale session`);
      this.stopActiveRecording();
      this.stopActiveRecording = null;
    }

    return new Promise(async (resolve, reject) => {
      // PROMISE SAFETY: Ensure this specific Promise resolves or rejects exactly once.
      let isResolved = false;
      
      const safeResolve = (val: string) => {
        // STALE SESSION PROTECTION: Only resolve if this is still the active session.
        if (!isResolved && this.activeSessionId === sessionId) {
          isResolved = true;
          // EMPTY TRANSCRIPT HANDLING
          if (!val || !val.trim()) {
             resolve("");
          } else {
             resolve(val.trim());
          }
        } else {
          console.log(`[Sarvam] Session #${sessionId} Ignored resolve (stale or already resolved)`);
        }
      };
      
      const safeReject = (err: any) => {
        if (!isResolved && this.activeSessionId === sessionId) {
          isResolved = true;
          reject(err);
        } else {
          console.log(`[Sarvam] Session #${sessionId} Ignored reject (stale or already resolved)`);
        }
      };

      let autoStopTimeout: NodeJS.Timeout | null = null;
      
      // Local variables specific to this recording session ONLY
      let mediaStream: MediaStream | null = null;
      let mediaRecorder: MediaRecorder | null = null;
      let audioChunks: Blob[] = [];
      let nativeAudioRecorder: AudioRecorder | null = null;
      
      // Idempotent stop flag
      let isStopping = false;

      // CLEANUP: Thoroughly destroy everything for this session
      const cleanup = () => {
        if (autoStopTimeout) {
          clearTimeout(autoStopTimeout);
          autoStopTimeout = null;
        }
        if (Platform.OS === 'web') {
          if (mediaRecorder) {
            mediaRecorder.ondataavailable = null;
            mediaRecorder.onstop = null;
            mediaRecorder.onerror = null;
          }
          if (mediaStream) {
            mediaStream.getTracks().forEach(track => {
              track.stop();
              track.enabled = false;
            });
          }
        }
        // Null all references
        mediaRecorder = null;
        mediaStream = null;
        audioChunks = [];
        nativeAudioRecorder = null;
        
        // Remove this session's stop function from the class if it's still registered
        if (this.stopActiveRecording === stopRecording) {
          this.stopActiveRecording = null;
        }
        console.log(`[Sarvam] Session #${sessionId} Cleanup Complete`);
      };

      // STOP: The idempotent stop function for this specific session
      const stopRecording = () => {
        if (isStopping) return;
        isStopping = true;
        
        console.log(`[Sarvam] Session #${sessionId} Recording Stopped`);
        
        if (autoStopTimeout) {
          clearTimeout(autoStopTimeout);
          autoStopTimeout = null;
        }

        if (Platform.OS === 'web') {
          if (mediaRecorder && mediaRecorder.state !== 'inactive') {
            mediaRecorder.stop(); // Triggers handleWebStop
          } else if (mediaStream) {
            // Edge case: stopped before recorder fully initialized
            cleanup();
            safeResolve("");
          }
        } else {
          if (nativeAudioRecorder) {
            handleNativeStop(nativeAudioRecorder);
          } else {
            cleanup();
            safeResolve("");
          }
        }
      };

      // Set the global stop trigger to this session's stop function
      this.stopActiveRecording = stopRecording;

      // TIMEOUT: Auto-stop at 28 seconds
      autoStopTimeout = setTimeout(() => {
        console.log(`[Sarvam] Session #${sessionId} Auto-stopping at 28 seconds limit`);
        if (this.activeSessionId === sessionId) {
          stopRecording();
        }
      }, 28000);

      const handleWebStop = async () => {
        try {
          const blobMimeType = mediaRecorder?.mimeType || 'audio/webm';
          const webmBlob = new Blob(audioChunks, { type: blobMimeType });
          console.log(`[Sarvam] Session #${sessionId} Blob Size: ${webmBlob.size} bytes`);
          
          let audioToUpload = webmBlob;
          let filename = 'recording.webm';
          
          try {
            // WAV CONVERSION
            audioToUpload = await this.convertWebMToWav(webmBlob);
            filename = 'recording.wav';
          } catch (e) {
            console.warn(`[Sarvam] Session #${sessionId} WAV conversion failed, falling back to original blob`, e);
          }
          
          const formData = new FormData();
          formData.append('file', audioToUpload, filename);
          formData.append('language_code', languageCode);
          formData.append('model', 'saaras:v3');
          formData.append('mode', 'transcribe');
          
          console.log(`[Sarvam] Session #${sessionId} Uploading using language: ${languageCode}`);
          
          const transcript = await this.uploadToSarvam(formData, sessionId);
          console.log(`[Sarvam] Session #${sessionId} Transcript Received: "${transcript}"`);
          
          safeResolve(transcript);
        } catch (error: any) {
          console.error(`[Sarvam] Session #${sessionId} Web Transcription failed`, error);
          error.phase = 'upload';
          safeReject(error);
        } finally {
          cleanup();
        }
      };

      const handleNativeStop = async (recorder: AudioRecorder) => {
        try {
          await recorder.stop();
          if (recorder.uri) {
            const formData = new FormData();
            formData.append('file', {
              uri: recorder.uri,
              name: 'recording.m4a',
              type: 'audio/m4a'
            } as any);
            formData.append('language_code', languageCode);
            formData.append('model', 'saaras:v3');
            formData.append('mode', 'transcribe');

            console.log(`[Sarvam] Session #${sessionId} Uploading using language: ${languageCode}`);
            const transcript = await this.uploadToSarvam(formData, sessionId);
            
            console.log(`[Sarvam] Session #${sessionId} Transcript Received: "${transcript}"`);
            safeResolve(transcript);
          } else {
            throw new Error("Recording URI is null");
          }
        } catch (error: any) {
          console.error(`[Sarvam] Session #${sessionId} Native Transcription failed`, error);
          error.phase = 'upload';
          safeReject(error);
        } finally {
          cleanup();
        }
      };

      try {
        if (Platform.OS === 'web') {
          mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mediaRecorder = new MediaRecorder(mediaStream);

          // Use arrow functions bound to local variables
          mediaRecorder.ondataavailable = (event) => {
            if (event.data && event.data.size > 0) {
              audioChunks.push(event.data);
              console.log(`[Sarvam] Session #${sessionId} Chunk Received (size: ${event.data.size})`);
            }
          };

          mediaRecorder.onstop = handleWebStop;
          mediaRecorder.onerror = (e) => {
             console.error(`[Sarvam] Session #${sessionId} MediaRecorder error`, e);
          };

          // Use a small timeslice to get chunks proactively instead of all at once at the end
          mediaRecorder.start(1000); 
          console.log(`[Sarvam] Session #${sessionId} Recording Started`);
        } else {
          const permission = await requestRecordingPermissionsAsync();
          if (permission.status !== 'granted') {
            throw new Error("Microphone permission not granted.");
          }

          nativeAudioRecorder = new AudioRecorder({});
          nativeAudioRecorder.record();
          console.log(`[Sarvam] Session #${sessionId} Recording Started`);
        }
      } catch (error) {
        console.error(`[Sarvam] Session #${sessionId} Failed to start recording`, error);
        cleanup();
        safeReject(error);
      }
    });
  }

  stopListening(): void {
    if (this.stopActiveRecording) {
      this.stopActiveRecording();
    }
  }

  private async convertWebMToWav(webmBlob: Blob): Promise<Blob> {
    const arrayBuffer = await webmBlob.arrayBuffer();
    
    const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) {
      throw new Error("AudioContext not supported in this browser");
    }
    
    const audioContext = new AudioContextClass();
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
    
    const numOfChan = audioBuffer.numberOfChannels;
    const length = audioBuffer.length * numOfChan * 2 + 44;
    const buffer = new ArrayBuffer(length);
    const view = new DataView(buffer);
    
    const channels = [];
    let sampleRate = audioBuffer.sampleRate;
    let offset = 0;
    let pos = 0;
    
    function setUint16(data: number) {
      view.setUint16(pos, data, true);
      pos += 2;
    }
    function setUint32(data: number) {
      view.setUint32(pos, data, true);
      pos += 4;
    }
    
    setUint32(0x46464952); // "RIFF"
    setUint32(length - 8); // file length - 8
    setUint32(0x45564157); // "WAVE"
    
    setUint32(0x20746d66); // "fmt " chunk
    setUint32(16); // length = 16
    setUint16(1); // PCM (uncompressed)
    setUint16(numOfChan);
    setUint32(sampleRate);
    setUint32(sampleRate * 2 * numOfChan); // avg. bytes/sec
    setUint16(numOfChan * 2); // block-align
    setUint16(16); // 16-bit
    
    setUint32(0x61746164); // "data" - chunk
    setUint32(length - pos - 4); // chunk length
    
    for(let i = 0; i < audioBuffer.numberOfChannels; i++) {
      channels.push(audioBuffer.getChannelData(i));
    }
    
    while(pos < length) {
      for(let i = 0; i < numOfChan; i++) {
        let sample = Math.max(-1, Math.min(1, channels[i][offset]));
        sample = sample < 0 ? sample * 32768 : sample * 32767;
        view.setInt16(pos, sample, true);
        pos += 2;
      }
      offset++;
    }
    
    return new Blob([buffer], { type: "audio/wav" });
  }

  private async uploadToSarvam(formData: FormData, sessionId: string): Promise<string> {
    const apiKey = process.env.EXPO_PUBLIC_SARVAM_API_KEY || "";
    
    if (!apiKey) {
      throw new Error("Sarvam API key is missing. Ensure EXPO_PUBLIC_SARVAM_API_KEY is set in your environment.");
    }

    const response = await fetch('https://api.sarvam.ai/speech-to-text-translate', {
      method: 'POST',
      headers: {
        'api-subscription-key': apiKey,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Sarvam API Error: [${response.status}] ${errorText}`);
    }

    const data = await response.json();
    console.log(`[Sarvam] Session #${sessionId} Upload Complete`);
    
    const transcript = data.transcript || "";
    return transcript;
  }
}