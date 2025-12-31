import { colors } from "@/constants/theme";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { MessageType } from "react-native-flash-message";

// Theme related interfaces
export type Theme = "light" | "dark";

// Theme context interfaces
export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  colors: typeof colors.light;
}

// Language related interfaces
export interface LanguageContextType {
  language: string;
  changeLanguage: (lang: string) => void;
}

// Custom Tab Bar interface
export interface CustomTabBarProps extends BottomTabBarProps {}

// Flash Message interface
export interface FlashMessageOptions {
  message: string;
  description?: string;
  type?: MessageType;
  duration?: number;
  icon?: MessageType;
  hideStatusBar?: boolean;
  floating?: boolean;
  position?: "top" | "bottom" | "center";
}
