import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { colors } from "../../assets/Colors.js";

const mockUser = {
  name: "John Doe",
  email: "johndoe@example.com",
  phone: "+1 234 567 890",
  image: "https://randomuser.me/api/portraits/men/1.jpg",
};

const Profile = () => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: mockUser.image }} style={styles.avatar} />
      <Text style={styles.name}>{mockUser.name}</Text>
      <Text style={styles.email}>{mockUser.email}</Text>
      <Text style={styles.phone}>{mockUser.phone}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => alert("Edit Profile clicked")}
      >
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.accent }]}
        onPress={() => alert("Logout clicked")}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    paddingTop: 40,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: colors.primary,
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  phone: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginBottom: 12,
  },
  buttonText: {
    color: colors.textPrimary,
    fontWeight: "bold",
    fontSize: 16,
  },
});
