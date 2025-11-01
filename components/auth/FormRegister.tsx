import { useAuth } from "@/context/AuthContext";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

export const FormRegister = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();

  const handleRegister = async () => {
    // Validaciones
    if (
      !username.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }

    if (username.length < 3) {
      Alert.alert("Error", "El usuario debe tener al menos 3 caracteres");
      return;
    }

    if (!email.includes("@")) {
      Alert.alert("Error", "Por favor ingresa un email válido");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Las contraseñas no coinciden");
      return;
    }

    setIsLoading(true);
    const success = await register(username, email, password);
    setIsLoading(false);

    if (success) {
      Alert.alert(
        "Registro exitoso",
        "Tu cuenta ha sido creada correctamente",
        [
          {
            text: "OK",
            onPress: () => router.replace("/(tabs)/home"),
          },
        ]
      );
    } else {
      Alert.alert("Error", "El usuario o email ya existe");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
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
              Crear Cuenta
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
                label="Email"
                keyboardType="email-address"
                iconName="email"
                value={email}
                onChangeText={setEmail}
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

            <View>
              <Input
                secureText={true}
                label="Confirmar Contraseña"
                iconName="lock"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </View>

            <Button
              text={isLoading ? "Registrando..." : "Registrarse"}
              onPress={handleRegister}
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
              iconName="person-add"
            />

            <TouchableOpacity
              onPress={() => router.back()}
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
                ¿Ya tienes cuenta? Inicia sesión
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
