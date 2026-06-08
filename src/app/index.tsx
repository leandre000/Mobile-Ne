import { DefinitionCard } from "@/components/dictionary/definition-card";
import { EmptyState } from "@/components/dictionary/empty-state";
import { ErrorState } from "@/components/dictionary/error-state";
import { LoadingState } from "@/components/dictionary/loading-state";
import { SearchBar } from "@/components/dictionary/search-bar";
import { WordHeader } from "@/components/dictionary/word-header";
import { useDrawer } from "@/components/drawer-content";
import { Icon } from "@/components/icon";
import { useDictionaryContext } from "@/context/dictionary-context";
import { useDictionary } from "@/hooks/useDictionary";
import { Clock, Menu } from "lucide-react-native";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { openDrawer } = useDrawer();
  const { history, recordSearch, registerSearchHandler } =
    useDictionaryContext();
  const [lastSearchWord, setLastSearchWord] = useState("");
  const scrollRef = useRef<ScrollView>(null);

  const { data, loading, error, notFound, currentWord, search } =
    useDictionary(recordSearch);

  const handleSearch = useCallback(
    (word: string) => {
      setLastSearchWord(word);
      search(word);
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    },
    [search],
  );

  useEffect(() => {
    registerSearchHandler(handleSearch);
  }, [registerSearchHandler, handleSearch]);

  const handleRetry = () => {
    if (lastSearchWord) {
      search(lastSearchWord);
    }
  };

  const renderContent = () => {
    if (loading) return <LoadingState />;

    if (notFound) {
      return (
        <ErrorState
          type="not_found"
          word={currentWord}
          onRetry={handleRetry}
        />
      );
    }

    if (error) {
      const type =
        error.includes("internet") ||
        error.includes("network") ||
        error.includes("connection")
          ? "network"
          : "generic";
      return (
        <ErrorState type={type} message={error} onRetry={handleRetry} />
      );
    }

    if (!data) {
      return <EmptyState onSuggestionPress={handleSearch} />;
    }

    return (
      <View className="pb-10">
        {data.map((entry, i) => (
          <View key={`${entry.word}-${i}`}>
            {i === 0 && <WordHeader entry={entry} />}
            {entry.meanings.map((meaning, j) => (
              <DefinitionCard
                key={`${meaning.partOfSpeech}-${j}`}
                meaning={meaning}
                index={j}
              />
            ))}
          </View>
        ))}
        <View className="px-4 pt-2">
          <Text className="text-muted-foreground text-xs text-center">
            Source: Free Dictionary API
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
      <View className="bg-white border-b border-slate-200">
        <View className="w-full max-w-3xl self-center">
          <View className="flex-row items-center px-4 py-3.5">
            <Pressable
              onPress={openDrawer}
              className="w-10 h-10 rounded-xl bg-slate-100 items-center justify-center mr-3.5 active:opacity-70"
            >
              <Icon icon={Menu} className="w-[22px] h-[22px] text-slate-700" />
            </Pressable>

            <View className="flex-1">
              <Text
                className="text-slate-900 text-xl font-bold tracking-tight"
                style={{ fontFamily: "Merriweather_700Bold" }}
              >
                LexiDict
              </Text>
              <Text className="text-slate-500 text-[11px]">
                English Dictionary
              </Text>
            </View>

            {history.length > 0 && (
              <Pressable
                onPress={openDrawer}
                className="flex-row items-center bg-blue-50 px-3 py-1.5 rounded-full active:opacity-70"
              >
                <Icon icon={Clock} className="w-3.5 h-3.5 text-lexi-blue mr-1.5" />
                <Text className="text-lexi-blue text-xs font-semibold">
                  {history.length}
                </Text>
              </Pressable>
            )}
          </View>

          <SearchBar onSearch={handleSearch} loading={loading} />
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        className="flex-1 bg-slate-50"
        contentContainerStyle={{ flexGrow: 1, paddingTop: 16 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full max-w-3xl self-center flex-1">
          {renderContent()}
        </View>
      </ScrollView>
    </View>
  );
}
