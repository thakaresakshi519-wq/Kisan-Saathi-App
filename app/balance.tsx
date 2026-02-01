import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { Card } from '../components/Card';
import { Colors } from '../constants/Colors';

const { width } = Dimensions.get('window');

export default function BalanceScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="Wallet" showBack />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Total Balance Card */}
                <Card style={styles.balanceCard}>
                    <Text style={styles.balanceLabel}>Total Balance</Text>
                    <Text style={styles.balanceAmount}>$4,850.00</Text>
                    <View style={styles.pointsBadge}>
                        <Ionicons name="star" size={14} color="#FFD700" />
                        <Text style={styles.pointsText}>1,240 Sustainability Points</Text>
                    </View>
                </Card>

                {/* Analytics Summary */}
                <View style={styles.analyticsRow}>
                    <Card style={styles.analyticsCard}>
                        <View style={[styles.anaIcon, { backgroundColor: '#E8F5E9' }]}>
                            <Ionicons name="arrow-up" size={20} color={Colors.success} />
                        </View>
                        <Text style={styles.anaLabel}>Earnings</Text>
                        <Text style={styles.anaValue}>$6,200</Text>
                    </Card>
                    <Card style={styles.analyticsCard}>
                        <View style={[styles.anaIcon, { backgroundColor: '#FFEBEE' }]}>
                            <Ionicons name="arrow-down" size={20} color={Colors.error} />
                        </View>
                        <Text style={styles.anaLabel}>Expenses</Text>
                        <Text style={styles.anaValue}>$1,350</Text>
                    </Card>
                </View>

                {/* Transactions */}
                <Text style={styles.sectionTitle}>Recent Activity</Text>
                {[
                    { title: 'Wheat Harvest Sale', date: 'Oct 12, 2023', amount: '+$3,400', type: 'income' },
                    { title: 'Fertilizer Purchase', date: 'Oct 08, 2023', amount: '-$450', type: 'expense' },
                    { title: 'Eco-Reward Bonus', date: 'Oct 05, 2023', amount: '+$120', type: 'income' },
                    { title: 'Equipment Repair', date: 'Sep 28, 2023', amount: '-$200', type: 'expense' },
                ].map((item, index) => (
                    <View key={index} style={styles.transactionItem}>
                        <View style={styles.transIcon}>
                            <Ionicons
                                name={item.type === 'income' ? 'add' : 'remove'}
                                size={20}
                                color={item.type === 'income' ? Colors.success : Colors.error}
                            />
                        </View>
                        <View style={styles.transInfo}>
                            <Text style={styles.transTitle}>{item.title}</Text>
                            <Text style={styles.transDate}>{item.date}</Text>
                        </View>
                        <Text style={[styles.transAmount, { color: item.type === 'income' ? Colors.success : Colors.error }]}>
                            {item.amount}
                        </Text>
                    </View>
                ))}

                {/* Eco Progress */}
                <Card style={styles.ecoProgressCard}>
                    <Text style={styles.ecoTitle}>Eco-Contribution</Text>
                    <View style={styles.ecoStats}>
                        <View style={styles.ecoStatItem}>
                            <Text style={styles.ecoStatValue}>1.2t</Text>
                            <Text style={styles.ecoStatLabel}>CO2 Saved</Text>
                        </View>
                        <View style={styles.ecoStatItem}>
                            <Text style={styles.ecoStatValue}>450k</Text>
                            <Text style={styles.ecoStatLabel}>Liters Water Saved</Text>
                        </View>
                    </View>
                </Card>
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
    balanceCard: {
        padding: 30,
        alignItems: 'center',
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
        marginBottom: 24,
    },
    balanceLabel: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: 8,
    },
    balanceAmount: {
        fontSize: 40,
        fontWeight: '800',
        color: '#FFF',
        marginBottom: 16,
    },
    pointsBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    pointsText: {
        fontSize: 12,
        color: '#FFF',
        marginLeft: 6,
        fontWeight: '600',
    },
    analyticsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    analyticsCard: {
        width: '47%',
        padding: 16,
    },
    anaIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    anaLabel: {
        fontSize: 12,
        color: Colors.textLight,
        marginBottom: 4,
    },
    anaValue: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 16,
    },
    transactionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    transIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: Colors.border,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    transInfo: {
        flex: 1,
    },
    transTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 4,
    },
    transDate: {
        fontSize: 12,
        color: Colors.textLight,
    },
    transAmount: {
        fontSize: 15,
        fontWeight: '700',
    },
    ecoProgressCard: {
        marginTop: 20,
        marginBottom: 40,
        padding: 24,
        backgroundColor: '#E8F5E9',
        borderColor: Colors.success,
    },
    ecoTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.success,
        marginBottom: 16,
        textAlign: 'center',
    },
    ecoStats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    ecoStatItem: {
        alignItems: 'center',
    },
    ecoStatValue: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.text,
    },
    ecoStatLabel: {
        fontSize: 11,
        color: Colors.textLight,
        marginTop: 4,
    },
});
