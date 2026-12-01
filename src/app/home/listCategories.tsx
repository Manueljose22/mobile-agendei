import Category from "@/src/components/categories/category";
import { Button } from "@/src/components/button/Button";
import { SkeletonBlock } from "@/src/components/skeleton/Skeleton";
import { specialtyIcons } from "@/src/constants/specialtyIcons";
import { useSpecialitiesQuery } from "@/src/hooks/queries/useSpecialitiesQuery";
import { Colors } from "@/src/styles/colors";
import { useState } from "react";
import { router } from "expo-router";
import { FlatList, RefreshControl, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function CategoriesSkeleton() {
  return (
    <View className="flex-row flex-wrap justify-between px-2 pt-4">
      {Array.from({ length: 12 }, (_, index) => (
        <View key={index} className="w-[30%] items-center mb-6 rounded-xl bg-slate-50 p-3">
          <SkeletonBlock className="w-16 h-16 rounded-full mb-3" />
          <SkeletonBlock className="w-20 h-3 rounded-md" />
        </View>
      ))}
    </View>
  );
}

export default function ListCategories() {
  const specialitiesQuery = useSpecialitiesQuery();
  const specialities = specialitiesQuery.data ?? [];
  const [isRefreshing, setRefreshing] = useState(false);

  const refresh = async () => {
    setRefreshing(true);
    try {
      await specialitiesQuery.refetch();
    } finally {
      setRefreshing(false);
    }
  };

  if (specialitiesQuery.isPending) {
    return (
      <SafeAreaView className="flex-1 bg-white py-5 px-5">
        <StatusBar barStyle="dark-content" />
        <CategoriesSkeleton />
      </SafeAreaView>
    );
  }

  if (specialitiesQuery.isError && specialities.length === 0) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white px-6">
        <Text className="text-center text-red-500">
          Não foi possível carregar as especialidades.
        </Text>
        <Button
          text="Tentar novamente"
          onPress={() => void specialitiesQuery.refetch()}
          loading={specialitiesQuery.isRefetching}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white py-5 px-5">
      <StatusBar barStyle="dark-content" />
      <FlatList
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing || specialitiesQuery.isRefetching}
            onRefresh={refresh}
            tintColor={Colors.blue[300]}
            colors={[Colors.blue[300]]}
          />
        }
        data={specialities}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Category
            icon={specialtyIcons[item.name]}
            name={item.name}
            onPress={() =>
              router.push({
                pathname: "/home/specialty/[id]",
                params: { id: item.id, name: item.name },
              })
            }
          />
        )}
      />
    </SafeAreaView>
  );
}
