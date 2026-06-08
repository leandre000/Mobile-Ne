import { useState, useCallback } from "react";
import { DictionaryEntry } from "@/types/dictionary";
import { fetchWordDefinition } from "@/utils/api";

interface UseDictionaryReturn {
  data: DictionaryEntry[] | null;
  loading: boolean;
  error: string | null;
  notFound: boolean;
  currentWord: string;
  search: (word: string) => Promise<void>;
  clearResults: () => void;
}

export const useDictionary = (
  onSearchSuccess?: (word: string) => void,
): UseDictionaryReturn => {
  const [data, setData] = useState<DictionaryEntry[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [currentWord, setCurrentWord] = useState("");

  const search = useCallback(
    async (word: string) => {
      const trimmed = word.trim();
      if (!trimmed) return;

      setLoading(true);
      setError(null);
      setNotFound(false);
      setData(null);
      setCurrentWord(trimmed);

      try {
        const result = await fetchWordDefinition(trimmed);
        setData(result);
        onSearchSuccess?.(trimmed);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "";
        if (message === "NOT_FOUND") {
          setNotFound(true);
        } else if (message === "NETWORK_ERROR") {
          setError(
            "No internet connection. Please check your network and try again.",
          );
        } else {
          setError(message || "Something went wrong. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    },
    [onSearchSuccess],
  );

  const clearResults = useCallback(() => {
    setData(null);
    setError(null);
    setNotFound(false);
    setCurrentWord("");
  }, []);

  return { data, loading, error, notFound, currentWord, search, clearResults };
};
