import {
  View,
  Text,
  Pressable,
} from "react-native";

import {
  Receipt,
  Trash2,
} from "lucide-react-native";

interface Props {
  title: string;
  amount: number;
  category: string;
  date: string;
  onDelete?: () => void;
}

export default function TransactionCard({
  title,
  amount,
  category,
  date,
  onDelete,
}: Props) {
  return (
    <View
      style={{
        backgroundColor: "white",
        padding: 18,
        borderRadius: 20,
        marginBottom: 14,

        flexDirection: "row",
        alignItems: "center",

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
      {/* ICON */}

      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 16,

          backgroundColor: "#DCFCE7",

          justifyContent: "center",
          alignItems: "center",

          marginRight: 14,
        }}
      >
        <Receipt
          color="#22C55E"
          size={24}
        />
      </View>

      {/* CONTENT */}

      <View
        style={{
          flex: 1,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            color: "#0F172A",
          }}
        >
          {title}
        </Text>

        <Text
          style={{
            color: "#64748B",
            marginTop: 4,
          }}
        >
          {category} • {date}
        </Text>
      </View>

      {/* RIGHT */}

      <View
        style={{
          alignItems: "flex-end",
        }}
      >
        <Text
          style={{
            color: "#EF4444",
            fontWeight: "700",
            fontSize: 15,
            marginBottom: 8,
          }}
        >
          Rp{" "}
          {(amount || 0).toLocaleString(
            "id-ID"
          )}
        </Text>

        <Pressable
          onPress={onDelete}
          style={{
            backgroundColor:
              "#FEE2E2",

            padding: 8,

            borderRadius: 10,
          }}
        >
          <Trash2
            color="#EF4444"
            size={18}
          />
        </Pressable>
      </View>
    </View>
  );
}