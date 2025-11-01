import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { createContext, useContext, useEffect, useState } from "react";

export interface User {
  id: string;
  username: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  register: (
    username: string,
    email: string,
    password: string
  ) => Promise<boolean>;
  logout: () => Promise<void>;
  updatePassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<{ success: boolean; error?: string }>;
  updateUsername: (
    newUsername: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  updateEmail: (
    newEmail: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USERS: "@QuizSprint:users",
  CURRENT_USER: "@QuizSprint:currentUser",
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar usuario actual al iniciar
  useEffect(() => {
    loadCurrentUser();
  }, []);

  const loadCurrentUser = async () => {
    try {
      const userJson = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      if (userJson) {
        const userData = JSON.parse(userJson);
        setUser(userData);
      }
    } catch (error) {
      console.error("Error loading current user:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (
    username: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    try {
      // Validar campos
      if (!username.trim() || !email.trim() || !password.trim()) {
        return false;
      }

      // Obtener usuarios existentes
      const usersJson = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      const users: any[] = usersJson ? JSON.parse(usersJson) : [];

      // Verificar si el usuario ya existe
      const userExists = users.some(
        (u) =>
          u.username.toLowerCase() === username.toLowerCase() ||
          u.email.toLowerCase() === email.toLowerCase()
      );

      if (userExists) {
        return false;
      }

      // Crear nuevo usuario
      const newUser = {
        id: Date.now().toString(),
        username,
        email,
        password, // En producción, esto debería estar hasheado
        createdAt: new Date().toISOString(),
      };

      // Guardar usuario
      users.push(newUser);
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

      // Iniciar sesión automáticamente
      const userSession: User = {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
      };

      await AsyncStorage.setItem(
        STORAGE_KEYS.CURRENT_USER,
        JSON.stringify(userSession)
      );

      setUser(userSession);
      return true;
    } catch (error) {
      console.error("Error registering user:", error);
      return false;
    }
  };

  const login = async (
    username: string,
    password: string
  ): Promise<boolean> => {
    try {
      // Validar campos
      if (!username.trim() || !password.trim()) {
        return false;
      }

      // Obtener usuarios
      const usersJson = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      if (!usersJson) {
        return false;
      }

      const users = JSON.parse(usersJson);
      const foundUser = users.find(
        (u: any) =>
          u.username.toLowerCase() === username.toLowerCase() &&
          u.password === password
      );

      if (!foundUser) {
        return false;
      }

      // Guardar sesión
      const userSession: User = {
        id: foundUser.id,
        username: foundUser.username,
        email: foundUser.email,
      };

      await AsyncStorage.setItem(
        STORAGE_KEYS.CURRENT_USER,
        JSON.stringify(userSession)
      );

      setUser(userSession);
      return true;
    } catch (error) {
      console.error("Error logging in:", error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      setUser(null);
      router.replace("/auth/login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const updatePassword = async (
    currentPassword: string,
    newPassword: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!user) {
        return { success: false, error: "No hay usuario autenticado" };
      }

      if (!currentPassword.trim() || !newPassword.trim()) {
        return { success: false, error: "Todos los campos son requeridos" };
      }

      if (newPassword.length < 6) {
        return {
          success: false,
          error: "La nueva contraseña debe tener al menos 6 caracteres",
        };
      }

      // Obtener usuarios
      const usersJson = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      if (!usersJson) {
        return { success: false, error: "Error al cargar usuarios" };
      }

      const users = JSON.parse(usersJson);
      const userIndex = users.findIndex((u: any) => u.id === user.id);

      if (userIndex === -1) {
        return { success: false, error: "Usuario no encontrado" };
      }

      // Verificar contraseña actual
      if (users[userIndex].password !== currentPassword) {
        return { success: false, error: "La contraseña actual es incorrecta" };
      }

      // Actualizar contraseña
      users[userIndex].password = newPassword;
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

      return { success: true };
    } catch (error) {
      console.error("Error updating password:", error);
      return { success: false, error: "Error al actualizar contraseña" };
    }
  };

  const updateUsername = async (
    newUsername: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!user) {
        return { success: false, error: "No hay usuario autenticado" };
      }

      if (!newUsername.trim() || !password.trim()) {
        return { success: false, error: "Todos los campos son requeridos" };
      }

      if (newUsername.length < 3) {
        return {
          success: false,
          error: "El nombre de usuario debe tener al menos 3 caracteres",
        };
      }

      // Obtener usuarios
      const usersJson = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      if (!usersJson) {
        return { success: false, error: "Error al cargar usuarios" };
      }

      const users = JSON.parse(usersJson);
      const userIndex = users.findIndex((u: any) => u.id === user.id);

      if (userIndex === -1) {
        return { success: false, error: "Usuario no encontrado" };
      }

      // Verificar contraseña
      if (users[userIndex].password !== password) {
        return { success: false, error: "Contraseña incorrecta" };
      }

      // Verificar si el username ya existe
      const usernameExists = users.some(
        (u: any) =>
          u.username.toLowerCase() === newUsername.toLowerCase() &&
          u.id !== user.id
      );

      if (usernameExists) {
        return {
          success: false,
          error: "Este nombre de usuario ya está en uso",
        };
      }

      // Actualizar username
      users[userIndex].username = newUsername;
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

      // Actualizar sesión
      const updatedUser: User = {
        ...user,
        username: newUsername,
      };
      await AsyncStorage.setItem(
        STORAGE_KEYS.CURRENT_USER,
        JSON.stringify(updatedUser)
      );
      setUser(updatedUser);

      return { success: true };
    } catch (error) {
      console.error("Error updating username:", error);
      return { success: false, error: "Error al actualizar nombre de usuario" };
    }
  };

  const updateEmail = async (
    newEmail: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!user) {
        return { success: false, error: "No hay usuario autenticado" };
      }

      if (!newEmail.trim() || !password.trim()) {
        return { success: false, error: "Todos los campos son requeridos" };
      }

      if (!newEmail.includes("@")) {
        return { success: false, error: "El email no es válido" };
      }

      // Obtener usuarios
      const usersJson = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      if (!usersJson) {
        return { success: false, error: "Error al cargar usuarios" };
      }

      const users = JSON.parse(usersJson);
      const userIndex = users.findIndex((u: any) => u.id === user.id);

      if (userIndex === -1) {
        return { success: false, error: "Usuario no encontrado" };
      }

      // Verificar contraseña
      if (users[userIndex].password !== password) {
        return { success: false, error: "Contraseña incorrecta" };
      }

      // Verificar si el email ya existe
      const emailExists = users.some(
        (u: any) =>
          u.email.toLowerCase() === newEmail.toLowerCase() && u.id !== user.id
      );

      if (emailExists) {
        return { success: false, error: "Este email ya está en uso" };
      }

      // Actualizar email
      users[userIndex].email = newEmail;
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

      // Actualizar sesión
      const updatedUser: User = {
        ...user,
        email: newEmail,
      };
      await AsyncStorage.setItem(
        STORAGE_KEYS.CURRENT_USER,
        JSON.stringify(updatedUser)
      );
      setUser(updatedUser);

      return { success: true };
    } catch (error) {
      console.error("Error updating email:", error);
      return { success: false, error: "Error al actualizar email" };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        updatePassword,
        updateUsername,
        updateEmail,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
