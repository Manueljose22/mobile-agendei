import { Button } from "@/src/components/button/Button";
import { useSpecialitiesQuery } from "@/src/hooks/queries/useSpecialitiesQuery";
import { DoctorsServices } from "@/src/services/doctors/DoctorsServices";
import { IDoctorsSave } from "@/src/services/doctors/types";
import { HospitalsServices } from "@/src/services/hospitals/HospitalsServices";
import { IHospital } from "@/src/services/hospitals/types";
import { Colors } from "@/src/styles/colors";
import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import {
  ArrowLeftIcon,
  MagnifyingGlassIcon,
  StethoscopeIcon,
  HospitalIcon,
  XCircleIcon,
} from "phosphor-react-native";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Keyboard,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SearchFilter = "all" | "doctors" | "hospitals" | "specialties";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt");
}

function DoctorResult({ doctor }: { doctor: IDoctorsSave }) {
  return (
    <Pressable
      onPress={() => {
        Keyboard.dismiss();
        router.push({ pathname: "/doctor/[id]", params: { id: doctor.id } });
      }}
      className="flex-row items-center py-3 border-b border-gray-100"
      accessibilityRole="button"
      accessibilityLabel={`Abrir perfil de ${doctor.name}`}
    >
      <Image
        source={{ uri: doctor.photo ?? "https://cdn-icons-png.flaticon.com/512/6210/6210017.png" }}
        className="w-12 h-12 rounded-full bg-gray-100"
      />
      <View className="flex-1 ml-3">
        <Text className="font-semibold text-gray-800">{doctor.name}</Text>
        <Text className="text-sm text-gray-500 mt-1">
          {doctor.Specialty?.name ?? "Especialidade não indicada"}
          {doctor.Hospital?.name ? ` · ${doctor.Hospital.name}` : ""}
        </Text>
      </View>
      <StethoscopeIcon size={20} color={Colors.blue[300]} />
    </Pressable>
  );
}

function HospitalResult({ hospital }: { hospital: IHospital }) {
  return (
    <Pressable
      onPress={() => {
        Keyboard.dismiss();
        router.push({ pathname: "/hospital/[id]", params: { id: hospital.id } });
      }}
      className="flex-row items-center py-3 border-b border-gray-100"
      accessibilityRole="button"
      accessibilityLabel={`Abrir hospital ${hospital.name}`}
    >
      <Image
        source={{
          uri: hospital.images[0]?.urlImagem ?? "https://cdn-icons-png.flaticon.com/512/2966/2966327.png",
        }}
        className="w-12 h-12 rounded-xl bg-gray-100"
      />
      <View className="flex-1 ml-3">
        <Text className="font-semibold text-gray-800">{hospital.name}</Text>
        <Text className="text-sm text-gray-500 mt-1" numberOfLines={2}>
          {hospital.address}
        </Text>
      </View>
      <HospitalIcon size={20} color={Colors.blue[300]} />
    </Pressable>
  );
}

export default function GlobalSearchScreen() {
  const { q } = useLocalSearchParams<{ q?: string }>();
  const initialQuery = typeof q === "string" ? q : "";

  return <GlobalSearchContent key={initialQuery} initialQuery={initialQuery} />;
}

