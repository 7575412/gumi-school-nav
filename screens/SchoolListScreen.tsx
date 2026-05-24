import React, { useMemo } from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SCHOOLS } from '../constants/schools';
import { useCurrentLocation } from '../hooks/useCurrentLocation';
import { distanceKm } from '../utils/haversine';
import { RootStackParamList } from '../App';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SchoolList'>;
};

export function SchoolListScreen({ navigation }: Props) {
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
            현재 위치 기준 거리순 정렬
          </Text>
        )}
      </View>

      <FlatList
        data={sortedSchools}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const dist = coords
            ? distanceKm(coords.lat, coords.lng, item.lat, item.lng)
            : null;
          return (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.75}
              onPress={() => navigation.navigate('SchoolDetail', { school: item, coords })}
            >
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.address}>{item.address}</Text>
                {dist !== null && (
                  <Text style={styles.distance}>{dist.toFixed(1)} km</Text>
                )}
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  header: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 12 },
  title: { color: '#FFFFFF', fontSize: 24, fontWeight: '700', marginBottom: 6 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusText: { color: '#8E8E93', fontSize: 13 },
  deniedText: { color: '#FF453A', fontSize: 13 },
  list: { paddingBottom: 24 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  info: { flex: 1, marginRight: 12 },
  name: { color: '#FFFFFF', fontSize: 16, fontWeight: '600', marginBottom: 4 },
  address: { color: '#8E8E93', fontSize: 13, marginBottom: 4 },
  distance: { color: '#FF9F0A', fontSize: 13, fontWeight: '500' },
  arrow: { color: '#8E8E93', fontSize: 22 },
});
