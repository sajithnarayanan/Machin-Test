import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import SchemeDetailsScreen from './src/screens/SchemeDetailsScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SchemeDetailsScreen />
    </SafeAreaProvider>
  );
}
