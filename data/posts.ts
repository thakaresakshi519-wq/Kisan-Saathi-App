export interface Comment {
    id: string;
    userName: string;
    text: string;
    time: string;
}

export interface Post {
    id: string;
    userName: string;
    location: string;
    text: string;
    likes: number;
    comments: Comment[];
    time: string;
}

export const POSTS: Post[] = [
    {
        id: '1',
        userName: 'Ramesh Kumar',
        location: 'Punjab',
        text: 'Just harvested my first organic wheat crop! The yield is better than expected. Thanks to the sustainable tips shared here.',
        likes: 24,
        comments: [
            { id: 'c1', userName: 'Suresh Singh', text: 'Great work Ramesh! Which organic fertilizer did you use?', time: '2h ago' }
        ],
        time: '5h ago'
    },
    {
        id: '2',
        userName: 'Anita Devi',
        location: 'Maharashtra',
        text: 'Started a new drip irrigation system today. Hoping to save water this summer. Any advice for maintaining the filters?',
        likes: 15,
        comments: [],
        time: '1d ago'
    }
];
