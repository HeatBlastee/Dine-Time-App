import { useRouter } from "expo-router";
import {
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from '../assets/Colors.js'; // import your color theme


export default function Dock() {
  const router = useRouter();


  const handleNext = async () => {
    await AsyncStorage.setItem("visited", "true");
    router.push("/home");
  };


  return (
    <LinearGradient
      colors={[colors.background, '#1C1C1C']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1, padding: 20 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ alignItems: 'center', marginBottom: 40 }}>
            <Text style={{ color: colors.primary, fontSize: 36, fontWeight: 'bold', marginBottom: 12 }}>
              Latch
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 16, textAlign: 'center' }}>
              Lock Control
            </Text>
          </View>


          <TouchableOpacity
            onPress={handleNext}
            style={{ backgroundColor: colors.accent, paddingVertical: 16, paddingHorizontal: 40, borderRadius: 12 }}
          >
            <Text style={{ color: colors.textPrimary, fontWeight: '700', textAlign: 'center', fontSize: 16 }}>
              Next
            </Text>
          </TouchableOpacity>
        </ScrollView>
        <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      </SafeAreaView>
    </LinearGradient>
  );
}