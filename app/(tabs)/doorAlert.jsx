import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../../assets/Colors.js";

const mockVisitor = {
  name: "Visitor Name",
  image: "https://randomuser.me/api/portraits/men/5.jpg",
  time: "12:30 PM",
  reason: "Delivery",
};

const DoorAlert = () => {
  const [doorOpen, setDoorOpen] = useState(false);

  const handleOpenDoor = () => {
    setDoorOpen(true);
    // TODO: send request to backend to unlock door
  };

  const handleCloseDoor = () => {
    setDoorOpen(false);
    // TODO: send request to backend to lock door
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Someone is at the Door!</Text>
      <Image source={{ uri: mockVisitor.image }} style={styles.avatar} />
      <Text style={styles.name}>{mockVisitor.name}</Text>
      <Text style={styles.time}>Time: {mockVisitor.time}</Text>
      <Text style={styles.reason}>Reason: {mockVisitor.reason}</Text>

      <View style={styles.buttonContainer}>
        {!doorOpen ? (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={handleOpenDoor}
          >
            <Text style={styles.buttonText}>Open Door</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.accent }]}
            onPress={handleCloseDoor}
          >
            <Text style={styles.buttonText}>Close Door</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.status}>Door is {doorOpen ? "Open" : "Closed"}</Text>
    </View>
  );
};

export default DoorAlert;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 20,
    textAlign: "center",
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: colors.primary,
    marginBottom: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.textPrimary,
    marginBottom: 8,
  },
  time: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  reason: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginHorizontal: 10,
  },
  buttonText: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "bold",
  },
  status: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 10,
  },
});
