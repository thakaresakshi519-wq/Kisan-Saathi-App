import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors } from '../constants/Colors';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.brandName}>Kisan Saathi</Text>
          <Text style={styles.brandSubtitle}>Smart & Sustainable Farming</Text>
        </View>

        <View style={styles.illustrationContainer}>
          <Image
            source={require('../assets/illustrations/onboarding.png')}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>The next generation of farming</Text>
          <Text style={styles.subtitle}>
            We provide data that enables the goals of global agriculture
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Get Started"
            onPress={() => router.push('/login')}
            style={styles.button}
            icon={<Ionicons name="arrow-forward" size={20} color="#FFF" style={{ marginLeft: 8 }} />}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'space-between',
    paddingBottom: 40,
    paddingTop: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  brandName: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.primary,
    letterSpacing: 1,
  },
  brandSubtitle: {
    fontSize: 14,
    color: Colors.textLight,
    fontWeight: '600',
    marginTop: 4,
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustration: {
    width: width * 0.7,
    height: width * 0.7,
  },
  textContainer: {
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.text,
    lineHeight: 40,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textLight,
    lineHeight: 24,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
  },
  button: {
    width: '100%',
  },
});
