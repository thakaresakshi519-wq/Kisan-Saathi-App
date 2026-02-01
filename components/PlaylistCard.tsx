import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { Card } from './Card';
import { GovtBadge } from './GovtBadge';

interface PlaylistCardProps {
    title: string;
    description: string;
    sourceName: string;
    category: string;
    thumbnail: string;
    onPress: () => void;
}

export const PlaylistCard: React.FC<PlaylistCardProps> = ({
    title,
    description,
    sourceName,
    category,
    thumbnail,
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
                    <View style={styles.playlistIcon}>
                        <Ionicons name="list" size={24} color="#FFF" />
                        <Text style={styles.playlistText}>PLAYLIST</Text>
                    </View>
                </View>
                <View style={styles.badgeContainer}>
                    <GovtBadge />
                </View>
            </ImageBackground>

            <View style={styles.content}>
                <View style={styles.headerRow}>
                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>{category}</Text>
                    </View>
                    <Text style={styles.sourceText}>{sourceName}</Text>
                </View>
                <Text style={styles.title} numberOfLines={2}>{title}</Text>
                <Text style={styles.description} numberOfLines={2}>{description}</Text>
            </View>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        width: 280,
        padding: 0,
        marginRight: 16,
        overflow: 'hidden',
        backgroundColor: '#FFF',
    },
    thumbnail: {
        width: '100%',
        height: 150,
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    playlistIcon: {
        alignItems: 'center',
    },
    playlistText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: '900',
        marginTop: 4,
    },
    badgeContainer: {
        position: 'absolute',
        top: 10,
        left: 10,
    },
    content: {
        padding: 12,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    categoryBadge: {
        backgroundColor: Colors.primary + '15',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    categoryText: {
        fontSize: 10,
        color: Colors.primary,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    sourceText: {
        fontSize: 10,
        color: Colors.textLight,
        fontWeight: '600',
    },
    title: {
        fontSize: 15,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 4,
        lineHeight: 20,
    },
    description: {
        fontSize: 12,
        color: Colors.textLight,
        lineHeight: 16,
    },
});
