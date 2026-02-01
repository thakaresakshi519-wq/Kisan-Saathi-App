import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getRecommendedLessons } from '../../ai/recommendationEngine';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { Colors } from '../../constants/Colors';
import { useFarm } from '../../context/FarmContext';
import { useLearning } from '../../context/LearningContext';
import { useUser } from '../../context/UserContext';
import { LESSONS } from '../../data/lessons';

export default function LessonDetailScreen() {
    const { lessonId } = useLocalSearchParams();
    const router = useRouter();
    const { completedLessons, markAsCompleted } = useLearning();
    const { addSustainabilityScore } = useUser();
    const { farmData } = useFarm();
    const [scrollProgress, setScrollProgress] = useState(0);

    const lesson = LESSONS.find(l => l.id === lessonId);
    const isCompleted = completedLessons.includes(lessonId as string);

    const isRecommended = useMemo(() => {
        if (!lesson) return false;
        const recommendations = getRecommendedLessons(farmData, LESSONS, completedLessons);
        return recommendations.some(r => r.lessonId === lesson.id);
    }, [lesson, farmData, completedLessons]);

    if (!lesson) return null;

    const handleComplete = () => {
        if (!isCompleted) {
            markAsCompleted(lesson.id, isRecommended);
            // AI Recommended lessons give +15, others +10
            addSustainabilityScore(isRecommended ? 15 : 10);
            router.back();
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="Lesson" showBack />

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <View style={[styles.progressFill, { width: `${scrollProgress * 100}%` }]} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                onScroll={(event) => {
                    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
                    const progress = contentOffset.y / (contentSize.height - layoutMeasurement.height);
                    setScrollProgress(Math.min(1, Math.max(0, progress)));
                }}
                scrollEventThrottle={16}
            >
                <Text style={styles.category}>{lesson.category}</Text>

                {isRecommended && (
                    <View style={styles.aiBadge}>
                        <Ionicons name="sparkles" size={14} color="#E65100" />
                        <Text style={styles.aiBadgeText}>AI RECOMMENDED</Text>
                    </View>
                )}

                <Text style={styles.title}>{lesson.title}</Text>

                <View style={styles.metaInfo}>
                    <View style={styles.metaItem}>
                        <Ionicons name="time-outline" size={16} color={Colors.textLight} />
                        <Text style={styles.metaText}>{lesson.readTime} read</Text>
                    </View>
                    <View style={styles.metaItem}>
                        <Ionicons name="ribbon-outline" size={16} color={isRecommended ? Colors.warning : Colors.primary} />
                        <Text style={[styles.metaText, isRecommended && { color: Colors.warning }]}>
                            +{isRecommended ? 15 : 10} Points
                        </Text>
                    </View>
                </View>

                <Text style={styles.content}>{lesson.content}</Text>
                <Text style={styles.content}>
                    This lesson is specifically selected to help you transition towards more sustainable and profitable farming practices.
                    By implementing these techniques, you can improve long-term soil health and resource efficiency.
                    {"\n\n"}
                    Farmers who follow these guidelines often see a noticeable improvement in crop resilience against local weather fluctuations.
                </Text>

                <View style={styles.footer}>
                    <PrimaryButton
                        title={isCompleted ? "Completed" : "Mark as Completed"}
                        onPress={handleComplete}
                        style={[styles.button, isCompleted ? styles.completedButton : {}]}
                        icon={isCompleted ? <Ionicons name="checkmark-done" size={20} color="#FFF" style={{ marginLeft: 8 }} /> : undefined}
                        disabled={isCompleted}
                    />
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
    progressContainer: {
        height: 4,
        backgroundColor: Colors.border,
        width: '100%',
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.primary,
    },
    scrollContent: {
        padding: 24,
    },
    category: {
        fontSize: 14,
        color: Colors.primary,
        fontWeight: '700',
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    aiBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF3E0',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        alignSelf: 'flex-start',
        marginBottom: 12,
    },
    aiBadgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#E65100',
        marginLeft: 4,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.text,
        lineHeight: 36,
        marginBottom: 16,
    },
    metaInfo: {
        flexDirection: 'row',
        marginBottom: 24,
        gap: 16,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    metaText: {
        fontSize: 12,
        color: Colors.textLight,
        marginLeft: 6,
        fontWeight: '600',
    },
    content: {
        fontSize: 16,
        color: Colors.text,
        lineHeight: 26,
        marginBottom: 20,
    },
    footer: {
        marginTop: 40,
        marginBottom: 40,
    },
    button: {
        width: '100%',
    },
    completedButton: {
        backgroundColor: Colors.success,
    },
});
