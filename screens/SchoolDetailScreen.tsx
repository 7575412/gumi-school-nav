import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../App';
import { openKakaoNav } from '../utils/navigation';
import { distanceKm } from '../utils/haversine';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SchoolDetail'>;
  route: RouteProp<RootStackParamList, 'SchoolDetail'>;
};

export function SchoolDetailScreen({ route }: Props) {
  const { school, coords } = route.params;
  const dist = coords
    ? distanceKm(coords.lat, coords.lng, school.lat, school.lng)
    : null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: school.lat,
          longitude: school.lng,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        <Marker
          coordinate={{ latitude: school.lat, longitude: school.lng }}
          title={school.name}
          description={school.address}
          pinColor="#FF9F0A"
        />
      </MapView>

      <View style={styles.panel}>
        <Text style={styles.name}>{school.name}</Text>
        <Text style={styles.address}>{school.address}</Text>
        {dist !== null && (
          <Text style={styles.distance}>현재 위치에서 {dist.toFixed(1)} km</Text>
        )}

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.75}
          onPress={() => {
            if (coords) {
              openKakaoNav(school, coords.lat, coords.lng);
            } else {
              openKakaoNav(school, school.lat, school.lng);
            }
          }}
        >
          <Text style={styles.buttonText}>카카오맵으로 길안내 시작</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  map: { flex: 1 },
  panel: {
    backgroundColor: '#1C1C1E',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    gap: 6,
  },
  name: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  address: { color: '#8E8E93', fontSize: 14 },
  distance: { color: '#FF9F0A', fontSize: 14, fontWeight: '500', marginBottom: 4 },
  button: {
    backgroundColor: '#FF9F0A',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#000000', fontSize: 16, fontWeight: '700' },
});
