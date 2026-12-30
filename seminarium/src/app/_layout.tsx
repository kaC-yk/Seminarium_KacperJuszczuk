import * as SplashScreen from "expo-splash-screen";
import { StyleSheet, View } from "react-native";
import { PaperProvider } from "react-native-paper";
import "../../global.css";

import {Stack} from "expo-router";
SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  return (
    <PaperProvider>
 <Stack screenOptions={{headerShown: false}}/>
 </PaperProvider>
);
}
