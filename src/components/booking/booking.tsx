import { Colors } from "@/src/styles/colors";
import { CalendarIcon, ClockIcon, MapPinIcon } from "phosphor-react-native";
import { Image, Text, TouchableOpacity, View } from "react-native";

type bookingProps = {
    day: Date;
    hour: string;
    doctor: string;
    speciality: string;
    hospital: string;
    service: string;
    photo: string;
    status: string;
    btnCancel: () => void;
    btnUpdate: () => void;
    isCancelling?: boolean;
    actionsDisabled?: boolean;
};

export const Booking = ({
    speciality,
    btnCancel,
    btnUpdate,
    day,
    doctor,
    photo,
    hospital,
    hour,
    service,
    status,
    isCancelling = false,
    actionsDisabled = false
}: bookingProps) => {
    const isCancelled = status?.toLowerCase() === "cancelado";

    return (
        <View style={{ elevation: 6 }} className="bg-white rounded-lg shadow-md p-4 mb-4">
            <View className="rounded-lg mb-2 flex-row gap-3 items-center justify-between">
                <View className="flex-row items-center gap-2">
                    <CalendarIcon color={Colors.blue[300]} size={18} weight="fill" />
                    <Text className="text-gray-600 text-sm font-medium">{day.toString().split("T")[0]}</Text>
                </View>
                <View className="flex-row items-center gap-2">
                    <ClockIcon color={Colors.blue[300]} size={18} weight="fill" />
                    <Text className="text-gray-600 text-sm font-medium">{hour}</Text>
                </View>
            </View>

            <View className="self-start rounded-full px-2.5 py-0.5 mb-2"
                style={{ backgroundColor: isCancelled ? "#fee2e2" : "#dbeafe" }}>
                <Text className="text-xs font-semibold"
                    style={{ color: isCancelled ? "#b91c1c" : "#1d4ed8" }}>
                    {status || "Pendente"}
                </Text>
            </View>

            <View className="border-b border-gray-200 mb-3" />
            <View className="mb-3 flex-row gap-3 items-center">
                <Image
                    className="w-20 h-24 rounded-lg"
                    resizeMode="cover"
                    source={{ uri: photo ?? "https://cdn-icons-png.flaticon.com/512/6210/6210017.png" }}
                />
                <View className="flex-1 gap-0.5">
                    <Text className="text-base font-semibold">{doctor}</Text>
                    <Text className="text-sm text-gray-600">{speciality}</Text>
                    <Text className="text-sm text-gray-600">{hospital} <MapPinIcon color={Colors.blue[300]} size={14} weight="fill" /></Text>
                    <Text className="text-sm text-gray-600 font-medium">{service}</Text>
                </View>
            </View>

            {!isCancelled ? (
                <View className="flex-row items-center gap-2">
                    <TouchableOpacity
                        onPress={btnCancel}
                        disabled={actionsDisabled}
                        activeOpacity={0.8}
                        accessibilityRole="button"
                        accessibilityLabel={isCancelling ? "Cancelar consulta, a cancelar" : "Cancelar consulta"}
                        accessibilityState={{ disabled: actionsDisabled, busy: isCancelling }}
                        className={`min-h-11 rounded-lg p-3 flex-1 ${actionsDisabled ? "bg-red-300" : "bg-red-500"}`}
                    >
                        <Text className="text-white text-center font-semibold">
                            {isCancelling ? "A cancelar..." : "Cancelar"}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={btnUpdate}
                        disabled={actionsDisabled}
                        activeOpacity={0.8}
                        accessibilityRole="button"
                        accessibilityLabel="Reagendar consulta"
                        accessibilityState={{ disabled: actionsDisabled }}
                        className={`min-h-11 rounded-lg p-3 flex-1 ${actionsDisabled ? "bg-blue-300" : "bg-blue-500"}`}
                    >
                        <Text className="text-white text-center font-semibold">Reagendar</Text>
                    </TouchableOpacity>
                </View>
            ) : null}
        </View>
    );
};
