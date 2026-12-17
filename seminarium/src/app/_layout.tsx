import * as SplashScreen from "expo-splash-screen";
import { View } from "react-native";
import { PaperProvider } from "react-native-paper";
import Header from "../components/ui/Header";
import "../../global.css";
import Whole from "../components/ui/Whole";
import Footer from "@/components/ui/Footer";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  return (
    <PaperProvider>
      <View
        style={{ height: "100vh" as any, width: "100%", overflow: "hidden" }}
        className="flex-col bg-gray-100 dark:bg-gray-800"
      >
        <Header />
        <View style={{ flex: 1, minHeight: 0, width: "100%" }}>
          <Whole />
        </View>
        <Footer />
      </View>
    </PaperProvider>
  );
}