function GlobalSearchContent({ initialQuery }: { initialQuery: string }) {
  const [search, setSearch] = useState(initialQuery);
  const [debouncedSearch, setDebouncedSearch] = useState(initialQuery);
  const [filter, setFilter] = useState<SearchFilter>("all");
  const term = debouncedSearch.trim();
  const enabled = term.length >= 2;

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(timeout);
  }, [search]);

  const doctorsQuery = useQuery({
    queryKey: ["directory-search", "doctors", term],
    queryFn: () => DoctorsServices.search(term),
    enabled,
    staleTime: 60 * 1000,
  });

  const hospitalsQuery = useQuery({
    queryKey: ["directory-search", "hospitals", term],
    queryFn: () => HospitalsServices.search(term),
    enabled,
    staleTime: 60 * 1000,
  });

  const specialitiesQuery = useSpecialitiesQuery();
  const normalizedTerm = normalize(term);
  const filteredSpecialties = useMemo(
    () =>
      (specialitiesQuery.data ?? []).filter((specialty) =>
        normalize(specialty.name).includes(normalizedTerm)
      ),
    [specialitiesQuery.data, normalizedTerm]
  );

  const doctors = doctorsQuery.data ?? [];
  const hospitals = hospitalsQuery.data ?? [];
  const isLoading = enabled && (doctorsQuery.isPending || hospitalsQuery.isPending);
  const hasError = enabled && (doctorsQuery.isError || hospitalsQuery.isError);
  const showDoctors = filter === "all" || filter === "doctors";
  const showHospitals = filter === "all" || filter === "hospitals";
  const showSpecialties = filter === "all" || filter === "specialties";
  const hasResults =
    (showDoctors && doctors.length > 0) ||
    (showHospitals && hospitals.length > 0) ||
    (showSpecialties && filteredSpecialties.length > 0);

  const filters: { key: SearchFilter; label: string }[] = [
    { key: "all", label: "Todos" },
    { key: "doctors", label: "Médicos" },
    { key: "hospitals", label: "Hospitais" },
    { key: "specialties", label: "Especialidades" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="flex-row items-center px-5 pt-3 pb-4">
        <Pressable
          onPress={() => router.back()}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          className="mr-3"
        >
          <ArrowLeftIcon size={25} color={"#323434"} />
        </Pressable>
        <Text className="text-xl font-semibold text-gray-800">Pesquisar</Text>
      </View>

      <View className="mx-5 flex-row items-center bg-white border border-gray-200 rounded-xl px-3">
        <MagnifyingGlassIcon size={22} color={Colors.gray[400]} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Médicos, hospitais ou especialidades"
          placeholderTextColor="#9CA3AF"
          autoFocus
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          onSubmitEditing={() => {
            Keyboard.dismiss();
            setDebouncedSearch(search.trim());
          }}
          accessibilityLabel="Pesquisar médicos, hospitais ou especialidades"
          className="flex-1 px-3 py-3 text-gray-800"
        />
        {search.length > 0 ? (
          <Pressable
            onPress={() => setSearch("")}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Limpar pesquisa"
          >
            <XCircleIcon size={22} color={Colors.gray[400]} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 16, gap: 8 }}
      >
        {filters.map((item) => (
          <Pressable
            key={item.key}
            onPress={() => setFilter(item.key)}
            className={`px-4 py-2 rounded-full ${filter === item.key ? "bg-blue-600" : "bg-white border border-gray-200"}`}
          >
            <Text className={`font-medium ${filter === item.key ? "text-white" : "text-gray-600"}`}>
              {item.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}
      >
        {search.trim().length === 0 ? (
          <View className="items-center pt-16 px-6">
            <View className="w-16 h-16 rounded-full bg-blue-50 items-center justify-center mb-4">
              <MagnifyingGlassIcon size={30} color={Colors.blue[300]} />
            </View>
            <Text className="text-lg font-semibold text-gray-800">O que procuras?</Text>
            <Text className="text-center text-gray-500 mt-2">
              Pesquisa médicos pelo nome, hospitais pela localização ou encontra uma especialidade.
            </Text>
          </View>
        ) : search.trim().length < 2 ? (
          <Text className="text-center text-gray-500 mt-8">Escreve pelo menos 2 caracteres para pesquisar.</Text>
        ) : isLoading ? (
          <View className="flex-row items-center justify-center py-12">
            <ActivityIndicator color={Colors.blue[300]} />
            <Text className="ml-3 text-gray-500">A pesquisar...</Text>
          </View>
        ) : hasError ? (
          <View className="items-center py-10">
            <Text className="text-center text-gray-600 mb-3">
              Não foi possível concluir a pesquisa. Verifica a ligação e tenta novamente.
            </Text>
            <Button
              text="Tentar novamente"
              onPress={() => {
                void doctorsQuery.refetch();
                void hospitalsQuery.refetch();
              }}
              loading={doctorsQuery.isFetching || hospitalsQuery.isFetching}
            />
          </View>
        ) : !hasResults ? (
          <View className="items-center py-12">
            <Text className="font-semibold text-gray-700">Nenhum resultado encontrado</Text>
            <Text className="text-center text-gray-500 mt-2">
              Experimenta outro nome, hospital ou especialidade.
            </Text>
          </View>
        ) : (
          <>
            {showDoctors && doctors.length > 0 ? (
              <View className="mb-5">
                <Text className="text-base font-semibold text-gray-800 mb-1">Médicos ({doctors.length})</Text>
                {doctors.map((doctor) => <DoctorResult key={doctor.id} doctor={doctor} />)}
              </View>
            ) : null}
            {showHospitals && hospitals.length > 0 ? (
              <View className="mb-5">
                <Text className="text-base font-semibold text-gray-800 mb-1">Hospitais ({hospitals.length})</Text>
                {hospitals.map((hospital) => <HospitalResult key={hospital.id} hospital={hospital} />)}
              </View>
            ) : null}
            {showSpecialties && filteredSpecialties.length > 0 ? (
              <View className="mb-5">
                <Text className="text-base font-semibold text-gray-800 mb-1">Especialidades ({filteredSpecialties.length})</Text>
                {filteredSpecialties.map((specialty) => (
                  <Pressable
                    key={specialty.id}
                    onPress={() => {
                      Keyboard.dismiss();
                      router.push({
                        pathname: "/home/specialty/[id]",
                        params: { id: specialty.id, name: specialty.name },
                      });
                    }}
                    className="flex-row items-center py-4 border-b border-gray-100"
                    accessibilityRole="button"
                    accessibilityLabel={`Ver hospitais com a especialidade ${specialty.name}`}
                  >
                    <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center">
                      <StethoscopeIcon size={20} color={Colors.blue[300]} />
                    </View>
                    <Text className="flex-1 ml-3 font-medium text-gray-800">{specialty.name}</Text>
                  </Pressable>
                ))}
              </View>
            ) : null}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
