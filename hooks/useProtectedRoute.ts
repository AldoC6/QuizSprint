import { useAuth } from "@/context/AuthContext";
import { useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

export function useProtectedRoute() {
  const { user, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === "auth";

    if (!user && !inAuthGroup) {
      // Redirigir a login si no está autenticado y no está en auth
      router.replace("/auth/login");
    } else if (user && inAuthGroup) {
      // Redirigir a home si está autenticado y está en auth
      router.replace("/(tabs)/home");
    }
  }, [user, segments, isLoading, router]);
}
