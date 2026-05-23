import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  Pressable,
} from "react-native";

import {
  useLocalSearchParams,
  router,
} from "expo-router";

import {
  useFocusEffect,
} from "@react-navigation/native";
import { useCallback, useState } from "react";

import { Plus } from "lucide-react-native";

import { dummyTrips } from "../../data/dummyTrips";

import TransactionCard from "../../components/cards/TransactionCard";

import {
  getTransactions,
} from "../../services/storage/transactionStorage";

import {
  deleteTransaction,
} from "../../services/storage/transactionStorage";


export default function TripDetailScreen() {
  const { id } = useLocalSearchParams();

  const [transactions, setTransactions] = useState<any[]>(
    []
  );

  const trip = dummyTrips.find(
    (item) => item.id === id
  );

  // Load transaction dari AsyncStorage
  const loadTransactions = async () => {
    const data = await getTransactions();

    const filteredTransactions = data.filter(
      (item: any) => item.tripId === id
    );

    setTransactions(filteredTransactions);
  };
  
  const handleDeleteTransaction = async (
  transactionId: string
) => {
  await deleteTransaction(transactionId);

  loadTransactions();
};

  // Auto refresh saat screen dibuka
  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, [])
  );

  // Hitung total otomatis
  const totalExpense = transactions.reduce(
    (total, item) => total + item.amount,
    0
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
        {/* Header */}

        <View
          style={{
            marginBottom: 24,
          }}
        >
          <Text
            style={{
              fontSize: 30,
              fontWeight: "700",
              color: "#0F172A",
            }}
          >
            {trip?.name}
          </Text>

          <Text
            style={{
              color: "#64748B",
              marginTop: 8,
            }}
          >
            {trip?.date}
          </Text>
        </View>

        {/* Total Card */}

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
            Rp {totalExpense.toLocaleString("id-ID")}
          </Text>
        </View>

        {/* Transaction Title */}

        <Text
          style={{
            fontSize: 20,
            fontWeight: "600",
            marginBottom: 16,
            color: "#0F172A",
          }}
        >
          Daftar Pengeluaran
        </Text>

        {/* Empty State */}

        {transactions.length === 0 ? (
          <View
            style={{
              marginTop: 40,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "#94A3B8",
                fontSize: 16,
              }}
            >
              Belum ada pengeluaran
            </Text>
          </View>
        ) : (
          <FlatList
            data={transactions}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
                <TransactionCard
                    id={item.id}
                    title={item.title}
                    category={item.category}
                    amount={item.amount}
                    onDelete={() =>
                        handleDeleteTransaction(item.id)
                    }
                />
             )}
            />
        )}

        {/* Floating Button */}

        <Pressable
          onPress={() =>
            router.push(
              `/transaction/add?tripId=${id}`
            )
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