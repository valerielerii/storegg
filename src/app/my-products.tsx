import { useRouter } from "expo-router";
import { ArrowLeft, Check, Coins } from "lucide-react-native";
import { useMemo } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppSelector } from "../store/hooks";
import { toCoins } from "../store/shopSlice";
import { useColors, type Colors } from "../theme";

export default function MyProducts() {
  const router = useRouter();
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const owned = useAppSelector((s) => s.shop.owned);
  const totalValue = owned.reduce((sum, p) => sum + toCoins(p.price), 0);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ArrowLeft size={22} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>My Products</Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.row}>
          <Text style={styles.label}>Total Items:</Text>
          <Text style={styles.value}>{owned.length}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Total Value:</Text>
          <View style={styles.coinRow}>
            <Coins size={14} color={colors.textMuted} />
            <Text style={styles.value}>{totalValue} coins</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={owned}
        keyExtractor={(p) => String(p.id)}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        ListEmptyComponent={
          <Text style={styles.empty}>Belum ada produk. Beli dulu di Home!</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/product",
                params: { id: String(item.id) },
              })
            }
          >
            <View style={styles.imgBox}>
              <Image
                source={{ uri: item.image }}
                style={styles.img}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.name} numberOfLines={1}>
              {item.title}
            </Text>
            <View style={[styles.coinRow, { paddingHorizontal: 10 }]}>
              <Coins size={14} color={colors.textMuted} />
              <Text style={styles.value}>{toCoins(item.price)}</Text>
            </View>
            <View style={[styles.coinRow, { paddingHorizontal: 10 }]}>
              <Check size={12} color={colors.textMuted} />
              <Text style={styles.owned}>Owned</Text>
            </View>
          </Pressable>
        )}
      />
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
    },
    headerTitle: { fontSize: 16, fontWeight: "600", color: c.text },
    summary: {
      margin: 16,
      marginBottom: 0,
      backgroundColor: c.surfaceAlt,
      borderRadius: 10,
      padding: 14,
      gap: 6,
    },
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    label: { color: c.textMuted },
    value: { fontWeight: "600", color: c.text },
    coinRow: { flexDirection: "row", alignItems: "center", gap: 4 },
    card: {
      flex: 1,
      backgroundColor: c.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: c.border,
      overflow: "hidden",
      paddingBottom: 10,
      gap: 2,
    },
    imgBox: { height: 120, padding: 8, backgroundColor: c.imageBg },
    img: { width: "100%", height: "100%" },
    name: {
      fontWeight: "600",
      color: c.text,
      paddingHorizontal: 10,
      paddingTop: 6,
    },
    owned: { color: c.textMuted, fontSize: 12 },
    empty: { textAlign: "center", marginTop: 40, color: c.textSubtle },
  });
