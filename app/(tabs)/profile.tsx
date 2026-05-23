import {
  View,
  Text,
  Pressable,
  Image,
  Alert,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  useFocusEffect,
} from "@react-navigation/native";

import {
  useCallback,
  useState,
} from "react";

import {
  Mountain,
  Wallet,
  Receipt,
  LogOut,
  User,
} from "lucide-react-native";

import { router } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  getTrips,
} from "../../services/storage/tripStorage";

import {
  getTransactions,
} from "../../services/storage/transactionStorage";

import {
  logoutSession,
} from "../../services/storage/authStorage";

export default function ProfileScreen() {
  const [user, setUser] =
    useState<any>(null);

  const [tripCount, setTripCount] =
    useState(0);

  const [transactionCount,
    setTransactionCount,
  ] = useState(0);

  const [totalExpense,
    setTotalExpense,
  ] = useState(0);

  const loadProfileData =
    async () => {
      try {
        // USER
        const userData =
          await AsyncStorage.getItem(
            "@user"
          );

        if (userData) {
          setUser(
            JSON.parse(userData)
          );
        }

        // TRIPS
        const trips =
          await getTrips();

        setTripCount(
          trips.length
        );

        // TRANSACTIONS
        const transactions =
          await getTransactions();

        setTransactionCount(
          transactions.length
        );

        // TOTAL EXPENSE
        const expense =
          transactions.reduce(
            (
              total: number,
              item: any
            ) =>
              total +
              Number(
                item.amount || 0
              ),
            0
          );

        setTotalExpense(expense);
      } catch (error) {
        console.log(error);
      }
    };

  useFocusEffect(
    useCallback(() => {
      loadProfileData();
    }, [])
  );

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Yakin ingin keluar?",
      [
        {
          text: "Batal",
          style: "cancel",
        },

        {
          text: "Logout",

          style: "destructive",

          onPress: async () => {
            await logoutSession();

            router.replace(
              "/auth/login"
            );
          },
        },
      ]
    );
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
          padding: 24,
        }}
      >
        {/* HEADER */}

        <Text
          style={{
            fontSize: 30,
            fontWeight: "700",
            color: "#0F172A",

            marginBottom: 24,
          }}
        >
          Profil
        </Text>

        {/* PROFILE CARD */}

        <View
          style={{
            backgroundColor:
              "white",

            borderRadius: 24,

            padding: 24,

            alignItems: "center",

            marginBottom: 24,

            shadowColor: "#000",

            shadowOffset: {
              width: 0,
              height: 2,
            },

            shadowOpacity: 0.05,

            shadowRadius: 6,

            elevation: 3,
          }}
        >
          <View
            style={{
              width: 90,
              height: 90,

              borderRadius: 45,

              backgroundColor:
                "#DCFCE7",

              justifyContent:
                "center",

              alignItems: "center",

              marginBottom: 16,
            }}
          >
            <User
              size={40}
              color="#22C55E"
            />
          </View>

          <Text
            style={{
              fontSize: 22,
              fontWeight: "700",

              color: "#0F172A",
            }}
          >
            {user?.name ||
              "Pendaki"}
          </Text>

          <Text
            style={{
              color: "#64748B",

              marginTop: 6,
            }}
          >
            {user?.email ||
              "user@email.com"}
          </Text>
        </View>

        {/* STATS */}

        <View
          style={{
            flexDirection: "row",

            justifyContent:
              "space-between",

            marginBottom: 16,
          }}
        >
          {/* TRIP */}

          <View
            style={{
              width: "31%",

              backgroundColor:
                "white",

              borderRadius: 20,

              padding: 16,

              alignItems: "center",

              shadowColor: "#000",

              shadowOffset: {
                width: 0,
                height: 2,
              },

              shadowOpacity: 0.05,

              shadowRadius: 6,

              elevation: 3,
            }}
          >
            <Mountain
              size={28}
              color="#22C55E"
            />

            <Text
              style={{
                fontSize: 24,

                fontWeight: "700",

                marginTop: 10,

                color: "#0F172A",
              }}
            >
              {tripCount}
            </Text>

            <Text
              style={{
                fontSize: 12,

                color: "#64748B",

                marginTop: 4,
              }}
            >
              Pendakian
            </Text>
          </View>

          {/* TRANSACTION */}

          <View
            style={{
              width: "31%",

              backgroundColor:
                "white",

              borderRadius: 20,

              padding: 16,

              alignItems: "center",

              shadowColor: "#000",

              shadowOffset: {
                width: 0,
                height: 2,
              },

              shadowOpacity: 0.05,

              shadowRadius: 6,

              elevation: 3,
            }}
          >
            <Receipt
              size={28}
              color="#3B82F6"
            />

            <Text
              style={{
                fontSize: 24,

                fontWeight: "700",

                marginTop: 10,

                color: "#0F172A",
              }}
            >
              {transactionCount}
            </Text>

            <Text
              style={{
                fontSize: 12,

                color: "#64748B",

                marginTop: 4,
              }}
            >
              Transaksi
            </Text>
          </View>

          {/* EXPENSE */}

          <View
            style={{
              width: "31%",

              backgroundColor:
                "white",

              borderRadius: 20,

              padding: 16,

              alignItems: "center",

              shadowColor: "#000",

              shadowOffset: {
                width: 0,
                height: 2,
              },

              shadowOpacity: 0.05,

              shadowRadius: 6,

              elevation: 3,
            }}
          >
            <Wallet
              size={28}
              color="#EF4444"
            />

            <Text
              style={{
                fontSize: 16,

                fontWeight: "700",

                marginTop: 10,

                color: "#0F172A",
              }}
            >
              Rp{" "}
              {totalExpense.toLocaleString(
                "id-ID"
              )}
            </Text>

            <Text
              style={{
                fontSize: 12,

                color: "#64748B",

                marginTop: 4,
              }}
            >
              Expense
            </Text>
          </View>
        </View>

        {/* ABOUT */}

        <View
          style={{
            backgroundColor:
              "white",

            borderRadius: 20,

            padding: 20,

            marginBottom: 20,

            shadowColor: "#000",

            shadowOffset: {
              width: 0,
              height: 2,
            },

            shadowOpacity: 0.05,

            shadowRadius: 6,

            elevation: 3,
          }}
        >
          <Text
            style={{
              fontSize: 18,

              fontWeight: "700",

              color: "#0F172A",

              marginBottom: 8,
            }}
          >
            Tentang Aplikasi
          </Text>

          <Text
            style={{
              color: "#64748B",

              lineHeight: 22,
            }}
          >
            TrailCash membantu
            pendaki mencatat
            pengeluaran dan
            perjalanan pendakian
            secara praktis dan
            realtime.
          </Text>
        </View>

        {/* LOGOUT */}

        <Pressable
          onPress={handleLogout}
          style={{
            backgroundColor:
              "#EF4444",

            padding: 18,

            borderRadius: 18,

            flexDirection: "row",

            justifyContent:
              "center",

            alignItems: "center",

            gap: 8,
          }}
        >
          <LogOut
            size={20}
            color="white"
          />

          <Text
            style={{
              color: "white",

              fontWeight: "700",

              fontSize: 16,
            }}
          >
            Logout
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}