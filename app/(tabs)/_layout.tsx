import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
          },
          default: {},
        }),
      }}
    >
      <Tabs.Screen
        name="home/index"
        options={{
          title: 'Inicio',
          tabBarIcon: () => (
            <MaterialIcons name="home" size={24} color="black" />
          ),
        }}
      />
      <Tabs.Screen
        name="score/index"
        options={{
          title: 'Puntaje',
          tabBarIcon: () => (
            <FontAwesome name="star" size={24} color="black" />
          ),
        }}
      />
      <Tabs.Screen
        name="account/index"
        options={{
          title: 'Cuenta',
          tabBarIcon: () => (
            <MaterialCommunityIcons
              name="account"
              size={24}
              color="black"
            />
          ),
        }}
      />
    </Tabs>
  );
}
