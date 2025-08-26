// app/product/[id].tsx
import { useLocalSearchParams, router } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { Image } from "expo-image";
import { colors } from "@/constants/theme";
import { useCart } from "@/store/cart";
import type { Product } from "@/lib/api";

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const add = useCart((s) => s.add);
  const [p, setP] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    // Backend bo'lsa fetchProduct(+id)
    // Hozircha demo
    const demo: Product = {
      id: Number(id),
      name: "Red Velvet Cake",
      price: 14.9,
      image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55",
      category: "Cakes",
      description: "Soft and creamy red velvet with cream cheese.",
    };
    setP(demo);
  }, [id]);

  if (!p) return null;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }}>
      <Image
        source={{ uri: p.image }}
        style={{ width: "100%", height: 260, backgroundColor: colors.bg }}
        contentFit="cover"
      />
      <View style={{ padding: 16, gap: 8 }}>
        <Text style={{ fontSize: 22, fontWeight: "800" }}>{p.name}</Text>
        <Text style={{ color: colors.muted }}>{p.category}</Text>
        <Text style={{ color: colors.primary, fontSize: 18, fontWeight: "800" }}>
          ${p.price.toFixed(2)}
        </Text>
        {!!p.description && <Text style={{ lineHeight: 20 }}>{p.description}</Text>}

        <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginTop: 12 }}>
          <Pressable
            onPress={() => setQty(Math.max(1, qty - 1))}
            style={{ backgroundColor: colors.primary, borderRadius: 10, padding: 10 }}
          >
            <Text style={{ color: colors.white }}>−</Text>
          </Pressable>
          <Text style={{ fontSize: 16 }}>{qty}</Text>
          <Pressable
            onPress={() => setQty(qty + 1)}
            style={{ backgroundColor: colors.primary, borderRadius: 10, padding: 10 }}
          >
            <Text style={{ color: colors.white }}>+</Text>
          </Pressable>
        </View>

        <Pressable
          onPress={() => {
            add(p, qty);
            router.push("/(tabs)/cart");
          }}
          style={{
            backgroundColor: colors.primary,
            borderRadius: 14,
            paddingVertical: 14,
            alignItems: "center",
            marginTop: 16,
          }}
        >
          <Text style={{ color: colors.white, fontWeight: "700" }}>Add to Cart</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
