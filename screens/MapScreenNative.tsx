import { StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import MapView, { Callout, Marker } from 'react-native-maps';
import { CAFES } from '../data/cafes';
import useUserLocation from '../hooks/useUserLocation';
import { colors, radius, space } from '../theme';
import type { TabParamList } from '../types';

type MapProps = BottomTabScreenProps<TabParamList, 'Map'>;

// Used when we don't know where the user is
const FALLBACK = { latitude: 10.4602, longitude: 105.6331 };

export default function MapScreen({ navigation }: MapProps) {
  const { coords, status } = useUserLocation();
  const center = coords ?? FALLBACK;

  return null;
}
