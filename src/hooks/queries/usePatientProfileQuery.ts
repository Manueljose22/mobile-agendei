import { useQuery } from "@tanstack/react-query";
import { PatientsServices } from "@/src/services/patient/PatientServices";
import { queryKeys } from "@/src/services/queries/queryKeys";

export function usePatientProfileQuery(userId: string) {
  return useQuery({
    queryKey: queryKeys.patient.profile(userId),
    queryFn: PatientsServices.Profile,
    enabled: Boolean(userId),
    staleTime: 2 * 60 * 1000,
  });
}
