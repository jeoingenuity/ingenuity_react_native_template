import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useThemeStore } from '../stores/useThemeStore';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const { isDarkMode } = useThemeStore();
  
  const buttonStyles = [
    styles.button,
    styles[`${variant}Button`],
    styles[`${size}Button`],
    isDarkMode && styles[`${variant}ButtonDark`],
    disabled && styles.disabledButton,
    style,
  ];
  
  const textStyles = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    isDarkMode && styles[`${variant}TextDark`],
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#FFFFFF' : '#007AFF'}
        />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  
  // Variants
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  primaryButtonDark: {
    backgroundColor: '#0A84FF',
  },
  
  secondaryButton: {
    backgroundColor: '#F2F2F7',
  },
  secondaryButtonDark: {
    backgroundColor: '#1C1C1E',
  },
  
  outlineButton: {
    backgroundColor: 'transparent',
    borderColor: '#007AFF',
  },
  outlineButtonDark: {
    borderColor: '#0A84FF',
  },
  
  ghostButton: {
    backgroundColor: 'transparent',
  },
  ghostButtonDark: {
    backgroundColor: 'transparent',
  },
  
  // Sizes
  smallButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 32,
  },
  
  mediumButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
  },
  
  largeButton: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    minHeight: 52,
  },
  
  // Disabled state
  disabledButton: {
    opacity: 0.5,
  },
  
  // Text styles
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  
  primaryText: {
    color: '#FFFFFF',
  },
  primaryTextDark: {
    color: '#FFFFFF',
  },
  
  secondaryText: {
    color: '#000000',
  },
  secondaryTextDark: {
    color: '#FFFFFF',
  },
  
  outlineText: {
    color: '#007AFF',
  },
  outlineTextDark: {
    color: '#0A84FF',
  },
  
  ghostText: {
    color: '#007AFF',
  },
  ghostTextDark: {
    color: '#0A84FF',
  },
  
  smallText: {
    fontSize: 14,
  },
  
  mediumText: {
    fontSize: 16,
  },
  
  largeText: {
    fontSize: 18,
  },
  
  disabledText: {
    opacity: 0.5,
  },
});
