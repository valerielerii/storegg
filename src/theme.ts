import { useColorScheme } from "react-native";

export const lightColors = {
  bg: "#f8fafc",
  surface: "#ffffff",
  surfaceAlt: "#eef2f6",
  border: "#e2e8f0",
  text: "#1e293b",
  textMuted: "#475569",
  textSubtle: "#64748b",
  placeholder: "#94a3b8",
  primary: "#1e293b",
  onPrimary: "#ffffff",
  secondary: "#475569",
  chip: "#e2e8f0",
  imageBg: "#ffffff",
  danger: "#dc2626",
  link: "#2563eb",
  disabled: "#94a3b8",
  overlay: "rgba(15, 23, 42, 0.55)",
};

export type Colors = typeof lightColors;

export const darkColors: Colors = {
  bg: "#0b1220",
  surface: "#131c31",
  surfaceAlt: "#1b2742",
  border: "#27324d",
  text: "#f1f5f9",
  textMuted: "#cbd5e1",
  textSubtle: "#94a3b8",
  placeholder: "#64748b",
  primary: "#334155",
  onPrimary: "#ffffff",
  secondary: "#475569",
  chip: "#1e293b",
  imageBg: "#ffffff",
  danger: "#f87171",
  link: "#60a5fa",
  disabled: "#475569",
  overlay: "rgba(0, 0, 0, 0.7)",
};

export function useColors(): Colors {
  return useColorScheme() === "dark" ? darkColors : lightColors;
}
