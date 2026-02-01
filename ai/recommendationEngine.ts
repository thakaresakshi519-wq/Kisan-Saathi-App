import { Lesson } from '../data/lessons';

export interface Recommendation {
    lessonId: string;
    lesson: Lesson;
    priority: 'High' | 'Medium' | 'Low';
    reason: string;
    impactScore: number;
}

export const getRecommendedLessons = (
    farmData: { soilHealth: number; waterUsage: string; crops: { name: string }[] },
    lessons: Lesson[],
    completedLessons: string[]
): Recommendation[] => {
    const recommendations: Recommendation[] = [];

    lessons.forEach((lesson) => {
        // Skip if already completed
        if (completedLessons.includes(lesson.id)) return;

        let priority: 'High' | 'Medium' | 'Low' = 'Low';
        let reason = '';
        let impactScore = 0;
        let score = 0;

        // Rule: Soil Health
        if (farmData.soilHealth < 50 && (lesson.title.toLowerCase().includes('soil') || lesson.category === 'Organic Farming')) {
            score += 40;
            reason = 'Your soil health score is low. Improving it can boost yield.';
        }

        // Rule: Water Usage
        if (farmData.waterUsage === 'High' && (lesson.title.toLowerCase().includes('water') || lesson.title.toLowerCase().includes('irrigation'))) {
            score += 35;
            reason = 'High water usage detected. Learn efficient irrigation techniques.';
        }

        // Rule: Crop Specific (Rice)
        if (farmData.crops.some(c => c.name === 'Rice') && lesson.title.toLowerCase().includes('paddy')) {
            score += 50;
            reason = 'Optimized for your Rice cultivation.';
        }

        // Rule: Crop Specific (General)
        if (farmData.crops.some(c => lesson.title.toLowerCase().includes(c.name.toLowerCase()))) {
            score += 30;
            if (!reason) reason = `Based on your interest in ${farmData.crops[0].name}.`;
        }

        // Rule: Category Alignment
        if (lesson.category === 'Sustainable Farming') {
            score += 10;
        }

        if (score >= 40) priority = 'High';
        else if (score >= 20) priority = 'Medium';
        else return; // Don't recommend low relevance for now

        impactScore = Math.min(100, score + 10); // Simple hack for impact

        recommendations.push({
            lessonId: lesson.id,
            lesson,
            priority,
            reason,
            impactScore
        });
    });

    // Sort by impact score descending
    return recommendations.sort((a, b) => b.impactScore - a.impactScore);
};

export const getTipOfTheDay = (farmData: any): string => {
    if (farmData.soilHealth < 40) return "Tip: Adding organic compost today can improve your soil moisture retention by 20%.";
    if (farmData.waterUsage === 'High') return "Tip: Watering before 8 AM reduces evaporation loss by up to 30%.";
    return "Tip: Keep rotating crops to naturally prevent pest build-up in your soil.";
};
