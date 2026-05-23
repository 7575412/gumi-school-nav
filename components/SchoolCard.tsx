import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { School } from '../constants/schools';

interface Props {
  school: School;
  distance: number | null;
  onNavigate: () => void;
}

export function SchoolCard({ school, distance, onNavigate }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{school.name}</Text>
        <Text style={styles.address}>{school.address}</Text>
        {distance !== null && (
          <Text style={styles.distance}>{distance.toFixed(1)} km</Text>
        )}
      </View>
      <TouchableOpacity style={styles.button} onPress={onNavigate} activeOpacity={0.75}>
        <Text style={styles.buttonText}>길안내</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
  info: {
    flex: 1,
    marginRight: 12,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  address: {
    color: '#8E8E93',
    fontSize: 13,
    marginBottom: 4,
  },
  distance: {
    color: '#FF9F0A',
    fontSize: 13,
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#FF9F0A',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  buttonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '700',
  },
});
