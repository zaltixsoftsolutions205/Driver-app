import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import * as Location from "expo-location";
import { useRef, useState } from "react";
import { socket } from "../../api/socket";

export default function Home() {
  const { busId, name } = useLocalSearchParams();
  const watcher = useRef<any>(null);
  const [running, setRunning] = useState(false);

  const startTrip = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Location permission is required to start the trip");
      return;
    }

    watcher.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 4000,
        distanceInterval: 5,
      },
      (loc) => {
        socket.emit("bus-location", {
          busId,
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
        });
      }
    );

    setRunning(true);
  };

  const stopTrip = () => {
    watcher.current?.remove();
    watcher.current = null;
    setRunning(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Driver Dashboard</Text>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Driver Name</Text>
          <Text style={styles.value}>{name || "—"}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Bus ID</Text>
          <Text style={styles.value}>{busId || "—"}</Text>
        </View>

        {!running ? (
          <TouchableOpacity
            style={[styles.button, styles.startButton]}
            onPress={startTrip}
          >
            <Text style={styles.buttonText}>START TRIP</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.button, styles.stopButton]}
            onPress={stopTrip}
          >
            <Text style={styles.buttonText}>STOP TRIP</Text>
          </TouchableOpacity>
        )}

        <Text
          style={[
            styles.status,
            { color: running ? "#16A34A" : "#DC2626" },
          ]}
        >
          {running ? "Trip Running" : "Trip Stopped"}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 24,
    color: "#111827",
  },
  infoCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  button: {
    marginTop: 18,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  startButton: {
    backgroundColor: "#16A34A",
  },
  stopButton: {
    backgroundColor: "#DC2626",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  status: {
    marginTop: 14,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
});
