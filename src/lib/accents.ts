export const accentColors: Record<string, string> = {
  lime: "#d8ff63",
  violet: "#e8e5ff",
  sky: "#dceeff",
  peach: "#ffe0d1",
  pink: "#ffe0ec",
  yellow: "#fff0a6",
};

export function accentColor(name: string) {
  return accentColors[name] ?? accentColors.lime;
}
