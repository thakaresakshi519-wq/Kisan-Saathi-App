export interface YouTubeVideo {
    id: string;
    youtubeVideoId: string;
    title: string;
    description: string;
    category: string;
    duration: string;
    thumbnail: string;
    isAIRecommended?: boolean;
}

export const YOUTUBE_VIDEOS: YouTubeVideo[] = [
    {
        id: 'v1',
        youtubeVideoId: '7XasXAtvshI', // Modern Organic Farming Methods
        title: 'Modern Organic Farming Methods',
        description: 'Explore high-tech organic farming techniques that maximize yield while staying sustainable.',
        category: 'Organic Farming',
        duration: '12:45',
        thumbnail: 'https://img.youtube.com/vi/7XasXAtvshI/hqdefault.jpg'
    },
    {
        id: 'v2',
        youtubeVideoId: '9YmPC7fO2U4', // Better Regenerative Agri video
        title: 'Regenerative Agriculture 101',
        description: 'Learn how regenerative farming can restore soil health and sink carbon.',
        category: 'Sustainable Farming',
        duration: '15:20',
        thumbnail: 'https://img.youtube.com/vi/9YmPC7fO2U4/hqdefault.jpg'
    },
    {
        id: 'v3',
        youtubeVideoId: 'f1S7_mS_lAc', // Vertical Farming
        title: 'Vertical Farming: Future of Food',
        description: 'How vertical farming is changing the way we grow crops in urban areas.',
        category: 'Technology',
        duration: '10:15',
        thumbnail: 'https://img.youtube.com/vi/f1S7_mS_lAc/hqdefault.jpg'
    },
    {
        id: 'v4',
        youtubeVideoId: 'mCUEqerDR68', // Smart Irrigation
        title: 'Smart Irrigation Systems',
        description: 'Automating your farm water management with IoT sensors.',
        category: 'Water Management',
        duration: '08:30',
        thumbnail: 'https://img.youtube.com/vi/mCUEqerDR68/hqdefault.jpg'
    }
];
