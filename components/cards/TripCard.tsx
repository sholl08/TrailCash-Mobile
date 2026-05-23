import {
  View,
  Text,
  Pressable,
} from "react-native";

import {
  CalendarDays,
  Trash2,
} from "lucide-react-native";

import { router } from "expo-router";

type Props = {
  id: string;
  name: string;
  date: string;
  totalExpense: number;

  onDelete?: () => void;
};

export default function TripCard({
  id,
  name,
  date,
  totalExpense,

  onDelete,
}: Props) {
  return (
    <Pressable
      onPress={() =>
        router.push(`/trip/${id}`)
      }
      style={{
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 24,

        marginBottom: 16,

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
      {/* Header */}

      <View
        style={{
          flexDirection: "row",
          justifyContent:
            "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: "#0F172A",
          }}
        >
          {name}
        </Text>

        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: "#22C55E",
          }}
        >
          Rp{" "}
          {(
            totalExpense || 0
          ).toLocaleString("id-ID")}
        </Text>
      </View>

      {/* Date */}

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginTop: 12,
        }}
      >
        <CalendarDays
          size={16}
          color="#64748B"
        />

        <Text
          style={{
            marginLeft: 8,
            color: "#64748B",
          }}
        >
          {date}
        </Text>
      </View>

      {/* Delete Button */}

      {onDelete && (
        <Pressable
          onPress={onDelete}
          style={{
            marginTop: 16,
            alignSelf: "flex-end",
          }}
        >
          <Trash2
            color="#EF4444"
            size={18}
          />
        </Pressable>
      )}
    </Pressable>
  );
}