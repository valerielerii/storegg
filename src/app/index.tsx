import { useQuery } from "@tanstack/react-query";
import { useFocusEffect, useRouter } from "expo-router";
import { Coins, LayoutGrid, List, Package, Search } from "lucide-react-native";
import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  FlatList,
  Image,
  Modal,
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
import { useColors, type Colors } from "../theme";

export default function Home() {
  const router = useRouter();
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const coins = useAppSelector((s) => s.shop.coins);
  const [query, setQuery] = useState("");
  const [isGrid, setIsGrid] = useState(true);
  const [showExit, setShowExit] = useState(false);

  // Tombol back HP di Home -> tampilkan modal konfirmasi keluar
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener("hardwareBackPress", () => {
        setShowExit(true);
        return true;
      });
      return () => sub.remove();
    }, []),
  );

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
          <Coins size={14} color={colors.textMuted} />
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
            <Coins size={14} color={colors.textMuted} />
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
          <Coins size={16} color={colors.onPrimary} />
          <Text style={styles.coinText}>{coins}</Text>
        </Pressable>
      </View>

      <View style={styles.searchBox}>
        <Search size={16} color={colors.placeholder} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor={colors.placeholder}
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <View style={styles.toolbar}>
        <Pressable
          style={styles.myBtn}
          onPress={() => router.push("/my-products")}
        >
          <Package size={16} color={colors.onPrimary} />
          <Text style={styles.myBtnText}>My Products</Text>
        </Pressable>
        <View style={styles.toggleRow}>
          <Pressable
            style={[styles.toggle, isGrid && styles.toggleActive]}
            onPress={() => setIsGrid(true)}
          >
            <LayoutGrid
              size={18}
              color={isGrid ? colors.onPrimary : colors.textMuted}
            />
          </Pressable>
          <Pressable
            style={[styles.toggle, !isGrid && styles.toggleActive]}
            onPress={() => setIsGrid(false)}
          >
            <List
              size={18}
              color={!isGrid ? colors.onPrimary : colors.textMuted}
            />
          </Pressable>
        </View>
      </View>

      {isLoading ? (
        <ActivityIndicator
          style={{ marginTop: 40 }}
          size="large"
          color={colors.text}
        />
      ) : isError ? (
        <View style={styles.center}>
          <Text style={styles.msg}>Gagal memuat produk.</Text>
          <Text style={styles.errText}>{String(error)}</Text>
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
            <Text style={[styles.center, styles.msg]}>
              Produk tidak ditemukan.
            </Text>
          }
        />
      )}

      <Modal
        visible={showExit}
        transparent
        animationType="fade"
        onRequestClose={() => setShowExit(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Close Storegg?</Text>
            <Text style={styles.modalText}>
              Are you sure you want to close Storegg?
            </Text>
            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalBtn, styles.modalCancel]}
                onPress={() => setShowExit(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={styles.modalBtn}
                onPress={() => BackHandler.exitApp()}
              >
                <Text style={styles.modalBtnText}>Close</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const makeStyles = (c: Colors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: c.bg },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingTop: 8,
    },
    brand: { fontSize: 18, fontWeight: "700", color: c.text },
    coinBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      backgroundColor: c.primary,
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 20,
    },
    coinText: { color: c.onPrimary, fontWeight: "600" },
    searchBox: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      margin: 16,
      marginBottom: 8,
      backgroundColor: c.surfaceAlt,
      borderRadius: 10,
      paddingHorizontal: 12,
    },
    searchInput: { flex: 1, paddingVertical: 10, color: c.text },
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
      backgroundColor: c.primary,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 8,
    },
    myBtnText: { color: c.onPrimary, fontWeight: "600" },
    toggleRow: { flexDirection: "row", gap: 6 },
    toggle: { padding: 8, borderRadius: 8, backgroundColor: c.chip },
    toggleActive: { backgroundColor: c.primary },
    gridCard: {
      flex: 1,
      backgroundColor: c.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: c.border,
      overflow: "hidden",
      paddingBottom: 10,
    },
    gridImgBox: { height: 130, backgroundColor: c.imageBg, padding: 8 },
    listCard: {
      flexDirection: "row",
      gap: 12,
      backgroundColor: c.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: c.border,
      padding: 10,
      alignItems: "center",
    },
    listImgBox: {
      width: 80,
      height: 80,
      backgroundColor: c.imageBg,
      borderRadius: 8,
      padding: 4,
    },
    img: { width: "100%", height: "100%" },
    title: {
      fontWeight: "600",
      color: c.text,
      paddingHorizontal: 10,
      paddingTop: 6,
    },
    category: {
      color: c.textSubtle,
      fontSize: 12,
      textTransform: "capitalize",
    },
    priceRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      paddingHorizontal: 10,
    },
    price: { color: c.textMuted, fontWeight: "600" },
    center: {
      textAlign: "center",
      alignItems: "center",
      marginTop: 40,
      gap: 8,
    },
    msg: { color: c.text },
    errText: { color: c.textSubtle, fontSize: 12 },
    retry: { color: c.link, fontWeight: "600" },
    modalOverlay: {
      flex: 1,
      backgroundColor: c.overlay,
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
    },
    modalCard: {
      width: "100%",
      maxWidth: 360,
      backgroundColor: c.surface,
      borderRadius: 16,
      padding: 20,
      gap: 10,
      borderWidth: 1,
      borderColor: c.border,
    },
    modalTitle: { fontSize: 18, fontWeight: "700", color: c.text },
    modalText: { color: c.textMuted },
    modalActions: { flexDirection: "row", gap: 10, marginTop: 10 },
    modalBtn: {
      flex: 1,
      backgroundColor: c.primary,
      borderRadius: 10,
      paddingVertical: 12,
      alignItems: "center",
    },
    modalBtnText: { color: c.onPrimary, fontWeight: "600" },
    modalCancel: { backgroundColor: c.chip },
    modalCancelText: { color: c.text, fontWeight: "600" },
  });
