import { useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { useAuthStore } from "../store/useAuthStore";

const ONBOARDING_STORAGE_KEY = "agendei-onboarding-completed";

export default function Index() {
  const { user, hasHydrated } = useAuthStore();
  const [hasCheckedOnboarding, setHasCheckedOnboarding] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    if (!hasHydrated || user) {
      return;
    }

    let isMounted = true;

    const checkOnboarding = async () => {
      try {
        const completed = await SecureStore.getItemAsync(ONBOARDING_STORAGE_KEY);
        if (isMounted) {
          setHasCompletedOnboarding(completed === "true");
        }
      } catch {
        if (isMounted) {
          setHasCompletedOnboarding(false);
        }
      } finally {
        if (isMounted) {
          setHasCheckedOnboarding(true);
        }
      }
    };

    void checkOnboarding();

    return () => {
      isMounted = false;
    };
  }, [hasHydrated, user]);

  if (!hasHydrated || (!user && !hasCheckedOnboarding)) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#0D6EFD" />
      </View>
    );
  }

  if (user) {
    return <Redirect href="/(dashboard)/home" />;
  }

  return hasCompletedOnboarding
    ? <Redirect href="/auth/signIn" />
    : <Redirect href="/onboarding" />;
}
