import { Phonetic } from "@/types/dictionary";

export const normalizeAudioUrl = (url: string): string => {
  if (url.startsWith("//")) return `https:${url}`;
  return url;
};

export const getBestAudioUrl = (phonetics: Phonetic[]): string | null => {
  const withAudio = phonetics.filter(
    (p) => p.audio && p.audio.trim() !== "",
  );
  if (withAudio.length === 0) return null;
  const us = withAudio.find((p) => p.audio?.includes("-us"));
  const url = us?.audio || withAudio[0].audio || null;
  return url ? normalizeAudioUrl(url) : null;
};

export const getPhoneticText = (
  phonetic: string | undefined,
  phonetics: Phonetic[],
): string | null => {
  if (phonetic) return phonetic;
  const withText = phonetics.find((p) => p.text && p.text.trim() !== "");
  return withText?.text || null;
};

export const getAllAudioUrls = (phonetics: Phonetic[]): string[] => {
  return phonetics
    .filter((p) => p.audio && p.audio.trim() !== "")
    .map((p) => normalizeAudioUrl(p.audio!));
};
