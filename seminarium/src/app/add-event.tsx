import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function AddEventScreen() {
  const router = useRouter();
  const [eventName, setEventName] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddEvent = async () => {
    if (!eventName.trim() || !description.trim() || !location.trim()) {
      setError("Wypełnij wszystkie pola: nazwę, opis oraz lokalizację!");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch("http://localhost:5000/api/Event/Add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          EventName: eventName.trim(),
          EventDescription: description.trim(),
          EventLocation: location.trim(),
        }),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || `Błąd serwera: ${response.status}`);
      }

      // Powrót do listy wydarzeń po zapisaniu
      router.back();
    } catch (err: any) {
      setError(err.message || "Nie udało się dodać wydarzenia");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.screenBackground}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color="#2563EB" />
          <Text style={styles.backText}>Powrót</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Dodaj nowe wydarzenie</Text>
        <Text style={styles.subtitle}>
          Uzupełnij poniższe informacje, aby utworzyć wydarzenie.
        </Text>

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Pole: Nazwa wydarzenia */}
        <Text style={styles.label}>Nazwa wydarzenia</Text>
        <TextInput
          style={styles.input}
          placeholder="np. Spotkanie integracyjne"
          placeholderTextColor="#9CA3AF"
          value={eventName}
          onChangeText={setEventName}
        />

        {/* Pole: Lokalizacja */}
        <Text style={styles.label}>Lokalizacja</Text>
        <TextInput
          style={styles.input}
          placeholder="np. Rumia, ul. Dąbrowskiego 10 / Online"
          placeholderTextColor="#9CA3AF"
          value={location}
          onChangeText={setLocation}
        />

        {/* Pole: Opis */}
        <Text style={styles.label}>Opis wydarzenia</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Krótki opis czego dotyczy wydarzenie..."
          placeholderTextColor="#9CA3AF"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleAddEvent}
          disabled={loading}
          activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>
            {loading ? "Zapisywanie..." : "Zapisz wydarzenie"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screenBackground: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 460,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    alignSelf: "flex-start",
  },
  backText: {
    color: "#2563EB",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
    marginBottom: 20,
  },
  errorBox: {
    backgroundColor: "#FEE2E2",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
  },
  errorText: {
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "500",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#111827",
    backgroundColor: "#F9FAFB",
    marginBottom: 16,
  },
  textArea: {
    minHeight: 100,
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: "#1D4ED8",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  submitButtonDisabled: {
    backgroundColor: "#93C5FD",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
