import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAIRecommendations } from '../ai/chatService';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { LessonCard } from '../components/LessonCard';
import { PlaylistCard } from '../components/PlaylistCard';
import { RecommendationCard } from '../components/RecommendationCard';
import { YouTubeVideoCard } from '../components/YouTubeVideoCard';
import { Colors } from '../constants/Colors';
import { useFarm } from '../context/FarmContext';
import { useLearning } from '../context/LearningContext';
import { useUser } from '../context/UserContext';
import { GOVT_PLAYLISTS } from '../data/govtPlaylists';
import { LESSONS } from '../data/lessons';
import { YOUTUBE_VIDEOS } from '../data/youtubeVideos';

export default function LearnScreen() {
    const router = useRouter();
    const { completedLessons, completedVideos, completedPlaylists } = useLearning();
    const { farmData } = useFarm();
    const { profile, sustainabilityScore } = useUser();

    const [activeCategory, setActiveCategory] = useState('All');
    const [aiRecs, setAiRecs] = useState<any[]>([]);
    const [isLoadingRecs, setIsLoadingRecs] = useState(true);

    useEffect(() => {
        fetchAIRecommendations();
    }, [completedLessons]); // Refresh when lessons change

    const fetchAIRecommendations = async () => {
        setIsLoadingRecs(true);
        const context = {
            profile,
            farmData,
            sustainabilityScore,
            completedLessons
        };

        try {
            const recs = await getAIRecommendations(context, LESSONS);
            if (recs) {
                // Match AI recs titles back to LESSON data
                const enrichedRecs = recs.map((rec: any) => {
                    const originalLesson = LESSONS.find(l =>
                        l.title.toLowerCase().includes(rec.title.toLowerCase()) ||
                        rec.title.toLowerCase().includes(l.title.toLowerCase())
                    );
                    return {
                        ...rec,
                        lessonId: originalLesson?.id || '1',
                        lesson: originalLesson || LESSONS[0]
                    };
                });
                setAiRecs(enrichedRecs);
            }
        } catch (error) {
            console.error('Failed to fetch AI recs', error);
        } finally {
            setIsLoadingRecs(false);
        }
    };

    const categories = ['All', 'Sustainable Farming', 'Organic Farming', 'Water Management', 'Crop Rotation', 'Technology'];

    const filteredLessons = activeCategory === 'All'
        ? LESSONS
        : LESSONS.filter(l => l.category === activeCategory);

    const filteredVideos = activeCategory === 'All'
        ? YOUTUBE_VIDEOS
        : YOUTUBE_VIDEOS.filter(v => v.category === activeCategory);

    const filteredGovtPlaylists = activeCategory === 'All'
        ? GOVT_PLAYLISTS
        : GOVT_PLAYLISTS.filter(p => p.category === activeCategory || (activeCategory === 'Sustainable Farming' && p.category === 'Soil'));

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="Learning Hub" />

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer} contentContainerStyle={styles.categoriesContent}>
                {categories.map(cat => (
                    <TouchableOpacity
                        key={cat}
                        style={[styles.categoryTab, activeCategory === cat && styles.activeTab]}
                        onPress={() => setActiveCategory(cat)}
                    >
                        <Text style={[styles.categoryTabText, activeCategory === cat && styles.activeTabText]}>{cat}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                <TouchableOpacity
                    style={styles.analyticsButton}
                    onPress={() => router.push('/learn/analytics')}
                >
                    <View style={styles.analyticsIconBox}>
                        <Ionicons name="stats-chart" size={18} color={Colors.primary} />
                    </View>
                    <Text style={styles.analyticsButtonText}>Your Learning Analytics & Reports</Text>
                    <Ionicons name="chevron-forward" size={18} color={Colors.textLight} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.analyticsButton, { marginTop: -16 }]}
                    onPress={() => router.push('/learn/certificates')}
                >
                    <View style={[styles.analyticsIconBox, { backgroundColor: '#FFD70015' }]}>
                        <Ionicons name="medal" size={18} color="#B8860B" />
                    </View>
                    <Text style={styles.analyticsButtonText}>My Earned Certificates 🏆</Text>
                    <Ionicons name="chevron-forward" size={18} color={Colors.textLight} />
                </TouchableOpacity>

                {/* Government-Verified Learning Section */}
                <View style={styles.govtSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Government-Verified Learning 🏛️</Text>
                        <Text style={styles.sectionSubtitle}>Trusted paths from ICAR, FAO, and Agriculture Ministry</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.playlistScroll}>
                        {filteredGovtPlaylists.map(playlist => (
                            <PlaylistCard
                                key={playlist.id}
                                title={playlist.title}
                                description={playlist.description}
                                sourceName={playlist.sourceName}
                                category={playlist.category}
                                thumbnail={playlist.thumbnail}
                                onPress={() => router.push({
                                    pathname: "/learn/playlist",
                                    params: { playlistId: playlist.id }
                                } as any)}
                            />
                        ))}
                    </ScrollView>
                </View>

                {/* AI Recommendations Section */}
                <View style={styles.aiSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>AI Recommended for You 🤖</Text>
                        <Text style={styles.sectionSubtitle}>Personalized using real-time ChatGPT analysis</Text>
                    </View>

                    {isLoadingRecs ? (
                        <View style={styles.loaderContainer}>
                            <ActivityIndicator size="small" color={Colors.primary} />
                            <Text style={styles.loaderText}>AI is analyzing your progress...</Text>
                        </View>
                    ) : (
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.aiScrollContent}>
                            {aiRecs.map((rec, index) => (
                                <RecommendationCard
                                    key={index}
                                    title={rec.title}
                                    reason={rec.reason}
                                    priority="High"
                                    impactScore={rec.impact || 85}
                                    onPress={() => router.push(`/learn/${rec.lessonId}` as any)}
                                />
                            ))}
                        </ScrollView>
                    )}
                </View>

                {/* Progress Tracking */}
                <View style={styles.statsCard}>
                    <Text style={styles.statsTitle}>Your Progress</Text>
                    <Text style={styles.statsValue}>{completedLessons.length + completedVideos.length + completedPlaylists.length} / {LESSONS.length + YOUTUBE_VIDEOS.length + GOVT_PLAYLISTS.length} Total Completed</Text>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: `${((completedLessons.length + completedVideos.length + completedPlaylists.length) / (LESSONS.length + YOUTUBE_VIDEOS.length + GOVT_PLAYLISTS.length)) * 100}%` }]} />
                    </View>
                </View>

                {/* Video Learning Section */}
                {filteredVideos.length > 0 && (
                    <View style={styles.videoSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Farming Tutorials 📽️</Text>
                            <Text style={styles.sectionSubtitle}>Watch and learn from agricultural experts</Text>
                        </View>
                        {filteredVideos.map(video => (
                            <YouTubeVideoCard
                                key={video.id}
                                title={video.title}
                                description={video.description}
                                duration={video.duration}
                                category={video.category}
                                thumbnail={video.thumbnail}
                                isAIRecommended={video.isAIRecommended}
                                onPress={() => router.push({
                                    pathname: "/learn/video",
                                    params: { videoId: video.id }
                                } as any)}
                            />
                        ))}
                    </View>
                )}

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Reading Lessons 📖</Text>
                </View>

                {filteredLessons.map(lesson => (
                    <LessonCard
                        key={lesson.id}
                        title={lesson.title}
                        description={lesson.description}
                        readTime={lesson.readTime}
                        category={lesson.category}
                        isCompleted={completedLessons.includes(lesson.id)}
                        onPress={() => router.push(`/learn/${lesson.id}` as any)}
                    />
                ))}
            </ScrollView>
            <BottomNav />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    categoriesContainer: {
        maxHeight: 60,
        backgroundColor: Colors.background,
    },
    categoriesContent: {
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    categoryTab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: Colors.surface,
        marginRight: 10,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    activeTab: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    categoryTabText: {
        fontSize: 14,
        color: Colors.textLight,
        fontWeight: '600',
    },
    activeTabText: {
        color: '#FFF',
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 100,
    },
    aiSection: {
        marginBottom: 24,
    },
    aiScrollContent: {
        paddingRight: 20,
    },
    sectionHeader: {
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text,
    },
    sectionSubtitle: {
        fontSize: 13,
        color: Colors.textLight,
        marginTop: 2,
    },
    loaderContainer: {
        padding: 24,
        alignItems: 'center',
        backgroundColor: Colors.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.border,
        borderStyle: 'dashed',
    },
    loaderText: {
        marginTop: 10,
        fontSize: 13,
        color: Colors.textLight,
    },
    statsCard: {
        backgroundColor: Colors.primary,
        padding: 20,
        borderRadius: 20,
        marginBottom: 24,
    },
    statsTitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        marginBottom: 4,
    },
    statsValue: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
    },
    progressBar: {
        height: 6,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 3,
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.secondary,
        borderRadius: 3,
    },
    videoSection: {
        marginBottom: 24,
    },
    govtSection: {
        marginBottom: 32,
        backgroundColor: '#FFF',
        padding: 20,
        marginHorizontal: -20,
        borderBottomWidth: 1,
        borderTopWidth: 1,
        borderColor: Colors.border,
    },
    playlistScroll: {
        marginTop: 16,
        marginHorizontal: -20,
        paddingHorizontal: 20,
    },
    analyticsButton: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    analyticsIconBox: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: Colors.primary + '10',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    analyticsButtonText: {
        flex: 1,
        fontSize: 14,
        fontWeight: '700',
        color: Colors.text,
    },
});
