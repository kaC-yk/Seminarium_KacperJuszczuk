import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Friend {
  id: number;
  friendName: string;
  isFriend: boolean;
}

export default function WholeFriends() {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const API_URL = 'http://localhost:5000/api/Friends/List';

    const fetchFriends = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Błąd serwera: ${response.status}`);
        }

        const data: Friend[] = await response.json();
        setFriends(data);
      } catch (err: any) {
        setError(err.message || 'Nie udało się pobrać listy przyjaciół');
      } finally {
        setLoading(false);
      }
    };

    fetchFriends();
  }, []);

  const filteredFriends = friends.filter((friend) =>
    friend.friendName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <View style={styles.centerScreen}>
        <Text style={styles.loadingText}>Ładowanie znajomych...</Text>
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
      {/* Główny wycentrowany kontener */}
      <View style={styles.container}>
        {/* Sekcja górnego profilu */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <View style={styles.mainAvatar}>
              <Ionicons name="person" size={50} color="#7A5BA6" />
            </View>
            <View style={styles.onlineDotLarge} />
          </View>

          <Text style={styles.profileSubtitle}>JACK UI</Text>
          <Text style={styles.profileId}>VX : JAS-666</Text>
        </View>

        {/* Nagłówek sekcji */}
        <Text style={styles.sectionTitle}>Friends</Text>

        {/* Pasek wyszukiwania */}
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color="#B0B0B8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search or add friends"
            placeholderTextColor="#B0B0B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Lista  */}
        {filteredFriends.map((item) => (
          <View key={item.id} style={styles.card}>
            {/* Lewa strona: Awatar + informacje */}
            <View style={styles.cardLeft}>
              <View style={styles.cardAvatarWrapper}>
                <View style={styles.cardAvatar}>
                  <Text style={styles.cardAvatarText}>
                    {item.friendName.charAt(0).toUpperCase()}
                  </Text>
                </View>
                {item.isFriend && <View style={styles.onlineDotSmall} />}
              </View>

              <View style={styles.cardInfo}>
                <Text style={styles.friendName} numberOfLines={1}>
                  {item.friendName}
                </Text>
                <Text style={styles.statusPrimary}>
                  {item.isFriend ? 'Connected' : 'offline'}
                </Text>
                <Text style={styles.statusSecondary}>
                  {item.isFriend ? 'is playing a game' : '1 hour since last'}
                </Text>
              </View>
            </View>

            {/* Prawa strona: Opcje i przycisk Invite */}
            <View style={styles.cardRight}>
              <TouchableOpacity hitSlop={8}>
                <Text style={styles.dotsButton}>•••</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.inviteButton,
                  item.isFriend ? styles.inviteActive : styles.inviteInactive,
                ]}
              >
                <Text style={styles.inviteButtonText}>invite</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screenBackground: {
    flex: 1,
    width: '100%',
    backgroundColor: '#F3F1F7',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  container: {
    width: '100%',
    maxWidth: 460,
  },
  centerScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F1F7',
    padding: 20,
  },
  loadingText: {
    fontSize: 16,
    color: '#6B7280',
    fontStyle: 'italic',
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
    textAlign: 'center',
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarWrapper: {
    position: 'relative',
  },
  mainAvatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#DFD1F5',
    borderWidth: 4,
    borderColor: '#C5B0E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineDotLarge: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4CD964',
    position: 'absolute',
    top: 4,
    right: 4,
    borderWidth: 2,
    borderColor: '#F3F1F7',
  },
  profileSubtitle: {
    marginTop: 12,
    fontSize: 12,
    fontWeight: '700',
    color: '#9CA3AF',
    letterSpacing: 1.5,
  },
  profileId: {
    marginTop: 2,
    fontSize: 16,
    fontWeight: '900',
    color: '#111827',
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#9E76D6',
    marginBottom: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    fontStyle: 'italic',
    color: '#374151',
    outlineStyle: 'none' as any, // Usuwa domyślną ramkę focusu w przeglądarce
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardAvatarWrapper: {
    position: 'relative',
    marginRight: 16,
  },
  cardAvatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#EAE1F9',
    borderWidth: 2,
    borderColor: '#D4C2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardAvatarText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#7E57C2',
  },
  onlineDotSmall: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CD964',
    position: 'absolute',
    top: 2,
    right: 2,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cardInfo: {
    flex: 1,
    paddingRight: 8,
  },
  friendName: {
    fontSize: 18,
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#111827',
  },
  statusPrimary: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#6B7280',
    marginTop: 2,
  },
  statusSecondary: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#9CA3AF',
    marginTop: 2,
  },
  cardRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 62,
  },
  dotsButton: {
    color: '#D1D5DB',
    fontWeight: '700',
    letterSpacing: 2,
    fontSize: 14,
  },
  inviteButton: {
    paddingHorizontal: 22,
    paddingVertical: 7,
    borderRadius: 20,
  },
  inviteActive: {
    backgroundColor: '#9E78E8',
  },
  inviteInactive: {
    backgroundColor: '#BDBDBD',
  },
  inviteButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    fontStyle: 'italic',
  },
});
