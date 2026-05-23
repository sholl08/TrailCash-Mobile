import {
  View,
  Text,
  FlatList,
  Pressable,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  useFocusEffect,
} from "@react-navigation/native";

import {
  useState,
  useCallback,
} from "react";

import { router } from "expo-router";

import { Plus } from "lucide-react-native";

import TripCard from "../../components/cards/TripCard";

import {
  getTrips,
} from "../../services/storage/tripStorage";

export default function TripScreen() {
  const [trips, setTrips] =
    useState<any[]>([]);

  const loadTrips = async () => {
    const data = await getTrips();

    setTrips(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadTrips();
    }, [])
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
          paddingBottom: 100,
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
          Daftar Pendakian
        </Text>

        {/* LIST */}

        <FlatList
          data={trips}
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
            />
          )}
        />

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
          <Plus
            color="white"
            size={30}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}