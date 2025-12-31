import { FONTS } from "@/constants/theme";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { queryClient } from "@/hooks/useQueryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Slot, SplashScreen } from "expo-router";
import { useCallback } from "react";
import { StatusBar, StyleSheet, View } from "react-native";
import FlashMessage from "react-native-flash-message";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import "../config/i18n";

export default function RootLayout() {
  const [loaded] = useFonts({
    "Font-Regular": require("../../assets/font/Font-Regular.ttf"),
    "Font-Medium": require("../../assets/font/Font-Medium.ttf"),
    "Font-Light": require("../../assets/font/Font-Light.ttf"),
    "Font-SemiBold": require("../../assets/font/Font-SemiBold.ttf"),
    "Font-Bold": require("../../assets/font/Font-Bold.ttf"),
  });

  const onLayoutRootView = useCallback(async () => {
    if (loaded) {
      await SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <GestureHandlerRootView style={styles.container}>
            <View onLayout={onLayoutRootView} style={styles.container}>
              <Slot />
              <FlashMessage
                position="top"
                duration={2500}
                titleStyle={styles.flashTextStyle}
                textStyle={[styles.flashTextStyle, { fontSize: 14 }]}
                statusBarHeight={(StatusBar.currentHeight || 25) - 5}
              />
            </View>
          </GestureHandlerRootView>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flashTextStyle: {
    fontSize: 17,
    fontFamily: FONTS.semiBold,
  },
});
