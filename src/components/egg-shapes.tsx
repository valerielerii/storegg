import Svg, { Circle, Path } from "react-native-svg";

const EGG_PATH = [
  "M70 4",
  "C112 4 136 76 136 114",
  "C136 154 108 176 70 176",
  "C32 176 4 154 4 114",
  "C4 76 28 4 70 4",
  "Z",
].join(" ");

const TOP_PATH = [
  "M4 96",
  "C6 60 28 2 70 2",
  "C112 2 134 60 136 96",
  "L116 82",
  "L98 96",
  "L78 80",
  "L58 96",
  "L40 82",
  "L22 96",
  "Z",
].join(" ");

const BOTTOM_PATH = [
  "M4 0",
  "L22 14",
  "L40 0",
  "L58 14",
  "L78 0",
  "L98 14",
  "L116 0",
  "L136 0",
  "C136 56 108 88 70 88",
  "C32 88 4 56 4 0",
  "Z",
].join(" ");

export function Egg({ color }: { color: string }) {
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

export function ShellTop({ color }: { color: string }) {
  return (
    <Svg width={150} height={107} viewBox="0 0 140 100">
      <Path d={TOP_PATH} fill={color} />
      <Circle cx="62" cy="48" r="20" fill="#fff" opacity={0.12} />
    </Svg>
  );
}

export function ShellBottom({ color }: { color: string }) {
  return (
    <Svg width={150} height={96} viewBox="0 0 140 90">
      <Path d={BOTTOM_PATH} fill={color} />
      <Circle cx="80" cy="44" r="22" fill="#fff" opacity={0.1} />
    </Svg>
  );
}
