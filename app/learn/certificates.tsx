import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../components/AppHeader';
import { CertificateCard } from '../../components/CertificateCard';
import { ProgressBar } from '../../components/ProgressBar';
import { Colors } from '../../constants/Colors';
import { useLearning } from '../../context/LearningContext';
import { CERTIFICATES } from '../../data/certificates';

export default function CertificatesScreen() {
    const router = useRouter();
    const { earnedCertificates, checkCertificates } = useLearning();

    useEffect(() => {
        checkCertificates();
    }, []);

    const earnedCount = earnedCertificates.length;
    const totalCount = CERTIFICATES.length;
    const nextPercent = (earnedCount / totalCount) * 100;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="My Certificates" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* 1. Progress Overview */}
                <View style={styles.progressSection}>
                    <View style={styles.progressInfo}>
                        <View>
                            <Text style={styles.progressTitle}>Certification Journey</Text>
                            <Text style={styles.progressSubtitle}>
                                {earnedCount} of {totalCount} Certificates Earned
                            </Text>
                        </View>
                        <View style={styles.badgeContainer}>
                            <Ionicons name="trophy" size={32} color="#FFD700" />
                        </View>
                    </View>
                    <ProgressBar
                        progress={nextPercent}
                        color={Colors.primary}
                        height={10}
                        showLabel={false}
                    />
                    {earnedCount === totalCount ? (
                        <Text style={styles.congratsText}>Dual Learning Champion! 🏆</Text>
                    ) : (
                        <Text style={styles.nextText}>Unlock more by completing lessons and playlists</Text>
                    )}
                </View>

                {/* 2. Certificate Grid/List */}
                <View style={styles.listSection}>
                    <Text style={styles.sectionTitle}>Available Certificates</Text>

                    {CERTIFICATES.map(cert => (
                        <CertificateCard
                            key={cert.id}
                            title={cert.title}
                            issuer={cert.issuer}
                            color={cert.color}
                            isEarned={earnedCertificates.includes(cert.id)}
                            isVerified={cert.verified}
                            onPress={() => router.push({
                                pathname: `/learn/certificate/${cert.id}`
                            } as any)}
                        />
                    ))}
                </View>

                <View style={styles.disclaimerBox}>
                    <Ionicons name="information-circle-outline" size={20} color={Colors.textLight} />
                    <Text style={styles.disclaimerText}>
                        Certificates are issued digitally based on your learning activity within the Kisan Saathi platform.
                    </Text>
                </View>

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
    progressSection: {
        backgroundColor: '#FFF',
        borderRadius: 24,
        padding: 24,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    progressInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    progressTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: Colors.text,
    },
    progressSubtitle: {
        fontSize: 13,
        color: Colors.textLight,
        fontWeight: '600',
        marginTop: 2,
    },
    badgeContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#FFD70015',
        justifyContent: 'center',
        alignItems: 'center',
    },
    nextText: {
        fontSize: 12,
        color: Colors.textLight,
        marginTop: 12,
        fontStyle: 'italic',
    },
    congratsText: {
        fontSize: 14,
        color: '#2E7D32',
        fontWeight: '700',
        marginTop: 12,
    },
    listSection: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 16,
    },
    disclaimerBox: {
        flexDirection: 'row',
        backgroundColor: Colors.border + '20',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    disclaimerText: {
        flex: 1,
        fontSize: 11,
        color: Colors.textLight,
        marginLeft: 10,
        lineHeight: 16,
    },
});
