import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';

interface ChatBubbleProps {
    text: string;
    isUser: boolean;
    time?: string;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ text, isUser, time }) => {
    return (
        <View style={[
            styles.container,
            isUser ? styles.userContainer : styles.aiContainer
        ]}>
            <View style={[
                styles.bubble,
                isUser ? styles.userBubble : styles.aiBubble
            ]}>
                <Text style={[
                    styles.text,
                    isUser ? styles.userText : styles.aiText
                ]}>
                    {text}
                </Text>
                {time && (
                    <Text style={[
                        styles.time,
                        isUser ? styles.userTime : styles.aiTime
                    ]}>
                        {time}
                    </Text>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginVertical: 4,
        flexDirection: 'row',
    },
    userContainer: {
        justifyContent: 'flex-end',
        paddingLeft: 40,
    },
    aiContainer: {
        justifyContent: 'flex-start',
        paddingRight: 40,
    },
    bubble: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        maxWidth: '100%',
    },
    userBubble: {
        backgroundColor: Colors.primary,
        borderBottomRightRadius: 4,
    },
    aiBubble: {
        backgroundColor: Colors.surface,
        borderBottomLeftRadius: 4,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    text: {
        fontSize: 16,
        lineHeight: 22,
    },
    userText: {
        color: '#FFF',
    },
    aiText: {
        color: Colors.text,
    },
    time: {
        fontSize: 10,
        marginTop: 4,
        alignSelf: 'flex-end',
    },
    userTime: {
        color: 'rgba(255,255,255,0.7)',
    },
    aiTime: {
        color: Colors.textLight,
    },
});
