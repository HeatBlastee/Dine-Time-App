import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Switch,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import Paho from "paho-mqtt";

// ---------- CONFIGURATION ----------
const MQTT_HOST = "broker.hivemq.com";
const MQTT_PORT = 8000; 
const MQTT_PATH = "/mqtt";

// MUST MATCH ARDUINO EXACTLY
const TOPIC_COMMAND = "home/door/command";
const TOPIC_STATUS = "home/door/status";

export default function Home() {
  const [doorOpen, setDoorOpen] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const clientRef = useRef(null);

  useEffect(() => {
    // 1. Create Client
    const clientId = "rn_app_" + Math.random().toString(16).slice(2, 8);
    console.log(`Initializing MQTT Client: ${clientId}`);

    const client = new Paho.Client(
      MQTT_HOST,
      Number(MQTT_PORT),
      MQTT_PATH,
      clientId
    );

    // 2. Set Callbacks
    client.onConnectionLost = (responseObj) => {
      console.log("⚠️ Connection lost:", responseObj.errorMessage);
      setIsConnected(false);
    };

    client.onMessageArrived = (message) => {
      const topic = message.destinationName;
      const payload = message.payloadString;
      console.log(`📩 Received: ${topic} -> ${payload}`);

      // Sync UI with Arduino Status
      if (topic === TOPIC_STATUS) {
        if (payload === "UNLOCKED") {
          setDoorOpen(true);
        } else if (payload === "LOCKED") {
          setDoorOpen(false);
        }
      }
    };

    // 3. Connect
    const onConnect = () => {
      console.log("✅ Connected to HiveMQ!");
      setIsConnected(true);

      // Subscribe to status to know when door actually moves
      client.subscribe(TOPIC_STATUS);
      console.log(`Subscribed to ${TOPIC_STATUS}`);
    };

    const onFailure = (err) => {
      console.log("❌ Connection failed:", err.errorMessage);
      setIsConnected(false);
    };

    client.connect({
      onSuccess: onConnect,
      onFailure: onFailure,
      useSSL: false, // HiveMQ Public WS uses non-SSL on 8000
      timeout: 10,
      keepAliveInterval: 60,
      cleanSession: true,
    });

    clientRef.current = client;

    // Cleanup on unmount
    return () => {
      if (client.isConnected()) {
        client.disconnect();
      }
    };
  }, []);

  const toggleDoor = (value) => {
    if (!isConnected) {
      Alert.alert("Connection Error", "Not connected to MQTT Broker");
      return;
    }

    // Optimistic Update (makes UI feel fast)
    setDoorOpen(value);

    // Send Command to Arduino
    // Match Arduino logic: "ON" = Unlock, "OFF" = Lock
    const command = value ? "ON" : "OFF";
    console.log(`Sending Command: ${command} to ${TOPIC_COMMAND}`);

    const message = new Paho.Message(command);
    message.destinationName = TOPIC_COMMAND;

    try {
      clientRef.current.send(message);
    } catch (err) {
      console.error("Publish Error:", err);
      // Revert UI if send fails
      setDoorOpen(!value);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Smart Lock Control</Text>

      {/* Connection Status Indicator */}
      <View
        style={[
          styles.statusBadge,
          { backgroundColor: isConnected ? "#4CAF50" : "#F44336" },
        ]}
      >
        <Text style={styles.statusText}>
          {isConnected ? "SYSTEM ONLINE" : "OFFLINE"}
        </Text>
      </View>

      {/* Lock State Text */}
      <Text style={styles.lockState}>{doorOpen ? "UNLOCKED" : "LOCKED"}</Text>

      {/* Toggle Switch */}
      <View style={styles.switchContainer}>
        <Switch
          value={doorOpen}
          onValueChange={toggleDoor}
          trackColor={{ false: "#555", true: "#2196F3" }}
          thumbColor={doorOpen ? "#FFF" : "#AAA"}
          style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }} // Make switch bigger
          disabled={!isConnected}
        />
      </View>

      <Text style={styles.instruction}>
        {isConnected ? "Tap switch to toggle lock" : "Connecting to server..."}
      </Text>

      {!isConnected && (
        <ActivityIndicator
          size="small"
          color="#666"
          style={{ marginTop: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 20,
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 40,
  },
  statusText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 12,
    letterSpacing: 1,
  },
  lockState: {
    fontSize: 32,
    fontWeight: "900",
    color: "#E0E0E0",
    marginBottom: 30,
    letterSpacing: 2,
  },
  switchContainer: {
    marginBottom: 30,
    padding: 10,
  },
  instruction: {
    fontSize: 14,
    color: "#888",
  },
});
