import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { Card } from '../components/Card';
import { ProfileStatCard } from '../components/ProfileStatCard';
import { Colors } from '../constants/Colors';
import { useLearning } from '../context/LearningContext';
import { useUser } from '../context/UserContext';

export default function ProfileScreen() {
    const router = useRouter();
    const { profile, sustainabilityScore } = useUser();
    const { completedLessons, getFollowRate } = useLearning();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="Profile" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <View style={styles.avatarLarge}>
                        <Text style={styles.avatarTextLarge}>{profile.name.charAt(0)}</Text>
                    </View>
                    <Text style={styles.name}>{profile.name}</Text>
                    <Text style={styles.location}>{profile.location}</Text>

                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => router.push('/profile/edit')}
                    >
                        <Ionicons name="create-outline" size={16} color={Colors.primary} />
                        <Text style={styles.editButtonText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.statsRow}>
                    <ProfileStatCard
                        label="Sustainability"
                        value={sustainabilityScore}
                        icon={<Ionicons name="ribbon" size={24} color="#FFD700" />}
                    />
                    <ProfileStatCard
                        label="AI Follow Rate"
                        value={`${getFollowRate()}%`}
                        icon={<Ionicons name="sparkles" size={24} color={Colors.warning} />}
                    />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Farm Information</Text>
                    <Card style={styles.infoCard}>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Experience</Text>
                            <Text style={styles.infoValue}>{profile.experience}</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Farm Size</Text>
                            <Text style={styles.infoValue}>{profile.farmSize}</Text>
                        </View>
                        <View style={[styles.infoRow, styles.noBorder]}>
                            <Text style={styles.infoLabel}>Lessons Done</Text>
                            <Text style={styles.infoValue}>{completedLessons.length}</Text>
                        </View>
                    </Card>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Badges & Achievements</Text>
                    <View style={styles.badgesGrid}>
                        <BadgeItem name="Eco Starter" icon="leaf" color="#4CAF50" active={true} />
                        <BadgeItem name="Water Saver" icon="water" color="#2196F3" active={sustainabilityScore > 800} />
                        <BadgeItem name="Quick Learner" icon="rocket" color="#FF9800" active={completedLessons.length >= 2} />
                    </View>
                </View>

                <View style={styles.brandIdentity}>
                    <Image
                        source={require('../assets/logo.png')}
                        style={styles.profileLogo}
                    />
                    <Text style={styles.brandIdentityText}>Kisan Saathi – Your Farming Companion</Text>
                </View>

                <TouchableOpacity style={styles.logoutButton}>
                    <Ionicons name="log-out-outline" size={20} color={Colors.error} />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </ScrollView>
            <BottomNav />
        </SafeAreaView>
    );
}

const BadgeItem = ({ name, icon, color, active }: { name: string, icon: any, color: string, active: boolean }) => (
    <View style={[styles.badgeContainer, !active && styles.inactiveBadge]}>
        <View style={[styles.badgeIcon, { backgroundColor: active ? color + '20' : Colors.border }]}>
            <Ionicons name={icon} size={24} color={active ? color : Colors.textLight} />
        </View>
        <Text style={styles.badgeName}>{name}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 100,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    avatarLarge: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.accent,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 5,
    },
    avatarTextLarge: {
        fontSize: 40,
        fontWeight: '800',
        color: '#FFF',
    },
    name: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.text,
    },
    location: {
        fontSize: 14,
        color: Colors.textLight,
        marginTop: 4,
        marginBottom: 16,
    },
    editButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    editButtonText: {
        fontSize: 14,
        color: Colors.primary,
        fontWeight: '700',
        marginLeft: 6,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 12,
    },
    infoCard: {
        padding: 0,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    noBorder: {
        borderBottomWidth: 0,
    },
    infoLabel: {
        fontSize: 14,
        color: Colors.textLight,
    },
    infoValue: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text,
    },
    badgesGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    badgeContainer: {
        alignItems: 'center',
        width: '30%',
    },
    badgeIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    badgeName: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.text,
        textAlign: 'center',
    },
    inactiveBadge: {
        opacity: 0.5,
    },
    brandIdentity: {
        alignItems: 'center',
        marginVertical: 20,
        padding: 16,
        backgroundColor: '#FFF',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    profileLogo: {
        width: 60,
        height: 60,
        marginBottom: 10,
    },
    brandIdentityText: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.primary,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
        padding: 16,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.error,
        marginLeft: 8,
    },
});
