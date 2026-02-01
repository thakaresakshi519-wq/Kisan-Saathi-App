import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface CertificatePreviewProps {
    userName: string;
    title: string;
    date: string;
    issuer: string;
    certId: string;
    color: string;
    isVerified: boolean;
}

export const CertificatePreview: React.FC<CertificatePreviewProps> = ({
    userName,
    title,
    date,
    issuer,
    certId,
    color,
    isVerified
}) => {
    return (
        <View style={styles.container}>
            {/* Border and Frame */}
            <View style={[styles.frame, { borderColor: color }]}>
                <View style={[styles.innerFrame, { borderColor: color + '40' }]}>

                    {/* Header Icon */}
                    <View style={styles.headerIcon}>
                        <Ionicons name="ribbon" size={60} color={color} />
                    </View>

                    {/* Main Content */}
                    <Text style={styles.mainTitle}>CERTIFICATE OF COMPLETION</Text>
                    <Text style={styles.subtext}>THIS IS TO CERTIFY THAT</Text>

                    <View style={styles.nameContainer}>
                        <Text style={styles.userName}>{userName}</Text>
                        <View style={[styles.nameUnderline, { backgroundColor: color }]} />
                    </View>

                    <Text style={styles.congratsText}>
                        HAS SUCCESSFULLY COMPLETED THE REQUIREMENTS FOR
                    </Text>

                    <Text style={[styles.certTitle, { color: color }]}>{title}</Text>

                    <View style={styles.footer}>
                        <View style={styles.footerItem}>
                            <Text style={styles.footerLabel}>DATE OF ISSUE</Text>
                            <Text style={styles.footerValue}>{date}</Text>
                        </View>

                        <View style={styles.sealContainer}>
                            {isVerified && (
                                <View style={styles.seal}>
                                    <Ionicons name="checkmark-circle" size={40} color="#2E7D32" />
                                    <Text style={styles.sealText}>GOVT VERIFIED</Text>
                                </View>
                            )}
                        </View>

                        <View style={styles.footerItem}>
                            <Text style={styles.footerLabel}>ISSUED BY</Text>
                            <Text style={styles.footerValue}>{issuer}</Text>
                        </View>
                    </View>

                    <View style={styles.certCodeContainer}>
                        <Text style={styles.certCode}>Certificate ID: {certId}</Text>
                        <Text style={styles.disclaimer}>*This is a digital system-generated certificate based on learning milestones.</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        aspectRatio: 3 / 4,
        padding: 10,
    },
    frame: {
        flex: 1,
        borderWidth: 10,
        backgroundColor: '#FFF',
    },
    innerFrame: {
        flex: 1,
        borderWidth: 1,
        margin: 5,
        padding: 30,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerIcon: {
        marginTop: 10,
    },
    mainTitle: {
        fontSize: 18,
        fontWeight: '900',
        letterSpacing: 2,
        color: '#333',
        textAlign: 'center',
    },
    subtext: {
        fontSize: 12,
        color: '#666',
        marginTop: 20,
    },
    nameContainer: {
        alignItems: 'center',
        width: '100%',
        marginVertical: 15,
    },
    userName: {
        fontSize: 28,
        fontWeight: '700',
        fontStyle: 'italic',
        color: '#1A237E',
        textAlign: 'center',
        marginBottom: 5,
    },
    nameUnderline: {
        width: '80%',
        height: 2,
    },
    congratsText: {
        fontSize: 10,
        color: '#666',
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    certTitle: {
        fontSize: 22,
        fontWeight: '800',
        textAlign: 'center',
        marginVertical: 10,
    },
    footer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginTop: 20,
    },
    footerItem: {
        alignItems: 'center',
        flex: 1,
    },
    footerLabel: {
        fontSize: 8,
        color: '#999',
        fontWeight: '700',
    },
    footerValue: {
        fontSize: 10,
        fontWeight: '700',
        color: '#333',
        marginTop: 4,
    },
    sealContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    seal: {
        alignItems: 'center',
    },
    sealText: {
        fontSize: 7,
        fontWeight: '900',
        color: '#2E7D32',
        marginTop: 2,
    },
    certCodeContainer: {
        width: '100%',
        alignItems: 'center',
        marginTop: 20,
    },
    certCode: {
        fontSize: 8,
        color: '#999',
        fontFamily: 'monospace',
    },
    disclaimer: {
        fontSize: 7,
        color: '#CCC',
        marginTop: 5,
        fontStyle: 'italic',
    },
});
