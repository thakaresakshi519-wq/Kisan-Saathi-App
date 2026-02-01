import React, { useRef, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { askChatGPT } from '../ai/chatService';
import { speakWithOpenAIVoice, stopVoice } from '../ai/ttsService';
import { AppHeader } from '../components/AppHeader';
import { AssistantInput } from '../components/AssistantInput';
import { ChatBubble } from '../components/ChatBubble';
import { Colors } from '../constants/Colors';
import { useFarm } from '../context/FarmContext';
import { useLearning } from '../context/LearningContext';
import { useUser } from '../context/UserContext';

interface Message {
    id: string;
    text: string;
    isUser: boolean;
    time: string;
}

export default function AssistantScreen() {
    const { profile, sustainabilityScore, addSustainabilityScore } = useUser();
    const { farmData } = useFarm();
    const { completedLessons } = useLearning();

    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: `Hello ${profile.name}! I am Kisan Saathi, your AI farming expert. How can I help you today?`,
            isUser: false,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);

    const flatListRef = useRef<FlatList>(null);

    const sendMessage = async (text: string) => {
        const userMsg: Message = {
            id: Date.now().toString(),
            text,
            isUser: true,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMsg]);
        setIsLoading(true);
        stopVoice();

        const context = {
            profile,
            farmData,
            sustainabilityScore,
            completedLessons
        };

        try {
            const response = await askChatGPT(text, context);

            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: response,
                isUser: false,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setMessages(prev => [...prev, aiMsg]);
            speakWithOpenAIVoice(response);
            addSustainabilityScore(2);
        } catch (error) {
            console.error('Failed to get AI response', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleVoicePress = () => {
        setIsListening(!isListening);
        if (!isListening) {
            stopVoice();
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="AI Assistant" showBack />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                <FlatList
                    ref={flatListRef}
                    data={messages}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ChatBubble text={item.text} isUser={item.isUser} time={item.time} />
                    )}
                    contentContainerStyle={styles.chatList}
                    onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
                    onLayout={() => flatListRef.current?.scrollToEnd()}
                />

                {isLoading && (
                    <View style={styles.loadingContainer}>
                        <View style={styles.loadingBubble}>
                            <ActivityIndicator size="small" color={Colors.primary} />
                            <Text style={styles.loadingText}>AI is thinking...</Text>
                        </View>
                    </View>
                )}

                <AssistantInput
                    onSendMessage={sendMessage}
                    onVoicePress={handleVoicePress}
                    isListening={isListening}
                />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    chatList: {
        padding: 16,
        paddingBottom: 32,
    },
    loadingContainer: {
        paddingHorizontal: 16,
        marginBottom: 8,
        flexDirection: 'row',
    },
    loadingBubble: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    loadingText: {
        marginLeft: 8,
        fontSize: 14,
        color: Colors.textLight,
    },
});
