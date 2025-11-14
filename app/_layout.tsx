import { AuthProvider } from "@/context/AuthContext";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { Audio } from "expo-av";
import { useEffect } from "react";


export const unstable_settings = {
  anchor: "(tabs)",
};

function RootLayoutNav() {
  useProtectedRoute();

  useEffect(() => {
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });
  }, []);

  return (
    <Stack>
      <Stack.Screen name="auth/login/index" options={{ headerShown: false }} />
      <Stack.Screen
        name="auth/register/index"
        options={{ headerShown: false }}
      />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="pmbok/index" options={{ headerShown: false }} />
      <Stack.Screen name="kanban/index" options={{ headerShown: false }} />
      <Stack.Screen name="scrum/index" options={{ headerShown: false }} />
      <Stack.Screen name="waterfall/index" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ThemeProvider value={DefaultTheme}>
        <RootLayoutNav />
        <StatusBar style="auto" />
      </ThemeProvider>
    </AuthProvider>
  );
}
