import { useEffect, useState } from "react";
import { Animated, View } from "react-native";

type SkeletonBlockProps = {
  className?: string;
};

export function SkeletonBlock({ className = "" }: SkeletonBlockProps) {
  const [opacity] = useState(() => new Animated.Value(0.45));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.9,
          duration: 650,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 650,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      accessible={false}
      className={`bg-slate-200 rounded-xl ${className}`}
      style={{ opacity }}
    />
  );
}

export function SpecialtySkeletonRow() {
  return (
    <View className="flex-row mb-6">
      {[0, 1, 2].map((item) => (
        <View key={item} className="w-28 h-36 mr-3 rounded-lg bg-slate-100 items-center justify-center">
          <SkeletonBlock className="w-14 h-14 rounded-full mb-4" />
          <SkeletonBlock className="w-20 h-3 rounded-md" />
        </View>
      ))}
    </View>
  );
}

export function HospitalSkeletonRow() {
  return (
    <View className="flex-row gap-4 mb-6">
      {[0, 1].map((item) => (
        <View key={item} className="w-64 bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <SkeletonBlock className="w-full h-32 rounded-none" />
          <View className="p-4">
            <SkeletonBlock className="w-4/5 h-4 mb-3 rounded-md" />
            <SkeletonBlock className="w-full h-3 mb-2 rounded-md" />
            <SkeletonBlock className="w-3/5 h-3 rounded-md" />
          </View>
        </View>
      ))}
    </View>
  );
}

export function DoctorSkeletonRow() {
  return (
    <View className="flex-row gap-4 pb-4">
      {[0, 1].map((item) => (
        <View key={item} className="w-40 p-4 bg-gray-100 rounded-2xl items-center">
          <SkeletonBlock className="w-32 h-40 rounded-2xl" />
          <SkeletonBlock className="w-28 h-4 mt-3 rounded-md" />
          <SkeletonBlock className="w-20 h-3 mt-2 rounded-md" />
        </View>
      ))}
    </View>
  );
}

export function BookingSkeletonList() {
  return (
    <View className="px-5 pt-5">
      <View className="flex-row justify-center items-center mb-5 gap-5">
        {[0, 1, 2].map((item) => (
          <SkeletonBlock key={item} className="w-20 h-8 rounded-lg" />
        ))}
      </View>
      {[0, 1, 2].map((item) => (
        <View key={item} className="flex-row bg-slate-100 rounded-2xl p-4 mb-4">
          <SkeletonBlock className="w-20 h-24 rounded-xl" />
          <View className="flex-1 ml-3 justify-center">
            <SkeletonBlock className="w-4/5 h-4 mb-3" />
            <SkeletonBlock className="w-3/5 h-3 mb-2" />
            <SkeletonBlock className="w-full h-3 mb-2" />
            <SkeletonBlock className="w-2/5 h-3" />
          </View>
        </View>
      ))}
    </View>
  );
}
