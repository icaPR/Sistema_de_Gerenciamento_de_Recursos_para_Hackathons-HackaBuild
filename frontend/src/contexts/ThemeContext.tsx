import { createContext, useContext, useEffect, useState, useMemo } from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { createTheme, ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { lightTheme, darkTheme } from "../theme/theme";

type ThemeContextType = {
  toggleTheme: () => void;
  isDarkMode: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = "hackabuild_theme";

export const CustomThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme !== null) {
        return savedTheme === "dark";
      }
    } catch {
      
    }
    
    return true;
  });

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDarkMode ? "dark" : "light");
      document.documentElement.setAttribute(
        "data-theme",
        isDarkMode ? "dark" : "light"
      );
    } catch {
      
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  const activeTheme = isDarkMode ? darkTheme : lightTheme;

  const muiTheme = useMemo(() => {
    return createTheme({
      palette: {
        mode: isDarkMode ? "dark" : "light",
        primary: {
          main: isDarkMode ? "#8b7fe4" : "#583fe6",
          light: isDarkMode ? "#a79bf5" : "#755ef3",
          dark: isDarkMode ? "#583fe6" : "#37209e",
          contrastText: "#ffffff",
        },
        secondary: {
          main: isDarkMode ? "#ccf381" : "#3b8408",
          light: isDarkMode ? "#e2fab0" : "#ccf381",
          dark: isDarkMode ? "#9ed146" : "#2b6305",
          contrastText: isDarkMode ? "#120d33" : "#ffffff",
        },
        background: {
          default: isDarkMode ? "#201654" : "#f6f5fe",
          paper: isDarkMode ? "#181045" : "#ffffff",
        },
        text: {
          primary: isDarkMode ? "#f8fafa" : "#120d33",
          secondary: isDarkMode ? "#cbd5e1" : "#443c68",
        },
        divider: isDarkMode
          ? "rgba(138, 43, 226, 0.25)"
          : "rgba(107, 70, 193, 0.16)",
      },
      typography: {
        fontFamily: "inherit",
      },
      shape: {
        borderRadius: 12,
      },
      components: {
        MuiIconButton: {
          styleOverrides: {
            root: {
              color: isDarkMode ? "#cbd5e1" : "#443c68",
            },
          },
        },
      },
    });
  }, [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ toggleTheme, isDarkMode }}>
      <StyledThemeProvider theme={activeTheme}>
        <MuiThemeProvider theme={muiTheme}>{children}</MuiThemeProvider>
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme deve ser usado dentro de CustomThemeProvider");
  }
  return context;
};
