import { useRouter } from "expo-router";
import { ArrowLeft, Coins, Sparkles } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addCoins } from "../store/shopSlice";

const PRIZES = [10, 25, 50];

export default function Minigame() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const coins = useAppSelector((s) => s.shop.coins);
  const [prize, setPrize] = useState<number | null>(null);

  const onTapEgg = () => {
    if (prize === null) {
      const won = PRIZES[Math.floor(Math.random() * PRIZES.length)];
      setPrize(won);
      dispatch(addCoins(won));
    } else {
      setPrize(null); // telur baru
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <ArrowLeft size={22} color="#1e293b" />
          </Pressable>
          <Text style={styles.headerTitle}>Lucky Egg</Text>
        </View>
        <View style={styles.coinBadge}>
          <Coins size={16} color="#fff" />
          <Text style={styles.coinText}>{coins}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.heading}>Tap the egg to win coins!</Text>
        <Text style={styles.sub}>You can win {PRIZES.join(", ")} coins</Text>

        <Pressable style={styles.eggArea} onPress={onTapEgg}>
          {prize === null ? (
            <View style={styles.egg} />
          ) : (
            <View style={styles.cracked}>
              <View style={styles.shellTop} />
              <View style={styles.prizePill}>
                <Sparkles size={16} color="#1e293b" />
                <Text style={styles.prizeText}>+{prize} coins!</Text>
                <Sparkles size={16} color="#1e293b" />
              </View>
              <View style={styles.shellBottom} />
            </View>
          )}
        </Pressable>

        <Text style={styles.hint}>
          {prize === null ? "👆 Tap the egg!" : "👆 Tap again for a new egg!"}
        </Text>

        <View style={styles.rewardsBox}>
          <Text style={styles.rewardsTitle}>Possible Rewards</Text>
          <View style={styles.rewardsRow}>
            {PRIZES.map((p) => (
              <View key={p} style={styles.chip}>
                <Coins size={14} color="#475569" />
                <Text style={styles.chipText}>{p}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#eef2f6" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 14 },
  headerTitle: { fontSize: 16, fontWeight: "600", color: "#1e293b" },
  coinBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1e293b",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  coinText: { color: "#fff", fontWeight: "600" },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  heading: { fontSize: 18, fontWeight: "700", color: "#1e293b" },
  sub: { color: "#475569" },
  eggArea: {
    height: 240,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 12,
  },
  egg: {
    width: 140,
    height: 180,
    backgroundColor: "#1e293b",
    borderTopLeftRadius: 70,
    borderTopRightRadius: 70,
    borderBottomLeftRadius: 90,
    borderBottomRightRadius: 90,
  },
  cracked: { alignItems: "center" },
  shellTop: {
    width: 110,
    height: 60,
    backgroundColor: "#1e293b",
    borderTopLeftRadius: 55,
    borderTopRightRadius: 55,
    transform: [{ rotate: "-14deg" }, { translateX: 18 }],
    marginBottom: -8,
  },
  prizePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#facc15",
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 30,
    zIndex: 2,
  },
  prizeText: { fontWeight: "700", color: "#1e293b", fontSize: 16 },
  shellBottom: {
    width: 130,
    height: 60,
    backgroundColor: "#1e293b",
    borderBottomLeftRadius: 65,
    borderBottomRightRadius: 65,
    marginTop: -8,
  },
  hint: { color: "#475569" },
  rewardsBox: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    gap: 10,
    marginTop: 8,
  },
  rewardsTitle: { fontWeight: "600", color: "#1e293b" },
  rewardsRow: { flexDirection: "row", gap: 10 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#f1f5f9",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipText: { fontWeight: "600", color: "#475569" },
});
