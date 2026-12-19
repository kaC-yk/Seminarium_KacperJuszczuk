import * as Device from "expo-device";
import { Platform, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { Link } from "expo-router";

export default function IndexScreen() {
  return <SafeAreaView />;

  <View>
    <Link href="/home">home</Link>
  </View>;
}
