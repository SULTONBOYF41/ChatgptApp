// components/QtyStepper.tsx
import { View, Text, Pressable } from "react-native";
import { colors } from "@/constants/theme";

export default function QtyStepper({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
      <Pressable
        onPress={() => onChange(Math.max(1, value - 1))}
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: colors.primary,
        }}
      >
        <Text style={{ color: colors.white, fontSize: 18 }}>−</Text>
      </Pressable>
      <Text style={{ fontSize: 16 }}>{value}</Text>
      <Pressable
        onPress={() => onChange(value + 1)}
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: colors.primary,
        }}
      >
        <Text style={{ color: colors.white, fontSize: 18 }}>+</Text>
      </Pressable>
    </View>
  );
}
