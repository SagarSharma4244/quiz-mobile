import React from 'react';
import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Text } from '@/components/ui/Text';
import { colors, spacing, radius } from '@/theme';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface ListItemIcon {
  name: keyof typeof Ionicons.glyphMap;
  color?: string;
  bg?: string;
  size?: number;
}

export interface ListItemProps {
  /** Icon shown on the left */
  icon: ListItemIcon;
  /** Primary label */
  title: string;
  /** Secondary label below title */
  subtitle?: string;
  /** Text shown on the right before the chevron */
  rightLabel?: string;
  /** Whether to show the trailing chevron (default: true) */
  showChevron?: boolean;
  /** Divider below the row (default: true) */
  showDivider?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function ListItem({
  icon,
  title,
  subtitle,
  rightLabel,
  showChevron = true,
  showDivider = true,
  onPress,
  style,
}: ListItemProps) {
  return (
    <>
      <TouchableOpacity
        style={[styles.row, style]}
        activeOpacity={0.7}
        onPress={onPress}
        disabled={!onPress}
      >
        {/* Left icon */}
        <View
          style={[
            styles.iconWrap,
            { backgroundColor: icon.bg ?? colors.neutral100 },
          ]}
        >
          <Ionicons
            name={icon.name}
            size={icon.size ?? 28}
            color={icon.color ?? colors.neutral900}
          />
        </View>

        {/* Text */}
        <View style={styles.textWrap}>
          <Text variant="bodyLg" color={colors.neutral900} style={styles.title}>
            {title}
          </Text>
          {subtitle && (
            <Text variant="caption" color={colors.neutral600} style={{ marginTop: 2 }}>
              {subtitle}
            </Text>
          )}
        </View>

        {/* Right */}
        <View style={styles.right}>
          {rightLabel && (
            <Text variant="bodyLg" color={colors.neutral900} style={styles.rightLabel}>
              {rightLabel}
            </Text>
          )}
          {showChevron && (
            <Ionicons name="chevron-forward" size={18} color={colors.neutral600} />
          )}
        </View>
      </TouchableOpacity>

      {showDivider && <View style={styles.divider} />}
    </>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontFamily: 'PlusJakartaSans_700Bold',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginLeft: spacing.sm,
  },
  rightLabel: {
    fontFamily: 'PlusJakartaSans_700Bold',
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral200,
    marginHorizontal: spacing.lg,
  },
});

export default ListItem;
