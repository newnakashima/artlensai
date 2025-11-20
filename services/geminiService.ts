import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Painting, PaintingAnalysis, Language } from "../types";

// Check for API Key availability
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.error("Missing API_KEY in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || '' });

export const analyzePainting = async (painting: Painting, language: Language): Promise<PaintingAnalysis> => {
  try {
    const paintingTitle = painting.title[language];
    const paintingArtist = painting.artist[language];
    const langName = language === 'ja' ? 'Japanese' : 'English';

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the painting "${paintingTitle}" by ${paintingArtist}. Provide a detailed breakdown.`,
      config: {
        systemInstruction: `You are a world-class art curator and historian. Your goal is to educate the user about a specific painting. 
        Provide your response in a structured JSON format. 
        Keep the tone sophisticated but accessible.
        
        IMPORTANT: Provide all content values in ${langName}.
        The JSON keys must remain in English (historicalContext, artisticStyle, symbolism, funFact).`,
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                historicalContext: {
                    type: Type.STRING,
                    description: "The historical background, when it was made, and why."
                },
                artisticStyle: {
                    type: Type.STRING,
                    description: "Analysis of the technique, brushwork, color palette, and movement."
                },
                symbolism: {
                    type: Type.STRING,
                    description: "Hidden meanings, figures, or symbols in the work."
                },
                funFact: {
                    type: Type.STRING,
                    description: "A surprising or lesser-known fact about this artwork."
                }
            },
            required: ["historicalContext", "artisticStyle", "symbolism", "funFact"]
        }
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as PaintingAnalysis;
    }
    throw new Error("No text returned from Gemini");

  } catch (error) {
    console.error("Error analyzing painting:", error);
    throw error;
  }
};

// Function to generate TTS Audio
export const generateAudioGuide = async (painting: Painting, analysis: PaintingAnalysis, language: Language): Promise<Uint8Array> => {
    try {
        const paintingTitle = painting.title[language];
        const paintingArtist = painting.artist[language];
        
        let script = "";
        
        if (language === 'ja') {
             script = `${paintingArtist}の「${paintingTitle}」の音声ガイドへようこそ。
        
            まずは歴史的背景から。${analysis.historicalContext.substring(0, 200)}...
            
            次に、芸術様式について。${analysis.artisticStyle.substring(0, 200)}...
            
            最後に、興味深い事実をひとつ。${analysis.funFact}`;
        } else {
            script = `Welcome to the audio guide for ${paintingTitle} by ${paintingArtist}. 
            
            Let's begin with the context. ${analysis.historicalContext.substring(0, 200)}... 
            
            Observing the style: ${analysis.artisticStyle.substring(0, 200)}...
            
            Finally, a fascinating detail: ${analysis.funFact}`;
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: script }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Fenrir' } 
                    }
                }
            }
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        
        if (!base64Audio) {
            throw new Error("No audio data returned");
        }

        // Decode base64 to Uint8Array
        const binaryString = atob(base64Audio);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }

        return bytes;

    } catch (error) {
        console.error("Error generating audio guide:", error);
        throw error;
    }
}

/**
 * Converts raw PCM audio data (Int16) to an AudioBuffer (Float32).
 * The Gemini API returns raw PCM data without headers.
 */
export const pcmToAudioBuffer = (
    data: Uint8Array, 
    ctx: AudioContext, 
    sampleRate: number = 24000
): AudioBuffer => {
    // Convert Uint8Array (bytes) to Int16Array (16-bit PCM samples)
    const pcm16 = new Int16Array(data.buffer, data.byteOffset, data.length / 2);
    
    // Create an AudioBuffer
    // 1 channel (mono) is standard for the current TTS output
    const buffer = ctx.createBuffer(1, pcm16.length, sampleRate);
    const channelData = buffer.getChannelData(0);
    
    // Convert Int16 samples to Float32 [-1.0, 1.0]
    for (let i = 0; i < pcm16.length; i++) {
        channelData[i] = pcm16[i] / 32768.0;
    }
    
    return buffer;
}