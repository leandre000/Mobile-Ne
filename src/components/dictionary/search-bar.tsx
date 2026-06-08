import { Icon } from "@/components/icon";
import { cn } from "@/utils/tailwind";
import { AlertCircle, Search, XCircle } from "lucide-react-native";
import { useRef, useState } from "react";
import {
  Animated,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

interface SearchBarProps {
  onSearch: (word: string) => void;
  loading?: boolean;
  initialValue?: string;
}

export function SearchBar({
  onSearch,
  loading = false,
  initialValue = "",
}: SearchBarProps) {
  const [query, setQuery] = useState(initialValue);
  const [validationError, setValidationError] = useState("");
  const [focused, setFocused] = useState(false);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 8,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -8,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 6,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 60,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleSubmit = () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setValidationError("Please enter a word to search");
      shake();
      return;
    }

    if (trimmed.length > 40) {
      setValidationError("Word is too long (max 40 characters)");
      shake();
      return;
    }

    const wordRegex = /^[a-zA-Z\s-]+$/;
    if (!wordRegex.test(trimmed)) {
      setValidationError("Please enter letters, spaces, or hyphens only");
      shake();
      return;
    }

    setValidationError("");
    onSearch(trimmed);
  };

  const handleChange = (text: string) => {
    setQuery(text);
    if (validationError) setValidationError("");
  };

  const handleClear = () => {
    setQuery("");
    setValidationError("");
  };

  return (
    <View className="px-4 py-3">
      <Animated.View
        style={{ transform: [{ translateX: shakeAnim }] }}
        className={cn(
          "flex-row items-center rounded-2xl border px-4 bg-white shadow-card",
          validationError
            ? "border-red-400"
            : focused
              ? "border-lexi-blue"
              : "border-slate-200",
        )}
      >
        <Icon
          icon={Search}
          className={cn(
            "w-5 h-5 mr-2.5",
            focused ? "text-lexi-blue" : "text-slate-400",
          )}
        />
        <TextInput
          value={query}
          onChangeText={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onSubmitEditing={handleSubmit}
          placeholder="Search a word..."
          placeholderTextColor="#94a3b8"
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          editable={!loading}
          className="flex-1 py-4 text-base text-slate-900 font-sans"
          style={{ color: "#0f172a" }}
        />
        {query.length > 0 && (
          <Pressable onPress={handleClear} className="p-1 mr-1 active:opacity-60">
            <Icon icon={XCircle} className="w-4.5 h-4.5 text-slate-400" />
          </Pressable>
        )}
        <Pressable
          onPress={handleSubmit}
          disabled={loading}
          className={cn(
            "rounded-xl px-4 py-2.5 ml-1 active:opacity-80",
            loading ? "bg-lexi-blue/50" : "bg-lexi-blue",
          )}
        >
          <Text className="text-white font-semibold text-sm">
            {loading ? "..." : "Search"}
          </Text>
        </Pressable>
      </Animated.View>
      {validationError ? (
        <View className="flex-row items-center mt-2 px-1">
          <Icon icon={AlertCircle} className="w-3.5 h-3.5 text-red-500" />
          <Text className="text-red-500 text-xs ml-1">{validationError}</Text>
        </View>
      ) : null}
    </View>
  );
}
