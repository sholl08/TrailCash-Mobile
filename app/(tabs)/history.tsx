import {
  View,
  Text,
  FlatList,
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

import TransactionCard from "../../components/cards/TransactionCard";

import {
  getTransactions,
  deleteTransaction,
} from "../../services/storage/transactionStorage";

export default function HistoryScreen() {
  const [
    transactions,
    setTransactions,
  ] = useState<any[]>([]);

  const loadTransactions =
    async () => {
      try {
        const data =
          await getTransactions();

        const sorted =
          data.sort(
            (
              a: any,
              b: any
            ) =>
              Number(b.id) -
              Number(a.id)
          );

        setTransactions(
          sorted
        );
      } catch (error) {
        console.log(error);
      }
    };

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, [])
  );

  const handleDelete = (
    id: string
  ) => {
    Alert.alert(
      "Hapus Transaksi",
      "Yakin ingin menghapus transaksi ini?",
      [
        {
          text: "Batal",
          style: "cancel",
        },

        {
          text: "Hapus",
          style:
            "destructive",

          onPress:
            async () => {
              await deleteTransaction(
                id
              );

              loadTransactions();
            },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor:
          "#F8FAFC",
      }}
    >
      <View
        style={{
          flex: 1,
          padding: 20,
        }}
      >
        {/* HEADER */}

        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: "#0F172A",
            marginBottom: 24,
          }}
        >
          Riwayat
        </Text>

        {/* LIST */}

        <FlatList
          data={transactions}
          keyExtractor={(
            item
          ) =>
            item.id.toString()
          }
          showsVerticalScrollIndicator={
            false
          }
          renderItem={({
            item,
          }) => (
            <TransactionCard
              title={
                item.title ||
                "Tanpa Judul"
              }
              amount={Number(
                item.amount || 0
              )}
              category={
                item.category ||
                "Lainnya"
              }
              date={
                item.date ||
                "-"
              }
              onDelete={() =>
                handleDelete(
                  item.id
                )
              }
            />
          )}
          ListEmptyComponent={
            <View
              style={{
                marginTop: 120,
                alignItems:
                  "center",
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight:
                    "600",
                  color:
                    "#94A3B8",
                }}
              >
                Belum ada
                transaksi
              </Text>

              <Text
                style={{
                  color:
                    "#CBD5E1",
                  marginTop: 6,
                }}
              >
                Tambahkan
                transaksi dulu 🚀
              </Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}