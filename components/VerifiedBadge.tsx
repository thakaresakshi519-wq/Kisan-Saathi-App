import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface VerifiedBadgeProps {
    label?: string;
    color?: string;
}

export const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({
    label = "Verified",
    color = "#2E7D32"
}) => {
    return (
        <View style={[styles.badge, { backgroundColor: color }]}>
            <Ionicons name="checkmark-circle" size={10} color="#FFF" />
            <Text style={styles.text}>{label}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    text: {
        color: '#FFF',
        fontSize: 9,
        fontWeight: '900',
        marginLeft: 4,
        textTransform: 'uppercase',
    },
});
