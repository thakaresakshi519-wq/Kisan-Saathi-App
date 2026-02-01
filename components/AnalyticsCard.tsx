import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Colors } from '../constants/Colors';

interface AnalyticsCardProps {
    title: string;
    value: string | number;
    subtitle: string;
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
    style?: ViewStyle;
}

export const AnalyticsCard: React.FC<AnalyticsCardProps> = ({
    title,
    value,
    subtitle,
    icon,
    color,
    style
}) => {
    return (
        <View style={[styles.card, style]}>
            <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
                <Ionicons name={icon} size={24} color={color} />
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>{title}</Text>
                <Text style={[styles.value, { color: color }]}>{value}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 16,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 12,
        color: Colors.textLight,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    value: {
        fontSize: 22,
        fontWeight: '800',
        marginVertical: 2,
    },
    subtitle: {
        fontSize: 11,
        color: Colors.textLight,
    },
});
