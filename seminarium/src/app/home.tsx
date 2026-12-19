import * as React from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { Link } from "expo-router";
import { View } from "react-native";
export default function HomeRouter() {
  return (
    <View>
      <Link href="/" asChild>
        home
      </Link>
    </View>
  );
}
