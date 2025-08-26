import { useEffect, useMemo, useState } from "react";
import { View, Text, FlatList, RefreshControl, TextInput, ScrollView, Pressable } from "react-native";
import ProductCard from "@/components/ProductCard";
import { colors } from "@/constants/theme";
import type { Product } from "@/lib/api";

const DEMO: Product[] = [
  { id: 1, name: "Red Velvet Cake", price: 14.9, image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55", category: "Cakes", description: "Soft and creamy red velvet with cream cheese." },
  { id: 2, name: "Strawberry Tart", price: 9.5, image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e", category: "Tarts" },
  { id: 3, name: "Chocolate Cupcake", price: 3.9, image: "https://images.unsplash.com/photo-1509440159598-8b09d793d0e6", category: "Cupcakes" },
];

const CATS = ["All", "Cakes", "Tarts", "Cupcakes"];

export default function Home() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const load = async () => {
    setLoading(true);
    try { setItems(DEMO); } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    const byCat = cat === "All" ? items : items.filter((p) => p.category === cat);
    const s = q.trim().toLowerCase();
    return s ? byCat.filter((p) => p.name.toLowerCase().includes(s)) : byCat;
  }, [items, q, cat]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: "700", color: colors.primary, marginBottom: 12 }}>
        Today’s Specials
      </Text>

      <TextInput
        placeholder="Search products..."
        value={q}
        onChangeText={setQ}
        style={{ backgroundColor: colors.white, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 10 }}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, marginBottom: 12 }}>
        {CATS.map((c) => (
          <Pressable
            key={c}
            onPress={() => setCat(c)}
            style={{
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: 999,
              backgroundColor: c === cat ? colors.primary : colors.white,
            }}
          >
            <Text style={{ color: c === cat ? colors.white : colors.text }}>{c}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={(it) => String(it.id)}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
        renderItem={({ item }) => <ProductCard p={item} />}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.primary} />}
      />
    </View>
  );
}
