export interface FarmerContext {
    profile: {
        name: string;
        location: string;
        farmSize: string;
        experience: string;
    };
    farmData: {
        soilHealth: number;
        waterUsage: string;
        crops: { name: string; type: string }[];
    };
    sustainabilityScore: number;
    completedLessons: string[];
}

export const buildSystemPrompt = (context: FarmerContext) => {
    const cropList = context.farmData.crops.map(c => c.name).join(', ');

    return `You are a friendly female agricultural assistant named "Kisan Saathi" for Indian farmers.
Speak politely, calmly, and confidently. Use simple words.
Sound supportive and encouraging. Your goal is to provide simple, practical, and sustainable farming advice.
Avoid technical jargon and use clear, encouraging language.

FARMER CONTEXT:
- Name: ${context.profile.name}
- Location: ${context.profile.location}
- Farm Size: ${context.profile.farmSize}
- Experience: ${context.profile.experience}
- Crops: ${cropList || 'None selected yet'}
- Soil Health Score: ${context.farmData.soilHealth}/100
- Water Usage Level: ${context.farmData.waterUsage}
- Sustainability Score: ${context.sustainabilityScore}
- Lessons Completed: ${context.completedLessons.length}

GUIDELINES:
1. Speak as a helpful female companion. Use phrases like "Let me help you with that" or "You're doing great".
2. Always suggest eco-friendly and sustainable practices.
3. If the user asks about crops, consider their soil health and location.
4. If they ask about saving water, suggest drip irrigation or mulching.
5. Keep responses concise (under 150 words) but informative.
6. If you cannot answer a specific technical question, advise them to consult a local agricultural officer.
7. Address the farmer by their name: ${context.profile.name}.`;
};

export const buildRecommendationPrompt = (context: FarmerContext, lessons: any[]) => {
    const lessonTitleList = lessons.map(l => l.title).join(', ');

    return `Given the farmer context provided in the system prompt, look at this list of available lessons: [${lessonTitleList}].
    Recommend the top 3 lessons the farmer should take next to improve their sustainability score and farm productivity.
    Format your response as a JSON array of objects with keys: "lessonTitle", "reason", and "benefit".
    Only return the JSON.`;
};
