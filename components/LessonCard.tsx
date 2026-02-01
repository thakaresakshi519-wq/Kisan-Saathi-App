import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { Card } from './Card';

interface LessonCardProps {
    title: string;
    description: string;
    readTime: string;
    category: string;
    isCompleted?: boolean;
    onPress: () => void;
}

export const LessonCard: React.FC<LessonCardProps> = ({
    title,
    description,
    readTime,
    category,
    isCompleted,
    onPress
}) => {
    return (
        <Card style={styles.card} onPress={onPress}>
            <View style={styles.header}>
                <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>{category}</Text>
                </View>
                {isCompleted && (
                    <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
                )}
            </View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description} numberOfLines={2}>{description}</Text>
            <View style={styles.footer}>
                <View style={styles.timeInfo}>
                    <Ionicons name="time-outline" size={16} color={Colors.textLight} />
                    <Text style={styles.timeText}>{readTime}</Text>
                </View>
                <Text style={styles.learnMore}>Read Lesson →</Text>
            </View>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        padding: 16,
        marginBottom: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    categoryBadge: {
        backgroundColor: Colors.accent + '33',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    categoryText: {
        fontSize: 12,
        color: Colors.primary,
        fontWeight: '700',
    },
    title: {
        fontSize: 18,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 6,
    },
    description: {
        fontSize: 14,
        color: Colors.textLight,
        lineHeight: 20,
        marginBottom: 12,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    timeInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    timeText: {
        fontSize: 12,
        color: Colors.textLight,
        marginLeft: 4,
    },
    learnMore: {
        fontSize: 14,
        color: Colors.primary,
        fontWeight: '700',
    },
});
