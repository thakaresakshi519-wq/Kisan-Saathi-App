import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const GovtBadge: React.FC = () => {
    return (
        <View style={styles.badge}>
            <Ionicons name="checkmark-circle" size={12} color="#FFF" />
            <Text style={styles.text}>Verified Govt Source</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#2E7D32', // Deep Green for Govt
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        alignSelf: 'flex-start',
    },
    text: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: '900',
        marginLeft: 4,
        textTransform: 'uppercase',
    },
});
