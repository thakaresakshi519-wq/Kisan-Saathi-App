import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { PostCard } from '../components/PostCard';
import { Colors } from '../constants/Colors';
import { useCommunity } from '../context/CommunityContext';

export default function CommunityScreen() {
    const router = useRouter();
    const { posts, likePost } = useCommunity();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader
                title="Community"
                rightAction={
                    <TouchableOpacity style={styles.postButton}>
                        <Ionicons name="create-outline" size={24} color={Colors.primary} />
                    </TouchableOpacity>
                }
            />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.banner}>
                    <Text style={styles.bannerTitle}>Connect with Farmers</Text>
                    <Text style={styles.bannerSubtitle}>Share experiences and grow together</Text>
                </View>

                {posts.map(post => (
                    <PostCard
                        key={post.id}
                        userName={post.userName}
                        location={post.location}
                        text={post.text}
                        likes={post.likes}
                        commentCount={post.comments.length}
                        time={post.time}
                        onLike={() => likePost(post.id)}
                        onComment={() => router.push(`/community/${post.id}` as any)}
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
    scrollContent: {
        padding: 20,
        paddingBottom: 100,
    },
    postButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.accent + '33',
        justifyContent: 'center',
        alignItems: 'center',
    },
    banner: {
        marginBottom: 24,
    },
    bannerTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 4,
    },
    bannerSubtitle: {
        fontSize: 14,
        color: Colors.textLight,
    },
});
