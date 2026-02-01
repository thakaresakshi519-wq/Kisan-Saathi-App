import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../components/AppHeader';
import { PostCard } from '../../components/PostCard';
import { Colors } from '../../constants/Colors';
import { useCommunity } from '../../context/CommunityContext';
import { useUser } from '../../context/UserContext';

export default function PostDetailScreen() {
    const { postId } = useLocalSearchParams();
    const { posts, addComment, likePost } = useCommunity();
    const { profile } = useUser();
    const [newComment, setNewComment] = useState('');

    const post = posts.find(p => p.id === postId);

    if (!post) return null;

    const handleAddComment = () => {
        if (newComment.trim()) {
            addComment(post.id, newComment, profile.name);
            setNewComment('');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="Post Details" showBack />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    <PostCard
                        userName={post.userName}
                        location={post.location}
                        text={post.text}
                        likes={post.likes}
                        commentCount={post.comments.length}
                        time={post.time}
                        onLike={() => likePost(post.id)}
                        onComment={() => { }}
                    />

                    <Text style={styles.sectionTitle}>Comments ({post.comments.length})</Text>

                    {post.comments.map(comment => (
                        <View key={comment.id} style={styles.commentItem}>
                            <View style={styles.commentHeader}>
                                <Text style={styles.commentUser}>{comment.userName}</Text>
                                <Text style={styles.commentTime}>{comment.time}</Text>
                            </View>
                            <Text style={styles.commentText}>{comment.text}</Text>
                        </View>
                    ))}

                    {post.comments.length === 0 && (
                        <Text style={styles.noComments}>No comments yet. Be the first to reply!</Text>
                    )}
                </ScrollView>

                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Write a comment..."
                        value={newComment}
                        onChangeText={setNewComment}
                        multiline
                    />
                    <TouchableOpacity
                        style={[styles.sendButton, !newComment.trim() ? styles.disabledButton : {}]}
                        onPress={handleAddComment}
                        disabled={!newComment.trim()}
                    >
                        <Ionicons name="send" size={20} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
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
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        marginTop: 10,
        marginBottom: 16,
    },
    commentItem: {
        backgroundColor: Colors.surface,
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    commentHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    commentUser: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.text,
    },
    commentTime: {
        fontSize: 12,
        color: Colors.textLight,
    },
    commentText: {
        fontSize: 14,
        color: Colors.text,
        lineHeight: 20,
    },
    noComments: {
        textAlign: 'center',
        color: Colors.textLight,
        marginTop: 20,
        fontStyle: 'italic',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    input: {
        flex: 1,
        backgroundColor: Colors.background,
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        maxHeight: 100,
        fontSize: 15,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 12,
    },
    disabledButton: {
        backgroundColor: Colors.border,
    },
});
