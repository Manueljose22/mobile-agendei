import { useState } from "react";
import * as SecureStore from "expo-secure-store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StatusBar,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ONBOARDING_STORAGE_KEY = "agendei-onboarding-completed";

const slides = [
  {
    eyebrow: "CUIDADOS DE SAÚDE, MAIS PERTO",
    title: "Encontra o cuidado certo para ti",
    description:
      "Descobre hospitais, especialidades e profissionais de saúde num só lugar.",
    icon: "search-outline",
    accentIcon: "medkit-outline",
    accentLabel: "Especialidades",
    badgeIcon: "location-outline",
    badgeLabel: "Hospitais perto de ti",
  },
  {
    eyebrow: "PROFISSIONAIS DE CONFIANÇA",
    title: "Conhece os médicos antes de escolher",
    description:
      "Consulta perfis, especialidades, experiência e os serviços disponíveis em cada hospital.",
    icon: "person-outline",
    accentIcon: "medkit-outline",
    accentLabel: "Perfil do médico",
    badgeIcon: "star-outline",
    badgeLabel: "Informação num só lugar",
  },
  {
    eyebrow: "A TUA CONSULTA, SEM COMPLICAÇÕES",
    title: "Marca a tua consulta em poucos passos",
    description:
      "Escolhe o serviço, encontra um horário disponível e acompanha o estado do teu agendamento.",
    icon: "calendar-outline",
    accentIcon: "time-outline",
    accentLabel: "Horários disponíveis",
    badgeIcon: "notifications-outline",
    badgeLabel: "Actualizações da consulta",
  },
] as const;

export default function Onboarding() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);
  const { height } = useWindowDimensions();
  const currentSlide = slides[activeIndex];
  const isLastSlide = activeIndex === slides.length - 1;

  const finishOnboarding = async () => {
    if (isFinishing) return;

    setIsFinishing(true);
    try {
      await SecureStore.setItemAsync(ONBOARDING_STORAGE_KEY, "true");
    } catch {
      // A navegação continua; se o armazenamento falhar, o onboarding poderá voltar a aparecer.
    } finally {
      router.replace("/auth/signIn");
      setIsFinishing(false);
    }
  };

  const handleContinue = () => {
    if (isLastSlide) {
      void finishOnboarding();
      return;
    }

    setActiveIndex((index) => Math.min(index + 1, slides.length - 1));
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View className="flex-1 px-6 pb-5">
        <View className="flex-row items-center justify-between pt-2">
          <Image
            source={require("@/src/assets/logo.png")}
            resizeMode="contain"
            style={{ width: 124, height: 42 }}
            accessibilityLabel="Agendei+"
          />
          {!isLastSlide ? (
            <Pressable
              onPress={() => void finishOnboarding()}
              disabled={isFinishing}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Saltar apresentação"
            >
              <Text className="text-base font-medium text-slate-500">Saltar</Text>
            </Pressable>
          ) : (
            <View className="w-10" />
          )}
        </View>

        <View
          className="mt-5 flex-1 items-center justify-center"
          style={{ minHeight: height * 0.34 }}
        >
          <View className="h-64 w-full max-w-sm items-center justify-center rounded-[36px] bg-blue-50">
            <View className="absolute h-52 w-52 rounded-full bg-blue-100" />
            <View className="h-36 w-36 items-center justify-center rounded-full bg-blue-600">
              <Ionicons name={currentSlide.icon} size={66} color="#FFFFFF" />
            </View>

            <View className="absolute left-4 top-8 flex-row items-center rounded-2xl bg-white px-3 py-2.5 shadow-sm">
              <View className="mr-2 h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
                <Ionicons name={currentSlide.accentIcon} size={20} color="#0D6EFD" />
              </View>
              <Text className="text-xs font-semibold text-slate-700">
                {currentSlide.accentLabel}
              </Text>
            </View>

            <View className="absolute bottom-7 right-3 flex-row items-center rounded-2xl bg-white px-3 py-2.5 shadow-sm">
              <View className="mr-2 h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
                <Ionicons name={currentSlide.badgeIcon} size={20} color="#0D6EFD" />
              </View>
              <Text className="max-w-[145px] text-xs font-semibold text-slate-700">
                {currentSlide.badgeLabel}
              </Text>
            </View>
          </View>
        </View>

        <View className="pb-2">
          <Text className="mb-3 text-center text-xs font-bold tracking-[2px] text-blue-600">
            {currentSlide.eyebrow}
          </Text>
          <Text className="text-center text-[30px] font-bold leading-[37px] text-slate-900">
            {currentSlide.title}
          </Text>
          <Text className="mx-2 mt-4 text-center text-base leading-7 text-slate-500">
            {currentSlide.description}
          </Text>
        </View>

        <View className="mt-8">
          <View className="mb-7 flex-row items-center justify-center gap-2">
            {slides.map((slide, index) => (
              <View
                key={slide.eyebrow}
                className={`h-2 rounded-full ${index === activeIndex ? "w-8 bg-blue-600" : "w-2 bg-blue-100"}`}
              />
            ))}
          </View>

          <Pressable
            onPress={handleContinue}
            disabled={isFinishing}
            accessibilityRole="button"
            accessibilityLabel={isLastSlide ? "Começar a utilizar o Agendei" : "Continuar para o próximo ecrã"}
            className={`h-14 flex-row items-center justify-center rounded-2xl ${isFinishing ? "bg-blue-300" : "bg-blue-600"}`}
          >
            {isFinishing ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text className="mr-2 text-base font-semibold text-white">
                  {isLastSlide ? "Começar" : "Continuar"}
                </Text>
                <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
              </>
            )}
          </Pressable>

          <Text className="mt-4 text-center text-xs text-slate-400">
            {activeIndex + 1} de {slides.length}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
