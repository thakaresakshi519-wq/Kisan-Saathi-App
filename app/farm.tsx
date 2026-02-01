import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors } from '../constants/Colors';

export default function FarmScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="My Farm" showBack />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.summaryContainer}>
                    <Card style={styles.mainCard}>
                        <View style={styles.cardHeader}>
                            <Text style={styles.farmName}>Kisan Saathi</Text>
                            <View style={styles.locationBadge}>
                                <Ionicons name="location" size={14} color={Colors.primary} />
                                <Text style={styles.locationText}>California, USA</Text>
                            </View>
                        </View>

                        <View style={styles.statsRow}>
                            <View style={styles.statItem}>
                                <Text style={styles.statLabel}>Total Land</Text>
                                <Text style={styles.statValue}>12.5 Acres</Text>
                            </View>
                            <View style={styles.divider} />
                            <View style={styles.statItem}>
                                <Text style={styles.statLabel}>Active Crops</Text>
                                <Text style={styles.statValue}>4 Types</Text>
                            </View>
                        </View>
                    </Card>
                </View>

                <Text style={styles.sectionTitle}>Soil Health Indicators</Text>
                <Card style={styles.healthCard}>
                    <View style={styles.healthHeader}>
                        <View style={styles.healthCircle}>
                            <Text style={styles.healthPercent}>85%</Text>
                            <Text style={styles.healthLabel}>Healthy</Text>
                        </View>
                        <View style={styles.healthDetails}>
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Nitrogen (N)</Text>
                                <View style={styles.progressBar}>
                                    <View style={[styles.progressLine, { width: '80%', backgroundColor: '#4CAF50' }]} />
                                </View>
                            </View>
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Phosphorus (P)</Text>
                                <View style={styles.progressBar}>
                                    <View style={[styles.progressLine, { width: '65%', backgroundColor: '#FFC107' }]} />
                                </View>
                            </View>
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Potassium (K)</Text>
                                <View style={styles.progressBar}>
                                    <View style={[styles.progressLine, { width: '90%', backgroundColor: '#2E7D32' }]} />
                                </View>
                            </View>
                        </View>
                    </View>
                </Card>

                <Text style={styles.sectionTitle}>Field Map Preview</Text>
                <Card style={styles.mapCard}>
                    <View style={styles.mapPlaceholder}>
                        <Ionicons name="map" size={40} color={Colors.accent} />
                        <Text style={styles.mapText}>Satellite View Unavailable Offline</Text>
                    </View>
                </Card>

                <PrimaryButton
                    title="Edit Farm Information"
                    onPress={() => { }}
                    style={styles.editButton}
                    textStyle={styles.editButtonText}
                />
            </ScrollView>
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
    },
    summaryContainer: {
        marginBottom: 24,
    },
    mainCard: {
        padding: 24,
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    cardHeader: {
        marginBottom: 20,
    },
    farmName: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFF',
        marginBottom: 8,
    },
    locationBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    locationText: {
        fontSize: 12,
        color: '#FFF',
        marginLeft: 4,
        fontWeight: '500',
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: 4,
    },
    statValue: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFF',
    },
    divider: {
        width: 1,
        height: 30,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 16,
        marginTop: 8,
    },
    healthCard: {
        padding: 20,
        marginBottom: 24,
    },
    healthHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    healthCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        borderWidth: 6,
        borderColor: Colors.success,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 20,
    },
    healthPercent: {
        fontSize: 20,
        fontWeight: '800',
        color: Colors.text,
    },
    healthLabel: {
        fontSize: 10,
        color: Colors.success,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    healthDetails: {
        flex: 1,
    },
    detailRow: {
        marginBottom: 10,
    },
    detailLabel: {
        fontSize: 12,
        color: Colors.textLight,
        marginBottom: 4,
    },
    progressBar: {
        height: 4,
        backgroundColor: Colors.border,
        borderRadius: 2,
    },
    progressLine: {
        height: '100%',
        borderRadius: 2,
    },
    mapCard: {
        height: 180,
        padding: 0,
        overflow: 'hidden',
        marginBottom: 30,
    },
    mapPlaceholder: {
        flex: 1,
        backgroundColor: '#F0F4EF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapText: {
        marginTop: 10,
        fontSize: 12,
        color: Colors.textLight,
    },
    editButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: Colors.primary,
        marginBottom: 40,
    },
    editButtonText: {
        color: Colors.primary,
    },
});
