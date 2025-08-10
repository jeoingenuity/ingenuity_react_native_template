import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { Button, Card } from '../components';
import { useThemeStore } from '../stores/useThemeStore';
import { useTranslation } from '../locales';

export const SettingsScreen = () => {
  const { isDarkMode, theme, setTheme } = useThemeStore();
  const { t, locale, setLocale, supportedLocales } = useTranslation();

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    Alert.alert(t('common.ok'), t('settings.themeChanged'));
  };

  const handleLanguageChange = () => {
    const newLocale = locale === 'en' ? 'es' : 'en';
    setLocale(newLocale);
    Alert.alert(t('common.ok'), `Language changed to ${newLocale === 'en' ? 'English' : 'Español'}`);
  };

  const themeOptions = [
    { key: 'light', label: t('settings.light') },
    { key: 'dark', label: t('settings.dark') },
    { key: 'system', label: t('settings.system') },
  ];

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.sectionTitleDark]}>
            {t('settings.appearance')}
          </Text>
          
          <Card
            title={t('settings.theme')}
            subtitle={`Current: ${theme}`}
            style={styles.settingCard}
          >
            <View style={styles.themeOptions}>
              {themeOptions.map((option) => (
                <Button
                  key={option.key}
                  title={option.label}
                  onPress={() => handleThemeChange(option.key as any)}
                  variant={theme === option.key ? 'primary' : 'outline'}
                  size="small"
                  style={styles.themeButton}
                />
              ))}
            </View>
          </Card>
          
          <Card
            title={t('settings.language')}
            subtitle={`Current: ${locale === 'en' ? 'English' : 'Español'}`}
            onPress={handleLanguageChange}
            style={styles.settingCard}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.sectionTitleDark]}>
            {t('settings.privacy')}
          </Text>
          
          <Card
            title={t('settings.notifications')}
            onPress={() => console.log('Notifications settings')}
            style={styles.settingCard}
          />
          
          <Card
            title={t('settings.privacy')}
            onPress={() => console.log('Privacy settings')}
            style={styles.settingCard}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.sectionTitleDark]}>
            {t('settings.about')}
          </Text>
          
          <Card
            title={t('settings.support')}
            onPress={() => console.log('Support')}
            style={styles.settingCard}
          />
          
          <Card
            title={t('profile.version')}
            subtitle="1.0.0"
            style={styles.settingCard}
          />
          
          <Card
            title={t('settings.about')}
            subtitle="Ingenuity React Native Template"
            style={styles.settingCard}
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  sectionTitleDark: {
    color: '#FFFFFF',
  },
  settingCard: {
    marginBottom: 8,
  },
  themeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  themeButton: {
    flex: 1,
    minWidth: 80,
  },
});
