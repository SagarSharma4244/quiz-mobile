import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, radius, fontFamily } from '@/theme';

export interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  /** Optional right-side action button (e.g. filter icon) */
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  style?: ViewStyle;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search',
  rightIcon,
  onRightIconPress,
  style,
}: SearchBarProps) {
  return (
    <View style={[styles.row, style]}>
      <View style={styles.inputWrapper}>
        <Ionicons name="search-outline" size={20} color={colors.neutral600} style={styles.searchIcon} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.neutral400}
          value={value}
          onChangeText={onChangeText}
          returnKeyType="search"
        />
        {value.length > 0 && (
          <TouchableOpacity
            onPress={() => onChangeText('')}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="close-circle" size={18} color={colors.neutral400} />
          </TouchableOpacity>
        )}
      </View>

      {rightIcon && (
        <TouchableOpacity style={styles.rightBtn} activeOpacity={0.7} onPress={onRightIconPress}>
          <Ionicons name={rightIcon} size={22} color={colors.neutral900} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral100,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    height: 52,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.neutral900,
  },
  rightBtn: {
    width: 52,
    height: 52,
    borderRadius: radius.xl,
    backgroundColor: colors.neutral100,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SearchBar;
