import { useRouter } from "expo-router";
import { ArrowLeft, Coins, Sparkles } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Path } from "react-native-svg";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addCoins } from "../store/shopSlice";

const PRIZES = [10, 25, 50];
const SHELL = "#1e293b";

function Egg() {
  return (
    <Svg width={150} height={192} viewBox="0 0 140 180">
      <Path
        d="M70 4 C 112 4 136 76 136 114 C 136 154 108 176 70 176 C 32 176 4 154 4 114 C 4 76 28 4 70 4 Z"
        fill={SHELL}
      />
      <Circle cx="62" cy="62" r="22" fill="#fff" opacity={0.12} />
      <Circle cx="44" cy="104" r="12" fill="#fff" opacity={0.1} />
      <Circle cx="78" cy="112" r="28" fill="#fff" opacity={0.1} />
      <Circle cx="104" cy="96" r="16" fill="#fff" opacity={0.12} />
    </Svg>
  );
}

function ShellTop() {
  return (
    <Svg width={150} height={107} viewBox="0 0 140 100">
      <Path
        d="M4 96 C 6 60 28 2 70 2 C 112 2 134 60 136 96 L 116 82 L 98 96 L 78 80 L 58 96 L 40 82 L 22 96 Z"
        fill={SHELL}
      />
      <Circle cx="62" cy="48" r="20" fill="#fff" opacity={0.12} />
    </Svg>
  );
}

function ShellBottom() {
  return (
    <Svg width={150} height={96} viewBox="0 0 140 90">
      <Path
        d="M4 0 L 22 14 L 40 0 L 58 14 L 78 0 L 98 14 L 116 0 L 136 0 C 136 56 108 88 70 88 C 32 88 4 56 4 0 Z"
        fill={SHELL}
      />
      <Circle cx="80" cy="44" r="22" fill="#fff" opacity={0.1} />
    </Svg>
  );
}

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
            <Egg />
          ) : (
            <View style={styles.cracked}>
              <ShellTop />
              <View style={styles.prizePill}>
                <Sparkles size={16} color="#1e293b" />
                <Text style={styles.prizeText}>+{prize} coins!</Text>
                <Sparkles size={16} color="#1e293b" />
              </View>
              <ShellBottom />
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
    height: 260,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 8,
  },
  cracked: { alignItems: "center" },
  prizePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#facc15",
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 30,
    marginVertical: -22,
    zIndex: 2,
  },
  prizeText: { fontWeight: "700", color: "#1e293b", fontSize: 16 },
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
