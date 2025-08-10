import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Button, Card } from '../components';
import { useThemeStore } from '../stores/useThemeStore';
import { useLogin } from '../hooks/useApi';
import { useTranslation } from '../locales';

export const LoginScreen = () => {
  const { isDarkMode } = useThemeStore();
  const { t } = useTranslation();
  const [email, setEmail] = useState('john@example.com');
  const [password, setPassword] = useState('password123');
  
  const loginMutation = useLogin();

  const handleLogin = () => {
    if (!email.trim()) {
      Alert.alert(t('common.error'), t('auth.emailRequired'));
      return;
    }
    
    if (!password.trim()) {
      Alert.alert(t('common.error'), t('auth.passwordRequired'));
      return;
    }
    
    if (password.length < 6) {
      Alert.alert(t('common.error'), t('auth.passwordTooShort'));
      return;
    }

    loginMutation.mutate(
      { email, password },
      {
        onSuccess: () => {
          Alert.alert(t('common.ok'), t('auth.loginSuccess'));
        },
        onError: (error) => {
          Alert.alert(t('common.error'), error.message || t('auth.loginError'));
        },
      }
    );
  };

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={[styles.title, isDarkMode && styles.titleDark]}>
              Welcome Back
            </Text>
            <Text style={[styles.subtitle, isDarkMode && styles.subtitleDark]}>
              Sign in to your account
            </Text>
          </View>

          <Card style={styles.formCard}>
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={[styles.label, isDarkMode && styles.labelDark]}>
                  {t('auth.email')}
                </Text>
                <TextInput
                  style={[styles.input, isDarkMode && styles.inputDark]}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  placeholderTextColor={isDarkMode ? '#98989D' : '#8E8E93'}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.label, isDarkMode && styles.labelDark]}>
                  {t('auth.password')}
                </Text>
                <TextInput
                  style={[styles.input, isDarkMode && styles.inputDark]}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor={isDarkMode ? '#98989D' : '#8E8E93'}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <Button
                title={t('auth.login')}
                onPress={handleLogin}
                loading={loginMutation.isPending}
                variant="primary"
                size="large"
                style={styles.loginButton}
              />
            </View>
          </Card>

          <View style={styles.footer}>
            <Text style={[styles.demoText, isDarkMode && styles.demoTextDark]}>
              This is a demo app. Use any email and password (min 6 chars) to login.
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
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
  keyboardAvoid: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  titleDark: {
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
  },
  subtitleDark: {
    color: '#98989D',
  },
  formCard: {
    marginBottom: 20,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  labelDark: {
    color: '#FFFFFF',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#000000',
  },
  inputDark: {
    borderColor: '#38383A',
    backgroundColor: '#1C1C1E',
    color: '#FFFFFF',
  },
  loginButton: {
    marginTop: 20,
  },
  footer: {
    alignItems: 'center',
  },
  demoText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
  },
  demoTextDark: {
    color: '#98989D',
  },
});
