import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Button, Card } from '../components';
import { useThemeStore } from '../stores/useThemeStore';
import { useAuthStore } from '../stores/useAuthStore';
import { useTranslation } from '../locales';

export const HomeScreen = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();
  const { user } = useAuthStore();
  const { t } = useTranslation();
  
  const features = [
    {
      title: 'Zustand State Management',
      description: 'Lightweight state management with persistence',
    },
    {
      title: 'TanStack Query',
      description: 'Powerful data fetching and caching',
    },
    {
      title: 'Zod Validation',
      description: 'Type-safe schema validation',
    },
    {
      title: 'React Navigation',
      description: 'Stack and tab navigation',
    },
    {
      title: 'Expo Localization',
      description: 'Multi-language support',
    },
    {
      title: 'MMKV Storage',
      description: 'Fast and secure persistent storage',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, isDarkMode && styles.titleDark]}>
            {t('home.welcome')}
          </Text>
          <Text style={[styles.subtitle, isDarkMode && styles.subtitleDark]}>
            {t('home.subtitle')}
          </Text>
          {user && (
            <Text style={[styles.greeting, isDarkMode && styles.greetingDark]}>
              Hello, {user.name}! 👋
            </Text>
          )}
        </View>

        <View style={styles.actions}>
          <Button
            title={isDarkMode ? 'Switch to Light' : 'Switch to Dark'}
            onPress={toggleTheme}
            variant="outline"
            style={styles.themeButton}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.sectionTitleDark]}>
            {t('home.features')}
          </Text>
          
          {features.map((feature, index) => (
            <Card
              key={index}
              title={feature.title}
              subtitle={feature.description}
              style={styles.featureCard}
            />
          ))}
        </View>

        <View style={styles.footer}>
          <Button
            title={t('home.getStarted')}
            onPress={() => {
              // Navigate to posts or other screen
              console.log('Get started pressed');
            }}
            variant="primary"
            size="large"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  containerDark: {
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 8,
  },
  titleDark: {
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitleDark: {
    color: '#98989D',
  },
  greeting: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: '600',
  },
  greetingDark: {
    color: '#0A84FF',
  },
  actions: {
    marginBottom: 32,
  },
  themeButton: {
    marginHorizontal: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  sectionTitleDark: {
    color: '#FFFFFF',
  },
  featureCard: {
    marginBottom: 8,
  },
  footer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
});
