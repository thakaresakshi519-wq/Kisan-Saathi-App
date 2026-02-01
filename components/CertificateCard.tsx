import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { Card } from './Card';
import { VerifiedBadge } from './VerifiedBadge';

interface CertificateCardProps {
    title: string;
    issuer: string;
    isEarned: boolean;
    isVerified: boolean;
    color: string;
    onPress: () => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
    title,
    issuer,
    isEarned,
    isVerified,
    color,
    onPress
}) => {
    // Combine styles here to avoid issues with custom Card component props
    const cardStyle = [
        styles.card,
        !isEarned && styles.lockedCard
    ];

    return (
        <Card
            style={cardStyle}
            onPress={isEarned ? onPress : undefined}
        >
            <View style={[styles.accent, { backgroundColor: isEarned ? color : '#CCC' }]} />
            <View style={styles.content}>
                <View style={styles.header}>
                    <Ionicons
                        name={isEarned ? "ribbon" : "lock-closed"}
                        size={24}
                        color={isEarned ? color : '#999'}
                    />
                    {isVerified && isEarned && <VerifiedBadge label="Govt Verified" />}
                </View>
                <Text style={[styles.title, !isEarned && styles.lockedText]}>{title}</Text>
                <Text style={styles.issuer}>{issuer}</Text>

                {!isEarned && (
                    <View style={styles.lockedBadge}>
                        <Text style={styles.lockedBadgeText}>LEARN TO UNLOCK</Text>
                    </View>
                )}
            </View>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        padding: 0,
        marginBottom: 16,
        flexDirection: 'row',
        overflow: 'hidden',
        backgroundColor: '#FFF',
    },
    lockedCard: {
        opacity: 0.7,
        backgroundColor: '#F5F5F5',
    },
    accent: {
        width: 6,
    },
    content: {
        flex: 1,
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 4,
    },
    lockedText: {
        color: Colors.textLight,
    },
    issuer: {
        fontSize: 12,
        color: Colors.textLight,
        fontWeight: '600',
    },
    lockedBadge: {
        marginTop: 12,
        backgroundColor: '#E0E0E0',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        alignSelf: 'flex-start',
    },
    lockedBadgeText: {
        fontSize: 9,
        fontWeight: '900',
        color: '#757575',
    },
});
