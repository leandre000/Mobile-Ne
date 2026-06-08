import { DrawerContent, DrawerProvider, useDrawer } from "@/components/drawer-content";
import { DrawerLayout } from "@/components/drawer-layout";
import { DictionaryProvider } from "@/context/dictionary-context";
import "@/global.css";
import { useSystemBackgroundColor } from "@/utils/use-system-background-color";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import {
  Merriweather_400Regular,
  Merriweather_700Bold,
} from "@expo-google-fonts/merriweather";
import { setAudioModeAsync } from "expo-audio";
import { requireNativeModule } from "expo-modules-core";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaListener } from "react-native-safe-area-context";
import { Uniwind } from "uniwind";

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: "index",
};

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Merriweather_400Regular,
    Merriweather_700Bold,
  });

  useEffect(() => {
    Uniwind.setTheme("light");
    setAudioModeAsync({
      playsInSilentMode: true,
      interruptionMode: "duckOthers",
    });

    try {
      const DevMenuPreferences = requireNativeModule("DevMenuPreferences");
      DevMenuPreferences.setPreferencesAsync({
        showFloatingActionButton: false,
        showsAtLaunch: false,
      });
    } catch {
      // Dev menu is unavailable outside a dev client build
    }
  }, []);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
        <DictionaryProvider>
          <KeyboardProvider>
            <DrawerProvider>
              <RootDrawer />
            </DrawerProvider>
            <StatusBar style="dark" />
          </KeyboardProvider>
        </DictionaryProvider>
      </SafeAreaListener>
    </GestureHandlerRootView>
  );
}

function RootDrawer() {
  const { isOpen, openDrawer, closeDrawer } = useDrawer();
  useSystemBackgroundColor();

  return (
    <DrawerLayout
      open={isOpen}
      onOpen={openDrawer}
      onClose={closeDrawer}
      drawerWidth={300}
      drawerContent={<DrawerContent />}
    >
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="index"
          options={{
            animation: "none",
            gestureEnabled: false,
          }}
        />
      </Stack>
    </DrawerLayout>
  );
}
