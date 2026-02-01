import { Stack } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect } from 'react';
import { CommunityProvider } from "../context/CommunityContext";
import { FarmProvider } from "../context/FarmContext";
import { LearningProvider } from "../context/LearningContext";
import { UserProvider } from "../context/UserContext";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    // Hide the native splash screen as soon as the RootLayout is mounted
    // This allows our custom app/splash.tsx to take over immediately
    SplashScreen.hideAsync();
  }, []);

  return (
    <UserProvider>
      <FarmProvider>
        <LearningProvider>
          <CommunityProvider>
            <Stack screenOptions={{ headerShown: false }} initialRouteName="splash">
              <Stack.Screen name="splash" />
              <Stack.Screen name="index" />
              <Stack.Screen name="login" />
              <Stack.Screen name="signup" />
              <Stack.Screen name="home" />
              <Stack.Screen name="farm" />
              <Stack.Screen name="crops" />
              <Stack.Screen name="inventory" />
              <Stack.Screen name="balance" />
              <Stack.Screen name="learn" />
              <Stack.Screen name="learn/[lessonId]" />
              <Stack.Screen name="learn/video" />
              <Stack.Screen name="learn/playlist" />
              <Stack.Screen name="learn/analytics" />
              <Stack.Screen name="learn/certificates" />
              <Stack.Screen name="learn/certificate/[id]" />
              <Stack.Screen name="community" />
              <Stack.Screen name="community/[postId]" />
              <Stack.Screen name="profile" />
              <Stack.Screen name="profile/edit" />
              <Stack.Screen name="assistant" />
            </Stack>
          </CommunityProvider>
        </LearningProvider>
      </FarmProvider>
    </UserProvider>
  );
}
