import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';

interface AppHeaderProps {
    title: string;
    showBack?: boolean;
    showLogo?: boolean;
    rightAction?: React.ReactNode;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ title, showBack, showLogo, rightAction }) => {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <View style={styles.left}>
                {showBack && (
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="chevron-back" size={24} color={Colors.text} />
                    </TouchableOpacity>
                )}
                {showLogo && (
                    <Image
                        source={require('../assets/logo.png')}
                        style={styles.logo}
                    />
                )}
                <Text style={styles.title}>{title}</Text>
            </View>
            <View style={styles.right}>
                {rightAction}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: Colors.background,
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButton: {
        marginRight: 10,
    },
    logo: {
        width: 32,
        height: 32,
        borderRadius: 16,
        marginRight: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.text,
    },
    right: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});
