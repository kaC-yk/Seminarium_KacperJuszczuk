import * as React from "react";
import { StyleSheet } from "react-native";
import { Surface, Text } from "react-native-paper";

export default function Whole() {
  return (
    <Surface style={styles.container} elevation={0}>
      <Text variant="headlineSmall" style={styles.title}>
        Witaj w aplikacji!
      </Text>
      <Text variant="bodyMedium" style={styles.description}>
        To jest przykładowa aplikacja stworzona przy użyciu React Native i Expo.
      </Text>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  title: {
    marginBottom: 8,
    fontWeight: "700",
  },
  description: {
    textAlign: "center",
  },
});