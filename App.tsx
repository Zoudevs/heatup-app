import * as React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { useExpoRouter } from 'expo-router';

export default function App() {
  const router = useExpoRouter();
  
  return (
    <SafeAreaView style={styles.container} />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
