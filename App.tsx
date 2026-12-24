import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { Platform } from 'react-native';
import { useExpoRouter, ExpoRouterProvider } from '@expo/router';

export default function App() {
  const router = useExpoRouter();
  
  return (
    <NavigationContainer>
      <ExpoRouterProvider router={router} />
    </NavigationContainer>
  );
}
