import { Button } from "@/src/components/button/Button";
import { HospitalDoctorCard } from "@/src/components/hospitals/HospitalCatalog";
import { useDoctorsQuery } from "@/src/hooks/queries/useDoctorsQuery";
import { useHospitalQuery } from "@/src/hooks/queries/useHospitalsQuery";
import { SkeletonBlock } from "@/src/components/skeleton/Skeleton";
import { Colors } from "@/src/styles/colors";
import { useLocalSearchParams } from "expo-router";
import { FlatList, RefreshControl, Text, View } from "react-native";

export default function HospitalSpecialtyDoctorsScreen() {
  const { id, specialtyId } = useLocalSearchParams<{
    id: string;
    specialtyId: string;
  }>();
  const hospitalQuery = useHospitalQuery(id);
  const doctorsQuery = useDoctorsQuery();

  const doctors = (doctorsQuery.data ?? []).filter(
    (doctor) =>
      doctor.Hospital?.id === id && doctor.Specialty?.id === specialtyId
  );
  const specialtyName = doctors[0]?.Specialty?.name;

  if (hospitalQuery.isPending || doctorsQuery.isPending) {
    return (
      <View className="flex-1 bg-slate-50 px-5 pt-5">
        <SkeletonBlock className="w-2/3 h-6 mb-2" />
        <SkeletonBlock className="w-1/3 h-3 mb-6" />
        <View className="flex-row flex-wrap justify-between gap-y-4">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <View key={item} className="w-[48%] rounded-2xl bg-white p-3">
              <SkeletonBlock className="w-full h-40 rounded-xl mb-3" />
              <SkeletonBlock className="w-4/5 h-4 mb-2" />
              <SkeletonBlock className="w-3/5 h-3 mb-2" />
              <SkeletonBlock className="w-2/3 h-3" />
            </View>
          ))}
        </View>
      </View>
    );
  }

  if (hospitalQuery.isError || doctorsQuery.isError || !hospitalQuery.data) {
    return (
      <View className="flex-1 items-center justify-center bg-white px-6">
        <Text className="text-center text-gray-600">
          Não foi possível carregar os médicos desta especialidade.
        </Text>
        <View className="mt-3 w-full">
          <Button
            text="Tentar novamente"
            onPress={() => {
              void Promise.all([hospitalQuery.refetch(), doctorsQuery.refetch()]);
            }}
            loading={hospitalQuery.isRefetching || doctorsQuery.isRefetching}
          />
        </View>
      </View>
    );
  }

  return (
    <FlatList
      className="flex-1 bg-slate-50 px-5"
      contentContainerStyle={{ paddingTop: 20, paddingBottom: 32 }}
      data={doctors}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={{ justifyContent: "space-between", gap: 12 }}
      refreshControl={
        <RefreshControl
          refreshing={hospitalQuery.isRefetching || doctorsQuery.isRefetching}
          onRefresh={() => {
            void Promise.all([hospitalQuery.refetch(), doctorsQuery.refetch()]);
          }}
          tintColor={Colors.blue[300]}
          colors={[Colors.blue[300]]}
        />
      }
      ListHeaderComponent={
        <View className="mb-5">
          <Text className="text-xl font-semibold text-gray-800">
            {specialtyName ?? "Especialidade"}
          </Text>
          <Text className="mt-1 text-sm text-gray-500">
            {hospitalQuery.data.name}
          </Text>
        </View>
      }
      renderItem={({ item }) => <HospitalDoctorCard doctor={item} layout="grid" />}
      ListEmptyComponent={
        <Text className="py-10 text-center text-gray-500">
          Não foram encontrados médicos desta especialidade neste hospital.
        </Text>
      }
    />
  );
}
