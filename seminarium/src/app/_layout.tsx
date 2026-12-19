import * as SplashScreen from "expo-splash-screen";
import { StyleSheet, View } from "react-native";
import { PaperProvider } from "react-native-paper";
import Header from "../components/ui/Header";
import "../../global.css";
import Whole from "../components/ui/Whole";
import Footer from "@/components/ui/Footer";
SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  return (
    <PaperProvider>
      <View style={styles.container}>
        <Header />
        <View style={styles.content}>
          <Whole />
        </View>
        <Footer />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    overflow: "hidden",
  },
  content: {
    flex: 1,
    minHeight: 0,
    width: "100%",
  },
});
