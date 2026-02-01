import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { Card } from './Card';

interface ProfileStatCardProps {
    label: string;
    value: string | number;
    icon: React.ReactNode;
}

export const ProfileStatCard: React.FC<ProfileStatCardProps> = ({ label, value, icon }) => {
    return (
        <Card style={styles.card}>
            <View style={styles.iconContainer}>{icon}</View>
            <Text style={styles.value}>{value}</Text>
            <Text style={styles.label}>{label}</Text>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        width: '47%',
        alignItems: 'center',
        padding: 16,
    },
    iconContainer: {
        marginBottom: 8,
    },
    value: {
        fontSize: 20,
        fontWeight: '800',
        color: Colors.text,
    },
    label: {
        fontSize: 12,
        color: Colors.textLight,
    },
});
