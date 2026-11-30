import { useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useRouter } from "expo-router";

import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";

import { Colors } from "@/constants/theme";

const Page = () => {
  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState<"date" | "time">("date");

  const today = new Date();

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const in2Days = new Date(today);
  in2Days.setDate(in2Days.getDate() + 2);

  const in3Days = new Date(today);
  in3Days.setDate(in3Days.getDate() + 3);

  const nextDays = [
    "Today",
    `${tomorrow.getDate()}.${tomorrow.getMonth() + 1}`,
    `${in2Days.getDate()}.${in2Days.getMonth() + 1}`,
    `${in3Days.getDate()}.${in3Days.getMonth() + 1}`,
  ];

  const nextTimes = Array.from({ length: 24 * 12 }, (_, i) => {
    const hour = Math.floor(i / 12);
    const minute = (i % 12) * 5;

    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
  });

  const handleConfirm = () => {
    router.dismiss();
  };

  const handleDateChange = (event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }

    if (event.type === "set" && date) {
      setSelectedDate(date);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.pickerContainer}>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => {
            setPickerMode("date");
            setShowPicker(true);
          }}
        >
          <Text>{selectedDate.toLocaleDateString("tr-TR")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => {
            setPickerMode("time");
            setShowPicker(true);
          }}
        >
          <Text>
            {selectedDate.toLocaleTimeString("tr-TR", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={selectedDate}
            mode={pickerMode}
            display="default"
            minimumDate={pickerMode === "date" ? new Date() : undefined}
            onChange={handleDateChange}
          />
        )}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleConfirm}>
        <Text style={styles.buttonText}>Confirm</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Page;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  androidPickerContainer: {
    height: 200,
    flexDirection: "row",
    alignItems: "center",
  },
  androidPicker: {
    flex: 1,
  },
  button: {
    marginTop: 40,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.secondary,
    boxShadow: "0px 4px 12px rgba(0, 157, 224, 0.3)",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "rgb(255, 255, 255)",
  },
  pickerContainer: {
    flexDirection: "row",
    gap: 12,
    marginHorizontal: 16,
  },
  dateButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#F0F0F0",
    alignItems: "center",
  },
});
