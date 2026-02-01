import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnalyticsCard } from '../../components/AnalyticsCard';
import { AppHeader } from '../../components/AppHeader';
import { ProgressBar } from '../../components/ProgressBar';
import { StatBox } from '../../components/StatBox';
import { Colors } from '../../constants/Colors';
import { useLearning } from '../../context/LearningContext';
import { GOVT_PLAYLISTS } from '../../data/govtPlaylists';
import { CATEGORY_PROGRESS, WEEKLY_ACTIVITY } from '../../data/learningStats';
import { LESSONS } from '../../data/lessons';
import { YOUTUBE_VIDEOS } from '../../data/youtubeVideos';

import { CERTIFICATES } from '../../data/certificates';

export default function LearningAnalyticsScreen() {
    const router = useRouter();
    const {
        completedLessons,
        completedVideos,
        completedPlaylists,
        earnedCertificates,
        aiFollowedCount,
        learningStreak,
        getLearningPoints
    } = useLearning();

    const totalContent = LESSONS.length + YOUTUBE_VIDEOS.length + GOVT_PLAYLISTS.length;
    const completedContent = completedLessons.length + completedVideos.length + completedPlaylists.length;
    const progressPercent = totalContent > 0 ? (completedContent / totalContent) * 100 : 0;

    const learningPoints = getLearningPoints();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="Learning Analytics" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* 1. Overall Progress */}
                <View style={styles.section}>
                    <View style={styles.progressCard}>
                        <Text style={styles.progressTitle}>Overall Learning Progress</Text>
                        <Text style={styles.progressSubtitle}>
                            You have completed {Math.round(progressPercent)}% of your learning goals
                        </Text>
                        <ProgressBar
                            progress={progressPercent}
                            color="#FFF"
                            height={12}
                            showLabel={false}
                        />
                        <View style={styles.progressStats}>
                            <Text style={styles.progressStatText}>{completedContent} Completed</Text>
                            <Text style={styles.progressStatText}>{totalContent} Total</Text>
                        </View>
                    </View>
                </View>

                {/* 2. Key Stats Grid */}
                <View style={styles.statsGrid}>
                    <StatBox
                        label="Lessons"
                        value={completedLessons.length}
                        icon="book"
                        color={Colors.primary}
                    />
                    <View style={{ width: 8 }} />
                    <StatBox
                        label="Videos"
                        value={completedVideos.length}
                        icon="videocam"
                        color="#FF9800"
                    />
                    <View style={{ width: 8 }} />
                    <StatBox
                        label="Certs"
                        value={earnedCertificates.length}
                        icon="medal"
                        color="#FFD700"
                    />
                </View>

                {/* 3. Sustainability Impact & AI Content */}
                <View style={[styles.section, { marginTop: 24 }]}>
                    <AnalyticsCard
                        title="Certificates Earned"
                        value={`${earnedCertificates.length}/${CERTIFICATES.length}`}
                        subtitle="Recognition for your skills"
                        icon="ribbon"
                        color="#FFD700"
                    />
                    <AnalyticsCard
                        title="Sustainability Impact"
                        value={`+${learningPoints}`}
                        subtitle="Points earned from learning activities"
                        icon="leaf"
                        color="#4CAF50"
                    />
                    <AnalyticsCard
                        title="AI Content Mastered"
                        value={aiFollowedCount}
                        subtitle="Personalized recommendations followed"
                        icon="sparkles"
                        color="#8E44AD"
                    />
                    <AnalyticsCard
                        title="Learning Streak"
                        value={`${learningStreak} Days`}
                        subtitle="Continuous learning journey"
                        icon="flame"
                        color="#FF5722"
                    />
                </View>

                {/* 4. Weekly Learning Summary (Custom Bar Chart Style) */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Weekly Activity</Text>
                    <View style={styles.chartContainer}>
                        {WEEKLY_ACTIVITY.map((item, index) => {
                            const maxVal = 7; // Max potential combined per day
                            const total = item.lessons + item.videos;
                            const height = (total / maxVal) * 100;
                            return (
                                <View key={index} style={styles.chartBarWrapper}>
                                    <View style={styles.chartBarTrack}>
                                        <View style={[styles.chartBarFill, { height: `${height}%` }]}>
                                            <View style={[styles.chartBarPart, { height: `${(item.lessons / total) * 100}%`, backgroundColor: Colors.primary }]} />
                                            <View style={[styles.chartBarPart, { height: `${(item.videos / total) * 100}%`, backgroundColor: '#FF9800' }]} />
                                        </View>
                                    </View>
                                    <Text style={styles.chartLabel}>{item.day}</Text>
                                </View>
                            );
                        })}
                    </View>
                    <View style={styles.legend}>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: Colors.primary }]} />
                            <Text style={styles.legendText}>Lessons</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: '#FF9800' }]} />
                            <Text style={styles.legendText}>Videos</Text>
                        </View>
                    </View>
                </View>

                {/* 5. Category-Wise Progress */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Topic Breakdown</Text>
                    <View style={styles.categoryList}>
                        {CATEGORY_PROGRESS.map((item, index) => (
                            <ProgressBar
                                key={index}
                                label={item.category}
                                progress={(item.completed / item.total) * 100}
                                color={item.color}
                            />
                        ))}
                    </View>
                </View>

                {/* Gamification Highlight */}
                <View style={styles.championCard}>
                    <View style={styles.championIcon}>
                        <Ionicons name="trophy" size={32} color="#FFD700" />
                    </View>
                    <View style={styles.championContent}>
                        <Text style={styles.championTitle}>Learning Champion 🏆</Text>
                        <Text style={styles.championDesc}>You are in the top 10% of farmers in your region. Keep learning to maintain your status!</Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 16,
    },
    progressCard: {
        backgroundColor: Colors.primary,
        borderRadius: 24,
        padding: 24,
        elevation: 4,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    progressTitle: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '800',
        marginBottom: 4,
    },
    progressSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        marginBottom: 20,
    },
    progressStats: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    progressStatText: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 12,
        fontWeight: '600',
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    chartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 150,
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    chartBarWrapper: {
        alignItems: 'center',
        height: '100%',
    },
    chartBarTrack: {
        width: 12,
        height: '85%',
        backgroundColor: Colors.border + '50',
        borderRadius: 6,
        justifyContent: 'flex-end',
        overflow: 'hidden',
    },
    chartBarFill: {
        width: '100%',
        borderRadius: 6,
        overflow: 'hidden',
    },
    chartBarPart: {
        width: '100%',
    },
    chartLabel: {
        fontSize: 10,
        color: Colors.textLight,
        marginTop: 8,
        fontWeight: '600',
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 12,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 12,
    },
    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    legendText: {
        fontSize: 12,
        color: Colors.textLight,
        fontWeight: '500',
    },
    categoryList: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    championCard: {
        flexDirection: 'row',
        backgroundColor: '#FFF17630',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#FFD70050',
        marginTop: 12,
        alignItems: 'center',
    },
    championIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#FFD70015',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    championContent: {
        flex: 1,
    },
    championTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 4,
    },
    championDesc: {
        fontSize: 12,
        color: '#B8860B',
        lineHeight: 18,
    },
});
