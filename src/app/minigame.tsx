import { useMemo, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Svg, { Path, Circle } from 'react-native-svg';
import { ArrowLeft, Coins, Sparkles } from 'lucide-react-native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addCoins } from '../store/shopSlice';
import { useColors, type Colors } from '../theme';

const PRIZES = [10, 25, 50];

type Phase = 'idle' | 'shaking' | 'opened';

const EGG_PATH = [
  'M70 4',
  'C112 4 136 76 136 114',
  'C136 154 108 176 70 176',
  'C32 176 4 154 4 114',
  'C4 76 28 4 70 4',
  'Z',
].join(' ');

const TOP_PATH = [
  'M4 96',
  'C6 60 28 2 70 2',
  'C112 2 134 60 136 96',
  'L116 82', 'L98 96', 'L78 80', 'L58 96', 'L40 82', 'L22 96',
  'Z',
].join(' ');

const BOTTOM_PATH = [
  'M4 0',
  'L22 14', 'L40 0', 'L58 14', 'L78 0', 'L98 14', 'L116 0', 'L136 0',
  'C136 56 108 88 70 88',
  'C32 88 4 56 4 0',
  'Z',
].join(' ');

function Egg({ color }: { color: string }) {
  return (
    <Svg width={150} height={192} viewBox="0 0 140 180">
      <Path d={EGG_PATH} fill={color} />
      <Circle cx="62" cy="62" r="22" fill="#fff" opacity={0.12} />
      <Circle cx="44" cy="104" r="12" fill="#fff" opacity={0.1} />
      <Circle cx="78" cy="112" r="28" fill="#fff" opacity={0.1} />
      <Circle cx="104" cy="96" r="16" fill="#fff" opacity={0.12} />
    </Svg>
  );
}

function ShellTop({ color }: { color: string }) {
  return (
    <Svg width={150} height={107} viewBox="0 0 140 100">
      <Path d={TOP_PATH} fill={color} />
      <Circle cx="62" cy="48" r="20" fill="#fff" opacity={0.12} />
    </Svg>
  );
}

function ShellBottom({ color }: { color: string }) {
  return (
    <Svg width={150} height={96} viewBox="0 0 140 90">
      <Path d={BOTTOM_PATH} fill={color} />
      <Circle cx="80" cy="44" r="22" fill="#fff" opacity={0.1} />
    </Svg>
  );
}

export default function Minigame() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const coins = useAppSelector((s) => s.shop.coins);

  const shake = useRef(new Animated.Value(0)).current;
  const reveal = useRef(new Animated.Value(0)).current;
  const [phase, setPhase] = useState<Phase>('idle');
  const [prize, setPrize] = useState<number | null>(null);

  const onTapEgg = () => {
    if (phase === 'shaking') return;

    if (phase === 'opened') {
      reveal.setValue(0);
      setPrize(null);
      setPhase('idle');
      return;
    }

    setPhase('shaking');
    const steps: Animated.CompositeAnimation[] = [];
    for (let i = 0; i < 4; i++) {
      steps.push(Animated.timing(shake, { toValue: 1, duration: 70, useNativeDriver: true }));
      steps.push(Animated.timing(shake, { toValue: -1, duration: 70, useNativeDriver: true }));
    }
    steps.push(Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }));

    Animated.sequence(steps).start(({ finished }) => {
      if (!finished) return;
      const won = PRIZES[Math.floor(Math.random() * PRIZES.length)];
      setPrize(won);
      dispatch(addCoins(won));
      reveal.setValue(0);
      setPhase('opened');
      Animated.spring(reveal, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }).start();
    });
  };

  const rotate = shake.interpolate({ inputRange: [-1, 1], outputRange: ['-10deg', '10deg'] });
  const topY = reveal.interpolate({ inputRange: [0, 1], outputRange: [46, 0] });
  const topX = reveal.interpolate({ inputRange: [0, 1], outputRange: [0, -14] });
  const topRotate = reveal.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-14deg'] });
  const bottomY = reveal.interpolate({ inputRange: [0, 1], outputRange: [-46, 0] });
  const pillScale = reveal.interpolate({ inputRange: [0, 1], outputRange: [0.2, 1] });
  const pillOpacity = reveal.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1] });

  const hint =
    phase === 'idle'
      ? '👆 Tap the egg!'
      : phase === 'shaking'
        ? 'Cracking...'
        : '👆 Tap again for a new egg!';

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
        <Text style={styles.sub}>You can win {PRIZES.join(', ')} coins</Text>

        <Pressable style={styles.eggArea} onPress={onTapEgg}>
          {phase !== 'opened' ? (
            <Animated.View style={{ transform: [{ rotate }] }}>
              <Egg color={colors.primary} />
            </Animated.View>
          ) : (
            <View style={styles.cracked}>
              <Animated.View
                style={{
                  transform: [{ translateY: topY }, { translateX: topX }, { rotate: topRotate }],
                }}
              >
                <ShellTop color={colors.primary} />
              </Animated.View>
              <Animated.View
                style={[styles.prizePill, { opacity: pillOpacity, transform: [{ scale: pillScale }] }]}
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