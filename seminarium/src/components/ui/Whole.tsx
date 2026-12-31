import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// 1. Zaktualizowany interfejs z nowymi polami
interface EventItem {
  id: number;
  eventName: string;
  description: string;
  location: string;
}

export default function WholeEvents() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const API_URL = 'http://localhost:5000/api/Event/List';

    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Błąd serwera: ${response.status}`);
        }

        const data: EventItem[] = await response.json();
        setEvents(data);
      } catch (err: any) {
        setError(err.message || 'Nie udało się pobrać listy wydarzeń');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerScreen}>
        <Text style={styles.loadingText}>Ładowanie wydarzeń...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerScreen}>
        <Text style={styles.errorText}>Błąd: {error}</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screenBackground}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.container}>
        {/* Nagłówek */}
        <View style={styles.header}>
          <Text style={styles.title}>Nadchodzące wydarzenia</Text>
          <Text style={styles.subtitle}>
            Liczba wydarzeń w bazie: {events.length}
          </Text>
        </View>

        {/* Komunikat, gdy baza jest pusta */}
        {events.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons name="calendar-outline" size={40} color="#9CA3AF" />
            <Text style={styles.emptyText}>Brak wydarzeń do wyświetlenia</Text>
          </View>
        ) : (
          /* Lista kart wydarzeń */
          events.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.iconBox}>
                <Ionicons name="calendar" size={24} color="#2563EB" />
              </View>

              {/* TUTAJ JEST CARD CONTENT */}
              <View style={styles.cardContent}>
                <Text style={styles.eventTitle}>{item.eventName}</Text>
                {item.location ? (
                  <Text style={styles.eventLocation}>📍 {item.location}</Text>
                ) : null}
                {item.description ? (
                  <Text style={styles.eventMeta} numberOfLines={2}>
                    {item.description}
                  </Text>
                ) : null}
              </View>

              <TouchableOpacity style={styles.detailsButton} activeOpacity={0.8}>
                <Text style={styles.detailsButtonText}>Szczegóły</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screenBackground: {
    flex: 1,
    width: '100%',
    backgroundColor: '#F3F4F6',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  container: {
    width: '100%',
    maxWidth: 500,
  },
  centerScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    padding: 20,
  },
  loadingText: {
    fontSize: 16,
    color: '#4B5563',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 16,
    color: '#DC2626',
    textAlign: 'center',
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emptyText: {
    marginTop: 10,
    fontSize: 15,
    color: '#6B7280',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cardContent: {
    flex: 1,
    paddingRight: 8,
  },
  eventTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  eventLocation: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
    marginTop: 3,
  },
  eventMeta: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 3,
  },
  detailsButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  detailsButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});
