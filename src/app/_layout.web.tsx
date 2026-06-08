import { DrawerContent, DrawerProvider, useDrawer } from "@/components/drawer-content";
import { DictionaryProvider } from "@/context/dictionary-context";
import "@/global.css";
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
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { Icon } from "@/components/icon";
import { Menu } from "lucide-react-native";
import { Uniwind } from "uniwind";

SplashScreen.preventAutoHideAsync();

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
  }, []);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <DictionaryProvider>
      <DrawerProvider>
        <WebShell />
      </DrawerProvider>
    </DictionaryProvider>
  );
}

function WebShell() {
  const { isOpen, openDrawer, closeDrawer } = useDrawer();

  return (
    <View className="flex h-dvh w-full flex-row bg-white">
      <View
        className={`${isOpen ? "w-[300px]" : "w-0"} overflow-hidden transition-all bg-white border-r border-slate-200`}
      >
        <DrawerContent />
      </View>

      <View className="flex flex-1 min-w-0 flex-col bg-background">
        <View className="flex flex-1 min-h-0 overflow-hidden">
          <Slot />
        </View>
      </View>
    </View>
  );
}
