import { Pressable, Text } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
};

export default function PrimaryButton({
  title,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "#22C55E",
        padding: 18,
        borderRadius: 18,
        alignItems: "center",
        marginTop: 10,
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 16,
          fontWeight: "700",
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}