import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  Mail,
  Lock,
} from "lucide-react-native";

import { router } from "expo-router";

import {
  loginSession,
} from "../../services/storage/authStorage";

import {
  useState,
} from "react";

export default function LoginScreen() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(
        "Peringatan",
        "Semua field wajib diisi"
      );
      return;
    }

    await loginSession();

    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#F8FAFC",
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          padding: 24,
        }}
      >
        {/* LOGO */}

        <View
          style={{
            alignItems: "center",
            marginBottom: 50,
          }}
        >
          <Text
            style={{
              fontSize: 42,
              marginBottom: 12,
            }}
          >
            ⛰️
          </Text>

          <Text
            style={{
              fontSize: 32,
              fontWeight: "700",
              color: "#22C55E",
            }}
          >
            TrailCash
          </Text>

          <Text
            style={{
              color: "#64748B",
              marginTop: 8,
              fontSize: 16,
            }}
          >
            Catat pengeluaran pendakianmu
          </Text>
        </View>

        {/* EMAIL */}

        <View
          style={{
            marginBottom: 18,
          }}
        >
          <Text
            style={{
              marginBottom: 8,
              color: "#0F172A",
              fontWeight: "600",
            }}
          >
            Email
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",

              backgroundColor: "white",
              borderRadius: 16,
              paddingHorizontal: 16,
              height: 58,

              borderWidth: 1,
              borderColor: "#E2E8F0",
            }}
          >
            <Mail
              size={20}
              color="#94A3B8"
            />

            <TextInput
              placeholder="Masukkan email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={{
                flex: 1,
                marginLeft: 12,
                fontSize: 16,
              }}
            />
          </View>
        </View>

        {/* PASSWORD */}

        <View
          style={{
            marginBottom: 28,
          }}
        >
          <Text
            style={{
              marginBottom: 8,
              color: "#0F172A",
              fontWeight: "600",
            }}
          >
            Password
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",

              backgroundColor: "white",
              borderRadius: 16,
              paddingHorizontal: 16,
              height: 58,

              borderWidth: 1,
              borderColor: "#E2E8F0",
            }}
          >
            <Lock
              size={20}
              color="#94A3B8"
            />

            <TextInput
              placeholder="Masukkan password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={{
                flex: 1,
                marginLeft: 12,
                fontSize: 16,
              }}
            />
          </View>
        </View>

        {/* BUTTON LOGIN */}

        <Pressable
          onPress={handleLogin}
          style={{
            backgroundColor: "#22C55E",
            height: 58,

            borderRadius: 18,

            justifyContent: "center",
            alignItems: "center",

            shadowColor: "#22C55E",
            shadowOffset: {
              width: 0,
              height: 6,
            },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 5,
          }}
        >
          <Text
            style={{
              color: "white",
              fontWeight: "700",
              fontSize: 18,
            }}
          >
            Masuk
          </Text>
        </Pressable>

        {/* REGISTER */}

        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 24,
          }}
        >
          <Text
            style={{
              color: "#64748B",
            }}
          >
            Belum punya akun?
          </Text>

          <Pressable
            onPress={() =>
              router.push(
                "/auth/register"
              )
            }
          >
            <Text
              style={{
                color: "#22C55E",
                fontWeight: "700",
                marginLeft: 6,
              }}
            >
              Daftar
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}