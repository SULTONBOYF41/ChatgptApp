// app/(tabs)/cart.tsx
import { View, Text, FlatList, Pressable } from "react-native";
import { useCart } from "@/store/cart";
import { colors } from "@/constants/theme";
import { Link } from "expo-router";
import { useMemo } from "react";

export default function Cart() {
  // Funksiyalar va massivni alohida selektorlar bilan oling
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);

  // Hosila qiymatlar (raqamlar) — useMemo bilan
  const count = useMemo(() => items.reduce((c, it) => c + it.qty, 0), [items]);
  const total = useMemo(
    () => items.reduce((sum, it) => sum + it.product.price * it.qty, 0),
    [items]
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", color: colors.primary, marginBottom: 10 }}>
        Cart ({count})
      </Text>

      <FlatList
        data={items}
        keyExtractor={(it) => String(it.product.id)}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: colors.white, padding: 12, borderRadius: 12 }}>
            <Text style={{ fontWeight: "600" }}>{item.product.name}</Text>
            <Text style={{ color: colors.muted }}>${item.product.price.toFixed(2)}</Text>

            <View style={{ flexDirection: "row", gap: 12, marginTop: 8, alignItems: "center" }}>
              <Pressable
                onPress={() => setQty(item.product.id, Math.max(1, item.qty - 1))}
                style={{ backgroundColor: colors.primary, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 }}
              >
                <Text style={{ color: colors.white }}>−</Text>
              </Pressable>
              <Text>{item.qty}</Text>
              <Pressable
                onPress={() => setQty(item.product.id, item.qty + 1)}
                style={{ backgroundColor: colors.primary, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 }}
              >
                <Text style={{ color: colors.white }}>+</Text>
              </Pressable>

              <Pressable onPress={() => remove(item.product.id)} style={{ marginLeft: "auto" }}>
                <Text style={{ color: "#ef4444", fontWeight: "600" }}>Remove</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      <View style={{ marginTop: "auto", gap: 8 }}>
        <Text style={{ fontSize: 18, fontWeight: "700" }}>Total: ${total.toFixed(2)}</Text>
        <Link href="/checkout" asChild>
          <Pressable
            style={{
              backgroundColor: colors.primary,
              paddingVertical: 14,
              borderRadius: 14,
              alignItems: "center",
            }}
          >
            <Text style={{ color: colors.white, fontWeight: "700" }}>Proceed to Checkout</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
