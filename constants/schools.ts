export interface School {
  id: number;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export const SCHOOLS: School[] = [
  {
    id: 1,
    name: '구미인덕초등학교',
    address: '경북 구미시 산동읍 신당인덕3로 25',
    lat: 36.162009,
    lng: 128.437471,
  },
  {
    id: 2,
    name: '구미신평초등학교',
    address: '경북 구미시 신비로4길 15',
    lat: 36.1213251,
    lng: 128.3653024,
  },
  {
    id: 3,
    name: '구미덕촌초등학교',
    address: '경북 구미시 옥성면 선상서로 584',
    lat: 36.159,
    lng: 128.245,
  },
  {
    id: 4,
    name: '선산초등학교',
    address: '경북 구미시 선산읍 선산중앙로 87-4',
    lat: 36.24392,
    lng: 128.30133,
  },
  {
    id: 5,
    name: '구미무을초등학교',
    address: '경북 구미시 무을면 송삼1길 33',
    lat: 36.2641232,
    lng: 128.1973159,
  },
  {
    id: 6,
    name: '구미옥성초등학교',
    address: '경북 구미시 옥성면 주아2길 18-13',
    lat: 36.163,
    lng: 128.238,
  },
  {
    id: 7,
    name: '구미도개초등학교',
    address: '경북 구미시 도개면 도안로 108',
    lat: 36.302,
    lng: 128.330,
  },
];
