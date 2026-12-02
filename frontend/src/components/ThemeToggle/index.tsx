import { useTheme } from "../../contexts/ThemeContext";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { ToggleButton } from "./styles";

export default function ThemeToggle() {
  const { toggleTheme, isDarkMode } = useTheme();

  return (
    <ToggleButton
      onClick={toggleTheme}
      type="button"
      aria-label={
        isDarkMode ? "Mudar para modo claro" : "Mudar para modo escuro"
      }
      title={isDarkMode ? "Ativar Modo Claro" : "Ativar Modo Escuro"}
    >
      {isDarkMode ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
    </ToggleButton>
  );
}
