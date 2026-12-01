import HospitalCard from "@/src/components/hospitals/hospitalCard";
import { useHospitalsQuery } from "@/src/hooks/queries/useHospitalsQuery";
import { HospitalSkeletonRow } from "@/src/components/skeleton/Skeleton";
import { Colors } from "@/src/styles/colors";
import { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  TextInput,
  View,
} from "react-native";

export default function ListHospitals() {
  const [search, setSearch] = useState("");
  const hospitalsQuery = useHospitalsQuery();
  const hospitals = useMemo(() => hospitalsQuery.data ?? [], [hospitalsQuery.data]);

  const filteredHospitals = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return hospitals;

    return hospitals.filter((hospital) =>
      [hospital.name, hospital.address, hospital.phone ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [hospitals, search]);

  const handleRefresh = async (): Promise<void> => {
    await hospitalsQuery.refetch();
  };

  if (hospitalsQuery.isPending) {
    return (
      <View className="flex-1 bg-slate-50 px-5 pt-5">
        <View className="h-12 rounded-xl bg-slate-200 mb-5" />
        {[0, 1, 2, 3].map((item) => <HospitalSkeletonRow key={item} />)}
      </View>
    );
  }

  if (hospitalsQuery.isError && hospitals.length === 0) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50 px-6">
        <Text className="text-gray-600 text-center mb-4">
          Não foi possível carregar os hospitais. Verifica a tua ligação e tenta novamente.
        </Text>
        <Pressable
          onPress={() => hospitalsQuery.refetch()}
          accessibilityRole="button"
          accessibilityLabel="Tentar carregar os hospitais novamente"
          className="px-4 py-3"
        >
          <Text className="text-blue-600 font-medium">Tentar novamente</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      className="flex-1 bg-slate-50 px-5"
      contentContainerStyle={{ paddingTop: 20, paddingBottom: 32 }}
      data={filteredHospitals}
      keyExtractor={(item) => item.id}
      refreshControl={
        <RefreshControl
          refreshing={hospitalsQuery.isRefetching}
          onRefresh={handleRefresh}
          tintColor={Colors.blue[300]}
          colors={[Colors.blue[300]]}
        />
      }
      ListHeaderComponent={
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Pesquisar por hospital ou endereço"
          placeholderTextColor="#9CA3AF"
          accessibilityLabel="Pesquisar hospitais por nome ou endereço"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          className="bg-white border border-gray-200 rounded-xl px-4 py-3 mb-5 text-gray-800"
        />
      }
      renderItem={({ item }) => <HospitalCard hospital={item} />}
      ListEmptyComponent={
        <Text className="text-center text-gray-500 py-10">
          {search ? "Nenhum hospital corresponde à pesquisa." : "Nenhum hospital disponível."}
        </Text>
      }
    />
  );
}
