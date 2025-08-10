import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>🚀 Ingenuity React Native Template</Text>
        <Text style={styles.subtitle}>
          Modern React Native development with TypeScript
        </Text>
        <Text style={styles.description}>
          ✅ Zustand State Management{'\n'}
          ✅ TanStack Query{'\n'}
          ✅ Zod Validation{'\n'}
          ✅ React Navigation{'\n'}
          ✅ MMKV Storage{'\n'}
          ✅ Expo Localization{'\n'}
          ✅ TypeScript + ESLint + Prettier
        </Text>
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  description: {
    fontSize: 14,
    color: '#444',
    textAlign: 'center',
    lineHeight: 24,
  },
});
