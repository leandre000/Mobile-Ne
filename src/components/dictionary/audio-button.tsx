import { Icon } from "@/components/icon";
import { cn } from "@/utils/tailwind";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { Loader2, Pause, Volume2, VolumeX } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Pressable, Platform } from "react-native";

interface AudioButtonProps {
  audioUrl: string | null;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark";
}

const sizeMap = {
  sm: { container: "w-8 h-8", icon: "w-4 h-4" },
  md: { container: "w-10 h-10", icon: "w-5 h-5" },
  lg: { container: "w-12 h-12", icon: "w-[22px] h-[22px]" },
};

function WebAudioButton({
  audioUrl,
  size = "md",
  variant = "dark",
}: AudioButtonProps) {
  const { container, icon } = sizeMap[size];
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioUrl) {
      setIsLoading(true);
      const audio = new window.Audio(audioUrl);
      audioRef.current = audio;

      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);
      const handleEnded = () => setIsPlaying(false);
      const handleCanPlay = () => setIsLoading(false);
      const handleError = () => {
        setIsPlaying(false);
        setIsLoading(false);
      };

      audio.addEventListener("play", handlePlay);
      audio.addEventListener("pause", handlePause);
      audio.addEventListener("ended", handleEnded);
      audio.addEventListener("canplay", handleCanPlay);
      audio.addEventListener("error", handleError);

      return () => {
        audio.pause();
        audio.removeEventListener("play", handlePlay);
        audio.removeEventListener("pause", handlePause);
        audio.removeEventListener("ended", handleEnded);
        audio.removeEventListener("canplay", handleCanPlay);
        audio.removeEventListener("error", handleError);
        audioRef.current = null;
      };
    } else {
      audioRef.current = null;
      setIsPlaying(false);
      setIsLoading(false);
    }
  }, [audioUrl]);

  const handlePress = async () => {
    if (!audioRef.current || !audioUrl) return;

    // Stop other audio elements playing on the web page
    if (!isPlaying) {
      const allAudios = document.querySelectorAll("audio");
      allAudios.forEach((el) => {
        try {
          el.pause();
        } catch {}
      });
    }

    try {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.currentTime = 0;
        await audioRef.current.play();
      }
    } catch (e) {
      console.warn("Web playback error:", e);
    }
  };

  const isDisabled = !audioUrl;

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled || isLoading}
      className={cn(
        container,
        "rounded-full items-center justify-center active:opacity-80 transition-all",
        isDisabled
          ? "bg-slate-200 dark:bg-slate-800"
          : isPlaying
            ? "bg-lexi-blue"
            : variant === "light"
              ? "bg-white/25"
              : "bg-lexi-blue/15",
      )}
    >
      {isLoading ? (
        <Icon icon={Loader2} className={cn(icon, "text-lexi-blue animate-spin")} />
      ) : (
        <Icon
          icon={isDisabled ? VolumeX : isPlaying ? Pause : Volume2}
          className={cn(
            icon,
            isDisabled
              ? "text-slate-400 dark:text-slate-600"
              : isPlaying
                ? "text-white"
                : variant === "light"
                  ? "text-white"
                  : "text-lexi-blue",
          )}
        />
      )}
    </Pressable>
  );
}

function NativeAudioButton({
  audioUrl,
  size = "md",
  variant = "dark",
}: AudioButtonProps) {
  const { container, icon } = sizeMap[size];
  const player = useAudioPlayer(audioUrl);
  const status = useAudioPlayerStatus(player);

  const isPlaying = status.playing;
  const isBuffering = status.isBuffering;
  const isLoaded = status.isLoaded;
  const isLoading = isBuffering || (!isLoaded && !!audioUrl);

  const handlePress = async () => {
    if (!audioUrl) return;
    try {
      if (isPlaying) {
        player.pause();
      } else {
        await player.seekTo(0);
        player.play();
      }
    } catch (e) {
      console.warn("Native playback error:", e);
    }
  };

  const isDisabled = !audioUrl;

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled || isLoading}
      className={cn(
        container,
        "rounded-full items-center justify-center active:opacity-80 transition-all",
        isDisabled
          ? "bg-slate-200 dark:bg-slate-800"
          : isPlaying
            ? "bg-lexi-blue"
            : variant === "light"
              ? "bg-white/25"
              : "bg-lexi-blue/15",
      )}
    >
      {isLoading ? (
        <Icon icon={Loader2} className={cn(icon, "text-lexi-blue animate-spin")} />
      ) : (
        <Icon
          icon={isDisabled ? VolumeX : isPlaying ? Pause : Volume2}
          className={cn(
            icon,
            isDisabled
              ? "text-slate-400 dark:text-slate-600"
              : isPlaying
                ? "text-white"
                : variant === "light"
                  ? "text-white"
                  : "text-lexi-blue",
          )}
        />
      )}
    </Pressable>
  );
}

export function AudioButton(props: AudioButtonProps) {
  if (Platform.OS === "web") {
    return <WebAudioButton {...props} />;
  }
  return <NativeAudioButton {...props} />;
}
