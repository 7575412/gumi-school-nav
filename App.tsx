import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SchoolListScreen } from './screens/SchoolListScreen';
import { SchoolDetailScreen } from './screens/SchoolDetailScreen';
import { School } from './constants/schools';

export type RootStackParamList = {
  SchoolList: undefined;
  SchoolDetail: {
    school: School;
    coords: { lat: number; lng: number } | null;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#000000' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#000000' },
        }}
      >
        <Stack.Screen
          name="SchoolList"
          component={SchoolListScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SchoolDetail"
          component={SchoolDetailScreen}
          options={({ route }) => ({ title: route.params.school.name })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
