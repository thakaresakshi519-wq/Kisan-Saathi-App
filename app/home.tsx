import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getTipOfTheDay } from '../ai/recommendationEngine';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { Card } from '../components/Card';
import { VoiceAssistantButton } from '../components/VoiceAssistantButton';
import { Colors } from '../constants/Colors';
import { useFarm } from '../context/FarmContext';

export default function HomeScreen() {
    const router = useRouter();
    const { farmData } = useFarm();
    const tip = getTipOfTheDay(farmData);

    const menuItems = [
        { title: 'My Farm', icon: 'leaf', color: '#4CAF50', route: '/farm' },
        { title: 'Crops', icon: 'flower', color: '#8BC34A', route: '/crops' },
        { title: 'Inventory', icon: 'archive', color: '#CDDC39', route: '/inventory' },
        { title: 'Balance', icon: 'wallet', color: '#388E3C', route: '/balance' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="Kisan Saathi" showLogo={true} />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* AI Tip of the Day */}
                <Card style={styles.tipCard}>
                    <View style={styles.tipHeader}>
                        <View style={styles.tipIconContainer}>
                            <Ionicons name="bulb" size={20} color="#FF9800" />
                        </View>
                        <Text style={styles.tipLabel}>AI Tip of the Day</Text>
                    </View>
                    <Text style={styles.tipText}>{tip}</Text>
                </Card>

                {/* Weather Card */}
                <Card style={styles.weatherCard}>
                    <View style={styles.weatherHeader}>
                        <View>
                            <Text style={styles.weatherTemp}>24°C</Text>
                            <Text style={styles.weatherStatus}>Partly Cloudy</Text>
                        </View>
                        <Ionicons name="cloud-outline" size={48} color={Colors.primary} />
                    </View>

                    <View style={styles.weatherStats}>
                        <View style={styles.statLine}>
                            <Ionicons name="water-outline" size={16} color={Colors.textLight} />
                            <Text style={styles.statLabel}>Humidity</Text>
                            <Text style={styles.statValue}>65%</Text>
                        </View>
                        <View style={styles.statLine}>
                            <Ionicons name="thermometer-outline" size={16} color={Colors.textLight} />
                            <Text style={styles.statLabel}>Soil Moisture</Text>
                            <Text style={styles.statValue}>42%</Text>
                        </View>
                        <View style={styles.statLine}>
                            <Ionicons name="umbrella-outline" size={16} color={Colors.textLight} />
                            <Text style={styles.statLabel}>Precipitation</Text>
                            <Text style={styles.statValue}>10%</Text>
                        </View>
                    </View>
                </Card>

                {/* Manage Fields Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Manage your fields</Text>
                </View>

                <View style={styles.grid}>
                    {menuItems.map((item, index) => (
                        <Card
                            key={index}
                            style={styles.gridItem}
                            onPress={() => router.push(item.route as any)}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
                                <Ionicons name={item.icon as any} size={28} color={item.color} />
                            </View>
                            <Text style={styles.gridItemTitle}>{item.title}</Text>
                        </Card>
                    ))}
                </View>

                {/* Sustainability Score */}
                <Card style={styles.sustainabilityCard}>
                    <View style={styles.susHeader}>
                        <Text style={styles.susTitle}>Sustainability Score</Text>
                        <Ionicons name="ribbon" size={24} color="#FFD700" />
                    </View>
                    <View style={styles.progressBackground}>
                        <View style={[styles.progressFill, { width: '75%' }]} />
                    </View>
                    <Text style={styles.susValue}>750 / 1000 pts</Text>
                    <Text style={styles.susHint}>You're doing great! Keep up the eco-friendly practices.</Text>
                </Card>
            </ScrollView>

            <VoiceAssistantButton />
            <BottomNav />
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
        paddingBottom: 100,
    },
    tipCard: {
        marginBottom: 20,
        backgroundColor: '#FFF8E1',
        borderColor: '#FFE082',
        padding: 16,
    },
    tipHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    tipIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    tipLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: '#E65100',
        textTransform: 'uppercase',
    },
    tipText: {
        fontSize: 15,
        color: Colors.text,
        lineHeight: 22,
        fontWeight: '500',
    },
    weatherCard: {
        marginBottom: 24,
        padding: 20,
        backgroundColor: '#E8F5E9',
        borderColor: '#C8E6C9',
    },
    weatherHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    weatherTemp: {
        fontSize: 32,
        fontWeight: '800',
        color: Colors.text,
    },
    weatherStatus: {
        fontSize: 16,
        color: Colors.textLight,
        fontWeight: '500',
    },
    weatherStats: {
        gap: 12,
    },
    statLine: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statLabel: {
        flex: 1,
        marginLeft: 10,
        fontSize: 14,
        color: Colors.textLight,
    },
    statValue: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.text,
    },
    sectionHeader: {
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    gridItem: {
        width: '47%',
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    gridItemTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
    },
    sustainabilityCard: {
        padding: 20,
    },
    susHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    susTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
    },
    progressBackground: {
        height: 8,
        backgroundColor: Colors.border,
        borderRadius: 4,
        marginBottom: 10,
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.success,
        borderRadius: 4,
    },
    susValue: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.success,
        marginBottom: 8,
    },
    susHint: {
        fontSize: 12,
        color: Colors.textLight,
        lineHeight: 18,
    },
});
