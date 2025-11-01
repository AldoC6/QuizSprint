import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ModalType = "password" | "username" | "email" | null;

export default function HomeAccount() {
  const { user, logout, updatePassword, updateUsername, updateEmail } =
    useAuth();
  const [modalVisible, setModalVisible] = useState<ModalType>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Estados para cambiar contraseña
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Estados para cambiar username
  const [newUsername, setNewUsername] = useState("");
  const [passwordForUsername, setPasswordForUsername] = useState("");

  // Estados para cambiar email
  const [newEmail, setNewEmail] = useState("");
  const [passwordForEmail, setPasswordForEmail] = useState("");

  const resetFields = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setNewUsername("");
    setPasswordForUsername("");
    setNewEmail("");
    setPasswordForEmail("");
  };

  const handleLogout = () => {
    Alert.alert("Cerrar Sesión", "¿Estás seguro que deseas cerrar sesión?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Cerrar Sesión",
        onPress: logout,
        style: "destructive",
      },
    ]);
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert("Error", "Todos los campos son requeridos");
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Error", "Las contraseñas no coinciden");
      return;
    }

    setIsLoading(true);
    const result = await updatePassword(currentPassword, newPassword);
    setIsLoading(false);

    if (result.success) {
      Alert.alert("Éxito", "Contraseña actualizada correctamente");
      setModalVisible(null);
      resetFields();
    } else {
      Alert.alert("Error", result.error || "Error al actualizar contraseña");
    }
  };

  const handleChangeUsername = async () => {
    if (!newUsername || !passwordForUsername) {
      Alert.alert("Error", "Todos los campos son requeridos");
      return;
    }

    setIsLoading(true);
    const result = await updateUsername(newUsername, passwordForUsername);
    setIsLoading(false);

    if (result.success) {
      Alert.alert("Éxito", "Nombre de usuario actualizado correctamente");
      setModalVisible(null);
      resetFields();
    } else {
      Alert.alert(
        "Error",
        result.error || "Error al actualizar nombre de usuario"
      );
    }
  };

  const handleChangeEmail = async () => {
    if (!newEmail || !passwordForEmail) {
      Alert.alert("Error", "Todos los campos son requeridos");
      return;
    }

    setIsLoading(true);
    const result = await updateEmail(newEmail, passwordForEmail);
    setIsLoading(false);

    if (result.success) {
      Alert.alert("Éxito", "Correo electrónico actualizado correctamente");
      setModalVisible(null);
      resetFields();
    } else {
      Alert.alert("Error", result.error || "Error al actualizar correo");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View
        style={{
          flex: 1,
          paddingHorizontal: 16,
          paddingTop: 16,
        }}
      >
        {/* Título */}
        <Text
          style={{
            fontSize: 20,
            fontWeight: "600",
            color: "#000",
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          Mi cuenta
        </Text>

        {/* Avatar + Bienvenida */}
        <View
          style={{
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: "#E5E5E5",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
            }}
          >
            <Ionicons name="person" size={48} color="#7A7A7A" />
          </View>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: "#000",
              textAlign: "center",
              marginBottom: 4,
            }}
          >
            Bienvenido {user?.username}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: "#666",
              textAlign: "center",
            }}
          >
            {user?.email}
          </Text>
        </View>

        {/* Botones de acciones */}
        <View
          style={{
            gap: 12,
          }}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              backgroundColor: "#5A371C",
              borderRadius: 24,
              paddingVertical: 12,
              paddingHorizontal: 16,
              alignItems: "center",
            }}
            onPress={() => setModalVisible("password")}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontWeight: "600",
                fontSize: 14,
                textAlign: "center",
              }}
            >
              Cambiar Contraseña
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              backgroundColor: "#5A371C",
              borderRadius: 24,
              paddingVertical: 12,
              paddingHorizontal: 16,
              alignItems: "center",
            }}
            onPress={() => setModalVisible("username")}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontWeight: "600",
                fontSize: 14,
                textAlign: "center",
              }}
            >
              Cambiar Nombre de Usuario
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              backgroundColor: "#5A371C",
              borderRadius: 24,
              paddingVertical: 12,
              paddingHorizontal: 16,
              alignItems: "center",
            }}
            onPress={() => setModalVisible("email")}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontWeight: "600",
                fontSize: 14,
                textAlign: "center",
              }}
            >
              Cambiar Correo Electrónico
            </Text>
          </TouchableOpacity>
        </View>

        {/* Botón Cerrar Sesión al fondo */}
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            paddingBottom: 32,
          }}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              backgroundColor: "#DC2626",
              borderRadius: 24,
              paddingVertical: 14,
              paddingHorizontal: 16,
              alignItems: "center",
            }}
            onPress={handleLogout}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontWeight: "600",
                fontSize: 15,
                textAlign: "center",
              }}
            >
              Cerrar Sesión
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Modal para cambiar contraseña */}
      <Modal
        visible={modalVisible === "password"}
        transparent={true}
        animationType="fade"
        onRequestClose={() => {
          setModalVisible(null);
          resetFields();
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 24,
              width: "100%",
              maxWidth: 400,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: "600",
                marginBottom: 20,
                textAlign: "center",
              }}
            >
              Cambiar Contraseña
            </Text>

            <TextInput
              placeholder="Contraseña actual"
              secureTextEntry
              value={currentPassword}
              onChangeText={setCurrentPassword}
              style={{
                borderWidth: 1,
                borderColor: "#D1D5DB",
                borderRadius: 8,
                padding: 12,
                marginBottom: 12,
                fontSize: 16,
              }}
            />

            <TextInput
              placeholder="Nueva contraseña"
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
              style={{
                borderWidth: 1,
                borderColor: "#D1D5DB",
                borderRadius: 8,
                padding: 12,
                marginBottom: 12,
                fontSize: 16,
              }}
            />

            <TextInput
              placeholder="Confirmar nueva contraseña"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              style={{
                borderWidth: 1,
                borderColor: "#D1D5DB",
                borderRadius: 8,
                padding: 12,
                marginBottom: 20,
                fontSize: 16,
              }}
            />

            <View style={{ flexDirection: "row", gap: 12 }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: "#E5E5E5",
                  borderRadius: 8,
                  paddingVertical: 12,
                  alignItems: "center",
                }}
                onPress={() => {
                  setModalVisible(null);
                  resetFields();
                }}
              >
                <Text style={{ fontWeight: "600", fontSize: 16 }}>
                  Cancelar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: "#5A371C",
                  borderRadius: 8,
                  paddingVertical: 12,
                  alignItems: "center",
                  opacity: isLoading ? 0.6 : 1,
                }}
                onPress={handleChangePassword}
                disabled={isLoading}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontWeight: "600",
                    fontSize: 16,
                  }}
                >
                  {isLoading ? "Guardando..." : "Guardar"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal para cambiar username */}
      <Modal
        visible={modalVisible === "username"}
        transparent={true}
        animationType="fade"
        onRequestClose={() => {
          setModalVisible(null);
          resetFields();
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 24,
              width: "100%",
              maxWidth: 400,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: "600",
                marginBottom: 20,
                textAlign: "center",
              }}
            >
              Cambiar Nombre de Usuario
            </Text>

            <TextInput
              placeholder="Nuevo nombre de usuario"
              value={newUsername}
              onChangeText={setNewUsername}
              autoCapitalize="none"
              style={{
                borderWidth: 1,
                borderColor: "#D1D5DB",
                borderRadius: 8,
                padding: 12,
                marginBottom: 12,
                fontSize: 16,
              }}
            />

            <TextInput
              placeholder="Confirma tu contraseña"
              secureTextEntry
              value={passwordForUsername}
              onChangeText={setPasswordForUsername}
              style={{
                borderWidth: 1,
                borderColor: "#D1D5DB",
                borderRadius: 8,
                padding: 12,
                marginBottom: 20,
                fontSize: 16,
              }}
            />

            <View style={{ flexDirection: "row", gap: 12 }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: "#E5E5E5",
                  borderRadius: 8,
                  paddingVertical: 12,
                  alignItems: "center",
                }}
                onPress={() => {
                  setModalVisible(null);
                  resetFields();
                }}
              >
                <Text style={{ fontWeight: "600", fontSize: 16 }}>
                  Cancelar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: "#5A371C",
                  borderRadius: 8,
                  paddingVertical: 12,
                  alignItems: "center",
                  opacity: isLoading ? 0.6 : 1,
                }}
                onPress={handleChangeUsername}
                disabled={isLoading}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontWeight: "600",
                    fontSize: 16,
                  }}
                >
                  {isLoading ? "Guardando..." : "Guardar"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal para cambiar email */}
      <Modal
        visible={modalVisible === "email"}
        transparent={true}
        animationType="fade"
        onRequestClose={() => {
          setModalVisible(null);
          resetFields();
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 24,
              width: "100%",
              maxWidth: 400,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: "600",
                marginBottom: 20,
                textAlign: "center",
              }}
            >
              Cambiar Correo Electrónico
            </Text>

            <TextInput
              placeholder="Nuevo correo electrónico"
              value={newEmail}
              onChangeText={setNewEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={{
                borderWidth: 1,
                borderColor: "#D1D5DB",
                borderRadius: 8,
                padding: 12,
                marginBottom: 12,
                fontSize: 16,
              }}
            />

            <TextInput
              placeholder="Confirma tu contraseña"
              secureTextEntry
              value={passwordForEmail}
              onChangeText={setPasswordForEmail}
              style={{
                borderWidth: 1,
                borderColor: "#D1D5DB",
                borderRadius: 8,
                padding: 12,
                marginBottom: 20,
                fontSize: 16,
              }}
            />

            <View style={{ flexDirection: "row", gap: 12 }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: "#E5E5E5",
                  borderRadius: 8,
                  paddingVertical: 12,
                  alignItems: "center",
                }}
                onPress={() => {
                  setModalVisible(null);
                  resetFields();
                }}
              >
                <Text style={{ fontWeight: "600", fontSize: 16 }}>
                  Cancelar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: "#5A371C",
                  borderRadius: 8,
                  paddingVertical: 12,
                  alignItems: "center",
                  opacity: isLoading ? 0.6 : 1,
                }}
                onPress={handleChangeEmail}
                disabled={isLoading}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontWeight: "600",
                    fontSize: 16,
                  }}
                >
                  {isLoading ? "Guardando..." : "Guardar"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
