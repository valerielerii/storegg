import { useRouter } from "expo-router";
import { ArrowLeft, Coins, Sparkles } from "lucide-react-native";
import { useMemo, useRef, useState } from "react";
import { Animated, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Egg, ShellBottom, ShellTop } from "../components/egg-shapes";
import { makeStyles } from "../components/minigame-styles";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addCoins } from "../store/shopSlice";
import { useColors } from "../theme";

const PRIZES = [10, 25, 50];

type Phase = "idle" | "shaking" | "opened";

export default function Minigame() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const coins = useAppSelector((s) => s.shop.coins);

  const shake = useRef(new Animated.Value(0)).current;
  const reveal = useRef(new Animated.Value(0)).current;
  const [phase, setPhase] = useState<Phase>("idle");
  const [prize, setPrize] = useState<number | null>(null);

  const onTapEgg = () => {
    if (phase === "shaking") return;

    if (phase === "opened") {
      reveal.setValue(0);
      setPrize(null);
      setPhase("idle");
      return;
    }

    setPhase("shaking");
    const steps: Animated.CompositeAnimation[] = [];
    for (let i = 0; i < 4; i++) {
      steps.push(
        Animated.timing(shake, {
          toValue: 1,
          duration: 70,
          useNativeDriver: true,
        }),
      );
      steps.push(
        Animated.timing(shake, {
          toValue: -1,
          duration: 70,
          useNativeDriver: true,
        }),
      );
    }
    steps.push(
      Animated.timing(shake, {
        toValue: 0,
        duration: 60,
        useNativeDriver: true,
      }),
    );

    Animated.sequence(steps).start(({ finished }) => {
      if (!finished) return;
      const won = PRIZES[Math.floor(Math.random() * PRIZES.length)];
      setPrize(won);
      dispatch(addCoins(won));
      reveal.setValue(0);
      setPhase("opened");
      Animated.spring(reveal, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }).start();
    });
  };

  const rotate = shake.interpolate({
    inputRange: [-1, 1],
    outputRange: ["-10deg", "10deg"],
  });
  const topY = reveal.interpolate({ inputRange: [0, 1], outputRange: [46, 0] });
  const topX = reveal.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -14],
  });
  const topRotate = reveal.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "-14deg"],
  });
  const bottomY = reveal.interpolate({
    inputRange: [0, 1],
    outputRange: [-46, 0],
  });
  const pillScale = reveal.interpolate({
    inputRange: [0, 1],
    outputRange: [0.2, 1],
  });
  const pillOpacity = reveal.interpolate({
    inputRange: [0, 0.4, 1],
    outputRange: [0, 1, 1],
  });

  const hint =
    phase === "idle"
      ? "👆 Tap the egg!"
      : phase === "shaking"
        ? "Cracking..."
        : "👆 Tap again for a new egg!";

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <ArrowLeft size={22} color={colors.text} />
          </Pressable>
          <Text style={styles.headerTitle}>Lucky Egg</Text>
        </View>
        <View style={styles.coinBadge}>
          <Coins size={16} color={colors.onPrimary} />
          <Text style={styles.coinText}>{coins}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.heading}>Tap the egg to win coins!</Text>
        <Text style={styles.sub}>You can win {PRIZES.join(", ")} coins</Text>

        <Pressable style={styles.eggArea} onPress={onTapEgg}>
          {phase !== "opened" ? (
            <Animated.View style={{ transform: [{ rotate }] }}>
              <Egg color={colors.primary} />
            </Animated.View>
          ) : (
            <View style={styles.cracked}>
              <Animated.View
                style={{
                  transform: [
                    { translateY: topY },
                    { translateX: topX },
                    { rotate: topRotate },
                  ],
                }}
              >
                <ShellTop color={colors.primary} />
              </Animated.View>
              <Animated.View
                style={[
                  styles.prizePill,
                  { opacity: pillOpacity, transform: [{ scale: pillScale }] },
                ]}
              >
                <Sparkles size={16} color="#1e293b" />
                <Text style={styles.prizeText}>+{prize} coins!</Text>
                <Sparkles size={16} color="#1e293b" />
              </Animated.View>
              <Animated.View style={{ transform: [{ translateY: bottomY }] }}>
                <ShellBottom color={colors.primary} />
              </Animated.View>
            </View>
          )}
        </Pressable>

        <Text style={styles.hint}>{hint}</Text>

        <View style={styles.rewardsBox}>
          <Text style={styles.rewardsTitle}>Possible Rewards</Text>
          <View style={styles.rewardsRow}>
            {PRIZES.map((p) => (
              <View key={p} style={styles.chip}>
                <Coins size={14} color={colors.textMuted} />
                <Text style={styles.chipText}>{p}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
