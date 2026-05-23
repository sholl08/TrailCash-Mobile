import {
  View,
  Text,
} from "react-native";

import {
  Mountain,
} from "lucide-react-native";

import {
  useEffect,
} from "react";

import {
  router,
} from "expo-router";

export default function SplashScreen() {
  useEffect(() => {
    const timer =
      setTimeout(() => {
        router.replace(
          "/auth/login"
        );
      }, 2500);

    return () =>
      clearTimeout(timer);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor:
          "#22C55E",
        justifyContent:
          "center",
        alignItems:
          "center",
      }}
    >
      {/* LOGO */}

      <View
        style={{
          width: 110,
          height: 110,
          borderRadius: 55,
          backgroundColor:
            "white",
          justifyContent:
            "center",
          alignItems:
            "center",
          marginBottom: 24,
        }}
      >
        <Mountain
          size={52}
          color="#22C55E"
        />
      </View>

      {/* TITLE */}

      <Text
        style={{
          fontSize: 34,
          fontWeight: "800",
          color: "white",
        }}
      >
        TrailCash
      </Text>

      <Text
        style={{
          color:
            "#DCFCE7",
          marginTop: 8,
          fontSize: 15,
        }}
      >
        Hiking Expense Tracker
      </Text>
    </View>
  );
}