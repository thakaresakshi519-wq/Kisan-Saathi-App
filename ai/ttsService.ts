import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import * as Speech from 'expo-speech';

const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;

export const speakWithOpenAIVoice = async (text: string) => {
    if (!OPENAI_API_KEY) {
        console.warn('OpenAI API Key missing, falling back to Expo Speech');
        fallbackToExpoSpeech(text);
        return;
    }

    try {
        const FileSystemAny = FileSystem as any;
        const path = `${FileSystemAny.cacheDirectory}speech.mp3`;

        const response = await fetch('https://api.openai.com/v1/audio/speech', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${OPENAI_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'tts-1',
                voice: 'alloy',
                input: text,
            }),
        });

        if (!response.ok) {
            throw new Error('OpenAI TTS API failed');
        }

        // Convert response to blob
        const blob = await response.blob();

        // Convert blob to base64 using a safer method for Expo
        const reader = new FileReader();
        const base64Audio = await new Promise<string>((resolve, reject) => {
            reader.onloadend = () => {
                const result = reader.result as string;
                const base64 = result.split(',')[1];
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });

        // Write file
        await FileSystemAny.writeAsStringAsync(path, base64Audio, {
            encoding: FileSystemAny.EncodingType.Base64,
        });

        // Play
        const { sound } = await Audio.Sound.createAsync(
            { uri: path },
            { shouldPlay: true }
        );

        sound.setOnPlaybackStatusUpdate((status) => {
            if (status.isLoaded && status.didJustFinish) {
                sound.unloadAsync();
            }
        });

    } catch (error) {
        console.error('OpenAI TTS Error:', error);
        fallbackToExpoSpeech(text);
    }
};

const fallbackToExpoSpeech = (text: string) => {
    Speech.speak(text, {
        language: 'en',
        pitch: 1.1,
        rate: 0.9,
    });
};

export const stopVoice = async () => {
    await Speech.stop();
    // We can't easily stop the active expo-av sound without a ref, 
    // but this covers the fallback and the next speak call will unload/stop if managed.
};
