import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { CERTIFICATES } from '../data/certificates';
import { LESSONS } from '../data/lessons';

interface LearningContextType {
    completedLessons: string[];
    completedVideos: string[];
    completedPlaylists: string[];
    earnedCertificates: string[];
    aiFollowedCount: number;
    learningStreak: number;
    markAsCompleted: (lessonId: string, wasRecommended: boolean) => void;
    markVideoAsCompleted: (videoId: string, wasRecommended: boolean) => void;
    markPlaylistAsCompleted: (playlistId: string) => void;
    getFollowRate: () => number;
    getLearningPoints: () => number;
    checkCertificates: () => void;
}

const LearningContext = createContext<LearningContextType | undefined>(undefined);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [completedLessons, setCompletedLessons] = useState<string[]>([]);
    const [completedVideos, setCompletedVideos] = useState<string[]>([]);
    const [completedPlaylists, setCompletedPlaylists] = useState<string[]>([]);
    const [earnedCertificates, setEarnedCertificates] = useState<string[]>([]);
    const [aiFollowedCount, setAiFollowedCount] = useState<number>(0);
    const [learningStreak, setLearningStreak] = useState<number>(0);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const savedLessons = await AsyncStorage.getItem('completedLessons');
            const savedVideos = await AsyncStorage.getItem('completedVideos');
            const savedPlaylists = await AsyncStorage.getItem('completedPlaylists');
            const savedCerts = await AsyncStorage.getItem('earnedCertificates');
            const savedFollowCount = await AsyncStorage.getItem('aiFollowedCount');
            const savedStreak = await AsyncStorage.getItem('learningStreak');

            if (savedLessons) setCompletedLessons(JSON.parse(savedLessons));
            if (savedVideos) setCompletedVideos(JSON.parse(savedVideos));
            if (savedPlaylists) setCompletedPlaylists(JSON.parse(savedPlaylists));
            if (savedCerts) setEarnedCertificates(JSON.parse(savedCerts));
            if (savedFollowCount) setAiFollowedCount(parseInt(savedFollowCount));
            if (savedStreak) setLearningStreak(parseInt(savedStreak));
            else setLearningStreak(3); // Mock initial streak
        } catch (e) {
            console.error('Failed to load learning data', e);
        }
    };

    const saveData = async (lessons: string[], videos: string[], playlists: string[], certs: string[], count: number, streak: number) => {
        try {
            await AsyncStorage.setItem('completedLessons', JSON.stringify(lessons));
            await AsyncStorage.setItem('completedVideos', JSON.stringify(videos));
            await AsyncStorage.setItem('completedPlaylists', JSON.stringify(playlists));
            await AsyncStorage.setItem('earnedCertificates', JSON.stringify(certs));
            await AsyncStorage.setItem('aiFollowedCount', count.toString());
            await AsyncStorage.setItem('learningStreak', streak.toString());
        } catch (e) {
            console.error('Failed to save learning data', e);
        }
    };

    const checkCertificates = () => {
        const newEarned = [...earnedCertificates];
        let changed = false;

        CERTIFICATES.forEach(cert => {
            if (newEarned.includes(cert.id)) return;

            const { criteria } = cert;
            let eligible = true;

            if (criteria.lessonsCount && completedLessons.length < criteria.lessonsCount) eligible = false;
            if (criteria.videosCount && completedVideos.length < criteria.videosCount) eligible = false;
            if (criteria.playlistsCount && completedPlaylists.length < criteria.playlistsCount) eligible = false;
            if (criteria.aiRecCount && aiFollowedCount < criteria.aiRecCount) eligible = false;

            if (criteria.category) {
                const categoryLessons = LESSONS.filter(l => l.category === criteria.category && completedLessons.includes(l.id));
                if (criteria.lessonsCount && categoryLessons.length < criteria.lessonsCount) eligible = false;
            }

            if (eligible) {
                newEarned.push(cert.id);
                changed = true;
            }
        });

        if (changed) {
            setEarnedCertificates(newEarned);
            saveData(completedLessons, completedVideos, completedPlaylists, newEarned, aiFollowedCount, learningStreak);
        }
    };

    const markAsCompleted = (lessonId: string, wasRecommended: boolean) => {
        if (!completedLessons.includes(lessonId)) {
            const newLessons = [...completedLessons, lessonId];
            const newCount = wasRecommended ? aiFollowedCount + 1 : aiFollowedCount;
            setCompletedLessons(newLessons);
            setAiFollowedCount(newCount);
            saveData(newLessons, completedVideos, completedPlaylists, earnedCertificates, newCount, learningStreak);
        }
    };

    const markVideoAsCompleted = (videoId: string, wasRecommended: boolean) => {
        if (!completedVideos.includes(videoId)) {
            const newVideos = [...completedVideos, videoId];
            const newCount = wasRecommended ? aiFollowedCount + 1 : aiFollowedCount;
            setCompletedVideos(newVideos);
            setAiFollowedCount(newCount);
            saveData(completedLessons, newVideos, completedPlaylists, earnedCertificates, newCount, learningStreak);
        }
    };

    const markPlaylistAsCompleted = (playlistId: string) => {
        if (!completedPlaylists.includes(playlistId)) {
            const newPlaylists = [...completedPlaylists, playlistId];
            setCompletedPlaylists(newPlaylists);
            saveData(completedLessons, completedVideos, newPlaylists, earnedCertificates, aiFollowedCount, learningStreak);
        }
    };

    const getFollowRate = () => {
        const totalCompleted = completedLessons.length + completedVideos.length + completedPlaylists.length;
        if (totalCompleted === 0) return 0;
        return Math.round((aiFollowedCount / totalCompleted) * 100);
    };

    const getLearningPoints = () => {
        const lessonPoints = completedLessons.length * 10;
        const videoPoints = completedVideos.length * 5;
        const playlistPoints = completedPlaylists.length * 25;
        const certPoints = earnedCertificates.length * 50;
        const aiBonus = aiFollowedCount * 5;
        return lessonPoints + videoPoints + playlistPoints + certPoints + aiBonus;
    };

    return (
        <LearningContext.Provider value={{
            completedLessons,
            completedVideos,
            completedPlaylists,
            earnedCertificates,
            aiFollowedCount,
            learningStreak,
            markAsCompleted,
            markVideoAsCompleted,
            markPlaylistAsCompleted,
            getFollowRate,
            getLearningPoints,
            checkCertificates
        }}>
            {children}
        </LearningContext.Provider>
    );
};

export const useLearning = () => {
    const context = useContext(LearningContext);
    if (!context) throw new Error('useLearning must be used within LearningProvider');
    return context;
};
