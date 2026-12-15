import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Check, Coins } from "lucide-react-native";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { fetchProducts } from "../store/api";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { buyProduct, sellProduct, toCoins } from "../store/shopSlice";

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const coins = useAppSelector((s) => s.shop.coins);
  const owned = useAppSelector((s) => s.shop.owned);

  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
  const product = data?.find((p) => p.id === Number(id));

  const header = (
    <View style={styles.header}>
      <Pressable onPress={() => router.back()} hitSlop={12}>
        <ArrowLeft size={22} color="#1e293b" />
      </Pressable>
      <Text style={styles.headerTitle}>Product Details</Text>
    </View>
  );

  if (isLoading || !product) {
    return (
      <SafeAreaView style={styles.screen}>
        {header}
        {isLoading ? (
          <ActivityIndicator style={{ marginTop: 40 }} size="large" />
        ) : (
          <Text style={styles.center}>Produk tidak ditemukan.</Text>
        )}
      </SafeAreaView>
    );
  }

  const price = toCoins(product.price);
  const isOwned = owned.some((o) => o.id === product.id);
  const canAfford = coins >= price;

  return (
    <SafeAreaView style={styles.screen}>
      {header}
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={styles.imgBox}>
          <Image
            source={{ uri: product.image }}
            style={styles.img}
            resizeMode="contain"
          />
        </View>

        <View style={styles.body}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.desc}>{product.description}</Text>

          <View style={styles.priceRow}>
            <Coins size={18} color="#475569" />
            <Text style={styles.price}>{price} coins</Text>
          </View>

          <View style={styles.balanceBox}>
            <Text style={styles.balanceLabel}>Your Balance:</Text>
            <View style={styles.priceRow}>
              <Coins size={16} color="#475569" />
              <Text style={styles.balanceValue}>{coins} coins</Text>
            </View>
          </View>

          {isOwned ? (
            <>
              <View style={styles.ownedBox}>
                <Check size={16} color="#1e293b" />
                <Text style={styles.ownedText}>You own this product</Text>
              </View>
              <Pressable
                style={[styles.btn, styles.sellBtn]}
                onPress={() => dispatch(sellProduct(product.id))}
              >
                <Text style={styles.btnText}>Sell for {price} coins</Text>
              </Pressable>
            </>
          ) : (
            <>
              <Pressable
                style={[styles.btn, !canAfford && styles.btnDisabled]}
                disabled={!canAfford}
                onPress={() => dispatch(buyProduct(product))}
              >
                <Text style={styles.btnText}>Buy Now</Text>
              </Pressable>
              {!canAfford && (
                <Text style={styles.warn}>
                  Coin tidak cukup. Main Mini Game untuk dapat coin!
                </Text>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e2e8f0",
  },
  headerTitle: { fontSize: 16, fontWeight: "600", color: "#1e293b" },
  imgBox: { height: 280, backgroundColor: "#fff", padding: 24 },
  img: { width: "100%", height: "100%" },
  body: { padding: 16, gap: 10 },
  category: { color: "#64748b", fontSize: 12, textTransform: "capitalize" },
  title: { fontSize: 18, fontWeight: "700", color: "#1e293b" },
  desc: { color: "#475569", lineHeight: 20 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  price: { fontSize: 16, fontWeight: "700", color: "#1e293b" },
  balanceBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    padding: 14,
  },
  balanceLabel: { color: "#475569" },
  balanceValue: { fontWeight: "600", color: "#1e293b" },
  ownedBox: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#f1f5f9",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    padding: 14,
  },
  ownedText: { color: "#1e293b", fontWeight: "500" },
  btn: {
    backgroundColor: "#1e293b",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
  },
  sellBtn: { backgroundColor: "#475569" },
  btnDisabled: { backgroundColor: "#94a3b8" },
  btnText: { color: "#fff", fontWeight: "600" },
  warn: { color: "#dc2626", textAlign: "center", fontSize: 13 },
  center: { textAlign: "center", marginTop: 40 },
});
