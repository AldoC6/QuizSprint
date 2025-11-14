import { useAuth } from "@/context/AuthContext";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs, useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect } from "react";
import { ActivityIndicator, Platform, View } from "react-native";

import { playIntroMusic, stopIntroMusic } from "@/hooks/IntroMusic";

export default function TabLayout() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  // Redirección si no hay usuario logueado
  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/auth/login");
    }
  }, [user, isLoading, router]);

  // Manejar la música de intro según el foco del grupo (tabs)
  useFocusEffect(
    useCallback(() => {
      // Si todavía está cargando o no hay usuario, no hacemos nada
      if (isLoading || !user) return;

      // La pantalla de tabs ganó foco -> encendemos la música
      playIntroMusic();

      // Cleanup: cuando los tabs pierden foco (por ejemplo, al abrir un quiz)
      return () => {
        stopIntroMusic();
      };
    }, [isLoading, user])
  );

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#6B4423" />
      </View>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: Platform.select({
          ios: {
            position: "absolute",
          },
          default: {},
        }),
      }}
    >
      <Tabs.Screen
        name="home/index"
        options={{
          title: "Inicio",
          tabBarIcon: () => <MaterialIcons name="home" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="study/index"
        options={{
          title: "Estudiar",
          tabBarIcon: () => (
            <MaterialIcons name="school" size={24} color="black" />
          ),
        }}
      />
      <Tabs.Screen
        name="score/index"
        options={{
          title: "Puntaje",
          tabBarIcon: () => <FontAwesome name="star" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="account/index"
        options={{
          title: "Cuenta",
          tabBarIcon: () => (
            <MaterialCommunityIcons name="account" size={24} color="black" />
          ),
        }}
      />
    </Tabs>
  );
}
