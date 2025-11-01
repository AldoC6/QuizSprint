import { FormRegister } from "@/components/auth/FormRegister";
import React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F7FA" }}>
        <FormRegister />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
