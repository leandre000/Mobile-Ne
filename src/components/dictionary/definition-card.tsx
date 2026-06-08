import { PartOfSpeechBadge } from "@/components/dictionary/part-of-speech-badge";
import { Icon } from "@/components/icon";
import { Meaning } from "@/types/dictionary";
import { ChevronDown, ChevronUp } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

interface Props {
  meaning: Meaning;
  index: number;
}

export function DefinitionCard({ meaning, index }: Props) {
  const [expanded, setExpanded] = useState(index === 0);
  const hasExtra =
    meaning.synonyms.length > 0 || meaning.antonyms.length > 0;

  return (
    <View className="bg-card rounded-2xl mx-4 mb-3 overflow-hidden shadow-card">
      <Pressable
        onPress={() => setExpanded(!expanded)}
        className="flex-row items-center justify-between px-5 py-4 active:bg-muted/50"
      >
        <PartOfSpeechBadge partOfSpeech={meaning.partOfSpeech} />
        <View className="flex-row items-center">
          <Text className="text-muted-foreground text-xs mr-2">
            {meaning.definitions.length} def
            {meaning.definitions.length !== 1 ? "s" : ""}
          </Text>
          <Icon
            icon={expanded ? ChevronUp : ChevronDown}
            className="w-4 h-4 text-muted-foreground"
          />
        </View>
      </Pressable>

      {expanded && (
        <View className="px-5 pb-5">
          <View className="h-px bg-border mb-4" />

          {meaning.definitions.map((def, i) => (
            <View
              key={i}
              className={i < meaning.definitions.length - 1 ? "mb-4" : ""}
            >
              <View className="flex-row">
                <View className="w-[22px] h-[22px] rounded-full bg-lexi-blue items-center justify-center mr-3 mt-0.5">
                  <Text className="text-white text-[10px] font-bold">
                    {i + 1}
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className="text-foreground text-[15px] leading-[23px]">
                    {def.definition}
                  </Text>
                  {def.example && (
                    <View className="mt-2 pl-3 border-l-2 border-lexi-blue/40">
                      <Text className="text-muted-foreground text-sm italic leading-5">
                        &ldquo;{def.example}&rdquo;
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          ))}

          {hasExtra && (
            <View className="mt-3 pt-3 border-t border-border">
              {meaning.synonyms.length > 0 && (
                <View className="mb-2">
                  <Text className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-1.5">
                    Synonyms
                  </Text>
                  <View className="flex-row flex-wrap gap-1.5">
                    {meaning.synonyms.slice(0, 6).map((syn, i) => (
                      <View
                        key={i}
                        className="bg-lexi-blue/10 rounded-md px-2.5 py-0.5"
                      >
                        <Text className="text-lexi-blue text-[13px]">{syn}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
              {meaning.antonyms.length > 0 && (
                <View>
                  <Text className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-1.5">
                    Antonyms
                  </Text>
                  <View className="flex-row flex-wrap gap-1.5">
                    {meaning.antonyms.slice(0, 6).map((ant, i) => (
                      <View
                        key={i}
                        className="bg-red-50 rounded-md px-2.5 py-0.5"
                      >
                        <Text className="text-red-600 text-[13px]">{ant}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
            </View>
          )}
        </View>
      )}
    </View>
  );
}
