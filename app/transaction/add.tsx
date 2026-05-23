import { router } from "expo-router";

import {
  addTransaction,
} from "../../services/storage/transactionStorage";
import {
  View,
  Text,
  SafeAreaView,
  Alert,
} from "react-native";

import { useState } from "react";
import { useLocalSearchParams } from "expo-router";

import InputField from "../../components/forms/InputField";
import PrimaryButton from "../../components/ui/PrimaryButton";

export default function AddTransactionScreen() {
  const { tripId } = useLocalSearchParams();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  const handleAddTransaction = async () => {
  if (!title || !category || !amount) {
    Alert.alert("Error", "Semua field wajib diisi");
    return;
  }

  const newTransaction = {
    id: Date.now().toString(),
    tripId,
    title,
    category,
    amount: Number(amount),
  };

  await addTransaction(newTransaction);

  Alert.alert(
    "Berhasil",
    "Pengeluaran berhasil ditambahkan"
  );

  router.back();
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
          padding: 20,
        }}
      >
        {/* Header */}

        <View
          style={{
            marginBottom: 28,
          }}
        >
          <Text
            style={{
              fontSize: 30,
              fontWeight: "700",
              color: "#0F172A",
            }}
          >
            Tambah Pengeluaran
          </Text>

          <Text
            style={{
              color: "#64748B",
              marginTop: 8,
            }}
          >
            Catat pengeluaran pendakianmu
          </Text>
        </View>

        {/* Form */}

        <InputField
          placeholder="Nama Pengeluaran"
          value={title}
          onChangeText={setTitle}
        />

        <InputField
          placeholder="Kategori"
          value={category}
          onChangeText={setCategory}
        />

        <InputField
          placeholder="Nominal"
          value={amount}
          onChangeText={setAmount}
        />

        <PrimaryButton
          title="Simpan Pengeluaran"
          onPress={handleAddTransaction}
        />
      </View>
    </SafeAreaView>
  );
}