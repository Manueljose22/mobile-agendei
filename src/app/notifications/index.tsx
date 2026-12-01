import { NotificationsServices } from "@/src/services/notifications/NotificationsServices";
import { Button } from "@/src/components/button/Button";
import { INotification } from "@/src/services/notifications/types";
import { useNotificationsQuery } from "@/src/hooks/queries/useNotificationsQuery";
import { queryKeys } from "@/src/services/queries/queryKeys";
import { useQueryClient } from "@tanstack/react-query";
import { Alert, FlatList, Pressable, RefreshControl, Text, View } from "react-native";
import { SkeletonBlock } from "@/src/components/skeleton/Skeleton";

const dateLabel = (value: string) => new Date(value).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" });

function NotificationsSkeleton() {
  return (
    <View className="flex-1 bg-slate-50 p-4">
      {[0, 1, 2, 3].map(item => (
        <View key={item} className="bg-white rounded-xl border border-slate-100 p-4 mb-3">
          <View className="flex-row justify-between items-center">
            <SkeletonBlock className="w-3/4 h-4" />
            <SkeletonBlock className="w-2 h-2 rounded-full" />
          </View>
          <SkeletonBlock className="w-full h-3 mt-4" />
          <SkeletonBlock className="w-4/5 h-3 mt-2" />
          <SkeletonBlock className="w-28 h-3 mt-4" />
        </View>
      ))}
    </View>
  );
}

export default function NotificationsScreen() {
  const query = useNotificationsQuery();
  const queryClient = useQueryClient();
  const items = query.data ?? [];

  const markRead = async (item: INotification) => {
    if (item.isRead) return;
    try {
      await NotificationsServices.MarkAsRead(item.id);
      queryClient.setQueryData<INotification[]>(queryKeys.notifications.all, (prev) =>
        prev?.map(n => n.id === item.id ? { ...n, isRead: true } : n));
    } catch { Alert.alert("Notificações", "Não foi possível atualizar a notificação. Verifica a tua ligação e tenta novamente."); }
  };

  if (query.isPending) return <NotificationsSkeleton />;

  if (query.isError) return <View className="flex-1 items-center justify-center px-6">
    <Text className="text-gray-500 text-center">Não foi possível carregar notificações.</Text>
    <Button text="Tentar novamente" onPress={() => void query.refetch()} loading={query.isRefetching} />
  </View>;

  return <FlatList className="flex-1 bg-slate-50" contentContainerStyle={{ padding: 16, flexGrow: 1 }} data={items} keyExtractor={item => item.id}
    refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={async () => { await query.refetch(); }} tintColor="#0D6EFD" />}
    ListEmptyComponent={<View className="flex-1 items-center justify-center py-20"><Text className="text-gray-500">Não tens notificações.</Text></View>}
    renderItem={({ item }) => <Pressable onPress={() => markRead(item)} accessibilityRole="button" accessibilityLabel={`Notificação: ${item.title}. ${item.message}`} accessibilityHint={item.isRead ? "Notificação já marcada como lida" : "Toque para marcar como lida"} accessibilityState={{ disabled: item.isRead }} className={`mb-3 rounded-xl p-4 border ${item.isRead ? "bg-white border-gray-100" : "bg-blue-50 border-blue-100"}`}>
      <View className="flex-row items-start justify-between"><Text className="font-semibold text-gray-800 flex-1 mr-2">{item.title}</Text>{!item.isRead && <View className="w-2 h-2 rounded-full bg-blue-600 mt-2" />}</View>
      <Text className="text-gray-600 mt-2">{item.message}</Text><Text className="text-xs text-gray-400 mt-3">{dateLabel(item.createdAt)}</Text>
    </Pressable>} />;
}