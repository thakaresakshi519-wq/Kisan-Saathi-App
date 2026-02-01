import { callOpenAI } from './openaiClient';
import { buildSystemPrompt, FarmerContext } from './promptBuilder';

export const askChatGPT = async (userMessage: string, context: FarmerContext) => {
    const systemPrompt = buildSystemPrompt(context);

    const messages = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage }
    ];

    try {
        const response = await callOpenAI(messages);
        return response;
    } catch (error) {
        console.error('Chat Service Error:', error);
        // Fallback message
        return "I'm having trouble connecting to my brain right now. Please try again in a moment!";
    }
};

export const getAIRecommendations = async (context: FarmerContext, allLessons: any[]) => {
    // This would be used in Learn screen to get real AI suggestions
    const systemPrompt = buildSystemPrompt(context);
    const lessonTitles = allLessons.map(l => l.title).join(', ');

    const messages = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Based on my profile, recommend 3 lessons from this list: [${lessonTitles}]. Return ONLY a JSON array of objects with keys: "title", "reason", "impact".` }
    ];

    try {
        const response = await callOpenAI(messages);
        // Clean the response in case OpenAI adds markdown backticks
        const cleanedResponse = response.replace(/```json|```/g, '').trim();
        return JSON.parse(cleanedResponse);
    } catch (error) {
        console.error('Recommendation Service Error:', error);
        return null;
    }
};
