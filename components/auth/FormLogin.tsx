import { useAuth } from "@/context/AuthContext";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

export const FormLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }

    setIsLoading(true);
    const success = await login(username, password);
    setIsLoading(false);

    if (success) {
      router.replace("/(tabs)/home");
    } else {
      Alert.alert("Error", "Usuario o contraseña incorrectos");
    }
  };

  return (
    <View
      style={{
        width: "100%",
        maxWidth: 340,
        padding: 24,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        gap: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          color: "#111827",
          textAlign: "center",
          marginBottom: 12,
        }}
      >
        Bienvenido
      </Text>
      <View>
        <Input
          label="Usuario"
          keyboardType="default"
          iconName="account-circle"
          value={username}
          onChangeText={setUsername}
        />
      </View>
      <View>
        <Input
          secureText={true}
          label="Contraseña"
          iconName="lock"
          value={password}
          onChangeText={setPassword}
        />
      </View>
      <Button
        text={isLoading ? "Iniciando..." : "Iniciar Sesión"}
        onPress={handleLogin}
        disabled={isLoading}
        stylesButton={{
          height: 50,
          marginTop: 10,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
          backgroundColor: isLoading ? "#9B6D45" : "#6B4423",
        }}
        stylesText={{
          color: "white",
          fontWeight: "bold",
          fontSize: 16,
        }}
        iconName="login"
      />
      <TouchableOpacity
        onPress={() => router.push("/auth/register")}
        style={{ marginTop: 8 }}
      >
        <Text
          style={{
            textAlign: "center",
            color: "#6B4423",
            fontSize: 14,
            fontWeight: "600",
          }}
        >
          ¿No tienes cuenta? Regístrate
        </Text>
      </TouchableOpacity>
    </View>
  );
};
