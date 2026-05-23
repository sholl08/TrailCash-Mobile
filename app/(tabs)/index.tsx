import {
  View,
  Text,
  FlatList,
  Pressable,
  TextInput,
  Alert,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import { Plus } from "lucide-react-native";

import { router } from "expo-router";

import {
  useFocusEffect,
} from "@react-navigation/native";

import {
  useState,
  useCallback,
} from "react";

import TripCard from "../../components/cards/TripCard";

import {
  getTrips,
  deleteTrip,
} from "../../services/storage/tripStorage";

import {
  getTransactions,
} from "../../services/storage/transactionStorage";

export default function HomeScreen() {
  const [trips, setTrips] = useState<any[]>([]);

  const [transactions, setTransactions] =
    useState<any[]>([]);

  const [search, setSearch] =
    useState("");

  // LOAD DATA

  const loadTrips = async () => {
    // LOAD TRIPS

    const tripData = await getTrips();

    const sortedTrips = tripData.sort(
      (a: any, b: any) =>
        Number(b.id) - Number(a.id)
    );

    setTrips(sortedTrips);

    // LOAD TRANSACTIONS

    const transactionData =
      await getTransactions();

    setTransactions(transactionData);
  };

  // AUTO REFRESH

  useFocusEffect(
    useCallback(() => {
      loadTrips();
    }, [])
  );

  // DELETE TRIP

  const handleDeleteTrip = (
    id: string
  ) => {
    Alert.alert(
      "Hapus Trip",
      "Yakin ingin menghapus trip ini?",
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Hapus",
          style: "destructive",

          onPress: async () => {
            await deleteTrip(id);

            loadTrips();
          },
        },
      ]
    );
  };

  // TOTAL EXPENSE

  const totalExpense = trips.reduce(
    (total, item) =>
      total + (item.totalExpense || 0),
    0
  );

  // TOTAL TRANSACTION

  const totalTransactions =
    transactions.length;

  // FAVORITE CATEGORY

  const categoryCount:
    Record<string, number> = {};

  transactions.forEach((item) => {
    categoryCount[item.category] =
      (categoryCount[item.category] || 0) +
      1;
  });

  const mostUsedCategory =
    Object.keys(categoryCount).reduce(
      (a, b) =>
        categoryCount[a] >
        categoryCount[b]
          ? a
          : b,
      "-"
    );

  // MOST EXPENSIVE TRIP

  const mostExpensiveTrip =
    trips.reduce(
      (prev, current) =>
        (prev.totalExpense || 0) >
        (current.totalExpense || 0)
          ? prev
          : current,
      {}
    );

  // SEARCH FILTER

  const filteredTrips = trips.filter(
    (item) =>
      item.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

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
          padding: 20,
        }}
      >
        {/* HEADER */}

        <View
          style={{
            marginBottom: 24,
          }}
        >
          <Text
            style={{
              fontSize: 28,
              fontWeight: "700",
              color: "#0F172A",
            }}
          >
            Halo, Pendaki 👋
          </Text>

          <Text
            style={{
              color: "#64748B",
              marginTop: 6,
            }}
          >
            Kelola pengeluaran pendakianmu
          </Text>
        </View>

        {/* SUMMARY CARD */}

        <View
          style={{
            backgroundColor: "#22C55E",
            borderRadius: 24,
            padding: 24,
            marginBottom: 24,
          }}
        >
          <Text
            style={{
              color: "#DCFCE7",
              marginBottom: 8,
            }}
          >
            Total Pengeluaran
          </Text>

          <Text
            style={{
              color: "white",
              fontSize: 32,
              fontWeight: "700",
            }}
          >
            Rp{" "}
            {(totalExpense || 0).toLocaleString(
              "id-ID"
            )}
          </Text>

          <Text
            style={{
              color: "#DCFCE7",
              marginTop: 8,
            }}
          >
            Dari {trips.length} pendakian
          </Text>
        </View>

        {/* STATISTICS */}

        <View
          style={{
            flexDirection: "row",
            justifyContent:
              "space-between",
            marginBottom: 24,
          }}
        >
          {/* TOTAL TRANSACTION */}

          <View
            style={{
              backgroundColor: "#FFFFFF",
              width: "48%",
              padding: 18,
              borderRadius: 20,

              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <Text
              style={{
                color: "#64748B",
                marginBottom: 8,
              }}
            >
              Total Transaksi
            </Text>

            <Text
              style={{
                fontSize: 26,
                fontWeight: "700",
                color: "#0F172A",
              }}
            >
              {totalTransactions}
            </Text>
          </View>

          {/* FAVORITE CATEGORY */}

          <View
            style={{
              backgroundColor: "#FFFFFF",
              width: "48%",
              padding: 18,
              borderRadius: 20,

              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <Text
              style={{
                color: "#64748B",
                marginBottom: 8,
              }}
            >
              Kategori Favorit
            </Text>

            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: "#22C55E",
              }}
            >
              {mostUsedCategory}
            </Text>
          </View>
        </View>

        {/* MOST EXPENSIVE TRIP */}

        <View
          style={{
            backgroundColor: "#FFFFFF",
            padding: 20,
            borderRadius: 24,
            marginBottom: 24,

            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text
            style={{
              color: "#64748B",
              marginBottom: 10,
            }}
          >
            Pendakian Termahal
          </Text>

          <Text
            style={{
              fontSize: 22,
              fontWeight: "700",
              color: "#0F172A",
            }}
          >
            {mostExpensiveTrip?.name || "-"}
          </Text>

          <Text
            style={{
              marginTop: 8,
              color: "#EF4444",
              fontWeight: "600",
            }}
          >
            Rp{" "}
            {(
              mostExpensiveTrip?.totalExpense ||
              0
            ).toLocaleString("id-ID")}
          </Text>
        </View>

        {/* SEARCH */}

        <View
          style={{
            marginBottom: 20,
          }}
        >
          <TextInput
            placeholder="Cari pendakian..."
            value={search}
            onChangeText={setSearch}
            style={{
              backgroundColor: "#FFFFFF",
              padding: 16,
              borderRadius: 18,

              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 3,
            }}
          />
        </View>

        {/* RECENT TRIPS */}

        <View
          style={{
            marginBottom: 16,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#0F172A",
            }}
          >
            Pendakian Terbaru
          </Text>
        </View>

        {/* EMPTY STATE */}

        {filteredTrips.length === 0 ? (
          <View
            style={{
              marginTop: 40,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#94A3B8",
                marginBottom: 8,
              }}
            >
              Tidak ada pendakian
            </Text>

            <Text
              style={{
                color: "#CBD5E1",
              }}
            >
              Tambahkan trip baru 🚀
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredTrips}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={
              false
            }
            renderItem={({ item }) => (
              <TripCard
                id={item.id}
                name={item.name}
                date={item.date}
                totalExpense={
                  item.totalExpense || 0
                }
                onDelete={() =>
                  handleDeleteTrip(item.id)
                }
              />
            )}
          />
        )}

        {/* FLOATING BUTTON */}

        <Pressable
          onPress={() =>
            router.push("/trip/add")
          }
          style={{
            position: "absolute",
            bottom: 30,
            right: 24,

            width: 64,
            height: 64,
            borderRadius: 32,

            backgroundColor: "#22C55E",

            justifyContent: "center",
            alignItems: "center",

            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 4,
            },
            shadowOpacity: 0.2,
            shadowRadius: 8,
            elevation: 5,
          }}
        >
          <Plus color="white" size={30} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}