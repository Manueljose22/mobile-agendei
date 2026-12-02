import { Colors } from "@/src/styles/colors";
import { MagnifyingGlassIcon, SlidersHorizontalIcon } from "phosphor-react-native";
import { router } from "expo-router";
import { useState } from "react";
import { Keyboard, Pressable, TextInput, View } from "react-native";

export const SearchComponent = () => {
  const [search, setSearch] = useState("");

  const openResults = () => {
    const query = search.trim();
    if (!query) {
      Keyboard.dismiss();
      router.navigate("/(dashboard)/search");
      return;
    }
    Keyboard.dismiss();
    router.navigate({ pathname: "/(dashboard)/search", params: { q: query } });
  };

  return (
    <View className="flex-row items-center bg-gray-200 px-3 rounded-xl">
      <MagnifyingGlassIcon size={24} weight="regular" color={Colors.gray[500]} />
      <TextInput
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={openResults}
        placeholder="Médicos, hospitais ou especialidades"
        placeholderTextColor={Colors.gray[500]}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel="Pesquisar médicos, hospitais ou especialidades"
        className="flex-1 mx-3 py-3 text-gray-700"
      />
      <Pressable
        onPress={openResults}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Ver resultados da pesquisa"
        className="py-2"
      >
        <SlidersHorizontalIcon size={22} weight="duotone" color={Colors.blue[300]} />
      </Pressable>
    </View>
  );
};
