import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import { Button, Card } from '../components';
import { useThemeStore } from '../stores/useThemeStore';
import { useAuthStore } from '../stores/useAuthStore';
import { useTranslation } from '../locales';

export const ProfileScreen = () => {
  const { isDarkMode } = useThemeStore();
  const { user, logout } = useAuthStore();
  const { t } = useTranslation();

  const handleLogout = () => {
    logout();
  };

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {user && (
          <>
            <View style={styles.profileHeader}>
              <View style={styles.avatarContainer}>
                {user.avatar ? (
                  <Image source={{ uri: user.avatar }} style={styles.avatar} />
                ) : (
                  <View style={[styles.avatarPlaceholder, isDarkMode && styles.avatarPlaceholderDark]}>
                    <Text style={[styles.avatarText, isDarkMode && styles.avatarTextDark]}>
                      {user.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                )}
              </View>
              
              <Text style={[styles.name, isDarkMode && styles.nameDark]}>
                {user.name}
              </Text>
              <Text style={[styles.email, isDarkMode && styles.emailDark]}>
                {user.email}
              </Text>
            </View>

            <View style={styles.section}>
              <Card
                title={t('profile.editProfile')}
                onPress={() => console.log('Edit profile')}
                style={styles.menuCard}
              />
              
              <Card
                title={t('profile.accountSettings')}
                onPress={() => console.log('Account settings')}
                style={styles.menuCard}
              />
              
              <Card
                title={t('profile.privacy')}
                onPress={() => console.log('Privacy')}
                style={styles.menuCard}
              />
              
              <Card
                title={t('profile.notifications')}
                onPress={() => console.log('Notifications')}
                style={styles.menuCard}
              />
            </View>

            <View style={styles.footer}>
              <Button
                title={t('auth.logout')}
                onPress={handleLogout}
                variant="outline"
                size="large"
              />
            </View>
          </>
        )}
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
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 20,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E5E5EA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholderDark: {
    backgroundColor: '#38383A',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '600',
    color: '#8E8E93',
  },
  avatarTextDark: {
    color: '#98989D',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  nameDark: {
    color: '#FFFFFF',
  },
  email: {
    fontSize: 16,
    color: '#8E8E93',
  },
  emailDark: {
    color: '#98989D',
  },
  section: {
    marginBottom: 32,
  },
  menuCard: {
    marginBottom: 8,
  },
  footer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
});
