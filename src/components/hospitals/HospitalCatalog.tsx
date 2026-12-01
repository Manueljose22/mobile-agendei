import { specialtyIcons } from "@/src/constants/specialtyIcons";
import { IDoctorsSave } from "@/src/services/doctors/types";
import { Link } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

type HospitalSpecialtyCardProps = {
  hospitalId: string;
  specialtyId: string;
  name: string;
  layout?: "horizontal" | "grid";
};

export function HospitalSpecialtyCard({
  hospitalId,
  specialtyId,
  name,
  layout = "horizontal",
}: HospitalSpecialtyCardProps) {
  return (
    <Link
      href={{
        pathname: "/hospital/[id]/specialties/[specialtyId]",
        params: { id: hospitalId, specialtyId },
      }}
      asChild
    >
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Ver médicos da especialidade ${name}`}
        className={layout === "grid" ? "w-28 mb-4" : "mr-8 mb-4"}
      >
        <View
          style={{ elevation: 5 }}
          className="h-36 w-28 flex-col justify-center items-center bg-gray-200 rounded-lg py-4 shadow-md shadow-slate-500"
        >
          <View className="mb-4 bg-white p-4 rounded-full">
            {specialtyIcons[name] ?? (
              <Text className="text-xl font-semibold text-blue-600">
                {name.slice(0, 1).toUpperCase()}
              </Text>
            )}
          </View>
          <Text className="text-gray-700 font-medium text-sm text-center px-1" numberOfLines={2}>
            {name}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

export function HospitalDoctorCard({
  doctor,
  layout = "horizontal",
}: {
  doctor: IDoctorsSave;
  layout?: "horizontal" | "grid";
}) {
  const isGrid = layout === "grid";

  return (
    <Link
      href={{ pathname: "/doctor/[id]", params: { id: doctor.id } }}
      asChild
    >
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Ver perfil do médico ${doctor.name}`}
        className={
          isGrid
            ? "p-4 bg-gray-200 rounded-2xl mb-4"
            : "mr-8 p-4 bg-gray-200 rounded-2xl mb-4"
        }
      >
        <View className="flex flex-col items-center">
          <Image
            className={isGrid ? "w-36 h-44 rounded-2xl" : "w-32 h-40 rounded-2xl"}
            resizeMode="cover"
            source={{
              uri:
                doctor.photo ??
                "https://cdn-icons-png.flaticon.com/512/6210/6210017.png",
            }}
          />
          <View className="mt-2">
            <Text className="text-base font-medium text-center">
              {doctor.name}
            </Text>
            <Text className="text-gray-600 font-medium text-center">
              {doctor.Specialty?.name ?? "Especialidade não indicada"}
            </Text>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
