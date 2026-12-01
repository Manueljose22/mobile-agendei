import HospitalCard from "@/src/components/hospitals/hospitalCard";
import { Button } from "@/src/components/button/Button";
import { HospitalSkeletonRow } from "@/src/components/skeleton/Skeleton";
import { useDoctorsQuery } from "@/src/hooks/queries/useDoctorsQuery";
import { useHospitalsQuery } from "@/src/hooks/queries/useHospitalsQuery";
import { Colors } from "@/src/styles/colors";
import { useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import {
  FlatList,
  RefreshControl,
  Text,
  View,
} from "react-native";

export default function SpecialtyHospitalsScreen() {
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
  const doctorsQuery = useDoctorsQuery();
  const hospitalsQuery = useHospitalsQuery();

  const hospitals = useMemo(() => {
    const hospitalIds = new Set(
      (doctorsQuery.data ?? [])
        .filter((doctor) => doctor.Specialty?.id === id && doctor.Hospital?.id)
        .map((doctor) => doctor.Hospital!.id)
    );

    return (hospitalsQuery.data ?? []).filter((hospital) =>
      hospitalIds.has(hospital.id)
    );
  }, [doctorsQuery.data, hospitalsQuery.data, id]);

  const isPending = doctorsQuery.isPending || hospitalsQuery.isPending;
  const isError = doctorsQuery.isError || hospitalsQuery.isError;
  const isRefetching =
    doctorsQuery.isRefetching || hospitalsQuery.isRefetching;

  const refresh = () => {
    void Promise.all([doctorsQuery.refetch(), hospitalsQuery.refetch()]);
  };

  if (isPending) {
    return (
      <View className="flex-1 bg-slate-50 px-5 pt-5">
        <View className="mb-5"><View className="h-6 w-48 rounded-md bg-slate-200 mb-2" /><View className="h-3 w-64 rounded-md bg-slate-200" /></View>
        {[0, 1, 2].map((item) => <HospitalSkeletonRow key={item} />)}
      </View>
    );
  }

  if (isError && hospitals.length === 0) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50 px-6">
        <Text className="text-center text-gray-600 mb-4">
          Não foi possível carregar os hospitais desta especialidade. Verifica
          a tua ligação e tenta novamente.
        </Text>
        <Button
          text="Tentar novamente"
          onPress={refresh}
          loading={isRefetching}
        />
      </View>
    );
  }

  return (
    <FlatList
      className="flex-1 bg-slate-50 px-5"
      contentContainerStyle={{ paddingTop: 20, paddingBottom: 32 }}
      data={hospitals}
      keyExtractor={(item) => item.id}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={refresh}
          tintColor={Colors.blue[300]}
          colors={[Colors.blue[300]]}
        />
      }
      ListHeaderComponent={
        <View className="mb-5">
          <Text className="text-xl font-semibold text-gray-800">
            {name || "Especialidade"}
          </Text>
          <Text className="mt-1 text-sm text-gray-500">
            Hospitais que disponibilizam esta especialidade
          </Text>
        </View>
      }
      renderItem={({ item }) => <HospitalCard hospital={item} />}
      ListEmptyComponent={
        <Text className="text-center text-gray-500 py-10">
          Ainda não existem hospitais com médicos associados a esta
          especialidade.
        </Text>
      }
    />
  );
}
