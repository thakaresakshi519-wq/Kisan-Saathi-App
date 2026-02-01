export interface CertificateCriteria {
    lessonsCount?: number;
    videosCount?: number;
    playlistsCount?: number;
    category?: string;
    aiRecCount?: number;
}

export interface Certificate {
    id: string;
    title: string;
    description: string;
    criteria: CertificateCriteria;
    issuer: string;
    verified: boolean;
    color: string;
}

export const CERTIFICATES: Certificate[] = [
    {
        id: 'cert_basics',
        title: 'Sustainable Farming Basics',
        description: 'Awarded for mastering the fundamental principles of sustainable agriculture.',
        criteria: {
            lessonsCount: 5,
            videosCount: 3
        },
        issuer: 'Kisan Saathi Academy',
        verified: false,
        color: '#4CAF50'
    },
    {
        id: 'cert_water',
        title: 'Water Conservation Champion',
        description: 'Demonstrated expertise in efficient water management and irrigation techniques.',
        criteria: {
            category: 'Water Management',
            lessonsCount: 3
        },
        issuer: 'Kisan Saathi x FAO',
        verified: true,
        color: '#2196F3'
    },
    {
        id: 'cert_organic',
        title: 'Organic Farming Practitioner',
        description: 'Successfully completed the comprehensive organic farming certification path.',
        criteria: {
            category: 'Organic Farming',
            playlistsCount: 1
        },
        issuer: 'Ministry of Agriculture',
        verified: true,
        color: '#8BC34A'
    },
    {
        id: 'cert_ai',
        title: 'AI-Guided Learning Excellence',
        description: 'Recognized for following personalized AI recommendations for farm improvement.',
        criteria: {
            aiRecCount: 5
        },
        issuer: 'Kisan Saathi AI',
        verified: false,
        color: '#8E44AD'
    },
    {
        id: 'cert_govt',
        title: 'Certified Govt Explorer',
        description: 'Completed multiple government-verified learning paths and playlists.',
        criteria: {
            playlistsCount: 2
        },
        issuer: 'ICAR x Kisan Saathi',
        verified: true,
        color: '#2E7D32'
    }
];
