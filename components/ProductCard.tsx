// components/ProductCard.tsx
import { Link } from "expo-router";
import { View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { colors } from "@/constants/theme";
import { useCart } from "@/store/cart";
import type { Product } from "@/lib/api";
import { useFavorites } from "@/store/favorites";
import { Ionicons } from "@expo/vector-icons";

export default function ProductCard({ p }: { p: Product }) {
    const add = useCart((s) => s.add);
    const favToggle = useFavorites((s) => s.toggle);
    const favHas = useFavorites((s) => s.has);
    const isFav = favHas(p.id);

    return (
        <View
            style={{
                backgroundColor: colors.white,
                borderRadius: 16,
                padding: 12,
                gap: 8,
                shadowOpacity: 0.1,
                shadowRadius: 6,
                position: "relative"
            }}
        >
            <Link href={`/product/${p.id}`} asChild>
                <Pressable>
                    <Image
                        source={{ uri: p.image }}
                        style={{ width: "100%", height: 140, borderRadius: 12, backgroundColor: colors.bg }}
                        contentFit="cover"
                    />
                    <Text style={{ marginTop: 8, fontWeight: "600", fontSize: 16 }}>{p.name}</Text>
                    <Text style={{ color: colors.muted, fontSize: 13 }}>{p.category}</Text>
                    <Text style={{ marginTop: 4, color: colors.primary, fontWeight: "700" }}>
                        ${p.price.toFixed(2)}
                    </Text>
                </Pressable>
            </Link>

            <Pressable
                onPress={() => add(p, 1)}
                style={{
                    backgroundColor: colors.primary,
                    borderRadius: 12,
                    paddingVertical: 10,
                    alignItems: "center",
                }}
            >
                <Text style={{ color: colors.white, fontWeight: "600" }}>Add to Cart</Text>
            </Pressable>
            <Pressable
                onPress={() => favToggle(p.id)}
                style={{ position: "absolute", top: 8, right: 8, padding: 6, borderRadius: 999, backgroundColor: "#00000055" }}
            >
                <Ionicons name={isFav ? "heart" : "heart-outline"} size={20} color="#fff" />
            </Pressable>
        </View>
    );
}
