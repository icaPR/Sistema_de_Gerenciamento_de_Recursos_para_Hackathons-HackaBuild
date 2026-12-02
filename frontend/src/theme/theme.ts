export const lightTheme = {
  mode: "light" as const,

  background: "#f6f5fe",
  backgroundAux: "#ece8fc",
  heroBackground: "linear-gradient(135deg, #ffffff 0%, #f4f0fe 100%)",
  headerBackground: "rgba(255, 255, 255, 0.88)",
  footerBackground: "linear-gradient(180deg, #f4f1fd 0%, #ebe5fa 100%)",
  sidebarBackground: "linear-gradient(180deg, #ffffff 0%, #f7f5fe 100%)",
  tableHeaderBackground: "#f0ecfc",
  tableRowHover: "rgba(88, 63, 230, 0.06)",

  cardBackground: "#ffffff",
  cardGridBackground: "#ffffff",
  borderCard: "rgba(107, 70, 193, 0.16)",
  borderMuted: "rgba(107, 70, 193, 0.1)",

  text: "#120d33",
  textSecondary: "#443c68",
  textMuted: "#64748b",

  primary: "#583fe6",
  primaryMedium: "#e9e4fc",
  primaryDark: "#37209e",
  primaryLight: "#755ef3",

  secondary: "#3b8408",
  secondaryDark: "#2b6305",
  secondaryLight: "#ccf381",

  white: "#ffffff",
  black: "#0d1117",
  red: "#dc2626",

  inputBackground: "#ffffff",
  inputBorder: "rgba(107, 70, 193, 0.25)",
  placeholder: "#94a3b8",

  inputStyles: {
    background: "#ffffff",
    disabled: "#f1effb",
    border: "1px solid rgba(107, 70, 193, 0.2)",
  },
};

export const darkTheme = {
  mode: "dark" as const,

  background: "#201654",
  backgroundAux: "#140d3a",
  heroBackground:
    "linear-gradient(135deg, rgba(35, 23, 94, 0.85) 0%, rgba(18, 11, 49, 0.95) 100%)",
  headerBackground: "rgba(20, 13, 54, 0.85)",
  footerBackground:
    "linear-gradient(180deg, rgba(20, 13, 54, 0.95) 0%, rgba(13, 8, 36, 0.99) 100%)",
  sidebarBackground:
    "linear-gradient(180deg, rgba(28, 18, 77, 0.85) 0%, rgba(14, 9, 39, 0.96) 100%)",
  tableHeaderBackground: "rgba(31, 20, 84, 0.95)",
  tableRowHover: "rgba(138, 43, 226, 0.12)",

  cardBackground: "#181045",
  cardGridBackground: "#130c38",
  borderCard: "rgba(138, 43, 226, 0.25)",
  borderMuted: "rgba(255, 255, 255, 0.08)",

  text: "#f8fafa",
  textSecondary: "#cbd5e1",
  textMuted: "#94a3b8",

  primary: "#8b7fe4",
  primaryMedium: "#1a1147",
  primaryDark: "#0e092a",
  primaryLight: "#a79bf5",

  secondary: "#ccf381",
  secondaryDark: "#9ed146",
  secondaryLight: "#e2fab0",

  white: "#fafdfd",
  black: "#0d1117",
  red: "#ef4444",

  inputBackground: "rgba(255, 255, 255, 0.05)",
  inputBorder: "rgba(138, 43, 226, 0.3)",
  placeholder: "#94a3b8",

  inputStyles: {
    background: "#150e3f",
    disabled: "#150e3f",
    border: "1px solid rgba(138, 43, 226, 0.2)",
  },
};
