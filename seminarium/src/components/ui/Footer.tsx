import * as React from "react";
import { View, StyleSheet } from "react-native";
import { IconButton } from "react-native-paper";
import { router, useRouter } from "expo-router";

export default function CenteredIconBtn() {
  return (
    //TODO dodać że w onPress ma się otwierać modal z formularzem do dodawania eventu 
    <View style={styles.container}>
      <IconButton
        icon="plus"
        mode="contained"
        size={28}
        iconColor="#ffffff"
        containerColor="#1d4ed8"
         onPress={() => router.push("/add-event")}
      />
      Dodaj nowy event
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1f2f3f",
  },
});