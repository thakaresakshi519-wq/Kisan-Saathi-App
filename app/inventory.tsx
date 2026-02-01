import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { Card } from '../components/Card';
import { Colors } from '../constants/Colors';

type Category = 'seeds' | 'fertilizers' | 'tools';

export default function InventoryScreen() {
    const [activeTab, setActiveTab] = useState<Category>('seeds');

    const inventoryData = {
        seeds: [
            { id: '1', name: 'Premium Wheat', qty: '500 kg', level: 'High' },
            { id: '2', name: 'Organic Corn', qty: '120 kg', level: 'Medium' },
            { id: '3', name: 'Red Tomato Seeds', qty: '5 kg', level: 'Low' },
        ],
        fertilizers: [
            { id: '1', name: 'NPK Balance', qty: '200 L', level: 'High' },
            { id: '2', name: 'Organic Compost', qty: '1000 kg', level: 'High' },
            { id: '3', name: 'Potash', qty: '50 kg', level: 'Low' },
        ],
        tools: [
            { id: '1', name: 'Tractor T-400', qty: '1 Unit', level: 'Active' },
            { id: '2', name: 'Smart Sensors', qty: '12 Units', level: 'Active' },
            { id: '3', name: 'Seed Drill', qty: '1 Unit', level: 'Maintenance' },
        ]
    };

    const getLevelColor = (level: string) => {
        switch (level) {
            case 'High': case 'Active': return Colors.success;
            case 'Medium': return '#FF9800';
            case 'Low': case 'Maintenance': return Colors.error;
            default: return Colors.textLight;
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="Inventory" showBack />

            <View style={styles.tabsContainer}>
                {(['seeds', 'fertilizers', 'tools'] as Category[]).map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.tab, activeTab === tab && styles.activeTab]}
                        onPress={() => setActiveTab(tab)}
                    >
                        <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {inventoryData[activeTab].map((item) => (
                    <Card key={item.id} style={styles.inventoryCard}>
                        <View style={styles.itemIcon}>
                            <Ionicons
                                name={activeTab === 'seeds' ? 'leaf' : activeTab === 'fertilizers' ? 'flask' : 'construct'}
                                size={24}
                                color={Colors.primary}
                            />
                        </View>
                        <View style={styles.itemInfo}>
                            <Text style={styles.itemName}>{item.name}</Text>
                            <Text style={styles.itemQty}>Quantity: {item.qty}</Text>
                        </View>
                        <View style={[styles.levelBadge, { backgroundColor: getLevelColor(item.level) + '15' }]}>
                            <Text style={[styles.levelText, { color: getLevelColor(item.level) }]}>{item.level}</Text>
                        </View>
                    </Card>
                ))}

                <TouchableOpacity style={styles.addMoreButton}>
                    <Ionicons name="add-circle-outline" size={24} color={Colors.primary} />
                    <Text style={styles.addMoreText}>Add New Entry</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    tabsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginTop: 10,
        marginBottom: 20,
    },
    tab: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        marginRight: 10,
        backgroundColor: Colors.border,
    },
    activeTab: {
        backgroundColor: Colors.primary,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textLight,
    },
    activeTabText: {
        color: '#FFF',
    },
    scrollContent: {
        padding: 20,
    },
    inventoryCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        marginBottom: 12,
    },
    itemIcon: {
        width: 44,
        height: 44,
        borderRadius: 10,
        backgroundColor: '#F0F4EF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 2,
    },
    itemQty: {
        fontSize: 13,
        color: Colors.textLight,
    },
    levelBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    levelText: {
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    addMoreButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        padding: 16,
        borderWidth: 2,
        borderColor: Colors.border,
        borderStyle: 'dashed',
        borderRadius: 16,
    },
    addMoreText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.primary,
        marginLeft: 8,
    },
});
