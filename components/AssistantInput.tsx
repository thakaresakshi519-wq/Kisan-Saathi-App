import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';

interface AssistantInputProps {
    onSendMessage: (message: string) => void;
    onVoicePress: () => void;
    isListening: boolean;
}

export const AssistantInput: React.FC<AssistantInputProps> = ({
    onSendMessage,
    onVoicePress,
    isListening
}) => {
    const [text, setText] = useState('');

    const handleSend = () => {
        if (text.trim()) {
            onSendMessage(text);
            setText('');
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.iconButton, isListening && styles.activeIconButton]}
                onPress={onVoicePress}
            >
                <Ionicons
                    name={isListening ? "mic" : "mic-outline"}
                    size={24}
                    color={isListening ? Colors.error : Colors.primary}
                />
            </TouchableOpacity>

            <TextInput
                style={[styles.input, { maxHeight: 100 }]}
                placeholder="Ask me anything about farming..."
                value={text}
                onChangeText={setText}
                multiline
            />

            <TouchableOpacity
                style={[styles.sendButton, !text.trim() && styles.disabledSend]}
                onPress={handleSend}
                disabled={!text.trim()}
            >
                <Ionicons name="send" size={20} color="#FFF" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    input: {
        flex: 1,
        backgroundColor: Colors.background,
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginHorizontal: 10,
        fontSize: 16,
        color: Colors.text,
        minHeight: 44,
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
    },
    activeIconButton: {
        backgroundColor: Colors.error + '15',
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disabledSend: {
        backgroundColor: Colors.border,
    },
});
