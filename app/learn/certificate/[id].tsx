import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CertificatePreview } from '../../../components/CertificatePreview';
import { Colors } from '../../../constants/Colors';
import { useLearning } from '../../../context/LearningContext';
import { useUser } from '../../../context/UserContext';
import { CERTIFICATES } from '../../../data/certificates';
import { generateCertificatePDF, shareCertificate } from '../../../utils/pdfGenerator';

export default function CertificateDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { profile, addSustainabilityScore } = useUser();
    const { earnedCertificates } = useLearning();
    const [isGenerating, setIsGenerating] = React.useState(false);
    const [pdfUri, setPdfUri] = React.useState<string | null>(null);

    const cert = CERTIFICATES.find(c => c.id === id);
    const isEarned = earnedCertificates.includes(id as string);

    if (!cert || !isEarned) {
        return (
            <SafeAreaView style={styles.errorContainer}>
                <Text style={styles.errorText}>Certificate not found or not yet earned.</Text>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>Go Back</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const handleGeneratePDF = async () => {
        setIsGenerating(true);
        try {
            const uri = await generateCertificatePDF({
                farmerName: profile?.name || "Kisan Saathi Farmer",
                certificateTitle: cert.title,
                issuer: cert.issuer,
                completionDate: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
                certificateId: `KS-${(cert.id).toUpperCase()}-2024`,
                color: cert.color,
                isVerified: cert.verified
            });
            setPdfUri(uri);
            addSustainabilityScore(10); // +10 bonus for generating
            Alert.alert(
                "✅ PDF Generated!",
                "Your professional certificate has been created locally. You can now download or share it.",
                [{ text: "Awesome" }]
            );
        } catch (e) {
            Alert.alert("Error", "Failed to generate certificate PDF.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleShare = async () => {
        if (!pdfUri) {
            Alert.alert("Generate First", "Please generate the PDF certificate before sharing.");
            return;
        }
        await shareCertificate(pdfUri);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Certificate View</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                <View style={styles.previewContainer}>
                    <CertificatePreview
                        userName={profile?.name || "Kisan Saathi Farmer"}
                        title={cert.title}
                        date={new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        issuer={cert.issuer}
                        certId={`KS-${(cert.id).toUpperCase()}-2024`}
                        color={cert.color}
                        isVerified={cert.verified}
                    />
                </View>

                <View style={styles.infoBox}>
                    <View style={styles.infoRow}>
                        <Ionicons name="ribbon" size={20} color={cert.color} />
                        <Text style={styles.infoLabel}>Achievement:</Text>
                        <Text style={styles.infoValue}>{cert.title}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Ionicons name="business" size={20} color={Colors.textLight} />
                        <Text style={styles.infoLabel}>Issuer:</Text>
                        <Text style={styles.infoValue}>{cert.issuer}</Text>
                    </View>
                </View>

                <View style={styles.actionRow}>
                    {!pdfUri ? (
                        <TouchableOpacity
                            style={[styles.actionButton, styles.downloadButton]}
                            onPress={handleGeneratePDF}
                            disabled={isGenerating}
                        >
                            {isGenerating ? (
                                <ActivityIndicator color="#FFF" />
                            ) : (
                                <>
                                    <Ionicons name="construct-outline" size={20} color="#FFF" />
                                    <Text style={styles.actionButtonText}>Generate PDF</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity
                            style={[styles.actionButton, styles.downloadButton]}
                            onPress={handleShare}
                        >
                            <Ionicons name="download-outline" size={20} color="#FFF" />
                            <Text style={styles.actionButtonText}>Save / Download</Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        style={[styles.actionButton, styles.shareButton]}
                        onPress={handleShare}
                    >
                        <Ionicons name="share-social-outline" size={20} color={Colors.primary} />
                        <Text style={[styles.actionButtonText, { color: Colors.primary }]}>Share Proof</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.verifyNote}>
                    * This certificate is digitally signed and can be verified using the unique Certificate ID.
                </Text>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    headerButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
    },
    scrollContent: {
        padding: 20,
    },
    previewContainer: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        marginBottom: 24,
    },
    infoBox: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    infoLabel: {
        fontSize: 14,
        color: Colors.textLight,
        marginLeft: 10,
        width: 100,
    },
    infoValue: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.text,
        flex: 1,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    actionButton: {
        flex: 1,
        flexDirection: 'row',
        height: 54,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 5,
    },
    downloadButton: {
        backgroundColor: Colors.primary,
    },
    shareButton: {
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    actionButtonText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFF',
        marginLeft: 8,
    },
    verifyNote: {
        textAlign: 'center',
        fontSize: 11,
        color: Colors.textLight,
        fontStyle: 'italic',
        marginTop: 10,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
    },
    errorText: {
        fontSize: 16,
        color: Colors.textLight,
        marginBottom: 20,
    },
    backButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: Colors.primary,
        borderRadius: 8,
    },
    backButtonText: {
        color: '#FFF',
        fontWeight: '700',
    }
});
