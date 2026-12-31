import { Platform, StyleSheet, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import Header from "../components/ui/Header";
import Footer from "../components/ui/Footer";
import Whole from "../components/ui/Whole";
import { Stack } from "expo-router";
import WholeFriends from "@/components/WholeFriends";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
    margin: "0",
    justifyContent: "space-between",
  },
  content: {
    flex: 1,
    minHeight: 0,
    width: "100%",
  },
});

export default function Page() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
      <View style={styles.container}>
        <Header />
        <View>
          <WholeFriends />
        </View>

        <Footer />
      </View>
    </SafeAreaView>
  );
}
