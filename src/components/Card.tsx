import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useThemeStore } from '../stores/useThemeStore';

export interface CardProps {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  titleStyle?: TextStyle;
  subtitleStyle?: TextStyle;
  contentStyle?: ViewStyle;
  elevation?: boolean;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  onPress,
  style,
  titleStyle,
  subtitleStyle,
  contentStyle,
  elevation = true,
}) => {
  const { isDarkMode } = useThemeStore();
  
  const cardStyles = [
    styles.card,
    isDarkMode ? styles.cardDark : styles.cardLight,
    elevation && (isDarkMode ? styles.elevationDark : styles.elevationLight),
    style,
  ];
  
  const titleStyles = [
    styles.title,
    isDarkMode ? styles.titleDark : styles.titleLight,
    titleStyle,
  ];
  
  const subtitleStyles = [
    styles.subtitle,
    isDarkMode ? styles.subtitleDark : styles.subtitleLight,
    subtitleStyle,
  ];
  
  const contentStyles = [
    styles.content,
    contentStyle,
  ];

  const CardContent = () => (
    <View style={cardStyles}>
      {title && <Text style={titleStyles}>{title}</Text>}
      {subtitle && <Text style={subtitleStyles}>{subtitle}</Text>}
      {children && <View style={contentStyles}>{children}</View>}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <CardContent />
      </TouchableOpacity>
    );
  }

  return <CardContent />;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 8,
  },
  
  cardLight: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  
  cardDark: {
    backgroundColor: '#1C1C1E',
    borderWidth: 1,
    borderColor: '#38383A',
  },
  
  elevationLight: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  elevationDark: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  
  titleLight: {
    color: '#000000',
  },
  
  titleDark: {
    color: '#FFFFFF',
  },
  
  subtitle: {
    fontSize: 14,
    marginBottom: 8,
  },
  
  subtitleLight: {
    color: '#8E8E93',
  },
  
  subtitleDark: {
    color: '#98989D',
  },
  
  content: {
    marginTop: 8,
  },
});
