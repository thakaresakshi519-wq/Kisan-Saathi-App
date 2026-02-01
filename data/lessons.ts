export interface Lesson {
    id: string;
    category: string;
    title: string;
    description: string;
    readTime: string;
    content: string;
}

export const LESSONS: Lesson[] = [
    {
        id: '1',
        category: 'Sustainable Farming',
        title: 'Introduction to Permaculture',
        description: 'Learn the core principles of sustainable farm design.',
        readTime: '5 min',
        content: 'Permaculture is a system of agricultural and social design principles centered around simulating or directly utilizing the patterns and resilient features observed in natural ecosystems. Core principles include: 1. Care for the earth, 2. Care for the people, 3. Fair share.'
    },
    {
        id: '2',
        category: 'Organic Farming',
        title: 'Natural Pest Control',
        description: 'How to manage pests without harmful chemicals.',
        readTime: '8 min',
        content: 'Natural pest control involves using nature to fight nature. This includes companion planting (planting certain crops together to deter pests), introducing beneficial insects like ladybugs, and using organic sprays like neem oil or soapy water.'
    },
    {
        id: '3',
        category: 'Water Management',
        title: 'Drip Irrigation Efficiency',
        description: 'Maximize water usage with modern drip systems.',
        readTime: '4 min',
        content: 'Drip irrigation is the most efficient way to water crops. It delivers water directly to the roots, reducing evaporation and runoff. Key benefits include up to 50% water savings and reduced weed growth since water is targeted.'
    },
    {
        id: '4',
        category: 'Crop Rotation',
        title: 'The 4-Year Rotation Cycle',
        description: 'Maintain soil health by rotating your crops annually.',
        readTime: '6 min',
        content: 'Crop rotation is the practice of growing a series of dissimilar or unrelated types of crops in the same area in sequenced seasons. A classic 4-year cycle might include: Year 1: Legumes (nitrogen fixed), Year 2: Leafy greens, Year 3: Fruit/Tubers, Year 4: Root vegetables.'
    }
];
