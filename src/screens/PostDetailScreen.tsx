import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Card } from '../components';
import { useThemeStore } from '../stores/useThemeStore';
import { usePost } from '../hooks/useApi';
import { useTranslation } from '../locales';
import type { RootStackParamList } from '../navigation/AppNavigator';

type PostDetailRouteProp = RouteProp<RootStackParamList, 'PostDetail'>;

export const PostDetailScreen = () => {
  const { isDarkMode } = useThemeStore();
  const { t } = useTranslation();
  const route = useRoute<PostDetailRouteProp>();
  const { postId } = route.params;
  
  const { data: post, isLoading, isError } = usePost(postId);

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
        <View style={styles.centered}>
          <Text style={[styles.message, isDarkMode && styles.messageDark]}>
            {t('common.loading')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError || !post) {
    return (
      <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
        <View style={styles.centered}>
          <Text style={[styles.message, isDarkMode && styles.messageDark]}>
            {t('common.error')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.postCard}>
          <Text style={[styles.title, isDarkMode && styles.titleDark]}>
            {post.title || t('posts.noTitle')}
          </Text>
          
          <Text style={[styles.body, isDarkMode && styles.bodyDark]}>
            {post.body || t('posts.noContent')}
          </Text>
          
          <View style={styles.metadata}>
            <Text style={[styles.metaText, isDarkMode && styles.metaTextDark]}>
              {t('posts.author')}: User {post.userId}
            </Text>
            <Text style={[styles.metaText, isDarkMode && styles.metaTextDark]}>
              Post ID: {post.id}
            </Text>
          </View>
        </Card>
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
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  message: {
    fontSize: 16,
    color: '#8E8E93',
  },
  messageDark: {
    color: '#98989D',
  },
  postCard: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
    lineHeight: 32,
  },
  titleDark: {
    color: '#FFFFFF',
  },
  body: {
    fontSize: 16,
    color: '#000000',
    lineHeight: 24,
    marginBottom: 20,
  },
  bodyDark: {
    color: '#FFFFFF',
  },
  metadata: {
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingTop: 16,
    gap: 8,
  },
  metaText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  metaTextDark: {
    color: '#98989D',
  },
});
