import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { Card } from './Card';

interface PostCardProps {
    userName: string;
    location: string;
    text: string;
    likes: number;
    commentCount: number;
    time: string;
    onLike: () => void;
    onComment: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({
    userName,
    location,
    text,
    likes,
    commentCount,
    time,
    onLike,
    onComment
}) => {
    return (
        <Card style={styles.card}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{userName.charAt(0)}</Text>
                </View>
                <View style={styles.userInfo}>
                    <Text style={styles.userName}>{userName}</Text>
                    <Text style={styles.location}>{location} • {time}</Text>
                </View>
            </View>
            <Text style={styles.content}>{text}</Text>
            <View style={styles.footer}>
                <TouchableOpacity style={styles.actionButton} onPress={onLike}>
                    <Ionicons name="heart-outline" size={20} color={Colors.textLight} />
                    <Text style={styles.actionText}>{likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={onComment}>
                    <Ionicons name="chatbubble-outline" size={20} color={Colors.textLight} />
                    <Text style={styles.actionText}>{commentCount}</Text>
                </TouchableOpacity>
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
        alignItems: 'center',
        marginBottom: 12,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.accent,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
    },
    userInfo: {
        marginLeft: 12,
    },
    userName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
    },
    location: {
        fontSize: 12,
        color: Colors.textLight,
    },
    content: {
        fontSize: 15,
        color: Colors.text,
        lineHeight: 22,
        marginBottom: 16,
    },
    footer: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: Colors.border,
        paddingTop: 12,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 24,
    },
    actionText: {
        marginLeft: 6,
        fontSize: 14,
        color: Colors.textLight,
    },
});
