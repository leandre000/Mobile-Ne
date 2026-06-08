import { cn } from "@/utils/tailwind";
import { Text, View } from "react-native";

const colorMap: Record<string, { bg: string; text: string }> = {
  noun: { bg: "bg-violet-100", text: "text-violet-700" },
  verb: { bg: "bg-emerald-100", text: "text-emerald-700" },
  adjective: { bg: "bg-amber-100", text: "text-amber-700" },
  adverb: { bg: "bg-sky-100", text: "text-sky-700" },
  pronoun: { bg: "bg-pink-100", text: "text-pink-700" },
  preposition: { bg: "bg-orange-100", text: "text-orange-700" },
  conjunction: { bg: "bg-teal-100", text: "text-teal-700" },
  interjection: { bg: "bg-red-100", text: "text-red-700" },
  exclamation: { bg: "bg-rose-100", text: "text-rose-700" },
  default: { bg: "bg-slate-100", text: "text-slate-700" },
};

interface Props {
  partOfSpeech: string;
}

export function PartOfSpeechBadge({ partOfSpeech }: Props) {
  const colors = colorMap[partOfSpeech.toLowerCase()] || colorMap.default;

  return (
    <View className={cn("self-start px-3 py-1 rounded-full", colors.bg)}>
      <Text className={cn("text-xs font-semibold capitalize", colors.text)}>
        {partOfSpeech}
      </Text>
    </View>
  );
}
