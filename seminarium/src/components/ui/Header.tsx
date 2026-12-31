import * as React from "react";
import { useRouter } from "expo-router";
import { Button, IconButton, Surface, Text } from "react-native-paper";
import { StyleSheet, View } from "react-native";


//łączenie z bazą dla Eventu


export default function Header() {
  const router = useRouter();

  return (
    <Surface elevation={4} style={styles.header}>
      <Surface elevation={0} style={styles.navigation}>
        <Button
          mode="text"
          icon="earth"
          onPress={() => router.navigate("/home")}
          textColor="#d7c4c4"
          style={styles.navItem}
          labelStyle={styles.navLabel}
        >
          Strona główna
        </Button>

        <Button
          mode="text"
          icon="account-group"
          onPress={() => router.navigate("/contacts")}
          textColor="#d7c4c4"
          style={styles.navItem}
          labelStyle={styles.navLabel}
        >
          Bliskie kontakty
        </Button>

        <Button
          mode="text"
          icon="map"
          onPress={() => router.navigate("/map")}
          textColor="#d7c4c4"
          style={styles.navItem}
          labelStyle={styles.navLabel}
        >
          Mapa
        </Button>

        <Button
          mode="text"
          icon="forum"
          onPress={() => router.navigate("/discussions")}
          textColor="#d7c4c4"
          style={styles.navItem}
          labelStyle={styles.navLabel}
        >
          Dyskusje
        </Button>

        <Button
          mode="text"
          icon="alert"
          onPress={() => router.navigate("/threats")}
          textColor="#d7c4c4"
          style={styles.navItem}
          labelStyle={styles.navLabel}
        >
          Zagrożenie ogólnoeuropejskie
        </Button>
      </Surface>

      <View style={styles.profile}>
        <IconButton
          icon="cog"
          iconColor="#d7c4c4"
          size={24}
          onPress={() => router.navigate("/profile")}
        />
        <Text variant="labelLarge" style={styles.profileLabel}>
          Profil
        </Text>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 64,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#1e3a8a",
  },
  navigation: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    borderRadius: 8,
    backgroundColor: "transparent",
  },
  navItem: {
    borderRadius: 8,
  },
  navLabel: {
    color: "#d7c4c4",
    fontSize: 16,
    fontWeight: "700",
  },
  profile: {
    position: "absolute",
    right: 20,
    alignItems: "center",
  },
  profileLabel: {
    color: "#d7c4c4",
  },
});
