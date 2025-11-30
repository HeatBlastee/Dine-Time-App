import { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../assets/Colors.js";
import HistoryDetailsModal from "../historydetails.jsx";

const mockHistory = [
  {
    id: "1",
    name: "John Doe",
    time: "08:30 AM",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    role: "Visitor",
    contact: "123-456-7890",
  },
  {
    id: "2",
    name: "Jane Smith",
    time: "09:15 AM",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
    role: "Resident",
    contact: "987-654-3210",
  },
  {
    id: "3",
    name: "Mike Johnson",
    time: "10:00 AM",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
    role: "Visitor",
    contact: "555-555-5555",
  },
  {
    id: "4",
    name: "Emily Davis",
    time: "11:45 AM",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
    role: "Resident",
    contact: "111-222-3333",
  },
];

const History = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openUserDetails = (user) => {
    setSelectedUser(user);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedUser(null);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => openUserDetails(item)}
    >
      <Image source={{ uri: item.image }} style={styles.avatar} />
      <View style={styles.textContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Entry History</Text>
        <FlatList
          data={mockHistory}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 16 }}
        />
        <HistoryDetailsModal
          visible={modalVisible}
          onClose={closeModal}
          user={selectedUser}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default History;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.primary,
    marginVertical: 16,
    textAlign: "center",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1f1f1f",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  textContainer: { flex: 1 },
  name: { fontSize: 18, fontWeight: "bold", color: colors.textPrimary },
  time: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
});
