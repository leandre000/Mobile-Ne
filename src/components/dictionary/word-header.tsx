import { AudioButton } from "@/components/dictionary/audio-button";
import { DictionaryEntry } from "@/types/dictionary";
import {
  getAllAudioUrls,
  getBestAudioUrl,
  getPhoneticText,
  normalizeAudioUrl,
} from "@/utils/audio";
import { Text, View } from "react-native";

interface Props {
  entry: DictionaryEntry;
}

export function WordHeader({ entry }: Props) {
  const phonetics = entry.phonetics ?? [];
  const audioUrl = getBestAudioUrl(phonetics);
  const allAudio = getAllAudioUrls(phonetics);
  const phoneticText = getPhoneticText(entry.phonetic, phonetics);

  return (
    <View className="bg-lexi-blue rounded-3xl mx-4 mb-4 px-6 py-8 shadow-float">
      <View className="flex-row items-start justify-between">
        <View className="flex-1 mr-4">
          <Text
            className="text-white text-[42px] tracking-tight"
            style={{ fontFamily: "Merriweather_700Bold" }}
          >
            {entry.word}
          </Text>
          {phoneticText && (
            <View className="flex-row items-center mt-2 gap-2">
              <Text className="text-blue-100 text-lg">{phoneticText}</Text>
              <AudioButton audioUrl={audioUrl} size="sm" variant="light" />
            </View>
          )}
          {!phoneticText && (
            <View className="mt-3">
              <AudioButton audioUrl={audioUrl} size="md" variant="light" />
            </View>
          )}
        </View>
        <View className="mt-1">
          <AudioButton audioUrl={audioUrl} size="lg" variant="light" />
        </View>
      </View>

      {allAudio.length > 1 && (
        <View className="flex-row flex-wrap gap-2 mt-4">
          {phonetics
            .filter((p) => p.audio && p.audio.trim() !== "")
            .slice(0, 3)
            .map((p, i) => (
              <View
                key={i}
                className="bg-white/15 rounded-lg px-2.5 py-1 flex-row items-center gap-2"
              >
                <Text className="text-blue-100 text-xs">
                  {p.text || `Pronunciation ${i + 1}`}
                </Text>
                <AudioButton
                  audioUrl={p.audio ? normalizeAudioUrl(p.audio) : null}
                  size="sm"
                  variant="light"
                />
              </View>
            ))}
        </View>
      )}
    </View>
  );
}
