import * as React from 'react';
import { Platform } from 'react-native';
import { useExpoRouter, ExpoRouterProvider } from '@expo/router';

export default function App() {
  const router = useExpoRouter();
  
  return (
    <ExpoRouterProvider router={router} />
  );
}
