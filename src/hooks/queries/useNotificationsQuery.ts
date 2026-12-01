import { useQuery } from "@tanstack/react-query";
import { NotificationsServices } from "@/src/services/notifications/NotificationsServices";
import { queryKeys } from "@/src/services/queries/queryKeys";

export function useNotificationsQuery() {
  return useQuery({
    queryKey: queryKeys.notifications.all,
    queryFn: NotificationsServices.GetAll,
    staleTime: 30 * 1000,
    refetchInterval: 30 * 1000,
    refetchIntervalInBackground: false,
  });
}
