import { View, TextInput } from "react-native";

type Props = {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
};

export default function InputField({
  placeholder,
  value,
  onChangeText,
}: Props) {
  return (
    <View
      style={{
        marginBottom: 16,
      }}
    >
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        style={{
          backgroundColor: "#FFFFFF",
          padding: 18,
          borderRadius: 18,
          fontSize: 16,

          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 2,
        }}
      />
    </View>
  );
}