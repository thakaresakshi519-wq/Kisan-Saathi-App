import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { Card } from '../components/Card';
import { Colors } from '../constants/Colors';

const CROPS_DATA = [
    { id: '1', name: 'Wheat', variety: 'Durum', status: 'Healthy', area: '5 Acres', icon: 'sunny' },
    { id: '2', name: 'Corn', variety: 'Sweet Corn', status: 'Needs Water', area: '3 Acres', icon: 'water' },
    { id: '3', name: 'Soybeans', variety: 'Glycine max', status: 'Healthy', area: '4.5 Acres', icon: 'leaf' },
    { id: '4', name: 'Tomatoes', variety: 'Cherry', status: 'Harvest Soon', area: '0.5 Acres', icon: 'ribbon' },
];

export default function CropsScreen() {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Healthy': return Colors.success;
            case 'Needs Water': return '#FF9800';
            case 'Harvest Soon': return Colors.primary;
            default: return Colors.textLight;
        }
    };

    const renderCropItem = ({ item }: { item: typeof CROPS_DATA[0] }) => (
        <Card style={styles.cropCard}>
            <View style={styles.cropIconContainer}>
                <Ionicons name={item.icon as any} size={24} color={Colors.primary} />
            </View>
            <View style={styles.cropInfo}>
                <Text style={styles.cropName}>{item.name}</Text>
                <Text style={styles.cropVariety}>{item.variety} • {item.area}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '15' }]}>
                    <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.detailsButton}>
                <Ionicons name="chevron-forward" size={20} color={Colors.textLight} />
            </TouchableOpacity>
        </Card>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader
                title="Crops"
                showBack
                rightAction={
                    <TouchableOpacity style={styles.addButton}>
                        <Ionicons name="add" size={24} color={Colors.primary} />
                    </TouchableOpacity>
                }
            />

            <FlatList
                data={CROPS_DATA}
                renderItem={renderCropItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ListHeaderComponent={() => (
                    <View style={styles.headerSection}>
                        <Text style={styles.headerTitle}>Your Active Crops</Text>
                        <Text style={styles.headerSubtitle}>Monitor and manage your current plantings</Text>

                        <Card style={styles.tipsCard}>
                            <View style={styles.tipsHeader}>
                                <Ionicons name="bulb-outline" size={20} color={Colors.primary} />
                                <Text style={styles.tipsTitle}>Crop Care Tip</Text>
                            </View>
                            <Text style={styles.tipsContent}>
                                Early morning watering reduces evaporation and helps prevent fungal diseases in wheat crops.
                            </Text>
                        </Card>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    listContent: {
        padding: 20,
    },
    headerSection: {
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: Colors.textLight,
        marginBottom: 20,
    },
    addButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.accent + '33',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cropCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        marginBottom: 12,
    },
    cropIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 12,
        backgroundColor: '#F0F4EF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    cropInfo: {
        flex: 1,
    },
    cropName: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 2,
    },
    cropVariety: {
        fontSize: 13,
        color: Colors.textLight,
        marginBottom: 8,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        alignSelf: 'flex-start',
    },
    statusText: {
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    detailsButton: {
        padding: 8,
    },
    tipsCard: {
        backgroundColor: '#FFFDE7',
        borderColor: '#FFF9C4',
        padding: 16,
        marginTop: 10,
    },
    tipsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    tipsTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.text,
        marginLeft: 8,
    },
    tipsContent: {
        fontSize: 13,
        color: Colors.textLight,
        lineHeight: 20,
    },
});
