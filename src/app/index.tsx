import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { Coins, LayoutGrid, List, Package, Search } from "lucide-react-native";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { fetchProducts } from "../store/api";
import { useAppSelector } from "../store/hooks";
import { toCoins, type Product } from "../store/shopSlice";

export default function Home() {
  const router = useRouter();
  const coins = useAppSelector((s) => s.shop.coins);
  const [query, setQuery] = useState("");
  const [isGrid, setIsGrid] = useState(true);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    retry: 1,
  });

  const filtered = useMemo(
    () =>
      (data ?? []).filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase()),
      ),
    [data, query],
  );

  const openDetail = (id: number) =>
    router.push({ pathname: "/product", params: { id: String(id) } });

  const renderItem = ({ item }: { item: Product }) =>
    isGrid ? (
      <Pressable style={styles.gridCard} onPress={() => openDetail(item.id)}>
        <View style={styles.gridImgBox}>
          <Image
            source={{ uri: item.image }}
            style={styles.img}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <View style={styles.priceRow}>
          <Coins size={14} color="#475569" />
          <Text style={styles.price}>{toCoins(item.price)}</Text>
        </View>
      </Pressable>
    ) : (
      <Pressable style={styles.listCard} onPress={() => openDetail(item.id)}>
        <View style={styles.listImgBox}>
          <Image
            source={{ uri: item.image }}
            style={styles.img}
            resizeMode="contain"
          />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.category}>{item.category}</Text>
          <View style={styles.priceRow}>
            <Coins size={14} color="#475569" />
            <Text style={styles.price}>{toCoins(item.price)}</Text>
          </View>
        </View>
      </Pressable>
    );

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.brand}>Storegg</Text>
        <Pressable
          style={styles.coinBtn}
          onPress={() => router.push("/minigame")}
        >
          <Coins size={16} color="#fff" />
          <Text style={styles.coinText}>{coins}</Text>
        </Pressable>
      </View>

      <View style={styles.searchBox}>
        <Search size={16} color="#94a3b8" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <View style={styles.toolbar}>
        <Pressable
          style={styles.myBtn}
          onPress={() => router.push("/my-products")}
        >
          <Package size={16} color="#fff" />
          <Text style={styles.myBtnText}>My Products</Text>
        </Pressable>
        <View style={styles.toggleRow}>
          <Pressable
            style={[styles.toggle, isGrid && styles.toggleActive]}
            onPress={() => setIsGrid(true)}
          >
            <LayoutGrid size={18} color={isGrid ? "#fff" : "#475569"} />
          </Pressable>
          <Pressable
            style={[styles.toggle, !isGrid && styles.toggleActive]}
            onPress={() => setIsGrid(false)}
          >
            <List size={18} color={!isGrid ? "#fff" : "#475569"} />
          </Pressable>
        </View>
      </View>

      {isLoading ? (
        <ActivityIndicator style={{ marginTop: 40 }} size="large" />
      ) : isError ? (
        <View style={styles.center}>
          <Text>Gagal memuat produk.</Text>
          <Text style={{ color: "#64748b", fontSize: 12 }}>
            {String(error)}
          </Text>
          <Pressable onPress={() => refetch()}>
            <Text style={styles.retry}>Coba lagi</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          key={isGrid ? "grid" : "list"}
          data={filtered}
          keyExtractor={(p) => String(p.id)}
          numColumns={isGrid ? 2 : 1}
          columnWrapperStyle={isGrid ? { gap: 12 } : undefined}
          contentContainerStyle={{ padding: 16, gap: 12 }}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={styles.center}>Produk tidak ditemukan.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8fafc" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  brand: { fontSize: 18, fontWeight: "700", color: "#1e293b" },
  coinBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1e293b",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  coinText: { color: "#fff", fontWeight: "600" },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    margin: 16,
    marginBottom: 8,
    backgroundColor: "#eef2f6",
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  searchInput: { flex: 1, paddingVertical: 10 },
  toolbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  myBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1e293b",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  myBtnText: { color: "#fff", fontWeight: "600" },
  toggleRow: { flexDirection: "row", gap: 6 },
  toggle: { padding: 8, borderRadius: 8, backgroundColor: "#e2e8f0" },
  toggleActive: { backgroundColor: "#1e293b" },
  gridCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    overflow: "hidden",
    paddingBottom: 10,
  },
  gridImgBox: { height: 130, backgroundColor: "#fff", padding: 8 },
  listCard: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 10,
    alignItems: "center",
  },
  listImgBox: { width: 80, height: 80 },
  img: { width: "100%", height: "100%" },
  title: {
    fontWeight: "600",
    color: "#1e293b",
    paddingHorizontal: 10,
    paddingTop: 6,
  },
  category: { color: "#64748b", fontSize: 12, textTransform: "capitalize" },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
  },
  price: { color: "#475569", fontWeight: "600" },
  center: { textAlign: "center", alignItems: "center", marginTop: 40, gap: 8 },
  retry: { color: "#2563eb", fontWeight: "600" },
});
