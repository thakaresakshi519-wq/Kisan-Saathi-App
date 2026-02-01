import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { Card } from './Card';

interface RecommendationCardProps {
    title: string;
    reason: string;
    priority: 'High' | 'Medium' | 'Low';
    impactScore: number;
    onPress: () => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
    title,
    reason,
    priority,
    impactScore,
    onPress,
}) => {
    const getPriorityColor = () => {
        switch (priority) {
            case 'High': return Colors.error;
            case 'Medium': return Colors.warning;
            case 'Low': return Colors.primary;
            default: return Colors.textLight;
        }
    };

    return (
        <Card style={styles.card} onPress={onPress}>
            <View style={styles.header}>
                <View style={styles.iconContainer}>
                    <Ionicons name="sparkles" size={20} color={Colors.primary} />
                </View>
                <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor() + '15' }]}>
                    <Text style={[styles.priorityText, { color: getPriorityColor() }]}>{priority} Priority</Text>
                </View>
            </View>

            <Text style={styles.title}>{title}</Text>
            <Text style={styles.reason}>{reason}</Text>

            <View style={styles.footer}>
                <View style={styles.impactContainer}>
                    <Text style={styles.impactLabel}>Est. Impact</Text>
                    <View style={styles.impactBar}>
                        <View style={[styles.impactFill, { width: `${impactScore}%` }]} />
                    </View>
                </View>
                <Text style={styles.actionText}>Start Learning →</Text>
            </View>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        padding: 16,
        width: 280,
        marginRight: 16,
        borderWidth: 1,
        borderColor: Colors.primary + '33',
        backgroundColor: '#F7FCF5',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.accent + '20',
        justifyContent: 'center',
        alignItems: 'center',
    },
    priorityBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    priorityText: {
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 16,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 6,
    },
    reason: {
        fontSize: 13,
        color: Colors.textLight,
        lineHeight: 18,
        marginBottom: 16,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    impactContainer: {
        flex: 1,
        marginRight: 10,
    },
    impactLabel: {
        fontSize: 10,
        color: Colors.textLight,
        marginBottom: 4,
    },
    impactBar: {
        height: 4,
        backgroundColor: Colors.border,
        borderRadius: 2,
        width: '100%',
    },
    impactFill: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 2,
    },
    actionText: {
        fontSize: 12,
        color: Colors.primary,
        fontWeight: '700',
    },
});
