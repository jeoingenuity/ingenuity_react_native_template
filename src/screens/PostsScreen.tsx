import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
  Alert,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Card, Button } from '../components';
import { useThemeStore } from '../stores/useThemeStore';
import { usePosts, useDeletePost } from '../hooks/useApi';
import { useTranslation } from '../locales';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import type { Post } from '../services/api/schemas';

type PostsScreenNavigationProp = StackNavigationProp<RootStackParamList>;

export const PostsScreen = () => {
  const { isDarkMode } = useThemeStore();
  const { t } = useTranslation();
  const navigation = useNavigation<PostsScreenNavigationProp>();
  
  const { data: posts, isLoading, isError, refetch } = usePosts(1, 20);
  const deletePostMutation = useDeletePost();

  const handlePostPress = (postId: string) => {
    navigation.navigate('PostDetail', { postId });
  };

  const handleDeletePost = (postId: string, postTitle: string) => {
    Alert.alert(
      t('posts.deletePost'),
      t('posts.confirmDelete'),
      [
        {
          text: t('common.cancel'),
          style: 'cancel',
        },
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: () => {
            deletePostMutation.mutate(postId, {
              onSuccess: () => {
                Alert.alert(t('common.ok'), t('posts.postDeleted'));
              },
              onError: (error) => {
                Alert.alert(t('common.error'), error.message);
              },
            });
          },
        },
      ]
    );
  };

  const renderPost = ({ item }: { item: Post }) => (
    <Card
      title={item.title || t('posts.noTitle')}
      subtitle={item.body || t('posts.noContent')}
      onPress={() => handlePostPress(item.id)}
      style={styles.postCard}
    >
      <View style={styles.postActions}>
        <Button
          title={t('common.edit')}
          onPress={() => console.log('Edit post:', item.id)}
          variant="ghost"
          size="small"
        />
        <Button
          title={t('common.delete')}
          onPress={() => handleDeletePost(item.id, item.title)}
          variant="ghost"
          size="small"
          loading={deletePostMutation.isPending}
        />
      </View>
    </Card>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={[styles.emptyText, isDarkMode && styles.emptyTextDark]}>
        No posts available
      </Text>
      <Button
        title={t('common.retry')}
        onPress={() => refetch()}
        variant="outline"
        style={styles.retryButton}
      />
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.emptyState}>
      <Text style={[styles.emptyText, isDarkMode && styles.emptyTextDark]}>
        {t('posts.errorLoadingPosts')}
      </Text>
      <Button
        title={t('common.retry')}
        onPress={() => refetch()}
        variant="outline"
        style={styles.retryButton}
      />
    </View>
  );

  if (isError) {
    return (
      <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
        {renderErrorState()}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      <View style={styles.header}>
        <Text style={[styles.title, isDarkMode && styles.titleDark]}>
          {t('posts.title')}
        </Text>
        <Button
          title={t('posts.createPost')}
          onPress={() => console.log('Create post')}
          variant="primary"
          size="small"
        />
      </View>
      
      <FlashList
        data={posts || []}
        renderItem={renderPost}
        estimatedItemSize={120}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={refetch}
            tintColor={isDarkMode ? '#FFFFFF' : '#000000'}
          />
        }
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  titleDark: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: 8,
  },
  postCard: {
    marginBottom: 8,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
    gap: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 20,
  },
  emptyTextDark: {
    color: '#98989D',
  },
  retryButton: {
    minWidth: 120,
  },
});
