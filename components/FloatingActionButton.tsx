import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, SPACING, BORDER_RADIUS } from '@/constants/colors';

interface FloatingActionButtonProps {
  onPress: () => void;
  style?: ViewStyle;
  position?: 'bottom-right' | 'bottom-left';
}

export function FloatingActionButton({ 
  onPress, 
  style, 
  position = 'bottom-right' 
}: FloatingActionButtonProps) {
  const getPositionStyle = (): ViewStyle => {
    switch (position) {
      case 'bottom-right':
        return {
          position: 'absolute',
          bottom: SPACING.xl,
          right: SPACING.lg,
        };
      case 'bottom-left':
        return {
          position: 'absolute',
          bottom: SPACING.xl,
          left: SPACING.lg,
        };
      default:
        return {};
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        getPositionStyle(),
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.plus}>+</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    zIndex: 1000,
  },
  plus: {
    fontSize: 32,
    fontWeight: '300',
    color: 'white',
    lineHeight: 36,
  },
});
