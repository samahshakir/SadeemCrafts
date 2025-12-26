
import { GoogleGenAI, Modality, LiveServerMessage, Blob } from '@google/genai';

export interface AudioCallbacks {
  onAudioData: (buffer: AudioBuffer) => void;
  onInterrupted: () => void;
  onStatusChange: (status: 'connecting' | 'active' | 'closed' | 'error') => void;
  onTranscription: (text: string, isModel: boolean) => void;
}

/** Fix: Manually implement decode function as required by guidelines */
export function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

/** Fix: Manually implement encode function as required by guidelines */
export function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/** Fix: Manually implement decodeAudioData for raw PCM as required by guidelines */
export function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): AudioBuffer {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

/** Fix: Helper to create raw PCM blob */
export function createPcmBlob(data: Float32Array): Blob {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    /** Fix: Using correct PCM mime type as per guidelines */
    mimeType: 'audio/pcm;rate=16000',
  };
}

export class GeminiLiveManager {
  private sessionPromise: Promise<any> | null = null;
  private inputAudioContext: AudioContext | null = null;
  private stream: MediaStream | null = null;

  constructor() {}

  async start(systemInstruction: string, callbacks: AudioCallbacks) {
    callbacks.onStatusChange('connecting');

    /** Fix: Initialize GoogleGenAI right before connection as per guidelines */
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

    this.inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    // Create a consistent AudioContext for decoding audio chunks
    const outputDecodingContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

    this.sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      callbacks: {
        onopen: () => {
          callbacks.onStatusChange('active');
          const source = this.inputAudioContext!.createMediaStreamSource(this.stream!);
          const scriptProcessor = this.inputAudioContext!.createScriptProcessor(4096, 1, 1);
          
          scriptProcessor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const pcmBlob = createPcmBlob(inputData);
            /** Fix: Solely rely on sessionPromise resolves to send data as per guidelines */
            this.sessionPromise?.then((session) => {
              session.sendRealtimeInput({ media: pcmBlob });
            });
          };

          source.connect(scriptProcessor);
          scriptProcessor.connect(this.inputAudioContext!.destination);
        },
        onmessage: async (message: LiveServerMessage) => {
          if (message.serverContent?.modelTurn?.parts[0]?.inlineData?.data) {
            const bytes = decode(message.serverContent.modelTurn.parts[0].inlineData.data);
            const buffer = decodeAudioData(bytes, outputDecodingContext, 24000, 1);
            callbacks.onAudioData(buffer);
          }
          if (message.serverContent?.interrupted) {
            callbacks.onInterrupted();
          }
          if (message.serverContent?.outputTranscription) {
            callbacks.onTranscription(message.serverContent.outputTranscription.text, true);
          }
          if (message.serverContent?.inputTranscription) {
            callbacks.onTranscription(message.serverContent.inputTranscription.text, false);
          }
        },
        onerror: (e) => {
          console.error('Gemini Live error', e);
          callbacks.onStatusChange('error');
        },
        onclose: () => {
          callbacks.onStatusChange('closed');
          outputDecodingContext.close();
        }
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
        },
        systemInstruction,
        inputAudioTranscription: {},
        outputAudioTranscription: {},
      },
    });
  }

  stop() {
    if (this.sessionPromise) {
      this.sessionPromise.then((s: any) => s.close());
      this.sessionPromise = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach(t => t.stop());
      this.stream = null;
    }
    if (this.inputAudioContext) {
      this.inputAudioContext.close();
      this.inputAudioContext = null;
    }
  }
}