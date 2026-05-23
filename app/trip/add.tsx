import {
  View,
  Text,
  SafeAreaView,
  Alert,
} from "react-native";

import { useState } from "react";

import { router } from "expo-router";

import InputField from "../../components/forms/InputField";
import PrimaryButton from "../../components/ui/PrimaryButton";

import {
  addTrip,
} from "../../services/storage/tripStorage";

export default function AddTripScreen() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const handleAddTrip = async () => {
    if (!name || !date) {
      Alert.alert("Error", "Nama dan tanggal wajib diisi");
      return;
    }

    const newTrip = {
      id: Date.now().toString(),
      name,
      date,
      note,
      totalExpence: 0,
    };

    await addTrip(newTrip);

    Alert.alert(
      "Berhasil",
      "Pendakian berhasil ditambahkan"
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
            Tambah Pendakian
          </Text>

          <Text
            style={{
              color: "#64748B",
              marginTop: 8,
            }}
          >
            Buat trip pendakian baru
          </Text>
        </View>

        {/* Form */}

        <InputField
          placeholder="Nama Gunung"
          value={name}
          onChangeText={setName}
        />

        <InputField
          placeholder="Tanggal Pendakian"
          value={date}
          onChangeText={setDate}
        />

        <InputField
          placeholder="Catatan"
          value={note}
          onChangeText={setNote}
        />

        <PrimaryButton
          title="Simpan Pendakian"
          onPress={handleAddTrip}
        />
      </View>
    </SafeAreaView>
  );
}