import { Icon } from "@/components/icon";
import { HelpCircle, RefreshCw, WifiOff, AlertTriangle } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

interface ErrorStateProps {
  type: "not_found" | "network" | "generic";
  word?: string;
  message?: string;
  onRetry?: () => void;
}

const config: Record<
  ErrorStateProps["type"],
  { icon: LucideIcon; iconColor: string; iconBg: string; title: string; subtitle: string }
> = {
  not_found: {
    icon: HelpCircle,
    iconColor: "#f59e0b",
    iconBg: "#fef3c7",
    title: "Word not found",
    subtitle:
      "We couldn't find that word. Check the spelling or try a different word.",
  },
  network: {
    icon: WifiOff,
    iconColor: "#ef4444",
    iconBg: "#fee2e2",
    title: "No connection",
    subtitle: "Please check your internet connection and try again.",
  },
  generic: {
    icon: AlertTriangle,
    iconColor: "#6366f1",
    iconBg: "#eef2ff",
    title: "Something went wrong",
    subtitle: "An unexpected error occurred. Please try again.",
  },
};

export function ErrorState({
  type,
  word,
  message,
  onRetry,
}: ErrorStateProps) {
  const c = config[type];
  const title = type === "not_found" && word ? `"${word}" not found` : c.title;
  const subtitle = type === "generic" && message ? message : c.subtitle;

  return (
    <View className="flex-1 items-center justify-center px-10 py-16">
      <View
        className="w-[88px] h-[88px] rounded-full items-center justify-center mb-6"
        style={{ backgroundColor: c.iconBg }}
      >
        <Icon
          icon={c.icon}
          className="w-11 h-11"
          style={{ color: c.iconColor }}
        />
      </View>
      <Text className="text-xl font-bold text-foreground text-center mb-2.5">
        {title}
      </Text>
      <Text className="text-[15px] text-muted-foreground text-center leading-[22px] mb-8">
        {subtitle}
      </Text>
      {onRetry && (
        <Pressable
          onPress={onRetry}
          className="bg-lexi-blue px-8 py-3.5 rounded-2xl flex-row items-center active:opacity-80"
        >
          <Icon icon={RefreshCw} className="w-[18px] h-[18px] text-white mr-2" />
          <Text className="text-white font-semibold text-[15px]">Try Again</Text>
        </Pressable>
      )}
    </View>
  );
}
