import { Tabs } from "expo-router";

import {
  House,
  Mountain,
  History,
  User,
} from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor:
          "#22C55E",

        tabBarInactiveTintColor:
          "#94A3B8",

        tabBarStyle: {
          backgroundColor: "#FFFFFF",

          height: 85,

          paddingTop: 8,

          paddingBottom: 10,

          borderTopWidth: 0,

          elevation: 10,

          shadowColor: "#000",

          shadowOffset: {
            width: 0,
            height: -2,
          },

          shadowOpacity: 0.05,

          shadowRadius: 8,
        },

        tabBarLabelStyle: {
          fontSize: 12,

          marginBottom: 4,
        },
      }}
    >
      {/* BERANDA */}

      <Tabs.Screen
        name="index"
        options={{
          title: "Beranda",

          tabBarIcon: ({
            color,
            size,
          }) => (
            <House
              color={color}
              size={size}
            />
          ),
        }}
      />

      {/* PENDAKIAN */}

      <Tabs.Screen
        name="trips"
        options={{
          title: "Pendakian",

          tabBarIcon: ({
            color,
            size,
          }) => (
            <Mountain
              color={color}
              size={size}
            />
          ),
        }}
      />

      {/* RIWAYAT */}

      <Tabs.Screen
        name="history"
        options={{
          title: "Riwayat",

          tabBarIcon: ({
            color,
            size,
          }) => (
            <History
              color={color}
              size={size}
            />
          ),
        }}
      />

      {/* PROFIL */}

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",

          tabBarIcon: ({
            color,
            size,
          }) => (
            <User
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}