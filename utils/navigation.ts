import { Linking } from 'react-native';
import { School } from '../constants/schools';

export async function openKakaoNav(school: School, curLat: number, curLng: number) {
  const appUrl = `kakaomap://route?sp=${curLat},${curLng}&ep=${school.lat},${school.lng}&by=CAR`;
  const webUrl = `https://map.kakao.com/link/to/${encodeURIComponent(school.name)},${school.lat},${school.lng}`;

  const canOpen = await Linking.canOpenURL(appUrl);
  await Linking.openURL(canOpen ? appUrl : webUrl);
}
