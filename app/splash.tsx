import { useAudioPlayer } from 'expo-audio';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';

export default function SplashScreen() {
    const router = useRouter();

    // Animation Values
    const logoOpacity = useRef(new Animated.Value(0)).current;
    const logoScale = useRef(new Animated.Value(0.6)).current;
    const logoRotate = useRef(new Animated.Value(-2)).current; // -2deg to 0deg
    const logoTranslateY = useRef(new Animated.Value(40)).current; // Float up from 40 to 0
    const logoTranslateX = useRef(new Animated.Value(0)).current; // Sway effect

    const textOpacity = useRef(new Animated.Value(0)).current;
    const textTranslateY = useRef(new Animated.Value(10)).current;

    const player = useAudioPlayer(require('../assets/startup.mp3'));

    useEffect(() => {
        const startAnimations = () => {
            // 1. Leaf-Style Floating Bloom (Fade + Float + Scale + Rotate)
            Animated.parallel([
                Animated.timing(logoOpacity, {
                    toValue: 1,
                    duration: 1200,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(logoScale, {
                    toValue: 1,
                    duration: 1200,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(logoTranslateY, {
                    toValue: 0,
                    duration: 1200,
                    easing: Easing.out(Easing.back(1.5)),
                    useNativeDriver: true,
                }),
                Animated.timing(logoRotate, {
                    toValue: 0,
                    duration: 1400,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                // 2. Leaf Sway Animation (Wind Effect)
                Animated.sequence([
                    Animated.timing(logoTranslateX, {
                        toValue: -6,
                        duration: 400,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    Animated.timing(logoTranslateX, {
                        toValue: 6,
                        duration: 400,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    Animated.timing(logoTranslateX, {
                        toValue: 0,
                        duration: 800,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                ])
            ]).start(() => {
                // 3. Text Reveal After Logo Settles
                Animated.parallel([
                    Animated.timing(textOpacity, {
                        toValue: 1,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                    Animated.timing(textTranslateY, {
                        toValue: 0,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                ]).start();
            });
        };

        // Play startup sound
        if (player) {
            player.play();
        }

        startAnimations();

        // Total Splash Duration ~3 seconds
        const timer = setTimeout(() => {
            router.replace('/home');
        }, 3200);

        return () => {
            clearTimeout(timer);
        };
    }, []);

    const rotate = logoRotate.interpolate({
        inputRange: [-2, 0],
        outputRange: ['-2deg', '0deg']
    });

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

            <View style={styles.content}>
                {/* Organic Leaf-Style Logo Animation */}
                <Animated.Image
                    source={require('../assets/logo.png')}
                    style={[
                        styles.logo,
                        {
                            opacity: logoOpacity,
                            transform: [
                                { scale: logoScale },
                                { rotate: rotate },
                                { translateY: logoTranslateY },
                                { translateX: logoTranslateX }
                            ]
                        }
                    ]}
                    resizeMode="contain"
                />

                {/* Branded Identity Text */}
                <Animated.View style={[
                    styles.textContainer,
                    {
                        opacity: textOpacity,
                        transform: [{ translateY: textTranslateY }]
                    }
                ]}>
                    <Text style={styles.brandName}>Kisan Saathi</Text>
                    <Text style={styles.tagline}>Smart & Sustainable Farming</Text>
                </Animated.View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF', // Full-screen white background
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    logo: {
        width: 180,
        height: 180,
    },
    textContainer: {
        alignItems: 'center',
        marginTop: 24,
    },
    brandName: {
        fontSize: 38,
        fontWeight: '900',
        color: Colors.primary, // Green accent
        letterSpacing: 1.5,
    },
    tagline: {
        fontSize: 16,
        color: Colors.textLight,
        fontWeight: '600',
        marginTop: 6,
        letterSpacing: 0.5,
    },
});
