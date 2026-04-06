import React from 'react';
import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { Text } from '@/components/ui/Text';
import { colors, spacing } from '@/theme';

export interface ScreenHeaderProps {
  title?: string;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightPress?: () => void;
  style?: ViewStyle;
}

export function ScreenHeader({ title, rightIcon, onRightPress, style }: ScreenHeaderProps) {
  const router = useRouter();

  return (
    <View style={[styles.header, style]}>
      <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={22} color={colors.neutral900} />
      </TouchableOpacity>

      {title ? (
        <Text variant="bodyLg" style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View style={{ flex: 1 }} />
      )}

      {rightIcon ? (
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7} onPress={onRightPress}>
          <Ionicons name={rightIcon} size={22} color={colors.neutral900} />
        </TouchableOpacity>
      ) : (
        <View style={styles.iconBtn} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontFamily: 'PlusJakartaSans_700Bold',
    color: colors.neutral900,
  },
});

export default ScreenHeader;
