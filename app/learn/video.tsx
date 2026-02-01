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
import { Colors } from '../../constants/Colors';
import { useLearning } from '../../context/LearningContext';
import { useUser } from '../../context/UserContext';
import { YOUTUBE_VIDEOS } from '../../data/youtubeVideos';

export default function VideoPlayerScreen() {
    const { videoId } = useLocalSearchParams();
    const router = useRouter();
    const { addSustainabilityScore } = useUser();
    const { completedVideos, markVideoAsCompleted } = useLearning();

    const video = YOUTUBE_VIDEOS.find(v => v.id === videoId);
    const [isWatched, setIsWatched] = useState(completedVideos.includes(videoId as string));
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    if (!video) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>Video not found</Text>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButtonDefault}>
                        <Text style={styles.backButtonText}>Go Back</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    const handleMarkAsWatched = () => {
        if (!isWatched) {
            const points = video.isAIRecommended ? 10 : 5;
            addSustainabilityScore(points);
            markVideoAsCompleted(video.id, !!video.isAIRecommended);
            setIsWatched(true);
            Alert.alert("Success", `Great job! You earned ${points} sustainability points!`);
        }
    };

    const handleFallback = () => {
        setHasError(true);
        const url = `https://www.youtube.com/watch?v=${video.youtubeVideoId}`;

        Alert.alert(
            "Playback Issue",
            "This video will open in the YouTube app for a better experience.",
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

            {/* Header with Title Above Player */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle} numberOfLines={1}>{video.title}</Text>
            </View>

            <View style={styles.playerContainer}>
                {!hasError ? (
                    <>
                        <WebView
                            source={{ uri: `https://www.youtube.com/embed/${video.youtubeVideoId}?rel=0&autoplay=1&showinfo=0&controls=1` }}
                            style={styles.webview}
                            javaScriptEnabled={true}
                            domStorageEnabled={true}
                            allowsFullscreenVideo={true}
                            mediaPlaybackRequiresUserAction={false}
                            onLoadStart={() => setIsLoading(true)}
                            onLoadEnd={() => setIsLoading(false)}
                            onError={() => handleFallback()}
                        // Detecting "Video Unavailable" inside WebView is tricky, 
                        // but onError catches network/load failures.
                        // YouTube's internal errors don't always trigger onError.
                        />
                        {isLoading && (
                            <View style={styles.loaderOverlay}>
                                <ActivityIndicator size="large" color={Colors.primary} />
                                <Text style={styles.loaderText}>Loading Video...</Text>
                            </View>
                        )}
                    </>
                ) : (
                    <View style={styles.fallbackContainer}>
                        <Ionicons name="logo-youtube" size={64} color="#FF0000" />
                        <Text style={styles.fallbackText}>Redirecting to YouTube...</Text>
                        <TouchableOpacity
                            style={styles.openAppButton}
                            onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${video.youtubeVideoId}`)}
                        >
                            <Text style={styles.openAppButtonText}>Open in YouTube App</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            <ScrollView style={styles.content}>
                <View style={styles.infoSection}>
                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>{video.category}</Text>
                    </View>
                    <Text style={styles.title}>{video.title}</Text>
                    <Text style={styles.duration}>Duration: {video.duration}</Text>

                    <View style={styles.divider} />

                    <Text style={styles.descriptionTitle}>Description</Text>
                    <Text style={styles.description}>{video.description}</Text>

                    {!isWatched ? (
                        <TouchableOpacity
                            style={styles.watchedButton}
                            onPress={handleMarkAsWatched}
                        >
                            <Ionicons name="checkmark-done-circle" size={24} color="#FFF" />
                            <Text style={styles.watchedButtonText}>Mark as Watched (+{video.isAIRecommended ? 10 : 5} Points)</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.completedBadge}>
                            <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
                            <Text style={styles.completedText}>Completed</Text>
                        </View>
                    )}
                </View>

                {video.isAIRecommended && (
                    <View style={styles.aiNote}>
                        <Ionicons name="sparkles" size={20} color="#8E44AD" />
                        <Text style={styles.aiNoteText}>
                            Recommended based on your farm's context. Watch to earn extra points.
                        </Text>
                    </View>
                )}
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
    headerTitle: {
        flex: 1,
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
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
        backgroundColor: Colors.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        marginTop: -20,
    },
    infoSection: {
        padding: 24,
    },
    categoryBadge: {
        backgroundColor: Colors.accent + '33',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginBottom: 12,
    },
    categoryText: {
        fontSize: 12,
        color: Colors.primary,
        fontWeight: '700',
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 8,
    },
    duration: {
        fontSize: 14,
        color: Colors.textLight,
        marginBottom: 16,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 16,
    },
    descriptionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 8,
    },
    description: {
        fontSize: 15,
        color: Colors.textLight,
        lineHeight: 24,
        marginBottom: 24,
    },
    watchedButton: {
        backgroundColor: Colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    watchedButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
        marginLeft: 8,
    },
    completedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.success + '20',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.success,
    },
    completedText: {
        color: Colors.success,
        fontSize: 16,
        fontWeight: '700',
        marginLeft: 8,
    },
    aiNote: {
        margin: 24,
        marginTop: 0,
        backgroundColor: '#8E44AD10',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#8E44AD33',
        flexDirection: 'row',
        alignItems: 'center',
    },
    aiNoteText: {
        flex: 1,
        color: '#8E44AD',
        fontSize: 13,
        fontWeight: '500',
        marginLeft: 12,
        lineHeight: 18,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        color: Colors.text,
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
