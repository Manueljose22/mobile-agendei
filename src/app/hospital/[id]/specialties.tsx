import { HospitalSpecialtyCard } from "@/src/components/hospitals/HospitalCatalog";
import { useDoctorsQuery } from "@/src/hooks/queries/useDoctorsQuery";
import { useHospitalQuery } from "@/src/hooks/queries/useHospitalsQuery";
import { SkeletonBlock } from "@/src/components/skeleton/Skeleton";
import { Colors } from "@/src/styles/colors";
import { useLocalSearchParams } from "expo-router";
import { FlatList, Pressable, RefreshControl, Text, View } from "react-native";

export default function HospitalSpecialtiesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const hospitalQuery = useHospitalQuery(id);
  const doctorsQuery = useDoctorsQuery();

  const specialties = Array.from(
    new Map(
      (doctorsQuery.data ?? [])
        .filter((doctor) => doctor.Hospital?.id === id && doctor.Specialty)
        .map((doctor) => [doctor.Specialty!.id, doctor.Specialty!])
    ).values()
  );

  if (hospitalQuery.isPending || doctorsQuery.isPending) {
    return (
      <View className="flex-1 bg-slate-50 px-5 pt-5">
        <SkeletonBlock className="w-3/4 h-6 mb-2" />
        <SkeletonBlock className="w-2/3 h-3 mb-6" />
        <View className="flex-row flex-wrap justify-between gap-y-4">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <View key={item} className="w-[48%] rounded-2xl bg-white p-4 items-center">
              <SkeletonBlock className="w-full h-28 rounded-xl mb-4" />
              <SkeletonBlock className="w-4/5 h-4 mb-2" />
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
          Não foi possível carregar as especialidades deste hospital.
        </Text>
        <Pressable
          className="mt-3 px-4 py-3"
          accessibilityRole="button"
          accessibilityLabel="Tentar carregar as especialidades deste hospital novamente"
          onPress={() => {
            void hospitalQuery.refetch();
            void doctorsQuery.refetch();
          }}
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
      data={specialties}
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
            Especialidades — {hospitalQuery.data.name}
          </Text>
          <Text className="mt-1 text-sm text-gray-500">
            Especialidades com médicos associados a este hospital
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <HospitalSpecialtyCard hospitalId={id} specialtyId={item.id} name={item.name} layout="grid" />
      )}
      ListEmptyComponent={
        <Text className="py-10 text-center text-gray-500">
          Este hospital ainda não tem especialidades associadas.
        </Text>
      }
    />
  );
}
