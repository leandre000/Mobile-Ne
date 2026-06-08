import {
  addToSearchHistory,
  buildHistoryList,
  clearSearchHistory,
  getSearchHistory,
  removeFromSearchHistory,
} from "@/utils/history";
import React, {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type DictionaryContextValue = {
  history: string[];
  recordSearch: (word: string) => void;
  removeHistoryItem: (word: string) => void;
  clearHistory: () => void;
  registerSearchHandler: (handler: (word: string) => void) => void;
  searchFromDrawer: (word: string) => void;
};

const DictionaryContext = createContext<DictionaryContextValue | null>(null);

export function DictionaryProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<string[]>([]);
  const searchRef = useRef<(word: string) => void>(() => {});

  useEffect(() => {
    getSearchHistory().then((items) => {
      if (items.length > 0) {
        setHistory(items);
      }
    });
  }, []);

  const recordSearch = useCallback((word: string) => {
    const normalized = word.trim();
    if (!normalized) return;

    setHistory((prev) => buildHistoryList(prev, normalized));
    addToSearchHistory(normalized);
  }, []);

  const removeHistoryItem = useCallback((word: string) => {
    const normalized = word.trim();
    if (!normalized) return;

    setHistory((prev) =>
      prev.filter((w) => w.toLowerCase() !== normalized.toLowerCase()),
    );
    removeFromSearchHistory(normalized);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    clearSearchHistory();
  }, []);

  const registerSearchHandler = useCallback((handler: (word: string) => void) => {
    searchRef.current = handler;
  }, []);

  const searchFromDrawer = useCallback((word: string) => {
    searchRef.current(word);
  }, []);

  const value = useMemo(
    () => ({
      history,
      recordSearch,
      removeHistoryItem,
      clearHistory,
      registerSearchHandler,
      searchFromDrawer,
    }),
    [
      history,
      recordSearch,
      removeHistoryItem,
      clearHistory,
      registerSearchHandler,
      searchFromDrawer,
    ],
  );

  return (
    <DictionaryContext value={value}>{children}</DictionaryContext>
  );
}

export function useDictionaryContext() {
  const context = use(DictionaryContext);
  if (!context) {
    throw new Error("useDictionaryContext must be used within DictionaryProvider");
  }
  return context;
}
