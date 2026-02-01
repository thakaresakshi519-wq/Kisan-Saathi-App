import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Linking,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { GovtBadge } from '../../components/GovtBadge';
import { Colors } from '../../constants/Colors';
import { useLearning } from '../../context/LearningContext';
import { useUser } from '../../context/UserContext';
import { GOVT_PLAYLISTS } from '../../data/govtPlaylists';

export default function PlaylistPlayerScreen() {
    const { playlistId: internalId } = useLocalSearchParams();
    const router = useRouter();
    const { addSustainabilityScore } = useUser();
    const { completedPlaylists, markPlaylistAsCompleted } = useLearning();

    const playlist = GOVT_PLAYLISTS.find(p => p.id === internalId);
    const [isCompleted, setIsCompleted] = useState(completedPlaylists.includes(internalId as string));
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    if (!playlist) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>Playlist not found</Text>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButtonDefault}>
                        <Text style={styles.backButtonText}>Go Back</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    const handleMarkAsCompleted = () => {
        if (!isCompleted) {
            const points = 25; // Base playlist points
            addSustainabilityScore(points);
            markPlaylistAsCompleted(playlist.id);
            setIsCompleted(true);
            Alert.alert(
                "🎖️ Mission Accomplished!",
                `You've completed a government-verified learning path. We've awarded you ${points} sustainability points and a Government Learning Badge!`,
                [{ text: "Great!" }]
            );
        }
    };

    const handleFallback = () => {
        setHasError(true);
        const url = `https://www.youtube.com/playlist?list=${playlist.playlistId}`;
        Alert.alert(
            "Playback Issue",
            "This playlist will open in the YouTube app for the best experience.",
            [
                {
                    text: "Open YouTube",
                    onPress: () => {
                        Linking.openURL(url).catch(() => {
                            Alert.alert("Error", "Could not open YouTube app.");
                        });
                    }
                },
                { text: "Cancel", style: "cancel" }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle} numberOfLines={1}>{playlist.title}</Text>
                    <Text style={styles.headerSource}>{playlist.sourceName}</Text>
                </View>
            </View>

            <View style={styles.playerContainer}>
                {!hasError ? (
                    <>
                        <WebView
                            source={{ uri: `https://www.youtube.com/embed/videoseries?list=${playlist.playlistId}&autoplay=1` }}
                            style={styles.webview}
                            javaScriptEnabled={true}
                            domStorageEnabled={true}
                            allowsFullscreenVideo={true}
                            mediaPlaybackRequiresUserAction={false}
                            onLoadStart={() => setIsLoading(true)}
                            onLoadEnd={() => setIsLoading(false)}
                            onError={() => handleFallback()}
                        />
                        {isLoading && (
                            <View style={styles.loaderOverlay}>
                                <ActivityIndicator size="large" color={Colors.primary} />
                                <Text style={styles.loaderText}>Loading Tutorial Series...</Text>
                            </View>
                        )}
                    </>
                ) : (
                    <View style={styles.fallbackContainer}>
                        <Ionicons name="logo-youtube" size={64} color="#FF0000" />
                        <Text style={styles.fallbackText}>Redirecting to YouTube...</Text>
                        <TouchableOpacity
                            style={styles.openAppButton}
                            onPress={() => Linking.openURL(`https://www.youtube.com/playlist?list=${playlist.playlistId}`)}
                        >
                            <Text style={styles.openAppButtonText}>Open in YouTube App</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            <ScrollView style={styles.content}>
                <View style={styles.infoSection}>
                    <View style={styles.badgeRow}>
                        <GovtBadge />
                        <View style={[styles.categoryBadge, { marginLeft: 8 }]}>
                            <Text style={styles.categoryText}>{playlist.category}</Text>
                        </View>
                    </View>

                    <Text style={styles.title}>{playlist.title}</Text>
                    <Text style={styles.sourceInfo}>Provided by {playlist.sourceName}</Text>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>Learning Path Overview</Text>
                    <Text style={styles.description}>{playlist.description}</Text>

                    <View style={styles.pointsCard}>
                        <View style={styles.pointsIcon}>
                            <Ionicons name="gift" size={24} color={Colors.primary} />
                        </View>
                        <View style={styles.pointsTextContainer}>
                            <Text style={styles.pointsTitle}>Completion Rewards</Text>
                            <Text style={styles.pointsDesc}>+25 Points & Govt Explorer Badge</Text>
                        </View>
                    </View>

                    {!isCompleted ? (
                        <TouchableOpacity
                            style={styles.completeButton}
                            onPress={handleMarkAsCompleted}
                        >
                            <Ionicons name="ribbon" size={24} color="#FFF" />
                            <Text style={styles.completeButtonText}>Finish Learning Path</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.completedBadge}>
                            <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
                            <Text style={styles.completedText}>Verified Completion</Text>
                        </View>
                    )}
                </View>

                <View style={styles.complianceNote}>
                    <Ionicons name="information-circle-outline" size={16} color={Colors.textLight} />
                    <Text style={styles.complianceText}>
                        This content is streamed directly from official government YouTube channels.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#000',
    },
    backButton: {
        marginRight: 16,
    },
    headerTitleContainer: {
        flex: 1,
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },
    headerSource: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 12,
        fontWeight: '500',
    },
    playerContainer: {
        width: '100%',
        aspectRatio: 16 / 9,
        backgroundColor: '#111',
        position: 'relative',
    },
    webview: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    loaderOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#111',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loaderText: {
        color: '#FFF',
        marginTop: 10,
        fontSize: 14,
    },
    fallbackContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    fallbackText: {
        color: '#FFF',
        fontSize: 16,
        marginVertical: 12,
    },
    openAppButton: {
        backgroundColor: '#FF0000',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    openAppButtonText: {
        color: '#FFF',
        fontWeight: '700',
    },
    content: {
        flex: 1,
        backgroundColor: '#F8FBF8', // Slight green tint
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        marginTop: -20,
    },
    infoSection: {
        padding: 24,
    },
    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    categoryBadge: {
        backgroundColor: Colors.primary + '15',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    categoryText: {
        fontSize: 11,
        color: Colors.primary,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 4,
    },
    sourceInfo: {
        fontSize: 14,
        color: Colors.textLight,
        fontWeight: '600',
        marginBottom: 16,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 12,
    },
    description: {
        fontSize: 15,
        color: Colors.textLight,
        lineHeight: 24,
        marginBottom: 24,
    },
    pointsCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 24,
    },
    pointsIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.primary + '10',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    pointsTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
    },
    pointsDesc: {
        fontSize: 13,
        color: Colors.textLight,
    },
    pointsTextContainer: {
        flex: 1,
    },
    completeButton: {
        backgroundColor: '#2E7D32',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
        borderRadius: 16,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    completeButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
        marginLeft: 10,
    },
    completedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.success + '10',
        padding: 18,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.success,
    },
    completedText: {
        color: Colors.success,
        fontSize: 18,
        fontWeight: '700',
        marginLeft: 10,
    },
    complianceNote: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 24,
        paddingTop: 0,
        opacity: 0.6,
    },
    complianceText: {
        fontSize: 12,
        color: Colors.textLight,
        marginLeft: 8,
        flex: 1,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    errorText: {
        color: '#FFF',
        fontSize: 18,
        marginBottom: 20,
    },
    backButtonDefault: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    backButtonText: {
        color: '#FFF',
        fontWeight: '700',
    },
});
