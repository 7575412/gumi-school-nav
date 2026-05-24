import { Linking } from 'react-native';
import { School } from '../constants/schools';

export async function openAppleNav(school: School, curLat: number, curLng: number) {
  const url = `maps://?saddr=${curLat},${curLng}&daddr=${school.lat},${school.lng}&dirflg=d`;
  await Linking.openURL(url);
}
