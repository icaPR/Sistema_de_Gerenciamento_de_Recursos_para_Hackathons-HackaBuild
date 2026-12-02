import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    mode: "light" | "dark";

    // Backgrounds e layouts
    background: string;
    backgroundAux: string;
    heroBackground: string;
    headerBackground: string;
    footerBackground: string;
    sidebarBackground: string;
    tableHeaderBackground: string;
    tableRowHover: string;

    // Cartões e superfícies
    cardBackground: string;
    cardGridBackground: string;
    borderCard: string;
    borderMuted: string;

    // Tipografia
    text: string;
    textSecondary: string;
    textMuted: string;

    // Cores da marca (Roxo e Verde)
    primary: string;
    primaryMedium: string;
    primaryDark: string;
    primaryLight: string;
    secondary: string;
    secondaryDark: string;
    secondaryLight: string;

    // Cores auxiliares
    white: string;
    black: string;
    red: string;

    // Inputs e formulários
    inputBackground: string;
    inputBorder: string;
    placeholder: string;
    inputStyles: {
      background: string;
      disabled: string;
      border: string;
    };
  }
}
