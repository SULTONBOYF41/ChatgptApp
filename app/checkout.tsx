// app/checkout.tsx
import React, { useMemo, useState } from "react";
import { View, Text, TextInput, Pressable, Alert, ScrollView } from "react-native";
import { colors } from "@/constants/theme";
import { useCart } from "@/store/cart";
// import { createOrder } from "@/lib/api"; // backend tayyor bo'lganda yoqasiz

export default function Checkout() {
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);

  const total = useMemo(
    () => items.reduce((sum, it) => sum + it.product.price * it.qty, 0),
    [items]
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const onSubmit = async () => {
    try {
      // Backend bo'lganda:
      // const payload = {
      //   items: items.map(it => ({ productId: it.product.id, qty: it.qty, price: it.product.price })),
      //   customer: { name, phone, address },
      //   total,
      // };
      // const res = await createOrder(payload);
      // Alert.alert("Order", `Order created: ${res.orderId}`);

      Alert.alert("Order", "Demo: buyurtma yuborildi!");
      clear();
    } catch (e: any) {
      Alert.alert("Error", e?.message || "Failed to create order");
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 16, gap: 12 }}
    >
      <Text style={{ fontSize: 22, fontWeight: "800", color: colors.primary }}>Checkout</Text>
      <Text>Total: ${total.toFixed(2)}</Text>

      <TextInput
        placeholder="Your name"
        value={name}
        onChangeText={setName}
        style={{ backgroundColor: colors.white, padding: 12, borderRadius: 10 }}
      />
      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={{ backgroundColor: colors.white, padding: 12, borderRadius: 10 }}
      />
      <TextInput
        placeholder="Address"
        value={address}
        onChangeText={setAddress}
        multiline
        style={{ backgroundColor: colors.white, padding: 12, borderRadius: 10, minHeight: 80 }}
      />

      <Pressable
        onPress={onSubmit}
        style={{ backgroundColor: colors.primary, paddingVertical: 14, borderRadius: 14, alignItems: "center" }}
      >
        <Text style={{ color: colors.white, fontWeight: "700" }}>Place Order</Text>
      </Pressable>
    </ScrollView>
  );
}
