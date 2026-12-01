import { Dispatch, ReactNode, SetStateAction } from "react";
import { Pressable, Text, View } from "react-native";

type CategoriesProps = {
  setSelectedOption?: Dispatch<SetStateAction<string | null>>;
  onPress?: () => void;
  name: string;
  icon: ReactNode;
};

export default function Category({
  name,
  icon,
  setSelectedOption,
  onPress,
}: CategoriesProps) {
  const content = (
    <View
      style={{ elevation: 5 }}
      className="h-36 w-28 mb-4 flex flex-col justify-center items-center bg-gray-200 me-3 rounded-lg py-4 shadow-md shadow-slate-500"
    >
      <View className="mb-4 bg-white p-4 rounded-full">{icon}</View>
      <Text className="text-gray-700 font-medium text-sm">{name}</Text>
    </View>
  );

  const handlePress = onPress ?? (setSelectedOption ? () => setSelectedOption(name) : undefined);

  if (!handlePress) return content;

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={onPress ? `Ver hospitais com a especialidade ${name}` : `Filtrar médicos pela especialidade ${name}`}
      accessibilityHint={onPress ? "Abre a lista de hospitais que disponibilizam esta especialidade." : "Aplica este filtro à lista de médicos."}
    >
      {content}
    </Pressable>
  );
}
