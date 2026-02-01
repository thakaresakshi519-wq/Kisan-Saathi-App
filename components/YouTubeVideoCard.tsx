import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { Card } from './Card';

interface YouTubeVideoCardProps {
    title: string;
    description: string;
    duration: string;
    category: string;
    thumbnail: string;
    isAIRecommended?: boolean;
    onPress: () => void;
}

export const YouTubeVideoCard: React.FC<YouTubeVideoCardProps> = ({
    title,
    description,
    duration,
    category,
    thumbnail,
    isAIRecommended,
    onPress
}) => {
    return (
        <Card style={styles.card} onPress={onPress}>
            <ImageBackground
                source={{ uri: thumbnail }}
                style={styles.thumbnail}
                imageStyle={{ borderRadius: 12 }}
            >
                <View style={styles.overlay}>
                    <View style={styles.playButton}>
                        <Ionicons name="play" size={24} color="#FFF" />
                    </View>
                    <View style={styles.durationBadge}>
                        <Text style={styles.durationText}>{duration}</Text>
                    </View>
                </View>
                {isAIRecommended && (
                    <View style={styles.aiBadge}>
                        <Ionicons name="sparkles" size={12} color="#FFF" />
                        <Text style={styles.aiText}>AI PICK</Text>
                    </View>
                )}
            </ImageBackground>

            <View style={styles.content}>
                <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>{category}</Text>
                </View>
                <Text style={styles.title} numberOfLines={2}>{title}</Text>
                <Text style={styles.description} numberOfLines={2}>{description}</Text>
            </View>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        padding: 0,
        marginBottom: 16,
        overflow: 'hidden',
    },
    thumbnail: {
        width: '100%',
        height: 180,
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    playButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    durationBadge: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        backgroundColor: 'rgba(0,0,0,0.8)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    durationText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '600',
    },
    aiBadge: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: '#8E44AD',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    aiText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: '900',
        marginLeft: 4,
    },
    content: {
        padding: 16,
    },
    categoryBadge: {
        backgroundColor: Colors.accent + '33',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    categoryText: {
        fontSize: 11,
        color: Colors.primary,
        fontWeight: '700',
        textTransform: 'uppercase',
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
    },
});
