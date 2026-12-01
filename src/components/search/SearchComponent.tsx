import { Colors } from "@/src/styles/colors";
import { MagnifyingGlassIcon, SlidersHorizontalIcon } from "phosphor-react-native";
import { router } from "expo-router";
import { Pressable, Text } from "react-native";

export const SearchComponent = () => {
  return (
    <Pressable
      onPress={() => router.push("/search")}
      accessibilityRole="button"
      accessibilityLabel="Pesquisar médicos, hospitais e especialidades"
      className="flex-row items-center justify-between bg-gray-200 py-3 px-3 rounded-xl"
    >
      <MagnifyingGlassIcon size={24} weight="regular" color={Colors.gray[500]} />
      <Text className="flex-1 mx-3 text-gray-500">
        Médicos, hospitais ou especialidades
      </Text>
      <SlidersHorizontalIcon size={22} weight="duotone" color={Colors.blue[300]} />
    </Pressable>
  );
};
