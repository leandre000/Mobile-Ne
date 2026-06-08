import { Icon } from "@/components/icon";
import { BookOpen } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

interface EmptyStateProps {
  onSuggestionPress?: (word: string) => void;
}

const suggestions = ["eloquent", "ephemeral", "serendipity", "mellifluous"];

export function EmptyState({ onSuggestionPress }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 pt-10 pb-20">
      <View className="w-24 h-24 rounded-full bg-lexi-blue/10 items-center justify-center mb-7">
        <Icon icon={BookOpen} className="w-12 h-12 text-lexi-blue" />
      </View>
      <Text
        className="text-[26px] font-bold text-foreground text-center mb-3 tracking-tight"
        style={{ fontFamily: "Merriweather_700Bold" }}
      >
        Explore Words
      </Text>
      <Text className="text-[15px] text-muted-foreground text-center leading-[22px] mb-10">
        Search any English word to discover its definitions, pronunciations, and
        usage examples.
      </Text>
      <View className="items-center">
        <Text className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-4">
          Try searching
        </Text>
        <View className="flex-row flex-wrap justify-center gap-2">
          {suggestions.map((word) => (
            <Pressable
              key={word}
              onPress={() => onSuggestionPress?.(word)}
              className="bg-secondary border border-border rounded-full px-4 py-2 active:bg-muted"
            >
              <Text className="text-foreground text-sm">{word}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}
