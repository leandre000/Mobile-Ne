import AsyncStorage from "@react-native-async-storage/async-storage";
import { HISTORY_STORAGE_KEY, MAX_HISTORY_ITEMS } from "@/constants";

let memoryHistory: string[] = [];

export const getSearchHistory = async (): Promise<string[]> => {
  try {
    const stored = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        memoryHistory = parsed;
        return parsed;
      }
    }
  } catch {
    // fall through to in-memory cache
  }
  return memoryHistory;
};

export const addToSearchHistory = async (word: string): Promise<string[]> => {
  const normalized = word.trim();
  if (!normalized) return memoryHistory;

  memoryHistory = buildHistoryList(memoryHistory, normalized);

  try {
    await AsyncStorage.setItem(
      HISTORY_STORAGE_KEY,
      JSON.stringify(memoryHistory),
    );
  } catch {
    // keep in-memory history even if persistence fails
  }

  return memoryHistory;
};

export const removeFromSearchHistory = async (word: string): Promise<string[]> => {
  const normalized = word.trim();
  if (!normalized) return memoryHistory;

  memoryHistory = memoryHistory.filter(
    (w) => w.toLowerCase() !== normalized.toLowerCase(),
  );

  try {
    await AsyncStorage.setItem(
      HISTORY_STORAGE_KEY,
      JSON.stringify(memoryHistory),
    );
  } catch {}

  return memoryHistory;
};

export const clearSearchHistory = async (): Promise<void> => {
  memoryHistory = [];
  try {
    await AsyncStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch {}
};

export const buildHistoryList = (
  history: string[],
  word: string,
): string[] => {
  const normalized = word.trim();
  if (!normalized) return history;

  const filtered = history.filter(
    (w) => w.toLowerCase() !== normalized.toLowerCase(),
  );
  return [normalized, ...filtered].slice(0, MAX_HISTORY_ITEMS);
};
