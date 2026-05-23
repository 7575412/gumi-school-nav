import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

interface Coords {
  lat: number;
  lng: number;
}

interface LocationState {
  coords: Coords | null;
  loading: boolean;
  denied: boolean;
}

export function useCurrentLocation(): LocationState {
  const [state, setState] = useState<LocationState>({ coords: null, loading: true, denied: false });

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setState({ coords: null, loading: false, denied: true });
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setState({
        coords: { lat: pos.coords.latitude, lng: pos.coords.longitude },
        loading: false,
        denied: false,
      });
    })();
  }, []);

  return state;
}
