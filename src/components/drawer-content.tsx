import "@/global.css";

import { Icon } from "@/components/icon";
import { SafeAreaView } from "@/components/tw";
import { useDictionaryContext } from "@/context/dictionary-context";
import { BookOpen, ChevronRight, Clock, Search, Trash2, X } from "lucide-react-native";
import React, { createContext, use, useCallback, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

type DrawerContextValue = {
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

export function DrawerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openDrawer = useCallback(() => setIsOpen(true), []);
  const closeDrawer = useCallback(() => setIsOpen(false), []);

  return (
    <DrawerContext value={{ isOpen, openDrawer, closeDrawer }}>
      {children}
    </DrawerContext>
  );
}

export function useDrawer() {
  const context = use(DrawerContext);
  if (!context) {
    throw new Error("useDrawer must be used within a DrawerProvider");
  }
  return context;
}

export function DrawerContent() {
  const { history, clearHistory, removeHistoryItem, searchFromDrawer } =
    useDictionaryContext();
  const { closeDrawer } = useDrawer();

  const handleClearHistory = () => {
    Alert.alert(
      "Clear History",
      "Are you sure you want to clear all search history?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => {
            clearHistory();
          },
        },
      ],
    );
  };

  const handleWordPress = (word: string) => {
    searchFromDrawer(word);
    closeDrawer();
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "bottom", "left"]}>
      <View className="flex-row items-center justify-between px-5 py-5 border-b border-slate-200">
        <View className="flex-row items-center">
          <View className="w-9 h-9 rounded-xl bg-lexi-blue items-center justify-center mr-3">
            <Icon icon={BookOpen} className="w-[18px] h-[18px] text-white" />
          </View>
          <View>
            <Text
              className="text-slate-900 text-lg font-bold"
              style={{ fontFamily: "Merriweather_700Bold" }}
            >
              LexiDict
            </Text>
            <Text className="text-slate-500 text-[11px]">Free Dictionary</Text>
          </View>
        </View>
        <Pressable
          onPress={closeDrawer}
          className="w-8 h-8 rounded-lg bg-slate-100 items-center justify-center active:opacity-70"
        >
          <Icon icon={X} className="w-[18px] h-[18px] text-slate-500" />
        </Pressable>
      </View>

      <View className="flex-row items-center justify-between px-5 pt-6 pb-3">
        <View className="flex-row items-center">
          <Icon icon={Clock} className="w-4 h-4 text-slate-500 mr-2" />
          <Text className="text-slate-500 text-[11px] font-semibold uppercase tracking-widest">
            Search History
          </Text>
        </View>
        {history.length > 0 && (
          <Pressable onPress={handleClearHistory} className="active:opacity-70">
            <Text className="text-red-500 text-xs">Clear all</Text>
          </Pressable>
        )}
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 8 }}
        showsVerticalScrollIndicator={false}
      >
        {history.length === 0 ? (
          <View className="items-center py-12">
            <Icon icon={Search} className="w-8 h-8 text-slate-300 mb-3" />
            <Text className="text-slate-500 text-sm text-center leading-5">
              No search history yet.{"\n"}Start by searching a word.
            </Text>
          </View>
        ) : (
          history.map((word, index) => (
            <View
              key={`${word}-${index}`}
              className="flex-row items-center px-3 py-3.5 rounded-xl mb-0.5"
            >
              <Pressable
                onPress={() => handleWordPress(word)}
                className="flex-row items-center flex-1 active:opacity-70"
              >
                <View className="w-8 h-8 rounded-lg bg-blue-50 items-center justify-center mr-3">
                  <Icon icon={Search} className="w-3.5 h-3.5 text-lexi-blue" />
                </View>
                <Text
                  numberOfLines={1}
                  className="text-slate-800 text-[15px] flex-1"
                >
                  {word}
                </Text>
                <Icon icon={ChevronRight} className="w-3.5 h-3.5 text-slate-400 mr-1" />
              </Pressable>
              <Pressable
                onPress={() => removeHistoryItem(word)}
                hitSlop={8}
                className="w-8 h-8 rounded-lg items-center justify-center active:bg-red-50"
              >
                <Icon icon={Trash2} className="w-3.5 h-3.5 text-slate-400" />
              </Pressable>
            </View>
          ))
        )}
      </ScrollView>

      <View
        className="px-5 py-4 border-t border-slate-200"
        style={{ borderTopWidth: StyleSheet.hairlineWidth }}
      >
        <Text className="text-slate-400 text-[11px] text-center">
          Powered by Free Dictionary API
        </Text>
      </View>
    </SafeAreaView>
  );
}
