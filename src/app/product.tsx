import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Check, Coins, Maximize2, X } from "lucide-react-native";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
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
import { useColors, type Colors } from "../theme";

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const coins = useAppSelector((s) => s.shop.coins);
  const owned = useAppSelector((s) => s.shop.owned);
  const [fullscreen, setFullscreen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
  const product = data?.find((p) => p.id === Number(id));

  const header = (
    <View style={styles.header}>
      <Pressable onPress={() => router.back()} hitSlop={12}>
        <ArrowLeft size={22} color={colors.text} />
      </Pressable>
      <Text style={styles.headerTitle}>Product Details</Text>
    </View>
  );

  if (isLoading || !product) {
    return (
      <SafeAreaView style={styles.screen}>
        {header}
        {isLoading ? (
          <ActivityIndicator
            style={{ marginTop: 40 }}
            size="large"
            color={colors.text}
          />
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
        <Pressable style={styles.imgBox} onPress={() => setFullscreen(true)}>
          <Image
            source={{ uri: product.image }}
            style={styles.img}
            resizeMode="contain"
          />
          <View style={styles.expandIcon}>
            <Maximize2 size={16} color="#475569" />
          </View>
        </Pressable>

        <View style={styles.body}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.desc}>{product.description}</Text>

          <View style={styles.priceRow}>
            <Coins size={18} color={colors.textMuted} />
            <Text style={styles.price}>{price} coins</Text>
          </View>

          <View style={styles.balanceBox}>
            <Text style={styles.balanceLabel}>Your Balance:</Text>
            <View style={styles.priceRow}>
              <Coins size={16} color={colors.textMuted} />
              <Text style={styles.balanceValue}>{coins} coins</Text>
            </View>
          </View>

          {isOwned ? (
            <>
              <View style={styles.ownedBox}>
                <Check size={16} color={colors.text} />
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

      <Modal
        visible={fullscreen}
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setFullscreen(false)}
      >
        <View style={styles.fsContainer}>
          <Pressable
            style={styles.fsClose}
            onPress={() => setFullscreen(false)}
            hitSlop={12}
          >
            <X size={26} color="#ffffff" />
          </Pressable>
          <Pressable style={styles.fsWrap} onPress={() => setFullscreen(false)}>
            <Image
              source={{ uri: product.image }}
              style={styles.fsImage}
              resizeMode="contain"
            />
          </Pressable>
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
      alignItems: "center",
      gap: 14,
      padding: 16,
      backgroundColor: c.surface,
      borderBottomWidth: 1,
      borderColor: c.border,
    },
    headerTitle: { fontSize: 16, fontWeight: "600", color: c.text },
    imgBox: { height: 280, backgroundColor: c.imageBg, padding: 24 },
    img: { width: "100%", height: "100%" },
    expandIcon: {
      position: "absolute",
      right: 12,
      bottom: 12,
      padding: 6,
      borderRadius: 8,
      backgroundColor: "rgba(226,232,240,0.9)",
    },
    body: { padding: 16, gap: 10 },
    category: {
      color: c.textSubtle,
      fontSize: 12,
      textTransform: "capitalize",
    },
    title: { fontSize: 18, fontWeight: "700", color: c.text },
    desc: { color: c.textMuted, lineHeight: 20 },
    priceRow: { flexDirection: "row", alignItems: "center", gap: 6 },
    price: { fontSize: 16, fontWeight: "700", color: c.text },
    balanceBox: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 10,
      padding: 14,
    },
    balanceLabel: { color: c.textMuted },
    balanceValue: { fontWeight: "600", color: c.text },
    ownedBox: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 6,
      backgroundColor: c.surfaceAlt,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 10,
      padding: 14,
    },
    ownedText: { color: c.text, fontWeight: "500" },
    btn: {
      backgroundColor: c.primary,
      borderRadius: 10,
      padding: 15,
      alignItems: "center",
    },
    sellBtn: { backgroundColor: c.secondary },
    btnDisabled: { backgroundColor: c.disabled },
    btnText: { color: c.onPrimary, fontWeight: "600" },
    warn: { color: c.danger, textAlign: "center", fontSize: 13 },
    center: { textAlign: "center", marginTop: 40, color: c.text },
    fsContainer: {
      flex: 1,
      backgroundColor: "#000000",
      justifyContent: "center",
    },
    fsClose: {
      position: "absolute",
      top: 48,
      right: 20,
      zIndex: 2,
      padding: 8,
      borderRadius: 20,
      backgroundColor: "rgba(255,255,255,0.18)",
    },
    fsWrap: { flex: 1, justifyContent: "center" },
    fsImage: { width: "100%", height: "80%", backgroundColor: "#ffffff" },
  });
