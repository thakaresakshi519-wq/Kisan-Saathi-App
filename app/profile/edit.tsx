import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { Colors } from '../../constants/Colors';
import { useUser } from '../../context/UserContext';

export default function EditProfileScreen() {
    const router = useRouter();
    const { profile, updateProfile } = useUser();

    const [name, setName] = useState(profile.name);
    const [location, setLocation] = useState(profile.location);
    const [farmSize, setFarmSize] = useState(profile.farmSize);
    const [experience, setExperience] = useState(profile.experience);

    const handleSave = async () => {
        await updateProfile({
            name,
            location,
            farmSize,
            experience
        });
        router.back();
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <AppHeader title="Edit Profile" showBack />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.form}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Full Name</Text>
                            <TextInput
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                                placeholder="Enter your name"
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Location</Text>
                            <TextInput
                                style={styles.input}
                                value={location}
                                onChangeText={setLocation}
                                placeholder="City, Country"
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Farm Size</Text>
                            <TextInput
                                style={styles.input}
                                value={farmSize}
                                onChangeText={setFarmSize}
                                placeholder="e.g. 10 Acres"
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Experience</Text>
                            <TextInput
                                style={styles.input}
                                value={experience}
                                onChangeText={setExperience}
                                placeholder="e.g. 5 Years"
                            />
                        </View>

                        <PrimaryButton
                            title="Save Changes"
                            onPress={handleSave}
                            style={styles.saveButton}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        padding: 24,
    },
    form: {
        flex: 1,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 8,
    },
    input: {
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: Colors.text,
    },
    saveButton: {
        marginTop: 20,
    },
});
