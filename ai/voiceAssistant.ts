import * as Speech from 'expo-speech';

export interface VoiceResponse {
    text: string;
    action?: () => void;
    type: 'advice' | 'navigation' | 'stats' | 'fallback';
}

export const speakResponse = (text: string) => {
    Speech.speak(text, {
        language: 'en',
        pitch: 1.0,
        rate: 0.9,
    });
};

export const stopSpeaking = () => {
    Speech.stop();
};

export const processVoiceCommand = (
    text: string,
    userContext: { sustainabilityScore: number; profileName: string },
    navigation: any
): VoiceResponse => {
    const query = text.toLowerCase();

    // Navigation Commands
    if (query.includes('open crops') || query.includes('go to crops') || query.includes('show crops')) {
        return {
            text: "Opening crops screen for you.",
            action: () => navigation.push('/crops'),
            type: 'navigation'
        };
    }
    if (query.includes('open farm') || query.includes('go to farm') || query.includes('show farm')) {
        return {
            text: "Navigating to your farm details.",
            action: () => navigation.push('/farm'),
            type: 'navigation'
        };
    }
    if (query.includes('show my profile') || query.includes('open profile') || query.includes('go to profile')) {
        return {
            text: `Opening your profile, ${userContext.profileName}.`,
            action: () => navigation.push('/profile'),
            type: 'navigation'
        };
    }
    if (query.includes('open community') || query.includes('go to community')) {
        return {
            text: "Opening the farmer community feed.",
            action: () => navigation.push('/community'),
            type: 'navigation'
        };
    }
    if (query.includes('go to learn') || query.includes('open learn') || query.includes('recommend learn')) {
        return {
            text: "Opening the learning hub for your daily lessons.",
            action: () => navigation.push('/learn'),
            type: 'navigation'
        };
    }

    // Data Queries
    if (query.includes('sustainability score') || query.includes('my score') || query.includes('points')) {
        return {
            text: `Your current sustainability score is ${userContext.sustainabilityScore} points. Keep up the great work!`,
            type: 'stats'
        };
    }

    // Farming Advice (Rule-Based)
    if (query.includes('soil health') || query.includes('improve soil')) {
        return {
            text: "To improve soil health, consider using organic compost and practicing crop rotation. Testing your soil pH is also a great first step.",
            type: 'advice'
        };
    }
    if (query.includes('save water') || query.includes('water conservation') || query.includes('irrigation')) {
        return {
            text: "Efficient ways to save water include using drip irrigation and mulching your fields to reduce evaporation.",
            type: 'advice'
        };
    }
    if (query.includes('best crop') || query.includes('summer crop') || query.includes('what to plant')) {
        return {
            text: "For the current summer season, drought-resistant crops like Millets or certain varieties of pulses are recommended.",
            type: 'advice'
        };
    }
    if (query.includes('rice') || query.includes('paddy')) {
        return {
            text: "Rice requires consistent water. System of Rice Intensification (SRI) can help you reduce water use by 30% while increasing yield.",
            type: 'advice'
        };
    }

    // Fallback
    return {
        text: "I’m still learning about that. Could you please try asking in a different way? I can help with crops, soil, water, or navigating the app.",
        type: 'fallback'
    };
};
