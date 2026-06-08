import { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";

function Skeleton({
  width,
  height,
  opacity,
  style,
}: {
  width: number | `${number}%`;
  height: number;
  opacity: Animated.Value;
  style?: object;
}) {
  return (
    <Animated.View
      style={[
        {
          width,
          height,
          backgroundColor: "#e2e8f0",
          borderRadius: 8,
          opacity,
        },
        style,
      ]}
    />
  );
}

export function LoadingState() {
  const pulse = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0.4,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [pulse]);

  return (
    <View className="pt-4">
      <View className="bg-lexi-blue/15 rounded-3xl mx-4 mb-4 px-6 py-8">
        <Skeleton width={180} height={48} opacity={pulse} style={{ marginBottom: 12 }} />
        <Skeleton width={100} height={20} opacity={pulse} />
      </View>

      {[1, 2].map((i) => (
        <View
          key={i}
          className="bg-card rounded-2xl mx-4 mb-3 p-5 shadow-card"
        >
          <Skeleton width={80} height={26} opacity={pulse} style={{ borderRadius: 20, marginBottom: 16 }} />
          <Skeleton width="100%" height={14} opacity={pulse} style={{ marginBottom: 8 }} />
          <Skeleton width="85%" height={14} opacity={pulse} style={{ marginBottom: 8 }} />
          <Skeleton width="70%" height={14} opacity={pulse} />
        </View>
      ))}

      <View className="items-center mt-2">
        <Text className="text-muted-foreground text-[13px]">Looking it up...</Text>
      </View>
    </View>
  );
}
