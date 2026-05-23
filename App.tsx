import React, { useMemo } from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import { SchoolCard } from './components/SchoolCard';
import { SCHOOLS } from './constants/schools';
import { useCurrentLocation } from './hooks/useCurrentLocation';
import { distanceKm } from './utils/haversine';
import { openKakaoNav } from './utils/navigation';

export default function App() {
  const { coords, loading, denied } = useCurrentLocation();

  const sortedSchools = useMemo(() => {
    if (!coords) return SCHOOLS;
    return [...SCHOOLS].sort(
      (a, b) =>
        distanceKm(coords.lat, coords.lng, a.lat, a.lng) -
        distanceKm(coords.lat, coords.lng, b.lat, b.lng)
    );
  }, [coords]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      <View style={styles.header}>
        <Text style={styles.title}>구미 초등학교 길안내</Text>
        {loading && (
          <View style={styles.statusRow}>
            <ActivityIndicator size="small" color="#8E8E93" />
            <Text style={styles.statusText}>위치 확인 중…</Text>
          </View>
        )}
        {denied && (
          <Text style={styles.deniedText}>위치 권한이 필요합니다. 설정에서 허용해 주세요.</Text>
        )}
        {coords && (
          <Text style={styles.statusText}>
            현재 위치: {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
          </Text>
        )}
      </View>

      <FlatList
        data={sortedSchools}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <SchoolCard
            school={item}
            distance={
              coords
                ? distanceKm(coords.lat, coords.lng, item.lat, item.lng)
                : null
            }
            onNavigate={() => {
              if (coords) {
                openKakaoNav(item, coords.lat, coords.lng);
              } else {
                openKakaoNav(item, item.lat, item.lng);
              }
            }}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 6,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusText: {
    color: '#8E8E93',
    fontSize: 13,
  },
  deniedText: {
    color: '#FF453A',
    fontSize: 13,
  },
  list: {
    paddingBottom: 24,
  },
});
