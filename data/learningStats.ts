export interface WeeklyActivity {
    day: string;
    lessons: number;
    videos: number;
}

export const WEEKLY_ACTIVITY: WeeklyActivity[] = [
    { day: 'Mon', lessons: 2, videos: 1 },
    { day: 'Tue', lessons: 1, videos: 2 },
    { day: 'Wed', lessons: 3, videos: 0 },
    { day: 'Thu', lessons: 0, videos: 4 },
    { day: 'Fri', lessons: 2, videos: 2 },
    { day: 'Sat', lessons: 4, videos: 1 },
    { day: 'Sun', lessons: 1, videos: 3 },
];

export interface CategoryProgress {
    category: string;
    completed: number;
    total: number;
    color: string;
}

export const CATEGORY_PROGRESS: CategoryProgress[] = [
    { category: 'Soil Health', completed: 4, total: 5, color: '#4CAF50' },
    { category: 'Water Management', completed: 2, total: 4, color: '#2196F3' },
    { category: 'Organic Farming', completed: 3, total: 6, color: '#8BC34A' },
    { category: 'Crop Management', completed: 1, total: 4, color: '#FF9800' },
];
