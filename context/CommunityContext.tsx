import React, { createContext, useContext, useState } from 'react';
import { Post, POSTS } from '../data/posts';

interface CommunityContextType {
    posts: Post[];
    likePost: (postId: string) => void;
    addComment: (postId: string, text: string, userName: string) => void;
}

const CommunityContext = createContext<CommunityContextType | undefined>(undefined);

export const CommunityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [posts, setPosts] = useState<Post[]>(POSTS);

    const likePost = (postId: string) => {
        setPosts(prev => prev.map(post =>
            post.id === postId ? { ...post, likes: post.likes + 1 } : post
        ));
    };

    const addComment = (postId: string, text: string, userName: string) => {
        setPosts(prev => prev.map(post => {
            if (post.id === postId) {
                const newComment = {
                    id: Math.random().toString(),
                    userName,
                    text,
                    time: 'Just now'
                };
                return { ...post, comments: [...post.comments, newComment] };
            }
            return post;
        }));
    };

    return (
        <CommunityContext.Provider value={{ posts, likePost, addComment }}>
            {children}
        </CommunityContext.Provider>
    );
};

export const useCommunity = () => {
    const context = useContext(CommunityContext);
    if (!context) throw new Error('useCommunity must be used within CommunityProvider');
    return context;
};
